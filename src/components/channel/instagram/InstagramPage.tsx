"use client";

import { InstagramPageProps } from "@/src/types/channel";
import ModernChannelShowcase from "../ModernChannelShowcase";

const InstagramPage = ({ pageData }: InstagramPageProps) => {
  return <ModernChannelShowcase slug="instagram" pageData={pageData} />;
};

export default InstagramPage;
