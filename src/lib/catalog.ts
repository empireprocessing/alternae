export type CategoryId = string
export interface Category { id: CategoryId; name: string; tagline: string; blurb: string; image: string }
export interface Variant { id: string; name: string; swatch: string }
export interface Review { author: string; location: string; rating: number; date: string; title: string; body: string }
export interface Product {
  id: string; slug: string; name: string; line: string; category: CategoryId
  price: number; compareAt?: number; rating: number; reviewCount: number
  badges?: string[]; tagline: string; summary: string
  description: string[]; highlights: string[]
  specs: { label: string; value: string }[]
  inTheBox: string[]; variants: Variant[]; images: string[]
  related: string[]; reviews: Review[]
}

// License / format chips (same price — license flavor, not an upsell)
const INK = "oklch(0.30 0.012 255)"
const SIGNAL = "oklch(0.66 0.2 40)"

export const categories: Category[] = [
  {
    id: "templates",
    name: "Templates",
    tagline: "Skip the blank page.",
    blurb: "Notion systems, digital planners, and document templates you can duplicate and use in minutes.",
    image: "/images/categories/templates.png",
  },
  {
    id: "design",
    name: "Design Assets",
    tagline: "Make everything look better.",
    blurb: "Icon packs, wallpapers, UI kits, and mockups to drop straight into your projects and devices.",
    image: "/images/categories/design.png",
  },
  {
    id: "ai",
    name: "AI & Prompts",
    tagline: "Get more out of AI.",
    blurb: "Prompt packs and AI starter kits that turn any chatbot into a faster, sharper assistant.",
    image: "/images/categories/ai.png",
  },
  {
    id: "guides",
    name: "Guides & Courses",
    tagline: "Learn it properly.",
    blurb: "Practical ebooks, guides, and courses to help you get more done with modern tools.",
    image: "/images/categories/guides.png",
  },
]

export const products: Product[] = [
  // ─────────────────────── Templates ───────────────────────
  {
    id: "notion-life-os",
    slug: "notion-life-os",
    name: "Notion Life OS",
    line: "Notion template · instant download",
    category: "templates",
    price: 29,
    compareAt: 49,
    rating: 4.9,
    reviewCount: 2100,
    badges: ["Best seller"],
    tagline: "Run your whole life in one place.",
    summary: "An all-in-one Notion template for tasks, projects, goals, notes, and habits — set up in one click.",
    description: [
      "A complete, connected Notion workspace that replaces a dozen scattered apps. Projects roll up into goals, tasks flow into a daily dashboard, and your notes and resources stay one search away.",
      "Duplicate it in one click and start today — no setup required. Includes a walkthrough video and free lifetime updates as the system evolves.",
    ],
    highlights: [
      "Tasks, projects, goals, notes, and habits connected",
      "One-click duplicate, zero setup",
      "Daily dashboard that ties it all together",
      "Walkthrough video + free updates",
    ],
    specs: [
      { label: "Format", value: "Notion template" },
      { label: "Sections", value: "8 linked databases" },
      { label: "Setup", value: "One-click duplicate" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["Notion OS template", "Walkthrough video", "Quick-start guide"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/notion-life-os/01.png", "/images/products/notion-life-os/02.png", "/images/products/notion-life-os/03.png"],
    related: ["digital-planner-2026", "resume-template-kit", "notion-mastery-guide"],
    reviews: [
      { author: "Bianca R.", location: "Miami, FL", rating: 5, date: "2026-05-22", title: "Replaced four apps", body: "Cancelled three subscriptions after setting this up. The daily dashboard is the part I didn't know I needed." },
      { author: "Felix W.", location: "Vienna, AT", rating: 5, date: "2026-04-19", title: "Best template I've bought", body: "And I've bought a lot. Everything is linked properly — it just works." },
      { author: "Aiko T.", location: "Vancouver, CA", rating: 4, date: "2026-06-07", title: "Clean and powerful", body: "Took a day to make it mine, but now I run everything from it." },
    ],
  },
  {
    id: "digital-planner-2026",
    slug: "digital-planner-2026",
    name: "2026 Digital Planner",
    line: "PDF & GoodNotes · instant download",
    category: "templates",
    price: 19,
    rating: 4.8,
    reviewCount: 940,
    badges: ["New"],
    tagline: "A planner that actually keeps you on track.",
    summary: "A hyperlinked digital planner for iPad and tablets — daily, weekly, and monthly, beautifully simple.",
    description: [
      "Plan your year on any tablet. This hyperlinked planner jumps between daily, weekly, and monthly views with a tap, and includes habit trackers, goal pages, and note sections.",
      "Works with GoodNotes, Notability, and any PDF annotation app. Download once and reuse it every year — undated pages included.",
    ],
    highlights: [
      "Hyperlinked daily / weekly / monthly views",
      "Habit trackers and goal pages built in",
      "Works in GoodNotes, Notability, and PDF apps",
      "Dated + undated versions included",
    ],
    specs: [
      { label: "Format", value: "PDF (hyperlinked)" },
      { label: "Pages", value: "380+ pages" },
      { label: "Works with", value: "GoodNotes, Notability" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["Dated 2026 planner", "Undated planner", "Sticker pack"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/digital-planner-2026/01.png", "/images/products/digital-planner-2026/02.png", "/images/products/digital-planner-2026/03.png"],
    related: ["notion-life-os", "resume-template-kit", "minimal-icon-pack"],
    reviews: [
      { author: "Hannah L.", location: "Leeds, UK", rating: 5, date: "2026-05-30", title: "Love it on my iPad", body: "The hyperlinks make it so fast to use. Replaced my paper planner completely." },
      { author: "Sofia M.", location: "Madrid, ES", rating: 4, date: "2026-06-08", title: "Beautiful and simple", body: "Clean design, not overwhelming. The sticker pack is a nice bonus." },
    ],
  },
  {
    id: "resume-template-kit",
    slug: "resume-template-kit",
    name: "Resume & Cover Letter Kit",
    line: "Word, Pages & Docs · instant download",
    category: "templates",
    price: 15,
    rating: 4.7,
    reviewCount: 1280,
    tagline: "Land the interview, look the part.",
    summary: "A set of clean, recruiter-friendly resume and cover letter templates you can edit in minutes.",
    description: [
      "Six professionally designed, ATS-friendly resume templates with matching cover letters. Editable in Word, Pages, and Google Docs — no design skills needed.",
      "Includes a writing guide with proven bullet-point formulas and example phrasing, so the words land as well as the layout.",
    ],
    highlights: [
      "6 ATS-friendly resume designs",
      "Matching cover letter templates",
      "Editable in Word, Pages, and Google Docs",
      "Writing guide with bullet-point formulas",
    ],
    specs: [
      { label: "Format", value: "DOCX, Pages, Docs" },
      { label: "Designs", value: "6 templates" },
      { label: "Includes", value: "Cover letters + guide" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["6 resume templates", "6 cover letter templates", "Writing guide (PDF)"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/resume-template-kit/01.png", "/images/products/resume-template-kit/02.png", "/images/products/resume-template-kit/03.png"],
    related: ["notion-life-os", "digital-planner-2026", "ui-kit-pro"],
    reviews: [
      { author: "Marcus D.", location: "Austin, TX", rating: 5, date: "2026-05-12", title: "Got me three callbacks", body: "Swapped my old resume for one of these and the responses doubled. The guide is genuinely useful." },
      { author: "Priya S.", location: "Toronto, CA", rating: 4, date: "2026-06-02", title: "Clean and easy", body: "Edited mine in 20 minutes in Google Docs. Looks far more professional than what I had." },
    ],
  },
  // ───────────────────── Design Assets ─────────────────────
  {
    id: "minimal-icon-pack",
    slug: "minimal-icon-pack",
    name: "Minimal Icon Pack",
    line: "SVG & PNG · instant download",
    category: "design",
    price: 24,
    rating: 4.8,
    reviewCount: 760,
    badges: ["Best seller"],
    tagline: "600 icons, one consistent style.",
    summary: "A pixel-perfect set of 600 minimal line icons in SVG and PNG for apps, decks, and websites.",
    description: [
      "Six hundred crisp, consistent line icons covering interface, commerce, media, and more. Designed on a clean grid so everything lines up, whatever you build.",
      "Delivered as editable SVGs plus ready-to-use PNGs at multiple sizes. Recolor and resize freely — they stay sharp at any scale.",
    ],
    highlights: [
      "600 icons in one consistent style",
      "Editable SVG + ready PNGs",
      "Recolor and resize without quality loss",
      "Organized and searchable by category",
    ],
    specs: [
      { label: "Format", value: "SVG + PNG" },
      { label: "Icons", value: "600" },
      { label: "Grid", value: "24px, pixel-perfect" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Unlimited projects" },
    ],
    inTheBox: ["600 SVG icons", "PNG exports (multiple sizes)", "Figma library file"],
    variants: [{ id: "standard", name: "Commercial license", swatch: INK }],
    images: ["/images/products/minimal-icon-pack/01.png", "/images/products/minimal-icon-pack/02.png", "/images/products/minimal-icon-pack/03.png"],
    related: ["ui-kit-pro", "wallpaper-vault", "notion-life-os"],
    reviews: [
      { author: "Diego M.", location: "Barcelona, ES", rating: 5, date: "2026-06-09", title: "My new default icon set", body: "Consistent, clean, and the Figma file saves so much time. Use them on every project now." },
      { author: "Grace P.", location: "Boston, MA", rating: 4, date: "2026-06-14", title: "Great value", body: "600 icons for this price is a steal. Wish there were a few more brand logos, but updates keep coming." },
    ],
  },
  {
    id: "wallpaper-vault",
    slug: "wallpaper-vault",
    name: "4K Wallpaper Vault",
    line: "4K & mobile · instant download",
    category: "design",
    price: 12,
    rating: 4.7,
    reviewCount: 1540,
    tagline: "Refresh every screen you own.",
    summary: "150 original 4K wallpapers in matching sets for desktop, tablet, and phone.",
    description: [
      "A curated vault of 150 original wallpapers — abstract, gradient, minimal, and dark — each delivered in desktop, tablet, and phone resolutions so your devices match.",
      "All 4K and above, crafted to stay crisp on modern displays. New themed packs are added regularly and yours to keep.",
    ],
    highlights: [
      "150 original wallpapers in 30 themed sets",
      "Desktop, tablet, and phone sizes for each",
      "4K and above, crisp on modern screens",
      "New packs added — free for owners",
    ],
    specs: [
      { label: "Format", value: "PNG / JPG (4K+)" },
      { label: "Wallpapers", value: "150" },
      { label: "Devices", value: "Desktop, tablet, phone" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["150 wallpapers", "Desktop / tablet / phone sets", "Bonus dark-mode pack"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/wallpaper-vault/01.png", "/images/products/wallpaper-vault/02.png", "/images/products/wallpaper-vault/03.png"],
    related: ["minimal-icon-pack", "ui-kit-pro", "digital-planner-2026"],
    reviews: [
      { author: "Kevin O.", location: "Dublin, IE", rating: 5, date: "2026-05-14", title: "All my devices match now", body: "Love that each wallpaper comes in every size. Looks great on my desktop and phone together." },
      { author: "Yuki N.", location: "Osaka, JP", rating: 4, date: "2026-06-03", title: "Beautiful set", body: "The dark pack is my favorite. Great value for the number of wallpapers." },
    ],
  },
  {
    id: "ui-kit-pro",
    slug: "ui-kit-pro",
    name: "UI Kit Pro",
    line: "Figma file · instant download",
    category: "design",
    price: 49,
    compareAt: 79,
    rating: 4.8,
    reviewCount: 520,
    tagline: "Design faster with a real system.",
    summary: "A complete Figma UI kit — components, styles, and screens — to design polished products in record time.",
    description: [
      "A professionally built Figma design system with hundreds of components, full color and text styles, and ready-made screens for web and mobile.",
      "Everything is auto-layout, variant-driven, and themeable, so you can go from idea to high-fidelity mockup in an afternoon. Includes a light and dark theme.",
    ],
    highlights: [
      "300+ components with variants",
      "Full color, text, and effect styles",
      "Ready-made web and mobile screens",
      "Light and dark themes included",
    ],
    specs: [
      { label: "Format", value: "Figma file" },
      { label: "Components", value: "300+" },
      { label: "Screens", value: "40 prebuilt" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Unlimited projects" },
    ],
    inTheBox: ["Figma UI kit file", "Light + dark themes", "Component documentation"],
    variants: [{ id: "standard", name: "Commercial license", swatch: INK }],
    images: ["/images/products/ui-kit-pro/01.png", "/images/products/ui-kit-pro/02.png", "/images/products/ui-kit-pro/03.png"],
    related: ["minimal-icon-pack", "wallpaper-vault", "creators-toolkit-bundle"],
    reviews: [
      { author: "Tom R.", location: "Manchester, UK", rating: 5, date: "2026-05-20", title: "Massive time-saver", body: "Designed a full app mockup in a day. The auto-layout components are top quality." },
      { author: "Nadia H.", location: "Amsterdam, NL", rating: 4, date: "2026-06-15", title: "Polished and complete", body: "Genuinely production-grade. The dark theme is a nice touch." },
    ],
  },
  // ───────────────────── AI & Prompts ──────────────────────
  {
    id: "prompt-vault",
    slug: "prompt-vault",
    name: "The Prompt Vault",
    line: "Notion & PDF · instant download",
    category: "ai",
    price: 39,
    rating: 4.8,
    reviewCount: 1320,
    badges: ["Best seller"],
    tagline: "600+ prompts, organized and ready.",
    summary: "A categorized library of 600+ battle-tested prompts for writing, work, study, and creativity.",
    description: [
      "A living library of 600+ prompts, sorted by what you want to get done and tested across the major AI chatbots. Each entry includes the prompt, when to use it, and the bits to swap in.",
      "Delivered as both a Notion workspace and a clean PDF, so you can search, duplicate, and adapt instantly. Free updates land whenever the library grows.",
    ],
    highlights: [
      "600+ prompts across 18 everyday categories",
      "Notion workspace + searchable PDF",
      "Each prompt annotated with usage notes",
      "Free lifetime updates",
    ],
    specs: [
      { label: "Format", value: "Notion + PDF" },
      { label: "Prompts", value: "600+" },
      { label: "Categories", value: "18" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["Notion prompt workspace", "Searchable PDF library", "Quick-start guide"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/prompt-vault/01.png", "/images/products/prompt-vault/02.png", "/images/products/prompt-vault/03.png"],
    related: ["ai-starter-kit", "chatgpt-productivity-pack", "prompt-engineering-masterclass"],
    reviews: [
      { author: "Daniel K.", location: "Chicago, IL", rating: 5, date: "2026-05-30", title: "My most-used bookmark", body: "I open the Notion vault every single day. The annotations make it way more useful than a plain list." },
      { author: "Amélie R.", location: "Lyon, FR", rating: 4, date: "2026-06-08", title: "Huge time-saver", body: "Stopped rewriting the same prompts. Updates keep adding more." },
    ],
  },
  {
    id: "ai-starter-kit",
    slug: "ai-starter-kit",
    name: "AI Starter Kit",
    line: "Templates + guide · instant download",
    category: "ai",
    price: 29,
    rating: 4.7,
    reviewCount: 610,
    badges: ["New"],
    tagline: "Go from curious to capable with AI.",
    summary: "Everything a beginner needs to start using AI well — custom GPT setups, prompts, and a clear guide.",
    description: [
      "A friendly starter kit for anyone new to AI. It walks you through setting up the tools, then hands you ready-made assistants and prompt templates for everyday tasks.",
      "No jargon, no overwhelm — just a clear path from your first prompt to genuinely useful results, with templates you keep forever.",
    ],
    highlights: [
      "Beginner-friendly, zero jargon",
      "Ready-made custom assistant setups",
      "Prompt templates for everyday tasks",
      "Clear step-by-step starter guide",
    ],
    specs: [
      { label: "Format", value: "PDF + templates" },
      { label: "Includes", value: "Assistant setups" },
      { label: "Level", value: "Beginner" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["Starter guide (PDF)", "Custom assistant setups", "Prompt template pack"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/ai-starter-kit/01.png", "/images/products/ai-starter-kit/02.png", "/images/products/ai-starter-kit/03.png"],
    related: ["prompt-vault", "chatgpt-productivity-pack", "prompt-engineering-masterclass"],
    reviews: [
      { author: "Chris W.", location: "Seattle, WA", rating: 5, date: "2026-06-10", title: "Finally 'get' AI", body: "I was intimidated by all of it. This made it click in an afternoon. The assistant setups are great." },
      { author: "Marta K.", location: "Kraków, PL", rating: 4, date: "2026-06-15", title: "Perfect for beginners", body: "Gave it to my dad and he's using AI daily now. Clear and friendly." },
    ],
  },
  {
    id: "chatgpt-productivity-pack",
    slug: "chatgpt-productivity-pack",
    name: "ChatGPT Productivity Pack",
    line: "Prompt pack · instant download",
    category: "ai",
    price: 19,
    rating: 4.7,
    reviewCount: 880,
    tagline: "Get hours back, every week.",
    summary: "200 plug-and-play prompts that turn AI into your personal assistant for work and life admin.",
    description: [
      "Two hundred ready-to-paste prompts for the things that eat your time — email, planning, summaries, research, and admin. Pick one, fill the blanks, done.",
      "Organized by task and written to get a great first answer, not a vague one. A simple, focused pack you'll actually use.",
    ],
    highlights: [
      "200 plug-and-play productivity prompts",
      "Organized by task, fill-in-the-blank style",
      "Email, planning, research, and admin covered",
      "Tuned for a great first answer",
    ],
    specs: [
      { label: "Format", value: "Notion + PDF" },
      { label: "Prompts", value: "200" },
      { label: "Focus", value: "Work & life admin" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["200-prompt pack", "Notion + PDF versions", "How-to guide"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/chatgpt-productivity-pack/01.png", "/images/products/chatgpt-productivity-pack/02.png", "/images/products/chatgpt-productivity-pack/03.png"],
    related: ["prompt-vault", "ai-starter-kit", "notion-life-os"],
    reviews: [
      { author: "Olivia G.", location: "Dublin, IE", rating: 5, date: "2026-05-18", title: "Cut my email time in half", body: "The email prompts alone were worth it. So simple to use." },
      { author: "Sam V.", location: "Brussels, BE", rating: 4, date: "2026-06-05", title: "Practical and cheap", body: "No fluff, just useful prompts I reach for constantly." },
    ],
  },
  // ──────────────────── Guides & Courses ───────────────────
  {
    id: "prompt-engineering-masterclass",
    slug: "prompt-engineering-masterclass",
    name: "Prompt Engineering Masterclass",
    line: "Video course · instant access",
    category: "guides",
    price: 89,
    rating: 4.9,
    reviewCount: 1840,
    badges: ["Best seller"],
    tagline: "Stop guessing. Prompt with intent.",
    summary: "A complete, framework-driven course on getting reliable, high-quality output from any AI chatbot.",
    description: [
      "Most people treat prompting as trial and error. This course replaces the guesswork with repeatable frameworks — role priming, structured context, and evaluation loops — so you get the same quality result every time.",
      "You'll work through 40+ real prompts across writing, research, and analysis, then package them into reusable templates. Every lesson ends with a downloadable prompt you can use immediately.",
    ],
    highlights: [
      "Six prompting frameworks you can reuse anywhere",
      "40+ annotated, copy-paste prompts included",
      "Works with any modern AI chatbot",
      "Build your own reusable prompt library",
    ],
    specs: [
      { label: "Format", value: "On-demand video" },
      { label: "Lessons", value: "32 lessons" },
      { label: "Duration", value: "5h 30m" },
      { label: "Delivery", value: "Instant online access" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "Includes", value: "Prompt library (PDF + Notion)" },
    ],
    inTheBox: ["32 video lessons", "Reusable prompt library", "Framework cheat-sheets", "Community access"],
    variants: [{ id: "lifetime", name: "Lifetime access", swatch: INK }],
    images: ["/images/products/prompt-engineering-masterclass/01.png", "/images/products/prompt-engineering-masterclass/02.png", "/images/products/prompt-engineering-masterclass/03.png"],
    related: ["prompt-vault", "ai-starter-kit", "creators-toolkit-bundle"],
    reviews: [
      { author: "Lena F.", location: "Berlin, DE", rating: 5, date: "2026-04-28", title: "Worth it for the library alone", body: "The downloadable prompt library paid for the course in the first week. Tight lessons, zero fluff." },
      { author: "Jordan A.", location: "Portland, OR", rating: 5, date: "2026-05-25", title: "Finally a system", body: "First resource that gave me a framework I actually reuse every day." },
      { author: "Hannah L.", location: "Leeds, UK", rating: 4, date: "2026-06-12", title: "Great for teams", body: "Rolled the templates out to my team. Output quality jumped immediately." },
    ],
  },
  {
    id: "notion-mastery-guide",
    slug: "notion-mastery-guide",
    name: "Notion Mastery Guide",
    line: "Ebook · instant download",
    category: "guides",
    price: 19,
    compareAt: 29,
    rating: 4.6,
    reviewCount: 540,
    tagline: "Go from messy pages to a real system.",
    summary: "A practical ebook that teaches you to build connected Notion databases that actually scale.",
    description: [
      "Most Notion setups fall apart because the databases aren't connected. This guide teaches the relational thinking that makes Notion powerful, step by step, with worked examples.",
      "By the end you'll be able to design your own connected systems — not just copy someone else's. Includes example databases you can duplicate.",
    ],
    highlights: [
      "Learn relational databases the simple way",
      "Worked examples you can duplicate",
      "Build systems that scale, not break",
      "120-page, no-fluff guide",
    ],
    specs: [
      { label: "Format", value: "PDF ebook + Notion" },
      { label: "Length", value: "120 pages" },
      { label: "Includes", value: "Example databases" },
      { label: "Delivery", value: "Instant download link" },
      { label: "Access", value: "Yours forever" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["120-page ebook (PDF)", "Example Notion databases", "Cheat-sheet"],
    variants: [{ id: "personal", name: "Personal license", swatch: INK }],
    images: ["/images/products/notion-mastery-guide/01.png", "/images/products/notion-mastery-guide/02.png", "/images/products/notion-mastery-guide/03.png"],
    related: ["notion-life-os", "prompt-engineering-masterclass", "creators-toolkit-bundle"],
    reviews: [
      { author: "Owen B.", location: "Calgary, CA", rating: 5, date: "2026-06-04", title: "It finally clicked", body: "I'd watched hours of videos. This 120-page guide taught me more than all of them. The examples are gold." },
      { author: "Grace P.", location: "Boston, MA", rating: 4, date: "2026-06-11", title: "Clear and practical", body: "Straightforward and well-written. Builds real understanding, not copy-paste." },
    ],
  },
  {
    id: "creators-toolkit-bundle",
    slug: "creators-toolkit-bundle",
    name: "The Creator's Toolkit Bundle",
    line: "Bundle · 6 products in one",
    category: "guides",
    price: 99,
    compareAt: 180,
    rating: 4.9,
    reviewCount: 680,
    badges: ["Best seller"],
    tagline: "Our best products, one bundle.",
    summary: "Six of our flagship digital products bundled together at almost half the separate price.",
    description: [
      "Everything you need to get organized, create, and ship — bundled. Includes the Notion Life OS, The Prompt Vault, Minimal Icon Pack, UI Kit Pro, Prompt Engineering Masterclass, and Notion Mastery Guide.",
      "It's the complete Alternae toolkit in one purchase, with instant access and free updates across every item. Buy once, get the whole set.",
    ],
    highlights: [
      "6 flagship products in one bundle",
      "Over $80 cheaper than buying separately",
      "Instant access + free updates on everything",
      "Templates, assets, prompts, and a course",
    ],
    specs: [
      { label: "Format", value: "Mixed downloads + course" },
      { label: "Includes", value: "6 products" },
      { label: "Value", value: "$180 separately" },
      { label: "Delivery", value: "Instant access" },
      { label: "Access", value: "Yours forever + updates" },
      { label: "License", value: "Personal use" },
    ],
    inTheBox: ["Notion Life OS", "The Prompt Vault", "Minimal Icon Pack", "UI Kit Pro", "Prompt Engineering Masterclass", "Notion Mastery Guide"],
    variants: [{ id: "lifetime", name: "Lifetime access", swatch: SIGNAL }],
    images: ["/images/products/creators-toolkit-bundle/01.png", "/images/products/creators-toolkit-bundle/02.png", "/images/products/creators-toolkit-bundle/03.png"],
    related: ["notion-life-os", "prompt-vault", "ui-kit-pro"],
    reviews: [
      { author: "Natalie F.", location: "Auckland, NZ", rating: 5, date: "2026-05-28", title: "No-brainer value", body: "Bought the bundle instead of two products and got everything. The savings are real." },
      { author: "Victor H.", location: "São Paulo, BR", rating: 5, date: "2026-06-06", title: "The whole set", body: "Having the templates, assets, and course together meant I never got stuck. Best money I've spent." },
    ],
  },
]

export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)?.name ?? id
export const findProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsByCategory = (id: CategoryId) => products.filter((p) => p.category === id)
export const bestSellers = () => products.filter((p) => p.badges?.includes("Best seller"))
export const newArrivals = () => products.filter((p) => p.badges?.includes("New"))
export const featured = (n = 4) => [...products].sort((a, b) => b.rating - a.rating).slice(0, n)
export const relatedProducts = (p: Product) => p.related.map(findProduct).filter((x): x is Product => Boolean(x))
export const formatPrice = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`
export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "newest"
export function sortProducts(list: Product[], key: SortKey): Product[] {
  const copy = [...list]
  switch (key) {
    case "price-asc": return copy.sort((a, b) => a.price - b.price)
    case "price-desc": return copy.sort((a, b) => b.price - a.price)
    case "rating": return copy.sort((a, b) => b.rating - a.rating)
    case "newest": return copy.sort((a, b) => Number(b.badges?.includes("New") ?? false) - Number(a.badges?.includes("New") ?? false))
    default: return copy
  }
}
