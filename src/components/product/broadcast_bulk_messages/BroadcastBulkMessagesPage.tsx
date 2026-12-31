"use client";

import ModernProductShowcase from "@/src/components/product/ModernProductShowcase";
import { BroadcastBulkMessagesPageProps } from "@/src/types/product";

const BroadcastBulkMessagesPage = ({ pageData }: BroadcastBulkMessagesPageProps) => {
  return (
    <ModernProductShowcase
      slug="broadcast_bulk_messages"
      wrapWithLayout={false}
      pageData={pageData}
    />
  );
};

export default BroadcastBulkMessagesPage;
