"use client";

import { FacebookPageProps } from "@/src/types/channel";
import ModernChannelShowcase from "../ModernChannelShowcase";

const FacebookPage = ({ pageData }: FacebookPageProps) => {
  return <ModernChannelShowcase slug="facebook" pageData={pageData} />;
};

export default FacebookPage;
