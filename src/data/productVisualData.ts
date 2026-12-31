import { LocalizedText } from "./wajobabLandingData";

export type ProductSlug =
  | "broadcast_bulk_messages"
  | "shared_team_inbox"
  | "automation_builder"
  | "ai_calling"
  | "catalog"
  | "appointment_booking"
  | "whatsapp_forms"
  | "ctwa";

export interface ProductShowcaseSpec {
  slug: ProductSlug;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  bullets: LocalizedText[];
  primaryCta: LocalizedText;
  pricingTag: LocalizedText;
  stats: { value: string; label: LocalizedText }[];
  capabilitiesTitle: LocalizedText;
  capabilitiesSubtitle: LocalizedText;
  capabilities: {
    title: LocalizedText;
    description: LocalizedText;
    metric?: string;
  }[];
  workflowTitle: LocalizedText;
  workflowSteps: {
    step: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  faqs: {
    question: LocalizedText;
    answer: LocalizedText;
  }[];
}

export const PRODUCT_SHOWCASE_DATA: Record<ProductSlug, ProductShowcaseSpec> = {
  broadcast_bulk_messages: {
    slug: "broadcast_bulk_messages",
    badge: { en: "OFFICIAL META CLOUD API • BROADCAST", bn: "অফিশিয়াল META API • বাল্ক ব্রডকাস্ট" },
    title: {
      en: "Reach Thousands on WhatsApp With 98% Open Rates & Zero Ban Risk",
      bn: "হাজারো কাস্টমারের কাছে এক ক্লিকে অফিশিয়াল WhatsApp ব্রডকাস্ট পাঠান",
    },
    subtitle: {
      en: "Launch Meta-approved marketing templates, carousel offers, and scheduled re-engagement blasts with dynamic customer variables and real-time delivery analytics.",
      bn: "Meta-অনুমোদিত টেমপ্লেট, প্রোডাক্ট ক্যারোসেল ও পার্সোনালাইজড নাম-অফারসহ নিরাপদ বাল্ক মেসেজ পাঠান এবং ডেলিভারি ও রিপ্লাই লাইভ ট্র্যাক করুন।",
    },
    bullets: [
      { en: "100% Official Meta Cloud API", bn: "১০০% অফিশিয়াল Meta Cloud API" },
      { en: "Tag-Based Segmentation & Scheduling", bn: "ট্যাগ ফিল্টারিং ও টাইম শিডিউলিং" },
      { en: "Carousel Cards, Coupons & CTA Buttons", bn: "ক্যারোসেল, কুপন ও কল-টু-অ্যাকশন বাটন" },
    ],
    primaryCta: { en: "Start Broadcasting Now", bn: "ব্রডকাস্ট শুরু করুন" },
    pricingTag: {
      en: "Included with WhatsApp Cloud API (৳1,500 one-time/num) + CRM Base (৳3,000/mo)",
      bn: "WhatsApp Cloud API (৳১,৫০০ এককালীন/নম্বর) ও CRM (৳৩,০০০/মাস)-এর সাথেই চালুযোগ্য",
    },
    stats: [
      { value: "98%", label: { en: "Average Open Rate", bn: "গড় ওপেন রেট" } },
      { value: "10K+", label: { en: "Messages Dispatched / Min", bn: "মিনিটে মেসেজ ডেলিভারি" } },
      { value: "3.4x", label: { en: "Higher Campaign ROI", bn: "বেশি ক্যাম্পেইন ROI" } },
    ],
    capabilitiesTitle: { en: "Built for High-Converting WhatsApp Marketing", bn: "সেলস বাড়ানোর স্মার্ট ব্রডকাস্ট ফিচার" },
    capabilitiesSubtitle: {
      en: "Every campaign respects Meta rate limits, subscriber opt-ins, and personalizes every message automatically.",
      bn: "প্রতিটি ক্যাম্পেইন Meta-র নিয়ম মেনে নিরাপদে ও সর্বোচ্চ এনগেজমেন্ট নিশ্চিত করে ডেলিভারি হয়।",
    },
    capabilities: [
      {
        title: { en: "Multi-Tag Audience Targeting", bn: "স্মার্ট অডিয়েন্স সেগমেন্টেশন" },
        description: {
          en: "Filter contacts by purchase history, lead stage, workspace, or CTWA ad source before sending.",
          bn: "পূর্বের অর্ডার, লিড স্টেজ বা ফেসবুক অ্যাড ট্যাগ অনুযায়ী নির্দিষ্ট কাস্টমারদের আলাদা করে মেসেজ দিন।",
        },
      },
      {
        title: { en: "Dynamic Variable Injection", bn: "অটোমেটিক নাম ও অফার পার্সোনালাইজেশন" },
        description: {
          en: "Auto-fill {{1}} Name, {{2}} Product, or {{3}} Coupon code dynamically per recipient.",
          bn: "প্রতিটি কাস্টমারের নাম, অর্ডার নম্বর ও ডিসকাউন্ট কোড স্বয়ংক্রিয়ভাবে মেসেজে যুক্ত হয়ে যাবে।",
        },
      },
      {
        title: { en: "Interactive Multi-Card Carousels", bn: "ইন্টারঅ্যাক্টিভ প্রোডাক্ট ক্যারোসেল" },
        description: {
          en: "Showcase up to 10 swipeable product cards inside a single broadcast with instant Quick Reply buttons.",
          bn: "একই ব্রডকাস্টে স্লাইড করা যায় এমন একাধিক প্রোডাক্ট কার্ড ও শপিং বাটন পাঠান।",
        },
      },
      {
        title: { en: "Real-Time Delivery & Read Analytics", bn: "লাইভ ডেলিভারি, রিড ও রিপ্লাই রিপোর্ট" },
        description: {
          en: "Track Sent, Delivered, Read, Failed, and Replied counts live with instant CSV export.",
          bn: "কতজনের কাছে পৌঁছাল, কে পড়ল এবং কে রিপ্লাই দিল সব লাইভ দেখুন ও এক্সপোর্ট করুন।",
        },
      },
    ],
    workflowTitle: { en: "How Campaign Dispatch Works", bn: "ক্যাম্পেইন চালানোর ৪ সহজ ধাপ" },
    workflowSteps: [
      { step: "01", title: { en: "Sync Meta Templates", bn: "টেমপ্লেট সিঙ্ক করুন" }, description: { en: "Create or sync pre-approved promotional & utility templates.", bn: "অফিশিয়াল মার্কেটিং বা ইউটিলিটি টেমপ্লেট অনুমোদন নিন।" } },
      { step: "02", title: { en: "Select Segments", bn: "অডিয়েন্স বাছাই করুন" }, description: { en: "Choose CRM contacts by tags, pipeline status, or CSV import.", bn: "CRM ট্যাগ বা CSV দিয়ে টার্গেট লিস্ট তৈরি করুন।" } },
      { step: "03", title: { en: "Map Variables & Schedule", bn: "শিডিউল সেট করুন" }, description: { en: "Attach images/videos, variables, and pick immediate or timed dispatch.", bn: "ছবি/ভিডিও ও পার্সোনালাইজড ভ্যারিয়েবল বসিয়ে সময় নির্ধারণ করুন।" } },
      { step: "04", title: { en: "AI Handles Replies", bn: "রিপ্লাই ধরবে AI" }, description: { en: "Inbound buyer replies trigger AI chat or route to your team inbox.", bn: "কাস্টমার রিপ্লাই দিলে সাথে সাথে AI বা আপনার টিম উত্তর দেবে।" } },
    ],
    faqs: [
      {
        question: { en: "Will broadcasting block my WhatsApp Business number?", bn: "বাল্ক মেসেজ দিলে কি আমাদের WhatsApp নম্বর ব্লক হবে?" },
        answer: {
          en: "No. Wajobab.chat sends strictly through the Official Meta WhatsApp Cloud API using approved templates with rate controls and opt-out tracking.",
          bn: "না। Wajobab.chat অফিশিয়াল Meta Cloud API ও অনুমোদিত টেমপ্লেট ব্যবহার করে, তাই আনঅফিশিয়াল সফটওয়্যারের মতো নম্বর ব্লক হওয়ার ঝুঁকি নেই।",
        },
      },
      {
        question: { en: "Can I schedule Eid or Flash Sale campaigns in advance?", bn: "ঈদ বা ফ্ল্যাশ-সেল ক্যাম্পেইন কি আগে থেকে শিডিউল করা যায়?" },
        answer: {
          en: "Yes! Pick your exact date and Bangladesh/global timezone, and campaigns fire automatically.",
          bn: "জি, যেকোনো তারিখ ও সময় অনুযায়ী ক্যাম্পেইন শিডিউল করে রাখলে অটোমেটিক ডেলিভারি হয়ে যাবে।",
        },
      },
    ],
  },

  shared_team_inbox: {
    slug: "shared_team_inbox",
    badge: { en: "UNIFIED OMNICHANNEL • TEAM INBOX", bn: "এক ইনবক্সে সব টিম • শেয়ার্ড ইনবক্স" },
    title: {
      en: "One Shared Team Inbox for WhatsApp, Facebook, Instagram & AI Handover",
      bn: "WhatsApp, Facebook ও Instagram-এর সব চ্যাট ম্যানেজ করুন এক শেয়ার্ড ইনবক্সে",
    },
    subtitle: {
      en: "Stop sharing phones or missing leads. Assign chats to agents, watch AI auto-reply if staff are busy, track SLA timers, and place 1-click SIP web calls straight from the chat header.",
      bn: "একই নম্বরে পুরো সেলস ও সাপোর্ট টিম একসাথে কাজ করুন। টিম ব্যস্ত থাকলে AI অটো রিপ্লাই দেবে, সাথে আছে SLA টাইমার, ইন্টারনাল নোট ও চ্যাট থেকেই ১-ক্লিক SIP কলিং।",
    },
    bullets: [
      { en: "Workspace-Isolated Multi-Number Routing", bn: "প্রতি ওয়ার্কস্পেসে আলাদা নম্বর রাউটিং" },
      { en: "Delayed Human-Fallback AI Auto-Reply", bn: "রিপ্লাই দেরি হলে অটোমেটিক AI উত্তর দেবে" },
      { en: "Built-in 1-Click SIP Call Modal & Recording", bn: "ইনবক্স থেকেই ১-ক্লিক SIP কল ও রেকর্ডিং" },
    ],
    primaryCta: { en: "Open Team Inbox Demo", bn: "টিম ইনবক্স দেখুন" },
    pricingTag: {
      en: "Included in CRM Starter (৳3,000/mo, 3 Workspaces) • Live Agent Takeover +৳250/mo",
      bn: "CRM Starter (৳৩,০০০/মাস, ৩ ওয়ার্কস্পেস)-এ অন্তর্ভুক্ত • হিউম্যান টেকওভার +৳২৫০/মাস",
    },
    stats: [
      { value: "<2m", label: { en: "Auto AI Fallback SLA", bn: "অটো AI ফলব্যাক সময়" } },
      { value: "4-in-1", label: { en: "WA + FB + IG + SIP Voice", bn: "সব চ্যানেল এক জায়গায়" } },
      { value: "0", label: { en: "Missed Customer Leads", bn: "মিসড কাস্টমার লিড" } },
    ],
    capabilitiesTitle: { en: "Designed for High-Velocity Sales & Support Teams", bn: "সেলস ও সাপোর্ট টিমের জন্য শক্তিশালী কন্ট্রোল" },
    capabilitiesSubtitle: {
      en: "Combine human empathy with AI speed so no prospect waits unanswered.",
      bn: "মানুষের দ্রুত সাপোর্ট ও AI অটোমেশনের সমন্বয়ে কোনো কাস্টমারই অপেক্ষায় থাকবে না।",
    },
    capabilities: [
      {
        title: { en: "Smart Delayed AI Fallback", bn: "ডাইনামিক ডিলেড AI অটো-রিপ্লাই" },
        description: {
          en: "Set a 2–5 minute timer per WhatsApp number: if no human replies in time, AI steps in seamlessly.",
          bn: "আপনার সেট করা ২-৫ মিনিটের মধ্যে এজেন্ট রিপ্লাই না দিলে AI নিজে থেকেই কাস্টমারকে উত্তর দেবে।",
        },
      },
      {
        title: { en: "Strict Workspace Isolation", bn: "ওয়ার্কস্পেস অনুযায়ী আলাদা ইনবক্স" },
        description: {
          en: "Manage multiple brands or concerns cleanly—chats never cross over between workspaces.",
          bn: "প্রতিটি ব্র্যান্ড বা ওয়ার্কস্পেসের চ্যাট সম্পূর্ণ আলাদা থাকে, কখনো মিক্স হয় না।",
        },
      },
      {
        title: { en: "1-Click Web SIP Calling Modal", bn: "চ্যাট হেডার থেকেই ১-ক্লিক SIP কল" },
        description: {
          en: "Call any WhatsApp lead via your PBX extension straight from the chat with Mute, Loud & auto recording.",
          bn: "চ্যাটের ওপরের SIP বাটনে ক্লিক করেই ব্রাউজার থেকে কল দিন, সাথে অটো রেকর্ডিং ও লগ।",
        },
      },
      {
        title: { en: "Ad Referral Thumbnails & Memory", bn: "অ্যাডের ছবিসহ পূর্ণাঙ্গ চ্যাট হিস্ট্রি" },
        description: {
          en: "See the exact Facebook/Instagram Ad card, product interest, and past voice call history right beside the chat.",
          bn: "কোন অ্যাড বা প্রোডাক্ট থেকে কাস্টমার এসেছে এবং আগে কী কল/অর্ডার করেছে সব পাশে দেখা যায়।",
        },
      },
    ],
    workflowTitle: { en: "How Team + AI Collaboration Works", bn: "টিম ও AI একসাথে যেভাবে কাজ করে" },
    workflowSteps: [
      { step: "01", title: { en: "Message Arrives", bn: "মেসেজ আসে" }, description: { en: "WhatsApp, FB/IG DM, or Ad referral lands inside the workspace inbox.", bn: "যেকোনো চ্যানেলের মেসেজ নির্দিষ্ট ওয়ার্কস্পেসে আসে।" } },
      { step: "02", title: { en: "Assign & Track", bn: "অ্যাসাইন ও SLA" }, description: { en: "Route to an agent or let the configurable SLA countdown run.", bn: "নির্দিষ্ট এজেন্টকে অ্যাসাইন হয় বা টাইমার চালু থাকে।" } },
      { step: "03", title: { en: "AI Safety Net", bn: "AI ফলব্যাক" }, description: { en: "If busy, AI replies with exact product photos, links & variations.", bn: "ব্যস্ত থাকলে AI প্রোডাক্ট ও দামসহ ভদ্রভাবে উত্তর দেয়।" } },
      { step: "04", title: { en: "Call or Close Deal", bn: "কল ও অর্ডার" }, description: { en: "Click SIP to call instantly or resolve directly in CRM.", bn: "দরকারে SIP কল দিয়ে অর্ডার কনফার্ম করে ক্লোজ করুন।" } },
    ],
    faqs: [
      {
        question: { en: "Can multiple team members reply from one WhatsApp number simultaneously?", bn: "একই WhatsApp নম্বর থেকে কি একাধিক এজেন্ট একসাথে চ্যাট করতে পারবেন?" },
        answer: {
          en: "Yes! Unlimited concurrent agents inside your workspace can answer chats simultaneously with internal notes and role permissions.",
          bn: "হ্যাঁ, একই ওয়ার্কস্পেসের ভেতর আপনার পুরো টিম একসাথে একাধিক কাস্টমারের সাথে চ্যাট ও ইন্টারনাল নোট আদান-প্রদান করতে পারবেন।",
        },
      },
      {
        question: { en: "Does AI know past call and chat history?", bn: "আগে কল বা মেসেজ করলে AI কি সেটা মনে রাখতে পারে?" },
        answer: {
          en: "Yes. Both WhatsApp chat and AI voice calls share unified customer memory per phone number.",
          bn: "জি, কল ও চ্যাট দুইটাই একই কাস্টমার মেমোরি শেয়ার করে, তাই পূর্বের কথোপকথন ও অর্ডার মনে রাখে।",
        },
      },
    ],
  },

  automation_builder: {
    slug: "automation_builder",
    badge: { en: "NO-CODE VISUAL FLOWS + AI", bn: "কোডিং ছাড়াই এআই চ্যাটবট বিল্ডার" },
    title: {
      en: "Drag-and-Drop Chatbot Builder Powered by Context-Aware AI",
      bn: "ড্র্যাগ-অ্যান্ড-ড্রপ চ্যাটবট বিল্ডার + প্রোডাক্ট-স্মার্ট এআই বট",
    },
    subtitle: {
      en: "Design visual conversation journeys, qualify leads automatically, trigger e-commerce order lookups, and seamlessly hand off complex inquiries to live human agents.",
      bn: "কোনো কোডিং ছাড়াই ভিজ্যুয়াল ফ্লো বানিয়ে প্রশ্নের উত্তর, অর্ডার ট্র্যাকিং, লিড কোয়ালিফিকেশন এবং হিউম্যান হ্যান্ডওভার অটোমেট করুন।",
    },
    bullets: [
      { en: "Visual Node & Branch Logic", bn: "ভিজ্যুয়াল নোড ও কন্ডিশনাল লজিক" },
      { en: "AI Knowledge Base Q&A", bn: "প্রোডাক্ট ও সার্ভিস নলেজ বেস AI" },
      { en: "Webhook & E-Commerce Triggers", bn: "ওয়েবহুক ও ই-কমার্স অটো ট্রিগার" },
    ],
    primaryCta: { en: "Build Your First Bot", bn: "চ্যাটবট তৈরি করুন" },
    pricingTag: {
      en: "AI Chat Agent ৳250/mo • Knowledge Base & AI Training scoped per Concern",
      bn: "AI চ্যাট এজেন্ট মাত্র ৳২৫০/মাস • নলেজ বেস ও ট্রেনিং এককালীন স্কোপ অনুযায়ী",
    },
    stats: [
      { value: "24/7", label: { en: "Instant Zero-Wait Replies", bn: "বিরতিহীন তাৎক্ষণিক উত্তর" } },
      { value: "12+", label: { en: "Visual Flow Node Types", bn: "ভিজ্যুয়াল ফ্লো ব্লক" } },
      { value: "80%", label: { en: "Support Load Automated", bn: "সাপোর্ট সময় সাশ্রয়" } },
    ],
    capabilitiesTitle: { en: "Visual Logic Meets Conversational AI", bn: "ভিজ্যুয়াল ফ্লো আর স্মার্ট AI-এর সমন্বয়" },
    capabilitiesSubtitle: {
      en: "Combine deterministic buttons & keyword menus with natural Bangla/English AI understanding.",
      bn: "ফ্লো চার্টের বাটন ও কি-ওয়ার্ড লজিকের সাথে যুক্ত করুন বাংলা-ইংরেজি বোঝা AI।",
    },
    capabilities: [
      {
        title: { en: "Keyword, Button & Ad Triggers", bn: "কি-ওয়ার্ড, বাটন ও অ্যাড ট্রিগার" },
        description: {
          en: "Launch specific flows when a customer clicks a Facebook Ad or sends phrases like 'price' or 'order'.",
          bn: "কাস্টমার নির্দিষ্ট শব্দ লিখলে বা ফেসবুক অ্যাড থেকে এলে অটোমেটিক ফ্লো চালু হয়ে যাবে।",
        },
      },
      {
        title: { en: "Individual Multi-Product Showcase", bn: "আলাদা আলাদা প্রোডাক্ট কার্ড ও ভেরিয়েশন" },
        description: {
          en: "Matches product intent cleanly and sends crisp individual photo cards with price, link, size & color prompts.",
          bn: "কাস্টমার প্রোডাক্ট চাইলে প্রতিটির আলাদা ছবি, দাম, লিংক এবং সাইজ/কালার ভেরিয়েশন সহ দেখায়।",
        },
      },
      {
        title: { en: "External API & Webhook Nodes", bn: "REST API ও ওয়েবহুক কানেকশন" },
        description: {
          en: "Fetch live order status, courier tracking, or stock inventory straight inside the chat flow.",
          bn: "সরাসরি আপনার ওয়েবসাইট বা ইআরপি থেকে অর্ডার স্ট্যাটাস ও কুরিয়ার তথ্য চ্যাটে দেখান।",
        },
      },
      {
        title: { en: "Clean Human Handover Node", bn: "স্মার্ট হিউম্যান হ্যান্ডওভার" },
        description: {
          en: "Detects frustrated users or custom requests and routes cleanly to your human sales/support team.",
          bn: "কাস্টমার প্রতিনিধির সাথে কথা বলতে চাইলে সাথে সাথে হিউম্যান এজেন্টকে অ্যালার্ট দেয়।",
        },
      },
    ],
    workflowTitle: { en: "How Visual Flows Run Live", bn: "চ্যাটবট ফ্লো যেভাবে কাজ করে" },
    workflowSteps: [
      { step: "01", title: { en: "Trigger Event", bn: "ট্রিগার ইভেন্ট" }, description: { en: "Message match, CTWA ad click, or Shopify webhook starts the flow.", bn: "মেসেজ বা অ্যাড ক্লিক থেকেই ফ্লো শুরু হয়।" } },
      { step: "02", title: { en: "AI Intent & Data", bn: "AI ইন্টেন্ট বিশ্লেষণ" }, description: { en: "Bot reads customer memory and searches your catalog knowledge.", bn: "কাস্টমার কী চাচ্ছে তা নলেজ বেস থেকে খুঁজে বের করে।" } },
      { step: "03", title: { en: "Rich Interactive Reply", bn: "রিচ রিপ্লাই" }, description: { en: "Dispatches quick-reply buttons, product cards, or collects form data.", bn: "বাটন, প্রোডাক্ট কার্ড বা অর্ডার ফর্ম পাঠায়।" } },
      { step: "04", title: { en: "CRM Update / Handover", bn: "CRM সেভ ও হ্যান্ডওভার" }, description: { en: "Updates lead pipeline or notifies live agent for closing.", bn: "CRM-এ সেভ করে অথবা লাইভ এজেন্টের কাছে পাঠায়।" } },
    ],
    faqs: [
      {
        question: { en: "Do I need a developer to edit chatbot flows?", bn: "চ্যাটবট বা AI রিপ্লাই পরিবর্তন করতে কি ডেভেলপার লাগবে?" },
        answer: {
          en: "Not at all. Everything—including nodes, welcome prompts, delayed AI timing, and knowledge items—is editable directly from the dashboard.",
          bn: "একদমই না। ড্যাশবোর্ড থেকেই ড্র্যাগ-অ্যান্ড-ড্রপ ও সহজ সেটিংসের মাধ্যমে যেকোনো সময় সব পরিবর্তন করা যায়।",
        },
      },
    ],
  },

  ai_calling: {
    slug: "ai_calling",
    badge: { en: "GEMINI LIVE VOICE + SIP / PBX / TWILIO", bn: "GEMINI LIVE ভয়েস AI + SIP / PBX" },
    title: {
      en: "Human-Like AI Voice Call Agents Connected to Your CRM, WhatsApp & PBX",
      bn: "বাংলা ও ইংরেজিতে কথা বলা ২৪/৭ এআই ভয়েস কল এজেন্ট + SIP/PBX রাউটিং",
    },
    subtitle: {
      en: "Answer inbound customer calls instantly on Extension 100, qualify leads outbound, send requested product thumbnails straight to their WhatsApp mid-call, and transfer smoothly to human extensions.",
      bn: "ইনবাউন্ড ও আউটবাউন্ড কল রিসিভ করুন হিউম্যান-লাইক ভয়েসে—কলের ভেতরেই WhatsApp-এ প্রোডাক্টের ছবি পাঠান, অর্ডার নিন, আর দরকারে এক্সটেনশন ১০১/১০২-এ ফরওয়ার্ড করুন।",
    },
    bullets: [
      { en: "Gemini Live Bidirectional Audio", bn: "Gemini Live ন্যাচারাল ভয়েস AI" },
      { en: "SIP Trunk, PBX & Twilio Ready", bn: "SIP Trunk, PBX ও Twilio সাপোর্ট" },
      { en: "Call + WhatsApp Shared Memory", bn: "কল ও WhatsApp-এ লাইভ সিঙ্ক" },
    ],
    primaryCta: { en: "Launch AI Voice Agent", bn: "ভয়েস এজেন্ট চালু করুন" },
    pricingTag: {
      en: "AI Voice Agent ৳500/mo • SIP/Twilio ৳3,000 or PBX ৳5,000 • Knowledge Base ৳15,000 one-time",
      bn: "ভয়েস এজেন্ট ৳৫০০/মাস • SIP/Twilio ৳৩,০০০ বা PBX ৳৫,০০০ • Knowledge Base ৳১৫,০০০ এককালীন",
    },
    stats: [
      { value: "<300ms", label: { en: "Ultra-Low Voice Latency", bn: "সুপার-ফাস্ট ভয়েস রেসপন্স" } },
      { value: "100%", label: { en: "Recorded & Logged Calls", bn: "কল লগ ও ভয়েস রেকর্ডিং" } },
      { value: "Ext 101+", label: { en: "Live Extension Transfer", bn: "লাইভ এক্সটেনশন ট্রান্সফার" } },
    ],
    capabilitiesTitle: { en: "Complete AI Telephony & Omnichannel Sync", bn: "ভয়েস কল ও হোয়াটসঅ্যাপের অসাধারণ মেলবন্ধন" },
    capabilitiesSubtitle: {
      en: "Pick only the telephony integration you use (Twilio, Cloud PBX, or SIP Trunk)—never pay for unused connectors.",
      bn: "Twilio, Cloud PBX অথবা SIP Trunk—আপনার ব্যবহৃত একটি প্রোভাইডার যুক্ত করলেই সম্পূর্ণ সিস্টেম চলবে।",
    },
    capabilities: [
      {
        title: { en: "Mid-Call WhatsApp Product Delivery", bn: "কল চলাকালীন WhatsApp-এ প্রোডাক্ট সেন্ড" },
        description: {
          en: "Caller asks to see a product? AI immediately pushes photos, BDT price & links to their WhatsApp while staying on the line.",
          bn: "ফোনে প্রোডাক্ট দেখতে চাইলেই AI কাস্টমারের WhatsApp-এ ছবি, দাম ও লিংক পাঠিয়ে বলে—" + '"একটু চেক করুন!"',
        },
      },
      {
        title: { en: "Smart Extension Call Transfer", bn: "এক্সটেনশন অনুযায়ী হিউম্যান ট্রান্সফার" },
        description: {
          en: "AI handles initial queries on Ext 100 and transfers complex requests straight to Customer Care (101), MD (102), or PM (103).",
          bn: "শুরুতে AI কল রিসিভ করবে এবং কাস্টমার চাইলে নির্দিষ্ট এক্সটেনশন (যেমন ১০১/১০২/১০৩)-এ ফরওয়ার্ড করে দেবে।",
        },
      },
      {
        title: { en: "Unified Number Recognition & Memory", bn: "নাম্বার চিনে আগের হিস্ট্রি মনে রাখা" },
        description: {
          en: "Greets returning buyers personally by workspace/brand and remembers prior orders & WhatsApp chats.",
          bn: "কল রিসিভ করার সাথে সাথে কাস্টমারের নাম্বার চিনে পূর্বের অর্ডার ও চ্যাট অনুযায়ী কথা বলে।",
        },
      },
      {
        title: { en: "Strict Order Variation & Quantity Check", bn: "সাইজ-কালার ও পরিমাণ যাচাই করে অর্ডার" },
        description: {
          en: "Before placing an order, AI always confirms exact color/size variation and quantity so zero wrong orders go through.",
          bn: "ভেরিয়েশন ও কোয়ান্টিটি জেনে নেওয়া ছাড়া অর্ডার কনফার্ম করে না—তাই ভুল অর্ডারের ঝামেলা নেই।",
        },
      },
    ],
    workflowTitle: { en: "Inside Every Live AI Call", bn: "একটি AI কল যেভাবে সম্পন্ন হয়" },
    workflowSteps: [
      { step: "01", title: { en: "Instant Brand Greeting", bn: "তাৎক্ষণিক গ্রিটিং" }, description: { en: "Picks up immediately with customized Bangla/English welcome message.", bn: "রিসিভ করেই আপনার ব্র্যান্ডের নামে সালাম/গ্রিটিং দেয়।" } },
      { step: "02", title: { en: "Identify & Listen", bn: "কাস্টমার শনাক্তকরণ" }, description: { en: "Loads prior WhatsApp & CRM context in parallel with audio stream.", bn: "কলার নাম্বারের পূর্বের চ্যাট ও অর্ডার হিস্ট্রি লোড করে।" } },
      { step: "03", title: { en: "Execute Tools Live", bn: "লাইভ অ্যাকশন" }, description: { en: "Sends WhatsApp products, checks availability, or books orders.", bn: "প্রয়োজনে WhatsApp-এ ছবি পাঠায় বা অর্ডার/মিটিং বুক করে।" } },
      { step: "04", title: { en: "Transfer or Record", bn: "ট্রান্সফার ও রেকর্ডিং" }, description: { en: "Escalates to human extension if requested and saves recording + transcript.", bn: "দরকারে টিমে ট্রান্সফার করে ও সম্পূর্ণ রেকর্ডিং সেভ রাখে।" } },
    ],
    faqs: [
      {
        question: { en: "Do I have to integrate Twilio, PBX, AND SIP Trunk all together?", bn: "Twilio, PBX ও SIP Trunk—সবগুলোই কি একসাথে নিতে হবে?" },
        answer: {
          en: "No. Voice setup only requires whichever single provider you actually use (Twilio ৳3,000, Cloud PBX ৳5,000, or SIP Trunk ৳3,000 one-time).",
          bn: "না, আপনার প্রতিষ্ঠান যে একটি ভয়েস প্রোভাইডার ব্যবহার করে শুধু সেটিই ইন্টিগ্রেট করলেই চলবে।",
        },
      },
      {
        question: { en: "Can human agents also make manual SIP calls from browser?", bn: "মানুষ এজেন্টরাও কি ব্রাউজার থেকে SIP কল দিতে পারবেন?" },
        answer: {
          en: "Yes! Every chat inside WA Chat includes a 1-click SIP Call Modal with Mute, Loud, Keypad & automatic voice recording.",
          bn: "জি! প্রতিটি চ্যাট ইনবক্সের ওপর থেকেই ১-ক্লিক SIP কলিং মোডাল দিয়ে কথা বলা ও রেকর্ড রাখা যায়।",
        },
      },
    ],
  },

  catalog: {
    slug: "catalog",
    badge: { en: "WHATSAPP COMMERCE & CATALOG", bn: "হোয়াটসঅ্যাপ প্রোডাক্ট ক্যাটালগ" },
    title: {
      en: "Turn WhatsApp Into Your Highest-Converting Mobile Storefront",
      bn: "WhatsApp-এর ভেতরেই সরাসরি প্রোডাক্ট ক্যাটালগ দেখিয়ে অর্ডার নিন",
    },
    subtitle: {
      en: "Sync your Meta Commerce catalog or store website products cleanly. Send individual product photo cards with BDT/USD prices, color/size variations, and direct checkout links in one tap.",
      bn: "আপনার ওয়েবসাইট বা Meta ক্যাটালগ থেকে প্রতিটি পণ্যের আলাদা ছবি, দাম, লিংক ও সাইজ-কালার ভেরিয়েশন সরাসরি WhatsApp চ্যাটে পাঠান।",
    },
    bullets: [
      { en: "Sync Meta Catalogs & Web Products", bn: "Meta ক্যাটালগ ও ওয়েবসাইট সিঙ্ক" },
      { en: "Variation-Aware AI Recommendations", bn: "সাইজ-কালার বুঝে AI প্রোডাক্ট সাজেস্ট" },
      { en: "In-Chat Cart & Order Confirmation", bn: "চ্যাটেই কার্ট ও অর্ডার কনফার্মেশন" },
    ],
    primaryCta: { en: "Connect Your Catalog", bn: "ক্যাটালগ যুক্ত করুন" },
    pricingTag: {
      en: "Included with WhatsApp AI Support & Knowledge Base • Ready for E-Commerce",
      bn: "WhatsApp AI চ্যাট ও প্রোডাক্ট নলেজ বেসের সাথে সম্পূর্ণ প্রস্তুত",
    },
    stats: [
      { value: "2.8x", label: { en: "Faster Checkout vs Web", bn: "দ্রুত অর্ডার কনভার্সন" } },
      { value: "1-Tap", label: { en: "Product Card Sharing", bn: "এক-ট্যাপে প্রোডাক্ট কার্ড" } },
      { value: "100%", label: { en: "Variation Accuracy", bn: "সঠিক ভেরিয়েশন যাচাই" } },
    ],
    capabilitiesTitle: { en: "Frictionless Conversational Commerce", bn: "কথোপকথনের মাধ্যমেই স্মার্ট কেনাকাটা" },
    capabilitiesSubtitle: {
      en: "Eliminate broken links or confusing multi-item dumps—each matched product arrives crystal clear.",
      bn: "একসাথে অপ্রাসঙ্গিক পণ্য না পাঠিয়ে শুধু কাস্টমারের পছন্দের পণ্যের স্পষ্ট ছবি ও বিবরণ পাঠান।",
    },
    capabilities: [
      {
        title: { en: "Strict Relevance Product Matching", bn: "নিখুঁত প্রোডাক্ট ম্যাচিং" },
        description: {
          en: "When a customer asks for a 'casual blazer', AI filters irrelevant electronics and shows only matching blazers.",
          bn: "কাস্টমার ব্লেজার চাইলে ভুল করে চার্জার বা অন্য কিছু না পাঠিয়ে শুধু ম্যাচিং ব্লেজারগুলোই পাঠাবে।",
        },
      },
      {
        title: { en: "Clear Individual Card Formatting", bn: "প্রতিটি প্রোডাক্টের আলাদা ছবি ও লিংক" },
        description: {
          en: "Dispatches separate cards per item with product thumbnail, BDT price, available sizes/colors, and buy link.",
          bn: "একাধিক প্রোডাক্ট হলে প্রতিটির আলাদা মেসেজে ছবি, দাম ও কেনার লিংক পাঠায় যাতে কাস্টমার সহজে বুঝতে পারেন।",
        },
      },
      {
        title: { en: "Voice-to-WhatsApp Catalog Push", bn: "ফোন কলের সাথেই WhatsApp ক্যাটালগ" },
        description: {
          en: "AI voice agents automatically send catalog cards to WhatsApp while discussing products over the phone.",
          bn: "কাস্টমার ফোনে জানতে চাইলেই কলের ভেতরেই WhatsApp-এ ক্যাটালগ পৌঁছে যায়।",
        },
      },
      {
        title: { en: "Shopify / WooCommerce / Custom Sync", bn: "Shopify, WooCommerce ও কাস্টম ওয়েবসাইট" },
        description: {
          en: "Supports real-time product search webhooks plus automated order status alerts on WhatsApp.",
          bn: "যেকোনো ই-কমার্স স্টোর থেকে লাইভ স্টক, দাম ও অর্ডার আপডেট সিঙ্ক হয়।",
        },
      },
    ],
    workflowTitle: { en: "From Chat Inquiry to Paid Order", bn: "চ্যাট থেকে অর্ডার কনফার্মের ধাপ" },
    workflowSteps: [
      { step: "01", title: { en: "Connect Store / Catalog", bn: "স্টোর যুক্ত করুন" }, description: { en: "Link your Meta catalog or store API endpoints in minutes.", bn: "Meta ক্যাটালগ বা ওয়েবসাইট API যুক্ত করুন।" } },
      { step: "02", title: { en: "Customer Asks", bn: "কাস্টমার খুঁজে দেখে" }, description: { en: "Buyer asks by text or voice in Bangla/English.", bn: "বাংলা বা ইংরেজিতে পছন্দের পণ্যের কথা বলে।" } },
      { step: "03", title: { en: "Visual Card Delivery", bn: "কার্ড ডেলিভারি" }, description: { en: "Receives crisp individual photo cards with prices & variations.", bn: "পরিষ্কার ছবি, দাম ও লিংকসহ মেসেজ পায়।" } },
      { step: "04", title: { en: "Verified Order", bn: "অর্ডার কনফার্ম" }, description: { en: "AI verifies color, size, quantity & delivery address cleanly.", bn: "সাইজ-কালার ও পরিমাণ যাচাই করে অর্ডার নিয়ে নেয়।" } },
    ],
    faqs: [
      {
        question: { en: "Can it pull live products directly from our e-commerce site like Valokichu?", bn: "আমাদের নিজস্ব ই-কমার্স সাইট থেকে কি লাইভ প্রোডাক্ট দেখাতে পারবে?" },
        answer: {
          en: "Yes! Wajobab integrates directly with external product APIs and custom search tools to fetch real-time prices, stock, and variations.",
          bn: "হ্যাঁ! আপনার ওয়েবসাইটের প্রোডাক্ট API যুক্ত করে দিলেই লাইভ দাম, ছবি ও স্টক অনুযায়ী কাস্টমারকে দেখাবে।",
        },
      },
    ],
  },

  appointment_booking: {
    slug: "appointment_booking",
    badge: { en: "AI APPOINTMENT & CALENDAR SYNC", bn: "এআই অ্যাপয়েন্টমেন্ট ও মিটিং শিডিউলিং" },
    title: {
      en: "Automate Consultation & Service Bookings Inside WhatsApp & CRM",
      bn: "কাস্টমার চ্যাটে ও কলের মাধ্যমেই অটোমেটিক মিটিং ও অ্যাপয়েন্টমেন্ট বুক করুন",
    },
    subtitle: {
      en: "Eliminate manual scheduling back-and-forth. Let AI qualify prospects, check open slots in your calendar, lock confirmed appointments, and send automated reminders.",
      bn: "ম্যানুয়ালি সময় ঠিক করার ঝামেলা বাদ দিন। AI নিজে থেকেই কাস্টমারের সুবিধা অনুযায়ী স্লট চেক করে মিটিং কনফার্ম ও রিমাইন্ডার পাঠাবে।",
    },
    bullets: [
      { en: "AI Appointment Scheduling Add-on (৳250/mo)", bn: "AI অ্যাপয়েন্টমেন্ট মডিউল মাত্র ৳২৫০/মাস" },
      { en: "Google Calendar & CRM Sync", bn: "ক্যালেন্ডার ও CRM অটো সিঙ্ক" },
      { en: "Automated WhatsApp & SMS Reminders", bn: "অটোমেটিক WhatsApp ও SMS রিমাইন্ডার" },
    ],
    primaryCta: { en: "Automate Bookings", bn: "বুকিং অটোমেট করুন" },
    pricingTag: {
      en: "AI Appointment & Meeting Scheduling: ৳250/mo • Pair with AI Lead Qualification (+৳250/mo)",
      bn: "AI Appointment Scheduling: ৳২৫০/মাস • লিড কোয়ালিফিকেশনের সাথে একসাথে দারুণ কার্যকর",
    },
    stats: [
      { value: "70%", label: { en: "Fewer No-Shows", bn: "নো-শো কমে" } },
      { value: "24/7", label: { en: "Self-Serve Booking", bn: "যেকোনো সময় বুকিং" } },
      { value: "৳250", label: { en: "Monthly Feature Add-on", bn: "মাসিক ফিচার চার্জ" } },
    ],
    capabilitiesTitle: { en: "Built for Clinics, Real Estate, Agencies & Consultants", bn: "ক্লিনিক, রিয়েল এস্টেট ও কনসালট্যান্টদের জন্য সেরা" },
    capabilitiesSubtitle: {
      en: "Capture pre-meeting qualification details automatically before blocking your team's calendar.",
      bn: "মিটিং বুক করার আগেই AI কাস্টমারের প্রয়োজনীয় তথ্য যাচাই করে ক্যালেন্ডারে স্লট লক করে।",
    },
    capabilities: [
      {
        title: { en: "In-Chat Slot Selection", bn: "চ্যাটের ভেতরেই টাইম-স্লট বাছাই" },
        description: {
          en: "Clients choose open dates and times right inside WhatsApp without leaving the conversation.",
          bn: "কোনো ওয়েবসাইটে না গিয়েই কাস্টমার WhatsApp-এ খালি সময় দেখে বুক করতে পারেন।",
        },
      },
      {
        title: { en: "Pre-Booking Lead Qualification", bn: "বুকিংয়ের আগে লিড যাচাই" },
        description: {
          en: "Collect budget, project type, or patient details automatically before confirming the slot.",
          bn: "মিটিংয়ের আগে প্রয়োজনীয় বাজেট, লোকেশন বা সার্ভিসের ধরন সংগ্রহ করে রাখে।",
        },
      },
      {
        title: { en: "Automated WhatsApp + SMS Nudges", bn: "WhatsApp ও SMS রিমাইন্ডার" },
        description: {
          en: "Send smart confirmation + reminder alerts 24h and 2h before meetings so prospects actually show up.",
          bn: "মিটিংয়ের আগে স্বয়ংক্রিয় রিমাইন্ডার যাওয়ায় কাস্টমার উপস্থিত থাকার হার বহুগুণ বাড়ে।",
        },
      },
      {
        title: { en: "One-Click Reschedule Handling", bn: "সহজ রিশিডিউল ও ক্যান্সেলেশন" },
        description: {
          en: "Customers can pick a new time smoothly via chat, freeing old slots instantly.",
          bn: "সময় পরিবর্তনের প্রয়োজন হলে কাস্টমার নিজেই চ্যাটে নতুন সময় বেছে নিতে পারেন।",
        },
      },
    ],
    workflowTitle: { en: "Zero-Friction Booking Journey", bn: "সহজ অ্যাপয়েন্টমেন্ট প্রবাহ" },
    workflowSteps: [
      { step: "01", title: { en: "Lead Engages", bn: "লিড ইনকোয়ারি" }, description: { en: "Prospect asks for a site visit, doctor consult, or demo call.", bn: "কাস্টমার ডেমো, ভিজিট বা অ্যাপয়েন্টমেন্ট চায়।" } },
      { step: "02", title: { en: "AI Qualifies", bn: "AI তথ্য নেয়" }, description: { en: "Gathers name, need, and preferred date cleanly.", bn: "প্রয়োজনীয় তথ্য ও পছন্দের দিন জেনে নেয়।" } },
      { step: "03", title: { en: "Slot Locked", bn: "স্লট কনফার্ম" }, description: { en: "Confirms available timing and logs booking inside CRM.", bn: "খালি স্লট কনফার্ম করে CRM-এ বুকিং সেভ করে।" } },
      { step: "04", title: { en: "Auto Reminders", bn: "অটো রিমাইন্ডার" }, description: { en: "Dispatches timely WhatsApp/SMS reminders prior to meeting.", bn: "নির্ধারিত সময়ের আগে রিমাইন্ডার পৌঁছে দেয়।" } },
    ],
    faqs: [
      {
        question: { en: "Can AI Voice Agents book appointments during a phone call too?", bn: "ফোন কলের ভেতরেও কি AI ভয়েস এজেন্ট অ্যাপয়েন্টমেন্ট বুক করতে পারবে?" },
        answer: {
          en: "Yes! Voice agents and WhatsApp chatbots connect to the exact same CRM & Appointment workflow.",
          bn: "জি! AI ভয়েস এজেন্ট এবং WhatsApp চ্যাটবট দুই জায়গা থেকেই একই ক্যালেন্ডার ও বুকিং সিস্টেম ব্যবহার করে।",
        },
      },
    ],
  },

  whatsapp_forms: {
    slug: "whatsapp_forms",
    badge: { en: "NATIVE WHATSAPP FLOWS & FORMS", bn: "ইন-চ্যাট WHATSAPP ফর্ম ও ডেটা কালেকশন" },
    title: {
      en: "Collect Clean Lead Data & Orders Inside Native WhatsApp Forms",
      bn: "কাস্টমারকে বাইরে না পাঠিয়ে WhatsApp-এর ভেতরেই স্মার্ট ফর্ম পূরণ করান",
    },
    subtitle: {
      en: "Replace low-converting web links with interactive multi-screen WhatsApp forms that sync straight into your CRM pipeline stages and custom fields automatically.",
      bn: "ওয়েবসাইটের ফর্ম লিংকে ড্রপ-অফ কমার দিন শেষ—WhatsApp চ্যাটের ভেতরেই স্টেপ-বাই-স্টেপ ফর্মে তথ্য নিয়ে সরাসরি CRM পাইপলাইনে সেভ করুন।",
    },
    bullets: [
      { en: "3x Higher Completion vs Web Forms", bn: "ওয়েব ফর্মের চেয়ে ৩ গুণ বেশি পূরণ হয়" },
      { en: "Zero Page Redirects or Drop-offs", bn: "কোনো ব্রাউজার রিডাইরেক্ট নেই" },
      { en: "Auto-Maps to CRM Custom Fields", bn: "অটোমেটিক CRM ফিল্ডে ডেটা সেভ" },
    ],
    primaryCta: { en: "Create Native Forms", bn: "WhatsApp ফর্ম তৈরি করুন" },
    pricingTag: {
      en: "Connects seamlessly to 3-Workspace CRM (৳3,000/mo) & AI Lead Qualification (৳250/mo)",
      bn: "৩-ওয়ার্কস্পেস CRM (৳৩,০০০/মাস) ও AI Lead Qualification (৳২৫০/মাস)-এর সাথে সরাসরি কাজ করে",
    },
    stats: [
      { value: "3.1x", label: { en: "Form Completion Lift", bn: "বেশি ফর্ম সাবমিশন" } },
      { value: "0s", label: { en: "External Page Load Time", bn: "লোডিং সময় লাগে না" } },
      { value: "100%", label: { en: "CRM Auto-Sync", bn: "CRM অটো-সিঙ্ক" } },
    ],
    capabilitiesTitle: { en: "Capture Structured Data Inside Chat", bn: "সহজে কাস্টমার ডেটা সংগ্রহের উপায়" },
    capabilitiesSubtitle: {
      en: "Build multi-step lead capture, feedback surveys, service requests, and order forms natively.",
      bn: "সার্ভে, লিড ফর্ম, প্রোপার্টি ভিজিট রিকোয়েস্ট বা অর্ডার ফর্ম—সবই চ্যাটের ভেতর।",
    },
    capabilities: [
      {
        title: { en: "Multi-Screen Step Flows", bn: "স্টেপ-বাই-স্টেপ মাল্টি-স্ক্রিন ফর্ম" },
        description: {
          en: "Organize long forms into quick bite-sized steps with dropdowns, radio pills, and date inputs.",
          bn: "বড় ফর্মকে ছোট ছোট সহজ ধাপে ভাগ করুন যাতে কাস্টমার বিরক্ত না হয়ে পূরণ করেন।",
        },
      },
      {
        title: { en: "Instant CRM Pipeline Trigger", bn: "সাবমিট করলেই CRM পাইপলাইন আপডেট" },
        description: {
          en: "Automatically assign leads, apply tags, and launch Email/SMS follow-ups when a form is submitted.",
          bn: "ফর্ম জমা দেওয়ার সাথে সাথে লিড অটো-অ্যাসাইন হয় ও ফলোআপ শুরু হয়।",
        },
      },
      {
        title: { en: "Smart Field Validation", bn: "সঠিক ফোন, ইমেইল ও সংখ্যা যাচাই" },
        description: {
          en: "Validate phone numbers, budgets, emails, and quantities cleanly before saving.",
          bn: "ভুল ফোন নম্বর বা অসম্পূর্ণ তথ্য ছাড়াই পরিষ্কার ডেটা আপনার কাছে আসে।",
        },
      },
      {
        title: { en: "Automated Follow-Up Confirmation", bn: "সাবমিশনের পর তাৎক্ষণিক কনফার্মেশন" },
        description: {
          en: "Thank buyers immediately in chat and trigger next-step brochures or call callbacks.",
          bn: "ফর্ম পূরণের পর অটোমেটিক ধন্যবাদ, ব্রোশিউর বা কল-ব্যাক শিডিউল হয়ে যায়।",
        },
      },
    ],
    workflowTitle: { en: "How Native Chat Forms Convert", bn: "WhatsApp ফর্ম যেভাবে কাজ করে" },
    workflowSteps: [
      { step: "01", title: { en: "Design Fields", bn: "ফর্ম ডিজাইন" }, description: { en: "Drag inputs, dropdowns & validation inside the dashboard.", bn: "প্রয়োজনীয় প্রশ্ন ও অপশন সেট করুন।" } },
      { step: "02", title: { en: "Trigger in Chat", bn: "চ্যাটে ওপেন" }, description: { en: "Bot sends native form button during conversation.", bn: "চ্যাটের মধ্যে বাটনে ক্লিক করেই ফর্ম ওপেন হয়।" } },
      { step: "03", title: { en: "User Submits", bn: "সহজ সাবমিশন" }, description: { en: "Pre-filled phone & smooth mobile inputs finish in seconds.", bn: "কয়েক সেকেন্ডেই মোবাইল থেকে পূরণ সম্পন্ন হয়।" } },
      { step: "04", title: { en: "CRM + Follow-Up", bn: "CRM ও ফলোআপ" }, description: { en: "Data creates a tracked deal & starts automated follow-up.", bn: "CRM-এ লিড সেভ হয়ে অটো ফলোআপ শুরু হয়।" } },
    ],
    faqs: [
      {
        question: { en: "Does the customer leave WhatsApp when filling out a form?", bn: "ফর্ম পূরণ করতে গেলে কি কাস্টমারকে WhatsApp থেকে বের হতে হবে?" },
        answer: {
          en: "No! Native WhatsApp Flows open right inside the WhatsApp app smoothly on both Android and iOS.",
          bn: "না, WhatsApp অ্যাপের ভেতরেই স্মুথভাবে ফর্মটি ওপেন ও সাবমিট হয়ে যায়।",
        },
      },
    ],
  },

  ctwa: {
    slug: "ctwa",
    badge: { en: "CLICK-TO-WHATSAPP ADS • ATTRIBUTION", bn: "CLICK-TO-WHATSAPP অ্যাড ও লিড ট্র্যাকিং" },
    title: {
      en: "Turn Every Facebook & Instagram Ad Click Into an Instant Qualified Lead",
      bn: "Facebook ও Instagram অ্যাডের প্রতি ক্লিক রূপান্তর করুন নিশ্চিত সেলসে",
    },
    subtitle: {
      en: "See the exact ad image, headline, and campaign source directly inside your inbox the moment a user messages you—then let AI qualify and close them 24/7.",
      bn: "কাস্টমার অ্যাডে ক্লিক করে মেসেজ দিলেই ইনবক্সে সেই অ্যাডের ছবি ও ক্যাম্পেইন ডিটেইলস দেখুন—আর AI সাথে সাথেই প্রোডাক্ট বুঝিয়ে লিড কোয়ালিফাই করে নেবে।",
    },
    bullets: [
      { en: "Permanent Ad Thumbnail Capture", bn: "অ্যাডের ছবি ও লিংক স্থায়ীভাবে ইনবক্সে সেভ" },
      { en: "Instant AI Greeting By Ad Product", bn: "অ্যাডের প্রোডাক্ট অনুযায়ী AI-এর স্মার্ট উত্তর" },
      { en: "Full Meta ROAS & Lead Tracking", bn: "Meta অ্যাড অ্যাট্রিবিউশন ও ROAS হিসাব" },
    ],
    primaryCta: { en: "Connect Meta Ad Accounts", bn: "Meta অ্যাডস যুক্ত করুন" },
    pricingTag: {
      en: "Works seamlessly with CRM + WhatsApp Chat (৳3,250/mo) & Full Sales Assist (৳4,500/mo)",
      bn: "CRM + WhatsApp Chat (৳৩,২৫০/মাস) ও Full Sales Assist (৳৪,৫০০/মাস)-এর সাথে সেরা কাজ করে",
    },
    stats: [
      { value: "2.6x", label: { en: "Higher Ad-to-Chat Conversion", bn: "বেশি অ্যাড কনভার্সন" } },
      { value: "<3s", label: { en: "Instant AI First Response", bn: "প্রথম উত্তরের সময়" } },
      { value: "100%", label: { en: "Ad Image & Source Saved", bn: "অ্যাড ছবি ও সোর্স ট্র্যাকিং" } },
    ],
    capabilitiesTitle: { en: "Never Lose Paid Ad Budget to Slow Replies", bn: "অ্যাডের বাজেট নষ্ট হওয়া বন্ধ করুন" },
    capabilitiesSubtitle: {
      en: "Every ad click is expensive—greet prospects immediately with the exact context of the ad they clicked.",
      bn: "অ্যাড থেকে আসা কাস্টমার কয়েক সেকেন্ডের মধ্যে রিপ্লাই না পেলে চলে যায়—Wajobab তাৎক্ষণিক রেসপন্স নিশ্চিত করে।",
    },
    capabilities: [
      {
        title: { en: "Permanent Local Ad Thumbnail Storage", bn: "স্থায়ীভাবে অ্যাড ছবি ইনবক্সে প্রদর্শন" },
        description: {
          en: "Automatically caches Meta ad images locally so referral previews never break or expire in chat history.",
          bn: "Facebook-এর লিংক মেয়াদ উত্তীর্ণ হলেও আমাদের ইনবক্সে অ্যাডের ছবি স্থায়ীভাবে সেভ থাকে।",
        },
      },
      {
        title: { en: "Product-Aware AI Context", bn: "অ্যাড অনুযায়ী AI উত্তর" },
        description: {
          en: "AI reads the ad headline and caption to answer price, stock, and delivery questions without asking 'which product?'.",
          bn: "কাস্টমারকে জিজ্ঞাসা না করেই AI অ্যাডের প্রোডাক্ট চিনে দাম ও ডেলিভারি চার্জ জানিয়ে দেয়।",
        },
      },
      {
        title: { en: "Campaign Source Tagging in CRM", bn: "CRM-এ অটো অ্যাড ট্যাগ ও রিপোর্টিং" },
        description: {
          en: "Auto-tags every incoming ad lead with Campaign & Ad ID for clear ROAS tracking.",
          bn: "কোন অ্যাড থেকে কতজন কাস্টমার এল ও কত টাকা সেল হলো তার পরিষ্কার হিসাব থাকে।",
        },
      },
      {
        title: { en: "Mid-Night Ad Lead Capture", bn: "রাত ২টাতেও অ্যাড লিড হারাবে না" },
        description: {
          en: "Your 24/7 AI Sales Agent welcomes night-time Facebook shoppers, shows variations, and captures orders.",
          bn: "অফিস বন্ধ থাকলেও রাতের অ্যাড থেকে আসা কাস্টমারদের সাথে কথা বলে অর্ডার কনফার্ম করে।",
        },
      },
    ],
    workflowTitle: { en: "Ad Click to Confirmed Revenue", bn: "অ্যাড ক্লিক থেকে অর্ডার পর্যন্ত" },
    workflowSteps: [
      { step: "01", title: { en: "Customer Taps Ad", bn: "অ্যাডে ক্লিক" }, description: { en: "Shopper sees your Facebook/IG offer and taps Send Message.", bn: "কাস্টমার ফেসবুক/ইনস্টাগ্রাম অ্যাডে Send Message ক্লিক করে।" } },
      { step: "02", title: { en: "Context Captured", bn: "অ্যাড ছবি ও আইডি সেভ" }, description: { en: "Wajobab caches the ad photo, title & referral ID immediately.", bn: "ইনবক্সে অ্যাডের ছবি, শিরোনাম ও ক্যাম্পেইন আইডি চলে আসে।" } },
      { step: "03", title: { en: "AI Replies & Guides", bn: "AI তাৎক্ষণিক কথা বলে" }, description: { en: "Greets warmly in Bangla/English with exact price & variations.", bn: "সাথে সাথে প্রোডাক্টের দাম ও ভেরিয়েশন জানিয়ে অর্ডার নেয়।" } },
      { step: "04", title: { en: "Tracked in CRM", bn: "ROAS ট্র্যাকিং" }, description: { en: "Deal closes with full attribution back to your Meta Ad.", bn: "কোন অ্যাড থেকে সেল হলো তার পূর্ণাঙ্গ হিসাব CRM-এ সেভ হয়।" } },
    ],
    faqs: [
      {
        question: { en: "Why do Meta Ad preview images break in other CRMs, and how does Wajobab solve it?", bn: "অনেক সফটওয়্যারে অ্যাডের ছবি দেখায় না কেন, আর Wajobab কীভাবে সমাধান করে?" },
        answer: {
          en: "Meta's temporary CDN URLs expire quickly. Wajobab downloads and permanently caches CTWA ad images to your own server the instant the webhook arrives.",
          bn: "Meta-র লিংক দ্রুত এক্সপায়ার হয়। Wajobab মেসেজ আসা মাত্রই অ্যাডের ছবি আপনার সার্ভারে স্থায়ীভাবে সেভ করে রাখে—তাই কখনো ছবি ভাঙে না।",
        },
      },
    ],
  },
};
