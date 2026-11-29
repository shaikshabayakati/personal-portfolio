import {
  ArrowDownIcon,
  BrainCircuitIcon,
  CodeXmlIcon,
  CpuIcon,
  ScanTextIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import qrcode from "qrcode-generator";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel";
import { TECH_STACK } from "@/features/portfolio/data/tech-stack";
import { USER } from "@/features/portfolio/data/user";

import { BookingEmailLink } from "./booking-email-link";
import { MobileUpiLink } from "./mobile-upi-link";

const sessionPrice = 800;
const formattedPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(sessionPrice);
const upiId = "bayakatishaiksha-1@oksbi";
const paymentParams = new URLSearchParams({
  pa: upiId,
  pn: USER.displayName,
  am: sessionPrice.toFixed(2),
  cu: "INR",
  tn: "Portfolio session",
});
const paymentUrl = `upi://pay?${paymentParams.toString().replaceAll("+", "%20")}`;
const paymentQr = qrcode(0, "M");
paymentQr.addData(paymentUrl);
paymentQr.make();
const qrModuleSize = 4;
const qrMargin = 4 * qrModuleSize;
const qrSize = paymentQr.getModuleCount() * qrModuleSize + 2 * qrMargin;
const qrImage = paymentQr.createDataURL(qrModuleSize, qrMargin);

export const metadata: Metadata = {
  title: "Book a Session",
  description: `Book a ${formattedPrice} one-on-one session with Shaiksha Bayakati for help with AI, software development, or hardware prototyping. Pay by UPI.`,
  alternates: { canonical: "/book-a-session" },
};

const topics = [
  {
    title: "AI, LLMs & automation",
    icon: BrainCircuitIcon,
    description:
      "Plan or debug an AI feature, agent, or RAG pipeline. I can help you choose a model, connect your data, and decide how to evaluate the results.",
  },
  {
    title: "Machine learning, vision & OCR",
    icon: ScanTextIcon,
    description:
      "Review your data and model pipeline, debug an OCR or object detection workflow, or scope a prototype to test on real inputs.",
  },
  {
    title: "Full-stack software & deployment",
    icon: CodeXmlIcon,
    description:
      "Get a review of your frontend, APIs, database, or deployment. We can troubleshoot a blocker or work out how to take your prototype to production.",
  },
  {
    title: "Hardware & prototyping",
    icon: CpuIcon,
    description:
      "Work through hardware choices, plan how components connect to your software, and narrow down whether a prototype issue comes from the device, firmware, or application.",
  },
];

export default function BookASessionPage() {
  return (
    <div className="mx-auto space-y-8 py-8 md:max-w-3xl">
      <Panel>
        <PanelContent className="space-y-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <PanelTitle asChild>
              <h1>Book a Session</h1>
            </PanelTitle>
            <p className="font-mono text-sm text-muted-foreground">
              <strong className="text-lg font-semibold text-foreground">
                {formattedPrice}
              </strong>{" "}
              / session
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Bring a project, a technical decision, or a bug you’re stuck on. In
            a one-on-one session, we’ll work through it together and decide what
            you can build, test, or fix next.
          </p>
          <Button asChild>
            <a href="#booking">
              Request a session <ArrowDownIcon aria-hidden="true" />
            </a>
          </Button>
        </PanelContent>
      </Panel>

      <Panel>
        <PanelHeader className="py-2">
          <PanelTitle>How I can help</PanelTitle>
        </PanelHeader>
        <ul className="grid gap-px bg-edge sm:grid-cols-2">
          {topics.map(({ title, icon: Icon, description }) => (
            <li key={title} className="space-y-2 bg-background p-4">
              <h3 className="flex items-center gap-2 font-medium">
                <Icon
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelHeader className="py-2">
          <PanelTitle>Skills &amp; tools</PanelTitle>
        </PanelHeader>
        <PanelContent>
          <ul className="flex flex-wrap gap-1.5">
            {TECH_STACK.map(({ key, title }) => (
              <li key={key} className="flex">
                <Tag>{title}</Tag>
              </li>
            ))}
            <li className="flex">
              <Tag>Hardware prototyping</Tag>
            </li>
            <li className="flex">
              <Tag>Hardware–software integration</Tag>
            </li>
          </ul>
        </PanelContent>
      </Panel>

      <Panel id="booking" className="scroll-mt-20">
        <PanelHeader className="py-2">
          <PanelTitle>Booking &amp; UPI payment</PanelTitle>
        </PanelHeader>
        <PanelContent>
          <ol className="grid gap-5">
            <li className="space-y-2">
              <h3 className="font-medium">1. Arrange a time</h3>
              <p className="text-sm text-muted-foreground">
                Email me what you’d like help with, a few times that work for
                you, and your time zone. I’ll reply to agree on a slot.
              </p>
              <BookingEmailLink
                subject="Session booking request"
                body={
                  "Hi Shaiksha,\n\nWhat I’d like help with:\n\nPreferred times and time zone:\n\nRelevant links (optional):\n"
                }
              >
                Email to book
              </BookingEmailLink>
            </li>
            <li className="space-y-2 border-t border-edge pt-4">
              <h3 className="font-medium">2. Pay {formattedPrice} via UPI</h3>
              <p className="text-sm text-muted-foreground">
                Once we agree on a time, scan this QR code with your phone’s UPI
                app or send {formattedPrice} to the UPI ID below.
              </p>
              <div className="grid justify-items-start gap-4 pt-2 sm:grid-cols-[auto_1fr] sm:items-center">
                <Image
                  src={qrImage}
                  alt={`Scan to pay ${formattedPrice} to ${USER.displayName} via UPI`}
                  width={qrSize}
                  height={qrSize}
                  className="rounded-md ring-1 ring-edge"
                  unoptimized
                />
                <div className="min-w-0 space-y-2">
                  <p className="text-sm text-muted-foreground">UPI ID</p>
                  <div className="flex items-center gap-2">
                    <code className="font-mono text-sm break-all">{upiId}</code>
                    <CopyButton
                      value={upiId}
                      className="shrink-0"
                      aria-label="Copy UPI ID"
                    />
                  </div>
                  <MobileUpiLink paymentUrl={paymentUrl} />
                </div>
              </div>
            </li>
            <li className="space-y-2 border-t border-edge pt-4">
              <h3 className="font-medium">3. Send your payment reference</h3>
              <p className="text-sm text-muted-foreground">
                Share your UPI transaction reference so I can verify the payment
                and confirm your booking.
              </p>
              <BookingEmailLink
                variant="outline"
                subject="Session payment reference"
                body={
                  "Hi Shaiksha,\n\nAgreed session time and time zone:\n\nUPI transaction reference:\n"
                }
              >
                Email payment reference
              </BookingEmailLink>
            </li>
          </ol>
        </PanelContent>
      </Panel>
    </div>
  );
}
