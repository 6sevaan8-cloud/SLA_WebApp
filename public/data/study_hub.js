/**
 * AIS215 — Offline 150-Question Exam Study Hub
 * 12 Unit Blueprints, Arabic Explanations & 150 Exam-Firewall Practice Items
 */

export const STUDY_UNITS = [
  {
    "unit": "Unit 1",
    "exam": "Midterm",
    "sessions": "L01–L02",
    "title": "IoT Sensors, Control Towers & Digital Twins",
    "keyTerms": [
      "IoT",
      "RFID",
      "GPS",
      "eSIM",
      "Predictive Maintenance",
      "Smart Shelves",
      "Control Tower",
      "Digital Twin",
      "Warehouse Automation",
      "AGV",
      "End-to-End Visibility",
      "Data Silos"
    ],
    "summary": "IoT links smart sensors, networks (eSIM/5G), and analytics apps to stop spoilage and power Predictive Maintenance. Control Towers unite live siloed feeds onto one screen, while Digital Twins safely simulate virtual layout or route changes before spending real money."
  },
  {
    "unit": "Unit 2",
    "exam": "Midterm",
    "sessions": "L03",
    "title": "AI in Warehouses & Delivery Operations",
    "keyTerms": [
      "Demand Forecasting",
      "Route Optimization",
      "Computer Vision",
      "Warehouse Automation"
    ],
    "summary": "Demand Forecasting predicts stock needs from history and holidays; Computer Vision cameras inspect fast conveyors for defects (backed by a human QC bin check); Route Optimization cuts van delays and fuel using live traffic and weather."
  },
  {
    "unit": "Unit 3",
    "exam": "Midterm",
    "sessions": "L04–L05",
    "title": "Data Science in Plain English & Project Steps",
    "keyTerms": [
      "Structured Data",
      "Unstructured Data",
      "Data Wrangling",
      "EDA",
      "Feature Engineering"
    ],
    "summary": "Structured Data fits fixed rows/columns (CSV/SQL), while Unstructured Data covers emails, PDFs, photos, and voice notes. Clean projects follow 5 steps: Business Question → Gather Data → Data Wrangling (fix blanks/duplicates) → EDA & Feature Engineering → Model, guided by floor experts."
  },
  {
    "unit": "Unit 4",
    "exam": "Midterm",
    "sessions": "L06–L07",
    "title": "Supply Chain Numbers, Probability & Visual Tools",
    "keyTerms": [
      "Median",
      "Standard Deviation",
      "Pandas",
      "Matplotlib",
      "Scikit-learn"
    ],
    "summary": "Median resists distortion from single extreme delay outliers; Low Standard Deviation proves steady reliable lead times. Valid probabilities stay strictly between 0 and 1. Conceptually: Pandas cleans tables, Matplotlib draws visual charts, and Scikit-learn runs ML."
  },
  {
    "unit": "Unit 5",
    "exam": "Midterm",
    "sessions": "L08",
    "title": "How No-Code Automation Thinks",
    "keyTerms": [
      "Boolean",
      "Loop",
      "API"
    ],
    "summary": "Automation runs on clear Triggers, Loops (repeating checks across rows), Boolean True/False If-Else conditions, and APIs (bridges letting software apps exchange live data)—always guarding against blank/corrupted cells!"
  },
  {
    "unit": "Unit 6",
    "exam": "Midterm",
    "sessions": "L09–L10",
    "title": "Machine Learning, Generative AI & Safe Ethics",
    "keyTerms": [
      "Supervised Learning",
      "Unsupervised Learning",
      "Generative AI",
      "Data Poisoning",
      "Encryption"
    ],
    "summary": "Supervised Learning learns from labeled pairs (Regression = numbers, Classification = labels); Unsupervised Clustering groups unlabeled data; Generative AI drafts/summarizes text. Defend systems with Encryption, Data Poisoning upload checks, bias audits, and Human-in-the-Loop review."
  },
  {
    "unit": "Unit 7",
    "exam": "Final",
    "sessions": "L11–L12",
    "title": "Prompt Engineering & Supply Chain Techniques",
    "keyTerms": [
      "Prompt Engineering",
      "Role Persona",
      "Iterative Refinement",
      "Zero-Shot Prompting",
      "Few-Shot Prompting",
      "Chain-of-Thought",
      "Task Breakdown"
    ],
    "summary": "Build clear prompts with Role Persona + Specific Safe Context + Output Format, then polish via Iterative Refinement. Match Zero-Shot to simple asks, Few-Shot (2–3 examples) to exact company formats, Chain-of-Thought to step-by-step logic/math, and Task Breakdown to multi-part audits."
  },
  {
    "unit": "Unit 8",
    "exam": "Final",
    "sessions": "L13–L14",
    "title": "RPA Software Bots & No-Code Platforms",
    "keyTerms": [
      "RPA",
      "Software Bot"
    ],
    "summary": "RPA Software Bots mimic screen clicks and typing across office apps (never physical lifting!). Use visual no-code drag-and-drop Trigger → Condition → Action blocks, test on safe sandbox dummy rows first, log audit trails, and route unstructured/high-SAR exceptions to humans."
  },
  {
    "unit": "Unit 9",
    "exam": "Final",
    "sessions": "L15",
    "title": "End-to-End Automated Workflows",
    "keyTerms": [
      "API",
      "End-to-End Visibility"
    ],
    "summary": "Clean Before You Automate: eliminate duplicate manual handoffs first, connect order-to-delivery apps via stable direct APIs where available, and build timeout queues plus manager credit/safety gates."
  },
  {
    "unit": "Unit 10",
    "exam": "Final",
    "sessions": "L16",
    "title": "ETL Pipelines, BI Dashboards & Smart Alerts",
    "keyTerms": [
      "Structured Data",
      "Control Tower"
    ],
    "summary": "ETL Extracts data from source systems, Transforms it (standardizing °C/SAR units and removing duplicates), and Loads it into focused 4–6 KPI BI dashboards that fire alerts ONLY on threshold breaches to prevent alert fatigue."
  },
  {
    "unit": "Unit 11",
    "exam": "Final",
    "sessions": "L17",
    "title": "Intelligent AI Demand Forecasting",
    "keyTerms": [
      "Demand Forecasting"
    ],
    "summary": "Keep simple averages for flat everyday supplies, but deploy Intelligent AI Forecasting for seasonal/Ramadan/promo SKUs by blending sales history with holiday, weather, and lead-time signals—backed by human planner overrides for sudden shocks."
  },
  {
    "unit": "Unit 12",
    "exam": "Final",
    "sessions": "L18",
    "title": "Digital Transformation (People + Process + Tech)",
    "keyTerms": [
      "Data Silos",
      "Encryption"
    ],
    "summary": "Successful Digital Transformation unites People (hands-on training & floor champions), Process (breaking Data Silos & simplifying steps), and Technology—starting with a measured small Pilot before scaling across depots."
  }
];

export const OFFLINE_UNIT_AR = {
  "Unit 1": "الوحدة ١ (إنترنت الأشياء وبرج التحكم والتوأم الرقمي): يربط إنترنت الأشياء الحساسات الذكية بالشبكة (مثل eSIM) وتطبيقات التنبيه المبكر. برج التحكم يراقب العمليات الحية اليوم على شاشة واحدة، بينما التوأم الرقمي نسخة افتراضية لتجربة التغييرات قبل تنفيذها.",
  "Unit 2": "الوحدة ٢ (الذكاء الاصطناعي في المستودعات والتوصيل): توقع الطلب يمنع نفاد المخزون قبل المواسم، وتحسين المسارات يوفر الوقود، وكاميرات الرؤية الحاسوبية تكشف الكراتين التالفة، وعربات AGV تنقل البضائع تلقائياً.",
  "Unit 3": "الوحدة ٣ (علم البيانات ومراحل مشروع البيانات): يجمع علم البيانات بين الرياضيات والحاسوب والخبرة اللوجستية. البيانات المهيكلة جداول منظمة (Excel/CSV)، وغير المهيكلة صور وصوت وإيميلات. ابدأ دائماً بتحديد المشكلة ثم الجمع والتنظيف قبل التحليل.",
  "Unit 4": "الوحدة ٤ (الأرقام اليومية والاحتمالات وأدوات البيانات): استخدم الوسيط (Median) عند وجود قيمة متطرفة بدل المتوسط (Mean)، والانحراف المعياري الأصغر يعني مورّداً أكثر ثباتاً. الاحتمال دائماً بين ٠ و١. Pandas تنظف الجداول وMatplotlib ترسم المخططات.",
  "Unit 5": "الوحدة ٥ (منطق الأتمتة بدون برمجة): المتغير المنطقي (Boolean) يحمل صح/خطأ فقط، وقاعدة If/Else تتخذ القرار تلقائياً، والتكرار (Loop) يفحص مئات صفوف CSV في ثوانٍ مع إيقاف الصفوف الناقصة للمراجعة البشرية.",
  "Unit 6": "الوحدة ٦ (تعلّم الآلة والذكاء التوليدي والأخلاقيات): التعلّم الخاضع للإشراف يستخدم سجلات مُصنَّفة، وغير الخاضع يكتشف مجموعات مخفية، والذكاء التوليدي يكتب نصوصاً جديدة. احمِ البيانات بالتشفير وراجع القرارات الحساسة بشرياً لمنع التحيز.",
  "Unit 7": "الوحدة ٧ (كتابة أوامر الذكاء الاصطناعي وتقنياتها): الأمر الواضح يضم الدور (Role) + السياق (Context) + الشكل (Format). استخدم Few-Shot (أمثلة) للجداول الدقيقة، والتفكير خطوة بخطوة للحسابات والمقارنات.",
  "Unit 8": "الوحدة ٨ (روبوتات RPA البرمجية والأدوات بدون كود): روبوتات RPA برامج تعمل داخل شاشات الحاسوب ٢٤/٧ لنسخ الفواتير بدقة وليست أذرعاً حديدية. أدوات مثل Power Automate وUiPath تعمل بالسحب والإفلات مع بوابة موافقة بشرية.",
  "Unit 9": "الوحدة ٩ (سير العمل المؤتمت الشامل): ارسم العملية الحالية (As-Is) واحذف الهدر أولاً قبل الأتمتة، ثم ابنِ تدفقاً نظيفاً (محفّز ← شرط ← إجراء) باستخدام API للتطبيقات الحديثة وRPA للشاشات القديمة.",
  "Unit 10": "الوحدة ١٠ (لوحات ذكاء الأعمال BI والتنبيهات الآلية): الترتيب الصارم لـ ETL هو: استخراج (Extract) ← تحويل وتنظيف (Transform) ← تحميل (Load) للسحابة، ثم عرض لوحات Power BI/Tableau وتفعيل تنبيهات انخفاض المخزون.",
  "Unit 11": "الوحدة ١١ (التنبؤ الذكي بالطلب): المتوسطات البسيطة تفشل مع المنتجات الجديدة وموجات الطلب الموسمية؛ بينما التنبؤ الذكي بالذكاء الاصطناعي يدمج الطقس والمواسم والعروض والمنتجات المشابهة.",
  "Unit 12": "الوحدة ١٢ (التحول الرقمي): شراء البرامج وحدَه لا يكفي أبداً؛ التحول الرقمي الحقيقي يوحّد التكنولوجيا + تدريب الأفراد + تبسيط العمليات لتحقيق المرونة (Agility) والقدرة على التعافي (Resilience)."
};

export const PRACTICE_150Q = [
  {
    "id": "M-MCQ-01",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 15",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which three core parts work together inside a supply chain IoT tracking system?",
    "options": [
      "Barcodes, local printers, and paper clipboards",
      "Servers, office desks, and landline phones",
      "Sensors, network links, and analytics apps",
      "Cameras, radio towers, and fuel receipts"
    ],
    "answer": 2,
    "coaching": "An IoT tracking system needs sensors to collect data, a network to send it, and analytics apps to trigger action."
  },
  {
    "id": "M-MCQ-02",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 16",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A chilled truck carries dates across the Saudi border. Why does a roaming eSIM help?",
    "options": [
      "It lowers diesel fuel use on highway trips",
      "It encrypts customs forms inside the cab",
      "It cools reefers when power plugs fail",
      "It keeps live data linked across networks"
    ],
    "answer": 3,
    "coaching": "A roaming eSIM switches mobile carriers automatically across borders so cold-chain temperature and GPS updates never stop."
  },
  {
    "id": "M-MCQ-03",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 16",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Vibration sensors on a sorter motor warn staff three days before failure. What approach is this?",
    "options": [
      "Reactive repair after an equipment stop",
      "Predictive maintenance with early alerts",
      "Preventive checks on fixed weekly dates",
      "Scheduled swaps by outside technicians"
    ],
    "answer": 1,
    "coaching": "Predictive maintenance uses live sensor signals to catch wear early so teams fix motors before they break down."
  },
  {
    "id": "M-MCQ-04",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 17",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A Riyadh grocery depot uses smart shelves that sense low stock. How does this help staff?",
    "options": [
      "It flags low items for early restocking",
      "It locks aisle gates during busy hours",
      "It adjusts shelf height for heavy crates",
      "It prints price tags for returned goods"
    ],
    "answer": 0,
    "coaching": "Smart shelves track real-time stock weight or counts and send alerts before fast-moving items run out."
  },
  {
    "id": "M-MCQ-05",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 18",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which description best explains a supply chain Control Tower in simple terms?",
    "options": [
      "A backup archive for past invoice files",
      "A warehouse dock booking paper logbook",
      "A central view showing live supply data",
      "A local scanner counting empty pallets"
    ],
    "answer": 2,
    "coaching": "A control tower brings live shipment, stock, and risk data onto one screen so planners spot disruptions quickly."
  },
  {
    "id": "M-MCQ-06",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 20",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A manager tests two packing-aisle layouts on a virtual copy before moving racks. Which tool is this?",
    "options": [
      "A digital twin model of the site",
      "A supplier portal for freight quotes",
      "A barcode audit of returned cartons",
      "A control tower for port gate delays"
    ],
    "answer": 0,
    "coaching": "A digital twin creates a virtual replica of a facility so teams can test layout changes safely before moving real equipment."
  },
  {
    "id": "M-MCQ-07",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 21",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why do planners test a new hub route in a digital twin before live launch?",
    "options": [
      "It removes all fuel costs on highways",
      "It skips the need for historical logs",
      "It ends carrier contracts without notice",
      "It spots delays without risking cargo"
    ],
    "answer": 3,
    "coaching": "Simulating route changes in a digital twin exposes bottlenecks early without disrupting real customer shipments."
  },
  {
    "id": "M-MCQ-08",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 15",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "A depot places heat sensors on pallets but skips network links and alerts. What fails?",
    "options": [
      "Pallet frames bend inside cold trucks",
      "Sensor readings never reach live teams",
      "Forklift batteries drain twice as fast",
      "Barcode labels fade during rainy trips"
    ],
    "answer": 1,
    "coaching": "Without connectivity and alert software, raw sensor data stays stuck on the pallet and cannot warn staff about spoilage."
  },
  {
    "id": "M-MCQ-09",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "p. 19",
    "clo": "CLO 2.1",
    "inference": "L3",
    "stem": "A Jeddah control tower shows a ship delayed six hours with trucks waiting. What comes next?",
    "options": [
      "Cancel incoming shipments for the week",
      "Clear waiting trucks at earlier gates",
      "Shift truck slots to cut gate waits",
      "Hold port cranes until tomorrow morning"
    ],
    "answer": 2,
    "coaching": "Live visibility lets dispatchers reschedule truck arrival slots to avoid idle queues and port gate congestion."
  },
  {
    "id": "M-MCQ-10",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 33",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Why do beverage planners run AI demand forecasts before peak summer months?",
    "options": [
      "To order right stock before demand jumps",
      "To track real-time container heat levels",
      "To detect dented cans on packing belts",
      "To grade supplier invoices for accuracy"
    ],
    "answer": 0,
    "coaching": "AI demand forecasting combines past sales and seasonal trends so planners stock enough goods before demand surges."
  },
  {
    "id": "M-MCQ-11",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 34",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Heavy traffic blocks the Riyadh ring road at noon. How does AI route optimization help?",
    "options": [
      "It lowers highway tolls during midday",
      "It picks faster paths from live data",
      "It schedules annual van brake checks",
      "It books fuel stops at depot yards"
    ],
    "answer": 1,
    "coaching": "AI route optimization reads live traffic and stop windows to guide delivery vans onto faster paths."
  },
  {
    "id": "M-MCQ-12",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 35",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Cameras above a fast packing belt flag dented cans automatically. Which AI field powers this?",
    "options": [
      "Voice chat answering tracking calls",
      "Demand planning for summer sales",
      "Supplier scoring for late orders",
      "Computer vision checking box images"
    ],
    "answer": 3,
    "coaching": "Computer vision analyzes camera images or video in real time to detect dents, leaks, or wrong labels."
  },
  {
    "id": "M-MCQ-13",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 34",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A buyer ranks five parts vendors by on-time rates and defects. Which AI use is this?",
    "options": [
      "Dynamic pricing for peak-day freight",
      "Chatbot triage for missing deliveries",
      "Supplier risk and reliability scoring",
      "Demand forecasting for seasonal goods"
    ],
    "answer": 2,
    "coaching": "Supplier scoring blends delivery speed and defect history so buyers catch unreliable vendors before orders stall."
  },
  {
    "id": "M-MCQ-14",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 36",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Shoppers ask 'Where is my parcel?' at midnight. How does a logistics chatbot help?",
    "options": [
      "It shares live tracking status anytime",
      "It reroutes freight ships around storms",
      "It predicts raw material price swings",
      "It sorts heavy crates by pallet size"
    ],
    "answer": 0,
    "coaching": "Logistics chatbots answer routine tracking requests 24/7, leaving complex cases for human support agents."
  },
  {
    "id": "M-MCQ-15",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 33",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why does over-ordering slow-moving stock hurt a warehouse even when shelves look full?",
    "options": [
      "It speeds up customs clearance checks",
      "It locks cash and fills rack space",
      "It lowers daily chiller power bills",
      "It cuts barcode scan error rates"
    ],
    "answer": 1,
    "coaching": "Excess slow stock ties up working capital and crowds valuable rack space needed for fast-selling items."
  },
  {
    "id": "M-MCQ-16",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 35",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "In a large Dammam fulfillment hub, how do Autonomous Guided Vehicles support pickers?",
    "options": [
      "They audit supplier bank statements",
      "They answer buyer tracking emails",
      "They train new shift supervisors",
      "They haul heavy racks along paths"
    ],
    "answer": 3,
    "coaching": "AGVs carry heavy loads safely along set floor paths, cutting picker walking time and physical lifting strain."
  },
  {
    "id": "M-MCQ-17",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "p. 36",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A Red Sea storm threatens container schedules next week. How does an AI risk alert help?",
    "options": [
      "It gives time to shift active routes",
      "It stops port cranes from unloading",
      "It freezes supplier pricing for weeks",
      "It clears delayed customs forms early"
    ],
    "answer": 0,
    "coaching": "Early AI risk alerts give planners lead time to reroute cargo, tap safety stock, or update customers proactively."
  },
  {
    "id": "M-MCQ-18",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 43",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which three skills combine to build practical supply chain data science solutions?",
    "options": [
      "Design, payroll, and legal compliance",
      "Fueling, security, and customs entry",
      "Statistics, software, and domain skill",
      "Sales, marketing, and vendor outreach"
    ],
    "answer": 2,
    "coaching": "Effective logistics data science blends math and stats, software tools, and real supply chain operations knowledge."
  },
  {
    "id": "M-MCQ-19",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 44",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which record below is structured data inside a warehouse management system?",
    "options": [
      "A voice memo from a delayed driver",
      "A table with Order ID and weight",
      "A photo of a crushed pallet wrap",
      "A long email about road closures"
    ],
    "answer": 1,
    "coaching": "Structured data sits in neat rows and columns with clear field types such as Order ID, date, and weight."
  },
  {
    "id": "M-MCQ-20",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 44",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Why do PDFs, photos, and free-text notes resist direct checks in basic tables?",
    "options": [
      "They erase themselves every night",
      "They store only integer numbers",
      "They require zero disk capacity",
      "They lack fixed rows and labels"
    ],
    "answer": 3,
    "coaching": "Unstructured files have no uniform rows or column headers, so systems must parse or tag them before analysis."
  },
  {
    "id": "M-MCQ-21",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 45",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A log has blank dates, duplicate orders, and 'Jdh' beside 'Jeddah'. What comes first?",
    "options": [
      "Clean errors before making charts",
      "Share raw logs with key clients",
      "Train the model on messy records",
      "Delete all entries from last year"
    ],
    "answer": 0,
    "coaching": "Data cleaning removes duplicates, missing fields, and spelling mismatches so later charts and models stay trustworthy."
  },
  {
    "id": "M-MCQ-22",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 46",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "An analyst plots weekly returns in bar charts to find spikes. Which step is this?",
    "options": [
      "Live model tuning in production",
      "Exploratory data analysis (EDA)",
      "Data encryption across networks",
      "Feature scaling for deep models"
    ],
    "answer": 1,
    "coaching": "Exploratory data analysis uses simple plots and summaries to spot spikes, gaps, and unusual patterns early."
  },
  {
    "id": "M-MCQ-23",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 45",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Why should a team define the business problem before gathering huge supply datasets?",
    "options": [
      "It guarantees zero late shipments",
      "It hides errors inside raw files",
      "It focuses effort on clear goals",
      "It removes all privacy rules fast"
    ],
    "answer": 2,
    "coaching": "Naming the real question first—such as reducing late Riyadh drops—stops teams from wasting effort on useless data."
  },
  {
    "id": "M-MCQ-24",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 49",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "What does a column's data type (text, number, or date) tell an analytics tool?",
    "options": [
      "Which vendor owns the cloud host",
      "How many trucks serve one route",
      "When staff print backup invoices",
      "Which calculations fit the data"
    ],
    "answer": 3,
    "coaching": "Data types tell software how to store, sort, and calculate values—for example, averaging numbers rather than text labels."
  },
  {
    "id": "M-MCQ-25",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "p. 46",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "Months after launch, buyer habits shift and forecast errors climb. What fixes this?",
    "options": [
      "Monitor accuracy and retrain the model",
      "Freeze all forecasts at old baselines",
      "Hide weekly error charts from buyers",
      "Stop tracking orders during peak weeks"
    ],
    "answer": 0,
    "coaching": "Deployed models drift as seasons or habits change, so teams must monitor errors and retrain with fresh data."
  },
  {
    "id": "M-MCQ-26",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 55",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Four trips take 2, 2, 3, and 28 hours after a road closure. Which summary is fairest?",
    "options": [
      "The max value of 28 hours",
      "The median value of 2.5 hours",
      "The sum total of 35 hours",
      "The mean average of 8.8 hours"
    ],
    "answer": 1,
    "coaching": "The median stays grounded at 2.5 hours, whereas one extreme 28-hour closure skews the mean sharply upward."
  },
  {
    "id": "M-MCQ-27",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 55",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "In a table of daily parcel weights, what does the Mode identify for planners?",
    "options": [
      "The total weight of all parcels",
      "The midpoint of sorted weights",
      "The weight seen most often",
      "The gap from lowest to highest"
    ],
    "answer": 2,
    "coaching": "The mode points to the most frequent value, showing the most common carton weight or order size."
  },
  {
    "id": "M-MCQ-28",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 56",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Route A has a small arrival-time standard deviation; Route B has a large one. What follows?",
    "options": [
      "Route A delivers far more steadily",
      "Route A carries much heavier loads",
      "Route B uses fewer highway miles",
      "Route B always finishes earlier"
    ],
    "answer": 0,
    "coaching": "Low standard deviation means arrival times stay close to the average; high spread signals unpredictable swings."
  },
  {
    "id": "M-MCQ-29",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 56",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "What does an on-time dispatch probability of 0.80 mean across repeated morning runs?",
    "options": [
      "Zero delays occur during peak weeks",
      "Exactly 80 drivers start each shift",
      "Every truck departs within 80 hours",
      "About 80% of runs depart on time"
    ],
    "answer": 3,
    "coaching": "Probability spans 0 to 1, so 0.80 means roughly 80% of similar dispatches succeed on schedule."
  },
  {
    "id": "M-MCQ-30",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 57",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "In non-coding terms, what is the main role of Pandas in supply chain analytics?",
    "options": [
      "Drawing bar plots and heatmaps",
      "Cleaning and grouping table records",
      "Encrypting live tracker signals",
      "Tracking chilled freight on maps"
    ],
    "answer": 1,
    "coaching": "Pandas lets analysts load, filter, clean, and summarize structured tables made of rows and columns."
  },
  {
    "id": "M-MCQ-31",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 57",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What is the main role of Matplotlib and Seaborn during logistics data reviews?",
    "options": [
      "Linking two apps through an API",
      "Cleaning missing rows in tables",
      "Building charts and visual graphs",
      "Logging dock times as plain text"
    ],
    "answer": 2,
    "coaching": "Matplotlib and Seaborn turn raw tables into readable line, bar, and distribution charts for faster insight."
  },
  {
    "id": "M-MCQ-32",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 58",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Why check demand spread—not just the average—when setting safety stock levels?",
    "options": [
      "Wide swings cause sudden stockouts",
      "High spread cuts shelf rent costs",
      "Low averages always hit zero sales",
      "Spread replaces reorder point math"
    ],
    "answer": 0,
    "coaching": "An average hides sharp spikes; checking spread ensures safety stock covers busy days without running dry."
  },
  {
    "id": "M-MCQ-33",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 56",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "Daily parcel counts cluster around the center of a bell-shaped curve. What is that shape?",
    "options": [
      "A skewed outlier cluster",
      "A constant zero baseline",
      "A random text frequency",
      "A normal distribution"
    ],
    "answer": 3,
    "coaching": "A normal distribution places most values near the average and tapers smoothly toward rare high or low extremes."
  },
  {
    "id": "M-MCQ-34",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "p. 57",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A team must group 20,000 shipments by city and count late orders. Which tool fits?",
    "options": [
      "A chart tool like Matplotlib",
      "A table tool such as Pandas",
      "A static PDF invoice viewer",
      "A sensor ping from one dock"
    ],
    "answer": 1,
    "coaching": "Pandas specializes in grouping, filtering, and counting thousands of spreadsheet-style rows quickly."
  },
  {
    "id": "M-MCQ-35",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 67",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "In plain automation logic, what does a variable like Safety_Stock = 50 represent?",
    "options": [
      "A named slot holding one value",
      "A fixed alert text for delays",
      "A loop ending after ten steps",
      "A yes-or-no check for status"
    ],
    "answer": 0,
    "coaching": "A variable stores a changeable value under a clear name so automation rules can read and update it."
  },
  {
    "id": "M-MCQ-36",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 68",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which value type represents a yes-or-no state inside simple warehouse automation rules?",
    "options": [
      "A text string for SKU names",
      "A date stamp for dock gates",
      "A true or false logic flag",
      "A decimal field for box weight"
    ],
    "answer": 2,
    "coaching": "A Boolean stores only two states—True or False—such as whether a pallet passed quality check."
  },
  {
    "id": "M-MCQ-37",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 68",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A rule states: IF Stock < 25 THEN Send_Alert ELSE Wait. What happens when Stock = 18?",
    "options": [
      "It waits for stock to hit zero",
      "It triggers the alert at once",
      "It resets the rule to 25 units",
      "It pauses all daily reorder checks"
    ],
    "answer": 1,
    "coaching": "Because 18 is below 25, the IF condition evaluates to True and executes the alert action."
  },
  {
    "id": "M-MCQ-38",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 69",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A workflow checks 500 order rows one by one for late dates. Which concept repeats it?",
    "options": [
      "An API link sharing order files",
      "A static key encrypting records",
      "A Boolean flag stopping scripts",
      "A loop checking every order row"
    ],
    "answer": 3,
    "coaching": "A loop runs the same check across every row in a list so staff avoid copying rules 500 times."
  },
  {
    "id": "M-MCQ-39",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 70",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Why do automation teams place a repeated fee calculation inside a reusable function?",
    "options": [
      "To reuse logic without copies",
      "To save notes without numbers",
      "To lock logins on shared apps",
      "To skip dates on daily sheets"
    ],
    "answer": 0,
    "coaching": "Wrapping a calculation in a function lets workflows call one reliable block instead of duplicating formulas."
  },
  {
    "id": "M-MCQ-40",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 71",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why must automated delivery logs attach a timestamp to every status update?",
    "options": [
      "It reduces warehouse rent fees",
      "It predicts raw supplier pricing",
      "It proves event order and delays",
      "It compresses photo file sizes"
    ],
    "answer": 2,
    "coaching": "Timestamps record exact dates and times so teams can trace handoffs, spot bottlenecks, and verify SLA targets."
  },
  {
    "id": "M-MCQ-41",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 72",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A script expects a daily vendor CSV file that fails to arrive. Why add error handling?",
    "options": [
      "To retry uploads until disk fills",
      "To log faults without crashing",
      "To convert columns into text rows",
      "To send raw files without backups"
    ],
    "answer": 1,
    "coaching": "Error handling catches missing files or bad rows cleanly, logs the problem, and alerts staff instead of halting everything."
  },
  {
    "id": "M-MCQ-42",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "p. 72",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "In simple logistics terms, what does an API allow two software systems to do?",
    "options": [
      "Track pallet weights on docks",
      "Store archive logs on servers",
      "Draw bar charts on dashboards",
      "Share live data between systems"
    ],
    "answer": 3,
    "coaching": "An API sets standard rules so one app—like a WMS—can request or send live updates to another system automatically."
  },
  {
    "id": "M-MCQ-43",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 79",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "How does supervised learning train a model to predict whether a load arrives late?",
    "options": [
      "By learning from labeled records",
      "By clustering unlabeled trip data",
      "By weighing past truck loads",
      "By archiving scanned PDF receipts"
    ],
    "answer": 0,
    "coaching": "Supervised learning trains on historical examples that already carry known target labels such as On Time or Late."
  },
  {
    "id": "M-MCQ-44",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 80",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What does unsupervised learning do when warehouse order logs carry no target labels?",
    "options": [
      "It grades labeled late deliveries",
      "It groups similar order patterns",
      "It checks password reset requests",
      "It sends invoices to supplier APIs"
    ],
    "answer": 1,
    "coaching": "Unsupervised methods like clustering discover natural groups inside unlabeled records based on shared traits."
  },
  {
    "id": "M-MCQ-45",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 80",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Which everyday logistics task best demonstrates information extraction with Generative AI?",
    "options": [
      "Calculating median dock wait time",
      "Measuring pallet heat with probes",
      "Tracking GPS pins along highways",
      "Pulling order IDs from email text"
    ],
    "answer": 3,
    "coaching": "Generative AI reads messy emails or notes and extracts structured fields like order IDs, dates, and cities."
  },
  {
    "id": "M-MCQ-46",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 80",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Staff ask GenAI to tag 60 emails as Delay, Damage, or Billing. What task is this?",
    "options": [
      "Sorting messages into clear groups",
      "Forecasting weekly fuel charges",
      "Cleaning duplicate barcode rows",
      "Encrypting customer card details"
    ],
    "answer": 0,
    "coaching": "Text classification places each incoming message into a clear category so teams can route tickets quickly."
  },
  {
    "id": "M-MCQ-47",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 82",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Past vendor records show unfair favoritism. What risk appears if AI trains on them?",
    "options": [
      "Network links drop live updates",
      "Tables lose numeric column tags",
      "Old bias repeats in predictions",
      "Storage bills fall to zero SAR"
    ],
    "answer": 2,
    "coaching": "Models learn patterns from past records, so unfair historical choices get repeated unless teams audit and balance the data."
  },
  {
    "id": "M-MCQ-48",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 83",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why must human managers stay accountable even when AI recommends a carrier choice?",
    "options": [
      "AI tools delete audit logs fast",
      "People own outcomes and ethics",
      "Software always picks low cost",
      "Models skip live contract rules"
    ],
    "answer": 1,
    "coaching": "Humans—not automated tools—hold legal, safety, and ethical responsibility for final supply chain decisions."
  },
  {
    "id": "M-MCQ-49",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 84",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "How does data encryption protect sensitive client addresses and supplier pricing files?",
    "options": [
      "It shrinks large tables for speed",
      "It copies rows to backup servers",
      "It codes data from outside eyes",
      "It merges files into one folder"
    ],
    "answer": 2,
    "coaching": "Encryption turns readable records into coded text so only authorized users with the decryption key can read them."
  },
  {
    "id": "M-MCQ-50",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "p. 85",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A clerk should view stock counts only, not edit bank files. Which control enforces this?",
    "options": [
      "Automated daily cloud backups",
      "Strong Wi-Fi login encryption",
      "Weekly table error scrubbing",
      "Role-based access permissions"
    ],
    "answer": 3,
    "coaching": "Role-based access control limits each employee strictly to the views and edits required for their specific job."
  },
  {
    "id": "F-MCQ-01",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 93",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Why should a planner write direct instructions instead of vague hints in a Generative AI prompt?",
    "options": [
      "Direct wording limits AI guesses",
      "Vague prompts speed ETL loading",
      "Short prompts encrypt API tokens",
      "Loose wording retrains ML models"
    ],
    "answer": 0,
    "coaching": "Generative AI predicts likely text, so direct instructions narrow its output and reduce guessing errors."
  },
  {
    "id": "F-MCQ-02",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 93",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A buyer asks an AI to check late Riyadh orders, and it returns a long paragraph instead of rows. What is missing?",
    "options": [
      "A recorded click macro",
      "A clear output format",
      "A scheduled batch job",
      "A cloud storage bucket"
    ],
    "answer": 1,
    "coaching": "Without a format rule such as a table or bullet list, a language model defaults to general paragraphs."
  },
  {
    "id": "F-MCQ-03",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 94",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A Jeddah planner starts a prompt with \"Act as a cold-chain customs officer.\" Which prompt element is this?",
    "options": [
      "A batch ETL extract step",
      "A workflow timer trigger",
      "A specific role persona",
      "An API webhook callback"
    ],
    "answer": 2,
    "coaching": "Setting a role persona guides the AI toward the right vocabulary, tone, and compliance priorities."
  },
  {
    "id": "F-MCQ-04",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 95",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "When is a logistics clerk using zero-shot prompting with a large language model?",
    "options": [
      "Linking two cloud databases via API",
      "Blending two forecast model outputs",
      "Running a bot without UI recordings",
      "Giving one direct task, no examples"
    ],
    "answer": 3,
    "coaching": "Zero-shot prompting asks the model to complete a task directly without showing sample input-output pairs."
  },
  {
    "id": "F-MCQ-05",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 95",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "An analyst wants 50 port alerts formatted the exact same way, so she pastes two sample pairs first. Which method is this?",
    "options": [
      "Few-shot example prompting",
      "Zero-shot direct prompting",
      "Scheduled RPA bot queuing",
      "Ensemble forecast blending"
    ],
    "answer": 0,
    "coaching": "Few-shot prompting gives two or three sample pairs so the model copies the exact output pattern reliably."
  },
  {
    "id": "F-MCQ-06",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 96",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A dispatcher asks an AI to plan fuel stops and adds, \"List every logic step before the final answer.\" Which method is this?",
    "options": [
      "If/Else workflow branching",
      "Chain-of-Thought prompting",
      "JSON schema extraction",
      "Screen click recording"
    ],
    "answer": 1,
    "coaching": "Chain-of-Thought prompting asks the AI to show intermediate reasoning steps, which cuts multi-step planning errors."
  },
  {
    "id": "F-MCQ-07",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 97",
    "clo": "CLO 2.1",
    "inference": "L3",
    "stem": "Which prompt gives the clearest instructions for drafting a vendor delay message?",
    "options": [
      "Write a short note on port delays",
      "Explain shipping delays to store teams",
      "Draft a 35-word formal 2-day delay email",
      "Create a memo about customs rule updates"
    ],
    "answer": 2,
    "coaching": "A strong prompt defines exact length, tone, and operational details such as a 35-word formal two-day delay email."
  },
  {
    "id": "F-MCQ-08",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "p. 94",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "An analyst gets a 300-word AI draft when she needs a brief driver text alert. What is the best next step?",
    "options": [
      "Switch to a moving-average sheet",
      "Disable API retry error logging",
      "Retrain the demand model nightly",
      "Tighten the prompt word limit"
    ],
    "answer": 3,
    "coaching": "Iterative refinement reviews the first draft and tightens prompt limits such as word count until the reply fits."
  },
  {
    "id": "F-MCQ-09",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 107",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What best describes a Robotic Process Automation (RPA) bot in a logistics back office?",
    "options": [
      "Software mimicking user screen clicks",
      "A model predicting holiday box sales",
      "A dashboard graphing weekly late vans",
      "A ledger locking multi-party records"
    ],
    "answer": 0,
    "coaching": "RPA bots are software workers that log into apps, copy structured fields, click buttons, and type data."
  },
  {
    "id": "F-MCQ-10",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 108",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Why do firms run RPA bots on an older desktop ERP instead of rewriting the whole system?",
    "options": [
      "Bots retrain time-series forecast trends",
      "Bots work across existing user screens",
      "Bots convert scanned photos into tables",
      "Bots replace cloud security firewalls"
    ],
    "answer": 1,
    "coaching": "RPA operates at the user interface layer like a clerk, avoiding costly core-system code rewrites."
  },
  {
    "id": "F-MCQ-11",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 109",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A Jeddah hub lists four office jobs. Which one fits a rule-based RPA bot least well?",
    "options": [
      "Pulling daily carrier CSV exports",
      "Matching PO numbers to e-receipts",
      "Handling angry VIP order disputes",
      "Typing 400 tracking IDs into ERP"
    ],
    "answer": 2,
    "coaching": "Rule-based RPA handles repeatable digital steps, whereas upset clients and unique disputes need human judgment."
  },
  {
    "id": "F-MCQ-12",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 109",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A clerk spends three hours daily copying standard freight fees from emails into SAP. What is the main gain from RPA?",
    "options": [
      "Lower yearly cloud storage bills",
      "Fewer customs rule changes later",
      "Stronger peak demand forecasts",
      "Faster runs, zero typing errors"
    ],
    "answer": 3,
    "coaching": "RPA bots execute routine copy-paste work in minutes with consistent rules and no manual typing mistakes."
  },
  {
    "id": "F-MCQ-13",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 110",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which pair names two widely used RPA automation tools in logistics offices?",
    "options": [
      "UiPath and Power Automate",
      "Tableau and Looker Studio",
      "GitHub and Visual Studio",
      "MySQL and Apache Airflow"
    ],
    "answer": 0,
    "coaching": "UiPath and Microsoft Power Automate are widely used RPA platforms for automating repetitive office tasks."
  },
  {
    "id": "F-MCQ-14",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 111",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A supervisor clicks Record in Power Automate Desktop and completes one invoice upload. What does the tool create?",
    "options": [
      "An encrypted blockchain block",
      "Editable repeatable bot steps",
      "A cloud KPI threshold trigger",
      "An ensemble lead-time model"
    ],
    "answer": 1,
    "coaching": "The RPA Recorder logs clicks and keystrokes and converts them into an editable sequence of automation steps."
  },
  {
    "id": "F-MCQ-15",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 112",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "A Yanbu carrier operates 15 RPA bots for invoicing and stock updates. Which hub schedules and monitors those bots?",
    "options": [
      "The BI dashboard slicer",
      "The ETL transform layer",
      "The central Orchestrator",
      "The LLM prompt template"
    ],
    "answer": 2,
    "coaching": "The Orchestrator or Control Room schedules bot jobs, manages queues, monitors runs, and logs exceptions centrally."
  },
  {
    "id": "F-MCQ-16",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "p. 109",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "An RPA bot fails every Friday after a vendor updates its web portal buttons. Which requirement broke?",
    "options": [
      "Chronological forecast date order",
      "Shared access keys across partners",
      "Human sign-off on high-value bills",
      "Stable, predictable screen layout"
    ],
    "answer": 3,
    "coaching": "Screen-based RPA depends on consistent interface layouts; frequent button or layout changes break bot selectors."
  },
  {
    "id": "F-MCQ-17",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 119",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What makes Workflow Automation stronger than automating one isolated button click?",
    "options": [
      "It links multi-step team handoffs",
      "It predicts port delay days ahead",
      "It cleans messy raw CSV columns",
      "It builds tamper-proof audit logs"
    ],
    "answer": 0,
    "coaching": "Workflow automation connects intake, checks, approvals, and dispatch across teams in one end-to-end flow."
  },
  {
    "id": "F-MCQ-18",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 120",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Before automating product returns, a Yanbu team draws a 5-step map of how returns move today. Why?",
    "options": [
      "To test prompt word limits first",
      "To spot slow bottlenecks to fix",
      "To train a new forecast model",
      "To build cloud user permissions"
    ],
    "answer": 1,
    "coaching": "Mapping the current As-Is process reveals duplicate steps and delays so teams improve the flow before automating."
  },
  {
    "id": "F-MCQ-19",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 121",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "A new online order enters the system and starts the automated packing flow. What is this starting event called?",
    "options": [
      "A Transform cleaning rule",
      "A Human-in-the-Loop check",
      "A workflow Trigger event",
      "A BI chart drill-down"
    ],
    "answer": 2,
    "coaching": "Every automated workflow starts with a Trigger such as an incoming order, email, form submit, or stock alert."
  },
  {
    "id": "F-MCQ-20",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 121",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Leave requests under 2 days approve automatically, while longer ones go to a manager. Which logic rule is this?",
    "options": [
      "A scheduled batch loop",
      "A data extract connector",
      "A zero-shot prompt rule",
      "An If/Else branch rule"
    ],
    "answer": 3,
    "coaching": "Conditional If/Else branches route workflow items down different paths based on thresholds or rules."
  },
  {
    "id": "F-MCQ-21",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 122",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why do engineers prefer an API link over screen-scraping RPA between two modern cloud apps?",
    "options": [
      "APIs swap data without UI clicks",
      "APIs read scanned photo invoices",
      "APIs add weather to forecasts",
      "APIs skip manual manager checks"
    ],
    "answer": 0,
    "coaching": "APIs exchange structured data directly behind the scenes, so they run faster and resist screen-layout changes."
  },
  {
    "id": "F-MCQ-22",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 123",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "Scanned Arabic-English delivery photos must enter a 1999 ERP screen. Which combination handles both steps?",
    "options": [
      "Moving average plus batch printing",
      "AI text reading plus RPA typing",
      "BI alerting plus manual retyping",
      "API webhooks plus raw CSV dumps"
    ],
    "answer": 1,
    "coaching": "Intelligent Automation pairs AI (to extract fields from unstructured photos) with RPA (to type into legacy screens)."
  },
  {
    "id": "F-MCQ-23",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 124",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A customs bot flags an invoice with a sudden 500% value jump and pauses for an officer. What safeguard is this?",
    "options": [
      "Few-shot template alignment",
      "Cron-based night scheduling",
      "Human-in-the-Loop approval",
      "Automated ETL deduplication"
    ],
    "answer": 2,
    "coaching": "Human-in-the-Loop checkpoints route high-risk exceptions to experts while bots process routine shipments."
  },
  {
    "id": "F-MCQ-24",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "p. 119",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Order approvals drop from 36 hours to 12 minutes after workflow automation. Which metric improved most?",
    "options": [
      "Data encryption strength",
      "Forecast drift variance",
      "Cloud server uptime rate",
      "End-to-end cycle speed"
    ],
    "answer": 3,
    "coaching": "Removing manual queues between departments slashes cycle time and delivers faster responses to waiting buyers."
  },
  {
    "id": "F-MCQ-25",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 133",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "How do Data Analytics and Automation work together inside a modern supply chain?",
    "options": [
      "Analytics flags issues; automation acts",
      "Analytics sends emails; bots store logs",
      "Analytics locks access; bots clean dates",
      "Analytics types forms; bots build charts"
    ],
    "answer": 0,
    "coaching": "Analytics turns raw data into actionable signals, and automation turns those signals into fast operational actions."
  },
  {
    "id": "F-MCQ-26",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 135",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What happens to raw warehouse records during the Transform stage of an ETL pipeline?",
    "options": [
      "Charts refresh on wall screens",
      "Duplicates and dates get fixed",
      "Raw CSVs copy out unchanged",
      "Bot jobs queue on schedules"
    ],
    "answer": 1,
    "coaching": "The Transform step cleans missing rows, removes duplicates, and standardizes formats before loading data."
  },
  {
    "id": "F-MCQ-27",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 136",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A retailer merges live sales from 80 Saudi stores into one analytics hub. Which platform handles that scale?",
    "options": [
      "A desktop macro workbook",
      "A local RPA click player",
      "A cloud data platform",
      "A printed weekly binder"
    ],
    "answer": 2,
    "coaching": "Cloud data platforms such as Azure or AWS centralize high-volume multi-site data with elastic storage and compute."
  },
  {
    "id": "F-MCQ-28",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 137",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A director needs live morning charts of on-time delivery by Saudi city. Which tool fits best?",
    "options": [
      "An RPA screen recorder tool",
      "A zero-shot chat assistant",
      "An ETL raw extract script",
      "A Power BI visual dashboard"
    ],
    "answer": 3,
    "coaching": "Business Intelligence tools like Power BI and Tableau turn clean tables into live KPI charts and regional views."
  },
  {
    "id": "F-MCQ-29",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 134",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A cold-room sensor passes 5°C and instantly sends an SMS plus a repair ticket. What feature is running?",
    "options": [
      "Automated threshold alerting",
      "Manual weekly batch variance",
      "Chronological row sorting",
      "Static monthly PDF export"
    ],
    "answer": 0,
    "coaching": "Automated threshold triggers link live monitoring directly to instant alerts and maintenance tickets to prevent spoilage."
  },
  {
    "id": "F-MCQ-30",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 134",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "When medical gloves fall below 200 boxes, a flow builds a draft PO instead of auto-sending it. Why keep it a draft?",
    "options": [
      "So ERP hides vendor prices",
      "So buyers check budget first",
      "So bots skip unit conversion",
      "So clouds drop old records"
    ],
    "answer": 1,
    "coaching": "Draft POs speed up admin prep while keeping human approval before committing company spend and supplier terms."
  },
  {
    "id": "F-MCQ-31",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 135",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "One depot logs weight in kg while another logs lbs. Which ETL step fixes that unit mismatch?",
    "options": [
      "The Extract copy stage",
      "The Load archive stage",
      "The Transform rule stage",
      "The BI alert stage"
    ],
    "answer": 2,
    "coaching": "Converting lbs to kg is a classic Transform rule that keeps combined dashboards and KPIs accurate."
  },
  {
    "id": "F-MCQ-32",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 10",
    "page": "p. 133",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Instead of waiting until Monday, leads see a 10 AM packing backlog and move two staff to Bay 3. What improved?",
    "options": [
      "Long-term vendor contracts",
      "Blockchain partner signing",
      "Screen-click bot stability",
      "Live shift decision speed"
    ],
    "answer": 3,
    "coaching": "Real-time dashboards let supervisors rebalance staff during the shift instead of reacting days later."
  },
  {
    "id": "F-MCQ-33",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 145",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "A 4-week average predicts low umbrella sales right before a heavy storm. Why did it miss?",
    "options": [
      "Moving averages look only backward",
      "Moving averages read live weather",
      "Moving averages blend three models",
      "Moving averages track social cues"
    ],
    "answer": 0,
    "coaching": "Simple moving averages assume future demand mirrors past sales and cannot react to upcoming weather shifts."
  },
  {
    "id": "F-MCQ-34",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 147",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "Which external input helps AI predict Riyadh cold-drink sales better than history alone?",
    "options": [
      "Past desktop macro logs",
      "Heatwave and holiday dates",
      "Bot screen selector names",
      "Old PDF invoice margins"
    ],
    "answer": 1,
    "coaching": "Intelligent forecasting blends internal sales history with external demand drivers like heatwaves and school holidays."
  },
  {
    "id": "F-MCQ-35",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 149",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Why must daily shipment records stay in strict date order when training a time-series model?",
    "options": [
      "To reduce cloud license cost",
      "To speed up screen-click bots",
      "To learn trends over time",
      "To skip ETL cleaning rules"
    ],
    "answer": 2,
    "coaching": "Time-series models rely on exact sequence order to detect upward trends, weekly cycles, and seasonal peaks."
  },
  {
    "id": "F-MCQ-36",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 150",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A planner blends a time-series model and a regression model to cut forecast error. Name this approach.",
    "options": [
      "Zero-shot prompt chaining",
      "Linear data extraction",
      "Static moving averaging",
      "Ensemble model forecasting"
    ],
    "answer": 3,
    "coaching": "Ensemble forecasting combines multiple models so each model covers the blind spots of another."
  },
  {
    "id": "F-MCQ-37",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 148",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A factory uses AI to estimate how many extra days customs clearance will take in peak month. What is it predicting?",
    "options": [
      "Port lead-time variability",
      "Prompt token budget limits",
      "ERP screen button changes",
      "Cloud data backup speed"
    ],
    "answer": 0,
    "coaching": "Lead-time forecasting estimates delivery and clearance delays so buyers order earlier and prevent stockouts."
  },
  {
    "id": "F-MCQ-38",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 146",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A sudden canal closure breaks normal shipping history overnight. How should Riyadh planners treat this event?",
    "options": [
      "Trust the 4-week moving average",
      "Apply Black Swan human review",
      "Freeze all BI alert thresholds",
      "Run automatic stock reorders now"
    ],
    "answer": 1,
    "coaching": "Rare extreme disruptions (Black Swans) break past patterns and require human scenario planning alongside AI."
  },
  {
    "id": "F-MCQ-39",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 146",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A store launches a new e-scooter with zero sales history. How can AI estimate first-month demand?",
    "options": [
      "Average zero rows for orders",
      "Disable external trend inputs",
      "Use similar past launch data",
      "Wait twelve months to stock"
    ],
    "answer": 2,
    "coaching": "For new products, AI uses look-alike launch data, item features, and early search or pre-order interest."
  },
  {
    "id": "F-MCQ-40",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 11",
    "page": "p. 151",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Buyer habits shift after Ramadan, lowering forecast accuracy. What keeps the AI model sharp?",
    "options": [
      "Locking weights for three years",
      "Switching to raw uncleaned CSVs",
      "Removing date column ordering",
      "Retraining with fresh sales data"
    ],
    "answer": 3,
    "coaching": "Tracking forecast error and retraining on recent data adapts the model when customer buying habits shift."
  },
  {
    "id": "F-MCQ-41",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 157",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "True supply chain digital transformation depends on more than software. Which trio must align?",
    "options": [
      "People, processes, and tech",
      "Prompts, macros, and CSVs",
      "Servers, cables, and printers",
      "Charts, timers, and emails"
    ],
    "answer": 0,
    "coaching": "Digital transformation succeeds when trained people, redesigned workflows, and enabling technology move together."
  },
  {
    "id": "F-MCQ-42",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 158",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "What happens if a team automates a messy, duplicate workflow before mapping and fixing it?",
    "options": [
      "API links remove errors alone",
      "It runs broken steps faster",
      "Pilots stop working instantly",
      "ETL skips the Transform step"
    ],
    "answer": 1,
    "coaching": "Automating an unfixed process speeds up waste; teams should map and streamline steps before automating."
  },
  {
    "id": "F-MCQ-43",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 159",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "A Jeddah port reroutes cargo during sudden weather, while a Dammam hub recovers fast from a depot fire. What two abilities are shown?",
    "options": [
      "BI alerting and RPA queuing",
      "Data silos and cloud backups",
      "Agility and shock resilience",
      "Zero-shot and batch looping"
    ],
    "answer": 2,
    "coaching": "Agility means adapting routes quickly to change, whereas resilience means absorbing major shocks and bouncing back."
  },
  {
    "id": "F-MCQ-44",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 160",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "How does a shared blockchain ledger support multiple shipping partners on one corridor?",
    "options": [
      "It runs desktop click macros",
      "It cleans bad date columns",
      "It writes faster LLM replies",
      "It locks shared audit records"
    ],
    "answer": 3,
    "coaching": "Blockchain maintains a shared, tamper-evident history so trading partners rely on one trusted transaction record."
  },
  {
    "id": "F-MCQ-45",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 161",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why test a new digital picking tool in one bay before rolling it out across all branches?",
    "options": [
      "To catch snags before scaling",
      "To lock clerks out of KPIs",
      "To bypass API security keys",
      "To skip workflow step maps"
    ],
    "answer": 0,
    "coaching": "A small pilot proves value in real conditions, surfaces issues cheaply, and builds team confidence before scaling."
  },
  {
    "id": "F-MCQ-46",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 162",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "At a Yanbu depot, dispatch, finance, and stock teams store unlinked Excel copies with conflicting numbers. Name this barrier.",
    "options": [
      "Cloud data consolidation",
      "Disconnected data silos",
      "Real-time threshold alerts",
      "Shared partner visibility"
    ],
    "answer": 1,
    "coaching": "Data silos trap records inside separate teams or files, blocking end-to-end visibility and coordination."
  },
  {
    "id": "F-MCQ-47",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 163",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "Why is strong cybersecurity vital when linking depots, cloud hubs, and vendor portals?",
    "options": [
      "It speeds up prompt drafting",
      "It flattens time-series drift",
      "It blocks breaches and leaks",
      "It fixes unit mismatch rows"
    ],
    "answer": 2,
    "coaching": "Connected supply chains need access controls, encryption, and backups to protect systems from cyber attacks."
  },
  {
    "id": "F-MCQ-48",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 164",
    "clo": "CLO 3.1",
    "inference": "L2",
    "stem": "Floor staff fear a new WMS rollout will confuse their shift routine. What change step helps most?",
    "options": [
      "Hiding errors during launch",
      "Cutting support guides early",
      "Changing shift rules quietly",
      "Training and clear updates"
    ],
    "answer": 3,
    "coaching": "Clear communication and hands-on practice reduce anxiety and help staff adopt new tools smoothly."
  },
  {
    "id": "F-MCQ-49",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 164",
    "clo": "CLO 3.1",
    "inference": "L3",
    "stem": "Two teammates disagree on who handles morning order checks during a rollout. What restores teamwork?",
    "options": [
      "Clear roles and shared goals",
      "Separate unlinked task lists",
      "Skipping daily shift huddles",
      "Automating raw team handoffs"
    ],
    "answer": 0,
    "coaching": "Defined roles, agreed handoff steps, and shared goals keep teams aligned and accountable during change."
  },
  {
    "id": "F-MCQ-50",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 12",
    "page": "p. 157",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "Which sequence represents a low-risk supply chain digital transformation roadmap?",
    "options": [
      "Buy big, skip maps, launch wide",
      "Map flow, pilot small, scale up",
      "Deploy live, skip checks, retrain",
      "Guess goals, run bots, ignore KPIs"
    ],
    "answer": 1,
    "coaching": "Mapping current work, running a controlled pilot, and scaling steadily lowers transformation risk."
  },
  {
    "id": "M-SAQ-01",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "p. 15",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Name the three core parts of an IoT system and state what each one does in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "sensor",
      "network",
      "app"
    ],
    "modelAnswer": "IoT connects physical sensors that gather data, networks that send data, and apps that alert teams."
  },
  {
    "id": "M-SAQ-02",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "p. 18",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State how a supply chain control tower differs from a digital twin in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "live",
      "test"
    ],
    "modelAnswer": "A control tower monitors live operations on one screen, while a digital twin tests changes virtually."
  },
  {
    "id": "M-SAQ-03",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "p. 16",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain how predictive maintenance helps a logistics team in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "early",
      "breakdown"
    ],
    "modelAnswer": "Predictive maintenance spots early equipment wear from sensor clues so teams fix problems before breakdowns happen."
  },
  {
    "id": "M-SAQ-04",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "p. 33",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State how AI demand forecasting helps a warehouse manager in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "demand",
      "stock"
    ],
    "modelAnswer": "AI demand forecasting predicts future customer orders so managers keep the right stock levels without excess waste."
  },
  {
    "id": "M-SAQ-05",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "p. 35",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain what computer vision does on a warehouse or packing line in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "camera",
      "damage"
    ],
    "modelAnswer": "Computer vision uses cameras and AI to spot damaged items, wrong labels, or missing parts automatically."
  },
  {
    "id": "M-SAQ-06",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "p. 44",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Contrast neat ERP shipment tables with raw driver photos and carrier emails at a Riyadh depot in one clear sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "table",
      "unstructured"
    ],
    "modelAnswer": "Structured data sits in neat ERP tables with rows and columns, whereas unstructured data includes messy emails, photos, and notes."
  },
  {
    "id": "M-SAQ-07",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "p. 45",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain why data cleaning matters before analyzing delivery records in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "clean",
      "error"
    ],
    "modelAnswer": "Cleaning missing values, duplicates, and typos prevents wrong numbers and bad decisions in reports."
  },
  {
    "id": "M-SAQ-08",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "p. 55",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain why the median can describe typical delivery time better than the mean in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "median",
      "extreme"
    ],
    "modelAnswer": "The median stays steady when one extreme delay skews the mean average upward."
  },
  {
    "id": "M-SAQ-09",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "p. 56",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State what a high standard deviation tells a logistics planner about transit times in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "spread",
      "vari"
    ],
    "modelAnswer": "A high standard deviation shows delivery times vary widely from trip to trip instead of staying steady."
  },
  {
    "id": "M-SAQ-10",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "p. 57",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State the main role of Pandas and Matplotlib in supply chain data work in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "panda",
      "chart"
    ],
    "modelAnswer": "Pandas organizes and filters data tables, while Matplotlib creates charts to show patterns clearly."
  },
  {
    "id": "M-SAQ-11",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "p. 68",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain how an IF/ELSE rule works for a warehouse stock alert in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "low",
      "alert"
    ],
    "modelAnswer": "If stock drops below the set limit, the rule sends a reorder alert; otherwise it takes no action."
  },
  {
    "id": "M-SAQ-12",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "p. 69",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain how a loop helps when checking hundreds of order rows in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "repeat",
      "row"
    ],
    "modelAnswer": "A loop repeats the same check across every order row automatically instead of doing each row manually."
  },
  {
    "id": "M-SAQ-13",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "p. 79",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State one difference between supervised and unsupervised learning in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "label",
      "group"
    ],
    "modelAnswer": "Supervised learning trains on labeled examples, while unsupervised learning groups unlabeled data by similarity."
  },
  {
    "id": "M-SAQ-14",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "p. 80",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Give one way Generative AI helps logistics clerks handle customer messages in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "extract",
      "classif"
    ],
    "modelAnswer": "Generative AI can extract key order details from messages or classify complaints into clear topics quickly."
  },
  {
    "id": "M-SAQ-15",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "p. 83",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain why human review and data security matter when using AI in logistics in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "human",
      "safe"
    ],
    "modelAnswer": "Human checks catch AI mistakes and bias, while access controls and encryption keep company data safe."
  },
  {
    "id": "F-SAQ-01",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "p. 93",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State two things that make a Generative AI prompt clear in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "clear",
      "format"
    ],
    "modelAnswer": "A strong prompt states a clear task, helpful context, and a specific format or length."
  },
  {
    "id": "F-SAQ-02",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "p. 95",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State when few-shot prompting helps more than zero-shot prompting in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "example",
      "format"
    ],
    "modelAnswer": "Few-shot prompting helps when showing two or three examples clarifies a strict format or rule."
  },
  {
    "id": "F-SAQ-03",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "p. 96",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "A Dammam planner uses Chain-of-Thought on complex customs duty quotes. State its main accuracy benefit in one sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "step",
      "mistake"
    ],
    "modelAnswer": "Chain-of-Thought prompting guides the AI step by step, cutting reasoning mistakes on complex customs quotes."
  },
  {
    "id": "F-SAQ-04",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "p. 107",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Explain what an RPA software bot does in a supply chain office in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "click",
      "repetitive"
    ],
    "modelAnswer": "An RPA bot automates repetitive screen clicks, copying, and data entry across existing software apps."
  },
  {
    "id": "F-SAQ-05",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "p. 109",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State why a task needing human judgment is a poor fit for basic RPA in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "rule",
      "judgment"
    ],
    "modelAnswer": "Basic RPA follows fixed rules, so tasks needing human judgment or exceptions should stay with people."
  },
  {
    "id": "F-SAQ-06",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "p. 111",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State what an RPA Recorder and an Orchestrator do in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "record",
      "schedule"
    ],
    "modelAnswer": "A recorder captures user clicks into bot steps, while an orchestrator schedules and monitors bot runs."
  },
  {
    "id": "F-SAQ-07",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "p. 119",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain how workflow automation differs from automating one single task in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "connect",
      "step"
    ],
    "modelAnswer": "Workflow automation connects multiple steps and handoffs end to end instead of automating one isolated action."
  },
  {
    "id": "F-SAQ-08",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "p. 122",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State one advantage of an API over screen-based automation in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "api",
      "direct"
    ],
    "modelAnswer": "An API connects software systems directly and reliably without depending on visual screen clicks."
  },
  {
    "id": "F-SAQ-09",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "p. 124",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain why Human-in-the-Loop is used in automated workflows in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "human",
      "check"
    ],
    "modelAnswer": "Human-in-the-Loop keeps a person checking high-risk or unusual items so automated errors do not slip through."
  },
  {
    "id": "F-SAQ-10",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 10",
    "page": "p. 133",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain how analytics and automation work together on warehouse stock in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "alert",
      "order"
    ],
    "modelAnswer": "Analytics spots low stock trends and triggers an automatic alert or reorder action right away."
  },
  {
    "id": "F-SAQ-11",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 10",
    "page": "p. 135",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State what ETL does to raw data before BI reporting in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "extract",
      "clean"
    ],
    "modelAnswer": "ETL extracts data from sources, transforms and cleans it into uniform formats, and loads it for reporting."
  },
  {
    "id": "F-SAQ-12",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 10",
    "page": "p. 137",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "State how a BI dashboard helps managers during daily shifts in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "dashboard",
      "visual"
    ],
    "modelAnswer": "A BI dashboard turns data into clear visual charts and alerts so managers spot issues early."
  },
  {
    "id": "F-SAQ-13",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 11",
    "page": "p. 145",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "Explain why AI forecasting can outperform a simple moving average in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "forecast",
      "pattern"
    ],
    "modelAnswer": "AI forecasting learns complex patterns and external factors like weather or seasons instead of averaging only past numbers."
  },
  {
    "id": "F-SAQ-14",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 11",
    "page": "p. 146",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State what a Black Swan event means for supply chain forecasting in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "rare",
      "shock"
    ],
    "modelAnswer": "A Black Swan event is a rare, high-impact shock that breaks normal historical forecast patterns."
  },
  {
    "id": "F-SAQ-15",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 12",
    "page": "p. 157",
    "clo": "CLO 1.1",
    "inference": "L2",
    "stem": "State the three core pillars of supply chain digital transformation in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "people",
      "process",
      "technology"
    ],
    "modelAnswer": "Digital transformation aligns people, redesigned processes, and technology rather than relying on software alone."
  },
  {
    "id": "M-LAQ-01",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "p. 15–17",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A cold-chain company ships fresh dairy from Jeddah to Riyadh. In 30–40 words (2–3 sentences): (1) name the IoT parts needed, (2) explain how live alerts prevent spoilage, and (3) state one benefit of predictive maintenance on delivery vans.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "sensor",
      "alert",
      "maintenance"
    ],
    "modelAnswer": "Temperature sensors and mobile networks send live cooler readings to an app that alerts staff before dairy spoils. Early alerts stop warm cargo waste, while predictive maintenance fixes van parts early to avoid road breakdowns."
  },
  {
    "id": "M-LAQ-02",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "p. 18–21",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A port manager wants to improve yard flow without risking live ships. In 30–40 words (2–3 sentences): (1) state what a digital twin tests first, (2) state what a control tower shows daily, and (3) explain why testing virtually first helps.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "twin",
      "tower",
      "safe"
    ],
    "modelAnswer": "A digital twin tests layout or schedule changes in a virtual model first, while a control tower tracks live yard activity daily. Simulating changes virtually keeps live port operations safe from costly trial-and-error delays."
  },
  {
    "id": "M-LAQ-03",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 2",
    "page": "p. 33–35",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A fast-growing online grocer faces holiday demand spikes and damaged boxes. In 30–40 words (2–3 sentences): (1) explain how demand forecasting helps stock, (2) explain how route optimization helps vans, and (3) state one role for computer vision.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "forecast",
      "route",
      "vision"
    ],
    "modelAnswer": "Demand forecasting estimates holiday order surges early so stock stays balanced, while route optimization guides vans around traffic. Computer vision checks packages on the line to spot damage quickly before dispatch."
  },
  {
    "id": "M-LAQ-04",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 2",
    "page": "p. 34–37",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A warehouse team handles heavy totes and frequent customer tracking questions. In 30–40 words (2–3 sentences): (1) state how AGVs support floor workers, (2) explain how a chatbot helps customers, and (3) note why early risk alerts matter.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "agv",
      "chatbot",
      "risk"
    ],
    "modelAnswer": "AGVs move heavy totes across aisles to reduce worker strain, while a chatbot answers routine tracking questions immediately. Early risk alerts give managers time to adjust plans before delays spread across orders."
  },
  {
    "id": "M-LAQ-05",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 3",
    "page": "p. 43–46",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A clerk collects messy delivery emails, photos, and spreadsheet logs. In 30–40 words (2–3 sentences): (1) contrast structured vs. unstructured data, (2) explain why data cleaning comes first, and (3) state what EDA charts reveal.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "structured",
      "clean",
      "chart"
    ],
    "modelAnswer": "Spreadsheets hold structured data in rows and columns, whereas emails and photos are unstructured. Cleaning bad entries first prevents errors, and EDA charts reveal patterns or unusual spikes before modeling begins."
  },
  {
    "id": "M-LAQ-06",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 3",
    "page": "p. 45–49",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A logistics team launches a new delivery time tracker. In 30–40 words (2–3 sentences): (1) explain why problem definition comes first, (2) explain how proper data types help, and (3) state what happens after deployment.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "problem",
      "type",
      "retrain"
    ],
    "modelAnswer": "Defining the delivery problem first keeps the project focused on real results, while clear data types prevent sorting mistakes. After deployment, the team monitors accuracy and retrains the model as conditions change."
  },
  {
    "id": "M-LAQ-07",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 4",
    "page": "p. 55–57",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A planner reviews ten daily delivery times that include one major storm delay. In 30–40 words (2–3 sentences): (1) explain when the median beats the mean, (2) explain what standard deviation shows, and (3) name Pandas or Matplotlib's role.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "median",
      "deviation",
      "chart"
    ],
    "modelAnswer": "The median shows a fair typical trip when a storm creates an extreme delay, while standard deviation measures spread. Teams use Pandas for table summaries and Matplotlib to draw clear trend charts."
  },
  {
    "id": "M-LAQ-08",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 4",
    "page": "p. 56–58",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A cold-storage buyer plans weekly safety stock for medicine packs. In 30–40 words (2–3 sentences): (1) explain what probability tells planners, (2) explain why spread matters beyond averages, and (3) state one risk of ignoring variation.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "probability",
      "spread",
      "stockout"
    ],
    "modelAnswer": "Probability estimates how likely an event is, while spread shows how far demand swings from average. Ignoring wide spread can cause sudden stockouts during busy weeks even when average demand looks calm."
  },
  {
    "id": "M-LAQ-09",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 5",
    "page": "p. 67–72",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A team automates low-stock checks across 300 warehouse items. In 30–40 words (2–3 sentences): (1) explain variables and boolean checks, (2) explain how a loop helps, and (3) state why timestamps and error handling matter.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "variable",
      "loop",
      "error"
    ],
    "modelAnswer": "Variables store stock limits while boolean checks test true or false conditions, and a loop repeats the check across all items. Timestamps record exact alert times, and error handling prevents crashes when files are missing."
  },
  {
    "id": "M-LAQ-10",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "p. 79–85",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A logistics firm adopts ML and GenAI for customer and vendor tasks. In 30–40 words (2–3 sentences): (1) contrast supervised vs. unsupervised learning, (2) note one GenAI task, and (3) state one bias or security safeguard.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "supervised",
      "extract",
      "safe"
    ],
    "modelAnswer": "Supervised learning predicts from labeled history, while unsupervised learning groups unlabeled items, and GenAI can extract order facts quickly. Checking for training bias, keeping human accountability, and encrypting sensitive data keep operations safe."
  },
  {
    "id": "F-LAQ-01",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 7",
    "page": "p. 93–97",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A shipping clerk wants clear AI summaries of daily customs delays. In 30–40 words (2–3 sentences): (1) state a role and logistics context, (2) set a clear format rule, and (3) explain why refining prompts helps.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "role",
      "format",
      "refine"
    ],
    "modelAnswer": "Ask the AI as a customs coordinator reviewing today's port delays, using a short bullet list with delay reasons. Refining the prompt after checking the first draft improves clarity and keeps summaries concise for team action."
  },
  {
    "id": "F-LAQ-02",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 7",
    "page": "p. 95–98",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A planner uses AI to check shipping rules across multiple cities. In 30–40 words (2–3 sentences): (1) explain when few-shot examples help, (2) explain Chain-of-Thought steps, and (3) note why checking outputs matters.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "example",
      "step",
      "check"
    ],
    "modelAnswer": "Few-shot examples show the AI exact formatting rules, while step-by-step reasoning reduces mistakes on multi-part city checks. Planners still review outputs carefully so no wrong rule reaches live dispatch teams."
  },
  {
    "id": "F-LAQ-03",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 8",
    "page": "p. 107–112",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A finance team copies 300 standard delivery receipts into an old app daily. In 30–40 words (2–3 sentences): (1) explain how an RPA bot works, (2) name what a recorder and orchestrator do, and (3) state one task to keep human.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "bot",
      "orchestrator",
      "human"
    ],
    "modelAnswer": "An RPA bot mimics screen clicks to enter routine receipts fast, while a recorder builds steps and an orchestrator schedules runs. Unusual customer disputes stay with human staff who use judgment and care."
  },
  {
    "id": "F-LAQ-04",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 8",
    "page": "p. 108–113",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "An operations manager considers RPA for order entry. In 30–40 words (2–3 sentences): (1) state two good-fit traits of the task, (2) explain why screen stability matters, and (3) mention one operational gain.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "rule",
      "screen",
      "speed"
    ],
    "modelAnswer": "Repetitive, rule-based order entry fits RPA well when screen layouts stay steady without constant layout changes. Automating routine entry speeds up processing and cuts manual typing errors across busy shifts."
  },
  {
    "id": "F-LAQ-05",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 9",
    "page": "p. 119–124",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A warehouse redesigns its order-to-dispatch workflow. In 30–40 words (2–3 sentences): (1) explain mapping the current flow first, (2) contrast an API with RPA, and (3) explain Human-in-the-Loop.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "map",
      "api",
      "human"
    ],
    "modelAnswer": "Mapping the current workflow first removes slow manual steps before automating. Next, APIs link modern apps directly while RPA handles legacy screens. Finally, Human-in-the-Loop pauses high-value orders so a manager can approve them safely."
  },
  {
    "id": "F-LAQ-06",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 9",
    "page": "p. 121–124",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "Scanned supplier invoices arrive as images and must update an old system. In 30–40 words (2–3 sentences): (1) state the trigger and condition logic, (2) explain how AI + RPA work together, and (3) state one benefit.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "trigger",
      "ai",
      "rpa"
    ],
    "modelAnswer": "When a new invoice arrives as a trigger, AI reads text from the image and an RPA bot enters approved fields into the old system. A rule routes large totals for review, saving hours."
  },
  {
    "id": "F-LAQ-07",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 10",
    "page": "p. 133–138",
    "clo": "CLO 2.1",
    "inference": "L2",
    "stem": "A retail chain tracks stock across 50 stores. In 30–40 words (2–3 sentences): (1) explain ETL's role, (2) state how a cloud platform and BI dashboard help, and (3) explain an automated alert.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "etl",
      "dashboard",
      "alert"
    ],
    "modelAnswer": "ETL cleans and combines raw store data into a cloud platform so BI dashboards show live stock clearly. When stock hits a low threshold, an automatic alert triggers timely restocking."
  },
  {
    "id": "F-LAQ-08",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 10",
    "page": "p. 134–139",
    "clo": "CLO 2.2",
    "inference": "L3",
    "stem": "A cold-storage manager wants faster action on temperature and stock alerts. In 30–40 words (2–3 sentences): (1) link analytics to automation, (2) note why draft orders help, and (3) state one data quality need.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "analytics",
      "alert",
      "clean"
    ],
    "modelAnswer": "Analytics spots threshold breaches early while automation sends instant alerts or draft reorders to speed up response. Keeping a human check on draft orders and clean source data prevents costly mistakes."
  },
  {
    "id": "F-LAQ-09",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 11",
    "page": "p. 145–151",
    "clo": "CLO 2.2",
    "inference": "L2",
    "stem": "A beverage distributor prepares for summer heatwaves and new drinks. In 30–40 words (2–3 sentences): (1) contrast AI forecasting with moving averages, (2) explain time-series or ensemble models, and (3) note Black Swan limits.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "forecast",
      "time",
      "black swan"
    ],
    "modelAnswer": "AI forecasting uses weather and season signals rather than looking only at past moving averages, while time-series and ensemble models improve accuracy. Sudden Black Swan shocks still require human judgment and flexible backup plans."
  },
  {
    "id": "F-LAQ-10",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 12",
    "page": "p. 157–165",
    "clo": "CLO 3.1",
    "inference": "L3",
    "stem": "A logistics firm leads a multi-team digital transformation. In 30–40 words (2–3 sentences): (1) explain breaking data silos and running a pilot, (2) note security or shared records, and (3) explain team training.",
    "minWords": 23,
    "targetRange": "30–40 words (2–3 sentences)",
    "keywords": [
      "silo",
      "pilot",
      "training"
    ],
    "modelAnswer": "Breaking data silos and starting with a small pilot lets teams test changes safely with shared visibility and strong security. Clear roles, teamwork, and hands-on training help staff adopt new tools smoothly."
  }
];
