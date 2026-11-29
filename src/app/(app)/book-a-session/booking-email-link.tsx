"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { USER } from "@/features/portfolio/data/user";
import { useIsClient } from "@/hooks/use-is-client";

export function BookingEmailLink({
  children,
  subject,
  body,
  variant = "default",
}: {
  children: ReactNode;
  subject: string;
  body: string;
  variant?: "default" | "outline";
}) {
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <Button disabled variant={variant}>
        {children}
      </Button>
    );
  }

  const href = `mailto:${atob(USER.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <Button asChild variant={variant}>
      <a href={href}>{children}</a>
    </Button>
  );
}
