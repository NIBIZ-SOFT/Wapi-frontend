"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { AutomationPageProps } from "@/src/types/product";

export default function AutomationPage({ pageData }: AutomationPageProps) {
  return (
    <ModernProductShowcase
      slug="automation_builder"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
