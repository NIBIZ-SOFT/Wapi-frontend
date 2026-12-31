"use client";

import { WhatsAppPageProps } from "@/src/types/channel";
import ModernChannelShowcase from "../ModernChannelShowcase";

export default function WhatsAppPage({ pageData }: WhatsAppPageProps) {
  return <ModernChannelShowcase slug="whatsapp" pageData={pageData} />;
}
