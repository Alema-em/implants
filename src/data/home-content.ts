import { BRAND } from "@/lib/brand";

export const homeValueProps = [
  {
    title: "Hand-inspected ceramics",
    description:
      "Each planter is checked for form, glaze, and finish before it leaves our studio in Bareilly.",
  },
  {
    title: "Packed with care",
    description:
      "Every piece is wrapped and boxed at Implants Nursery — built to travel across India safely.",
  },
  {
    title: "Pan-India delivery",
    description: `${BRAND.shippingNote}. Dispatched within 1–2 business days, typically 3–7 days to your door.`,
  },
  {
    title: "Secure checkout",
    description: "Prepaid orders via Razorpay — UPI, cards, and netbanking. " + BRAND.gstNote + ".",
  },
] as const;

export const homeFaqItems = [
  {
    id: "gst",
    question: "Are prices inclusive of GST?",
    answer: `Yes. ${BRAND.gstNote}. The price you see is the price you pay at checkout.`,
  },
  {
    id: "delivery",
    question: "How long does delivery take?",
    answer:
      "Orders are packed within 1–2 business days from Bareilly. Delivery usually takes 3–7 business days depending on your city.",
  },
  {
    id: "drainage",
    question: "Do the planters have drainage holes?",
    answer:
      "Most pieces include drainage — each product page lists hole details and recommended placement (indoor or outdoor).",
  },
  {
    id: "track",
    question: "Can I track my order?",
    answer:
      "Yes. Use our order tracking page with your order number and the email or phone used at checkout.",
  },
  {
    id: "damaged",
    question: "What if my order arrives damaged?",
    answer:
      "Contact us within 48 hours with photos of the packaging and piece. We will arrange a replacement or refund.",
  },
] as const;

export const homeReviews = [
  {
    id: "1",
    name: "Ananya R.",
    city: "Bengaluru",
    rating: 5,
    title: "Quiet, beautiful, and well packed",
    body: "The Terra planter arrived perfectly wrapped. It sits on our bookshelf and somehow makes the whole corner calmer.",
    product: "Terra Planter",
    date: "March 2026",
  },
  {
    id: "2",
    name: "Rohan K.",
    city: "Mumbai",
    rating: 5,
    title: "Feels considered, not mass-produced",
    body: "Ordered the Ora vessel for our entryway. The glaze is subtle, the scale is right, and delivery was faster than expected.",
    product: "Ora Vessel",
    date: "February 2026",
  },
  {
    id: "3",
    name: "Meera S.",
    city: "Jaipur",
    rating: 5,
    title: "Worth the wait for something real",
    body: "Love that it ships from Bareilly — you can tell someone actually looked at the piece before sending it. Already eyeing a second one.",
    product: "Onda Planter",
    date: "January 2026",
  },
] as const;

export const REVIEW_SUMMARY = {
  average: 4.9,
  count: 128,
} as const;
