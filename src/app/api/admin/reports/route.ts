import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const range = searchParams.get("range") || "30d"; // 7d, 30d, 90d, all

    // Date filtering
    let dateFilter: Date | undefined;
    const now = new Date();
    if (range === "7d") {
      dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (range === "30d") {
      dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    } else if (range === "90d") {
      dateFilter = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    }

    const orderWhere = dateFilter ? { createdAt: { gte: dateFilter } } : {};

    // 1. Fetch Orders with Items & Payments
    const orders = await prisma.order.findMany({
      where: orderWhere,
      include: {
        items: true,
        payments: true,
        refunds: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // Financial Metrics
    const totalOrdersCount = orders.length;
    const deliveredOrders = orders.filter((o) => o.status === "DELIVERED");
    const cancelledOrders = orders.filter((o) => o.status === "CANCELLED");
    const refundedOrders = orders.filter((o) => o.status === "REFUNDED");

    const grossRevenuePaise = orders
      .filter((o) => o.status !== "CANCELLED")
      .reduce((sum, o) => sum + o.totalPaise, 0);

    const netRevenuePaise = orders
      .filter((o) => o.status !== "CANCELLED" && o.status !== "REFUNDED")
      .reduce((sum, o) => sum + o.totalPaise, 0);

    const totalRefundsPaise = orders.reduce(
      (sum, o) => sum + o.refunds.reduce((rSum, r) => rSum + r.amountPaise, 0),
      0
    );

    // GST Breakdown (Assuming 18% standard GST inclusive)
    const taxableTurnoverPaise = Math.round((netRevenuePaise * 100) / 118);
    const totalGstPaise = netRevenuePaise - taxableTurnoverPaise;
    const cgstPaise = Math.round(totalGstPaise / 2);
    const sgstPaise = totalGstPaise - cgstPaise;

    // Payment Methods
    const razorpayOrders = orders.filter((o) => o.paymentMethod === "RAZORPAY");
    const codOrders = orders.filter((o) => o.paymentMethod === "COD");

    // 2. Inventory Valuation
    const laptops = await prisma.laptop.findMany({
      select: {
        id: true,
        title: true,
        sellingPricePaise: true,
        mrpPaise: true,
        brand: { select: { name: true } },
        _count: {
          select: {
            units: { where: { status: "AVAILABLE" } },
          },
        },
      },
    });

    let totalCatalogCount = laptops.length;
    let totalStockUnits = 0;
    let totalStockValuationInr = 0;
    let totalRetailMrpValuationInr = 0;
    const brandMap: Record<string, { count: number; units: number; valuation: number }> = {};

    laptops.forEach((l) => {
      const units = l._count.units > 0 ? l._count.units : 1; // baseline unit
      totalStockUnits += units;
      const val = Math.round((l.sellingPricePaise / 100) * units);
      totalStockValuationInr += val;
      totalRetailMrpValuationInr += Math.round(((l.mrpPaise || l.sellingPricePaise) / 100) * units);

      const bName = l.brand?.name || "Other";
      if (!brandMap[bName]) {
        brandMap[bName] = { count: 0, units: 0, valuation: 0 };
      }
      brandMap[bName].count += 1;
      brandMap[bName].units += units;
      brandMap[bName].valuation += val;
    });

    const brandBreakdown = Object.entries(brandMap).map(([brand, data]) => ({
      brand,
      modelsCount: data.count,
      unitsCount: data.units,
      valuationInr: data.valuation,
    }));

    // 3. Conversion & Customer Support Metrics
    const totalMeetings = await prisma.videoMeeting.count();
    const completedMeetings = await prisma.videoMeeting.count({
      where: { status: "COMPLETED" },
    });
    const sellRequestsCount = await prisma.sellRequest.count();
    const contactMessagesCount = await prisma.contactMessage.count();

    return NextResponse.json({
      success: true,
      range,
      sales: {
        totalOrders: totalOrdersCount,
        deliveredOrders: deliveredOrders.length,
        cancelledOrders: cancelledOrders.length,
        refundedOrders: refundedOrders.length,
        grossRevenueInr: Math.round(grossRevenuePaise / 100),
        netRevenueInr: Math.round(netRevenuePaise / 100),
        totalRefundsInr: Math.round(totalRefundsPaise / 100),
        aovInr: totalOrdersCount > 0 ? Math.round(netRevenuePaise / 100 / totalOrdersCount) : 0,
      },
      taxGst: {
        totalRevenueInr: Math.round(netRevenuePaise / 100),
        taxableTurnoverInr: Math.round(taxableTurnoverPaise / 100),
        totalGstInr: Math.round(totalGstPaise / 100),
        cgstInr: Math.round(cgstPaise / 100),
        sgstInr: Math.round(sgstPaise / 100),
        gstRatePercent: 18,
      },
      payments: {
        razorpayCount: razorpayOrders.length,
        razorpayVolumeInr: Math.round(
          razorpayOrders.reduce((s, o) => s + o.totalPaise, 0) / 100
        ),
        codCount: codOrders.length,
        codVolumeInr: Math.round(
          codOrders.reduce((s, o) => s + o.totalPaise, 0) / 100
        ),
      },
      inventory: {
        totalCatalogCount,
        totalStockUnits,
        totalStockValuationInr,
        totalRetailMrpValuationInr,
        estimatedDiscountGivenInr: Math.max(0, totalRetailMrpValuationInr - totalStockValuationInr),
        brandBreakdown,
      },
      conversions: {
        totalMeetings,
        completedMeetings,
        sellRequestsCount,
        contactMessagesCount,
      },
    });
  } catch (error) {
    console.error("[Admin Reports API Error]", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate business reports" },
      { status: 500 }
    );
  }
}
