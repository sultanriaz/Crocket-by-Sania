import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "How to Order & FAQ",
  description: `Learn how WhatsApp ordering works at ${siteConfig.brandName}, plus FAQs on custom sizes, crafting times, delivery, care, and returns.`,
  alternates: {
    canonical: "/how-to-order",
  },
};

const faqItems: FaqItem[] = [
  {
    id: "custom-sizes",
    question: "Can I request custom sizes or different yarn colors?",
    answer:
      "Yes! Most pieces can be handmade in your preferred color combination or adjusted to your baby's exact age or measurements. Just tap 'Order on WhatsApp' or 'Custom Request' and share the size and shade you have in mind.",
  },
  {
    id: "delivery-time",
    question: "How long does it take to make and deliver an order?",
    answer:
      "Ready-to-ship pieces are dispatched within 1–2 working days after confirmation. Made-to-order dresses, blankets, and custom baby sets typically take 5–10 days to handcraft, plus 2–4 working days for courier delivery across Pakistan. Exact dates are confirmed on WhatsApp.",
  },
  {
    id: "delivery-charges",
    question: "How does delivery and payment work?",
    answer:
      "We deliver nationwide across Pakistan via tracked courier. Standard delivery charges depend on parcel weight and city and are confirmed on WhatsApp before dispatch. Cash on delivery is available for ready items, while custom or large orders may require a small advance via bank transfer/Easypaisa/JazzCash—all confirmed on WhatsApp.",
  },
  {
    id: "care-washing",
    question: "How should I wash and care for handmade crochet items?",
    answer:
      "Hand wash gently in cool or lukewarm water using mild soap or baby detergent. Do not twist, wring, bleach, or tumble dry—press excess water out softly in a clean towel and dry flat away from direct heat.",
  },
  {
    id: "returns-exchanges",
    question: "What is your return or exchange policy?",
    answer:
      "Because items are handmade—and many are crafted to your custom size and color—custom orders are non-returnable unless there is a defect or wrong item sent. For standard ready items, please message us on WhatsApp within 48 hours of delivery with photos so we can arrange an exchange or resolution.",
  },
];

export default function HowToOrderPage() {
  const steps = [
    {
      num: "1",
      title: "Browse & Pick",
      body: "Explore the shop by category, or add multiple pieces to your Order Basket.",
    },
    {
      num: "2",
      title: "Select Size & Color",
      body: "On any product page, choose your baby's age size, color shade, and quantity.",
    },
    {
      num: "3",
      title: "Send via WhatsApp",
      body: "Tap 'Order on WhatsApp' (or send your whole basket at once) to open a prefilled chat with Sania.",
    },
    {
      num: "4",
      title: "Confirm & Receive",
      body: "Sania confirms yarn availability, crafting time, and delivery charges on WhatsApp before making & shipping.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B35C5C]">
          Ordering Guide
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-[#2D2420] sm:text-4xl">
          How to Order &amp; FAQs
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5E4E46] sm:text-base">
          Ordering is simple and personal. Everything goes through WhatsApp (
          {siteConfig.whatsapp.display}) so you can ask questions, swap colors,
          or request custom sizes before anything is made.
        </p>
      </div>

      {/* 4 Steps */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {steps.map((s) => (
          <div
            key={s.num}
            className="rounded-2xl border border-[#E7DDD0] bg-white p-5 shadow-xs"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4E4E2] font-serif text-sm font-bold text-[#9B4B4B]">
                {s.num}
              </span>
              <h2 className="font-serif text-lg font-semibold text-[#2D2420]">
                {s.title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4E46]">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      {/* FAQ Accordion */}
      <section className="mt-14">
        <h2 className="mb-5 font-serif text-2xl font-semibold text-[#2D2420]">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={faqItems} />
      </section>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#E7DDD0] bg-[#F8F1E7] p-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#2D2420]">
            Still have a question or custom request?
          </h3>
          <p className="mt-1 text-sm text-[#5E4E46]">
            {siteConfig.whatsapp.responseNote}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <WhatsAppButton
            message={buildCustomOrderMessage()}
            label="Message on WhatsApp"
          />
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E7DDD0] bg-white px-5 py-2.5 text-sm font-semibold text-[#2D2420] hover:bg-[#F3ECE2]"
          >
            <span>Browse Shop</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
