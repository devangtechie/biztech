import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        payments: true,
        refunds: true,
        invoice: true,
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 100,
    });

    const formatted = orders.map((o) => {
      const dateFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(o.createdAt));

      const createdAtFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(o.createdAt));

      const itemsSummary = o.items.length > 0
        ? o.items.map((it) => `${it.laptopTitle} (x${it.quantity})`).join(", ")
        : "Refurbished Laptop Order";

      const phone = o.shippingPhone || o.guestPhone || o.user?.phone || "+91 9800000000";
      const phoneMasked = phone.replace(/(\d{2})\d{4}(\d{4})/, "$1xxxx$2");

      const itemsMapped = o.items.map((it) => ({
        id: it.id,
        sku: `SKU-${it.laptopSlug.slice(0, 10).toUpperCase()}`,
        model: `${it.laptopTitle} (Grade ${it.grade || 'A'})`,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&auto=format&fit=crop&q=60",
        quantity: it.quantity,
        unitPrice: it.pricePaise / 100,
      }));

      // Tax calculations
      const totalInr = o.totalPaise / 100;
      const subtotalInr = o.subtotalPaise ? o.subtotalPaise / 100 : Math.round(totalInr / 1.18);
      const taxGstInr = o.taxGstPaise ? o.taxGstPaise / 100 : Math.round(totalInr - subtotalInr);
      const isDelhi = (o.shippingState || "").toLowerCase().includes("delhi");

      const isVideoCallDone = (o.notes || "").includes("[VIDEO_CALL:DONE]");

      const fullOrder = {
        id: o.id,
        orderNumber: o.orderNumber,
        createdAt: createdAtFormatted,
        customer: {
          name: o.shippingName || o.user?.name || "Verified Customer",
          email: o.guestEmail || o.user?.email || "customer@example.com",
          phoneMasked,
          phoneFull: phone,
          shippingAddress: {
            line1: o.shippingAddress || "Main Street",
            city: o.shippingCity || "New Delhi",
            state: o.shippingState || "Delhi",
            pincode: o.shippingPincode || "110019",
          },
          gstin: o.gstin || undefined,
        },
        items: itemsMapped,
        pricing: {
          subtotal: subtotalInr,
          discount: o.discountPaise ? o.discountPaise / 100 : 0,
          cgst: isDelhi ? Math.round(taxGstInr / 2) : 0,
          sgst: isDelhi ? Math.round(taxGstInr / 2) : 0,
          igst: isDelhi ? 0 : taxGstInr,
          shipping: o.shippingPaise ? o.shippingPaise / 100 : 0,
          total: totalInr,
        },
        payment: {
          method: (o.paymentMethod as any) || "RAZORPAY",
          status: (o.paymentStatus as any) || "PAID",
          razorpayPaymentId: o.payments?.[0]?.razorpayPaymentId || undefined,
          razorpayOrderId: o.payments?.[0]?.razorpayOrderId || undefined,
        },
        status: (o.status as any) || "PLACED",
        videoCallDone: isVideoCallDone,
        notes: o.notes || undefined,
        tracking: o.trackingNumber
          ? {
              carrier: o.courierName || "Delhivery Express",
              trackingNumber: o.trackingNumber,
              updatedAt: createdAtFormatted,
            }
          : undefined,
        timeline: [
          { status: "Order Placed", timestamp: createdAtFormatted, note: "Order placed via website checkout" },
          ...(o.status !== "PLACED" ? [{ status: o.status, timestamp: "Updated", note: `Status updated to ${o.status}` }] : []),
        ],
      };

      return {
        id: o.id,
        orderNumber: o.orderNumber,
        customerName: o.shippingName || o.user?.name || "Verified Customer",
        customerPhoneMasked: phoneMasked,
        customerPhoneFull: phone,
        date: dateFormatted,
        itemsSummary,
        total: totalInr,
        status: (o.status as any) || "PLACED",
        paymentStatus: (o.paymentStatus as any) || "PAID",
        videoCallDone: isVideoCallDone,
        fullOrder,
      };
    });

    return NextResponse.json({ success: true, orders: formatted });
  } catch (error) {
    console.error("[Admin Orders GET Error]", error);
    return NextResponse.json({ success: false, orders: [] });
  }
}
