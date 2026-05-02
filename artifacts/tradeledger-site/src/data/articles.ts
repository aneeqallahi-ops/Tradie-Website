export interface Article {
  id: number;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  author: string;
  slug: string;
  featured: boolean;
}

export const articles: Article[] = [
  {
    id: 1,
    category: "Tax & BAS",
    title: "The 12-Week ATO Vehicle Logbook Rule — What It Means and How to Do It",
    summary: "Most tradies know they can claim vehicle expenses. Far fewer know exactly how the 12-week logbook rule works, what the ATO actually needs to see, and how much a compliant logbook is worth at tax time. We break it down in plain English.",
    date: "12 April 2025",
    readTime: "6 min read",
    author: "Sarah Rawlings, CPA",
    slug: "ato-vehicle-logbook-rule",
    featured: true,
  },
  {
    id: 2,
    category: "Tax & BAS",
    title: "ATO Construction Industry Benchmarks for 2024–25: Where Does Your Business Sit?",
    summary: "The ATO publishes financial benchmarks for every trade type. If your figures sit outside the expected range, you're more likely to attract scrutiny. Here's how to read the benchmarks, what they mean for your business, and what to do if you're outside the range.",
    date: "28 March 2025",
    readTime: "8 min read",
    author: "James Chen, CPA",
    slug: "ato-benchmarks-2024-25",
    featured: true,
  },
  {
    id: 3,
    category: "Tax & BAS",
    title: "TPAR: What Is the Taxable Payments Annual Report and Do You Need to Lodge One?",
    summary: "If you've paid subcontractors this year, you may have a TPAR obligation you don't know about. This article explains who needs to lodge, what information is required, and the penalties for missing the 28 August deadline.",
    date: "15 March 2025",
    readTime: "5 min read",
    author: "Sarah Rawlings, CPA",
    slug: "tpar-explainer",
    featured: false,
  },
  {
    id: 4,
    category: "Job Management",
    title: "SOPA in Plain English: Your Payment Rights on Every Job",
    summary: "The Security of Payment Act protects your right to be paid for completed work — but only if you use it correctly. Most tradies have no idea the protections exist. Here's how it works in your state and how to make your invoices SOPA-compliant.",
    date: "2 March 2025",
    readTime: "7 min read",
    author: "Michael Tran",
    slug: "sopa-explained",
    featured: false,
  },
  {
    id: 5,
    category: "Industry News",
    title: "ATO's 2024–25 Focus Areas for the Construction Sector: What's Changed",
    summary: "The ATO has flagged several new focus areas for the 2024–25 financial year, including income-matching for cash payments, subcontractor payment verification, and motor vehicle claims. Here's what the ATO is actually looking for.",
    date: "18 February 2025",
    readTime: "9 min read",
    author: "James Chen, CPA",
    slug: "ato-focus-areas-2024-25",
    featured: false,
  },
  {
    id: 6,
    category: "Tradie Spotlights",
    title: "How a Penrith Electrician Went from $19K BAS Surprise to Zero Surprises",
    summary: "Dave Hennessy had a $19,000 BAS bill arrive two weeks before Christmas in 2023. He had the money — just not earmarked for it. Twelve months later, he knows his BAS liability to within a few hundred dollars at all times. Here's what changed.",
    date: "5 February 2025",
    readTime: "5 min read",
    author: "TradeLedger Team",
    slug: "dave-hennessy-electrician-story",
    featured: false,
  },
  {
    id: 7,
    category: "Tax & BAS",
    title: "Trading Stock and Work in Progress: What You Have to Declare at 30 June",
    summary: "Many trade businesses carry stock and work-in-progress jobs at year-end. Whether you use the cost, market value, or replacement value method matters more than most owners realise. This guide explains your options and which to choose.",
    date: "22 January 2025",
    readTime: "6 min read",
    author: "Sarah Rawlings, CPA",
    slug: "trading-stock-wip-june-30",
    featured: false,
  },
  {
    id: 8,
    category: "Job Management",
    title: "How to Set Progress Payment Schedules That Actually Get Paid",
    summary: "Getting the deposit and final payment right is table stakes. The real money is in structuring progress payments correctly — clear milestones, compliant payment claims, and a paper trail the ATO will love.",
    date: "10 January 2025",
    readTime: "7 min read",
    author: "Michael Tran",
    slug: "progress-payment-schedules",
    featured: false,
  },
  {
    id: 9,
    category: "Tax & BAS",
    title: "Super Guarantee Changes for 2025–26: What Every Tradie Employer Needs to Know",
    summary: "The Super Guarantee rate increases to 12% from 1 July 2025. If you employ apprentices or labourers — even part-time — here's exactly what changes, when it hits, and how to update your payroll to avoid penalties.",
    date: "3 January 2025",
    readTime: "5 min read",
    author: "James Chen, CPA",
    slug: "super-guarantee-2025-26",
    featured: false,
  },
];

export const categories = ["All", "Tax & BAS", "Job Management", "Industry News", "Tradie Spotlights"] as const;
