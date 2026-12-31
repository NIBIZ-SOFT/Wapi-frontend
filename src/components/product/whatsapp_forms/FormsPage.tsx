"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { FormsPageProps } from "@/src/types/product";

export default function FormsPage({ pageData }: FormsPageProps) {
  return (
    <ModernProductShowcase
      slug="whatsapp_forms"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
