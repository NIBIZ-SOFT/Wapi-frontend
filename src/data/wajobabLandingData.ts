export type LandingLocale = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface SolutionLineItem {
  id: string;
  name: LocalizedText;
  chargeType: LocalizedText;
  chargeKind: "monthly" | "addon" | "onetime";
  priceBdt: number;
  priceSuffix?: LocalizedText;
  priceNote?: LocalizedText;
  selectable?: boolean;
  defaultSelected?: boolean;
}

export interface SolutionModuleGroup {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summaryNote: LocalizedText;
  items: SolutionLineItem[];
}

export interface StarterPackage {
  id: string;
  code: string;
  name: LocalizedText;
  tagline: LocalizedText;
  badge?: LocalizedText;
  popular?: boolean;
  monthlyLabel: LocalizedText;
  monthlyAmount: number;
  monthlyBreakdown: LocalizedText;
  setupLabel: LocalizedText;
  setupAmountText: LocalizedText;
  highlights: LocalizedText[];
  setupIncludes: LocalizedText;
  ctaLabel: LocalizedText;
}

export const LANDING_COPY = {
  brand: {
    name: "Wajobab.chat",
    concernOf: {
      en: "A Concern of Nibiz Soft",
      bn: "নিবিজ সফট (Nibiz Soft)-এর একটি কনসার্ন",
    },
    company: "Nibiz Soft",
    phone: "+880 1968-402925",
    rawPhone: "8801968402925",
    email: "support@wajobab.chat",
    location: {
      en: "Dhaka, Bangladesh • Serving Global Teams",
      bn: "ঢাকা, বাংলাদেশ • দেশ ও বিদেশের ব্যবসার জন্য",
    },
  },
  nav: {
    home: { en: "Home", bn: "হোম" },
    features: { en: "Solutions", bn: "সলিউশন" },
    howItWorks: { en: "How It Works", bn: "কাজের ধাপ" },
    pricing: { en: "Pricing & Packages", bn: "প্রাইসিং ও প্যাকেজ" },
    faq: { en: "FAQ", bn: "প্রশ্নোত্তর" },
    contact: { en: "Contact", bn: "যোগাযোগ" },
    signIn: { en: "Sign In", bn: "সাইন ইন" },
    dashboard: { en: "Go to Dashboard", bn: "ড্যাশবোর্ডে যান" },
    bookDemo: { en: "Book Free Demo", bn: "ফ্রি ডেমো নিন" },
  },
  hero: {
    badge: {
      en: "WAJOBAB.CHAT • A CONCERN OF NIBIZ SOFT",
      bn: "WAJOBAB.CHAT • নিবিজ সফট (NIBIZ SOFT)-এর একটি কনসার্ন",
    },
    title: {
      en: "Turn Every Call, WhatsApp & Email Into Closed Revenue — Automatically",
      bn: "হোয়াটসঅ্যাপ চ্যাট, এআই ভয়েস কল ও সেলস সিআরএম — এক প্ল্যাটফর্মে পুরো ব্যবসার অটোমেশন",
    },
    description: {
      en: "Unify Multi-Workspace Sales CRM, Official WhatsApp Cloud API AI Chatbots, Gemini Live AI Voice Calling (PBX/SIP/Twilio), Email & SMS Follow-ups, and Human Agent Handover in one transparent platform built by Nibiz Soft.",
      bn: "একই সাথে সেলস CRM, অফিসিয়াল WhatsApp Cloud API এআই চ্যাটবট, ২৪/৭ AI ভয়েস কলিং (PBX/SIP/Twilio), ইমেইল-SMS ফলোআপ এবং লাইভ হিউম্যান এজেন্ট ট্রান্সফার — সবকিছু এক ড্যাশবোর্ড থেকে পরিচালনা করুন।",
    },
    primaryCta: {
      en: "Start Free Trial",
      bn: "ফ্রি শুরু করুন",
    },
    secondaryCta: {
      en: "Explore Packages & Calculator",
      bn: "প্যাকেজ ও খরচ হিসাব করুন",
    },
    trustPills: [
      { en: "Official Meta Cloud API", bn: "অফিশিয়াল Meta Cloud API" },
      { en: "24/7 Gemini AI Voice & SIP/PBX", bn: "২৪/৭ AI ভয়েস কল ও SIP/PBX" },
      { en: "Transparent 3-Part Pricing", bn: "স্বচ্ছ ৩-ধাপের প্রাইসিং" },
      { en: "Built for BD & Global Teams", bn: "দেশি ও গ্লোবাল ব্যবসার জন্য" },
    ],
    floatingVoice: {
      title: { en: "AI Voice Agent • Ext 100", bn: "এআই ভয়েস এজেন্ট • Ext 100" },
      status: { en: "Live Gemini Audio + Auto Recording", bn: "লাইভ ভয়েস কল + অটো রেকর্ডিং" },
    },
    floatingChat: {
      title: { en: "WhatsApp + CRM Synced", bn: "WhatsApp + CRM অটো সিঙ্ক" },
      status: { en: "Lead Qualified & Catalog Sent", bn: "লিড কোয়ালিফাই ও প্রোডাক্ট সেন্ড" },
    },
    statsBarTitle: {
      en: "Engineered by Nibiz Soft for High-Growth Sales & Customer Support Teams",
      bn: "Nibiz Soft-এর প্রযুক্তিতে তৈরি — সেলস, ই-কমার্স ও কাস্টমার সাপোর্ট টিমের বিশ্বস্ত প্ল্যাটফর্ম",
    },
    stats: [
      { value: "3x", label: { en: "Faster Lead Response", bn: "দ্রুত লিড রেসপন্স" } },
      { value: "24/7", label: { en: "AI Voice & Chat Coverage", bn: "এআই ভয়েস ও চ্যাট সাপোর্ট" } },
      { value: "100%", label: { en: "Call Logs & Voice Recording", bn: "কল লগ ও ভয়েস রেকর্ডিং" } },
      { value: "৳3,000", label: { en: "CRM Starting Monthly", bn: "মাসিক CRM শুরু মাত্র" } },
    ],
  },
  featuresHeader: {
    badge: { en: "COMPLETE BUSINESS SUITE", bn: "সম্পূর্ণ বিজনেস সলিউশন" },
    title: {
      en: "Everything You Need to Capture, Nurture & Convert Customers",
      bn: "লিড সংগ্রহ থেকে শুরু করে কল, চ্যাট ও অর্ডার কনফার্মেশন — সব এক জায়গায়",
    },
    description: {
      en: "Start with our solid 3-Workspace CRM foundation and plug in WhatsApp AI Chat, AI Voice Calling, Email Automation, or SMS workflows whenever you grow.",
      bn: "প্রথমে ৩-ওয়ার্কস্পেস CRM দিয়ে শুরু করুন, আর প্রয়োজন অনুযায়ী WhatsApp AI চ্যাট, AI ভয়েস কলিং, ইমেইল এবং SMS অটোমেশন যুক্ত করুন।",
    },
    cta: { en: "Build Your Package Now", bn: "আপনার প্যাকেজ সাজান" },
  },
  features: [
    {
      badge: { en: "CORE FOUNDATION", bn: "মূল ভিত্তি • CRM" },
      title: {
        en: "Multi-Workspace CRM & Automated Sales Pipeline",
        bn: "মাল্টি-ওয়ার্কস্পেস CRM ও সেলস পাইপলাইন অটোমেশন",
      },
      description: {
        en: "Organize multiple concerns or branches under 3 workspaces in one account. Automate lead stages, follow-up reminders, role permissions, 5 analytics reports, and AI-powered lead generation.",
        bn: "একই অ্যাকাউন্টে ৩টি ওয়ার্কস্পেস/ব্রাঞ্চ ম্যানেজ করুন। সেলস পাইপলাইন, অটোমেটিক ফলোআপ, ইউজার রোল ম্যানেজমেন্ট, ৫টি অ্যানালিটিক্স রিপোর্ট এবং AI লিড জেনারেশন দিয়ে সেলস টিমকে গুছিয়ে নিন।",
      },
      bullets: [
        { en: "3 Workspaces included in Base CRM (৳3,000/mo)", bn: "বেস CRM-এ ৩টি ওয়ার্কস্পেস অন্তর্ভুক্ত (৳৩,০০০/মাস)" },
        { en: "Visual Sales Pipeline & Follow-up Automation (+৳550/mo)", bn: "সেলস পাইপলাইন ও ফলোআপ অটোমেশন (+৳৫৫০/মাস)" },
        { en: "AI Lead Generation & 5 Custom Analytics Reports", bn: "AI লিড জেনারেশন ও ৫টি অ্যানালিটিক্স রিপোর্ট" },
      ],
      image: "/assets/images/landing/feature-crm-pipeline.png",
    },
    {
      badge: { en: "WHATSAPP & OMNICHANNEL", bn: "WHATSAPP এআই চ্যাট" },
      title: {
        en: "Official WhatsApp Cloud API Chatbot + Instant Human Takeover",
        bn: "অফিশিয়াল WhatsApp AI চ্যাটবট ও তাৎক্ষণিক হিউম্যান হ্যান্ডওভার",
      },
      description: {
        en: "Train your AI agent on your exact products, prices, variations, and business policies. Answer buyer questions 24/7, send multi-product cards, and transfer complex chats to live human agents seamlessly.",
        bn: "আপনার ব্যবসার প্রোডাক্ট, দাম, সাইজ/কালার ও সার্ভিস নলেজ দিয়ে AI-কে ট্রেইন করুন। কাস্টমারের প্রশ্নের তাৎক্ষণিক উত্তর ও প্রোডাক্ট কার্ড পাঠানোর পাশাপাশি প্রয়োজনে লাইভ এজেন্টের কাছে চ্যাট ট্রান্সফার করুন।",
      },
      bullets: [
        { en: "Official Meta Cloud API + Smart Fallback Auto-Reply", bn: "অফিশিয়াল Meta Cloud API ও ডিলেড হিউম্যান ফলব্যাক" },
        { en: "Product & Service Knowledge Base Training", bn: "প্রোডাক্ট ও সার্ভিস নলেজ বেস ট্রেনিং" },
        { en: "Unified Shared Inbox for WhatsApp, FB & Instagram", bn: "WhatsApp, Facebook ও Instagram একই ইনবক্সে" },
      ],
      image: "/assets/images/landing/feature-omnichannel-chat.png",
    },
    {
      badge: { en: "AI VOICE & CLOUD PBX", bn: "এআই ভয়েস কলিং ও SIP/PBX" },
      title: {
        en: "Natural Gemini AI Voice Calling & Live SIP/PBX Extension Routing",
        bn: "প্রাকৃতিক AI ভয়েস কলিং ও লাইভ SIP / PBX এক্সটেনশন রাউটিং",
      },
      description: {
        en: "Handle inbound & outbound calls in fluent Bangla and English. Connect via SIP Trunk, Cloud PBX, or Twilio—with built-in Web Softphone modal, Mute/Loud controls, live call recording, and instant transfer to Ext 101/102.",
        bn: "বাংলা ও ইংরেজিতে ন্যাচারাল AI ভয়েস কলিং। আপনার বিদ্যমান SIP Trunk, IP-PBX অথবা Twilio-এর সাথে যুক্ত করে ইনবাউন্ড/আউটবাউন্ড কল, ওয়েব সফটফোন মোডাল, অটো কল রেকর্ডিং ও হিউম্যান এক্সটেনশন ট্রান্সফার চালু করুন।",
      },
      bullets: [
        { en: "Supports SIP Trunk, PBX / Cloud Telephony & Twilio", bn: "SIP Trunk, PBX / Cloud Telephony ও Twilio সাপোর্ট" },
        { en: "One-Click Web Calling Modal with Full Voice Recording", bn: "ওয়েব চ্যাট থেকেই ওয়ান-ক্লিক কল ও অটো ভয়েস রেকর্ডিং" },
        { en: "Shared Memory Between Voice Calls & WhatsApp Chats", bn: "কল ও চ্যাটের মধ্যে শেয়ার্ড কাস্টমার মেমোরি" },
      ],
      image: "/assets/images/landing/feature-ai-voice.png",
    },
    {
      badge: { en: "EMAIL, SMS & SCHEDULING", bn: "ইমেইল, SMS ও অ্যাপয়েন্টমেন্ট" },
      title: {
        en: "AI Email Automation, Automated SMS & Meeting Scheduling",
        bn: "AI ইমেইল অটোমেশন, SMS ও স্মার্ট অ্যাপয়েন্টমেন্ট বুকিং",
      },
      description: {
        en: "Connect Gmail, Google Workspace, or custom email servers for instant AI replies and scheduled follow-ups. Qualify leads automatically via SMS/Chat and book confirmed meetings without back-and-forth.",
        bn: "Gmail, Google Workspace বা কাস্টম ইমেইল সার্ভারে অটোমেটিক AI রিপ্লাই ও নিয়মিত ফলোআপ সেট করুন। পাশাপাশি লিড কোয়ালিফিকেশন, SMS কমিউনিকেশন ও অটোমেটিক মিটিং শিডিউলিং চালু করুন।",
      },
      bullets: [
        { en: "AI Email Reply & Automated Follow-up (৳250/mo each)", bn: "AI ইমেইল রিপ্লাই ও অটো ফলোআপ (প্রতিটি ৳২৫০/মাস)" },
        { en: "Gmail / Google Workspace & Custom Server Setup", bn: "Gmail / Google Workspace ও ইমেইল সার্ভার সেটআপ" },
        { en: "AI Lead Qualification & Appointment Scheduling", bn: "AI লিড কোয়ালিফিকেশন ও অ্যাপয়েন্টমেন্ট শিডিউলিং" },
      ],
      image: "/assets/images/landing/feature-email-sms.png",
    },
    {
      badge: { en: "ECOMMERCE & ADS", bn: "ই-কমার্স ও মেটা অ্যাডস" },
      title: {
        en: "Click-to-WhatsApp Ad Attribution & Automated Store Sync",
        bn: "Click-to-WhatsApp অ্যাড ট্র্যাকিং ও ই-কমার্স অর্ডার অটোমেশন",
      },
      description: {
        en: "See the exact Facebook/Instagram Ad image and details the moment a lead messages you. Sync WooCommerce, Shopify, or custom catalogs so AI recommends exact products and collects order variations.",
        bn: "ফেসবুক বা ইনস্টাগ্রাম অ্যাড থেকে কাস্টমার মেসেজ দেওয়া মাত্রই অ্যাডের ছবি ও ডিটেইলস দেখুন। ওয়েবসাইটের প্রোডাক্ট, সাইজ/কালার ভেরিয়েশন ও দাম AI অটোমেটিক কাস্টমারকে বুঝিয়ে অর্ডার নিয়ে নেবে।",
      },
      bullets: [
        { en: "Permanent Ad Thumbnail & Source Attribution in Inbox", bn: "ইনবক্সেই অ্যাডের ছবি ও সোর্স ডিটেইলস অটো সেভ" },
        { en: "Order Variation & Quantity Validation by AI", bn: "অর্ডার নেওয়ার সময় ভেরিয়েশন ও পরিমাণ যাচাই" },
        { en: "Automated Order, Dispatch & Delivery Alerts", bn: "অর্ডার কনফার্মেশন ও ডেলিভারি নোটিফিকেশন" },
      ],
      image: "/assets/images/landing/feature-ecommerce-ads.png",
    },
  ],
  howItWorks: {
    badge: { en: "SIMPLE ONBOARDING", bn: "সহজ শুরু" },
    title: {
      en: "From First Consultation to Live AI Automation in 4 Clear Steps",
      bn: "মাত্র ৪টি ধাপে আপনার পুরো বিজনেস অটোমেশন লাইভ করুন",
    },
    items: [
      {
        step: 1,
        tagline: { en: "SCOPE & PROFILE (৳0)", bn: "ধাপ ১ • স্কোপ ও প্রোফাইল (৳০)" },
        title: { en: "Map Concerns, Workspaces & Channels", bn: "কোম্পানি প্রোফাইল ও চ্যানেল নির্ধারণ" },
        description: {
          en: "We verify how many workspaces, WhatsApp numbers, email accounts, and voice extensions your business needs before quoting.",
          bn: "শুরুতেই আপনার কয়টি ওয়ার্কস্পেস, WhatsApp নম্বর, ইমেইল অ্যাকাউন্ট ও ভয়েস এক্সটেনশন লাগবে তা পরিষ্কারভাবে নির্ধারণ করা হয়।",
        },
        bullets: [
          { en: "Company Profile Configuration: ৳0", bn: "কোম্পানি প্রোফাইল কনফিগারেশন: ৳০" },
          { en: "No hidden mandatory add-ons", bn: "অপ্রয়োজনীয় বাধ্যতামূলক চার্জ নেই" },
        ],
      },
      {
        step: 2,
        tagline: { en: "SETUP & CONNECT", bn: "ধাপ ২ • সফটওয়্যার সেটআপ" },
        title: { en: "Deploy CRM, WhatsApp API & SIP/Email", bn: "CRM, WhatsApp ও SIP/ইমেইল ইন্টিগ্রেশন" },
        description: {
          en: "Our engineering team configures your 3-workspace CRM, official Meta Cloud API, Gmail/SMTP, or PBX/SIP trunk cleanly.",
          bn: "আমাদের ইঞ্জিনিয়ারিং টিম আপনার CRM, Meta WhatsApp API, Gmail/SMTP বা PBX/SIP ট্রাঙ্ক সম্পূর্ণ রেডি করে দেয়।",
        },
        bullets: [
          { en: "One-time transparent integration fee", bn: "এককালীন স্বচ্ছ সেটআপ ও ইন্টিগ্রেশন ফি" },
          { en: "Works with existing BD IP-PBX numbers", bn: "আপনার বর্তমান বাংলাদেশি IP-PBX-ও কাজ করবে" },
        ],
      },
      {
        step: 3,
        tagline: { en: "AI KNOWLEDGE BASE", bn: "ধাপ ৩ • AI ট্রেইনিং" },
        title: { en: "Train AI on Your Products & Sales Playbook", bn: "প্রোডাক্ট ও সেলস নলেজ দিয়ে AI প্রশিক্ষণ" },
        description: {
          en: "We structure your product catalog, pricing rules, FAQs, and sales scripts so AI responds accurately in Bangla or English.",
          bn: "আপনার পণ্যের ক্যাটালগ, দাম, ডেলিভারি নিয়ম ও সেলস স্ক্রিপ্ট দিয়ে AI-কে তৈরি করা হয় যাতে ভুল উত্তর না দেয়।",
        },
        bullets: [
          { en: "Product & Service Knowledge Base setup", bn: "প্রোডাক্ট ও সার্ভিস নলেজ বেস সেটআপ" },
          { en: "Bangla + English bilingual understanding", bn: "বাংলা, বাংলিশ ও ইংরেজি তিন ভাষাতেই দক্ষ" },
        ],
      },
      {
        step: 4,
        tagline: { en: "LAUNCH & SCALE", bn: "ধাপ ৪ • লাইভ ও মনিটরিং" },
        title: { en: "Go Live With Full Logs, Recordings & Analytics", bn: "লাইভ কল/চ্যাট ও অ্যানালিটিক্স মনিটরিং" },
        description: {
          en: "Monitor every WhatsApp chat, AI voice recording, email reply, and pipeline deal live—with instant human takeover whenever needed.",
          bn: "লাইভ ইনবক্সে প্রতিটি চ্যাট, কল রেকর্ডিং, ইমেইল এবং সেলস পাইপলাইন দেখুন—দরকার হলেই সাথে সাথে হিউম্যান টেকওভার করুন।",
        },
        bullets: [
          { en: "Full call logs & voice recordings saved", bn: "সব কলের লগ ও ভয়েস রেকর্ডিং সংরক্ষণ" },
          { en: "Pay only for active features + AI usage", bn: "শুধু ব্যবহৃত ফিচার ও টোকেন অনুযায়ী বিল" },
        ],
      },
    ],
  },
  solutionMatcher: {
    badge: { en: "RECOMMENDED BY BUSINESS TYPE", bn: "কোন ব্যবসার জন্য কোনটি সেরা?" },
    title: {
      en: "Which Starter Option Fits Your Business Today?",
      bn: "আপনার ব্যবসার ধরন অনুযায়ী কোন প্যাকেজ দিয়ে শুরু করবেন?",
    },
    description: {
      en: "Pick your current bottleneck and jump directly to the matching starter package.",
      bn: "আপনার ব্যবসার বর্তমান চাহিদা সিলেক্ট করুন এবং সাথে সাথে সঠিক স্টার্টার প্যাকেজটি দেখুন।",
    },
    rows: [
      {
        packageId: "pkg-a",
        situation: { en: "New / Growing Business", bn: "নতুন বা ছোট ব্যবসা" },
        recommended: { en: "A. CRM Starter", bn: "A. CRM Starter" },
        monthlyBdt: "৳3,000/mo",
        reason: {
          en: "Bring all leads, customers, and sales follow-ups into one structured dashboard first.",
          bn: "প্রথমে সব লিড, কাস্টমার ও সেলস তথ্য এক জায়গায় গুছিয়ে আনুন।",
        },
      },
      {
        packageId: "pkg-b",
        situation: { en: "High Email Inquiry Volume", bn: "ইমেইলে বেশি ইনকোয়ারি আসে" },
        recommended: { en: "B. CRM + Email", bn: "B. CRM + Email" },
        monthlyBdt: "৳3,500/mo",
        reason: {
          en: "Ensure instant AI email replies and consistent automated follow-ups without missed inquiries.",
          bn: "দ্রুত AI ইমেইল রিপ্লাই ও নিয়মিত অটো ফলোআপ নিশ্চিত করুন।",
        },
      },
      {
        packageId: "pkg-c",
        situation: { en: "Most Customers on WhatsApp", bn: "WhatsApp-এ বেশি কাস্টমার" },
        recommended: { en: "C. CRM + WhatsApp Chat", bn: "C. CRM + WhatsApp Chat" },
        monthlyBdt: "৳3,250/mo",
        reason: {
          en: "Automate product Q&A, order taking, and 24/7 support directly on official WhatsApp.",
          bn: "প্রাথমিক প্রশ্নের উত্তর, প্রোডাক্ট দেখানো ও সাপোর্ট ২৪/৭ অটোমেট করুন।",
        },
      },
      {
        packageId: "pkg-d",
        situation: { en: "Sales Team Makes Phone Calls", bn: "সেলস টিমকে ফোনে কথা বলতে হয়" },
        recommended: { en: "D. CRM + AI Calling", bn: "D. CRM + AI Calling" },
        monthlyBdt: "৳3,500/mo",
        reason: {
          en: "Automate lead calls, qualification, and seamlessly forward hot prospects to human extensions.",
          bn: "লিডকে কল, কোয়ালিফিকেশন ও প্রয়োজনমতো হিউম্যান এজেন্টে কল হ্যান্ডওভার করুন।",
        },
      },
      {
        packageId: "pkg-e",
        situation: { en: "Multi-Channel Selling at Scale", bn: "একাধিক চ্যানেলে বিক্রি ও মার্কেটিং" },
        recommended: { en: "E. Full Sales Assist", bn: "E. Full Sales Assist" },
        monthlyBdt: "৳4,500/mo",
        reason: {
          en: "Launch CRM, AI Email, WhatsApp Chat, Lead Qualification & Appointment booking together.",
          bn: "CRM, ইমেইল, চ্যাট, লিড কোয়ালিফিকেশন ও অ্যাপয়েন্টমেন্ট ওয়ার্কফ্লো একসাথে চালু করুন।",
        },
      },
    ],
  },
  pricingHeader: {
    badge: { en: "TRANSPARENT 3-PART PRICING", bn: "স্বচ্ছ ৩-ধাপের প্রাইসিং" },
    title: {
      en: "Clear Pricing Built for Bangladesh & Global Teams",
      bn: "কীভাবে প্রাইসিং বুঝবেন — কোনো গোপন চার্জ নেই",
    },
    description: {
      en: "Every solution is broken into 3 clear parts so you know your exact one-time setup cost, predictable monthly software fee, and actual usage-based variable cost upfront.",
      bn: "প্রতিটি সলিউশনের খরচ ৩টি পরিষ্কার ভাগে ভাগ করা: (১) এককালীন Setup ও Integration, (২) মাসিক Software ও Feature Charge, (৩) ব্যবহার অনুযায়ী Variable Cost—যাতে শুরুতে ও প্রতি মাসে কত খরচ হবে তা সহজেই বুঝতে পারেন।",
    },
    threeParts: [
      {
        step: "01",
        title: { en: "One-Time Setup & Integration", bn: "এককালীন Setup / Integration" },
        desc: {
          en: "Initial software deployment, WhatsApp Cloud API, Email server, SIP/PBX trunk, and custom AI knowledge base training.",
          bn: "সফটওয়্যার সেটআপ, WhatsApp API, ইমেইল সার্ভার, SIP/PBX ট্রাঙ্ক এবং ব্যবসার তথ্য দিয়ে AI নলেজ বেস ট্রেনিং।",
        },
      },
      {
        step: "02",
        title: { en: "Monthly Software & Features", bn: "মাসিক Software ও Feature Charge" },
        desc: {
          en: "Predictable monthly subscription starting at ৳3,000/mo for 3-workspace CRM, plus modular add-ons starting at ৳100–৳500/mo.",
          bn: "৩-ওয়ার্কস্পেস বেস CRM মাত্র ৳৩,০০০/মাস থেকে শুরু, সাথে প্রয়োজন অনুযায়ী ৳১০০–৳৫০০/মাসের মডুলার ফিচার।",
        },
      },
      {
        step: "03",
        title: { en: "Usage-Based Variable Cost", bn: "ব্যবহার অনুযায়ী Variable Cost" },
        desc: {
          en: "Pay-as-you-go for AI tokens (from $5–$8 per 1M tokens), SMS, or third-party voice minutes based on your real volume.",
          bn: "AI টোকেন (প্রতি 1M টোকেন $5–$8), SMS বা তৃতীয় পক্ষের ভয়েস মিনিট—শুধু প্রকৃত ব্যবহারের ওপর ভিত্তি করে।",
        },
      },
    ],
  },
  starterPackages: [
    {
      id: "pkg-a",
      code: "A",
      name: { en: "CRM Starter", bn: "CRM Starter" },
      tagline: {
        en: "Solid CRM foundation for 3 Workspaces",
        bn: "নতুন বা ছোট ব্যবসার মূল ভিত্তি (৩ ওয়ার্কস্পেস)",
      },
      monthlyLabel: { en: "Monthly Software", bn: "মাসিক চার্জ" },
      monthlyAmount: 3000,
      monthlyBreakdown: {
        en: "Base CRM (3 Workspaces). Add Pipeline + Role + Analytics anytime for ৳4,150/mo.",
        bn: "বেস CRM (৩ ওয়ার্কস্পেস)। Pipeline, Role ও Analytics নিলে মোট ৳৪,১৫০/মাস।",
      },
      setupLabel: { en: "One-Time Setup", bn: "এককালীন সেটআপ" },
      setupAmountText: { en: "৳20,000 (if needed)", bn: "প্রয়োজন হলে ৳২০,০০০" },
      setupIncludes: {
        en: "Initial Software Setup & Company Profile Config (৳0)",
        bn: "Initial Software Setup ও Company Profile Config (৳০)",
      },
      highlights: [
        { en: "CRM & Sales Management (3 Workspaces)", bn: "CRM ও সেলস ম্যানেজমেন্ট (৩ ওয়ার্কস্পেস)" },
        { en: "Lead & Customer Central Database", bn: "সব লিড ও কাস্টমার তথ্য এক জায়গায়" },
        { en: "Optional AI Lead Gen Add-on (+৳3,000/mo)", bn: "চাইলে AI লিড জেনারেশন (+৳৩,০০০/মাস)" },
      ],
      ctaLabel: { en: "Choose CRM Starter", bn: "CRM Starter নিন" },
    },
    {
      id: "pkg-b",
      code: "B",
      name: { en: "CRM + Email", bn: "CRM + Email" },
      tagline: {
        en: "CRM with AI Email Replies & Auto Follow-ups",
        bn: "ইমেইল অটোমেশন ও নিয়মিত ফলোআপের জন্য সেরা",
      },
      monthlyLabel: { en: "Monthly Charge", bn: "মাসিক চার্জ" },
      monthlyAmount: 3500,
      monthlyBreakdown: {
        en: "CRM ৳3,000 + AI Email Reply ৳250 + Automated Follow-up ৳250",
        bn: "CRM ৳৩,০০০ + AI Email Reply ৳২৫০ + Auto Follow-up ৳২৫০",
      },
      setupLabel: { en: "One-Time Setup Range", bn: "এককালীন সেটআপ রেঞ্জ" },
      setupAmountText: { en: "৳42,000 – ৳47,000", bn: "৳৪২,০০০ – ৳৪৭,০০০" },
      setupIncludes: {
        en: "Setup ৳20k + AI Knowledge/Training ৳15k–20k + Gmail ৳1k + Email Workflow ৳6k",
        bn: "Setup ৳২০k + AI Training ৳১৫k–২০k + Gmail ৳১k + Workflow ৳৬k",
      },
      highlights: [
        { en: "3-Workspace Sales CRM Included", bn: "৩-ওয়ার্কস্পেস সেলস CRM অন্তর্ভুক্ত" },
        { en: "AI Email Reply & Automated Follow-up", bn: "AI ইমেইল রিপ্লাই ও অটো ফলোআপ" },
        { en: "Gmail / Google Workspace + Email Server Setup", bn: "Gmail / Workspace ও ইমেইল সার্ভার সেটআপ" },
      ],
      ctaLabel: { en: "Choose CRM + Email", bn: "CRM + Email নিন" },
    },
    {
      id: "pkg-c",
      code: "C",
      name: { en: "CRM + WhatsApp Chat", bn: "CRM + WhatsApp Chat" },
      tagline: {
        en: "Official WhatsApp Cloud API AI Support & Sales",
        bn: "WhatsApp অটোমেটিক রিপ্লাই, ক্যাটালগ ও সাপোর্ট",
      },
      badge: { en: "FAST ROI", bn: "জনপ্রিয় শুরু" },
      monthlyLabel: { en: "Monthly Charge", bn: "মাসিক চার্জ" },
      monthlyAmount: 3250,
      monthlyBreakdown: {
        en: "CRM ৳3,000 + AI Chat Agent ৳250 (+৳250/ext for Human Takeover)",
        bn: "CRM ৳৩,০০০ + AI Chat Agent ৳২৫০ (+৳২৫০/এক্সটেনশন হিউম্যান হ্যান্ডওভার)",
      },
      setupLabel: { en: "One-Time Setup Range", bn: "এককালীন সেটআপ রেঞ্জ" },
      setupAmountText: { en: "৳36,500 – ৳41,500", bn: "৳৩৬,৫০০ – ৳৪১,৫০০" },
      setupIncludes: {
        en: "Setup ৳20k + AI Knowledge/Training ৳15k–20k + WhatsApp API ৳1,500/num",
        bn: "Setup ৳২০k + AI Training ৳১৫k–২০k + WhatsApp API ৳১,৫০০/নম্বর",
      },
      highlights: [
        { en: "Official Meta WhatsApp Cloud API Sync", bn: "অফিশিয়াল Meta WhatsApp Cloud API সংযোগ" },
        { en: "24/7 AI Product Knowledge & Support Bot", bn: "২৪/৭ প্রোডাক্ট নলেজ ও AI চ্যাট সাপোর্ট" },
        { en: "Seamless Human Takeover Ready", bn: "প্রয়োজনে মানুষের কাছে চ্যাট ট্রান্সফার" },
      ],
      ctaLabel: { en: "Choose WhatsApp Plan", bn: "WhatsApp প্যাকেজ নিন" },
    },
    {
      id: "pkg-d",
      code: "D",
      name: { en: "CRM + AI Calling", bn: "CRM + AI Calling" },
      tagline: {
        en: "AI Voice Calling Agent + SIP / PBX / Twilio",
        bn: "অটোমেটিক এআই ভয়েস কলিং ও এক্সটেনশন ট্রান্সফার",
      },
      monthlyLabel: { en: "Monthly Charge", bn: "মাসিক চার্জ" },
      monthlyAmount: 3500,
      monthlyBreakdown: {
        en: "CRM ৳3,000 + 1 AI Voice Agent ৳500 (+৳250 extra num/ext)",
        bn: "CRM ৳৩,০০০ + ১টি AI Voice Agent ৳৫০০ (+৳২৫০ অতিরিক্ত নম্বর/এক্সটেনশন)",
      },
      setupLabel: { en: "One-Time Setup Range", bn: "এককালীন সেটআপ রেঞ্জ" },
      setupAmountText: { en: "৳38,500 – ৳45,500", bn: "৳৩৮,৫০০ – ৳৪৫,৫০০" },
      setupIncludes: {
        en: "Setup ৳20k + AI Training ৳15k–20k + Voice ৳500 + SIP/Twilio/PBX ৳3k–5k",
        bn: "Setup ৳২০k + AI Training ৳১৫k–২০k + Voice ৳৫০০ + SIP/Twilio/PBX ৳৩k–৫k",
      },
      highlights: [
        { en: "Gemini Live Voice Agent (Bangla & English)", bn: "বাংলা ও ইংরেজিতে Gemini Live AI ভয়েস কল" },
        { en: "Works with SIP Trunk, IP-PBX or Twilio", bn: "SIP Trunk, IP-PBX অথবা Twilio ইন্টিগ্রেশন" },
        { en: "Live Web Call Modal + Full Voice Recording", bn: "ওয়েব সফটফোন মোডাল + অটো কল রেকর্ডিং" },
      ],
      ctaLabel: { en: "Choose AI Calling", bn: "AI Calling প্যাকেজ নিন" },
    },
    {
      id: "pkg-e",
      code: "E",
      name: { en: "CRM + Full Sales Assist", bn: "CRM + Full Sales Assist" },
      tagline: {
        en: "Complete Omnichannel Sales & Support Automation",
        bn: "সব চ্যানেল একসাথে — সেলস ও সাপোর্টের কমপ্লিট সলিউশন",
      },
      badge: { en: "BEST VALUE", bn: "সবচেয়ে সেরা" },
      popular: true,
      monthlyLabel: { en: "Monthly Software", bn: "মাসিক চার্জ" },
      monthlyAmount: 4500,
      monthlyBreakdown: {
        en: "CRM ৳3k + Email ৳500 + Chat ৳250 + Qualification ৳250 + Appointment ৳250 + SMS ৳250 (AI Voice add-on optional)",
        bn: "CRM ৳৩k + Email ৳৫০০ + Chat ৳২৫০ + Lead Qual ৳২৫০ + Appointment ৳২৫০ + SMS ৳২৫০ (AI Voice আলাদা add-on)",
      },
      setupLabel: { en: "One-Time Full Setup", bn: "এককালীন সেটআপ" },
      setupAmountText: { en: "৳47,000 (৳48,500 w/ WhatsApp)", bn: "৳৪৭,০০০ (WhatsApp-সহ ৳৪৮,৫০০)" },
      setupIncludes: {
        en: "Setup ৳20k + Advanced AI Training ৳20k + Gmail ৳1k + Email Server ৳6k (+৳1.5k WhatsApp API)",
        bn: "Setup ৳২০k + Advanced AI Training ৳২০k + Gmail ৳১k + Email Workflow ৳৬k (+৳১.৫k WhatsApp)",
      },
      highlights: [
        { en: "CRM + AI Email Reply & Auto Follow-up", bn: "CRM + AI ইমেইল রিপ্লাই ও অটো ফলোআপ" },
        { en: "WhatsApp AI Chat + Lead Qualification", bn: "WhatsApp AI চ্যাট + লিড কোয়ালিফিকেশন" },
        { en: "AI Appointment Scheduling + SMS Automation", bn: "অ্যাপয়েন্টমেন্ট শিডিউলিং + অটো SMS" },
      ],
      ctaLabel: { en: "Get Full Sales Assist", bn: "Full Sales Assist নিন" },
    },
  ] as StarterPackage[],
  moduleGroups: [
    {
      id: "crm",
      number: "1",
      title: { en: "CRM & Lead Management", bn: "১. CRM ও লিড ম্যানেজমেন্ট" },
      subtitle: {
        en: "Core foundation for businesses organizing leads, teams, and pipelines.",
        bn: "লিড, কাস্টমার, সেলস টিম ও ফলোআপ গুছিয়ে নেওয়ার মূল ভিত্তি।",
      },
      summaryNote: {
        en: "Base CRM: ৳3,000/mo. With Pipeline + Role + Analytics = ৳4,150/mo. With AI Lead Generation = ৳7,150/mo.",
        bn: "বেস CRM: ৳৩,০০০/মাস। Pipeline, User/Role ও Analytics যোগ করলে ৳৪,১৫০/মাস। AI Lead Gen-সহ ৳৭,১৫০/মাস।",
      },
      items: [
        {
          id: "crm-base",
          name: { en: "CRM & Sales Management Software — 3 Workspaces", bn: "CRM & Sales Management Software — ৩ ওয়ার্কস্পেস" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 3000,
          selectable: true,
          defaultSelected: true,
        },
        {
          id: "crm-pipeline",
          name: { en: "Sales Pipeline & Follow-up Automation", bn: "Sales Pipeline ও Follow-up Automation" },
          chargeType: { en: "Monthly Add-on", bn: "মাসিক Add-on" },
          chargeKind: "addon",
          priceBdt: 550,
          selectable: true,
        },
        {
          id: "crm-roles",
          name: { en: "User & Role Management", bn: "User & Role Management" },
          chargeType: { en: "Monthly Add-on", bn: "মাসিক Add-on" },
          chargeKind: "addon",
          priceBdt: 100,
          selectable: true,
        },
        {
          id: "crm-analytics",
          name: { en: "Analytics & Reporting — 5 Reports", bn: "Analytics & Reporting — ৫টি রিপোর্ট" },
          chargeType: { en: "Monthly Add-on", bn: "মাসিক Add-on" },
          chargeKind: "addon",
          priceBdt: 500,
          selectable: true,
        },
        {
          id: "crm-leadgen",
          name: { en: "AI Lead Generation System", bn: "AI Lead Generation System" },
          chargeType: { en: "Monthly Add-on", bn: "মাসিক Add-on" },
          chargeKind: "addon",
          priceBdt: 3000,
          selectable: true,
        },
        {
          id: "crm-custom",
          name: { en: "CRM Pipeline Customization", bn: "CRM Pipeline কাস্টমাইজেশন" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 5000,
          priceNote: { en: "From ৳5,000", bn: "৳৫,০০০ থেকে" },
          selectable: true,
        },
      ],
    },
    {
      id: "email",
      number: "2",
      title: { en: "Email Automation Solution", bn: "২. ইমেইল অটোমেশন সলিউশন" },
      subtitle: {
        en: "AI email replies, automated follow-ups, Gmail & email server workflows.",
        bn: "ইমেইল-ভিত্তিক সেলস ও কাস্টমার কমিউনিকেশনের সম্পূর্ণ ব্যবস্থা।",
      },
      summaryNote: {
        en: "Both AI Email features = ৳500/mo (৳3,500/mo with Base CRM). Account & server setup are one-time.",
        bn: "দুটি AI Email ফিচার একসাথে ৳৫০০/মাস (CRM-সহ মোট ৳৩,৫০০/মাস)। সেটআপ চার্জ এককালীন।",
      },
      items: [
        {
          id: "email-reply",
          name: { en: "AI Email Reply & Response Automation", bn: "AI Email Reply ও Response Automation" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "email-followup",
          name: { en: "Automated Email Follow-up", bn: "Automated Email Follow-up" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "email-gmail",
          name: { en: "Gmail / Google Workspace Integration", bn: "Gmail / Google Workspace ইন্টিগ্রেশন" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 1000,
          selectable: true,
        },
        {
          id: "email-extra",
          name: { en: "Additional Email Account Integration", bn: "অতিরিক্ত Email Account ইন্টিগ্রেশন" },
          chargeType: { en: "One-Time / Account", bn: "এককালীন / প্রতি অ্যাকাউন্ট" },
          chargeKind: "onetime",
          priceBdt: 360,
          selectable: true,
        },
        {
          id: "email-server",
          name: { en: "Email Template & Workflow Setup with Email Server", bn: "Email Template ও Workflow Setup (Email Server-সহ)" },
          chargeType: { en: "One-Time / Setup", bn: "এককালীন / প্রতি ইমেইল সেটআপ" },
          chargeKind: "onetime",
          priceBdt: 6000,
          selectable: true,
        },
      ],
    },
    {
      id: "whatsapp",
      number: "3",
      title: { en: "WhatsApp Chatbot & Support", bn: "৩. WhatsApp চ্যাটবট ও সাপোর্ট" },
      subtitle: {
        en: "Official Meta API connection, AI chat support, knowledge base & human handover.",
        bn: "নম্বর/API সংযোগ, ব্যবসার তথ্য দিয়ে AI প্রস্তুতি এবং প্রয়োজনে মানুষের কাছে ট্রান্সফার।",
      },
      summaryNote: {
        en: "Instant 24/7 product-aware WhatsApp AI responses with seamless escalation to your live team.",
        bn: "পণ্য-সার্ভিসের নলেজ দিয়ে ২৪/৭ AI সাপোর্ট ও যেকোনো সময় লাইভ এজেন্টে ট্রান্সফার সুবিধা।",
      },
      items: [
        {
          id: "wa-api",
          name: { en: "WhatsApp Cloud API Integration", bn: "WhatsApp Cloud API ইন্টিগ্রেশন" },
          chargeType: { en: "One-Time / Number", bn: "এককালীন / প্রতি নম্বর" },
          chargeKind: "onetime",
          priceBdt: 1500,
          selectable: true,
        },
        {
          id: "wa-chat",
          name: { en: "AI Chat & Customer Support Agent", bn: "AI Chat ও Customer Support Agent" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "wa-takeover",
          name: { en: "Human Takeover & Live Agent Transfer", bn: "Human Takeover ও Live Agent Transfer" },
          chargeType: { en: "Monthly / Extension", bn: "মাসিক / প্রতি Extension" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "wa-training",
          name: { en: "AI Agent Training & Configuration", bn: "AI Agent Training ও Configuration" },
          chargeType: { en: "One-Time / Concern", bn: "এককালীন / প্রতি Concern" },
          chargeKind: "onetime",
          priceBdt: 5000,
          selectable: true,
        },
        {
          id: "wa-kb",
          name: { en: "Product & Service Knowledge Base Setup", bn: "Product & Service Knowledge Base Setup" },
          chargeType: { en: "One-Time / Concern", bn: "এককালীন / প্রতি Concern" },
          chargeKind: "onetime",
          priceBdt: 10000,
          selectable: true,
        },
      ],
    },
    {
      id: "voice",
      number: "4",
      title: { en: "AI Voice Calling Solution", bn: "৪. AI ভয়েস কলিং সলিউশন" },
      subtitle: {
        en: "Select only the telephony integration your business uses—Twilio, PBX, or SIP Trunk.",
        bn: "Twilio, PBX/Cloud Telephony অথবা SIP Trunk—আপনার প্রয়োজন অনুযায়ী যেকোনো একটি বেছে নিন।",
      },
      summaryNote: {
        en: "You only need ONE applicable telephony provider integration—not all three together.",
        bn: "সবগুলো একসাথে নেওয়া বাধ্যতামূলক নয়; আপনার প্রযোজ্য Voice Provider-টি সিলেক্ট করলেই চলবে।",
      },
      items: [
        {
          id: "voice-agent",
          name: { en: "AI Voice Calling Agent", bn: "AI Voice Calling Agent" },
          chargeType: { en: "Monthly / Agent", bn: "মাসিক / প্রতি Agent" },
          chargeKind: "monthly",
          priceBdt: 500,
          selectable: true,
        },
        {
          id: "voice-int",
          name: { en: "AI Voice Calling Integration", bn: "AI Voice Calling Integration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 500,
          selectable: true,
        },
        {
          id: "voice-twilio",
          name: { en: "Twilio / Voice Provider Integration", bn: "Twilio / Voice Provider Integration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 3000,
          selectable: true,
        },
        {
          id: "voice-pbx",
          name: { en: "PBX / Cloud Telephony Integration", bn: "PBX / Cloud Telephony Integration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 5000,
          selectable: true,
        },
        {
          id: "voice-sip",
          name: { en: "SIP Trunk Integration", bn: "SIP Trunk Integration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 3000,
          selectable: true,
        },
        {
          id: "voice-extranum",
          name: { en: "Additional Phone Number Integration", bn: "অতিরিক্ত Phone Number Integration" },
          chargeType: { en: "Monthly / Number", bn: "মাসিক / প্রতি নম্বর" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "voice-transfer",
          name: { en: "Human Takeover & Live Agent Transfer", bn: "Human Takeover ও Live Extension Transfer" },
          chargeType: { en: "Monthly / Extension", bn: "মাসিক / প্রতি Extension" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "voice-kb",
          name: { en: "Product & Service Knowledge Base Setup", bn: "Product & Service Knowledge Base Setup" },
          chargeType: { en: "One-Time / Concern", bn: "এককালীন / প্রতি Concern" },
          chargeKind: "onetime",
          priceBdt: 15000,
          selectable: true,
        },
      ],
    },
    {
      id: "sms",
      number: "5",
      title: { en: "SMS, Lead Qualification & Appointments", bn: "৫. SMS, লিড কোয়ালিফিকেশন ও অ্যাপয়েন্টমেন্ট" },
      subtitle: {
        en: "Connect smart qualification, meeting booking & SMS directly to your CRM workflows.",
        bn: "এই ফিচারগুলো CRM বা Chat/Email ওয়ার্কফ্লোর সাথে যুক্ত করে ব্যবহার করা যাবে।",
      },
      summaryNote: {
        en: "Actual SMS operator message cost is billed separately by provider volume.",
        bn: "SMS-এর প্রকৃত মেসেজ/প্রোভাইডার খরচ ব্যবহার অনুযায়ী আলাদা হতে পারে।",
      },
      items: [
        {
          id: "sms-qual",
          name: { en: "AI Lead Qualification", bn: "AI Lead Qualification" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "sms-appt",
          name: { en: "AI Appointment & Meeting Scheduling", bn: "AI Appointment ও Meeting Scheduling" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
        {
          id: "sms-auto",
          name: { en: "Automated SMS Communication", bn: "Automated SMS Communication" },
          chargeType: { en: "Monthly", bn: "মাসিক" },
          chargeKind: "monthly",
          priceBdt: 250,
          selectable: true,
        },
      ],
    },
    {
      id: "setup",
      number: "6",
      title: { en: "Initial Setup & Knowledge Config", bn: "৬. প্রাথমিক সেটআপ ও নলেজ কনফিগারেশন" },
      subtitle: {
        en: "Dedicated onboarding scoped per Concern/Business unit for guaranteed AI accuracy.",
        bn: "প্রতিটি Concern-এর কাজের পরিধি অনুযায়ী এককালীন সফটওয়্যার সেটআপ ও AI প্রশিক্ষণ।",
      },
      summaryNote: {
        en: "Knowledge Base, AI Training & Sales Knowledge are scoped per Concern—confirmed clearly before quoting.",
        bn: "Concern সংখ্যা ও কাজের পরিধি অনুযায়ী চূড়ান্ত সেটআপ স্কোপ প্রস্তাব দেওয়ার আগেই নিশ্চিত করা হয়।",
      },
      items: [
        {
          id: "setup-initial",
          name: { en: "Initial Software Setup & Configuration", bn: "Initial Software Setup ও Configuration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 20000,
          selectable: true,
          defaultSelected: true,
        },
        {
          id: "setup-profile",
          name: { en: "Company Profile Configuration", bn: "Company Profile Configuration" },
          chargeType: { en: "One-Time", bn: "এককালীন" },
          chargeKind: "onetime",
          priceBdt: 0,
          priceNote: { en: "Free (৳0)", bn: "ফ্রি (৳০)" },
          selectable: false,
        },
        {
          id: "setup-kb-sales",
          name: {
            en: "AI Product & Sales Knowledge Integration",
            bn: "AI Product & Sales Knowledge Integration",
          },
          chargeType: { en: "One-Time / Concern", bn: "এককালীন / প্রতি Concern" },
          chargeKind: "onetime",
          priceBdt: 10000,
          priceNote: { en: "From ৳10,000", bn: "৳১০,০০০ থেকে শুরু" },
          selectable: true,
        },
        {
          id: "setup-training",
          name: { en: "AI Agent Training & Configuration", bn: "AI Agent Training ও Configuration" },
          chargeType: { en: "One-Time / Concern", bn: "এককালীন / প্রতি Concern" },
          chargeKind: "onetime",
          priceBdt: 5000,
          selectable: true,
        },
      ],
    },
  ] as SolutionModuleGroup[],
  aiUsageRates: {
    title: { en: "7. AI Model & Variable Usage Cost", bn: "৭. AI মডেল ও ব্যবহার অনুযায়ী খরচ (Variable Cost)" },
    description: {
      en: "Not a fixed monthly fee—billed strictly on actual token volume (rates per 1 Million tokens):",
      bn: "এগুলো নির্দিষ্ট মাসিক সাবস্ক্রিপশন নয়; প্রকৃত ব্যবহারের ওপর ভিত্তি করে প্রতি ১ মিলিয়ন (1M) টোকেনের হার:",
    },
    rows: [
      { service: { en: "AI Live Voice Model", bn: "AI Live Voice Model" }, input: "$7.00", output: "$7.00", unit: "1M Tokens" },
      { service: { en: "AI Text / Chat Model", bn: "AI Text / Chat Model" }, input: "$7.00", output: "$8.00", unit: "1M Tokens" },
      { service: { en: "AI Email Generation", bn: "AI Email Generation" }, input: "$7.00", output: "$7.00", unit: "1M Tokens" },
      { service: { en: "AI Lead Research Model", bn: "AI Lead Research Model" }, input: "$7.00", output: "$7.00", unit: "1M Tokens" },
      { service: { en: "AI Knowledge Base / Context", bn: "AI Knowledge Base / Context" }, input: "$7.00", output: "$6.00", unit: "1M Tokens" },
      { service: { en: "AI Audio Input", bn: "AI Audio Input" }, input: "$6.00", output: "$5.00", unit: "1M Tokens" },
      { service: { en: "AI Audio Output", bn: "AI Audio Output" }, input: "$5.00", output: "$6.00", unit: "1M Tokens" },
    ],
    footnote: {
      en: "Note: Reference AI token rates from our official pricing sheet. Telephony minutes, Meta WhatsApp conversation fees, and SMS carrier charges depend on actual volume and third-party providers.",
      bn: "নোট: এগুলো রেফারেন্স টোকেন রেট; প্রকৃত বিলিং ব্যবহারের পরিমাণ অনুযায়ী নির্ধারিত হবে। টেলিফোনি, Meta WhatsApp ও SMS প্রোভাইডার চার্জ ব্যবহারের ওপর নির্ভর করবে।",
    },
  },
  discoveryChecklist: {
    badge: { en: "BEFORE WE QUOTE", bn: "সঠিক কোটেশনের জন্য" },
    title: {
      en: "7 Quick Questions to Finalize Your Exact Scope",
      bn: "প্রস্তাব চূড়ান্ত করার আগে যে ৭টি বিষয় নিশ্চিত করতে হবে",
    },
    items: [
      { en: "How many Companies / Concerns and Workspaces do you need?", bn: "কয়টি কোম্পানি/Concern এবং কয়টি Workspace লাগবে?" },
      { en: "How many WhatsApp numbers and Email accounts will be connected?", bn: "কয়টি WhatsApp নম্বর ও Email Account যুক্ত হবে?" },
      { en: "How many AI Voice Agents, Phone Numbers, and Human Extensions are required?", bn: "কয়টি AI Voice Agent, Phone Number ও Human Extension লাগবে?" },
      { en: "Which Voice Provider will you use — Twilio, PBX/Cloud Telephony, or SIP Trunk?", bn: "কোন Voice Provider ব্যবহার হবে — Twilio, PBX/Cloud Telephony নাকি SIP Trunk?" },
      { en: "What is your estimated monthly volume of emails, chats, tokens, call minutes & SMS?", bn: "মাসিক আনুমানিক কতগুলো email, chat, call minute ও SMS ব্যবহার হবে?" },
      { en: "How extensive is your Product Knowledge Base & AI Training scope per Concern?", bn: "Knowledge Base ও AI Training-এর পরিধি বা প্রোডাক্ট সংখ্যা কতটুকু?" },
      { en: "Do you require any custom CRM pipeline stages or extra analytics reports?", bn: "কোনো custom CRM pipeline বা অতিরিক্ত analytics report লাগবে কি?" },
    ],
  },
  testimonials: {
    badge: { en: "TRUSTED RESULTS", bn: "গ্রাহকদের অভিজ্ঞতা" },
    title: {
      en: "Trusted by E-Commerce, Real Estate & Service Teams",
      bn: "দেশি ও আন্তর্জাতিক ব্যবসার সাফল্যের গল্প",
    },
    items: [
      {
        user_name: "Tanvir Ahmed",
        user_post: { en: "Founder, Valokichu.com (Dhaka)", bn: "প্রতিষ্ঠাতা, Valokichu.com (ঢাকা)" },
        rating: 5,
        description: {
          en: "Combining WhatsApp product cards with Gemini AI voice calling transformed our conversion rate. When customers call asking for blazers or gadgets, AI sends the exact catalog photos straight to WhatsApp and verifies size and quantity.",
          bn: "WhatsApp ক্যাটালগ আর Gemini AI ভয়েস কলিং একসাথে যুক্ত করার পর আমাদের সেলস কনভার্সন অনেক বেড়েছে। কাস্টমার ফোনে প্রোডাক্ট দেখতে চাইলেই AI সরাসরি WhatsApp-এ ছবি, দাম ও লিংক পাঠিয়ে সাইজ কনফার্ম করে নেয়।",
        },
      },
      {
        user_name: "Mahmudul Hasan",
        user_post: { en: "Managing Director, UrbanNest Realty BD", bn: "ব্যবস্থাপনা পরিচালক, UrbanNest Realty BD" },
        rating: 5,
        description: {
          en: "The 3-workspace CRM keeps all Facebook ad leads organized automatically. If our human team misses a reply for 3 minutes, Wajobab AI steps in politely and books site-visit appointments straight into our calendar.",
          bn: "আমাদের ৩টি প্রজেক্ট আলাদা ওয়ার্কস্পেসে সাজানো আছে। ফেসবুক অ্যাডের লিড সরাসরি CRM-এ চলে আসে এবং টিম ব্যস্ত থাকলে নির্ধারিত সময় পর AI নিজেই ভদ্রভাবে উত্তর দিয়ে মিটিং শিডিউল করে দেয়।",
        },
      },
      {
        user_name: "Nadia Rahman",
        user_post: { en: "Head of Operations, Poran-A Lifestyle", bn: "হেড অফ অপারেশনস, Poran-A" },
        rating: 5,
        description: {
          en: "Connecting our existing IP-PBX SIP trunk to Wajobab let us route customer calls to Extension 100 AI first, and transfer VIP inquiries straight to our Manager Extension 102 with every single call logged and voice-recorded.",
          bn: "আমাদের অফিসের SIP/PBX এক্সটেনশনের সাথে কানেক্ট করার পর সব কল প্রথমে AI রিসিভ করে এবং দরকারে ম্যানেজারের এক্সটেনশন ১০২-এ ফরওয়ার্ড করে—সাথে প্রতিটি কলের লগ ও ভয়েস রেকর্ডিং সেভ থাকে।",
        },
      },
      {
        user_name: "Daniel Brooks",
        user_post: { en: "Growth Lead, Meridian Retail UK", bn: "গ্রোথ লিড, Meridian Retail UK" },
        rating: 5,
        description: {
          en: "Transparent 3-part pricing made budgeting effortless. No surprise per-seat bloat—our team runs email follow-ups, WhatsApp support, and live voice qualification from one unified dashboard built by Nibiz Soft.",
          bn: "৩-ধাপের স্বচ্ছ প্রাইসিংয়ের কারণে শুরুতেই পুরো বাজেট বোঝা সহজ হয়েছে। কোনো অপ্রয়োজনীয় চার্জ ছাড়াই ইমেইল, WhatsApp ও ভয়েস কোয়ালিফিকেশন একই ড্যাশবোর্ড থেকে চলছে।",
        },
      },
    ],
  },
  faqs: {
    badge: { en: "FREQUENTLY ASKED QUESTIONS", bn: "সাধারণ জিজ্ঞাসা" },
    title: {
      en: "Everything You Need to Know Before Launching",
      bn: "শুরু করার আগে সাধারণ প্রশ্নগুলোর উত্তর",
    },
    description: {
      en: "Clear answers on setup fees, Bangladesh BDT vs usage billing, SIP/PBX calling, and Meta WhatsApp Cloud API.",
      bn: "সেটআপ খরচ, মাসিক চার্জ, SIP/PBX কলিং ও WhatsApp Cloud API সম্পর্কে গুরুত্বপূর্ণ উত্তর।",
    },
    items: [
      {
        title: {
          en: "Why is pricing split into 3 parts (One-Time Setup, Monthly & Variable Usage)?",
          bn: "প্রাইসিং কেন ৩টি আলাদা ভাগে (এককালীন Setup, মাসিক Charge ও Variable Usage) দেখানো হয়েছে?",
        },
        description: {
          en: "So there are zero surprises. Software & feature charges stay fixed monthly (from ৳3,000/mo), custom setup/training is paid once based on scope, and AI tokens or carrier voice/SMS scale strictly with what you actually use.",
          bn: "যাতে কোনো গোপন খরচ না থাকে। মাসিক সফটওয়্যার ফি স্থির থাকে (৳৩,০০০/মাস থেকে), একবারের সেটআপ ও ট্রেনিং কাজ অনুযায়ী এককালীন নেওয়া হয়, এবং AI টোকেন বা SMS/ভয়েস খরচ শুধু প্রকৃত ব্যবহারের ওপর নির্ভর করে।",
        },
      },
      {
        title: {
          en: "Can I connect my existing Bangladesh IP-PBX, SIP Trunk, or Twilio?",
          bn: "আমি কি আমার বর্তমান বাংলাদেশি IP-PBX, SIP Trunk অথবা Twilio কানেক্ট করতে পারব?",
        },
        description: {
          en: "Yes! Wajobab.chat integrates with SIP Trunks (৳3,000 one-time), PBX / Cloud Telephony (৳5,000 one-time), or Twilio (৳3,000 one-time). You only pay for the single provider your business actually uses—not all three.",
          bn: "হ্যাঁ! আপনার প্রতিষ্ঠানের বিদ্যমান SIP Trunk (৳৩,০০০ এককালীন), PBX/Cloud Telephony (৳৫,০০০ এককালীন) বা Twilio (৳৩,০০০ এককালীন)—যেকোনো একটি ইন্টিগ্রেট করলেই চলবে, সবগুলো নেওয়া বাধ্যতামূলক নয়।",
        },
      },
      {
        title: {
          en: "Can the AI speak Bengali cleanly and hand over calls or chats to humans?",
          bn: "AI কি শুদ্ধ বাংলায় কথা বলতে পারবে এবং প্রয়োজনে মানুষের কাছে ট্রান্সফার করবে?",
        },
        description: {
          en: "Yes. Powered by Gemini Live Voice & AI Text models, Wajobab understands and responds naturally in Bangla, Banglish, and English—and can escalate both WhatsApp chats and live SIP voice calls to designated human extensions.",
          bn: "অবশ্যই। Gemini Live Voice ও টেক্সট মডেলের মাধ্যমে এটি বাংলা, বাংলিশ ও ইংরেজিতে ন্যাচারালি কথা বলে এবং কাস্টমার চাইলে বা প্রয়োজন হলে সাথে সাথে কাস্টমার কেয়ার বা নির্দিষ্ট হিউম্যান এক্সটেনশনে ট্রান্সফার করে দেয়।",
        },
      },
      {
        title: {
          en: "What happens if I start with CRM Starter (৳3,000/mo) and add WhatsApp or Calling later?",
          bn: "আমি কি প্রথমে শুধু CRM Starter (৳৩,০০০/মাস) নিয়ে পরে WhatsApp বা AI Calling যোগ করতে পারব?",
        },
        description: {
          en: "Absolutely. Our architecture is modular—start with CRM Starter today and enable AI Email (৳500/mo), WhatsApp Chat (৳250/mo), AI Voice Agent (৳500/mo), or SMS & Appointments anytime without migrating data.",
          bn: "জি, যেকোনো সময়। আপনি প্রথমে CRM Starter দিয়ে শুরু করে পরে ডেটা হারানো ছাড়াই AI Email, WhatsApp AI Chat, AI Voice Calling বা SMS/Appointment মডিউল চালু করতে পারবেন।",
        },
      },
      {
        title: {
          en: "Are all SIP web calls and AI calls logged and voice-recorded?",
          bn: "সব AI কল এবং ওয়েব থেকে করা SIP কল কি লগ ও ভয়েস রেকর্ড থাকবে?",
        },
        description: {
          en: "Yes. Every inbound/outbound AI call and web softphone call automatically saves full call metadata, duration, transcript (when enabled), and audio recordings inside your workspace Call Logs dashboard.",
          bn: "হ্যাঁ। প্রতিটি ইনবাউন্ড ও আউটবাউন্ড AI কল এবং ওয়েব চ্যাট থেকে করা SIP কলের ডিউরেশন, স্ট্যাটাস ও ভয়েস রেকর্ডিং স্বয়ংক্রিয়ভাবে Call Logs ড্যাশবোর্ডে সংরক্ষিত হয়।",
        },
      },
      {
        title: {
          en: "Who develops and supports Wajobab.chat?",
          bn: "Wajobab.chat কারা ডেভেলপ এবং সাপোর্ট করে?",
        },
        description: {
          en: "Wajobab.chat is an official product and Concern of Nibiz Soft—providing dedicated onboarding, custom workflow engineering, and ongoing technical support in Bangladesh and internationally.",
          bn: "Wajobab.chat হলো Nibiz Soft-এর একটি নিজস্ব প্রোডাক্ট ও কনসার্ন—যারা বাংলাদেশে ও আন্তর্জাতিকভাবে ডেডিকেটেড অনবোর্ডিং, কাস্টম ওয়ার্কফ্লো ও টেকনিক্যাল সাপোর্ট প্রদান করে।",
        },
      },
    ],
  },
  contact: {
    badge: { en: "GET YOUR CUSTOM QUOTE", bn: "কাস্টম প্রাইসিং ও ডেমো" },
    title: {
      en: "Ready to Automate Your Sales & Support?",
      bn: "আপনার ব্যবসার জন্য ডেমো বা কাস্টম কোটেশন চান?",
    },
    description: {
      en: "Share how many workspaces, WhatsApp numbers, email accounts, or voice extensions you need—our Nibiz Soft team replies rapidly.",
      bn: "আপনার কয়টি ওয়ার্কস্পেস, WhatsApp নম্বর, ইমেইল বা ভয়েস এক্সটেনশন লাগবে তা জানান—আমাদের Nibiz Soft টিম দ্রুত যোগাযোগ করবে।",
    },
  },
  footer: {
    ctaTitle: {
      en: "Launch Smarter AI Voice, WhatsApp & CRM Automation Today",
      bn: "আজই শুরু করুন স্মার্ট AI ভয়েস, WhatsApp এবং CRM অটোমেশন",
    },
    ctaDescription: {
      en: "Wajobab.chat — A Concern of Nibiz Soft. Built to turn everyday customer calls, chats, and emails into measurable revenue.",
      bn: "Wajobab.chat — নিবিজ সফট (Nibiz Soft)-এর একটি কনসার্ন। প্রতিটি কল, চ্যাট ও ইমেইলকে রূপান্তর করুন নিশ্চিত সেলসে।",
    },
    copyright: {
      en: "© 2026 Wajobab.chat — A Concern of Nibiz Soft. All rights reserved.",
      bn: "© ২০২৬ Wajobab.chat — নিবিজ সফট (Nibiz Soft)-এর একটি কনসার্ন। সর্বস্বত্ব সংরক্ষিত।",
    },
  },
};

export interface NavChildTranslation {
  title: LocalizedText;
  description: LocalizedText;
  safePath?: string;
}

export const NAV_SUBMENU_TRANSLATIONS: Record<string, NavChildTranslation> = {
  "/product/broadcast_bulk_messages": {
    title: {
      en: "Bulk WhatsApp Campaigns",
      bn: "বাল্ক WhatsApp ক্যাম্পেইন",
    },
    description: {
      en: "Send official template broadcasts & offers to thousands instantly",
      bn: "এক ক্লিকে হাজারো কাস্টমারকে অফিশিয়াল মেসেজ ও অফার পাঠান",
    },
  },
  "/product/shared_team_inbox": {
    title: {
      en: "Shared Omnichannel Inbox",
      bn: "শেয়ার্ড টিম ইনবক্স",
    },
    description: {
      en: "Collaborate across WhatsApp, FB, IG & 1-click SIP calls together",
      bn: "পুরো টিম মিলে WhatsApp, FB, IG চ্যাট ও SIP কল একসাথে সামলান",
    },
  },
  "/product/automation_builder": {
    title: {
      en: "AI Chatbot & Flow Builder",
      bn: "AI চ্যাটবট বিল্ডার",
    },
    description: {
      en: "Build smart visual AI support & sales flows without coding",
      bn: "কোডিং ছাড়াই ২৪/৭ অটোমেটিক চ্যাট ও সাপোর্ট ফ্লো তৈরি করুন",
    },
  },
  "/product/ai_calling": {
    title: {
      en: "AI Voice Calling Agent",
      bn: "AI ভয়েস কলিং এজেন্ট",
    },
    description: {
      en: "24/7 inbound & outbound AI voice calls with PBX / SIP routing",
      bn: "২৪/৭ বাংলা ও ইংরেজিতে অটো ভয়েস কল + হিউম্যান এক্সটেনশন ট্রান্সফার",
    },
  },
  "/product/catalog": {
    title: {
      en: "WhatsApp Product Catalog",
      bn: "WhatsApp প্রোডাক্ট ক্যাটালগ",
    },
    description: {
      en: "Show product photos, BDT prices & size/color variations in chat",
      bn: "চ্যাটের ভেতরেই ছবি, দাম ও সাইজ-কালার ভেরিয়েশনসহ পণ্য দেখিয়ে অর্ডার নিন",
    },
  },
  "/product/appointment_booking": {
    title: {
      en: "AI Appointment Booking",
      bn: "অটো অ্যাপয়েন্টমেন্ট বুকিং",
    },
    description: {
      en: "Let customers pick slots in chat with auto calendar & SMS reminders",
      bn: "কাস্টমার নিজেই চ্যাটে মিটিং ও সার্ভিস স্লট বুক ও রিমাইন্ডার পাবে",
    },
  },
  "/product/whatsapp_forms": {
    title: {
      en: "Native WhatsApp Forms",
      bn: "স্মার্ট WhatsApp ফর্ম",
    },
    description: {
      en: "Capture structured lead & order data directly inside chat forms",
      bn: "চ্যাটের ভেতরেই লিড ও অর্ডার ফর্ম পূরণ করিয়ে সরাসরি CRM-এ সেভ করুন",
    },
  },
  "/product/ctwa": {
    title: {
      en: "Click-to-WhatsApp Ad Tracking",
      bn: "Click-to-WhatsApp অ্যাড ট্র্যাকিং",
    },
    description: {
      en: "Capture ad images automatically & convert Facebook/IG clicks fast",
      bn: "Facebook ও IG অ্যাডের ছবি ও ডিটেইলসসহ সরাসরি লিড ও সেল আনুন",
    },
  },
  "/product/ecommerce": {
    title: {
      en: "E-Commerce Order Sync",
      bn: "ই-কমার্স অর্ডার অটোমেশন",
    },
    description: {
      en: "Automate Shopify, WooCommerce & store order alerts on WhatsApp",
      bn: "Shopify, WooCommerce ও ওয়েবসাইটের অর্ডার-ডেলিভারি আপডেট পাঠান",
    },
    safePath: "/product/catalog",
  },
  "/product/contacts": {
    title: {
      en: "Sales CRM & Pipeline",
      bn: "সেলস CRM ও লিড ম্যানেজমেন্ট",
    },
    description: {
      en: "Organize leads, follow-ups & analytics across 3 workspaces",
      bn: "৩টি ওয়ার্কস্পেসে লিড, কাস্টমার ট্যাগ ও সেলস পাইপলাইন গুছিয়ে রাখুন",
    },
    safePath: "/landing#pricing",
  },
  "/channel/whatsapp": {
    title: { en: "WhatsApp Cloud API", bn: "হোয়াটসঅ্যাপ (Cloud API)" },
    description: {
      en: "Official Meta Business messaging, catalogs & AI chat",
      bn: "অফিশিয়াল Meta Business API মেসেজিং ও AI সাপোর্ট",
    },
  },
  "/channel/instagram": {
    title: { en: "Instagram Automation", bn: "ইনস্টাগ্রাম অটোমেশন" },
    description: {
      en: "Manage Instagram DMs, story replies & comments automatically",
      bn: "Instagram DM, স্টোরি রিপ্লাই ও কমেন্ট অটো-ম্যানেজ করুন",
    },
  },
  "/channel/telegram": {
    title: { en: "Telegram Bots", bn: "টেলিগ্রাম বট" },
    description: {
      en: "Automated Telegram bots & unified inbox messaging",
      bn: "Telegram চ্যানেল ও গ্রুপের সব মেসেজ এক ইনবক্সে সামলান",
    },
  },
  "/channel/facebook": {
    title: { en: "Facebook Messenger", bn: "ফেসবুক মেসেঞ্জার" },
    description: {
      en: "Unified Facebook Page Messenger & ad lead responses",
      bn: "Facebook পেজের মেসেজ ও অ্যাড কমেন্টের দ্রুত উত্তর দিন",
    },
  },
};

export function localizeNavChild<
  T extends { title: string; description?: string; path?: string }
>(child: T, locale: LandingLocale): T {
  const pathKey = (child.path || "").trim();
  const match = NAV_SUBMENU_TRANSLATIONS[pathKey];
  if (!match) return child;
  return {
    ...child,
    title: locale === "bn" ? match.title.bn : match.title.en,
    description: locale === "bn" ? match.description.bn : match.description.en,
    path: match.safePath || child.path,
  };
}

