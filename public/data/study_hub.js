// AIS215 Day-1 Unlocked Midterm & Final Study Material + 150-Question Practice Hub (3-Wall Firewalled from Confidential Exams)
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
    "stem": "Which three parts work together inside an Internet of Things (IoT) tracking system?",
    "options": [
      "Isolated spreadsheets in separate silos",
      "Manual checks on fast pack lines",
      "Sensors, network links, and analytics apps",
      "Testing virtual layouts inside a digital twin"
    ],
    "answer": 2,
    "coaching": "IoT needs smart devices/sensors, a network connection, and software/apps to turn data into action."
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
    "stem": "A truck carrying fresh dates crosses from Saudi Arabia into a neighboring country. Why is a roaming eSIM helpful?",
    "options": [
      "Waiting for full breakdowns before fixing motors",
      "Collecting random tables before defining one goal",
      "It prints customs papers inside the cabin",
      "It keeps cellular data connected across networks"
    ],
    "answer": 3,
    "coaching": "An eSIM lets connected trackers switch mobile carriers smoothly across regions without losing live data."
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
    "stem": "Vibration sensors on a conveyor motor warn mechanics three days before a belt snaps. What practice is this?",
    "options": [
      "Emergency repair after a full breakdown",
      "Early predictive maintenance before failure",
      "Separate department Excel data silos",
      "Manual counting of empty storage shelves"
    ],
    "answer": 1,
    "coaching": "Spotting early wear signals before a breakdown lets teams schedule maintenance calmly during quiet hours."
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
    "stem": "A grocery depot uses smart shelves that sense when yogurt packs run low. How does this help store staff?",
    "options": [
      "It alerts staff to restock before shelves empty",
      "Waiting for full breakdowns before fixing motors",
      "Testing virtual layouts inside a digital twin",
      "Reporting a skewed mean distorted by outliers"
    ],
    "answer": 0,
    "coaching": "Smart shelves monitor stock levels in real time and warn teams before items run out on display."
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
    "stem": "What is a supply chain Control Tower in plain everyday words?",
    "options": [
      "Collecting random tables before defining one goal",
      "Storing raw unstructured voice notes without tags",
      "One central screen showing live supply operations",
      "Filtering tables only after deploying live models"
    ],
    "answer": 2,
    "coaching": "A control tower gives managers one live view across shipments, stock, and routes so they can spot delays fast."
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
    "stem": "A warehouse manager tests two new packing-aisle layouts on a virtual copy before moving real racks. Which tool is used?",
    "options": [
      "Using a single Boolean flag for prices",
      "Testing virtual layouts inside a digital twin",
      "A digital twin simulation of the facility",
      "Reporting a skewed mean distorted by outliers"
    ],
    "answer": 2,
    "coaching": "A digital twin mirrors real operations digitally so teams can test changes safely before touching the real floor."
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
    "stem": "Why is testing a route change in a digital twin safer than testing it first on live customer orders?",
    "options": [
      "It avoids real delays and disruption",
      "Manual checks on fast pack lines",
      "It removes any need for data",
      "It erases old supplier contracts fast"
    ],
    "answer": 0,
    "coaching": "Simulating changes virtually lets teams see bottlenecks or delays before real cargo or customers feel the impact."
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
    "stem": "A company buys 300 temperature sensors for pallets but skips network coverage and alerts. What is the main risk?",
    "options": [
      "The internet stops working across the city",
      "Trucks lose their GPS antennas on highways",
      "Data stays trapped without timely team action",
      "Testing virtual layouts inside a digital twin"
    ],
    "answer": 2,
    "coaching": "Without connectivity and software alerts, raw sensor readings cannot reach people in time to prevent spoilage."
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
    "stem": "A port control tower shows a ship delayed by six hours and three waiting trucks. What is the smartest next step?",
    "options": [
      "Cancel all future deliveries for the month",
      "Reschedule truck arrivals to cut idle waiting",
      "Move the warehouse to another country tonight",
      "Turn off live tracking on every vessel"
    ],
    "answer": 1,
    "coaching": "Live visibility across ship and truck schedules lets dispatchers adjust arrival slots and cut port congestion."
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
    "stem": "Why do beverage planners run AI demand models before summer holidays?",
    "options": [
      "By ordering right stock before peak demand",
      "Testing virtual layouts inside a digital twin",
      "By cutting warehouse truck gate hours",
      "By printing thicker cardboard box labels"
    ],
    "answer": 0,
    "coaching": "AI demand models use past sales and seasonal spikes to order the right stock early and avoid empty shelves."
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
    "stem": "Heavy traffic slows Ring Road near Riyadh during rush hour. How does AI route optimization help delivery vans?",
    "options": [
      "It picks faster live paths to save time",
      "Using a single Boolean flag for prices",
      "It prints paper maps for every street",
      "It locks van doors until evening shifts"
    ],
    "answer": 0,
    "coaching": "Route optimization checks live traffic and stop constraints to guide drivers along quicker, more efficient paths."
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
    "stem": "Overhead cameras spot dented cans moving along a packing line and flag them immediately. Which AI area is this?",
    "options": [
      "A supplier score table for late invoices",
      "Manual checks on fast pack lines",
      "A voice chatbot answering phone calls",
      "Computer vision inspecting visual item quality"
    ],
    "answer": 3,
    "coaching": "Computer vision lets systems 'see' images or video to spot damaged goods, wrong labels, or missing items."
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
    "stem": "A procurement team compares five parts suppliers using past on-time delivery and defect rates. What AI use is this?",
    "options": [
      "Separate department Excel data silos",
      "Supplier risk and performance scoring",
      "Designing new company logos for vans",
      "Calculating monthly staff salary tax"
    ],
    "answer": 1,
    "coaching": "Scoring suppliers on past reliability helps buyers spot high-risk vendors before orders get stuck."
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
    "stem": "Customers message a delivery app asking 'Where is my parcel?' at midnight. How does a logistics chatbot help?",
    "options": [
      "It checks status and replies instantly 24/7",
      "It drives the delivery van to the door",
      "Testing virtual layouts inside a digital twin",
      "It packs boxes inside the fulfillment center"
    ],
    "answer": 0,
    "coaching": "Chatbots answer routine tracking questions right away, freeing human agents for complex customer issues."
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
    "stem": "Why is over-ordering slow-moving items costly for a warehouse even when shelves look full?",
    "options": [
      "Using a single Boolean flag for prices",
      "Testing virtual layouts inside a digital twin",
      "It ties up cash and crowds storage space",
      "Reporting a skewed mean distorted by outliers"
    ],
    "answer": 2,
    "coaching": "Too much slow stock locks up working capital and takes up valuable rack space needed for fast sellers."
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
    "stem": "In a busy fulfillment center, what role do Autonomous Guided Vehicles (AGVs) play alongside human pickers?",
    "options": [
      "They write annual safety policy manuals",
      "They move heavy racks or totes safely",
      "They negotiate prices with overseas mills",
      "Using a single Boolean flag for prices"
    ],
    "answer": 1,
    "coaching": "AGVs follow set paths or sensors to move heavy loads steadily, reducing walking fatigue and lifting strain."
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
    "stem": "A shipping alert warns that a Red Sea lane faces weather delays. How does an AI risk alert help early?",
    "options": [
      "Using a single Boolean flag for prices",
      "Testing virtual layouts inside a digital twin",
      "Reporting a skewed mean distorted by outliers",
      "It gives time to shift stock or routes"
    ],
    "answer": 3,
    "coaching": "Early risk alerts give planners lead time to reroute cargo, use backup stock, or warn customers ahead of time."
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
    "stem": "Which three areas combine in practical logistics data science?",
    "options": [
      "Manual checks on fast pack lines",
      "Math/stats, computing tools, and supply knowledge",
      "Collecting random tables before defining one goal",
      "Storing raw unstructured voice notes without tags"
    ],
    "answer": 1,
    "coaching": "Useful supply chain data work blends numbers/logic, software tools, and real logistics domain understanding."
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
    "stem": "Which example below is structured data in a warehouse system?",
    "options": [
      "A driver voice note recorded on radio",
      "A blurry photo of a torn carton",
      "A clean table with Order_ID and Weight_kg",
      "A long email describing a road block"
    ],
    "answer": 2,
    "coaching": "Structured data fits neatly into rows and columns with clear fields like IDs, dates, and weights."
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
    "stem": "Why is unstructured data—such as PDFs, photos, and free-text notes—harder for basic tables to read directly?",
    "options": [
      "It deletes itself after one hour",
      "It lacks fixed columns and uniform labels",
      "It cannot be opened on any computer",
      "It always contains zero useful facts"
    ],
    "answer": 1,
    "coaching": "Unstructured text, images, and audio do not sit in neat rows and columns until organized or extracted."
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
    "stem": "A delivery log has blank dates, duplicate order rows, and 'Jdh' alongside 'Jeddah'. Which step fixes this first?",
    "options": [
      "Buying ten new delivery trucks immediately",
      "Publishing the raw report to all clients",
      "Deleting every record from the last year",
      "Data cleaning before building charts or models"
    ],
    "answer": 3,
    "coaching": "Cleaning duplicates, missing values, and inconsistent labels prevents 'garbage in, garbage out' errors."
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
    "stem": "An analyst makes simple bar charts of weekly returns to spot spikes and odd entries. What step is this?",
    "options": [
      "Exploratory Data Analysis (EDA) with charts",
      "Hiring night guards for the warehouse",
      "Manual checks on fast pack lines",
      "Signing a lease for a new office"
    ],
    "answer": 0,
    "coaching": "EDA uses charts and summaries to explore patterns, spot unusual spikes, and check data quality."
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
    "stem": "Why must a data project start by defining the clear business problem before collecting lots of data?",
    "options": [
      "It guarantees zero delays on every road",
      "It keeps data work focused on real goals",
      "It stops computers from saving any files",
      "It removes the need to check numbers"
    ],
    "answer": 1,
    "coaching": "Starting with a clear business question—like cutting late deliveries—keeps team effort tied to a real outcome."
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
    "stem": "What does a data type (such as text vs. number vs. date) tell a system about a column?",
    "options": [
      "How values are stored and what operations fit",
      "Testing virtual layouts inside a digital twin",
      "How many miles a van can drive empty",
      "Reporting a skewed mean distorted by outliers"
    ],
    "answer": 0,
    "coaching": "Knowing whether a field is a number, date, or text label tells tools how to sort, filter, or calculate it."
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
    "stem": "After a model goes live, season patterns shift and errors rise. Which step keeps the solution reliable?",
    "options": [
      "Stopping all shipments until next winter",
      "Hiding error reports from the whole team",
      "Monitoring performance and retraining with new data",
      "Replacing every barcode with hand numbers"
    ],
    "answer": 2,
    "coaching": "Models need ongoing checks and updates with fresh data when customer habits or seasons change."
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
    "stem": "Four deliveries take 2, 2, 3, and 28 hours because of one road closure. Which number gives a fairer typical trip?",
    "options": [
      "The extreme 28-hour closure delay alone",
      "The median middle value of 2.5 hours",
      "A random guess without checking times",
      "The sum of all four trips combined"
    ],
    "answer": 1,
    "coaching": "The median resists extreme outliers like a 28-hour closure better than the mean average does."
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
    "stem": "In a list of order sizes, what does the Mode tell a warehouse planner?",
    "options": [
      "The largest number in the entire table",
      "The sum divided by the total rows",
      "The value that appears most often",
      "The smallest number in the entire table"
    ],
    "answer": 2,
    "coaching": "The mode is the most frequent value—useful for spotting the most common box count or order size."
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
    "stem": "Route A has a small standard deviation in arrival time, while Route B has a large one. What does this mean?",
    "options": [
      "Route B has zero traffic lights anywhere",
      "Route A is longer than Route B always",
      "Route A is steadier; Route B swings widely",
      "Route A never uses any fuel at all"
    ],
    "answer": 2,
    "coaching": "A smaller standard deviation means values cluster tightly around the average; a larger one shows wider spread."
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
    "stem": "In plain terms, what does a probability of 0.80 (or 80%) mean for an on-time morning dispatch?",
    "options": [
      "80 trucks will break down on the road",
      "About 8 out of 10 similar dispatches succeed",
      "There is zero chance of any delay",
      "Testing virtual layouts inside a digital twin"
    ],
    "answer": 1,
    "coaching": "Probability runs from 0 (impossible) to 1 (certain); 0.80 means high likelihood across repeated cases."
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
    "stem": "Without writing code, what is the main job of the Pandas library in data work?",
    "options": [
      "Working with tables, rows, and columns cleanly",
      "Testing virtual layouts inside a digital twin",
      "Printing shipping labels on thermal rolls",
      "Steering delivery vans on city highways"
    ],
    "answer": 0,
    "coaching": "Pandas is built for loading, filtering, grouping, and cleaning tabular data like spreadsheets and databases."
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
    "stem": "What is the main job of Matplotlib (and Seaborn) when analyzing supply chain numbers?",
    "options": [
      "Sending SMS alerts to highway drivers",
      "Testing virtual layouts inside a digital twin",
      "Reporting a skewed mean distorted by outliers",
      "Creating charts and visual graphs from data"
    ],
    "answer": 3,
    "coaching": "Matplotlib and Seaborn turn numerical data into clear visual charts like bar graphs, lines, and distributions."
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
    "stem": "Why is checking spread/variation—not just the average—vital when setting safety stock levels?",
    "options": [
      "Averages always equal zero on weekends",
      "Big demand swings cause stockouts if ignored",
      "Spread removes the need to count items",
      "Testing virtual layouts inside a digital twin"
    ],
    "answer": 1,
    "coaching": "Even a calm average can hide sharp demand spikes that empty shelves if safety stock is too thin."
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
    "stem": "A manager sees most daily parcel counts sit near the middle of a bell-shaped curve. What is that pattern?",
    "options": [
      "A single order from one customer",
      "Testing virtual layouts inside a digital twin",
      "Manual checks on fast pack lines",
      "A normal distribution clustered near center"
    ],
    "answer": 3,
    "coaching": "A normal distribution clusters most observations around the center, tapering off toward rare extremes."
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
    "stem": "A team wants to group 20,000 shipment rows by city and find late counts fast. Which tool role fits?",
    "options": [
      "A tabular data tool like Pandas",
      "A physical barcode scanner gun",
      "Manual checks on fast pack lines",
      "A manual paper ledger book"
    ],
    "answer": 0,
    "coaching": "Grouping and summarizing large multi-row tables by category is core tabular data work."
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
    "stem": "In plain-English automation logic, what is a variable like Safety_Stock = 50?",
    "options": [
      "A locked door at the main gate",
      "A named holder storing a changeable value",
      "A paper receipt signed by a driver",
      "Using a single Boolean flag for prices"
    ],
    "answer": 1,
    "coaching": "A variable gives a name to a value—like a stock threshold or order count—so rules can check and update it."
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
    "stem": "What does a Boolean value represent in simple automation rules?",
    "options": [
      "Manual checks on fast pack lines",
      "A list of ten delivery street names",
      "True or False decision state (yes/no)",
      "A color photo of a shipping box"
    ],
    "answer": 2,
    "coaching": "Boolean logic works with two clear states—True or False—such as whether an order is paid or delayed."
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
    "stem": "A rule says: IF Stock_Left < 25 THEN Send_Reorder_Alert ELSE Do_Nothing. What happens when Stock_Left = 18?",
    "options": [
      "It does nothing and hides the number",
      "It sends a reorder alert automatically",
      "It doubles the warehouse floor area",
      "It deletes the entire product catalog"
    ],
    "answer": 1,
    "coaching": "Since 18 is less than 25, the IF condition is true and the action runs."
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
    "stem": "A script checks 500 order rows one by one to flag overdue items. Which concept repeats the step across all rows?",
    "options": [
      "Manual checks on fast pack lines",
      "Virtual digital twin floor models",
      "A manual phone call per row",
      "A Loop repeating steps over items"
    ],
    "answer": 3,
    "coaching": "A loop repeats the same check or action across every item in a list or table without rewriting the rule 500 times."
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
    "stem": "Why do teams group a repeated calculation into a reusable function?",
    "options": [
      "To run clean logic without copy-pasting",
      "To make monitors show larger fonts",
      "Manual checks on fast pack lines",
      "To erase timestamps from every log"
    ],
    "answer": 0,
    "coaching": "A function packages a clear step once so teams can reuse it cleanly across workflows."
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
    "stem": "Why is adding a timestamp (date and time) essential when logging delivery updates?",
    "options": [
      "It makes heavy boxes weigh less",
      "Using a single Boolean flag for prices",
      "It removes the need for drivers",
      "It proves exact order and delay timing"
    ],
    "answer": 3,
    "coaching": "Timestamps show when events happened, helping teams measure delays, SLAs, and exact handoff times."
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
    "stem": "An automated script tries to read a file that is missing today. Why include error handling?",
    "options": [
      "Testing virtual layouts inside a digital twin",
      "To log the issue safely instead of crashing",
      "To speed up trucks on desert roads",
      "Reporting a skewed mean distorted by outliers"
    ],
    "answer": 1,
    "coaching": "Error handling catches unexpected problems—like a missing file—so the system alerts someone cleanly instead of breaking."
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
    "stem": "In plain terms, what does an API let two software programs do?",
    "options": [
      "Exchange structured requests and data directly",
      "Manual checks on fast pack lines",
      "Print paper tickets at a gate booth",
      "Measure room heat with a thermometer"
    ],
    "answer": 0,
    "coaching": "An API acts like a structured service counter so one software system can request or send data to another."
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
    "stem": "In Supervised Learning, how does a model learn to predict whether a shipment will be 'On Time' or 'Late'?",
    "options": [
      "By training on past examples with labels",
      "By counting empty shelves at midnight",
      "By printing paper receipts in bulk",
      "By guessing randomly without past data"
    ],
    "answer": 0,
    "coaching": "Supervised learning studies historical examples that already have target labels so it can predict new cases."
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
    "stem": "What does Unsupervised Learning (such as clustering) do when data has no pre-assigned labels?",
    "options": [
      "Drives delivery vans along fixed routes",
      "Deletes every row with missing text",
      "Groups similar items together by patterns",
      "Prints shipping labels with barcodes"
    ],
    "answer": 2,
    "coaching": "Unsupervised clustering finds natural groupings among unlabeled records, such as similar buying patterns."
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
    "stem": "Which everyday supply chain task fits Generative AI extraction best?",
    "options": [
      "Cooling frozen fish in a cold room",
      "Testing virtual layouts inside a digital twin",
      "Reporting a skewed mean distorted by outliers",
      "Pulling order ID, date, and city from text"
    ],
    "answer": 3,
    "coaching": "Generative AI can read unstructured emails or notes and pull out key fields like order IDs and delivery dates."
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
    "stem": "A supervisor pastes 60 customer support messages and asks GenAI to sort them into 'Delay', 'Damage', or 'Billing'. What is this?",
    "options": [
      "Text classification into clear categories",
      "Calculating monthly fuel tax rates",
      "Isolated spreadsheets in separate silos",
      "Separate department Excel data silos"
    ],
    "answer": 0,
    "coaching": "Classification assigns items or messages into predefined categories so teams can route them faster."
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
    "stem": "If past hiring or vendor records reflect an unfair old habit, what AI ethics issue can appear?",
    "options": [
      "Zero need for human review anywhere",
      "Faster internet speeds across all offices",
      "Automatic error-free math on every bill",
      "Historical bias repeated in model outputs"
    ],
    "answer": 3,
    "coaching": "Models learn patterns from historical data; unfair past patterns can create biased recommendations."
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
    "stem": "Why is human accountability essential even when an AI tool suggests a supplier or route?",
    "options": [
      "AI understands common sense like people",
      "Humans never need to check risky outputs",
      "Humans own decisions and real-world impact",
      "Manual checks on fast pack lines"
    ],
    "answer": 2,
    "coaching": "People—not software—remain accountable for safety, fairness, and business decisions."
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
    "stem": "How does encryption protect sensitive logistics and customer data?",
    "options": [
      "Sharing private vendor tables without data encryption",
      "Plotting charts before cleaning duplicate order rows",
      "Training unsupervised clusters on unlabeled order logs",
      "It scrambles data so unauthorized eyes cannot read it"
    ],
    "answer": 3,
    "coaching": "Encryption turns readable data into coded form so people without the right key cannot read it in transit or storage."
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
    "stem": "A warehouse clerk needs only to view stock levels, not edit payroll or vendor bank accounts. Which rule helps?",
    "options": [
      "Separate department Excel data silos",
      "Leaving unlocked laptops on public desks",
      "Posting customer phone numbers on walls",
      "Role-based access control limiting permissions"
    ],
    "answer": 3,
    "coaching": "Access control gives each role only the permissions needed for its job, reducing accidental or unauthorized changes."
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
    "stem": "Why should a logistics planner write clear, direct instructions instead of vague hints in an AI prompt?",
    "options": [
      "Vague hints make the internet connection run faster",
      "Clear words prevent the AI from guessing wrong",
      "Short hints automatically print paper shipping labels",
      "Long guesses delete old warehouse stock spreadsheets"
    ],
    "answer": 1,
    "coaching": "Generative AI predicts likely text; clear instructions narrow its choices so it does not guess wrong."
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
    "stem": "A buyer asks an AI: 'Check these late orders.' The AI writes a general essay instead of a table. What is missing?",
    "options": [
      "A specific output format rule",
      "A longer supplier street address",
      "A new wireless computer mouse",
      "Accepting first AI drafts unedited"
    ],
    "answer": 0,
    "coaching": "Without a format constraint (such as 'reply in a 3-column table'), an LLM defaults to general paragraphs."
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
    "stem": "A planner adds 'Act as a cold-chain customs compliance officer' at the start of a prompt. What element is this?",
    "options": [
      "Turning off cloud security checks",
      "Adding a clear role persona",
      "Printing blank truck gate passes",
      "Erasing old shipping invoice files"
    ],
    "answer": 1,
    "coaching": "Assigning a professional role persona sets the right tone, vocabulary, and priorities for the AI response."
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
    "stem": "When does a logistics clerk use Zero-shot prompting with a Large Language Model?",
    "options": [
      "Keeping sales and warehouse logs in separate silos",
      "When pasting ten sample tables before asking",
      "Averaging zero past sales rows on brand-new items",
      "When asking a direct task without giving examples"
    ],
    "answer": 3,
    "coaching": "Zero-shot prompting gives the model a clear task directly with zero input-output examples."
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
    "stem": "An operations clerk wants an AI to format 50 messy port notices identically. Why does she paste two sample pairs first?",
    "options": [
      "To show the exact pattern via few-shot prompting",
      "Averaging zero past sales rows on brand-new items",
      "Keeping sales and warehouse logs in separate silos",
      "To lock other staff out of the computer"
    ],
    "answer": 0,
    "coaching": "Few-shot prompting uses 2–3 input/output examples so the AI copies your exact structure reliably."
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
    "stem": "A route planner asks an AI to calculate fuel stops and adds: 'Show your reasoning step by step.' Which method is this?",
    "options": [
      "Automating duplicate steps",
      "Step-by-step math prompts",
      "Isolated department silos",
      "Chain-of-Thought step-by-step prompting"
    ],
    "answer": 3,
    "coaching": "Chain-of-Thought prompting instructs the AI to break down intermediate logic steps, cutting math and planning errors."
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
    "stem": "Which prompt below gives the clearest constraints for drafting a supplier delay update?",
    "options": [
      "Make a long story about shipping around Saudi Arabia",
      "Draft a 35-word formal email explaining a 2-day port delay",
      "Automating six messy steps before cutting duplicate work",
      "Launching new software across depots without pilot tests"
    ],
    "answer": 1,
    "coaching": "The correct option combines length (35-word), tone (formal), purpose (explaining), and real logistics context (2-day port delay)."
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
    "stem": "A junior analyst gets a 300-word AI draft when she only needs a quick WhatsApp alert. What should she do next?",
    "options": [
      "Copy the whole essay into an invoice",
      "Typing vague two-word prompts without format limits",
      "Refine the prompt with a 25-word limit",
      "Print all 300 words for every driver"
    ],
    "answer": 2,
    "coaching": "Iterative refinement means checking the first output and tightening prompt constraints (such as word count) until it fits."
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
    "stem": "What is a Robotic Process Automation (RPA) bot in a supply chain office?",
    "options": [
      "Typing vague two-word prompts without format limits",
      "Software that mimics human clicks and typing",
      "Skipping hands-on floor training during system rollout",
      "Relying only on backward-looking simple moving averages"
    ],
    "answer": 1,
    "coaching": "RPA bots are software workers—not physical robots—that log into apps, click buttons, copy fields, and type data."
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
    "stem": "Why do companies deploy RPA bots on legacy desktop software instead of rebuilding the whole IT system?",
    "options": [
      "RPA bots work through existing user screens",
      "Typing vague two-word prompts without format limits",
      "RPA bots erase old customer order records",
      "Skipping hands-on floor training during system rollout"
    ],
    "answer": 0,
    "coaching": "Because RPA interacts with the user interface (UI) just like a clerk, it avoids expensive core-system rewrites."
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
    "stem": "Which supply chain activity is a poor fit for a standard rule-based RPA bot?",
    "options": [
      "Downloading daily carrier CSV reports at 6 AM",
      "Handling angry VIP clients with unique complaints",
      "Matching standard PO numbers against digital receipts",
      "Copying 400 tracking codes into an ERP form"
    ],
    "answer": 1,
    "coaching": "Standard RPA follows fixed rules; emotional complaints and unique exceptions require human empathy and judgment."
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
    "stem": "A finance clerk spends three hours every morning copying standard freight charges from emails into SAP. What is the main gain from RPA?",
    "options": [
      "Slower payments to overseas shipping lines",
      "Faster processing with zero typing mistakes",
      "Higher overtime hours for night clerks",
      "Rolling out tools without staff training"
    ],
    "answer": 1,
    "coaching": "Software bots execute repetitive copy-paste steps in minutes with 100% rule consistency and zero fatigue typos."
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
    "stem": "Which pair below names two widely used RPA platforms in business operations?",
    "options": [
      "Accepting first AI drafts unedited",
      "Static monthly charts after stockouts",
      "UiPath and Microsoft Power Automate",
      "Automating messy steps without mapping"
    ],
    "answer": 2,
    "coaching": "UiPath and Microsoft Power Automate (alongside Automation Anywhere and Blue Prism) are leading RPA tools."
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
    "stem": "A non-programmer supervisor clicks 'Record' in Power Automate Desktop and performs an invoice upload once. What happens?",
    "options": [
      "Keeping sales and warehouse logs in separate silos",
      "Loading raw uncleaned files before the Transform step",
      "The tool turns her clicks into repeatable bot steps",
      "Using fragile screen-click bots instead of cloud APIs"
    ],
    "answer": 2,
    "coaching": "An RPA Recorder captures mouse clicks and keystrokes and converts them into an editable automation sequence."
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
    "stem": "A logistics company runs 15 software bots across finance, customs, and stock control. Which component schedules and monitors them all?",
    "options": [
      "Rolling out tools without staff training",
      "The central Orchestrator or Control Room",
      "Skipping manager approval on big bills",
      "Ignoring live weather and holiday cues"
    ],
    "answer": 1,
    "coaching": "The Orchestrator (or Control Room) acts as the central hub to schedule bot runs, assign queues, and log errors."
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
    "stem": "A bot stops working every Friday because the supplier changes its website layout weekly. Which RPA requirement failed?",
    "options": [
      "Loading raw uncleaned files before the Transform step",
      "Keeping sales and warehouse logs in separate silos",
      "The user screen must remain stable and predictable",
      "Averaging zero past sales rows on brand-new items"
    ],
    "answer": 2,
    "coaching": "Screen-based RPA relies on consistent screen layouts; frequent UI changes break where the bot expects to click."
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
    "stem": "How does Workflow Automation improve operations beyond automating a single isolated button click?",
    "options": [
      "It connects multi-step handoffs across teams smoothly",
      "Skipping hands-on floor training during system rollout",
      "It disconnects warehouse stock from sales apps",
      "Typing vague two-word prompts without format limits"
    ],
    "answer": 0,
    "coaching": "Workflow automation links end-to-end steps (intake -> validation -> approval -> dispatch) across departments."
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
    "stem": "Before building an automated return-order flow, a team draws a 5-box map of how clerks handle returns today. Why?",
    "options": [
      "To waste ink before buying new computers",
      "To hide delays from the warehouse director",
      "To copy broken steps into the new app",
      "To spot and remove slow manual bottlenecks first"
    ],
    "answer": 3,
    "coaching": "Mapping the 'As-Is' process exposes duplicate checks and delays so you fix the workflow before automating it."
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
    "stem": "In a workflow diagram, a new customer web order arrives and starts the fulfillment sequence. What is this starting event called?",
    "options": [
      "An unattended night bot",
      "A manual paper archive",
      "A workflow Trigger event",
      "A yearly tax audit"
    ],
    "answer": 2,
    "coaching": "Every automated workflow begins with a Trigger (such as a form submission, incoming email, or low-stock alert)."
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
    "stem": "In an automated leave-and-shift workflow, requests under 2 days auto-approve, while requests over 2 days route to a supervisor. What is this rule?",
    "options": [
      "A conditional branching rule (If / Else)",
      "Typing vague two-word prompts without format limits",
      "A random lottery draw for drivers",
      "Skipping hands-on floor training during system rollout"
    ],
    "answer": 0,
    "coaching": "Conditions (If / Else branches) split workflow paths automatically based on business rules like duration or cost."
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
    "stem": "Why do IT teams prefer an API connection over screen-scraping RPA when linking two modern cloud apps?",
    "options": [
      "APIs work only when the internet is turned off",
      "APIs print paper receipts on every warehouse desk",
      "APIs require clerks to retype orders every night",
      "APIs exchange data directly without fragile screen clicks"
    ],
    "answer": 3,
    "coaching": "APIs connect software systems cleanly behind the scenes, making them faster and less fragile than screen clicks."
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
    "stem": "Scanned Arabic-English delivery notes arrive as photos, and data must enter a 1999 ERP screen. Which combination solves this?",
    "options": [
      "Automating six messy steps before cutting duplicate work",
      "Intelligent Automation pairing AI reading with RPA typing",
      "Launching new software across depots without pilot tests",
      "Loading raw uncleaned files before the Transform step"
    ],
    "answer": 1,
    "coaching": "Intelligent Automation combines AI (to extract text from unstructured photos/PDFs) with RPA (to type into legacy screens)."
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
    "stem": "An automated customs bot flags a shipment whose declared value jumped 500% and pauses for a compliance officer. Why?",
    "options": [
      "Rolling out tools without staff training",
      "Human-in-the-Loop review prevents costly border errors",
      "Skipping manager approval on big bills",
      "Ignoring live weather and holiday cues"
    ],
    "answer": 1,
    "coaching": "Human-in-the-Loop checkpoints keep humans in control of high-risk exceptions while bots handle routine volume."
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
    "stem": "After automating order approvals, average processing drops from 36 hours to 12 minutes. Which operational benefit is clearest?",
    "options": [
      "More manual data-entry errors every afternoon",
      "Longer queues at every warehouse loading bay",
      "Higher paper consumption across regional offices",
      "Faster cycle time and happier waiting customers"
    ],
    "answer": 3,
    "coaching": "Removing manual waiting queues between departments compresses end-to-end turnaround times dramatically."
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
    "stem": "How do Data Analytics and Automation complement each other in a modern supply chain?",
    "options": [
      "Analytics erases old orders; automation turns off computers",
      "Automating six messy steps before cutting duplicate work",
      "Launching new software across depots without pilot tests",
      "Analytics finds what needs attention; automation acts fast"
    ],
    "answer": 3,
    "coaching": "Analytics turns raw numbers into insights/signals, and automation turns those signals into immediate operational actions."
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
    "stem": "During the Transform step of an ETL pipeline, what happens to raw warehouse records?",
    "options": [
      "Duplicate rows and broken date formats get cleaned",
      "Averaging zero past sales rows on brand-new items",
      "Loading raw uncleaned files before the Transform step",
      "Keeping sales and warehouse logs in separate silos"
    ],
    "answer": 0,
    "coaching": "In ETL (Extract, Transform, Load), Transform standardizes units, fixes dates, and removes duplicates before loading."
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
    "stem": "A retail chain combines sales from 80 stores across Saudi Arabia into one central analytics view. Which platform supports this scale?",
    "options": [
      "Averaging zero past sales rows on brand-new items",
      "Keeping sales and warehouse logs in separate silos",
      "Loading raw uncleaned files before the Transform step",
      "A Cloud Data Platform (such as Azure or AWS)"
    ],
    "answer": 3,
    "coaching": "Cloud Data Platforms centralize high-volume data from dozens of sites with scalable storage and compute power."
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
    "stem": "A logistics director wants live visual charts showing on-time delivery rates by city every morning. Which tool fits best?",
    "options": [
      "Automating six messy steps before cutting duplicate work",
      "Launching new software across depots without pilot tests",
      "Loading raw uncleaned files before the Transform step",
      "A Business Intelligence dashboard like Power BI or Tableau"
    ],
    "answer": 3,
    "coaching": "BI tools (Power BI, Tableau) turn clean data tables into interactive KPI charts and regional drill-downs."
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
    "stem": "A cold-storage dashboard detects room heat rising above 5°C and immediately sends an SMS alert plus a work order. What is this?",
    "options": [
      "Running high-value vendor payouts without human approval",
      "Automated threshold alerting that prevents cargo spoilage",
      "Delayed yearly reporting after goods are ruined",
      "Ignoring upcoming heatwaves and holiday calendar signals"
    ],
    "answer": 1,
    "coaching": "Automated threshold triggers connect live BI monitoring directly to instant notifications and maintenance tickets."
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
    "stem": "Whenever safety stock for medical gloves drops below 200 boxes, an automated workflow generates a draft purchase order. Why keep it as a draft?",
    "options": [
      "So warehouse staff must recount boxes by hand",
      "Because computers cannot send emails over the internet",
      "So a buyer verifies budget and supplier terms first",
      "Keeping sales and warehouse logs in separate silos"
    ],
    "answer": 2,
    "coaching": "Automated draft creation speeds up routine admin while preserving human financial sign-off before money leaves the firm."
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
    "stem": "One branch records weights in kg while another records lbs. Which ETL stage fixes this mismatch before reporting?",
    "options": [
      "The final printing of paper gate exit passes",
      "The Transform stage standardizing units before loading",
      "The Extract stage copying raw files unchanged",
      "The physical loading of boxes onto delivery vans"
    ],
    "answer": 1,
    "coaching": "Unit conversion (lbs -> kg) is a classic Transform rule that keeps combined dashboards accurate."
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
    "stem": "Instead of waiting for Monday morning reports, supervisors see live packing delays at 10 AM and move two workers to Bay 3. What improved?",
    "options": [
      "Faster real-time operational decision-making on the floor",
      "More disconnected files across different warehouse shifts",
      "Higher monthly printing costs for paper wall charts",
      "Longer waiting times for afternoon delivery trucks"
    ],
    "answer": 0,
    "coaching": "Live analytics + alerts let supervisors act during the shift rather than discovering bottlenecks days later."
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
    "stem": "A spreadsheet averages the last 4 weeks of umbrella sales and predicts low demand right before a heavy rainstorm. Why did it miss?",
    "options": [
      "The spreadsheet deleted all numbers from last month",
      "Moving averages check live satellite weather maps hourly",
      "Rainstorms never affect customer buying in any city",
      "Simple moving averages look only backward at past sales"
    ],
    "answer": 3,
    "coaching": "Traditional moving averages assume tomorrow looks like yesterday and cannot see upcoming weather or events."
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
    "stem": "Which extra data source helps an AI model forecast cold-drink demand in Riyadh better than past sales alone?",
    "options": [
      "Typing vague two-word prompts without format limits",
      "Upcoming heatwave forecasts and school holiday dates",
      "Skipping hands-on floor training during system rollout",
      "Relying only on backward-looking simple moving averages"
    ],
    "answer": 1,
    "coaching": "AI Intelligent Forecasting combines internal sales history with external demand drivers like temperature and holidays."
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
    "stem": "Why must daily shipment data stay in strict chronological date order when training a Time-Series forecast model?",
    "options": [
      "Because models learn trends and cycles over time",
      "Because computers cannot sort numbers by date",
      "Because date sorting speeds up delivery vans",
      "Because older orders cost more than new ones"
    ],
    "answer": 0,
    "coaching": "Time-series models rely on sequence order to detect upward/downward trends and weekly/seasonal patterns."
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
    "stem": "A planner combines a time-series model and a regression model so their combined forecast has fewer errors. What is this called?",
    "options": [
      "Deleting historical warehouse stock tables",
      "Turning off automatic reorder notifications",
      "Using an Ensemble forecasting method",
      "Guessing order quantities without any data"
    ],
    "answer": 2,
    "coaching": "Ensemble methods blend multiple models together so one model's blind spot is balanced by another's strength."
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
    "stem": "A manufacturer uses AI to predict how many extra days customs clearance will take during peak season. What is it forecasting?",
    "options": [
      "Office air-conditioning filter prices",
      "Loading raw duplicates before Transform",
      "Automating messy steps without mapping",
      "Supplier and port lead-time variability"
    ],
    "answer": 3,
    "coaching": "Lead-time forecasting predicts arrival delays so buyers can order earlier and avoid factory stockouts."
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
    "stem": "A sudden canal closure blocks global shipping routes overnight, breaking all normal historical patterns. How should planners respond?",
    "options": [
      "Averaging zero past sales rows on brand-new items",
      "Keeping sales and warehouse logs in separate silos",
      "Treat it as a Black Swan shock with human review",
      "Loading raw uncleaned files before the Transform step"
    ],
    "answer": 2,
    "coaching": "Rare, extreme shocks (Black Swans) break historical data rules, requiring human scenario planning alongside AI."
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
    "stem": "A store launches a brand-new electric scooter with zero sales history. How can AI estimate first-month demand?",
    "options": [
      "By comparing similar past launches and search interest",
      "By averaging zero sales to order zero units",
      "Loading raw uncleaned files before the Transform step",
      "By waiting twelve months before stocking any items"
    ],
    "answer": 0,
    "coaching": "AI forecasts new products using look-alike product attributes, market trends, and early pre-order signals."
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
    "stem": "After launching an AI forecast model, actual Ramadan demand shifts slightly. What keeps the model accurate over time?",
    "options": [
      "Locking the model forever without checking errors",
      "Deleting all recent delivery records every Friday",
      "Automating six messy steps before cutting duplicate work",
      "Ongoing monitoring and retraining with fresh sales data"
    ],
    "answer": 3,
    "coaching": "Forecast accuracy decays if buyer habits shift; tracking forecast error and retraining keeps predictions sharp."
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
    "stem": "What does true supply chain Digital Transformation focus on beyond buying new software?",
    "options": [
      "Rolling out tools without staff training",
      "People, redesigned processes, and enabling technology",
      "Closing all branches except one storage room",
      "Replacing every manager with one robot arm"
    ],
    "answer": 1,
    "coaching": "Digital transformation succeeds when people, processes, and technology align—not by buying software alone."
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
    "stem": "What goes wrong when a logistics team automates an old, broken workflow without mapping it first?",
    "options": [
      "Direct cloud APIs stop checking user logins",
      "Clean ETL pipelines remove duplicate order rows",
      "Pilot tests catch floor errors too early",
      "Automating messy steps only speeds up waste"
    ],
    "answer": 3,
    "coaching": "Automating a bad process just makes the old mess run faster; teams should map and improve the workflow first."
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
    "stem": "In supply chain transformation, how does Agility differ from Resilience?",
    "options": [
      "Agility adapts fast; resilience recovers from shocks",
      "Agility removes safety checks; resilience skips data",
      "Typing vague two-word prompts without format limits",
      "Agility stops all trucks; resilience moves offices"
    ],
    "answer": 0,
    "coaching": "Agility is speed in adapting to shifting needs; resilience is the ability to absorb shocks and bounce back."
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
    "stem": "How does a Blockchain shared ledger help multiple supply chain partners working together?",
    "options": [
      "Typing vague two-word prompts without format limits",
      "It cools refrigerated containers on highway roads",
      "It keeps a shared, tamper-evident transaction record",
      "It writes customer marketing emails automatically"
    ],
    "answer": 2,
    "coaching": "Blockchain provides a shared, verifiable history across partners so parties do not argue over conflicting records."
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
    "stem": "Why do companies start Digital Transformation with a small pilot before rolling out across every site?",
    "options": [
      "To test value, catch snags early, and learn safely",
      "To hide new tools from every team leader",
      "Keeping sales and warehouse logs in separate silos",
      "Averaging zero past sales rows on brand-new items"
    ],
    "answer": 0,
    "coaching": "A focused pilot lets teams test workflows in real conditions, fix issues cheaply, and build confidence before scaling."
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
    "stem": "Sales, warehouse, and transport teams each keep separate spreadsheets that do not sync. What problem is this?",
    "options": [
      "An automated end-to-end cloud control tower",
      "A shared blockchain record across all sites",
      "Disconnected data silos blocking shared visibility",
      "Real-time threshold alerting on a BI screen"
    ],
    "answer": 2,
    "coaching": "Data silos trap information inside single departments or files, slowing cross-team coordination."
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
    "stem": "Why is strong cybersecurity essential when connecting warehouses, cloud platforms, and partner portals?",
    "options": [
      "It protects systems and data from breaches or tampering",
      "It makes delivery trucks run without fuel stops",
      "Automating six messy steps before cutting duplicate work",
      "Launching new software across depots without pilot tests"
    ],
    "answer": 0,
    "coaching": "Connected digital supply chains need strong security—access controls, backups, and protection—against cyber threats."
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
    "stem": "Warehouse clerks worry a new system will replace them or confuse their daily routine. What change step helps most?",
    "options": [
      "Blaming staff whenever a screen looks new",
      "Ignoring questions and changing rules overnight",
      "Clear communication and hands-on team practice",
      "Removing all support guides on launch day"
    ],
    "answer": 2,
    "coaching": "Involving staff early, explaining benefits clearly, and offering hands-on practice build trust and adoption."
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
    "stem": "During a team rollout, two teammates disagree on how to hand off morning order checks. What builds teamwork?",
    "options": [
      "Letting one person do everything while others watch",
      "Averaging zero past sales rows on brand-new items",
      "Agreeing on clear roles, steps, and shared goals",
      "Keeping sales and warehouse logs in separate silos"
    ],
    "answer": 2,
    "coaching": "Clear team roles, shared workflow steps, and mutual check-ins keep handoffs smooth and accountable."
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
    "stem": "Which sequence best matches a healthy supply chain transformation roadmap?",
    "options": [
      "Map current flow, pilot small, then scale safely",
      "Guess demand, ignore alerts, and skip security checks",
      "Delete old logs, hide charts, and stop training",
      "Buy big software first and skip mapping steps"
    ],
    "answer": 0,
    "coaching": "Mapping current needs, running a controlled pilot, and scaling with continuous improvement reduces transformation risk."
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
    "stem": "Give one key difference between structured and unstructured logistics data in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "table",
      "unstructured"
    ],
    "modelAnswer": "Structured data fits neatly into rows and columns, whereas unstructured data includes messy emails, photos, and notes."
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
    "stem": "Explain how Chain-of-Thought prompting helps on a multi-step task in one complete sentence (10–20 words).",
    "minWords": 6,
    "targetRange": "1 complete sentence (10–20 words)",
    "keywords": [
      "step",
      "mistake"
    ],
    "modelAnswer": "Chain-of-Thought prompting guides the model step by step, reducing reasoning mistakes on multi-step tasks."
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
