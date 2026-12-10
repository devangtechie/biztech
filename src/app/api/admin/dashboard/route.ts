import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);

    // 30 days ago
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    // Parallel queries
    const [
      totalLaptops,
      inStockLaptops,
      lowStockLaptops,
      totalOrders,
      ordersToday,
      ordersThisMonth,
      ordersAll,
      recentOrdersRaw,
      upcomingMeetingsRaw,
      bulkMessagesCount,
    ] = await Promise.all([
      prisma.laptop.count(),
      prisma.laptop.count({ where: { inStock: true } }),
      prisma.laptop.findMany({
        where: { quantity: { lte: 2 }, status: "AVAILABLE" },
        take: 5,
        orderBy: { quantity: "asc" },
      }),
      prisma.order.count(),
      prisma.order.count({ where: { createdAt: { gte: todayStart } } }),
      prisma.order.count({ where: { createdAt: { gte: monthStart } } }),
      prisma.order.findMany({
        select: { status: true, totalPaise: true, createdAt: true },
      }),
      prisma.order.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
      prisma.videoMeeting.findMany({
        where: { status: "SCHEDULED" },
        take: 5,
        orderBy: { scheduledAt: "asc" },
        include: { laptop: true },
      }),
      prisma.contactMessage.count({
        where: {
          OR: [
            { subject: { contains: "Bulk" } },
            { subject: { contains: "Order" } },
            { message: { contains: "Quantity" } },
          ],
        },
      }),
    ]);

    // Calculate revenue this month
    const revenuePaiseThisMonth = ordersAll
      .filter((o) => new Date(o.createdAt) >= monthStart && o.status !== "CANCELLED" && o.status !== "REFUNDED")
      .reduce((sum, o) => sum + (o.totalPaise || 0), 0);

    const revenueLakhs = (revenuePaiseThisMonth / 100 / 100000).toFixed(2);
    const revenueFormatted = revenuePaiseThisMonth > 0 ? `₹${revenueLakhs}L` : "₹0";

    // 30-day real revenue timeline
    const revenueByDayMap = new Map<string, number>();
    for (let d = 0; d < 30; d++) {
      const dayDate = new Date(thirtyDaysAgo);
      dayDate.setDate(dayDate.getDate() + d);
      const label = dayDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
      revenueByDayMap.set(label, 0);
    }

    ordersAll.forEach((o) => {
      const orderDate = new Date(o.createdAt);
      if (orderDate >= thirtyDaysAgo && o.status !== "CANCELLED" && o.status !== "REFUNDED") {
        const label = orderDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
        const cur = revenueByDayMap.get(label) || 0;
        revenueByDayMap.set(label, cur + Math.round((o.totalPaise || 0) / 100));
      }
    });

    const revenueData = Array.from(revenueByDayMap.entries()).map(([day, revenue]) => ({
      day,
      revenue,
    }));

    // Order status breakdown (100% real)
    const statusCounts: Record<string, number> = {
      Delivered: 0,
      Shipped: 0,
      Pending: 0,
      Cancelled: 0,
      Returned: 0,
    };

    ordersAll.forEach((o) => {
      const s = o.status;
      if (s === "DELIVERED") statusCounts.Delivered++;
      else if (s === "SHIPPED") statusCounts.Shipped++;
      else if (s === "PLACED" || s === "PACKED") statusCounts.Pending++;
      else if (s === "CANCELLED") statusCounts.Cancelled++;
      else if (s === "RETURNED" || s === "REFUNDED") statusCounts.Returned++;
      else statusCounts.Pending++;
    });

    const orderStatusData = [
      { name: "Delivered", value: statusCounts.Delivered, color: "#22c55e" },
      { name: "Shipped", value: statusCounts.Shipped, color: "#3b82f6" },
      { name: "Pending", value: statusCounts.Pending, color: "#f59e0b" },
      { name: "Cancelled", value: statusCounts.Cancelled, color: "#ef4444" },
      { name: "Returned", value: statusCounts.Returned, color: "#8b5cf6" },
    ];

    // Format recent orders
    const recentOrders = recentOrdersRaw.map((o) => {
      const dateFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
      }).format(new Date(o.createdAt));

      const totalFormatted = `₹${(o.totalPaise / 100).toLocaleString("en-IN")}`;
      const itemCount = o.items.reduce((sum, i) => sum + i.quantity, 0) || 1;

      return {
        id: o.orderNumber,
        customer: o.shippingName ? o.shippingName.split(" ")[0] + " " + (o.shippingName.split(" ")[1]?.[0] || "") + "." : "Customer",
        date: dateFormatted,
        items: itemCount,
        total: totalFormatted,
        status: o.status === "PLACED" ? "Pending" : o.status === "PACKED" ? "Packed" : o.status === "SHIPPED" ? "Shipped" : o.status === "DELIVERED" ? "Delivered" : o.status,
        payment: o.paymentStatus === "PAID" ? "Paid" : o.paymentStatus === "REFUNDED" ? "Refunded" : "Pending",
      };
    });

    // Format low stock alerts
    const lowStockAlerts = lowStockLaptops.map((l) => ({
      model: l.modelName,
      sku: l.sku,
      available: l.quantity,
      grade: l.grade === "A_PLUS" ? "A+" : l.grade,
    }));

    // Format upcoming meetings
    const upcomingMeetings = upcomingMeetingsRaw.map((m) => {
      const timeFormatted = new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(m.scheduledAt));

      return {
        customer: m.customerPhone.replace(/(\d{2})\d{4}(\d{4})/, "$1xxxx$2"),
        laptop: m.laptop?.modelName || "Business Laptop",
        time: timeFormatted,
        staff: "Technical Staff",
      };
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalLaptops,
        inStockLaptops,
        soldToday: ordersToday,
        lowStockCount: lowStockLaptops.length,
        revenueThisMonth: revenueFormatted,
        ordersToday,
        ordersThisMonth,
        pendingBulkEnquiries: bulkMessagesCount,
      },
      revenueData,
      orderStatusData,
      recentOrders,
      lowStockAlerts,
      upcomingMeetings,
    });
  } catch (error) {
    console.error("[Admin Dashboard GET Error]", error);
    return NextResponse.json({ success: false });
  }
}
