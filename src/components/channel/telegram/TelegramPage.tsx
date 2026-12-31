"use client";

import { TelegramPageProps } from "@/src/types/channel";
import ModernChannelShowcase from "../ModernChannelShowcase";

const TelegramPage = ({ pageData }: TelegramPageProps) => {
  return <ModernChannelShowcase slug="telegram" pageData={pageData} />;
};

export default TelegramPage;
