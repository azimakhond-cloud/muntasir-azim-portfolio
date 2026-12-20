/**
 * =====================================================================
 *  CENTRAL CONTENT FILE
 *  Almost everything you may want to change lives here:
 *  personal info, bio, social links, services, tools, projects, FAQ,
 *  and all English / Bangla interface text.
 *  Bilingual fields use the shape { en: '...', bn: '...' }.
 * =====================================================================
 */

/* ------------------------------------------------------------------ */
/* 1. PERSONAL INFORMATION                                             */
/* ------------------------------------------------------------------ */
export const person = {
  name: { en: 'Muntasir Azim', bn: 'মুনতাসির আজিম' },
  title: {
    en: 'Creative Designer & Digital Marketing Specialist',
    bn: 'ক্রিয়েটিভ ডিজাইনার ও ডিজিটাল মার্কেটিং স্পেশালিস্ট',
  },
  location: {
    en: 'Lakshmipur Sadar, Lakshmipur, Bangladesh',
    bn: 'লক্ষ্মীপুর সদর, লক্ষ্মীপুর, বাংলাদেশ',
  },
  email: 'azimakhond@gmail.com',
  whatsappDisplay: '+880 1309-897922',
  whatsappNumber: '8801309897922',
  // To replace the photo, overwrite public/images/profile-photo.jpg
  // (or change this path).
  photo: '/images/profile-photo.jpg',
  photoAlt: {
    en: 'Portrait of Muntasir Azim',
    bn: 'মুনতাসির আজিমের প্রোফাইল ছবি',
  },
  // CV: put your PDF at public/cv/Muntasir-Azim-CV.pdf, then set
  // cvUrl: '/cv/Muntasir-Azim-CV.pdf'. While it is empty, no CV button shows.
  cvUrl: '',
}
person.whatsappUrl = `https://wa.me/${person.whatsappNumber}`

/* ------------------------------------------------------------------ */
/* 2. BIO, EDUCATION, INTERESTS                                        */
/* ------------------------------------------------------------------ */
export const bio = {
  short: {
    en: 'I combine visual design with practical marketing thinking to help businesses look clear, consistent and easy to find online.',
    bn: 'আমি ভিজুয়াল ডিজাইনের সঙ্গে কাজের উপযোগী মার্কেটিং ভাবনা মিলিয়ে ব্যবসাকে অনলাইনে পরিষ্কার, সামঞ্জস্যপূর্ণ ও সহজে খুঁজে পাওয়ার মতো করে তুলতে সাহায্য করি।',
  },
  paragraphs: [
    {
      en: 'I am a creative designer and aspiring digital marketing professional who enjoys joining visual creativity with strategic digital thinking. My interests include graphic design, brand identity, social media design, search engine optimization and digital advertising.',
      bn: 'আমি একজন ক্রিয়েটিভ ডিজাইনার এবং ডিজিটাল মার্কেটিংয়ে ক্যারিয়ার গড়তে আগ্রহী একজন শিক্ষার্থী, যে ভিজুয়াল সৃজনশীলতার সঙ্গে কৌশলগত ডিজিটাল ভাবনা মেলাতে ভালোবাসে। গ্রাফিক ডিজাইন, ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ডিজাইন, সার্চ ইঞ্জিন অপ্টিমাইজেশন এবং ডিজিটাল বিজ্ঞাপন আমার আগ্রহের জায়গা।',
    },
    {
      en: 'I keep learning through practice and creative projects, and my goal is to help businesses build a stronger digital presence.',
      bn: 'আমি নিয়মিত অনুশীলন ও সৃজনশীল প্রজেক্টের মধ্য দিয়ে শিখছি, আর আমার লক্ষ্য ব্যবসাগুলোকে ডিজিটাল জগতে আরও শক্ত উপস্থিতি তৈরি করতে সাহায্য করা।',
    },
  ],
}

export const education = [
  {
    level: { en: 'Honours, Sociology (1st year, ongoing)', bn: 'অনার্স, সমাজবিজ্ঞান (১ম বর্ষ, চলমান)' },
    institution: { en: 'Lakshmipur Government College', bn: 'লক্ষ্মীপুর সরকারি কলেজ' },
    year: { en: 'Currently studying', bn: 'বর্তমানে অধ্যয়নরত' },
  },
  {
    level: { en: 'Higher Secondary Certificate (HSC)', bn: 'উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি)' },
    institution: { en: '', bn: '' },
    year: { en: '2024', bn: '২০২৪' },
  },
  {
    level: { en: 'Secondary School Certificate (SSC)', bn: 'মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি)' },
    institution: { en: '', bn: '' },
    year: { en: '2022', bn: '২০২২' },
  },
]

export const interests = [
  { en: 'Graphic design', bn: 'গ্রাফিক ডিজাইন' },
  { en: 'Brand identity', bn: 'ব্র্যান্ড আইডেন্টিটি' },
  { en: 'Social media design', bn: 'সোশ্যাল মিডিয়া ডিজাইন' },
  { en: 'Search engine optimization', bn: 'সার্চ ইঞ্জিন অপ্টিমাইজেশন' },
  { en: 'Digital advertising', bn: 'ডিজিটাল বিজ্ঞাপন' },
]

/* ------------------------------------------------------------------ */
/* 3. SOCIAL & CONTACT LINKS                                           */
/* ------------------------------------------------------------------ */
// "icon" must be one of: email, whatsapp, facebook, linkedin (see BrandIcons.jsx)
export const socialLinks = [
  {
    id: 'email',
    icon: 'email',
    label: { en: 'Email', bn: 'ইমেইল' },
    handle: person.email,
    url: `mailto:${person.email}`,
    external: false,
    description: {
      en: 'Best for project briefs and detailed enquiries.',
      bn: 'প্রজেক্টের বিস্তারিত ও লিখিত আলোচনার জন্য সবচেয়ে ভালো।',
    },
  },
  {
    id: 'whatsapp',
    icon: 'whatsapp',
    label: { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' },
    handle: person.whatsappDisplay,
    url: person.whatsappUrl,
    external: true,
    description: {
      en: 'Quick questions and direct conversation.',
      bn: 'দ্রুত প্রশ্ন ও সরাসরি কথা বলার জন্য।',
    },
  },
  {
    id: 'facebook',
    icon: 'facebook',
    label: { en: 'Facebook', bn: 'ফেসবুক' },
    handle: 'muntasirazim.apurbo.1',
    url: 'https://www.facebook.com/muntasirazim.apurbo.1',
    external: true,
    description: {
      en: 'Follow my profile and send a message.',
      bn: 'আমার প্রোফাইল দেখুন ও মেসেজ পাঠান।',
    },
  },
  {
    id: 'linkedin',
    icon: 'linkedin',
    label: { en: 'LinkedIn', bn: 'লিংকডইন' },
    handle: 'muntasir-azim',
    url: 'https://www.linkedin.com/in/muntasir-azim/',
    external: true,
    description: {
      en: 'Connect with me professionally.',
      bn: 'পেশাগতভাবে আমার সঙ্গে যুক্ত হোন।',
    },
  },
]

/* ------------------------------------------------------------------ */
/* 4. SERVICES                                                         */
/* ------------------------------------------------------------------ */
// "icon" names are mapped in src/utils/icons.js
export const serviceCategories = [
  {
    id: 'graphic-design',
    icon: 'palette',
    title: { en: 'Graphic Design', bn: 'গ্রাফিক ডিজাইন' },
    description: {
      en: 'Visual work that gives a business a clear and consistent look.',
      bn: 'ব্যবসাকে একটি পরিষ্কার ও সামঞ্জস্যপূর্ণ রূপ দেওয়ার ভিজুয়াল কাজ।',
    },
    services: [
      {
        id: 'logo-brand-identity',
        icon: 'penTool',
        title: { en: 'Logo & Brand Identity', bn: 'লোগো ও ব্র্যান্ড আইডেন্টিটি' },
        description: {
          en: 'Logos and supporting brand elements such as colors and typography, so a business looks the same wherever people see it.',
          bn: 'লোগো এবং রং, টাইপোগ্রাফির মতো ব্র্যান্ড উপাদান, যাতে ব্যবসাটি যেখানেই দেখা যাক একই রকম মনে হয়।',
        },
      },
      {
        id: 'social-media-design',
        icon: 'layoutGrid',
        title: { en: 'Social Media Design', bn: 'সোশ্যাল মিডিয়া ডিজাইন' },
        description: {
          en: 'Post, cover and campaign graphics designed to match your brand and fit each platform.',
          bn: 'আপনার ব্র্যান্ডের সঙ্গে মানানসই এবং প্রতিটি প্ল্যাটফর্মের উপযোগী পোস্ট, কভার ও ক্যাম্পেইন গ্রাফিক্স।',
        },
      },
      {
        id: 'business-card-banner',
        icon: 'idCard',
        title: { en: 'Business Card & Banner Design', bn: 'বিজনেস কার্ড ও ব্যানার ডিজাইন' },
        description: {
          en: 'Print-ready business cards and banners that present your contact details and message clearly.',
          bn: 'প্রিন্টের উপযোগী বিজনেস কার্ড ও ব্যানার, যেখানে যোগাযোগের তথ্য ও বার্তা পরিষ্কারভাবে ফুটে ওঠে।',
        },
      },
    ],
  },
  {
    id: 'digital-marketing',
    icon: 'trendingUp',
    title: { en: 'Digital Marketing', bn: 'ডিজিটাল মার্কেটিং' },
    description: {
      en: 'Helping a business get found online and reach the right people.',
      bn: 'ব্যবসাকে অনলাইনে খুঁজে পাওয়া যাওয়া এবং সঠিক মানুষের কাছে পৌঁছাতে সাহায্য করা।',
    },
    services: [
      {
        id: 'meta-ads',
        icon: 'megaphone',
        title: { en: 'Meta Ads', bn: 'মেটা অ্যাডস' },
        description: {
          en: 'Planning and setting up Facebook and Instagram ad campaigns around your goal and audience.',
          bn: 'আপনার লক্ষ্য ও টার্গেট অডিয়েন্স অনুযায়ী ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন ক্যাম্পেইনের পরিকল্পনা ও সেটআপ।',
        },
      },
      {
        id: 'google-ads',
        icon: 'mousePointerClick',
        title: { en: 'Google Ads', bn: 'গুগল অ্যাডস' },
        description: {
          en: 'Search ad campaigns that put your business in front of people who are already looking for it.',
          bn: 'সার্চ বিজ্ঞাপন ক্যাম্পেইন, যা আপনার ব্যবসাকে এমন মানুষের সামনে তুলে ধরে যারা ঠিক সেটাই খুঁজছে।',
        },
      },
      {
        id: 'seo',
        icon: 'search',
        title: { en: 'SEO', bn: 'এসইও' },
        description: {
          en: 'Improving page content and structure so search engines can understand and show your website.',
          bn: 'পেজের কনটেন্ট ও কাঠামো উন্নত করা, যাতে সার্চ ইঞ্জিন আপনার ওয়েবসাইট বুঝতে ও দেখাতে পারে।',
        },
      },
      {
        id: 'social-media-management',
        icon: 'share2',
        title: { en: 'Social Media Management', bn: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট' },
        description: {
          en: 'Organizing content, posting and page upkeep so your social accounts stay active and consistent.',
          bn: 'কনটেন্ট পরিকল্পনা, পোস্টিং ও পেজের যত্ন, যাতে আপনার সোশ্যাল অ্যাকাউন্ট সক্রিয় ও সামঞ্জস্যপূর্ণ থাকে।',
        },
      },
      {
        id: 'lead-generation',
        icon: 'target',
        title: { en: 'Lead Generation', bn: 'লিড জেনারেশন' },
        description: {
          en: 'Setting up ways for interested people to reach you, such as forms and campaign landing points.',
          bn: 'আগ্রহী মানুষ যাতে আপনার কাছে পৌঁছাতে পারে তার ব্যবস্থা করা, যেমন ফর্ম ও ক্যাম্পেইনের ল্যান্ডিং পয়েন্ট।',
        },
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* 5. SKILLS & TOOLS (no proficiency percentages on purpose)           */
/* ------------------------------------------------------------------ */
// "mark" is the short text shown on the tile. "hue" tints the tile.
export const tools = [
  { name: 'Adobe Illustrator', mark: 'Ai', hue: 32, group: 'design' },
  { name: 'Adobe Photoshop', mark: 'Ps', hue: 215, group: 'design' },
  { name: 'Figma', mark: 'Fg', hue: 290, group: 'design' },
  { name: 'Canva', mark: 'Cv', hue: 190, group: 'design' },
  { name: 'CapCut', mark: 'Cc', hue: 330, group: 'design' },
  { name: 'WordPress', mark: 'Wp', hue: 225, group: 'web' },
  { name: 'Google Ads', mark: 'Ga', hue: 145, group: 'marketing' },
  { name: 'Meta Ads', mark: 'Ma', hue: 250, group: 'marketing' },
]

/* ------------------------------------------------------------------ */
/* 6. WHY WORK WITH ME                                                 */
/* ------------------------------------------------------------------ */
export const strengths = [
  {
    icon: 'lightbulb',
    title: { en: 'Creative thinking', bn: 'সৃজনশীল চিন্তা' },
    text: {
      en: 'I look for ideas that fit your brand instead of reusing the same look every time.',
      bn: 'প্রতিবার একই ধাঁচ ব্যবহার না করে আপনার ব্র্যান্ডের সঙ্গে মানানসই আইডিয়া খুঁজি।',
    },
  },
  {
    icon: 'eye',
    title: { en: 'Attention to detail', bn: 'খুঁটিনাটিতে মনোযোগ' },
    text: {
      en: 'Spacing, alignment and color choices get checked before anything is handed over.',
      bn: 'কাজ হস্তান্তরের আগে স্পেসিং, অ্যালাইনমেন্ট ও রঙের সিদ্ধান্ত যাচাই করি।',
    },
  },
  {
    id: 'learning',
    icon: 'bookOpen',
    title: { en: 'Continuous learning', bn: 'নিরন্তর শেখা' },
    text: {
      en: 'I keep practicing and learning new tools and methods so my work keeps improving.',
      bn: 'নতুন টুল ও পদ্ধতি শিখি এবং নিয়মিত অনুশীলন করি, যাতে আমার কাজ ক্রমশ আরও ভালো হয়।',
    },
  },
  {
    icon: 'target',
    title: { en: 'Focus on business goals', bn: 'ব্যবসার লক্ষ্যে মনোযোগ' },
    text: {
      en: 'A design should help you reach someone or sell something, so I start from your goal.',
      bn: 'ডিজাইনের কাজ হলো কাউকে কিছু জানানো বা বিক্রিতে সাহায্য করা, তাই আমি শুরু করি আপনার লক্ষ্য থেকে।',
    },
  },
  {
    icon: 'layers',
    title: { en: 'Design plus marketing', bn: 'ডিজাইন ও মার্কেটিংয়ের মেলবন্ধন' },
    text: {
      en: 'I understand both how something should look and where it will be seen, so the two work together.',
      bn: 'কোনো কিছু দেখতে কেমন হবে এবং কোথায় দেখানো হবে, দুটোই বুঝি, ফলে দুটি একসঙ্গে কাজ করে।',
    },
  },
]

/* ------------------------------------------------------------------ */
/* 7. PROJECTS                                                         */
/* ------------------------------------------------------------------ */
export const projectCategories = [
  {
    id: 'graphic-design',
    label: { en: 'Graphic Design', bn: 'গ্রাফিক ডিজাইন' },
    subcategories: [
      { id: 'logo-brand-identity', label: { en: 'Logo & Brand Identity', bn: 'লোগো ও ব্র্যান্ড আইডেন্টিটি' } },
      { id: 'social-media-design', label: { en: 'Social Media Design', bn: 'সোশ্যাল মিডিয়া ডিজাইন' } },
      { id: 'business-card-banner', label: { en: 'Business Card & Banner', bn: 'বিজনেস কার্ড ও ব্যানার' } },
      { id: 'other-graphic', label: { en: 'Other Design', bn: 'অন্যান্য ডিজাইন' } },
    ],
  },
  {
    id: 'digital-marketing',
    label: { en: 'Digital Marketing', bn: 'ডিজিটাল মার্কেটিং' },
    subcategories: [
      { id: 'meta-ads', label: { en: 'Meta Ads', bn: 'মেটা অ্যাডস' } },
      { id: 'google-ads', label: { en: 'Google Ads', bn: 'গুগল অ্যাডস' } },
      { id: 'seo', label: { en: 'SEO', bn: 'এসইও' } },
      { id: 'social-media-management', label: { en: 'Social Media Management', bn: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট' } },
      { id: 'lead-generation', label: { en: 'Lead Generation', bn: 'লিড জেনারেশন' } },
      { id: 'other-marketing', label: { en: 'Other Marketing', bn: 'অন্যান্য মার্কেটিং' } },
    ],
  },
]

// Your Google Drive folder with all original files.
export const driveFolderUrl =
  'https://drive.google.com/drive/folders/1nEwSAqq2P8U4MLVXcM8-rkGPfKEgvGZc?usp=sharing'

/**
 * HOW TO ADD A PROJECT
 * 1. Put the thumbnail in public/images/projects/ (e.g. cafe-logo.jpg).
 * 2. Copy one block below, paste it inside the `projects` array, and edit it.
 * 3. Remove any line you do not have information for; empty fields are hidden.
 *
 * {
 *   id: 'cafe-logo',                      // unique, no spaces
 *   category: 'graphic-design',           // 'graphic-design' | 'digital-marketing'
 *   subcategory: 'logo-brand-identity',   // an id from projectCategories above
 *   featured: true,                       // true = shown on the Home page
 *   image: '/images/projects/cafe-logo.jpg',
 *   imageAlt: { en: 'Cafe logo on a cup', bn: 'কাপের ওপর ক্যাফের লোগো' },
 *   title: { en: 'Cafe Logo', bn: 'ক্যাফে লোগো' },
 *   description: { en: '...', bn: '...' },
 *   objective: { en: '...', bn: '...' },  // optional
 *   role: { en: '...', bn: '...' },       // optional
 *   results: { en: '...', bn: '...' },    // optional, only real results
 *   tools: ['Adobe Illustrator', 'Photoshop'],
 *   link: 'https://drive.google.com/...', // opens in a new tab
 * }
 */
export const projects = [
  {
    "id": "lina-harb-business-card",
    "category": "graphic-design",
    "subcategory": "business-card-banner",
    "featured": true,
    "image": "/images/projects/business-card-lina-harb.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Elegant Personal Branding Business Card",
      "bn": "এলিগ্যান্ট পার্সোনাল ব্র্যান্ডিং বিজনেস কার্ড"
    },
    "title": {
      "en": "Elegant Personal Branding Business Card",
      "bn": "এলিগ্যান্ট পার্সোনাল ব্র্যান্ডিং বিজনেস কার্ড"
    },
    "description": {
      "en": "A refined two-sided business card concept pairing flowing script lettering with a clean serif layout and a burgundy-and-cream palette.",
      "bn": "স্ক্রিপ্ট লেটারিং, পরিচ্ছন্ন সেরিফ লেআউট এবং বারগান্ডি-ক্রিম রঙের সমন্বয়ে তৈরি দুই পাশের বিজনেস কার্ড কনসেপ্ট।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "think-beyond-limits-poster",
    "category": "graphic-design",
    "subcategory": "other-graphic",
    "featured": true,
    "image": "/images/projects/think-beyond-poster.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Think Beyond Limits — Creative Poster",
      "bn": "Think Beyond Limits — ক্রিয়েটিভ পোস্টার"
    },
    "title": {
      "en": "Think Beyond Limits — Creative Poster",
      "bn": "Think Beyond Limits — ক্রিয়েটিভ পোস্টার"
    },
    "description": {
      "en": "A conceptual poster built around a surreal light-bulb visual, bold headline typography and contrasting teal and orange shapes.",
      "bn": "সাররিয়াল লাইট-বাল্ব ভিজ্যুয়াল, শক্তিশালী হেডলাইন টাইপোগ্রাফি এবং টিল-কমলা শেপ দিয়ে তৈরি কনসেপ্ট পোস্টার।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "salat-awareness-poster",
    "category": "graphic-design",
    "subcategory": "other-graphic",
    "featured": true,
    "image": "/images/projects/salat-awareness-poster.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Salat — Awareness Poster",
      "bn": "সালাত — সচেতনতামূলক পোস্টার"
    },
    "title": {
      "en": "Salat — Awareness Poster",
      "bn": "সালাত — সচেতনতামূলক পোস্টার"
    },
    "description": {
      "en": "A faith-inspired awareness poster using warm cinematic lighting, condensed typography and prayer silhouettes.",
      "bn": "উষ্ণ সিনেম্যাটিক আলো, কনডেন্সড টাইপোগ্রাফি ও নামাজের সিলুয়েট দিয়ে তৈরি ধর্মীয় সচেতনতামূলক পোস্টার।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "creative-typography-poster",
    "category": "graphic-design",
    "subcategory": "other-graphic",
    "featured": false,
    "image": "/images/projects/creative-typography-poster.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Creative Poster & Typography Study",
      "bn": "ক্রিয়েটিভ পোস্টার ও টাইপোগ্রাফি স্টাডি"
    },
    "title": {
      "en": "Creative Poster & Typography Study",
      "bn": "ক্রিয়েটিভ পোস্টার ও টাইপোগ্রাফি স্টাডি"
    },
    "description": {
      "en": "An editorial-style poster combining oversized typography, a classical sculpture image and geometric framing.",
      "bn": "বড় টাইপোগ্রাফি, ক্লাসিক্যাল ভাস্কর্যের ছবি ও জ্যামিতিক ফ্রেমিংয়ের সমন্বয়ে তৈরি এডিটোরিয়াল-স্টাইল পোস্টার।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "bold-red-shirt-campaign",
    "category": "graphic-design",
    "subcategory": "social-media-design",
    "featured": false,
    "image": "/images/projects/bold-red-shirt-campaign.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Bold — Fashion Product Campaign",
      "bn": "Bold — ফ্যাশন প্রোডাক্ট ক্যাম্পেইন"
    },
    "title": {
      "en": "Bold — Fashion Product Campaign",
      "bn": "Bold — ফ্যাশন প্রোডাক্ট ক্যাম্পেইন"
    },
    "description": {
      "en": "A dramatic apparel campaign visual featuring a red overshirt, focused product lighting and a concise promotional headline.",
      "bn": "লাল ওভারশার্ট, ফোকাসড প্রোডাক্ট লাইটিং ও সংক্ষিপ্ত প্রোমোশনাল হেডলাইনসহ ফ্যাশন ক্যাম্পেইন ভিজ্যুয়াল।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "spider-man-fan-art",
    "category": "graphic-design",
    "subcategory": "other-graphic",
    "featured": false,
    "image": "/images/projects/spider-man-fan-art.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Spider-Man — Character Fan Art",
      "bn": "Spider-Man — ক্যারেক্টার ফ্যান আর্ট"
    },
    "title": {
      "en": "Spider-Man — Character Fan Art",
      "bn": "Spider-Man — ক্যারেক্টার ফ্যান আর্ট"
    },
    "description": {
      "en": "A character-focused fan-art composition layering a monochrome comic collage behind a vivid superhero focal point.",
      "bn": "মনোক্রোম কমিক কোলাজের সামনে উজ্জ্বল সুপারহিরোকে ফোকাস করে তৈরি ক্যারেক্টার-ভিত্তিক ফ্যান-আর্ট কম্পোজিশন।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "blue-trifold-brochure",
    "category": "graphic-design",
    "subcategory": "business-card-banner",
    "featured": false,
    "image": "/images/projects/blue-trifold-brochure.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Corporate Tri-Fold Brochure Layout",
      "bn": "কর্পোরেট ট্রাই-ফোল্ড ব্রোশিওর লেআউট"
    },
    "title": {
      "en": "Corporate Tri-Fold Brochure Layout",
      "bn": "কর্পোরেট ট্রাই-ফোল্ড ব্রোশিওর লেআউট"
    },
    "description": {
      "en": "A three-panel corporate brochure concept with contact details, service highlights, iconography and a consistent blue visual system.",
      "bn": "কন্টাক্ট ডিটেইলস, সার্ভিস হাইলাইট, আইকন ও সামঞ্জস্যপূর্ণ নীল ভিজ্যুয়াল সিস্টেমসহ তিন-প্যানেলের ব্রোশিওর কনসেপ্ট।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "red-bifold-brochure",
    "category": "graphic-design",
    "subcategory": "business-card-banner",
    "featured": false,
    "image": "/images/projects/red-bifold-brochure.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Modern Red Bifold Brochure",
      "bn": "মডার্ন রেড বাই-ফোল্ড ব্রোশিওর"
    },
    "title": {
      "en": "Modern Red Bifold Brochure",
      "bn": "মডার্ন রেড বাই-ফোল্ড ব্রোশিওর"
    },
    "description": {
      "en": "A bold two-panel brochure concept using strong red geometry, clean white space and a prominent headline.",
      "bn": "শক্তিশালী লাল জ্যামিতিক শেপ, পরিচ্ছন্ন সাদা স্পেস ও স্পষ্ট হেডলাইনসহ দুই-প্যানেলের ব্রোশিওর কনসেপ্ট।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "green-fashion-campaign",
    "category": "graphic-design",
    "subcategory": "social-media-design",
    "featured": false,
    "image": "/images/projects/green-fashion-poster.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Fashion That Speaks — Apparel Campaign",
      "bn": "Fashion That Speaks — অ্যাপারেল ক্যাম্পেইন"
    },
    "title": {
      "en": "Fashion That Speaks — Apparel Campaign",
      "bn": "Fashion That Speaks — অ্যাপারেল ক্যাম্পেইন"
    },
    "description": {
      "en": "A clean fashion campaign concept showcasing a patterned green shirt with an editorial headline and an earthy palette.",
      "bn": "এডিটোরিয়াল হেডলাইন ও আর্থি কালার প্যালেটের সঙ্গে প্যাটার্নযুক্ত সবুজ শার্ট তুলে ধরা ফ্যাশন ক্যাম্পেইন কনসেপ্ট।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  },
  {
    "id": "green-shirt-editorial-poster",
    "category": "graphic-design",
    "subcategory": "social-media-design",
    "featured": false,
    "image": "/images/projects/green-shirt-editorial-poster.webp",
    "imageFit": "contain",
    "imageAlt": {
      "en": "Lifestyle — Editorial Apparel Poster",
      "bn": "Lifestyle — এডিটোরিয়াল অ্যাপারেল পোস্টার"
    },
    "title": {
      "en": "Lifestyle — Editorial Apparel Poster",
      "bn": "Lifestyle — এডিটোরিয়াল অ্যাপারেল পোস্টার"
    },
    "description": {
      "en": "An alternate editorial treatment for the green apparel theme, using oversized background lettering and a centered product image.",
      "bn": "বড় ব্যাকগ্রাউন্ড টাইপ ও কেন্দ্রীয় প্রোডাক্ট ইমেজসহ সবুজ অ্যাপারেল থিমের বিকল্প এডিটোরিয়াল উপস্থাপনা।"
    },
    "objective": {
      "en": "Showcase the visual direction, layout and communication approach of this design concept.",
      "bn": "এই ডিজাইন কনসেপ্টের ভিজ্যুয়াল ডিরেকশন, লেআউট ও বার্তা উপস্থাপনের ধরন তুলে ধরা।"
    },
    "role": {
      "en": "Graphic design concept / portfolio practice piece.",
      "bn": "গ্রাফিক ডিজাইন কনসেপ্ট / পোর্টফোলিও অনুশীলনী কাজ।"
    }
  }
]

/* ------------------------------------------------------------------ */
/* 8. FAQ                                                              */
/* ------------------------------------------------------------------ */
export const faqs = [
  {
    id: 'services',
    q: { en: 'What services do you offer?', bn: 'আপনি কী কী সেবা দেন?' },
    a: {
      en: 'I work in two areas. In graphic design: logo and brand identity, social media design, and business card and banner design. In digital marketing: Meta Ads, Google Ads, SEO, social media management and lead generation.',
      bn: 'আমি দুটি ক্ষেত্রে কাজ করি। গ্রাফিক ডিজাইনে: লোগো ও ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ডিজাইন এবং বিজনেস কার্ড ও ব্যানার ডিজাইন। ডিজিটাল মার্কেটিংয়ে: মেটা অ্যাডস, গুগল অ্যাডস, এসইও, সোশ্যাল মিডিয়া ম্যানেজমেন্ট ও লিড জেনারেশন।',
    },
  },
  {
    id: 'hire',
    q: { en: 'How can I hire you?', bn: 'আপনাকে কীভাবে নিয়োগ দিতে পারি?' },
    a: {
      en: 'Send me a short description of what you need through the contact form, email or WhatsApp. We can then talk through the scope and agree on how to work together.',
      bn: 'যোগাযোগ ফর্ম, ইমেইল বা হোয়াটসঅ্যাপে আপনার প্রয়োজনের একটি সংক্ষিপ্ত বিবরণ পাঠান। এরপর আমরা কাজের পরিধি নিয়ে কথা বলে একসঙ্গে কীভাবে কাজ করব তা ঠিক করে নেব।',
    },
  },
  {
    id: 'timeline',
    q: { en: 'How long does a project take?', bn: 'একটি প্রজেক্টে কত সময় লাগে?' },
    a: {
      en: 'It depends on what the project involves. Once I understand your requirements, we can agree on a realistic timeline together.',
      bn: 'প্রজেক্টে কী কী কাজ আছে তার ওপর সময় নির্ভর করে। আপনার চাহিদা বুঝে নেওয়ার পর আমরা একসঙ্গে একটি বাস্তবসম্মত সময়সীমা ঠিক করতে পারব।',
    },
  },
  {
    id: 'contact',
    q: { en: 'How can I contact you?', bn: 'আপনার সঙ্গে কীভাবে যোগাযোগ করব?' },
    a: {
      en: 'Use the form on the Social Accounts page, email me at azimakhond@gmail.com, or message me on WhatsApp at +880 1309-897922. You can also find me on Facebook and LinkedIn.',
      bn: 'সোশ্যাল অ্যাকাউন্টস পেজের ফর্ম ব্যবহার করুন, azimakhond@gmail.com ঠিকানায় ইমেইল করুন, অথবা হোয়াটসঅ্যাপে +880 1309-897922 নম্বরে মেসেজ দিন। ফেসবুক ও লিংকডইনেও আমাকে পাবেন।',
    },
  },
]

/* ------------------------------------------------------------------ */
/* 9. INTERFACE TEXT (navigation, buttons, headings, form messages)    */
/* ------------------------------------------------------------------ */
export const ui = {
  en: {
    brandAria: 'Muntasir Azim, go to home page',
    skip: 'Skip to content',
    nav: {
      home: 'Home',
      about: 'About Me',
      services: 'Services',
      projects: 'My Projects',
      social: 'Social Accounts',
      faq: 'FAQ',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      main: 'Main navigation',
    },
    theme: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    lang: { label: 'Language', en: 'English', bn: 'বাংলা', switchTo: 'Switch language' },
    common: {
      hireMe: 'Hire Me',
      contactMe: 'Contact Me',
      viewAllProjects: 'View all projects',
      viewAllServices: 'See all services',
      backToTop: 'Back to top',
      whatsappFloat: 'Chat on WhatsApp',
      downloadCv: 'Download CV',
      loading: 'Loading',
      opensNewTab: '(opens in a new tab)',
    },
    home: {
      greeting: 'Hello, I am',
      heroLead: 'I design brands and run digital marketing so your business is seen and remembered.',
      introTitle: 'Design that works with your marketing',
      introText:
        'Good design gets attention, and good marketing sends it to the right people. I work on both, so your logo, your social posts and your ads feel like one brand.',
      learnMore: 'More about me',
      whyTitle: 'Why work with me',
      whyText: 'How I approach every project.',
      servicesTitle: 'What I can do for you',
      servicesText: 'Two connected areas of work, from visual identity to getting found online.',
      featuredTitle: 'Featured projects',
      featuredText: 'A selection of my work across design and marketing.',
      toolsTitle: 'Skills and tools',
      toolsText: 'The software and platforms I work with.',
      faqTitle: 'Common questions',
      faqText: 'Quick answers before you get in touch.',
      allFaq: 'Read all questions',
      ctaTitle: 'Have a project in mind?',
      ctaText: 'Tell me what you need and we can work out the next step together.',
    },
    about: {
      title: 'About me',
      lead: 'Designer, marketer and student from Lakshmipur.',
      factsTitle: 'At a glance',
      name: 'Name',
      role: 'Title',
      location: 'Location',
      educationTitle: 'Education',
      journeyTitle: 'Learning journey',
      journeyText:
        'Alongside my university studies in Sociology, I am building my skills in graphic design and digital marketing through practice, learning and creative projects. Studying people and society also shapes how I think about audiences and messages.',
      interestsTitle: 'Professional interests',
      ctaText: 'Want to work together?',
    },
    services: {
      title: 'Services',
      lead: 'Graphic design and digital marketing, offered together or separately.',
      ctaTitle: 'Not sure which service you need?',
      ctaText: 'Describe your goal and I will suggest where to start.',
    },
    projects: {
      title: 'My Projects',
      lead: 'Selected work in graphic design and digital marketing.',
      filterCategory: 'Filter by category',
      filterSub: 'Filter by type',
      all: 'All Projects',
      allSub: 'All types',
      count: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
      noMatchTitle: 'No projects in this filter yet',
      noMatchText: 'Try another category or view all projects.',
      showAll: 'Show all projects',
      emptyTitle: 'Projects are being added',
      emptyText:
        'This gallery will show my graphic design and digital marketing work. In the meantime, you can browse my original files in Google Drive.',
      openDrive: 'Open Google Drive folder',
      featured: 'Featured',
      view: 'View details',
    },
    modal: {
      close: 'Close',
      objective: 'Objective',
      role: 'My role',
      results: 'Results',
      tools: 'Tools used',
      category: 'Category',
      viewFull: 'View Full Project',
    },
    social: {
      title: 'Social Accounts & Contact',
      lead: 'Reach me on the platform you prefer, or send a message using the form.',
      connectTitle: 'Find me online',
      formTitle: 'Send a message',
      formText: 'Fill in the form and your message will come straight to my inbox.',
    },
    form: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      namePh: 'Your full name',
      emailPh: 'you@example.com',
      subjectPh: 'What is this about?',
      messagePh: 'Tell me about your project or question',
      send: 'Send message',
      sending: 'Sending...',
      errRequired: 'This field is required.',
      errEmail: 'Enter a valid email address, like name@example.com.',
      errShort: 'Please write at least 10 characters.',
      successTitle: 'Message sent',
      successText: 'Thank you for reaching out. I will reply to your email as soon as I can.',
      sendAnother: 'Send another message',
      errorTitle: 'Message not sent',
      errorText: 'Something went wrong while sending. Please try again, or contact me by email or WhatsApp.',
      notConfigured:
        'The contact form is not connected yet. Please contact me by email or WhatsApp instead.',
    },
    faq: {
      title: 'Frequently asked questions',
      lead: 'Short answers to the most common questions.',
      stillTitle: 'Still have a question?',
      stillText: 'Send me a message and I will get back to you.',
    },
    notFound: {
      title: 'Page not found',
      text: 'The page you are looking for does not exist or has moved.',
      back: 'Back to home',
    },
    footer: {
      rights: 'All rights reserved.',
      follow: 'Social links',
    },
    seo: {
      home: {
        title: 'Muntasir Azim | Creative Designer & Digital Marketing Specialist',
        description:
          'Portfolio of Muntasir Azim, a creative designer and digital marketing specialist from Lakshmipur, Bangladesh. Logo and brand identity, social media design, Meta Ads, Google Ads and SEO.',
      },
      about: {
        title: 'About Me | Muntasir Azim',
        description:
          'Learn about Muntasir Azim, a creative designer and aspiring digital marketing professional studying Sociology at Lakshmipur Government College.',
      },
      services: {
        title: 'Services | Muntasir Azim',
        description:
          'Graphic design and digital marketing services: logo and brand identity, social media design, Meta Ads, Google Ads, SEO, social media management and lead generation.',
      },
      projects: {
        title: 'My Projects | Muntasir Azim',
        description:
          'Browse graphic design and digital marketing projects by Muntasir Azim, filtered by category.',
      },
      social: {
        title: 'Social Accounts & Contact | Muntasir Azim',
        description:
          'Contact Muntasir Azim by email, WhatsApp, Facebook or LinkedIn, or send a message with the contact form.',
      },
      faq: {
        title: 'FAQ | Muntasir Azim',
        description:
          'Answers to common questions about the services, hiring process, project timing and contact options of Muntasir Azim.',
      },
      notFound: { title: 'Page not found | Muntasir Azim', description: 'This page could not be found.' },
    },
  },

  bn: {
    brandAria: 'মুনতাসির আজিম, হোম পেজে যান',
    skip: 'মূল কনটেন্টে যান',
    nav: {
      home: 'হোম',
      about: 'আমার সম্পর্কে',
      services: 'সেবাসমূহ',
      projects: 'আমার প্রজেক্ট',
      social: 'সোশ্যাল অ্যাকাউন্টস',
      faq: 'প্রশ্নোত্তর',
      menu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      main: 'প্রধান নেভিগেশন',
    },
    theme: { toLight: 'লাইট মোডে যান', toDark: 'ডার্ক মোডে যান' },
    lang: { label: 'ভাষা', en: 'English', bn: 'বাংলা', switchTo: 'ভাষা পরিবর্তন করুন' },
    common: {
      hireMe: 'আমাকে নিয়োগ দিন',
      contactMe: 'যোগাযোগ করুন',
      viewAllProjects: 'সব প্রজেক্ট দেখুন',
      viewAllServices: 'সব সেবা দেখুন',
      backToTop: 'উপরে যান',
      whatsappFloat: 'হোয়াটসঅ্যাপে মেসেজ করুন',
      downloadCv: 'সিভি ডাউনলোড',
      loading: 'লোড হচ্ছে',
      opensNewTab: '(নতুন ট্যাবে খুলবে)',
    },
    home: {
      greeting: 'আমি',
      heroLead: 'আমি ব্র্যান্ড ডিজাইন ও ডিজিটাল মার্কেটিংয়ের কাজ করি, যাতে আপনার ব্যবসা মানুষের চোখে পড়ে এবং মনে থাকে।',
      introTitle: 'মার্কেটিংয়ের সঙ্গে মানানসই ডিজাইন',
      introText:
        'ভালো ডিজাইন মনোযোগ টানে, আর ভালো মার্কেটিং সেই মনোযোগ সঠিক মানুষের কাছে পৌঁছে দেয়। আমি দুটোই করি, তাই আপনার লোগো, সোশ্যাল পোস্ট ও বিজ্ঞাপন একটি ব্র্যান্ডের অংশ বলেই মনে হয়।',
      learnMore: 'আমার সম্পর্কে আরও',
      whyTitle: 'কেন আমার সঙ্গে কাজ করবেন',
      whyText: 'প্রতিটি প্রজেক্টে আমি যেভাবে কাজ করি।',
      servicesTitle: 'আপনার জন্য যা করতে পারি',
      servicesText: 'দুটি সম্পর্কিত কাজের ক্ষেত্র, ভিজুয়াল আইডেন্টিটি থেকে অনলাইনে খুঁজে পাওয়া পর্যন্ত।',
      featuredTitle: 'নির্বাচিত প্রজেক্ট',
      featuredText: 'ডিজাইন ও মার্কেটিং জুড়ে আমার কাজের একটি বাছাই করা অংশ।',
      toolsTitle: 'দক্ষতা ও টুলস',
      toolsText: 'যেসব সফটওয়্যার ও প্ল্যাটফর্মে আমি কাজ করি।',
      faqTitle: 'সাধারণ প্রশ্ন',
      faqText: 'যোগাযোগের আগে দ্রুত কিছু উত্তর।',
      allFaq: 'সব প্রশ্ন পড়ুন',
      ctaTitle: 'মাথায় কোনো প্রজেক্ট আছে?',
      ctaText: 'আপনার প্রয়োজনের কথা জানান, তারপর একসঙ্গে পরের ধাপ ঠিক করব।',
    },
    about: {
      title: 'আমার সম্পর্কে',
      lead: 'লক্ষ্মীপুরের একজন ডিজাইনার, মার্কেটার ও শিক্ষার্থী।',
      factsTitle: 'এক নজরে',
      name: 'নাম',
      role: 'পরিচয়',
      location: 'অবস্থান',
      educationTitle: 'শিক্ষা',
      journeyTitle: 'শেখার যাত্রা',
      journeyText:
        'বিশ্ববিদ্যালয়ে সমাজবিজ্ঞান পড়ার পাশাপাশি আমি অনুশীলন, শেখা ও সৃজনশীল প্রজেক্টের মাধ্যমে গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিংয়ে দক্ষতা গড়ে তুলছি। মানুষ ও সমাজ নিয়ে পড়াশোনা আমার অডিয়েন্স ও বার্তা নিয়ে ভাবার ধরনকেও প্রভাবিত করে।',
      interestsTitle: 'পেশাগত আগ্রহ',
      ctaText: 'একসঙ্গে কাজ করতে চান?',
    },
    services: {
      title: 'সেবাসমূহ',
      lead: 'গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিং, একসঙ্গে অথবা আলাদাভাবে।',
      ctaTitle: 'কোন সেবা দরকার বুঝতে পারছেন না?',
      ctaText: 'আপনার লক্ষ্য জানান, কোথা থেকে শুরু করা ভালো আমি পরামর্শ দেব।',
    },
    projects: {
      title: 'আমার প্রজেক্ট',
      lead: 'গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিংয়ে নির্বাচিত কাজ।',
      filterCategory: 'ক্যাটাগরি অনুযায়ী ফিল্টার',
      filterSub: 'ধরন অনুযায়ী ফিল্টার',
      all: 'সব প্রজেক্ট',
      allSub: 'সব ধরন',
      count: (n) => `${toBn(n)}টি প্রজেক্ট`,
      noMatchTitle: 'এই ফিল্টারে এখনো কোনো প্রজেক্ট নেই',
      noMatchText: 'অন্য ক্যাটাগরি বেছে নিন অথবা সব প্রজেক্ট দেখুন।',
      showAll: 'সব প্রজেক্ট দেখান',
      emptyTitle: 'প্রজেক্ট যোগ করা হচ্ছে',
      emptyText:
        'এই গ্যালারিতে আমার গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিংয়ের কাজ দেখানো হবে। ততক্ষণ গুগল ড্রাইভে আমার মূল ফাইলগুলো দেখতে পারেন।',
      openDrive: 'গুগল ড্রাইভ ফোল্ডার খুলুন',
      featured: 'বিশেষ',
      view: 'বিস্তারিত দেখুন',
    },
    modal: {
      close: 'বন্ধ করুন',
      objective: 'উদ্দেশ্য',
      role: 'আমার ভূমিকা',
      results: 'ফলাফল',
      tools: 'ব্যবহৃত টুলস',
      category: 'ক্যাটাগরি',
      viewFull: 'পূর্ণ প্রজেক্ট দেখুন',
    },
    social: {
      title: 'সোশ্যাল অ্যাকাউন্টস ও যোগাযোগ',
      lead: 'আপনার পছন্দের প্ল্যাটফর্মে আমার সঙ্গে যোগাযোগ করুন, অথবা ফর্মের মাধ্যমে মেসেজ পাঠান।',
      connectTitle: 'অনলাইনে আমাকে খুঁজুন',
      formTitle: 'মেসেজ পাঠান',
      formText: 'ফর্মটি পূরণ করুন, আপনার মেসেজ সরাসরি আমার ইনবক্সে আসবে।',
    },
    form: {
      name: 'নাম',
      email: 'ইমেইল',
      subject: 'বিষয়',
      message: 'বার্তা',
      namePh: 'আপনার পুরো নাম',
      emailPh: 'you@example.com',
      subjectPh: 'কী বিষয়ে লিখছেন?',
      messagePh: 'আপনার প্রজেক্ট বা প্রশ্ন সম্পর্কে লিখুন',
      send: 'মেসেজ পাঠান',
      sending: 'পাঠানো হচ্ছে...',
      errRequired: 'এই ঘরটি পূরণ করা আবশ্যক।',
      errEmail: 'সঠিক ইমেইল ঠিকানা লিখুন, যেমন name@example.com।',
      errShort: 'অন্তত ১০টি অক্ষর লিখুন।',
      successTitle: 'মেসেজ পাঠানো হয়েছে',
      successText: 'যোগাযোগ করার জন্য ধন্যবাদ। যত দ্রুত সম্ভব আপনার ইমেইলে উত্তর দেব।',
      sendAnother: 'আরেকটি মেসেজ পাঠান',
      errorTitle: 'মেসেজ পাঠানো যায়নি',
      errorText: 'পাঠানোর সময় কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন, অথবা ইমেইল বা হোয়াটসঅ্যাপে যোগাযোগ করুন।',
      notConfigured:
        'যোগাযোগ ফর্ম এখনো সংযুক্ত করা হয়নি। অনুগ্রহ করে ইমেইল বা হোয়াটসঅ্যাপে যোগাযোগ করুন।',
    },
    faq: {
      title: 'সাধারণ জিজ্ঞাসা',
      lead: 'সবচেয়ে প্রচলিত প্রশ্নগুলোর সংক্ষিপ্ত উত্তর।',
      stillTitle: 'আরও কোনো প্রশ্ন আছে?',
      stillText: 'আমাকে একটি মেসেজ পাঠান, আমি উত্তর দেব।',
    },
    notFound: {
      title: 'পেজটি পাওয়া যায়নি',
      text: 'আপনি যে পেজটি খুঁজছেন সেটি নেই অথবা সরানো হয়েছে।',
      back: 'হোমে ফিরে যান',
    },
    footer: {
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      follow: 'সোশ্যাল লিংক',
    },
    seo: {
      home: {
        title: 'মুনতাসির আজিম | ক্রিয়েটিভ ডিজাইনার ও ডিজিটাল মার্কেটিং স্পেশালিস্ট',
        description:
          'লক্ষ্মীপুর, বাংলাদেশের ক্রিয়েটিভ ডিজাইনার ও ডিজিটাল মার্কেটিং স্পেশালিস্ট মুনতাসির আজিমের পোর্টফোলিও। লোগো ও ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ডিজাইন, মেটা অ্যাডস, গুগল অ্যাডস ও এসইও।',
      },
      about: {
        title: 'আমার সম্পর্কে | মুনতাসির আজিম',
        description:
          'লক্ষ্মীপুর সরকারি কলেজে সমাজবিজ্ঞানে পড়ছেন এমন ক্রিয়েটিভ ডিজাইনার ও ডিজিটাল মার্কেটিংয়ে আগ্রহী মুনতাসির আজিম সম্পর্কে জানুন।',
      },
      services: {
        title: 'সেবাসমূহ | মুনতাসির আজিম',
        description:
          'গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিং সেবা: লোগো ও ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ডিজাইন, মেটা অ্যাডস, গুগল অ্যাডস, এসইও, সোশ্যাল মিডিয়া ম্যানেজমেন্ট ও লিড জেনারেশন।',
      },
      projects: {
        title: 'আমার প্রজেক্ট | মুনতাসির আজিম',
        description: 'মুনতাসির আজিমের গ্রাফিক ডিজাইন ও ডিজিটাল মার্কেটিং প্রজেক্ট ক্যাটাগরি অনুযায়ী দেখুন।',
      },
      social: {
        title: 'সোশ্যাল অ্যাকাউন্টস ও যোগাযোগ | মুনতাসির আজিম',
        description:
          'ইমেইল, হোয়াটসঅ্যাপ, ফেসবুক বা লিংকডইনে মুনতাসির আজিমের সঙ্গে যোগাযোগ করুন, অথবা যোগাযোগ ফর্ম ব্যবহার করুন।',
      },
      faq: {
        title: 'প্রশ্নোত্তর | মুনতাসির আজিম',
        description:
          'মুনতাসির আজিমের সেবা, নিয়োগের পদ্ধতি, প্রজেক্টের সময় ও যোগাযোগের মাধ্যম নিয়ে সাধারণ প্রশ্নের উত্তর।',
      },
      notFound: { title: 'পেজটি পাওয়া যায়নি | মুনতাসির আজিম', description: 'এই পেজটি পাওয়া যায়নি।' },
    },
  },
}

/* Convert digits to Bangla digits (used for counts) */
function toBn(n) {
  return String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])
}

/* ------------------------------------------------------------------ */
/* 10. SITE SETTINGS                                                   */
/* ------------------------------------------------------------------ */
export const site = {
  // Set VITE_SITE_URL in .env / Netlify to your live address (no trailing slash).
  url: (import.meta.env?.VITE_SITE_URL || '').replace(/\/$/, ''),
  ogImage: '/images/og-image.jpg',
  routes: [
    { key: 'home', path: '/' },
    { key: 'about', path: '/about' },
    { key: 'services', path: '/services' },
    { key: 'projects', path: '/projects' },
    { key: 'social', path: '/social-accounts' },
    { key: 'faq', path: '/faq' },
  ],
}
