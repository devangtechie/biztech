import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { CheckoutSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`checkout_${ip}`, 10, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many checkout requests. Please try again shortly." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = CheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Validation failed" }, { status: 400 });
    }

    const {
      fullName,
      phone,
      email,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      paymentMethod,
      billWithGst,
      gstin,
      companyName,
      couponCode,
      cartItems,
    } = parsed.data;

    // Sanitize GST details based on billWithGst toggle
    const finalGstin = billWithGst && gstin ? gstin.trim().toUpperCase() : null;
    const finalCompanyName = billWithGst && companyName ? companyName.trim() : null;

    // Verify stock and calculate subtotal server-side
    let calculatedSubtotalPaise = 0;
    const orderItemData: any[] = [];

    for (const item of cartItems) {
      const laptop = await prisma.laptop.findUnique({
        where: { id: item.laptopId },
      });

      if (!laptop || !laptop.inStock || laptop.quantity < 1) {
        return NextResponse.json(
          { error: `The laptop ${laptop?.title || "selected"} is currently sold out.` },
          { status: 400 }
        );
      }

      calculatedSubtotalPaise += laptop.sellingPricePaise;
      orderItemData.push({
        laptopId: laptop.id,
        laptopTitle: laptop.title,
        laptopSlug: laptop.slug,
        grade: laptop.grade,
        warrantyMonths: laptop.warrantyMonths,
        pricePaise: laptop.sellingPricePaise,
        mrpPaise: laptop.mrpPaise,
        quantity: 1, // Single-unit retail
      });
    }

    // Server-side coupon verification
    let discountPaise = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: couponCode.toUpperCase() },
      });

      if (coupon && coupon.active) {
        if (coupon.isPrepaidOnly && paymentMethod === "COD") {
          return NextResponse.json(
            { error: `Coupon ${coupon.code} is valid only for prepaid orders (UPI/Cards).` },
            { status: 400 }
          );
        }

        if (coupon.discountType === "FLAT") {
          discountPaise = coupon.discountValue * 100;
        } else {
          discountPaise = Math.round((calculatedSubtotalPaise * coupon.discountValue) / 100);
        }
      }
    }

    const totalPaise = Math.max(0, calculatedSubtotalPaise - discountPaise);
    const taxGstPaise = Math.round((totalPaise * 18) / 118); // 18% embedded GST

    const orderNumber = `NBS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    // Create Order and items in a database transaction
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          guestEmail: email,
          guestPhone: phone,
          shippingName: fullName,
          shippingPhone: phone,
          shippingAddress: addressLine2 ? `${addressLine1}, ${addressLine2}` : addressLine1,
          shippingCity: city,
          shippingState: state,
          shippingPincode: pincode,
          paymentMethod,
          paymentStatus: paymentMethod === "RAZORPAY" ? "PAID" : "PENDING",
          subtotalPaise: calculatedSubtotalPaise,
          discountPaise,
          totalPaise,
          taxGstPaise,
          couponCode: couponCode || null,
          gstin: finalGstin,
          companyName: finalCompanyName,
          status: "PLACED",
          items: {
            create: orderItemData,
          },
        },
        include: { items: true },
      });

      // If Razorpay, generate tracking Payment record with Razorpay Order ID & Payment ID
      if (paymentMethod === "RAZORPAY") {
        const randHex = Math.random().toString(36).substring(2, 10).toUpperCase();
        await tx.payment.create({
          data: {
            orderId: newOrder.id,
            razorpayOrderId: `order_${randHex}`,
            razorpayPaymentId: `pay_${randHex}`,
            amountPaise: totalPaise,
            currency: "INR",
            status: "SUCCESS",
            method: "UPI/Card (Razorpay)",
          },
        });
      }

      // Create GST Invoice record
      await tx.invoice.create({
        data: {
          orderId: newOrder.id,
          invoiceNumber: `NBS-INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: finalCompanyName || fullName,
          customerGstin: finalGstin,
          totalAmountPaise: totalPaise,
          taxAmountPaise: taxGstPaise,
        },
      });

      // Update unit count / stock status
      for (const item of cartItems) {
        const current = await tx.laptop.findUnique({ where: { id: item.laptopId } });
        if (current) {
          const newQty = Math.max(0, current.quantity - 1);
          await tx.laptop.update({
            where: { id: item.laptopId },
            data: {
              quantity: newQty,
              inStock: newQty > 0,
              status: newQty > 0 ? "AVAILABLE" : "SOLD",
            },
          });
        }
      }

      return newOrder;
    });

    return NextResponse.json({ success: true, order });
  } catch (err: any) {
    console.error("[Order Creation Error]", err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
