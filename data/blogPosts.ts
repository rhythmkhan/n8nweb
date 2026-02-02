export type BlogPost = {
  path: string;
  seoTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  tags: string[];
  type: 'article' | 'howto' | 'service';
  quickAnswer?: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
  faqs: { question: string; answer: string }[];
  related?: string[];
};

export const blogPosts: BlogPost[] = [
  {
    path: '/n8n-hosting-bangladesh-pricing-specs',
    seoTitle: 'n8n Hosting in Bangladesh: Pricing, Specs, and Best Server Setup (2026)',
    metaDescription:
      'Compare n8n hosting options in Bangladesh, VPS specs you need, BD pricing examples, and what to choose for business automation.',
    heroTitle: 'n8n Hosting in Bangladesh (Pricing + Specs)',
    heroSubtitle:
      'The BD-friendly guide to sizing, pricing, and choosing the right VPS for reliable n8n automations.',
    tags: ['Hosting', 'Bangladesh', 'Specs'],
    type: 'article',
    quickAnswer:
      'Start with 2 vCPU + 4GB RAM + SSD for most BD teams so you get stable automations and room to grow.',
    sections: [
      {
        heading: 'What n8n needs to run reliably',
        paragraphs: [
          'n8n is light at idle; workload drives usage. Plan for API calls, file handling, AI steps, and concurrency.',
          'Minimum to boot: 1 vCPU, 2GB RAM, 20GB SSD. Production baseline: 2+ vCPU, 4+ GB RAM with SSD.'
        ],
        bullets: ['Reverse proxy + SSL', 'Persistent storage/volume', 'Backups and monitoring']
      },
      {
        heading: 'Bangladesh pricing reality',
        paragraphs: [
          'Local BDIX VPS plans often start in the low-thousands BDT/month for entry tiers.',
          'Example: BDIX VPS plans can start around 1650 BDT/month (entry tier listed publicly at time of writing).'
        ],
        bullets: ['Check international routing quality, not only BDIX', 'Prefer SSD and KVM-style virtualization']
      },
      {
        heading: 'Recommended packages',
        paragraphs: ['Pick a tier by workload, then add SSL, backups, and a reverse proxy.'],
        bullets: [
          'Starter: 2 vCPU, 4GB RAM, 40–60GB SSD, reverse proxy + SSL, daily backups',
          'Growth: 4 vCPU, 8GB RAM, Redis/queue mode if you scale, monitoring + alerts',
          'Agency: Separate DB, queue workers, log streaming, strict access control'
        ]
      },
      {
        heading: 'Bangladesh-specific notes',
        paragraphs: [
          'BDIX is great for local access, but n8n needs strong international routes for Google, Meta, CRM APIs.',
          'Use a stable domain and HTTPS for webhooks and Meta integrations.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can shared hosting run n8n?',
        answer: 'Usually no. You need control over ports, reverse proxy, and persistent storage—use a VPS or Docker host.'
      },
      {
        question: 'What kills performance first?',
        answer: 'Big payloads, many simultaneous executions, heavy data transforms, and slow external APIs cause pressure fastest.'
      }
    ],
    related: ['/n8n-vps-setup-guide-bangla', '/n8n-security-checklist', '/n8n-backup-restore-guide']
  },
  {
    path: '/n8n-vps-setup-guide-bangla',
    seoTitle: 'VPS এ n8n সেটআপ গাইড (Docker সহ): বাংলাদেশে প্রোডাকশন রেডি স্টেপ-বাই-স্টেপ',
    metaDescription:
      'VPS এ Docker দিয়ে n8n ইনস্টল, domain+SSL, reverse proxy, persistence, update, backup সহ সম্পূর্ণ Bangla গাইড।',
    heroTitle: 'VPS এ n8n সেটআপ গাইড (Docker সহ)',
    heroSubtitle:
      'Docker + persistent volume + domain + HTTPS—বাংলাদেশে প্রোডাকশন রেডি n8n সেটআপের সংক্ষেপ গাইড।',
    tags: ['HowTo', 'Bangla', 'Docker'],
    type: 'howto',
    quickAnswer:
      'সবচেয়ে নিরাপদ পথ: Docker + persistent volume + domain + HTTPS. n8n হালকা, কিন্তু workflow লোড অনুযায়ী VPS spec নিন।',
    sections: [
      {
        heading: 'কী লাগবে',
        paragraphs: [
          'VPS: কমপক্ষে 1 vCPU, 2GB RAM, 20GB SSD (ভালো হলে 2 vCPU, 4GB RAM).',
          'Ubuntu 22.04/24.04, একটি domain, আর Docker setup.'
        ],
        bullets: ['Domain + SSL', 'Persistent volume', 'Security env vars']
      },
      {
        heading: 'Step 1: Docker দিয়ে রান',
        paragraphs: [
          'Docker-compose বা single docker run—ডাটাকে volume এ রাখুন, না হলে restart এ হারাবে।',
          'Environment variables দিয়ে credentials encryption key সেট করুন।'
        ]
      },
      {
        heading: 'Step 2: Reverse proxy + SSL',
        paragraphs: [
          'Nginx/Caddy দিয়ে HTTPS দিন। Webhook আর Meta integrations ঠিকভাবে চালাতে SSL বাধ্যতামূলক।'
        ]
      },
      {
        heading: 'Step 3: Mandatory security env',
        paragraphs: [
          'N8N_ENCRYPTION_KEY ঠিক রাখুন; admin access সীমিত করুন; strong password ব্যবহার করুন; 2FA/SSO থাকলে ভালো।'
        ]
      },
      {
        heading: 'Step 4: Update strategy',
        paragraphs: ['মাসে অন্তত 1 বার update করুন; update এর আগে backup নিন।']
      }
    ],
    faqs: [
      {
        question: 'n8n idle এ কত RAM লাগে?',
        answer: 'Idle এ কম লাগে, কিন্তু workflow data size আর execution pattern RAM বাড়ায়—load অনুযায়ী পরিকল্পনা করুন।'
      }
    ],
    related: ['/n8n-hosting-bangladesh-pricing-specs', '/n8n-security-checklist', '/n8n-backup-restore-guide']
  },
  {
    path: '/n8n-whatsapp-automation-bd',
    seoTitle: 'n8n WhatsApp Automation for Bangladesh: Lead Replies, Order Updates, Support Flows',
    metaDescription:
      'Build WhatsApp automations with n8n for BD businesses using the WhatsApp Business Platform, pricing basics, policy-safe templates, and use cases.',
    heroTitle: 'n8n WhatsApp Automation (BD Business)',
    heroSubtitle:
      'Lead replies, order updates, এবং support routing—WhatsApp Business Platform + n8n দিয়ে কিভাবে করবেন।',
    tags: ['WhatsApp', 'Bangladesh', 'Automation'],
    type: 'article',
    quickAnswer:
      'WhatsApp Business Platform (Cloud API) ব্যবহার করুন, n8n webhook/HTTP দিয়ে কানেক্ট করুন, আর CRM/Sheets এ লগ রাখুন।',
    sections: [
      {
        heading: 'BD ব্যবসায়ীরা কী অটোমেট করে',
        paragraphs: [
          'Lead → WhatsApp follow-up → rep assign → Sheets/CRM এ লগ।',
          'Order status updates: Shopify/Daraz event → WhatsApp utility update।',
          'Support routing: incoming message → topic detect → team assign।'
        ]
      },
      {
        heading: 'Pricing এবং policy',
        paragraphs: [
          'WhatsApp Business Platform pricing মেসেজ ক্যাটেগরি অনুযায়ী। Meta নিয়ম আপডেট করে—policy-safe টেমপ্লেট ব্যবহার করুন।'
        ]
      },
      {
        heading: 'Simple n8n flow blueprint',
        paragraphs: ['Webhook → IF/Router → Google Sheets/CRM → HTTP Request (Cloud API) → Error workflow alerts.']
      }
    ],
    faqs: [
      {
        question: 'আমি কি WhatsApp এ AI chatbot চালাতে পারি?',
        answer:
          'Policies সময় সময় বদলায়। WhatsApp Business Platform policy অনুসরণ করুন; support/updates use case এ ফোকাস করুন।'
      }
    ],
    related: ['/n8n-automation-services-bangladesh', '/n8n-error-handling-retry-best-practices', '/n8n-security-checklist']
  },
  {
    path: '/facebook-lead-to-sheets-to-crm-n8n',
    seoTitle: 'Facebook Leads to Google Sheets to CRM with n8n (Bangladesh Setup + Templates)',
    metaDescription:
      'Capture Facebook lead ads in real time, clean data, store in Google Sheets, and push to CRM using n8n. Includes BD-focused setup tips.',
    heroTitle: 'Facebook Lead → Sheet → CRM Workflow',
    heroSubtitle:
      'Real-time lead capture, data cleanup, Sheets logging, আর CRM sync—BD teams এর জন্য n8n flow।',
    tags: ['Facebook', 'CRM', 'Sheets'],
    type: 'article',
    quickAnswer:
      'Facebook Lead Ads Trigger বা Meta webhooks দিয়ে লিড নিন, normalize করুন, Sheets এ লিখুন, তারপর CRM এ upsert করুন।',
    sections: [
      {
        heading: 'Step-by-step outline',
        paragraphs: [
          'Capture: Lead Ads Trigger বা Meta webhooks।',
          'Normalize: phone +880, name split, city, UTM।',
          'Save: Google Sheets append/update।',
          'Sync: CRM এ upsert via HTTP Request।',
          'Reliability: Error Trigger workflow দিয়ে alert।'
        ]
      },
      {
        heading: 'Why testing breaks in production',
        paragraphs: [
          'Lead Ads webhook একটাই URL সমর্থন করে। Test বনাম production switch করলে URL overwrite হতে পারে—লাইভ URL আলাদা রাখুন।'
        ]
      }
    ],
    faqs: [
      {
        question: 'Upsert করলে কি ডুপ্লিকেট কমবে?',
        answer: 'হ্যাঁ, phone/email কে unique key করে Append or Update Row (Upsert) ব্যবহার করুন।'
      }
    ],
    related: ['/n8n-google-sheets-automation', '/n8n-error-handling-retry-best-practices', '/n8n-automation-services-bangladesh']
  },
  {
    path: '/n8n-google-sheets-automation',
    seoTitle: 'n8n Google Sheets Automation: Append, Update, Upsert, and Reporting (BD Examples)',
    metaDescription:
      'Automate Google Sheets in n8n: append rows, update rows, upsert patterns, clean data, and build BD business dashboards.',
    heroTitle: 'n8n Google Sheets Automation Tutorial',
    heroSubtitle:
      'Append, update, upsert, আর রিপোর্টিং—BD use case সহ Google Sheets automation patterns।',
    tags: ['Google Sheets', 'Automation', 'Bangladesh'],
    type: 'article',
    quickAnswer:
      'Sheets node দিয়ে create/update/delete/append সবই আছে; CRM লজিকের জন্য Append or Update (Upsert) pattern শিখুন।',
    sections: [
      {
        heading: 'Core BD use cases',
        paragraphs: ['Lead tracker, daily sales log, inventory sync, support tickets log.']
      },
      {
        heading: 'Three patterns to teach',
        bullets: [
          'Append row: event logs',
          'Update row: one customer = one row',
          'Append or Update Row (Upsert): ডুপ্লিকেট এড়াতে best pick'
        ],
        paragraphs: ['Tab name, permissions, এবং range ভুল হলে লেখা ব্যর্থ হবে—ট্রাবলশুটিং সেকশন যোগ করুন।']
      }
    ],
    faqs: [
      {
        question: 'CRM এর জন্য Sheets নাকি DB?',
        answer: 'শুরুতে Sheets যথেষ্ট; high volume হলে DB/CRM এ যান, Sheets কে রিপোর্টিং হিসেবে রাখুন।'
      }
    ],
    related: ['/facebook-lead-to-sheets-to-crm-n8n', '/n8n-error-handling-retry-best-practices', '/n8n-automation-services-bangladesh']
  },
  {
    path: '/n8n-webhook-bangla',
    seoTitle: 'n8n Webhook কী? Test URL বনাম Production URL সহজ ব্যাখ্যা (Bangla)',
    metaDescription:
      'n8n Webhook node দিয়ে API endpoint বানান, data নিন, response দিন। Test URL আর Production URL পার্থক্যসহ Bangla ব্যাখ্যা।',
    heroTitle: 'n8n Webhook Explained (Bangla)',
    heroSubtitle: 'Webhook URL, test বনাম production, response modes, এবং নিরাপত্তা—সব Bangla তে।',
    tags: ['Webhook', 'Bangla', 'HowTo'],
    type: 'howto',
    quickAnswer:
      'Webhook মানে অন্য অ্যাপ আপনার n8n workflow কে data পাঠিয়ে trigger করবে। Test URL debug-এর জন্য, Production URL লাইভ ট্রাফিকের জন্য।',
    sections: [
      {
        heading: 'Test URL বনাম Production URL',
        paragraphs: [
          'Test URL: “Listen for test event” চালু করে data দেখুন।',
          'Production URL: workflow active করলে লাইভ ট্রাফিক এখানে।'
        ]
      },
      {
        heading: 'Response দেওয়ার ৩ উপায়',
        bullets: ['Immediate', 'When last node finishes', 'Respond to Webhook node দিয়ে custom response'],
        paragraphs: ['Payload limit ডিফল্ট 16MB—env দিয়ে পরিবর্তন করা যায়।']
      },
      {
        heading: 'Security tips',
        paragraphs: ['HTTPS-only, IP whitelist সম্ভব হলে, CORS সীমিত করুন, payload validate করুন।']
      }
    ],
    faqs: [
      {
        question: 'Test URL কাজ করে, Production কেন নয়?',
        answer:
          'সাধারণত workflow active না, reverse proxy/SSL সমস্যা, বা webhook registration mismatch—লাইভ URL ঠিকমতো রেজিস্টার করুন।'
      }
    ],
    related: ['/n8n-security-checklist', '/n8n-error-handling-retry-best-practices', '/n8n-automation-services-bangladesh']
  },
  {
    path: '/n8n-error-handling-retry-best-practices',
    seoTitle: 'n8n Error Handling: Retries, Error Workflows, Alerts, and Production Best Practices',
    metaDescription:
      'Build reliable n8n automations with error workflows, retries, logging, and recovery patterns. Includes real-world retry strategies.',
    heroTitle: 'n8n Error Handling + Retry Best Practices',
    heroSubtitle:
      'Node-level retry + Error Workflows + alerts—প্রোডাকশন n8n কে স্থিতিশীল রাখার সেরা প্যাটার্ন।',
    tags: ['Reliability', 'Retries', 'Monitoring'],
    type: 'article',
    quickAnswer:
      'দুই স্তর: (1) node-level retry/continue, (2) Error Trigger workflow + monitoring + alerting.',
    sections: [
      {
        heading: 'Must-do practices',
        bullets: [
          'Error Trigger workflow যোগ করুন; Telegram/email/Slack alert পাঠান।',
          'Early validation + IF nodes; Stop and Error দিয়ে পরিষ্কার মেসেজ দিন।',
          'Backoff retries: 5s → 20s → 60s; শুধু transient error এ retry করুন।',
          'Execution history থেকে review/redo; advanced হলে auto-retry template।'
        ],
        paragraphs: ['Idempotent স্টেপ রাখলে partial retry সহজ হয়।']
      }
    ],
    faqs: [
      {
        question: 'Middle থেকে retry করব, নাকি শুরু থেকে?',
        answer:
          'Middle দ্রুত, কিন্তু শুরু থেকে নিরাপদ যদি আগের স্টেপ state তৈরি করে। Idempotent ডিজাইন করলে মধ্য থেকে retry করা যায়।'
      }
    ],
    related: ['/n8n-webhook-bangla', '/n8n-security-checklist', '/n8n-automation-services-bangladesh']
  },
  {
    path: '/n8n-vs-zapier-vs-make-bangladesh',
    seoTitle: 'n8n vs Zapier vs Make in Bangladesh: Real Costs, Speed, and Best Fit (2026)',
    metaDescription:
      'Bangladesh-focused comparison of n8n, Zapier, and Make: pricing models, scalability, and what to choose for BD agencies and businesses.',
    heroTitle: 'n8n vs Zapier vs Make (BD Perspective)',
    heroSubtitle:
      'Pricing, data control, এবং BD clients এর বাস্তবতা—কোন টুল কবে ব্যবহার করবেন।',
    tags: ['Comparison', 'Pricing', 'Bangladesh'],
    type: 'article',
    quickAnswer:
      'Control + self-hosting চাইলে n8n; visual + cloud সুবিধা চাইলে Make; সর্বাধিক app coverage চাইলে Zapier—কিন্তু খরচ স্কেল বিবেচনা করুন।',
    sections: [
      {
        heading: 'BD reality checks',
        bullets: [
          'Dollar payments friction—self-hosted n8n + local service fee কাজ করে।',
          'Data control—কিছু ক্লায়েন্ট VPS এ রাখতে চায়; n8n self-hosting এতে এগিয়ে।',
          'High-step workflows এ usage-billed টুল ব্যয়বহুল হতে পারে।'
        ]
      }
    ],
    faqs: [
      {
        question: 'Bangla সাপোর্ট কোথায় পাওয়া যাবে?',
        answer: 'n8n কমিউনিটি + স্থানীয় সার্ভিস প্রোভাইডার; Zapier/Make সাধারনত Bangla onboarding দেয় না।'
      }
    ],
    related: ['/n8n-automation-services-bangladesh', '/n8n-error-handling-retry-best-practices']
  },
  {
    path: '/n8n-ecommerce-daraz-shopify',
    seoTitle: 'n8n for eCommerce in Bangladesh: Daraz + Shopify Automations That Save Hours',
    metaDescription:
      'Practical n8n workflows for BD eCommerce: order sync, inventory, fulfillment updates, review requests, and reporting using Daraz and Shopify APIs.',
    heroTitle: 'n8n for eCommerce (Daraz/Shopify)',
    heroSubtitle:
      'Order sync, inventory, fulfillment updates, review requests—BD eCommerce এর জন্য n8n ব্লুপ্রিন্ট।',
    tags: ['eCommerce', 'Daraz', 'Shopify'],
    type: 'article',
    quickAnswer:
      'Daraz Open Platform + Shopify webhooks/API + Sheets/CRM/WhatsApp = কাস্টম অটোমেশন glue.',
    sections: [
      {
        heading: 'High-impact automations',
        bullets: [
          'Shopify order webhook → Sheets append → daily summary',
          'Hourly inventory sync from master sheet/ERP',
          'Fulfillment tracking via Shopify API',
          'Daraz product/order ops via Open Platform API'
        ]
      }
    ],
    faqs: [
      {
        question: 'Shopify থেকে Daraz সরাসরি কানেক্ট করতে পারি?',
        answer:
          'কিছু অ্যাপ আছে, কিন্তু n8n দরকার হয় যখন কাস্টম রুল আর multi-system রাউটিং করতে চান।'
      }
    ],
    related: ['/n8n-automation-services-bangladesh', '/n8n-error-handling-retry-best-practices']
  },
  {
    path: '/n8n-security-checklist',
    seoTitle: 'n8n Security Checklist: Secrets, Environment Variables, Credentials, and Safe Hosting',
    metaDescription:
      'A practical n8n security checklist: encryption keys, secrets management, access control, webhook hardening, backups, and safe operations.',
    heroTitle: 'n8n Security Checklist',
    heroSubtitle:
      'Encryption key, secrets, access control, webhook hardening, backups—প্রোডাকশন n8n সুরক্ষার দ্রুত তালিকা।',
    tags: ['Security', 'Checklist', 'Secrets'],
    type: 'article',
    quickAnswer:
      'N8N_ENCRYPTION_KEY সেট করুন, external secrets ভাবুন, HTTPS + whitelist, শক্ত admin access, আর নিয়মিত প্যাচ/ব্যাকআপ।',
    sections: [
      {
        heading: 'Credentials and secrets',
        bullets: [
          'N8N_ENCRYPTION_KEY সেট ও নিরাপদে রাখুন।',
          'External secrets store থাকলে ব্যবহার করুন।',
          'Least privilege tokens ব্যবহার করুন।'
        ]
      },
      {
        heading: 'Webhook hardening',
        bullets: ['HTTPS-only', 'IP whitelist যদি পারেন', 'Payload limit ও schema validation']
      },
      {
        heading: 'Access control',
        bullets: ['Strong admin password', 'Limit admin users', 'Patch n8n + restrict SSH + firewall rules']
      }
    ],
    faqs: [
      {
        question: 'Encryption key হারালে কী হবে?',
        answer: 'Credentials restore/migrate কঠিন হয়ে যায়—কীকে critical secret হিসেবে রাখুন।'
      }
    ],
    related: ['/n8n-webhook-bangla', '/n8n-backup-restore-guide']
  },
  {
    path: '/n8n-backup-restore-guide',
    seoTitle: 'n8n Backup and Restore: Workflows, Credentials, Encryption Key, and Disaster Recovery',
    metaDescription:
      'Backup n8n the right way: workflows, credentials, encryption key, and restore strategy for VPS migrations and disaster recovery.',
    heroTitle: 'n8n Backup & Restore Guide',
    heroSubtitle:
      'Workflows, credentials, encryption key, volume/DB—সব মিলিয়ে পূর্ণ backup/restore প্ল্যান।',
    tags: ['Backup', 'Restore', 'Reliability'],
    type: 'article',
    quickAnswer:
      'ব্যাকআপে রাখুন: workflows export, credentials export (key সহ), volume/DB snapshot। Restore এ একই key সেট করুন, তারপর import/test।',
    sections: [
      {
        heading: 'What to back up',
        bullets: [
          'Workflows export (daily/weekly)',
          'Credentials export—key সুরক্ষিত রাখতে হবে',
          'Docker volume/.n8n data বা DB snapshot'
        ]
      },
      {
        heading: 'Restore plan',
        bullets: [
          'Fresh n8n instance আনুন',
          'N8N_ENCRYPTION_KEY সেট করুন',
          'DB/volume restore করুন বা workflows/credentials import করুন',
          'পেমেন্ট/lead capture/WhatsApp মতো critical flow আগে টেস্ট করুন'
        ]
      }
    ],
    faqs: [
      {
        question: 'Remote storage এ automate করা যাবে?',
        answer: 'হ্যাঁ, কমিউনিটি টেমপ্লেট আছে; মূলত key + exports + storage ঠিক থাকলেই হবে।'
      }
    ],
    related: ['/n8n-security-checklist', '/n8n-vps-setup-guide-bangla']
  },
  {
    path: '/n8n-automation-services-bangladesh',
    seoTitle:
      'n8n Automation Services in Bangladesh: Setup, Hosting, WhatsApp, Lead Gen, eCommerce',
    metaDescription:
      'Done-for-you n8n automation in Bangladesh: hosting, WhatsApp, Facebook lead flows, Sheets/CRM sync, eCommerce ops, monitoring, and support.',
    heroTitle: 'n8n Automation Packages (Bangladesh)',
    heroSubtitle:
      'BD businesses এর জন্য done-for-you automation: setup, hosting, WhatsApp, lead gen, eCommerce, monitoring.',
    tags: ['Service', 'Bangladesh', 'Packages'],
    type: 'service',
    quickAnswer:
      'আমরা setup, hosting, lead capture, WhatsApp, eCommerce ops, monitoring—সব মিলিয়ে BD-friendly প্যাকেজ দেই।',
    sections: [
      {
        heading: 'Packages',
        bullets: [
          'Starter: VPS setup + domain + SSL, 1–3 workflows, basic alerts',
          'Sales Automation: Facebook Lead Ads capture, Sheets + CRM sync, error workflows + retry',
          'WhatsApp Business Automation: Cloud API, routing/tagging/logs, policy-safe templates',
          'eCommerce Ops: Daraz/Shopify order sync, inventory updates, ops dashboards'
        ]
      },
      {
        heading: 'Trust builders',
        bullets: [
          'What you get checklist',
          'Delivery timeline in days',
          'Support + maintenance options',
          'Security + backup promises (checklist backed)'
        ]
      }
    ],
    faqs: [
      {
        question: 'Bangladesh onboarding কিভাবে করেন?',
        answer: 'Bangla walkthroughs, WhatsApp updates, BDT pricing, আর লোকাল infra অপশন সহ করি।'
      }
    ],
    related: ['/n8n-hosting-bangladesh-pricing-specs', '/n8n-whatsapp-automation-bd', '/facebook-lead-to-sheets-to-crm-n8n']
  }
];

export const blogPostMap: Record<string, BlogPost> = Object.fromEntries(
  blogPosts.map((post) => [post.path, post])
);
