"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { SharedInboxPageProps } from "@/src/types/product";

export default function SharedInboxPage({ pageData }: SharedInboxPageProps) {
  return (
    <ModernProductShowcase
      slug="shared_team_inbox"
      wrapWithLayout={false}
      pageData={pageData}
    />
  );
}
