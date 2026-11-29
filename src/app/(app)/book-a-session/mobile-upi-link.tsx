"use client";

import { SmartphoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useIsClient } from "@/hooks/use-is-client";

export function MobileUpiLink({ paymentUrl }: { paymentUrl: string }) {
  const isClient = useIsClient();
  if (!isClient) return null;

  const userAgent = navigator.userAgent;
  const isAndroid = /Android/i.test(userAgent);
  const isIos =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!isAndroid && !isIos) return null;

  const href = isIos ? paymentUrl.replace("upi://", "gpay://upi/") : paymentUrl;

  return (
    <Button asChild variant="outline">
      <a href={href}>
        <SmartphoneIcon aria-hidden="true" />
        {isIos ? "Open Google Pay" : "Open UPI app"}
      </a>
    </Button>
  );
}
