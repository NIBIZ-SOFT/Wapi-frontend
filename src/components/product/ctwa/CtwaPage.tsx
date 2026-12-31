"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { CtwaPageProps } from "@/src/types/product";

export default function CtwaPage({ pageData }: CtwaPageProps) {
  return (
    <ModernProductShowcase
      slug="ctwa"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
