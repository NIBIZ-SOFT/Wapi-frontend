import { LocalizedText } from "./wajobabLandingData";

export type ChannelSlug = "whatsapp" | "instagram" | "telegram" | "facebook";

export interface ChannelFeatureItem {
  icon: "bot" | "zap" | "inbox" | "shield" | "ads" | "phone" | "users" | "sparkles";
  title: LocalizedText;
  description: LocalizedText;
}

export interface ChannelStepItem {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ChannelShowcaseSpec {
  slug: ChannelSlug;
  badge: LocalizedText;
  phoneBadge: string;
  shortLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  bullets: LocalizedText[];
  stats: { value: string; label: LocalizedText }[];
  featuresTitle: LocalizedText;
  featuresSubtitle: LocalizedText;
  features: ChannelFeatureItem[];
  stepsTitle: LocalizedText;
  steps: ChannelStepItem[];
  faqs: { q: LocalizedText; a: LocalizedText }[];
}

export const CHANNEL_SHOWCASE_DATA: Record<ChannelSlug, ChannelShowcaseSpec> = {
  whatsapp: {
    slug: "whatsapp",
    badge: {
      en: "OFFICIAL WHATSAPP CLOUD API",
      bn: "অফিশিয়াল হোয়াটসঅ্যাপ (Cloud API)",
    },
    phoneBadge: "Cloud API",
    shortLabel: { en: "WhatsApp Cloud API", bn: "হোয়াটসঅ্যাপ (Cloud API)" },
    title: {
      en: "Automate Sales, Support & AI Voice Sync on Official WhatsApp",
      bn: "অফিশিয়াল হোয়াটসঅ্যাপ (Cloud API)-এ AI চ্যাট, অর্ডার ও ভয়েস অটোমেশন",
    },
    subtitle: {
      en: "Connect your Meta WhatsApp Business number in minutes (৳1,500 one-time). Let Gemini AI answer buyer queries in Bangla & English with product cards, remember prior calls, and hand over to live team agents automatically.",
      bn: "Meta-এর অফিশিয়াল Cloud API দিয়ে মাত্র কয়েক মিনিটে আপনার WhatsApp নম্বর যুক্ত করুন (এককালীন ৳১,৫০০)। Gemini AI বাংলা ও ইংরেজিতে প্রোডাক্টের ছবি, দাম ও ভেরিয়েশন বুঝিয়ে অর্ডার নেবে এবং প্রয়োজনে লাইভ এজেন্টের কাছে চ্যাট বা কল ট্রান্সফার করবে।",
    },
    bullets: [
      { en: "Official Meta Cloud API • Zero Ban Risk (৳1,500/number)", bn: "অফিশিয়াল Meta Cloud API • নম্বর ব্যান হওয়ার ঝুঁকি নেই (৳১,৫০০/নম্বর)" },
      { en: "Unified Memory Between WhatsApp Chat & AI/SIP Voice Calls", bn: "WhatsApp চ্যাট ও AI/SIP ভয়েস কলের মধ্যে শেয়ার্ড কাস্টমার মেমোরি" },
      { en: "Configurable Auto-Reply Delay + Smart Human Fallback", bn: "কাস্টমাইজেবল রিপ্লাই টাইমার + অটোমেটিক হিউম্যান হ্যান্ডওভার" },
    ],
    stats: [
      { value: "99.4%", label: { en: "Official API Delivery Rate", bn: "অফিশিয়াল API ডেলিভারি রেট" } },
      { value: "< 3s", label: { en: "AI Product & Quote Reply", bn: "AI প্রোডাক্ট ও দাম রিপ্লাই" } },
      { value: "100%", label: { en: "Synced with CRM & Voice Calls", bn: "CRM ও ভয়েস কলের সাথে সিঙ্কড" } },
    ],
    featuresTitle: {
      en: "Everything You Need for High-Converting WhatsApp Commerce",
      bn: "হোয়াটসঅ্যাপে সেলস ও সাপোর্ট স্কেল করার কমপ্লিট টুলস",
    },
    featuresSubtitle: {
      en: "Built for Bangladeshi e-commerce, agencies, real estate, and multi-branch teams.",
      bn: "ই-কমার্স, এজেন্সি, রিয়েল এস্টেট ও সার্ভিস ব্যবসার জন্য বিশেষভাবে অপটিমাইজড।",
    },
    features: [
      {
        icon: "bot",
        title: { en: "AI Knowledge Base & Product Cards", bn: "AI প্রোডাক্ট নলেজ ও মাল্টি-কার্ড" },
        description: {
          en: "AI sends individual product thumbnails, prices, and website links instead of confusing single replies, and always confirms size/color/quantity.",
          bn: "কাস্টমার প্রোডাক্ট চাইলে AI আলাদা থাম্বনেইল, দাম ও লিংক পাঠায় এবং অর্ডারের আগে সাইজ, কালার ও কোয়ান্টিটি কনফার্ম করে নেয়।",
        },
      },
      {
        icon: "phone",
        title: { en: "One-Click SIP Web Calling from Chat", bn: "চ্যাট থেকেই ওয়ান-ক্লিক SIP কল" },
        description: {
          en: "Call any WhatsApp lead straight from the inbox modal with live Mute/Loud controls, automatic call logs, and voice recording.",
          bn: "ইনবক্স থেকে সরাসরি কাস্টমারকে SIP ওয়েব কল করুন—মিউট/লাউড কন্ট্রোল ও অটোমেটিক ভয়েস রেকর্ডিং লগসহ।",
        },
      },
      {
        icon: "ads",
        title: { en: "Click-to-WhatsApp Ad Media Capture", bn: "মেটা অ্যাডের ছবি ও ডিটেইলস ক্যাপচার" },
        description: {
          en: "Whenever a buyer clicks a Facebook/Instagram ad, their ad photo and headline appear inside your inbox so AI and agents have instant context.",
          bn: "কোনো ক্রেতা Facebook/IG অ্যাডে ক্লিক করে নক দিলেই অ্যাডের ছবি ও শিরোনাম ইনবক্সে দেখা যায়—ফলে AI সঠিক উত্তর দিতে পারে।",
        },
      },
      {
        icon: "users",
        title: { en: "Delayed Team Fallback & Live Transfer", bn: "ডিলেড হিউম্যান হ্যান্ডওভার" },
        description: {
          en: "Wait dynamically (e.g., 2–5 minutes) for your human agent first; if no one replies, AI responds politely or escalates back cleanly.",
          bn: "নির্দিষ্ট সময় (যেমন ২–৫ মিনিট) হিউম্যান এজেন্ট রিপ্লাই না দিলে AI অটো অ্যাক্টিভ হয়ে উত্তর দেয় বা লাইভ কেয়ারে ট্রান্সফার করে।",
        },
      },
    ],
    stepsTitle: {
      en: "Launch Official WhatsApp Automation in 3 Steps",
      bn: "৩টি ধাপে অফিশিয়াল হোয়াটসঅ্যাপ চালু করুন",
    },
    steps: [
      {
        step: "01",
        title: { en: "Embedded Meta Signup", bn: "এম্বেডেড Meta সাইনআপ" },
        description: {
          en: "Connect your WABA number in minutes using our guided Embedded Signup flow — SMS OTP & webhooks auto-configure.",
          bn: "গাইডেড Embedded Signup দিয়ে নম্বর যুক্ত করুন—SMS ভেরিফিকেশন ও ওয়েবহুক অটো কনফিগার হবে।",
        },
      },
      {
        step: "02",
        title: { en: "Train Product & Business Knowledge", bn: "প্রোডাক্ট ও বিজনেস নলেজ সেট" },
        description: {
          en: "Sync your catalog, FAQs, pricing, and brand tone so Gemini AI greets callers and chat buyers like a trained rep.",
          bn: "আপনার ক্যাটালগ, দাম ও ব্র্যান্ড গাইডলাইন যুক্ত করলে AI অভিজ্ঞ সেলস প্রতিনিধির মতো কথা বলবে।",
        },
      },
      {
        step: "03",
        title: { en: "Go Live with Chat, Broadcasts & SIP", bn: "চ্যাট, ব্রডকাস্ট ও কল চালু করুন" },
        description: {
          en: "Receive inbound leads, launch template broadcasts, and manage every conversation across workspaces in CRM.",
          bn: "ইনবাউন্ড লিড সামলান, ব্রডকাস্ট পাঠান এবং মাল্টি-ওয়ার্কস্পেস CRM-এ সব ট্র্যাক করুন।",
        },
      },
    ],
    faqs: [
      {
        q: { en: "How much is WhatsApp Cloud API setup?", bn: "WhatsApp Cloud API সেটআপ চার্জ কত?" },
        a: {
          en: "WhatsApp Cloud API Integration is ৳1,500 one-time per number, and the AI Chat & Customer Support Agent feature is ৳250/month (+ Base CRM & AI token usage).",
          bn: "প্রতি নম্বরের জন্য WhatsApp Cloud API ইন্টিগ্রেশন এককালীন ৳১,৫০০ এবং AI চ্যাট সাপোর্ট এজেন্ট ফিচার ৳২৫০/মাস (সাথে বেস CRM ও ব্যবহার অনুযায়ী টোকেন খরচ)।",
        },
      },
      {
        q: { en: "Can AI chat and AI voice calls share conversation history?", bn: "AI কল ও WhatsApp চ্যাট কি একই মেমোরি শেয়ার করে?" },
        a: {
          en: "Yes! Whether a customer messages on WhatsApp or calls via AI Voice/SIP, Wajobab remembers their number, previous orders, and chat context automatically.",
          bn: "জি হ্যাঁ! কাস্টমার কল করুক বা WhatsApp-এ মেসেজ দিক, Wajobab তার নম্বর ও পূর্বের কথোপকথন মনে রেখে প্রাসঙ্গিক উত্তর দেয়।",
        },
      },
      {
        q: { en: "Can multiple team members reply from one WhatsApp number?", bn: "একই হোয়াটসঅ্যাপ নম্বরে কি একাধিক এজেন্ট কাজ করতে পারবে?" },
        a: {
          en: "Yes. Using our Shared Team Inbox and Role Management, multiple agents can handle tickets concurrently without sharing mobile phones.",
          bn: "অবশ্যই। শেয়ার্ড টিম ইনবক্স ও রোল ম্যানেজমেন্টের মাধ্যমে আপনার পুরো টিম আলাদা মোবাইল ছাড়াই একসাথে চ্যাট হ্যান্ডেল করতে পারবে।",
        },
      },
    ],
  },

  instagram: {
    slug: "instagram",
    badge: {
      en: "INSTAGRAM AUTOMATION",
      bn: "ইনস্টাগ্রাম অটোমেশন",
    },
    phoneBadge: "IG Direct",
    shortLabel: { en: "Instagram Automation", bn: "ইনস্টাগ্রাম অটোমেশন" },
    title: {
      en: "Turn Every Instagram Comment, Reel & Story Mention into DM Sales",
      bn: "ইনস্টাগ্রাম কমেন্ট, রিল ও স্টোরি মেনশন থেকে অটোমেটিক DM সেলস",
    },
    subtitle: {
      en: "Automatically reply to post & reel comments, send product links & discount codes directly to buyer DMs, and manage every Instagram lead inside your unified Wajobab CRM inbox.",
      bn: "পোস্ট বা রিলে কেউ দাম জানতে চাইলেই অটোমেটিক কমেন্ট রিপ্লাই ও ইনবক্সে প্রোডাক্টের লিংক/অফার পৌঁছে দিন—সাথে পুরো কনভার্সেশন আপনার Wajobab CRM ইনবক্সে সেভ রাখুন।",
    },
    bullets: [
      { en: "Instant Post & Reel Comment-to-DM Triggers", bn: "পোস্ট ও রিলে কমেন্ট করা মাত্রই অটো DM ট্রিগার" },
      { en: "Story Mention Auto-Reply & Offer Delivery", bn: "স্টোরি মেনশনে তাৎক্ষণিক থ্যাংক-ইউ ও অফার লিংক" },
      { en: "Gemini AI Product Matching Inside Instagram DM", bn: "IG DM-এর ভেতরেই AI প্রোডাক্ট রেকমেন্ডেশন" },
    ],
    stats: [
      { value: "3.4x", label: { en: "Higher Reel-to-Order Conversion", bn: "রিল থেকে অর্ডার কনভার্সন বৃদ্ধি" } },
      { value: "< 2s", label: { en: "Comment to DM Dispatch", bn: "কমেন্ট থেকে DM যাওয়ার সময়" } },
      { value: "24/7", label: { en: "AI Bangla + English Handling", bn: "বাংলা ও ইংরেজিতে সার্বক্ষণিক AI" } },
    ],
    featuresTitle: {
      en: "Built for Fast-Growing Social Commerce Brands",
      bn: "সোশ্যাল কমার্স ও ফ্যাশন/লাইফস্টাইল ব্র্যান্ডের জন্য পারফেক্ট",
    },
    featuresSubtitle: {
      en: "Never miss an interested buyer commenting on a viral Reel again.",
      bn: "ভাইরাল রিল বা বুস্টেড পোস্টের একটিও কমেন্ট বা DM আর মিস হবে না।",
    },
    features: [
      {
        icon: "zap",
        title: { en: "Keyword Comment-to-DM Flows", bn: "কীওয়ার্ড কমেন্ট-টু-DM অটোমেশন" },
        description: {
          en: "When buyers comment 'Price', 'Details', or 'Order', AI likes their comment, posts a friendly public reply, and sends the product card to DM.",
          bn: "কেউ 'Price' বা 'দাম কত' লিখলেই অটোমেটিক পাবলিক কমেন্ট রিপ্লাইয়ের পাশাপাশি ইনবক্সে প্রোডাক্টের বিস্তারিত পাঠিয়ে দেয়।",
        },
      },
      {
        icon: "sparkles",
        title: { en: "Story Reply & Mention Automation", bn: "স্টোরি মেনশন ও রিপ্লাই অটোমেশন" },
        description: {
          en: "Reward customers who tag your brand in Instagram Stories with instant thank-you DMs, promo codes, or catalog recommendations.",
          bn: "ক্রেতা স্টোরিতে আপনার পেজ মেনশন করলে সাথে সাথে ইনবক্সে ডিসকাউন্ট কুপন বা শুভেচ্ছা মেসেজ চলে যায়।",
        },
      },
      {
        icon: "inbox",
        title: { en: "Unified with WhatsApp, FB & CRM", bn: "WhatsApp ও CRM-এর সাথে একই ইনবক্স" },
        description: {
          en: "Your team answers WhatsApp, Facebook Messenger, and Instagram DMs from a single screen — complete with CRM tags and lead history.",
          bn: "আপনার সেলস টিম একই স্ক্রিন থেকে WhatsApp, Facebook ও Instagram-এর সব মেসেজ হ্যান্ডেল করতে পারবে।",
        },
      },
      {
        icon: "shield",
        title: { en: "100% Official Meta Instagram API", bn: "অফিশিয়াল Meta API — অ্যাকাউন্ট সেফ" },
        description: {
          en: "Uses approved Meta Instagram Graph API webhooks with zero unsafe scraping or third-party password sharing.",
          bn: "Meta-এর অনুমোদিত অফিশিয়াল Instagram API ব্যবহৃত হয় বলে অ্যাকাউন্ট রেস্ট্রিকশনের কোনো ভয় থাকে না।",
        },
      },
    ],
    stepsTitle: {
      en: "Start Automating Instagram DMs in 3 Steps",
      bn: "৩ ধাপে ইনস্টাগ্রাম অটোমেশন চালু করুন",
    },
    steps: [
      {
        step: "01",
        title: { en: "Link Instagram Business Account", bn: "Instagram Business অ্যাকাউন্ট যুক্ত" },
        description: {
          en: "Authorize via Facebook/Meta OAuth in one click — no complex API coding needed.",
          bn: "ওয়ান-ক্লিক Meta OAuth লগইনের মাধ্যমে আপনার Instagram বিজনেস প্রোফাইল কানেক্ট করুন।",
        },
      },
      {
        step: "02",
        title: { en: "Select Reels, Posts & AI Knowledge", bn: "রিল/পোস্ট ও AI নলেজ সেট" },
        description: {
          en: "Choose all posts or specific viral Reels, set keyword triggers, and link your AI product catalog.",
          bn: "সব পোস্ট বা নির্দিষ্ট রিল সিলেক্ট করে ট্রিগার কীওয়ার্ড ও AI প্রোডাক্ট ক্যাটালগ যুক্ত করুন।",
        },
      },
      {
        step: "03",
        title: { en: "Capture Qualified Leads in CRM", bn: "CRM-এ অটো লিড ও অর্ডার" },
        description: {
          en: "Watch DMs convert into qualified leads with customer phone numbers and delivery details synced straight to CRM.",
          bn: "অটো চ্যাটের মাধ্যমে ক্রেতার ফোন নম্বর ও অর্ডার ডিটেইলস সরাসরি CRM পাইপলাইনে সেভ হবে।",
        },
      },
    ],
    faqs: [
      {
        q: { en: "Can Instagram automation work with WhatsApp & CRM together?", bn: "Instagram কি আমার WhatsApp ও CRM-এর সাথে একইসাথে চলবে?" },
        a: {
          en: "Yes! All channels feed into the same Unified Team Inbox and CRM pipeline under your Wajobab workspace.",
          bn: "জি! আপনার একই Wajobab ওয়ার্কস্পেসের ভেতর WhatsApp, Instagram, Telegram ও Facebook একসাথে চলবে।",
        },
      },
      {
        q: { en: "Can AI reply to Bangla & Banglish comments/DMs?", bn: "AI কি বাংলা ও বাংলিশ কমেন্ট ও DM বুঝতে পারে?" },
        a: {
          en: "Yes — Gemini AI understands natural Bangla, Banglish ('dam koto vai', 'M size hobe?'), and English effortlessly.",
          bn: "হ্যাঁ, Gemini AI প্রাকৃতিক বাংলা, বাংলিশ ('dam koto', 'size ase?') এবং ইংরেজি নির্ভুলভাবে বুঝতে ও উত্তর দিতে পারে।",
        },
      },
      {
        q: { en: "Is my Instagram account safe?", bn: "অটোমেশন করলে কি Instagram অ্যাকাউন্টে সমস্যা হবে?" },
        a: {
          en: "Completely safe. Wajobab connects strictly via Meta's Official Instagram Messaging & Comment APIs.",
          bn: "না, কারণ এটি ১০০% Meta-এর অফিশিয়াল Instagram Graph API অনুমোদিত মেথড ব্যবহার করে।",
        },
      },
    ],
  },

  telegram: {
    slug: "telegram",
    badge: {
      en: "TELEGRAM BUSINESS BOT",
      bn: "টেলিগ্রাম বট ও অটোমেশন",
    },
    phoneBadge: "Telegram Bot",
    shortLabel: { en: "Telegram Bot", bn: "টেলিগ্রাম বট" },
    title: {
      en: "Supercharge Your Telegram Community & Support with Gemini AI",
      bn: "টেলিগ্রাম বট-এ AI সাপোর্ট, ইনলাইন মেনু ও অটোমেটেড অর্ডারিং",
    },
    subtitle: {
      en: "Connect your Telegram Bot in seconds using BotFather token, build interactive button workflows, sync broadcasts & group inquiries, and resolve support tickets automatically inside Wajobab CRM.",
      bn: "BotFather টোকেন দিয়ে কয়েক সেকেন্ডেই আপনার টেলিগ্রাম বট যুক্ত করুন। ইনলাইন বাটন মেনু, AI নলেজ-বেস উত্তর এবং কাস্টমার টিকিট একসাথে ম্যানেজ করুন Wajobab CRM-এ।",
    },
    bullets: [
      { en: "1-Minute BotFather Token Integration", bn: "মাত্র ১ মিনিটে BotFather টোকেন দিয়ে কানেক্ট" },
      { en: "Interactive Inline Keyboards & Command Flows", bn: "ইনলাইন বাটন, স্ল্যাশ কমান্ড ও মাল্টি-স্টেপ ফ্লো" },
      { en: "Full Chat History + Human Takeover in Shared Inbox", bn: "শেয়ার্ড ইনবক্সে হিস্ট্রি সেভ ও লাইভ এজেন্ট হ্যান্ডওভার" },
    ],
    stats: [
      { value: "60s", label: { en: "Bot Connection Time", bn: "বট কানেক্ট করতে সময়" } },
      { value: "0", label: { en: "Per-Message Gateway Fee", bn: "আলাদা মেসেজ গেটওয়ে ফি" } },
      { value: "100%", label: { en: "Real-Time Webhook Sync", bn: "রিয়েল-টাইম ওয়েবহুক সিঙ্ক" } },
    ],
    featuresTitle: {
      en: "Smart Telegram Automation Built for Speed",
      bn: "দ্রুতগতির কাস্টমার সাপোর্ট ও কমিউনিটি ম্যানেজমেন্টের সব ফিচার",
    },
    featuresSubtitle: {
      en: "Combine Telegram's zero-cost messaging with Wajobab's enterprise AI brain & CRM.",
      bn: "Telegram-এর ফ্রি মেসেজিংয়ের সাথে যুক্ত করুন Wajobab-এর স্মার্ট AI ও CRM পাওয়ার।",
    },
    features: [
      {
        icon: "zap",
        title: { en: "Interactive Inline Button Menus", bn: "ইনলাইন বাটন ও মেনু বাটন" },
        description: {
          en: "Guide users with tap-friendly pricing buttons, product catalogs, service categories, and direct checkout URLs inside Telegram.",
          bn: "টেলিগ্রামে ক্লিকেবল ইনলাইন বাটনের মাধ্যমে কাস্টমারকে প্রাইসিং, ক্যাটালগ ও অর্ডার লিংকে নিয়ে যান।",
        },
      },
      {
        icon: "bot",
        title: { en: "24/7 AI Technical & Product Support", bn: "২৪/৭ AI টেকনিক্যাল ও সেলস সাপোর্ট" },
        description: {
          en: "Train your Telegram bot with your docs and pricing sheets so members get instant, accurate answers in Bangla or English.",
          bn: "আপনার ডকুমেন্টেশন ও প্রাইস লিস্ট দিয়ে বট ট্রেইন করুন—মেম্বাররা সাথে সাথে নির্ভুল উত্তর পাবে।",
        },
      },
      {
        icon: "inbox",
        title: { en: "Centralized Agent Inbox & Assignments", bn: "সেন্ট্রালাইজড ইনবক্স ও এজেন্ট অ্যাসাইনমেন্ট" },
        description: {
          en: "Route complex Telegram tickets to specific team members and keep complete audit trails right beside WhatsApp & Email.",
          bn: "জটিল প্রশ্নগুলো অটোমেটিক নির্দিষ্ট সাপোর্ট টিমে পাঠান এবং WhatsApp-এর পাশাপাশি সব রেকর্ড রাখুন।",
        },
      },
      {
        icon: "sparkles",
        title: { en: "Targeted Telegram Broadcasts", bn: "টার্গেটেড টেলিগ্রাম ব্রডকাস্ট" },
        description: {
          en: "Send announcements, product launches, and status alerts cleanly to opted-in Telegram subscribers.",
          bn: "আপনার টেলিগ্রাম সাবস্ক্রাইবারদের কাছে এক ক্লিকে প্রোডাক্ট আপডেট, অফার ও অ্যালার্ট পৌঁছে দিন।",
        },
      },
    ],
    stepsTitle: {
      en: "Connect Your Telegram Bot in 3 Easy Steps",
      bn: "৩টি সহজ ধাপে টেলিগ্রাম বট যুক্ত করুন",
    },
    steps: [
      {
        step: "01",
        title: { en: "Paste BotFather API Token", bn: "BotFather টোকেন পেস্ট করুন" },
        description: {
          en: "Create or copy your Telegram bot token from @BotFather and paste it inside Wajobab Channels.",
          bn: "@BotFather থেকে বট টোকেন কপি করে Wajobab চ্যানেল সেটিংসে পেস্ট করলেই ওয়েবহুক সেট হয়ে যাবে।",
        },
      },
      {
        step: "02",
        title: { en: "Attach AI Brain & Inline Flows", bn: "AI ব্রেইন ও বাটন ফ্লো সেট করুন" },
        description: {
          en: "Enable your shared Gemini knowledge base and set welcome commands (/start, /pricing, /support).",
          bn: "কমন কমান্ড (/start, /pricing, /support) ও শেয়ার্ড Gemini নলেজ বেস চালু করুন।",
        },
      },
      {
        step: "03",
        title: { en: "Manage Subscribers & Deals Live", bn: "লাইভ চ্যাট ও লিড ম্যানেজ করুন" },
        description: {
          en: "Track every user inquiry, reply manually anytime, or let AI qualify and book appointments seamlessly.",
          bn: "সকল ইনকামিং মেসেজ ট্র্যাক করুন, প্রয়োজনে ম্যানুয়ালি রিপ্লাই দিন বা AI-কে দিয়ে মিটিং বুক করান।",
        },
      },
    ],
    faqs: [
      {
        q: { en: "Are there Meta-style per-message charges on Telegram?", bn: "টেলিগ্রামে কি প্রতিটি মেসেজের জন্য আলাদা চার্জ লাগে?" },
        a: {
          en: "No! Telegram Bot API messaging itself carries zero Meta/carrier per-message fee — only your Wajobab plan & AI token usage apply.",
          bn: "না! টেলিগ্রাম বট API-তে আলাদা মেসেজ ডেলিভারি চার্জ নেই—শুধুমাত্র আপনার Wajobab প্ল্যান ও AI টোকেন ব্যবহার প্রযোজ্য।",
        },
      },
      {
        q: { en: "Can my existing Telegram bot connect without losing users?", bn: "আমার পুরোনো টেলিগ্রাম বট কি এখানে যুক্ত করা যাবে?" },
        a: {
          en: "Yes! Simply paste your existing Bot Token and all future incoming chats route directly into Wajobab.",
          bn: "হ্যাঁ, বিদ্যমান বটের টোকেন দিলেই নতুন সব চ্যাট ও সাবস্ক্রাইবার সাথে সাথে Wajobab ইনবক্সে চলে আসবে।",
        },
      },
      {
        q: { en: "Can agents switch between AI and manual replies?", bn: "প্রয়োজনে কি বটের বদলে মানুষ রিপ্লাই দিতে পারবে?" },
        a: {
          en: "Yes, human agents can pause AI and take over any Telegram conversation with a single click inside Shared Team Inbox.",
          bn: "অবশ্যই। শেয়ার্ড ইনবক্স থেকে এক ক্লিকেই AI পজ করে এজেন্ট সরাসরি চ্যাটে যুক্ত হতে পারবে।",
        },
      },
    ],
  },

  facebook: {
    slug: "facebook",
    badge: {
      en: "FACEBOOK MESSENGER & LEAD ADS",
      bn: "ফেসবুক মেসেঞ্জার ও লিড অ্যাডস",
    },
    phoneBadge: "Messenger",
    shortLabel: { en: "Facebook Messenger", bn: "ফেসবুক মেসেঞ্জার" },
    title: {
      en: "Automate Facebook Messenger Replies & Meta Lead Ads in Real Time",
      bn: "ফেসবুক মেসেঞ্জার AI রিপ্লাই ও Meta Lead Ads সরাসরি CRM-এ অটোমেশন",
    },
    subtitle: {
      en: "Connect multiple Facebook Pages, turn ad clicks and page comments into Messenger AI conversations, capture Lead Form submissions instantly into CRM, and convert buyers faster.",
      bn: "আপনার ফেসবুক পেজ যুক্ত করুন—পেজের মেসেজ ও পোস্টের কমেন্ট থেকে ক্রেতার সাথে AI চ্যাট শুরু করুন এবং Facebook Lead Form-এর ডেটা কোনো CSV ছাড়াই সরাসরি CRM-এ সেভ করুন।",
    },
    bullets: [
      { en: "Instant Facebook Lead Ads to CRM + Welcome Follow-up", bn: "Facebook Lead Ads থেকে সরাসরি CRM + অটো ফলোআপ" },
      { en: "Messenger AI Support with Product Images & Variations", bn: "মেসেঞ্জারে প্রোডাক্টের ছবি, দাম ও ভেরিয়েশনসহ AI রিপ্লাই" },
      { en: "Post Comment Auto-Reply -> Messenger Sales Funnel", bn: "ফেসবুক কমেন্ট রিপ্লাই থেকে মেসেঞ্জারে অর্ডার কনভার্সন" },
    ],
    stats: [
      { value: "0s", label: { en: "Lead Form Sync Delay", bn: "লিড ফর্ম সিঙ্ক ডিলে" } },
      { value: "24/7", label: { en: "Messenger & Comment AI", bn: "মেসেঞ্জার ও কমেন্ট AI" } },
      { value: "Multi", label: { en: "Facebook Pages Supported", bn: "একাধিক ফেসবুক পেজ সাপোর্ট" } },
    ],
    featuresTitle: {
      en: "Complete Facebook Page, Messenger & Ads Engine",
      bn: "ফেসবুক পেজ, মেসেঞ্জার ও অ্যাড লিড কনভার্ট করার কমপ্লিট সিস্টেম",
    },
    featuresSubtitle: {
      en: "Stop downloading Lead Ads CSVs manually — respond while the buyer's intent is hottest.",
      bn: "ম্যানুয়ালি CSV ফাইল ডাউনলোডের দিন শেষ—ক্রেতা ফর্ম পূরণ বা মেসেজ দেওয়ার সাথে সাথে অটো রেসপন্স করুন।",
    },
    features: [
      {
        icon: "ads",
        title: { en: "Real-Time Meta Lead Ads Sync", bn: "রিয়েল-টাইম Meta Lead Ads সিঙ্ক" },
        description: {
          en: "Every Facebook Instant Form lead flows straight into your CRM Sales Pipeline and triggers automated WhatsApp/SMS/Email follow-up.",
          bn: "ফেসবুক লিড অ্যাডে কেউ তথ্য দেওয়া মাত্রই সেটি আপনার CRM পাইপলাইনে যুক্ত হয় এবং অটো ফলোআপ চলে যায়।",
        },
      },
      {
        icon: "bot",
        title: { en: "Intelligent Messenger AI Assistant", bn: "স্মার্ট মেসেঞ্জার AI চ্যাটবট" },
        description: {
          en: "Understands Bangla, Banglish, and English queries — answers pricing, delivery charges, and product availability accurately 24/7.",
          bn: "বাংলা, বাংলিশ ও ইংরেজিতে ক্রেতার প্রশ্ন বুঝে ডেলিভারি চার্জ, দাম ও প্রোডাক্ট ডিটেইলস সাথে সাথে জানায়।",
        },
      },
      {
        icon: "zap",
        title: { en: "Facebook Post & Reel Comment Funnel", bn: "পোস্ট ও রিল কমেন্ট-টু-মেসেঞ্জার" },
        description: {
          en: "Engage buyers who comment on boosted Facebook posts immediately via public reply + private Messenger checkout prompt.",
          bn: "বুস্ট করা পোস্টে কমেন্ট করা মাত্রই পাবলিক রিপ্লাইয়ের সাথে সাথে প্রাইভেট মেসেঞ্জারে প্রোডাক্ট কার্ড পাঠায়।",
        },
      },
      {
        icon: "inbox",
        title: { en: "Omnichannel Inbox & Role Access", bn: "অমনিচ্যানেল ইনবক্স ও টিম অ্যাসাইনমেন্ট" },
        description: {
          en: "Manage multiple company Facebook Pages cleanly in separate Workspaces without sharing personal Facebook credentials.",
          bn: "পার্সোনাল ফেসবুক পাসওয়ার্ড শেয়ার না করেই আলাদা ওয়ার্কস্পেসে একাধিক পেজের মেসেঞ্জার ও লিড ম্যানেজ করুন।",
        },
      },
    ],
    stepsTitle: {
      en: "Connect Facebook Messenger & Lead Ads in 3 Steps",
      bn: "৩ ধাপে ফেসবুক পেজ ও মেসেঞ্জার অটোমেট করুন",
    },
    steps: [
      {
        step: "01",
        title: { en: "Authorize Your Facebook Pages", bn: "ফেসবুক পেজ কানেক্ট করুন" },
        description: {
          en: "Log in with official Meta Business OAuth and select the Pages & Lead Ad accounts you want to sync.",
          bn: "অফিশিয়াল Meta লগইনের মাধ্যমে আপনার বিজনেস পেজ ও অ্যাড অ্যাকাউন্ট সিলেক্ট করুন।",
        },
      },
      {
        step: "02",
        title: { en: "Configure AI Brain & Ad Pipelines", bn: "AI নলেজ ও অ্যাড পাইপলাইন সেট" },
        description: {
          en: "Link your product catalog, welcome templates, and delayed human fallback timer for seamless team collaboration.",
          bn: "প্রোডাক্ট ক্যাটালগ, ওয়েলকাম টেমপ্লেট ও হিউম্যান হ্যান্ডওভার টাইমার সেট করুন।",
        },
      },
      {
        step: "03",
        title: { en: "Convert Leads Across Chat & Voice", bn: "চ্যাট ও কলে লিড কনভার্ট করুন" },
        description: {
          en: "Every Messenger chat and Lead Ad contact stays synced with WhatsApp, Email, and SIP Calling inside CRM.",
          bn: "মেসেঞ্জার ও লিড অ্যাডের কাস্টমারদের সাথে CRM, WhatsApp ও SIP কলের মাধ্যমে ফলোআপ করুন।",
        },
      },
    ],
    faqs: [
      {
        q: { en: "Do Lead Ads sync automatically without Zapier?", bn: "Facebook Lead Ads কি Zapier ছাড়াই অটোমেটিক CRM-এ আসবে?" },
        a: {
          en: "Yes! Wajobab integrates directly with Meta Leadgen Webhooks so leads appear instantaneously in CRM without extra third-party subscriptions.",
          bn: "জি হ্যাঁ! Wajobab সরাসরি Meta Webhook-এর মাধ্যমে রিয়েল-টাইমে লিড সিঙ্ক করে—Zapier-এর মতো আলাদা টুলের খরচ লাগবে না।",
        },
      },
      {
        q: { en: "Can I manage multiple brand pages from one dashboard?", bn: "এক অ্যাকাউন্ট থেকে কি একাধিক ফেসবুক পেজ চালানো যাবে?" },
        a: {
          en: "Yes! Each Workspace in our Base CRM (3 Workspaces included) can isolate its own Pages, AI knowledge base, and team members.",
          bn: "অবশ্যই। আমাদের বেস CRM-এর ৩টি ওয়ার্কস্পেস ব্যবহার করে আলাদা আলাদা কনসার্ন/ব্র্যান্ডের পেজ ও টিম আলাদাভাবে ম্যানেজ করা যায়।",
        },
      },
      {
        q: { en: "Does it support Facebook post comment auto-replies too?", bn: "মেসেঞ্জারের পাশাপাশি পোস্টের কমেন্টেও কি অটো রিপ্লাই দেওয়া যায়?" },
        a: {
          en: "Yes, you can configure automated public comment replies + instant Messenger DM triggers per keyword or on all posts.",
          bn: "জি, কীওয়ার্ড অনুযায়ী বা সব পোস্টে অটো কমেন্ট রিপ্লাই ও একইসাথে ইনবক্সে DM পাঠানোর সুবিধা রয়েছে।",
        },
      },
    ],
  },
};
