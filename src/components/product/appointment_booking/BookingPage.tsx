"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { BookingPageProps } from "@/src/types/product";

export default function BookingPage({ pageData }: BookingPageProps) {
  return (
    <ModernProductShowcase
      slug="appointment_booking"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
