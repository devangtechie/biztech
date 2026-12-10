import { z } from "zod";

export const PhoneSchema = z
  .string()
  .trim()
  .regex(/^(\+91[\-\s]?)?[6789]\d{9}$/, "Please enter a valid 10-digit Indian phone number");

export const PincodeSchema = z
  .string()
  .trim()
  .regex(/^[1-9][0-9]{5}$/, "Please enter a valid 6-digit Indian PIN code");

export const GstinSchema = z
  .string()
  .trim()
  .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, "Please enter a valid GSTIN format")
  .optional()
  .or(z.literal(""));

// Checkout Validation Schema
export const CheckoutSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  phone: PhoneSchema,
  email: z.string().email("Please provide a valid email address"),
  addressLine1: z.string().min(5, "Address must be at least 5 characters"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: PincodeSchema,
  billWithGst: z.boolean().optional(),
  gstin: GstinSchema,
  companyName: z.string().max(120).optional(),
  paymentMethod: z.enum(["RAZORPAY", "COD"]),
  couponCode: z.string().optional(),
  cartItems: z
    .array(
      z.object({
        laptopId: z.string().uuid(),
        quantity: z.number().int().min(1).max(1), // retail single-unit only!
      })
    )
    .min(1, "Cart cannot be empty"),
  consentTerms: z.boolean().refine((val) => val === true, "You must accept the Terms and Privacy Policy"),
});

// Live Video Demo Booking Schema
export const VideoDemoBookingSchema = z.object({
  customerName: z.string().min(2, "Name is required").max(80),
  customerPhone: PhoneSchema,
  customerEmail: z.string().email("Valid email is required"),
  laptopId: z.string().uuid("Please select a valid laptop"),
  scheduledDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  scheduledTimeSlot: z.string().min(3, "Select a valid time slot"),
  customerNotes: z.string().max(500).optional(),
  userConsentGiven: z.boolean().refine((val) => val === true, "Consent for video call demo is required"),
});

// Sell To Us Form Schema
export const SellToUsSchema = z.object({
  brand: z.string().min(1, "Brand is required"),
  modelName: z.string().min(2, "Model name is required"),
  ageMonths: z.coerce.number().min(1).max(120),
  conditionGrade: z.enum(["Like New", "Good", "Fair", "Needs Repair"]),
  processor: z.string().min(2, "Processor is required"),
  ramGb: z.coerce.number().min(4).max(128),
  storageGb: z.coerce.number().min(64).max(4096),
  hasOriginalCharger: z.boolean(),
  hasOriginalBox: z.boolean(),
  physicalDefects: z.string().max(500).optional(),
  batteryBackup: z.string().max(100).optional(),
  expectedPrice: z.coerce.number().min(1000).max(200000).optional(),
  customerName: z.string().min(2, "Name is required"),
  customerPhone: PhoneSchema,
  customerEmail: z.string().email("Valid email is required"),
  pickupCity: z.string().min(2, "City is required"),
  pickupPincode: PincodeSchema,
  notes: z.string().max(500).optional(),
  consentGiven: z.boolean().refine((val) => val === true, "Consent is required to submit"),
});

// Contact Form Schema
export const ContactFormSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  phone: PhoneSchema,
  subject: z.string().min(3, "Subject is required").max(150),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

// Review Submission Schema
export const ReviewSchema = z.object({
  laptopId: z.string().uuid().optional(),
  authorName: z.string().min(2, "Name is required").max(60),
  authorCity: z.string().min(2, "City is required").max(60),
  rating: z.coerce.number().min(1).max(5),
  title: z.string().min(3, "Review title is required").max(100),
  content: z.string().min(10, "Review content must be at least 10 characters").max(1000),
});

// Auth Login Schema
export const LoginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const RegisterSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: PhoneSchema,
  password: z.string().min(8, "Password must be at least 8 characters with letters and numbers"),
  consentTerms: z.boolean().refine((val) => val === true, "Must accept terms and privacy policy"),
});
