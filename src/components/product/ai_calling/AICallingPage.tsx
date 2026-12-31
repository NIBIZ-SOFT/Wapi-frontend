"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { AICallingPageProps } from "@/src/types/product";

export default function AICallingPage({ pageData }: AICallingPageProps) {
  return (
    <ModernProductShowcase
      slug="ai_calling"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
