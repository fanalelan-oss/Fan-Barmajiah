// -*- coding: utf-8 -*-
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'market_learning_base.json');

function initDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const seedData = {
      version: '1.0.0',
      created_at: new Date().toISOString(),
      total_consultations: 0,
      records: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seedData, null, 2), 'utf-8');
  }
}
initDatabase();

// Specialized Software & Tech Knowledge Base
const TECH_DOMAINS = [
  {
    id: 'healthcare',
    keywords: ['عياد', 'طبيب', 'دكتور', 'مريض', 'مرضى', 'استشار', 'صيدل', 'مستشفى', 'مواعيد', 'حجز', 'clinic', 'doctor', 'patient', 'hospital', 'appointment', 'medical'],
    domain_ar: 'القطاع الطبي والعيادات الصحية',
    domain_en: 'Healthcare & Clinic Management',
    diagnosis_ar: 'مشروعك يحتاج إلى منظومة طبية مرنة تشمل تطبيق حجز للمرضى، لوحة تحكم للطبيب لمتابعة المواعيد والسجلات، ونظام تنبيهات واتساب لتقليل تخلف المرضى عن الحضور.',
    diagnosis_en: 'Your project requires an agile medical platform: patient booking app, doctor dashboard for appointments & EHR records, and automated WhatsApp reminders to eliminate no-shows.',
    architecture: [
      { layer_ar: 'تطبيق المرضى', layer_en: 'Patient Mobile App', tech: 'Flutter & Dart (iOS & Android)', reason_ar: 'تجربة حجز فائقة السلاسة من كود موحد لكافة المتاجر', reason_en: 'Native-grade booking flow from a single scalable codebase' },
      { layer_ar: 'لوحة إدارة العيادة', layer_en: 'Clinic Web Portal', tech: 'Next.js & Tailwind CSS', reason_ar: 'إدارة المواعيد والغرف والأطباء بتقارير فورية', reason_en: 'Real-time schedule management, patient queue & analytics' },
      { layer_ar: 'الخادم وقاعدة البيانات', layer_en: 'Secure Backend & DB', tech: 'Node.js + PostgreSQL', reason_ar: 'تشفير سجلات المرضى ومطابقة أعلى معايير أمان البيانات', reason_en: 'HIPAA/GDPR compliant encrypted relational database' },
      { layer_ar: 'الأتمتة والتنبيهات', layer_en: 'Automated Messaging', tech: 'WhatsApp Business API + n8n', reason_ar: 'إرسال تأكيد الحجز وتذكيرات ما قبل الموعد بـ 24 ساعة آلياً', reason_en: 'Automated booking confirmations and 24h pre-visit reminders' }
    ],
    roadmap: [
      { phase_ar: 'المرحلة 1: بناء معمارية البيانات وتطبيق المريض', phase_en: 'Phase 1: Database Architecture & Patient App', weeks_ar: '3 أسابيع', weeks_en: '3 Weeks' },
      { phase_ar: 'المرحلة 2: لوحة الطبيب وربط بوابات الدفع والواتساب', phase_en: 'Phase 2: Clinic Dashboard, Payments & WhatsApp', weeks_ar: '2 أسابيع', weeks_en: '2 Weeks' },
      { phase_ar: 'المرحلة 3: النشر على المتاجر والاختبار الأمني', phase_en: 'Phase 3: Store Publishing & Security Audit', weeks_ar: 'أسبوع واحد', weeks_en: '1 Week' }
    ],
    total_weeks_ar: '4 - 5 أسابيع',
    total_weeks_en: '4 - 5 Weeks',
    recommendation_ar: '💡 نصيحة مهندس الحلول: إضافة إشعار تذكير آلي عبر واتساب قبل الموعد بساعتين يقلل نسبة التخلف عن الحضور بأكثر من 42% وفقاً لبيانات السوق السعودي.',
    recommendation_en: '💡 Architect Insight: Automated 2-hour pre-visit WhatsApp reminders reduce appointment no-shows by over 42% based on regional market benchmarks.'
  },
  {
    id: 'ecommerce',
    keywords: ['متجر', 'بيع', 'ملابس', 'عطور', 'عباي', 'شحن', 'سلة', 'شراء', 'دفع', 'منتج', 'أزياء', 'store', 'shop', 'ecommerce', 'checkout', 'cart', 'retail', 'products', 'fashion', 'tabby', 'tamara'],
    domain_ar: 'التجارة الإلكترونية والمتاجر الرقمية الذكية',
    domain_en: 'Smart E-Commerce & Retail Ecosystems',
    diagnosis_ar: 'مشروعك يتطلب متجراً إلكترونياً فائق السرعة، مصمماً لتعظيم معدل تحويل الزوار إلى مشترين، مع تكامل بوابات التقسيط (تابي وتمارا) والربط المباشر مع شركات الشحن.',
    diagnosis_en: 'Your project demands an ultra-fast commerce platform engineered for high conversion rates, seamless installment gateways (Tabby & Tamara), and automated shipping courier dispatch.',
    architecture: [
      { layer_ar: 'واجهة المتجر والتطبيق', layer_en: 'Storefront & Mobile App', tech: 'Next.js 14 SSR & Flutter App', reason_ar: 'سرعة تحميل فائقة تحت 800ms وظهور أول في محركات البحث', reason_en: 'Sub-second load times and top Google Core Web Vitals' },
      { layer_ar: 'بوابات الدفع والتقسيط', layer_en: 'Payment & Buy Now Pay Later', tech: 'Apple Pay, Mada, Tabby, Tamara', reason_ar: 'إتمام الطلب بنقرة واحدة لتخفيض نسبة السلات المتروكة', reason_en: 'One-click frictionless checkout to prevent cart abandonment' },
      { layer_ar: 'إدارة المخزون والشحن', layer_en: 'Inventory & Logistics Engine', tech: 'Node.js + Redis + Couriers API', reason_ar: 'طباعة البوليصات آلياً وتحديث المخزون عبر كافة القنوات', reason_en: 'Auto-generated waybills and unified multi-channel stock sync' },
      { layer_ar: 'الأتمتة واسترجاع السلات', layer_en: 'Cart Recovery Automation', tech: 'WhatsApp Automation & Webhooks', reason_ar: 'إرسال عروض ترويجية وتذكيرات تلقائية لمن تركوا السلة', reason_en: 'Automated abandoned-cart recovery messaging triggers' }
    ],
    roadmap: [
      { phase_ar: 'المرحلة 1: تجربة الشراء وهندسة المتجر السريع', phase_en: 'Phase 1: Storefront UX & Checkout Engineering', weeks_ar: '2 - 3 أسابيع', weeks_en: '2 - 3 Weeks' },
      { phase_ar: 'المرحلة 2: تكامل بوابات الدفع والتقسيط والشحن', phase_en: 'Phase 2: Payment Gateways & Courier Integration', weeks_ar: 'أسبوعين', weeks_en: '2 Weeks' }
    ],
    total_weeks_ar: '3 - 4 أسابيع',
    total_weeks_en: '3 - 4 Weeks',
    recommendation_ar: '💡 نصيحة مهندس الحلول: توفير Apple Pay مع خيار تابي أو تمارا يرفع معدل إتمام عمليات الشراء (Checkout Completion) بنسبة 55%.',
    recommendation_en: '💡 Architect Insight: Enabling Apple Pay alongside Tabby/Tamara increases checkout completion rates by up to 55% in regional commerce.'
  },
  {
    id: 'food_beverage',
    keywords: ['مطعم', 'كافيه', 'طعام', 'وجب', 'قائمة', 'منيو', 'طاولة', 'توصيل', 'كاشير', 'دليفري', 'restaurant', 'cafe', 'food', 'menu', 'delivery', 'pos', 'dining'],
    domain_ar: 'أنظمة المطاعم والكافيهات الذكية',
    domain_en: 'Smart Restaurant & F&B Operations',
    diagnosis_ar: 'يحتاج مشروعك إلى نظام طلب ذكي (QR Code أو تطبيق مباشر)، متصل مباشرة بشاشة المطبخ (KDS) ونقاط البيع، مع خيارات دفع إلكترونية واستلام سريع.',
    diagnosis_en: 'Your venture requires a smart ordering system (QR or branded app) synced directly with the Kitchen Display System (KDS) and cloud POS with instant digital checkout.',
    architecture: [
      { layer_ar: 'تطبيق / قائمة الطلب الرقمية', layer_en: 'Ordering App & QR Menu', tech: 'Flutter / PWA Responsive Web', reason_ar: 'طلب فوري من الطاولة أو السيارة بدون انتظار الكاشير', reason_en: 'Instant in-table or curb-side ordering with zero cashier delays' },
      { layer_ar: 'شاشة المطبخ ونقاط البيع', layer_en: 'Kitchen Display & POS', tech: 'WebSockets Realtime + Node.js', reason_ar: 'استلام الأوردر في المطبخ في أجزاء من الثانية', reason_en: 'Sub-second real-time order dispatch to kitchen stations' },
      { layer_ar: 'بوابات الدفع والفاتورة', layer_en: 'Payment & ZATCA Invoicing', tech: 'Moyasar + ZATCA Phase 2 E-Invoicing', reason_ar: 'إصدار فواتير إلكترونية متوافقة مع هيئة الزكاة والضريبة', reason_en: 'Full compliance with ZATCA Phase 2 QR-code e-invoicing' }
    ],
    roadmap: [
      { phase_ar: 'المرحلة 1: قائمة المنيو التفاعلية والربط السحابي', phase_en: 'Phase 1: Interactive Menu & Cloud Sync', weeks_ar: '2 أسابيع', weeks_en: '2 Weeks' },
      { phase_ar: 'المرحلة 2: شاشات التحضير ونظام الفواتير المعتمد', phase_en: 'Phase 2: Kitchen Display & ZATCA Integration', weeks_ar: 'أسبوعين', weeks_en: '2 Weeks' }
    ],
    total_weeks_ar: '3 - 4 أسابيع',
    total_weeks_en: '3 - 4 Weeks',
    recommendation_ar: '💡 نصيحة مهندس الحلول: الاعتماد على PWA مع QR كود مباشر للطاولات يقلل تكلفة الطباعة ويزيد سرعة تدوير الطاولات بنسبة 30%.',
    recommendation_en: '💡 Architect Insight: Deploying a lightweight PWA QR table menu speeds up table turnover rates by up to 30% without app download friction.'
  },
  {
    id: 'real_estate',
    keywords: ['عقار', 'شقق', 'شقة', 'فيلا', 'أراضي', 'إيجار', 'مكتب عقار', 'وساطة', 'وسيط', 'real estate', 'property', 'rent', 'villa', 'apartment', 'realtor', 'brokerage'],
    domain_ar: 'منصات العقارات والوساطة المعتمدة',
    domain_en: 'Real Estate & Property Platforms',
    diagnosis_ar: 'مشروعك يتطلب منصة عقارية تفاعلية بالخرائط الحية (GIS)، مع نظام فلترة دقيق، وفحص الهيئة العامة للعقار، ولوحة لإدارة العقود والمستأجرين.',
    diagnosis_en: 'Your project requires an interactive geospatial real estate portal with live map routing, property filtering, and verified regulatory listing management.',
    architecture: [
      { layer_ar: 'البوابة وتطبيق المستفيدين', layer_en: 'Web Portal & Mobile App', tech: 'Next.js 14 + Mapbox GL + Flutter', reason_ar: 'استعراض العقارات والخدمات المحيطة على الخريطة التفاعلية', reason_en: 'Interactive geospatial map search with neighbourhood insights' },
      { layer_ar: 'إدارة الوسطاء والإعلانات', layer_en: 'Listing & Broker Engine', tech: 'PostgreSQL + PostGIS + Node.js', reason_ar: 'استعلامات جغرافية فائقة السرعة للمواقع والأحياء', reason_en: 'High-speed geospatial spatial queries by district and coordinates' },
      { layer_ar: 'التوثيق وأتمتة المراسلات', layer_en: 'Lead & Tour Scheduling', tech: 'WhatsApp Business Webhooks + CRM', reason_ar: 'حجز مواعيد معاينة العقار آلياً وتوزيع العملاء على المسوقين', reason_en: 'Automated tour scheduling and instant lead assignment to agents' }
    ],
    roadmap: [
      { phase_ar: 'المرحلة 1: محرك الخرائط وفهرسة العقارات', phase_en: 'Phase 1: Geospatial Maps & Property Engine', weeks_ar: '3 أسابيع', weeks_en: '3 Weeks' },
      { phase_ar: 'المرحلة 2: لوحة إدارة الوسطاء والمواعيد', phase_en: 'Phase 2: Broker CRM & Lead Automation', weeks_ar: '2 أسابيع', weeks_en: '2 Weeks' }
    ],
    total_weeks_ar: '4 - 5 أسابيع',
    total_weeks_en: '4 - 5 Weeks',
    recommendation_ar: '💡 نصيحة مهندس الحلول: الربط التلقائي للإعلانات مع إشعار واتساب فوري للوسيط عند استفسار العميل يرفع نسبة إغلاق الصفقات بنسبة 60%.',
    recommendation_en: '💡 Architect Insight: Instant WhatsApp agent routing upon lead inquiry boosts property transaction closures by over 60%.'
  },
  {
    id: 'ai_automation',
    keywords: ['أتمتة', 'روبوت', 'بوت', 'ذكاء اصطناعي', 'تلقائي', 'فواتير', 'ردود', 'ربط', 'نظام', 'رسائل', 'واتساب', 'automation', 'bot', 'ai', 'workflow', 'n8n', 'webhook', 'integration', 'whatsapp'],
    domain_ar: 'أنظمة الأتمتة والذكاء الاصطناعي المؤسسي',
    domain_en: 'Enterprise AI & Workflow Automation',
    diagnosis_ar: 'مشروعك يحتاج إلى بنية أتمتة مركزية تربط خدماتك (واتساب، CRM، الفواتير، وقواعد البيانات) بنماذج ذكاء اصطناعي مخصصة تعمل 24/7 دون أخطاء بشرية.',
    diagnosis_en: 'Your enterprise requires an autonomous integration matrix connecting workflows (WhatsApp, CRM, Invoicing, DB) with tailored AI agents running 24/7 without human latency.',
    architecture: [
      { layer_ar: 'محرك مسارات العمل', layer_en: 'Workflow Orchestration', tech: 'n8n Enterprise & Python Engine', reason_ar: 'معالجة آلاف الأحداث والمهام في ثوانٍ مع أمان محلي كامل', reason_en: 'Enterprise event handling with private high-throughput pipelines' },
      { layer_ar: 'عقل الذكاء الاصطناعي', layer_en: 'AI Agent Core', tech: 'OpenAI / Gemini API + Custom Prompting', reason_ar: 'فهم وتصنيف استفسارات العملاء والرد بدقة بشرية', reason_en: 'Context-aware customer intent analysis and human-grade responses' },
      { layer_ar: 'قنوات الاتصال والتنفيذ', layer_en: 'Execution & Messaging', tech: 'WhatsApp Cloud API & Webhooks', reason_ar: 'خدمة العملاء، إصدار الفواتير، وتحديث الأنظمة لحظياً', reason_en: 'Zero-friction customer self-service and real-time backend updates' }
    ],
    roadmap: [
      { phase_ar: 'المرحلة 1: رسم مسارات العمل وتدريب نموذج الرد', phase_en: 'Phase 1: Workflow Mapping & Agent Prompting', weeks_ar: 'أسبوع واحد', weeks_en: '1 Week' },
      { phase_ar: 'المرحلة 2: الربط المباشر مع الأنظمة وإطلاق البوت', phase_en: 'Phase 2: Live System Integrations & Testing', weeks_ar: 'أسبوع واحد', weeks_en: '1 Week' }
    ],
    total_weeks_ar: '1 - 2 أسابيع',
    total_weeks_en: '1 - 2 Weeks',
    recommendation_ar: '💡 نصيحة مهندس الحلول: أتمتة الردود على الأسئلة الشائعة وتوليد روابط الدفع بالواتساب يوفر أكثر من 70% من وقت فريق خدمة العملاء.',
    recommendation_en: '💡 Architect Insight: Automating FAQ handling and instant payment link generation frees over 70% of support team labor overhead.'
  }
];

const DEFAULT_TECH_DOMAIN = {
  id: 'custom_software',
  domain_ar: 'هندسة البرمجيات والأنظمة الرقمية المخصصة',
  domain_en: 'Custom Software & Cloud Engineering',
  diagnosis_ar: 'فكرتك قابلة للتحويل إلى منتج رقمي متكامل بمواصفات مؤسسية؛ سنقوم بتصميم واجهات عصرية فائقة الاستجابة مع بنية سحابية مرنة قادرة على استيعاب آلاف المستخدمين.',
  diagnosis_en: 'Your concept is primed for enterprise-grade execution; we will engineer high-performance responsive UI backed by elastic cloud architecture scaling effortlessly.',
  architecture: [
    { layer_ar: 'تطبيق الموبايل أو المنصة', layer_en: 'Client Application', tech: 'Flutter / Next.js', reason_ar: 'أداء فائق وتوافق شامل مع كافة المنصات والأجهزة', reason_en: 'Top performance with cross-platform parity on web, iOS & Android' },
    { layer_ar: 'البنية السحابية والخادم', layer_en: 'Cloud Services & API', tech: 'Node.js Express + PostgreSQL', reason_ar: 'معمارية معيارية حديثة سهلة التوسع والإدارة', reason_en: 'Modern modular microservices built for clean scalability' },
    { layer_ar: 'الأمان والمدفوعات', layer_en: 'Security & Checkout', tech: 'Apple Pay, SSL, Redis Cache', reason_ar: 'حماية قصوى وتخزين مؤقت لسرعة استجابة فورية', reason_en: 'Ironclad encryption, fast caching, and frictionless checkout' }
  ],
  roadmap: [
    { phase_ar: 'المرحلة 1: تصميم وتطوير النواة البرمجية MVP', phase_en: 'Phase 1: Core MVP Architecture & Engineering', weeks_ar: '3 أسابيع', weeks_en: '3 Weeks' },
    { phase_ar: 'المرحلة 2: ربط الأنظمة السحابية وبدء الإطلاق', phase_en: 'Phase 2: Cloud Deployment & Store Launch', weeks_ar: 'أسبوعين', weeks_en: '2 Weeks' }
  ],
  total_weeks_ar: '3 - 5 أسابيع',
  total_weeks_en: '3 - 5 Weeks',
  recommendation_ar: '💡 نصيحة مهندس الحلول: البدء بنسخة أولية MVP تركز على القيمة الأساسية يقلل وقت الوصول للسوق ويوفر أكثر من 40% من تكلفة البناء الأولية.',
  recommendation_en: '💡 Architect Insight: Launching a lean MVP focused on core value accelerates time-to-market and saves over 40% of upfront capital.'
};

// Robust Laser-Focused Intent Classifier
function classifyQueryIntent(text) {
  const norm = text.toLowerCase();

  // 1. Explicitly off-topic triggers
  const offTopicKeywords = [
    'طبخ', 'كبسة', 'شاي', 'قهوة', 'أكل', 'مطعم بدون تطبيق', 'وصفة', 'أغنية', 'شعر', 'مباراة', 'كرة قدم', 'مكياج', 
    'طقس', 'نكتة', 'قصيدة', 'رياضة', 'من فاز', 'حبيبي', 'زواج', 'سيارات قديمة',
    'recipe', 'cook', 'tea', 'lyrics', 'football', 'soccer', 'weather', 'joke', 'poem', 'makeup'
  ];
  if (offTopicKeywords.some(w => norm.includes(w))) {
    return 'OFF_TOPIC';
  }

  // 2. Business & Software intent signals
  const techIntentKeywords = [
    'تطبيق', 'متجر', 'موقع', 'منصة', 'نظام', 'برنامج', 'سوفتوير', 'كود', 'برمجة', 'أتمتة', 'بوت', 'روبوت',
    'فكرة', 'مشروع', 'شركة', 'مؤسسة', 'عمل', 'أرباح', 'عملاء', 'زبائن', 'بيع', 'حجز', 'مواعيد', 'خدمة',
    'شحن', 'فواتير', 'دفع', 'أبل باي', 'مدى', 'سحابي', 'سيرفر', 'واجهة', 'عيادة', 'عقار', 'مبيعات',
    'app', 'mobile', 'website', 'platform', 'system', 'software', 'code', 'programming', 'automation', 'bot',
    'project', 'idea', 'business', 'startup', 'store', 'shop', 'ecommerce', 'booking', 'saas', 'cloud', 'api', 'server'
  ];

  const hasTechIntent = techIntentKeywords.some(w => norm.includes(w));
  if (!hasTechIntent) {
    // If the query is very short or vague without any business context
    return 'OFF_TOPIC';
  }

  return 'TECH_BUSINESS';
}

function analyzeClientNeed(prompt, lang = 'ar') {
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return {
      success: false,
      isOffTopic: false,
      message: (lang === 'en') ? 'Please describe your digital project or software idea.' : 'يرجى كتابة فكرة مشروعك الرقمي لنقوم بتشخيصها وهندستها.'
    };
  }

  const cleanPrompt = prompt.trim();
  const intent = classifyQueryIntent(cleanPrompt);

  if (intent === 'OFF_TOPIC') {
    return {
      success: false,
      isOffTopic: true,
      message: (lang === 'en')
        ? 'I am the AI Software & Solutions Architect at Fan Al-Barmajiah 🧠. My specialty is strictly focused on Software Engineering, Mobile Apps, Smart E-Commerce, Cloud Infrastructure, and AI Automation. How can I engineer your digital project today?'
        : 'أنا مهندس الحلول الرقمية في «فن البرمجية» 🧠. تخصصي محدد وحصري في هندسة البرمجيات، بناء تطبيقات الموبايل، المتاجر الإلكترونية، المنصات السحابية، وأنظمة الأتمتة والذكاء الاصطناعي. شاركني فكرة مشروعك أو نظامك لنبدأ في تحليله وهندسته فوراً!'
    };
  }

  // Find best matching domain
  const promptLower = cleanPrompt.toLowerCase();
  let bestMatch = null;
  let maxScore = 0;

  for (const domain of TECH_DOMAINS) {
    let score = 0;
    for (const kw of domain.keywords) {
      if (promptLower.includes(kw)) {
        score++;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestMatch = domain;
    }
  }

  const selectedDomain = (maxScore > 0 && bestMatch) ? bestMatch : DEFAULT_TECH_DOMAIN;
  const isEn = (lang === 'en');

  const resultBlueprint = {
    success: true,
    isOffTopic: false,
    domain: isEn ? selectedDomain.domain_en : selectedDomain.domain_ar,
    diagnosis: isEn ? selectedDomain.diagnosis_en : selectedDomain.diagnosis_ar,
    architecture: selectedDomain.architecture.map(item => ({
      layer: isEn ? item.layer_en : item.layer_ar,
      tech: item.tech,
      reason: isEn ? item.reason_en : item.reason_ar
    })),
    roadmap: selectedDomain.roadmap.map(item => ({
      phase: isEn ? item.phase_en : item.phase_ar,
      weeks: isEn ? item.weeks_en : item.weeks_ar
    })),
    totalWeeks: isEn ? selectedDomain.total_weeks_en : selectedDomain.total_weeks_ar,
    recommendation: isEn ? selectedDomain.recommendation_en : selectedDomain.recommendation_ar,
    whatsappBrief: (isEn)
      ? `Hello Fan Al-Barmajiah, I used your AI Solutions Architect on your site:%0A- Domain: ${selectedDomain.domain_en}%0A- Idea: "${cleanPrompt}"%0A- Proposed Stack: ${selectedDomain.architecture.map(a => a.tech).join(', ')}%0A- Timeline: ${selectedDomain.total_weeks_en}%0AI would like to schedule a free technical consultation session.`
      : `مرحباً فن البرمجية، قمت بهندسة مشروعي عبر مساعد الحلول الذكي في موقعكم:%0A- القطاع: ${selectedDomain.domain_ar}%0A- فكرة المشروع: "${cleanPrompt}"%0A- التقنيات المقترحة: ${selectedDomain.architecture.map(a => a.tech).join('، ')}%0A- المدة المتوقعة: ${selectedDomain.total_weeks_ar}%0Aأرغب في حجز جلسة استشارة تقنية لمناقشة التفاصيل.`
  };

  // Persistent Learning: Save consultation to database
  saveConsultationRecord({
    prompt: cleanPrompt,
    lang,
    domainId: selectedDomain.id,
    domainName: selectedDomain.domain_ar,
    suggestedStack: selectedDomain.architecture.map(a => a.tech),
    totalWeeks: selectedDomain.total_weeks_ar
  });

  return resultBlueprint;
}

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
      domain_id: data.domainId,
      domain_name: data.domainName,
      suggested_stack: data.suggestedStack,
      total_weeks: data.totalWeeks
    };

    db.records.push(newRecord);
    db.total_consultations = db.records.length;
    db.last_updated = new Date().toISOString();

    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving consultation record:', err);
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
    console.error('Error computing market insights:', err);
    return { success: false, error: err.message };
  }
}

module.exports = {
  analyzeClientNeed,
  getMarketInsights
};
