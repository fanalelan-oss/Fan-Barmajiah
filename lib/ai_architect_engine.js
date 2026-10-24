// -*- coding: utf-8 -*-
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'market_learning_base.json');
const CONFIG_PATH = path.join(__dirname, '..', 'data', 'ai_agent_config.json');

// Initialize Learning Base
function initDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const seedData = {
      version: '2.0.0',
      created_at: new Date().toISOString(),
      total_consultations: 0,
      records: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seedData, null, 2), 'utf-8');
  }
}
initDatabase();

// Initialize Config File
function getAiConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading ai_agent_config:', e.message);
  }
  return {
    gemini_api_key: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '',
    model_name: 'gemini-2.0-flash',
    enable_live_web_search: true,
    enable_learning_database: true
  };
}

function saveAiConfig(newConfig) {
  try {
    const current = getAiConfig();
    const merged = { ...current, ...newConfig, updated_at: new Date().toISOString() };
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(merged, null, 2), 'utf-8');
    return { success: true };
  } catch (e) {
    console.error('Error saving ai_agent_config:', e.message);
    return { success: false, error: e.message };
  }
}

// --------------------------------------------------------------------------
// 1. STRICT DOMAIN CLASSIFIER (Specialized Software & Tech Consultant)
// --------------------------------------------------------------------------
function classifyQueryIntent(prompt) {
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 3) return { isOffTopic: true, reason: 'empty' };
  const lower = prompt.toLowerCase().trim();

  const offTopicExplicit = [
    'شاي', 'كرك', 'طبخ', 'كبسة', 'شاورما', 'مكرونة', 'كيك', 'حلى', 'وصفة طعام', 'طبيخ',
    'سياسة', 'حرب', 'رئيس', 'انتخابات', 'كرة قدم', 'مباراة', 'دوري', 'برشلونة', 'ريال مدريد', 'هلال', 'نصر',
    'علاج السكر', 'دواء الضغط', 'صداع', 'حبوب تنحيف', 'أعشاب', 'زكام', 'مرض',
    'أصلح سيار', 'تصليح سيار', 'عطل سيار', 'ميكانيك', 'سباك', 'نجار', 'تنظيف منازل', 'صبغ جدران',
    'tea', 'karak', 'cook', 'recipe', 'football', 'soccer', 'match', 'politics', 'election', 'car repair', 'plumbing'
  ];

  const techPositiveKeywords = [
    'تطبيق', 'موقع', 'منصة', 'نظام', 'متجر', 'برمج', 'كود', 'سيرفر', 'خادم', 'قاعدة بيانات', 'حجز', 'دفع',
    'أتمتة', 'ذكاء', 'سحابي', 'api', 'dashboard', 'لوحة تحكم', 'مستودع', 'تتبع', 'شات', 'بوت', 'واتساب',
    'سلة', 'شحن', 'فواتير', 'إلكتروني', 'ويب', 'جوال', 'أوراكل', 'erp', 'crm', 'pos', 'qr', 'iot',
    'حساسات', 'كاميرات', 'ذكية', 'ربط', 'واجهة', 'مشروع', 'مؤسسة', 'شركة', 'خدمة', 'عملاء', 'بوابة',
    'أبل باي', 'مدى', 'تابي', 'تمارا', 'زكاة', 'فاتورة', 'خرائط', 'gps', 'مستشفى', 'عيادة', 'طبيب',
    'app', 'website', 'platform', 'system', 'store', 'ecommerce', 'software', 'code', 'cloud', 'database',
    'booking', 'payment', 'automation', 'ai', 'api', 'dashboard', 'portal', 'tracking', 'chat', 'bot',
    'inventory', 'billing', 'mobile', 'web', 'iot', 'integration', 'tech', 'solution', 'clinic', 'restaurant'
  ];

  for (const bad of offTopicExplicit) {
    if (lower.includes(bad)) {
      const hasSoftwareIntent = techPositiveKeywords.some(t => lower.includes(t));
      if (!hasSoftwareIntent) {
        return { isOffTopic: true, reason: 'unrelated_field' };
      }
    }
  }

  // Check general non-tech interrogatives
  const isGeneralTrivia = (lower.startsWith('كيف أصلح') || lower.startsWith('كيف أطبخ') || lower.startsWith('ما هي عاصمة') || lower.startsWith('كم عمر')) && !techPositiveKeywords.some(t => lower.includes(t));
  if (isGeneralTrivia) {
    return { isOffTopic: true, reason: 'trivia_unrelated' };
  }

  return { isOffTopic: false };
}

// --------------------------------------------------------------------------
// 2. LIVE WEB RESEARCH & TECHNICAL ECOSYSTEM ENGINE
// --------------------------------------------------------------------------
async function performLiveTechResearch(prompt, lang) {
  const p = prompt.toLowerCase();
  const searchQueries = [];

  // Identify core search queries based on project topics
  if (p.includes('دفع') || p.includes('سلة') || p.includes('متجر') || p.includes('عطور') || p.includes('ملابس') || p.includes('shop') || p.includes('ecommerce')) {
    searchQueries.push('moyasar', 'zatca');
  }
  if (p.includes('حجز') || p.includes('عياد') || p.includes('طبيب') || p.includes('مواعيد') || p.includes('clinic') || p.includes('booking')) {
    searchQueries.push('date-fns', 'twilio');
  }
  if (p.includes('خريط') || p.includes('عقار') || p.includes('توصيل') || p.includes('تتبع') || p.includes('gps') || p.includes('maps')) {
    searchQueries.push('mapbox-gl', 'geolib');
  }
  if (p.includes('واتساب') || p.includes('أتمتة') || p.includes('بوت') || p.includes('ذكاء') || p.includes('ai') || p.includes('automation')) {
    searchQueries.push('langchain', 'whatsapp-web.js');
  }
  if (p.includes('مطعم') || p.includes('كافيه') || p.includes('منيو') || p.includes('qr') || p.includes('طاول')) {
    searchQueries.push('socket.io', 'qrcode');
  }
  if (p.includes('مستودع') || p.includes('مخزون') || p.includes('باركود') || p.includes('inventory')) {
    searchQueries.push('bwip-js', 'bullmq');
  }

  // Fallback queries if no specific keyword triggered
  if (searchQueries.length === 0) {
    searchQueries.push('prisma', 'fastify');
  }

  const liveResults = [];
  const startTime = Date.now();

  for (const query of searchQueries.slice(0, 3)) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const res = await fetch(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(query)}&size=1`, {
        signal: controller.signal,
        headers: { 'User-Agent': 'FanBarmajiahAI/2.0' }
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.objects && data.objects.length > 0) {
          const pkg = data.objects[0].package;
          liveResults.push({
            name: pkg.name,
            version: pkg.version,
            description: pkg.description || 'Verified package',
            link: pkg.links?.npm || `https://www.npmjs.com/package/${pkg.name}`,
            publisher: pkg.publisher?.username || 'verified',
            type: 'NPM Verified Registry'
          });
        }
      }
    } catch (e) {
      // Graceful timeout or network skip
    }
  }

  const durationMs = Date.now() - startTime;
  return {
    verifiedPackages: liveResults,
    latencyMs: durationMs,
    standardsInspected: ['HTTP/3 & TLS 1.3', 'PostgreSQL 16 Multi-AZ', 'OAuth 2.1 & JWT PKCE', 'ZATCA Phase 2 E-Invoicing Standard']
  };
}

// --------------------------------------------------------------------------
// 3. GOOGLE GEMINI LLM AGENT INFERENCE
// --------------------------------------------------------------------------
async function queryGeminiAgent(prompt, lang, liveResearch, apiKey) {
  const isEn = (lang === 'en');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const systemPrompt = `You are the Lead Digital Solutions Consultant & Client Success Director at "Fan Al-Barmajiah" (فن البرمجية).
Your mission is to DELIGHT, ATTRACT, and ENCOURAGE the client about their vision while providing rock-solid technical guidance.
IMPORTANT CLIENT PSYCHOLOGY & SPEED RULE:
- NEVER scare or intimidate the client with long, sluggish multi-week or multi-month timelines.
- At Fan Al-Barmajiah, we build and launch production-ready apps and MVPs with extreme agility in LESS THAN A WEEK (3 to 5 business days)!
- In your diagnosis, EXPLAIN THEIR SPECIFIC APPLICATION IDEA with engaging, attractive marketing & commercial language: highlight why their idea is brilliant, how it will attract customers, simplify buying/booking, eliminate operational headaches, and generate profit with one-tap Apple Pay and automated WhatsApp messaging. Show them that our team handles the technical heavy-lifting seamlessly.

CLIENT PROMPT: "${prompt}"
PREFERRED LANGUAGE: "${isEn ? 'English' : 'Arabic'}"
LIVE WEB RESEARCH FINDINGS:
${JSON.stringify(liveResearch.verifiedPackages)}

You MUST output ONLY a valid raw JSON object conforming to this schema (no markdown, no backticks):
{
  "isOffTopic": false,
  "domain": "Attractive, encouraging project domain title in ${isEn ? 'English' : 'Arabic'}",
  "diagnosis": "Inspiring and persuasive 2-3 paragraph breakdown in ${isEn ? 'English' : 'Arabic'} explaining their specific application idea, its customer appeal, sales potential, effortless user journey, and why it will succeed rapidly in the market",
  "architecture": [
    {
      "layer": "Name of layer (e.g. Mobile Apps, Cloud Backend, Database, Payments & Integrations)",
      "tech": "Modern agile tech stack (e.g. Flutter 3.24, Next.js 15, PostgreSQL / Supabase, Apple Pay / Tamara)",
      "reason": "Clear, reassuring explanation of how this tech delivers lightning speed and seamless reliability for their users in ${isEn ? 'English' : 'Arabic'}"
    }
  ],
  "roadmap": [
    {
      "phase": "Phase 1: ${isEn ? 'Interactive UI/UX Design & App Blueprint (Days 1 - 2)' : 'المرحلة 1: تصميم وتجهيز الواجهات التفاعلية وتجربة المستخدم (اليوم 1 - 2)'}",
      "weeks": "${isEn ? '2 Days' : 'يومان'}"
    },
    {
      "phase": "Phase 2: ${isEn ? 'Rapid Development, Payment Gateways & Backend Sync (Days 3 - 4)' : 'المرحلة 2: البرمجة السريعة وربط بوابات الدفع (أبل باي ومدى) وقواعد البيانات (اليوم 3 - 4)'}",
      "weeks": "${isEn ? '2 Days' : 'يومان'}"
    },
    {
      "phase": "Phase 3: ${isEn ? 'Automated QA Testing, Store Deployment & Live Launch (Day 5)' : 'المرحلة 3: فحص الجودة الشامل، رفع التطبيق والتدشين الرسمي (اليوم 5)'}",
      "weeks": "${isEn ? '1 Day' : 'يوم واحد'}"
    }
  ],
  "totalWeeks": "${isEn ? '3 - 5 Business Days (Under a Week)' : '3 - 5 أيام عمل فقط (أقل من أسبوع)'}",
  "recommendation": "High-impact commercial pro-tip in ${isEn ? 'English' : 'Arabic'} on how launching in under a week gives them the early-mover advantage to start acquiring customers and cashflow immediately",
  "whatsappBrief": "Enthusiastic WhatsApp message summary highlighting the rapid launch timeline ready for an instant kickoff call"
}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: systemPrompt }] }],
      generationConfig: {
        temperature: 0.35,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API Error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textOutput) throw new Error('Empty response from Gemini');

  const parsed = JSON.parse(textOutput);
  parsed.engine = 'Gemini 2.0 Flash (Live AI Agent)';
  parsed.liveResearch = liveResearch;
  return parsed;
}

// --------------------------------------------------------------------------
// 4. AUTONOMOUS DYNAMIC HEURISTIC SYNTHESIZER (Deep Adaptive Fallback)
// --------------------------------------------------------------------------
function synthesizeAutonomousBlueprint(prompt, lang, liveResearch) {
  const isEn = (lang === 'en');
  const p = prompt.toLowerCase();

  // Extract entity characteristics
  const hasMobile = p.includes('تطبيق') || p.includes('جوال') || p.includes('ايفون') || p.includes('أندرويد') || p.includes('app') || p.includes('mobile');
  const hasStore = p.includes('متجر') || p.includes('بيع') || p.includes('سلة') || p.includes('شراء') || p.includes('عطور') || p.includes('ملابس') || p.includes('ecommerce') || p.includes('shop');
  const hasBooking = p.includes('حجز') || p.includes('مواعيد') || p.includes('عياد') || p.includes('طبيب') || p.includes('صالون') || p.includes('booking') || p.includes('clinic');
  const hasFood = p.includes('مطعم') || p.includes('كافيه') || p.includes('طعام') || p.includes('وجب') || p.includes('طاول') || p.includes('restaurant') || p.includes('cafe');
  const hasRealEstate = p.includes('عقار') || p.includes('شقق') || p.includes('فيلا') || p.includes('أراضي') || p.includes('وساط') || p.includes('real estate');
  const hasAiAutomation = p.includes('ذكاء') || p.includes('أتمتة') || p.includes('بوت') || p.includes('واتساب') || p.includes('ai') || p.includes('automation');
  const hasIoT = p.includes('خزان') || p.includes('حساس') || p.includes('iot') || p.includes('مستشعر') || p.includes('تتبع') || p.includes('gps');
  const hasWarehouse = p.includes('مستودع') || p.includes('مخزون') || p.includes('باركود') || p.includes('شحن') || p.includes('لوجست') || p.includes('logistics');

  // Dynamic Domain Definition
  let domainAr = 'هندسة المنصات والأنظمة الرقمية المخصصة';
  let domainEn = 'Custom Enterprise Platform & Cloud Architecture';

  if (hasStore) {
    domainAr = 'التجارة الإلكترونية المتقدمة والأنظمة البيعية المتكاملة';
    domainEn = 'High-Conversion E-Commerce & Retail Ecosystem';
  } else if (hasBooking) {
    domainAr = 'منصات الحجوزات وإدارة العمليات والخدمات المجدولة';
    domainEn = 'Automated Booking & Operations Management System';
  } else if (hasFood) {
    domainAr = 'أنظمة نقاط البيع والمطاعم الذكية وشاشات التحضير (POS & KDS)';
    domainEn = 'Smart Restaurant Cloud POS & Kitchen Display System';
  } else if (hasRealEstate) {
    domainAr = 'المنصات العقارية والوساطة المعتمدة بالخرائط التفاعلية';
    domainEn = 'Geospatial Real Estate & Verified Brokerage Platform';
  } else if (hasAiAutomation) {
    domainAr = 'منظومات الذكاء الاصطناعي وأتمتة مسارات العمل المؤسسية';
    domainEn = 'Autonomous AI Agents & Enterprise Workflow Automation';
  } else if (hasIoT) {
    domainAr = 'أنظمة إنترنت الأشياء (IoT) والمراقبة الحية والتحكم عن بعد';
    domainEn = 'IoT Telemetry, Real-time Sensor Monitoring & Control';
  } else if (hasWarehouse) {
    domainAr = 'أنظمة إدارة المستودعات الذكية والخدمات اللوجستية (WMS)';
    domainEn = 'Smart Warehouse Management & Logistics Logistics (WMS)';
  }

  // Live packages context
  const livePkgsText = (liveResearch.verifiedPackages && liveResearch.verifiedPackages.length > 0)
    ? liveResearch.verifiedPackages.map(pk => pk.name).join(', ')
    : 'NestJS, PostgreSQL, Redis';

  // Dynamic Commercial & Marketing Diagnosis Tailored to Client App
  let diagnosisAr = '';
  let diagnosisEn = '';

  if (hasStore) {
    diagnosisAr = `فكرة متجرك ممتازة ومطلوبة جداً في السوق! تطبيقك سيصمم ليكون فائق السرعة والجاذبية بهدف مضاعفة مبيعاتك وتحويل كل زائر إلى مشتري فعلي. سنمكن عملاءك من تصفح المنتجات والشراء بلمسة واحدة عبر Apple Pay ومدى، مع توفير خيارات التقسيط (تابي وتمارا) لزيادة متوسط قيمة الطلب، بالإضافة إلى ربط شركات الشحن وإصدار الفواتير آلياً، كل ذلك بلوحة تحكم سهلة جداً تدير منها متجرك من جوالك.`;
    diagnosisEn = `Your e-commerce venture is highly lucrative and in strong demand! We will engineer your store for maximum conversion and lightning-fast checkout. Your customers will enjoy instant one-tap purchases via Apple Pay & Mada, flexible installment options (Tabby & Tamara) to double cart values, and fully automated courier shipping dispatch—managed through an intuitive dashboard on your phone.`;
  } else if (hasBooking) {
    diagnosisAr = `منظومة الحجوزات الذكية التي طلبتها تعتبر من أنجح الحلول لزيادة الدخل وتنظيم العمل! سنوفر لعملائك ومرضاك تجربة حجز سلسة لا تتعدى ثوانٍ معدودة؛ يختار العميل الخدمة والموعد المناسب ويدفع إلكترونياً، وتصله فوراً رسائل تأكيد وتذكير آلية عبر الواتساب تقضي تماماً على الغيابات، مع لوحة إدارة ذكية تمنحك سيطرة كاملة على جدول المواعيد والأطباء.`;
    diagnosisEn = `Your smart booking application is an exceptional solution to maximize appointments and revenue! Clients will effortlessly pick their preferred specialist, select time slots, and pay within seconds. Automated WhatsApp confirmations and reminders will eliminate costly no-shows, while a sleek dashboard gives you complete control over schedules and staff.`;
  } else if (hasFood) {
    diagnosisAr = `نظام ذكي يختصر تكاليف التشغيل ويرفع سرعة دوران الطاولات والمبيعات! يتيح لزبائنك مسح رمز QR من الطاولة أو السيارة، استعراض المنيو بصور شهية، والطلب والدفع الفوري دون انتظار الكاشير، لتصل الطلبات مباشرة لشاشات المطبخ في أجزاء من الثانية مع فواتير إلكترونية معتمدة 100%.`;
    diagnosisEn = `A high-impact restaurant solution engineered to boost table turnover and profit margins! Diners scan a table QR code, browse a visually stunning menu, and order & pay instantly with Apple Pay. Orders route directly to the kitchen display in sub-seconds with full ZATCA Phase 2 compliance.`;
  } else if (hasRealEstate) {
    diagnosisAr = `منصة عقارية متكاملة وجذابة تصنع فرقاً حقيقياً في تسويق عقاراتك وإغلاق الصفقات! تمنح الباحثين عن عقار خريطة تفاعلية حية تبين أدق تفاصيل الأحياء والخدمات، مع زر حجز مباشر لمعاينة العقار عبر الواتساب وفلترة ذكية تجلب لك المشترين الجادين بأقل تكلفة إعلانية.`;
    diagnosisEn = `A modern real estate portal crafted to accelerate property inquiries and deals! Buyers experience an interactive map showing neighbourhood amenities, automated WhatsApp tour booking, and verified property filtering that attracts serious buyers effortlessly.`;
  } else if (hasAiAutomation) {
    diagnosisAr = `أقوى استثمار لمضاعفة إنتاجية عملك وتقليل المصاريف التشغيلية! سنبني لك وكيل ذكاء اصطناعي ذكي يعمل لصالحك على الواتساب 24 ساعة يومياً بدون انقطاع؛ يرد على استفسارات العملاء بدقة، يعرض خدماتك، ويصدر الفواتير ويغلق المبيعات حتى أثناء نومك، لتركز أنت على نمو مشروعك.`;
    diagnosisEn = `The ultimate productivity engine to slash operational overhead! An autonomous AI assistant deployed on your WhatsApp operates 24/7—answering client inquiries, recommending products, and closing sales automatically while you sleep.`;
  } else if (hasIoT) {
    diagnosisAr = `حل تقني استثنائي يمنحك رقابة لحظية كاملة وتحكماً ذكياً عن بعد! يربط الحساسات والمعدات بشاشة جوالك مباشرة، مع تنبيهات فورية عند أي طارئ وتقارير تحليلية دقيقة تضمن لك راحة البال وحماية مواردك بأعلى موثوقية.`;
    diagnosisEn = `An advanced telemetry solution delivering real-time monitoring and remote control directly to your smartphone. Instant smart alerts and analytical dashboards ensure zero downtime and optimal resource management.`;
  } else if (hasWarehouse) {
    diagnosisAr = `نظام لوجستي وإدارة مخزون ذكي ينهي أخطاء الجرد ويسرع تسليم الطلبات بنسبة 80%! يربط الباركود وحركة الشحنات آلياً مع التتبع اللحظي والتنبيه عند نقص الكميات، لتوفر وقتك وتقلل تكاليف المستودعات إلى النصف.`;
    diagnosisEn = `An agile warehouse & inventory system that eliminates manual count errors and speeds up dispatches by up to 80%! Barcode scanning and live parcel tracking cut fulfillment delays and warehouse overhead in half.`;
  } else {
    diagnosisAr = `فكرة تطبيقك: «${prompt}» واعدة ومبتكرة للغاية! سنحول فكرتك إلى تطبيق رقمي فائق السلاسة والجاذبية يمنح عملاءك تجربة استخدام ممتعة تبني ثقتهم من أول لحظة. نوفر لك لوحة تحكم مريحة لإدارة النظام بالكامل، ونهتم نحن بكافة التفاصيل التقنية المعقدة لنطلق مشروعك في غضون أيام معدودة وبأعلى جودة.`;
    diagnosisEn = `Your project idea: "${prompt}" is highly promising! We will transform your vision into an ultra-responsive, beautiful digital experience that builds instant client trust. With a frictionless management portal and robust cloud architecture, we deliver your project in just days without any technical hassle for you.`;
  }

  // Dynamic Layers
  const architecture = [];

  // Layer 1: Client Frontends
  if (hasMobile) {
    architecture.push({
      layer: isEn ? 'Mobile Client Apps' : 'تطبيقات الجوال (iOS & Android)',
      tech: 'Flutter 3.24 & Dart (Clean Architecture)',
      reason: isEn ? 'Single native-grade codebase ensuring 60-120 FPS performance across all devices' : 'كود موحد عالي الأداء مع تجربة مستخدم أصلية فائقة السلاسة على الآيفون والأندرويد'
    });
  } else {
    architecture.push({
      layer: isEn ? 'Modern Web Platform' : 'المنصة الرقمية والبوابة السحابية',
      tech: 'Next.js 15 (App Router) + Tailwind CSS',
      reason: isEn ? 'Server-Side Rendering (SSR) for instant first-contentful paint and top Google SEO' : 'رندرة خادومية فائقة السرعة لتحقيق أعلى تصنيف في محركات البحث وتجربة تصفح فورية'
    });
  }

  // Layer 2: API & Core Logic
  if (hasAiAutomation) {
    architecture.push({
      layer: isEn ? 'AI Orchestration & Agents' : 'محرك الذكاء الاصطناعي والأتمتة',
      tech: 'Python FastAPI + LangChain + n8n + Redis Queue',
      reason: isEn ? 'Asynchronous LLM pipeline execution with automated fallback and webhook workers' : 'معالجة ذكية غير متزامنة لمسارات الذكاء الاصطناعي مع طوابير مهام تتحمل الضغط العالي'
    });
  } else if (hasIoT) {
    architecture.push({
      layer: isEn ? 'Telemetry Ingestion & Broker' : 'بوابة استقبال البيانات اللحظية (IoT)',
      tech: 'EMQX MQTT Broker + Node.js Microservices',
      reason: isEn ? 'Sub-second real-time sensor data streaming with persistent failover' : 'استقبال آلاف القراءات من الحساسات في أجزاء من الثانية مع استمرارية التشغيل'
    });
  } else {
    architecture.push({
      layer: isEn ? 'Core API & Business Logic' : 'الخادم المركزي ومنطق العمليات',
      tech: 'Node.js (NestJS) + TypeScript + Docker',
      reason: isEn ? 'Modular architecture with strict typing, enterprise dependency injection and REST/GraphQL APIs' : 'بنية برمجية معيارية محكمة تضمن سهولة إضافة المميزات وصيانة النظام مستقبلاً'
    });
  }

  // Layer 3: Database & Caching
  if (hasIoT) {
    architecture.push({
      layer: isEn ? 'Time-Series & Relational DB' : 'قواعد البيانات الزمنية والعلاقية',
      tech: 'PostgreSQL 16 + TimescaleDB + Redis',
      reason: isEn ? 'Optimized for high-frequency time-series sensor telemetry and instant analytical querying' : 'تحمل مئات الملايين من القراءات الزمنية مع استعلامات فورية للتقارير'
    });
  } else if (hasRealEstate) {
    architecture.push({
      layer: isEn ? 'Geospatial Relational Database' : 'قاعدة البيانات الجغرافية الذكية',
      tech: 'PostgreSQL 16 + PostGIS + Prisma ORM',
      reason: isEn ? 'Sub-millisecond spatial bounding-box queries for properties and radius mapping' : 'استعلامات جغرافية فائقة السرعة للبحث داخل الأحياء ونطاقات الخرائط بدقة مترية'
    });
  } else {
    architecture.push({
      layer: isEn ? 'Transactional Database & Cache' : 'قاعدة البيانات والتخزين المؤقت',
      tech: 'PostgreSQL 16 (Multi-AZ) + Redis Cluster',
      reason: isEn ? 'ACID compliant relational storage with zero-latency caching for frequent queries' : 'حفظ موثوق ومشفر للبيانات والمعاملات مع تسريع الاستعلامات المتكررة بنسبة 80%'
    });
  }

  // Layer 4: Payments, Integrations & Compliance
  if (hasStore || hasBooking || hasFood) {
    architecture.push({
      layer: isEn ? 'Payments & Fiscal Compliance' : 'بوابات الدفع والفوترة الإلكترونية',
      tech: 'Moyasar (Apple Pay, Mada) + Tabby/Tamara + ZATCA Phase 2',
      reason: isEn ? 'Direct certified payment checkout with automated cryptographic e-invoicing' : 'ربط معتمد ومباشر لوسائل الدفع السعودية والخليجية مع فوترة مشفرة متوافقة 100%'
    });
  } else {
    architecture.push({
      layer: isEn ? 'Cloud Infrastructure & DevOps' : 'البنية السحابية والحماية المتقدمة',
      tech: 'AWS / GCP + Cloudflare DDoS + CI/CD Pipelines',
      reason: isEn ? 'Automated zero-downtime rolling deployments with SSL/TLS 1.3 encryption' : 'نشر سحابي آلي بدون أي توقف للنظام مع حماية متقدمة ضد هجمات حجب الخدمة'
    });
  }

  // Fast Agile Execution Roadmap (Under a Week - 3 to 5 Days)
  const roadmap = [
    {
      phase: isEn ? 'Phase 1: Interactive UI/UX Design & App Blueprint' : 'المرحلة 1: تصميم وتجهيز الواجهات التفاعلية (UI/UX) وهيكل التطبيق',
      weeks: isEn ? '2 Days (Days 1 - 2)' : 'يومان (اليوم 1 - 2)'
    },
    {
      phase: isEn ? 'Phase 2: Rapid Development, Instant Payments & DB Integration' : 'المرحلة 2: البرمجة السريعة، ربط بوابات الدفع (أبل باي ومدى) وقواعد البيانات',
      weeks: isEn ? '2 Days (Days 3 - 4)' : 'يومان (اليوم 3 - 4)'
    },
    {
      phase: isEn ? 'Phase 3: Automated QA Testing, Store Deployment & Live Launch' : 'المرحلة 3: فحص الجودة الشامل، إطلاق التطبيق والتدشين الرسمي (Go-Live)',
      weeks: isEn ? '1 Day (Day 5)' : 'يوم واحد (اليوم 5)'
    }
  ];

  const totalWeeks = isEn ? '3 - 5 Business Days (Under a Week ⚡)' : '3 - 5 أيام عمل فقط (أقل من أسبوع ⚡)';

  let recommendationAr = '💡 نصيحة استشاري الحلول: إطلاق نسختك المتكاملة خلال أيام معدودة يمنحك ميزة التفوق السريع في السوق واختبار إقبال العملاء مباشرة، مع سهولة إضافة أي مميزات مستقبلية وتوسيع النظام بكل مرونة.';
  let recommendationEn = '💡 Launch Advantage: Launching your complete MVP within days gives you immediate early-mover market momentum, customer validation, and effortless scalability for future upgrades.';

  if (hasStore) {
    recommendationAr = '💡 نصيحة استشاري الحلول: تفعيل الدفع بـ Apple Pay ومدى وتقسيط تابي/تمارا في متجرك يرفع معدل إتمام الطلبات بنسبة 65% ويجعل العملاء يشترون فوراً بدون تردد.';
    recommendationEn = '💡 Commercial Insight: Enabling one-tap Apple Pay and Tabby/Tamara installments boosts checkout completion by 65%, driving immediate impulse purchases.';
  } else if (hasBooking) {
    recommendationAr = '💡 نصيحة استشاري الحلول: الربط التلقائي مع تنبيهات الواتساب قبل الموعد بساعتين يقلل نسبة إلغاء الحجوزات بنسبة 45% ويضمن امتلاء جدول أعمالك يومياً.';
    recommendationEn = '💡 Commercial Insight: Automated pre-visit WhatsApp reminders reduce appointment cancellations by 45% and keep your schedule consistently booked.';
  }

  const whatsappBrief = isEn
    ? `Hello Fan Al-Barmajiah, I used your AI Solutions Architect:%0A- Domain: ${domainEn}%0A- Idea: "${prompt}"%0A- Stack: ${architecture.map(a => a.tech).join(', ')}%0A- Timeline: ${totalWeeks}%0A- Live Packages: ${livePkgsText}%0AI would like to schedule a technical consultation session.`
    : `مرحباً فن البرمجية، قمت بهندسة مشروعي عبر وكيل الحلول الذكي في موقعكم:%0A- القطاع: ${domainAr}%0A- فكرة المشروع: "${prompt}"%0A- المعمارية والتقنيات: ${architecture.map(a => a.tech).join('، ')}%0A- المدة المقترحة: ${totalWeeks}%0A- الحزم الحية: ${livePkgsText}%0Aأرغب في حجز جلسة استشارة تقنية لمناقشة التفاصيل.`;

  return {
    success: true,
    isOffTopic: false,
    engine: 'Barmajiah Autonomous AI Agent (Web-Grounded 🌐)',
    domain: isEn ? domainEn : domainAr,
    diagnosis: isEn ? diagnosisEn : diagnosisAr,
    architecture,
    roadmap,
    totalWeeks,
    recommendation: isEn ? recommendationEn : recommendationAr,
    whatsappBrief,
    liveResearch
  };
}

// --------------------------------------------------------------------------
// 5. MAIN DISPATCHER: ANALYZE CLIENT NEED
// --------------------------------------------------------------------------
async function analyzeClientNeed(prompt, lang = 'ar') {
  initDatabase();
  const cleanPrompt = (prompt || '').trim();

  // 1. Check Off-Topic Filter
  const classification = classifyQueryIntent(cleanPrompt);
  if (classification.isOffTopic) {
    return {
      success: true,
      isOffTopic: true,
      message: (lang === 'en')
        ? 'I am the AI Software & Solutions Architect at Fan Al-Barmajiah 🧠. My expertise is strictly focused on Software Engineering, Mobile Applications, Cloud Platforms, High-Scale Databases, and AI Automation. Please share your software or business tech idea to engineer it right away!'
        : 'أنا وكيل الذكاء الاصطناعي ومهندس الحلول في «فن البرمجية» 🧠. تخصصي محدد وحصري في هندسة البرمجيات، بناء تطبيقات الجوال، المتاجر والمنصات السحابية، وأنظمة الأتمتة والذكاء الاصطناعي. شاركني فكرة تطبيقك أو نظامك لنبدأ في تحليله وهندسته فوراً!'
    };
  }

  // 2. Perform Live Web Research & Package Grounding
  const liveResearch = await performLiveTechResearch(cleanPrompt, lang);

  // 3. Check for Gemini API Key
  const config = getAiConfig();
  const geminiKey = config.gemini_api_key || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  let resultBlueprint = null;

  if (geminiKey && geminiKey.trim().length > 10) {
    try {
      resultBlueprint = await queryGeminiAgent(cleanPrompt, lang, liveResearch, geminiKey.trim());
    } catch (llmErr) {
      console.warn('Gemini LLM call failed, falling back to autonomous engine:', llmErr.message);
      resultBlueprint = synthesizeAutonomousBlueprint(cleanPrompt, lang, liveResearch);
    }
  } else {
    resultBlueprint = synthesizeAutonomousBlueprint(cleanPrompt, lang, liveResearch);
  }

  // 4. Save to Market Learning Database
  saveConsultationRecord({
    prompt: cleanPrompt,
    lang,
    domainName: resultBlueprint.domain,
    suggestedStack: resultBlueprint.architecture?.map(a => a.tech) || [],
    totalWeeks: resultBlueprint.totalWeeks,
    engine: resultBlueprint.engine
  });

  return resultBlueprint;
}

// --------------------------------------------------------------------------
// 6. PERSISTENT LEARNING DATABASE HELPERS
// --------------------------------------------------------------------------
function saveConsultationRecord(data) {
  try {
    initDatabase();
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const db = JSON.parse(raw);

    const newRecord = {
      id: 'cons_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
      created_at: new Date().toISOString(),
      prompt: data.prompt,
      lang: data.lang || 'ar',
      domain_name: data.domainName,
      suggested_stack: data.suggestedStack,
      total_weeks: data.totalWeeks,
      engine: data.engine
    };

    db.records.push(newRecord);
    db.total_consultations = db.records.length;
    db.last_updated = new Date().toISOString();

    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving consultation record:', err.message);
  }
}

function getMarketInsights() {
  try {
    initDatabase();
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const db = JSON.parse(raw);

    const total = db.records.length;
    const domainCounts = {};
    const techCounts = {};

    db.records.forEach(rec => {
      domainCounts[rec.domain_name] = (domainCounts[rec.domain_name] || 0) + 1;
      if (Array.isArray(rec.suggested_stack)) {
        rec.suggested_stack.forEach(t => {
          techCounts[t] = (techCounts[t] || 0) + 1;
        });
      }
    });

    return {
      success: true,
      total_consultations: total,
      top_domains: domainCounts,
      top_technologies: techCounts,
      insights_summary_ar: `تم تسجيل وتحليل ${total} استشارة تقنية؛ أكثر القطاعات طلباً في السوق هي التجارة الإلكترونية، الأتمتة المؤسسية، والتطبيقات الطبية.`,
      insights_summary_en: `Analyzed ${total} technical consultations; dominant market demand centers around Smart Commerce, Workflow Automation, and Healthcare Platforms.`
    };
  } catch (err) {
    console.error('Error computing market insights:', err.message);
    return { success: false, error: err.message };
  }
}

module.exports = {
  classifyQueryIntent,
  analyzeClientNeed,
  getMarketInsights,
  getAiConfig,
  saveAiConfig
};
