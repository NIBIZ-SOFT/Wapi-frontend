"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { CatalogPageProps } from "@/src/types/product";

export default function CatalogPage({ pageData }: CatalogPageProps) {
  return (
    <ModernProductShowcase
      slug="catalog"
      wrapWithLayout={true}
      pageData={pageData}
    />
  );
}
