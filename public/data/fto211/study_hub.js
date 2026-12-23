/**
 * FTO211 — Offline 150-Question Exam Study Hub
 * 9 Unit Blueprints, Arabic Explanations & 150 Exam-Firewall Practice Items
 */

export const STUDY_UNITS = [
  {
    "unit": "Unit 1",
    "exam": "Midterm",
    "sessions": "L01–R01",
    "title": "Introduction to Freight Transport Operations",
    "keyTerms": [
      "Freight",
      "Bulk Cargo",
      "General Cargo",
      "Cold Chain",
      "Perishables",
      "Hazmat"
    ],
    "summary": "Covers freight components, general/perishable/hazmat cargo, handling rules, market segments, and Najd Dates case."
  },
  {
    "unit": "Unit 2",
    "exam": "Midterm",
    "sessions": "L03–R01",
    "title": "Freight Market Dynamics",
    "keyTerms": [
      "Supply and Demand",
      "Freight Rate",
      "Domestic Flow",
      "International Flow",
      "Fuel Surcharge",
      "Freight"
    ],
    "summary": "Covers supply and demand, domestic vs. international flows, fuel/regulation influencers, and Riyadh Season surge."
  },
  {
    "unit": "Unit 3",
    "exam": "Midterm",
    "sessions": "L05–R01",
    "title": "Freight Transport Modes",
    "keyTerms": [
      "Road Freight",
      "Rail Freight",
      "Sea Freight",
      "Air Freight",
      "Intermodal",
      "Multimodal"
    ],
    "summary": "Covers road, rail, sea, air pros/cons, mode selection factors, intermodal vs. multimodal, and Jubail petrochemicals."
  },
  {
    "unit": "Unit 4",
    "exam": "Midterm",
    "sessions": "L07–R02",
    "title": "Freight Operations Planning",
    "keyTerms": [
      "Route Optimization",
      "Load Unitization",
      "Pallet",
      "Container",
      "Cross-Docking",
      "Lead Time"
    ],
    "summary": "Covers route planning, scheduling, pallets/containers/break-bulk unitization, cross-docking, and Dammam supermarkets."
  },
  {
    "unit": "Unit 5",
    "exam": "Midterm",
    "sessions": "L09–R02",
    "title": "Freight Performance Monitoring",
    "keyTerms": [
      "GPS Tracking",
      "TMS",
      "Fleet Management",
      "KPI",
      "Control Tower",
      "OTIF"
    ],
    "summary": "Covers GPS tracking, TMS, fleet KPIs, Control Towers, and Arabian Sands Haulage."
  },
  {
    "unit": "Unit 6",
    "exam": "Final",
    "sessions": "L11–R03",
    "title": "Documentation & Transport Regulations",
    "keyTerms": [
      "Bill of Lading",
      "Commercial Invoice",
      "Packing List",
      "Customs Clearance",
      "Incoterms",
      "EXW"
    ],
    "summary": "Covers B/L, Commercial Invoice, Packing List, ZATCA customs/duties, Incoterms, Free Trade Areas, and quotas."
  },
  {
    "unit": "Unit 7",
    "exam": "Final",
    "sessions": "L13–R03",
    "title": "Freight Cost Management",
    "keyTerms": [
      "Fixed Cost",
      "Variable Cost",
      "Fuel Surcharge",
      "Freight Rate",
      "Cost-Plus Pricing",
      "Incoterms"
    ],
    "summary": "Covers fixed/variable cost components, fuel surcharges, pricing strategies, and Jeddah Swift Delivery."
  },
  {
    "unit": "Unit 8",
    "exam": "Final",
    "sessions": "L15–R04",
    "title": "Risk Management & Insurance",
    "keyTerms": [
      "Contingency Plan",
      "Risk Mitigation",
      "Cold Chain",
      "Cargo Insurance",
      "Bill of Lading",
      "Green Logistics"
    ],
    "summary": "Covers contingency planning, cargo insurance, risk transfer, and Hijaz Pharma Logistics."
  },
  {
    "unit": "Unit 9",
    "exam": "Final",
    "sessions": "L17–R04",
    "title": "Sustainability & Future Trends in Freight",
    "keyTerms": [
      "Green Logistics",
      "Carbon Footprint",
      "Rail Freight",
      "Backhaul",
      "Autonomous Vehicle",
      "Control Tower"
    ],
    "summary": "Covers green logistics, emissions reduction, robotics, autonomous vehicles, AI platforms, and NEOM future logistics."
  }
];

export const OFFLINE_UNIT_AR = {
  "Unit 1": "الوحدة 1: مكونات نقل البضائع وأنواع الشحنات وشروط المناولة الخاصة.",
  "Unit 2": "الوحدة 2: العرض والطلب والتدفقات المحلية والدولية ومؤثرات سوق الشحن.",
  "Unit 3": "الوحدة 3: مقارنة وسائل النقل البري والحديدي والبحري والجوي والنقل المتعدد.",
  "Unit 4": "الوحدة 4: تخطيط المسارات والجدولة وتوحيد الأحمال والتحميل المباشر.",
  "Unit 5": "الوحدة 5: تتبع GPS ونظام TMS ومؤشرات أداء الأسطول وبرج التحكم.",
  "Unit 6": "الوحدة 6: مستندات الشحن والجمارك والإنكوتيرمز ومناطق التجارة الحرة.",
  "Unit 7": "الوحدة 7: مكونات تكلفة الشحن واستراتيجيات التسعير وحساب الأسعار.",
  "Unit 8": "الوحدة 8: إدارة المخاطر وخطط الطوارئ والتأمين على البضائع.",
  "Unit 9": "الوحدة 9: النقل الأخضر والاستدامة والروبوتات والمركبات الذاتية في نيوم."
};

export const PRACTICE_150Q = [
  {
    "id": "FTO211-M-MCQ-001",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1",
    "inference": "L1",
    "stem": "What does the term \"freight\" mean in Saudi logistics?",
    "options": [
      "Paid passenger travel between cities",
      "Empty containers stored at dry ports",
      "Commercial goods moved for business",
      "Daily worker buses inside port gates"
    ],
    "answer": 2,
    "coaching": "Freight means commercial goods transported for trade, not passenger travel or idle boxes."
  },
  {
    "id": "FTO211-M-MCQ-002",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1, 1.2, 2.3",
    "inference": "L1",
    "stem": "A ship carries loose wheat directly inside its hold with no bags. What cargo type is this?",
    "options": [
      "Dry bulk cargo",
      "Cold fresh cargo",
      "Small parcel post",
      "Heavy steel units"
    ],
    "answer": 0,
    "coaching": "Loose unpackaged commodities like grain, sand, or ore move as dry bulk cargo."
  },
  {
    "id": "FTO211-M-MCQ-003",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "What happens to spot rates when shipper demand exceeds available trucks?",
    "options": [
      "Rates drop slowly",
      "Rates stay steady",
      "Rates freeze flat",
      "Rates rise quickly"
    ],
    "answer": 3,
    "coaching": "When fewer trucks are open than shippers need, carriers raise spot market rates."
  },
  {
    "id": "FTO211-M-MCQ-004",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "Diesel jumps 18% overnight on the Riyadh lane. Which line item adjusts a monthly bill fairly?",
    "options": [
      "Demurrage charge",
      "Fuel surcharge",
      "Detention fee",
      "Customs bond fee"
    ],
    "answer": 1,
    "coaching": "A fuel surcharge lets carriers adjust bills when diesel or jet fuel prices swing suddenly."
  },
  {
    "id": "FTO211-M-MCQ-005",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Which freight mode gives the best door-to-door delivery access across cities?",
    "options": [
      "Road freight",
      "Sea freight",
      "Rail freight",
      "Air freight"
    ],
    "answer": 0,
    "coaching": "Trucks use public highways and city streets to reach seller and buyer docks directly."
  },
  {
    "id": "FTO211-M-MCQ-006",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "What separates intermodal shipping from multimodal shipping?",
    "options": [
      "Size of the steel container",
      "Type of border import tariff",
      "Number of transport contracts",
      "Max pallet weight per truck"
    ],
    "answer": 2,
    "coaching": "Intermodal uses a separate contract per carrier, while multimodal uses one contract."
  },
  {
    "id": "FTO211-M-MCQ-007",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "What does a dispatcher try to achieve with route optimization?",
    "options": [
      "Add stops at regional hubs",
      "Cut fuel, miles, and delays",
      "Keep trucks longer at docks",
      "Ship all orders by air lane"
    ],
    "answer": 1,
    "coaching": "Good route planning orders stops smartly to reduce distance, fuel cost, and late drops."
  },
  {
    "id": "FTO211-M-MCQ-008",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Which feature defines a working cross-docking terminal?",
    "options": [
      "Long storage in high shelving",
      "Full retail packing in offices",
      "Monthly audits of parked vans",
      "Fast transfer with no racking"
    ],
    "answer": 3,
    "coaching": "Cross-docking moves arriving cargo straight to outbound trucks with little or no storage."
  },
  {
    "id": "FTO211-M-MCQ-009",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What is the main job of GPS tracking on a freight truck?",
    "options": [
      "Calculate import duty totals",
      "Issue signed Bills of Lading",
      "Book yearly truck insurance",
      "Show live location and route"
    ],
    "answer": 3,
    "coaching": "GPS tracking gives dispatchers real-time visibility into truck position and route path."
  },
  {
    "id": "FTO211-M-MCQ-010",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What does \"Management by Exception\" ask a Control Tower team to do?",
    "options": [
      "Call every on-time truck daily",
      "Focus fast on late shipments",
      "Freeze orders until delays end",
      "Check only monthly paper logs"
    ],
    "answer": 1,
    "coaching": "Teams act quickly on red-alert exceptions while letting normal on-time trips run smoothly."
  },
  {
    "id": "FTO211-M-MCQ-011",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which mode moves urgent, light medical valves internationally in the shortest time?",
    "options": [
      "Air freight",
      "Ocean freight",
      "Rail freight",
      "Road freight"
    ],
    "answer": 0,
    "coaching": "Air freight offers the fastest international transit time for urgent, high-value cargo."
  },
  {
    "id": "FTO211-M-MCQ-012",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A truck delivers to Khobar, Jubail, Dammam, and Hofuf in that order. Why use LIFO loading?",
    "options": [
      "Heavy pallets always sit by doors",
      "Customs scans the rear boxes last",
      "First stop unloads without shifting",
      "Drivers avoid weighing axle loads"
    ],
    "answer": 2,
    "coaching": "Under Last-In, First-Out loading, Stop 1 sits at the rear door for quick unloading."
  },
  {
    "id": "FTO211-M-MCQ-013",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1",
    "inference": "L1",
    "stem": "Which group belongs to fixed freight infrastructure?",
    "options": [
      "Reefer boxes and dry vans",
      "Highways, ports, and rail",
      "TMS apps and GPS trackers",
      "Dock staff and van drivers"
    ],
    "answer": 1,
    "coaching": "Infrastructure covers fixed physical assets like roads, ports, airports, and rail tracks."
  },
  {
    "id": "FTO211-M-MCQ-014",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1, 1.2, 2.3",
    "inference": "L1",
    "stem": "Which safety document must travel with hazardous chemicals on the road?",
    "options": [
      "Packing List Sheet",
      "Proof of Delivery",
      "Commercial Invoice",
      "Safety Data Sheet"
    ],
    "answer": 3,
    "coaching": "A Safety Data Sheet guides drivers and emergency teams on chemical risks and safe handling."
  },
  {
    "id": "FTO211-M-MCQ-015",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "How do planners classify a truck moving electronics from Jeddah to Riyadh?",
    "options": [
      "Ocean import",
      "Export shipment",
      "Domestic flow",
      "Bonded transit"
    ],
    "answer": 2,
    "coaching": "A move starting and ending inside Saudi Arabia is a domestic freight flow with no customs."
  },
  {
    "id": "FTO211-M-MCQ-016",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "What usually follows when stricter driver rest-hour laws take effect?",
    "options": [
      "Safer roads, tighter capacity",
      "Faster trips, cheaper pricing",
      "Longer drives, fewer stopovers",
      "Bigger loads, wider containers"
    ],
    "answer": 0,
    "coaching": "Mandatory rest rules lower fatigue accidents while reducing daily driving hours per truck."
  },
  {
    "id": "FTO211-M-MCQ-017",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "A buyer ships 12,000 dry containers across oceans at minimal unit cost. Which mode fits?",
    "options": [
      "Sea freight",
      "Air freight",
      "Road trucks",
      "Rail wagons"
    ],
    "answer": 0,
    "coaching": "Large ocean container ships spread fuel and crew costs over thousands of boxes per trip."
  },
  {
    "id": "FTO211-M-MCQ-018",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Who holds single end-to-end responsibility under a multimodal contract?",
    "options": [
      "Origin factory clerk",
      "Border tariff officer",
      "Each separate carrier",
      "Multimodal operator"
    ],
    "answer": 3,
    "coaching": "One Multimodal Transport Operator manages every leg, billing, and cargo claim for the buyer."
  },
  {
    "id": "FTO211-M-MCQ-019",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Placing 40 loose cartons onto one shrink-wrapped wooden pallet is called what?",
    "options": [
      "Cross-docking",
      "Load unitization",
      "Customs clearance",
      "Carrier tendering"
    ],
    "answer": 1,
    "coaching": "Unitization groups small cartons into one strong pallet so forklifts move cargo faster."
  },
  {
    "id": "FTO211-M-MCQ-020",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Which product group gains the most from a fast cross-docking hub?",
    "options": [
      "Slow antique home goods",
      "Spare motors kept yearly",
      "Fresh daily food items",
      "Winter coats held off-peak"
    ],
    "answer": 2,
    "coaching": "Fast-moving perishable goods benefit most because cross-docking cuts rack storage time."
  },
  {
    "id": "FTO211-M-MCQ-021",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Which software plans routes, selects carriers, and checks freight invoices?",
    "options": [
      "WMS software",
      "ERP software",
      "TMS software",
      "GPS receiver"
    ],
    "answer": 2,
    "coaching": "A Transport Management System links load planning, carrier booking, and freight bill audits."
  },
  {
    "id": "FTO211-M-MCQ-022",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "An order reaches Dammam on schedule, yet 3 cartons are missing. What is the OTIF result?",
    "options": [
      "Pass both checks",
      "Fail on In-Full",
      "Fail on On-Time",
      "Hold for re-audit"
    ],
    "answer": 1,
    "coaching": "OTIF counts as a pass only when an order arrives both On-Time and completely In-Full."
  },
  {
    "id": "FTO211-M-MCQ-023",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which shipping lane requires no import customs duty or border clearance?",
    "options": [
      "Shanghai to Dammam",
      "London to Riyadh",
      "Houston to Jeddah",
      "Jeddah to Riyadh"
    ],
    "answer": 3,
    "coaching": "Moving cargo between two Saudi cities stays inside one country, so no import duty applies."
  },
  {
    "id": "FTO211-M-MCQ-024",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A hub combines three half-full Riyadh vans into one full trailer. What is the main gain?",
    "options": [
      "Lower cost per carton",
      "Higher empty return miles",
      "Slower dock turn times",
      "Extra manual box sorting"
    ],
    "answer": 0,
    "coaching": "Consolidating partial loads fills trailer space and lowers transport cost for each carton."
  },
  {
    "id": "FTO211-M-MCQ-025",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1",
    "inference": "L1",
    "stem": "Why do modern freight networks rely on IT platforms like a TMS?",
    "options": [
      "Replace vessel space bookings",
      "Avoid checking trailer seals",
      "Cancel written carrier bills",
      "Share live status and alerts"
    ],
    "answer": 3,
    "coaching": "Digital control tools give teams shared visibility to coordinate carriers and flag delays early."
  },
  {
    "id": "FTO211-M-MCQ-026",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1, 1.2, 2.3",
    "inference": "L1",
    "stem": "When is LTL (Less-than-Truckload) a smarter choice than FTL?",
    "options": [
      "Shipping only 3 pallets",
      "Filling a 26-pallet load",
      "Booking one 40ft container",
      "Hauling bulk grain by rail"
    ],
    "answer": 0,
    "coaching": "LTL lets small shippers share one trailer and pay only for the pallet space they use."
  },
  {
    "id": "FTO211-M-MCQ-027",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "Which freight agreement fixes a predictable rate for 6 to 12 months?",
    "options": [
      "Daily spot rate",
      "Air charter fee",
      "Contract rate",
      "Demurrage fine"
    ],
    "answer": 2,
    "coaching": "Long-term contract rates shield shippers from sudden seasonal jumps in the spot market."
  },
  {
    "id": "FTO211-M-MCQ-028",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "A sudden new import tariff on foreign steel often leads Saudi buyers to:",
    "options": [
      "Move steel by express flights",
      "Review local supplier quotes",
      "Switch orders to EXW terms",
      "Delay orders in port yards"
    ],
    "answer": 1,
    "coaching": "Higher tariffs lift landed import costs, making domestic suppliers more price competitive."
  },
  {
    "id": "FTO211-M-MCQ-029",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Why do shippers almost never move sand, gravel, or cement by cargo plane?",
    "options": [
      "Planes reject sealed bags",
      "Rate exceeds product value",
      "Air transit takes too long",
      "Airports ban import filings"
    ],
    "answer": 1,
    "coaching": "High air cost per kilogram makes low-value heavy bulk goods uneconomical to fly."
  },
  {
    "id": "FTO211-M-MCQ-030",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Why do sealed intermodal containers lower cargo damage across mode changes?",
    "options": [
      "Staff repack every pallet",
      "Drivers check boxes often",
      "Goods stay packed inside",
      "Ports inspect each carton"
    ],
    "answer": 2,
    "coaching": "Cranes lift the sealed steel container directly, avoiding manual box handling at each hub."
  },
  {
    "id": "FTO211-M-MCQ-031",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "On a four-stop delivery route, which stop should be loaded last near the rear door?",
    "options": [
      "First delivery stop",
      "Final delivery stop",
      "Third delivery stop",
      "Second delivery stop"
    ],
    "answer": 0,
    "coaching": "Loading Stop 1 last puts it right at the door so drivers unload in clean order."
  },
  {
    "id": "FTO211-M-MCQ-032",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Which tool pair keeps inbound and outbound docks timed cleanly during cross-docking?",
    "options": [
      "Sales charts and ledgers",
      "Fuel bills and rate cards",
      "HS codes and duty tables",
      "ASN labels and ETA feeds"
    ],
    "answer": 3,
    "coaching": "Advance Shipping Notices and live ETAs tell dock teams what arrives before trucks open."
  },
  {
    "id": "FTO211-M-MCQ-033",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What is the main purpose of preventive fleet maintenance?",
    "options": [
      "Repair trucks after stalls",
      "Cut driver overtime bills",
      "Fix wear before breakdowns",
      "Upgrade office Wi-Fi gear"
    ],
    "answer": 2,
    "coaching": "Scheduled oil, tire, and brake checks cut costly highway breakdowns and safety risks."
  },
  {
    "id": "FTO211-M-MCQ-034",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "How does a Logistics Control Tower outperform separate spreadsheets?",
    "options": [
      "Weekly files sent by email",
      "Many portals checked daily",
      "Paper notes kept at gates",
      "Live data on one dashboard"
    ],
    "answer": 3,
    "coaching": "Integrating live GPS, carrier, and warehouse feeds on one screen speeds up decisions."
  },
  {
    "id": "FTO211-M-MCQ-035",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A shipper wants to pick the cheapest separate carrier for rail, truck, and sea legs. Which option fits?",
    "options": [
      "Intermodal booking plan",
      "Multimodal deal",
      "Direct air lift",
      "Express courier"
    ],
    "answer": 0,
    "coaching": "Intermodal shipping lets experienced buyers negotiate separate contracts on each transport leg."
  },
  {
    "id": "FTO211-M-MCQ-036",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which device monitors cold-box temperature live along Highway 40?",
    "options": [
      "TMS invoice checker",
      "GPS with IoT sensor",
      "Dock barcode reader",
      "Paper packing sheet"
    ],
    "answer": 1,
    "coaching": "Telematics units pair GPS with IoT sensors to send live location and temperature alerts."
  },
  {
    "id": "FTO211-M-MCQ-037",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1",
    "inference": "L1",
    "stem": "Fresh dates spoil after a five-hour port gate delay. What system lesson does this show?",
    "options": [
      "Reefer trucks skip bookings",
      "One weak link breaks delivery",
      "Cold cargo stays safe outside",
      "Ports remove customs checks"
    ],
    "answer": 1,
    "coaching": "Every part of a freight system must work together because one bottleneck harms the whole load."
  },
  {
    "id": "FTO211-M-MCQ-038",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1, 1.2, 2.3",
    "inference": "L1",
    "stem": "What describes a \"reefer\" shipping container accurately?",
    "options": [
      "Cold-controlled cargo box",
      "Open flat-rack steel deck",
      "Sealed dry-goods box unit",
      "Top-load dry grain hopper"
    ],
    "answer": 0,
    "coaching": "Reefer containers hold exact chilled or frozen temperatures for food and medicine."
  },
  {
    "id": "FTO211-M-MCQ-039",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "A carrier picks up paying cargo from Dammam to Riyadh instead of returning empty. What is that return trip?",
    "options": [
      "Deadhead run",
      "Demurrage fee",
      "Local shuttle",
      "Backhaul trip"
    ],
    "answer": 3,
    "coaching": "Backhauling fills the return leg with paying cargo so carriers avoid empty wasted miles."
  },
  {
    "id": "FTO211-M-MCQ-040",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "What happens when a truck fails a highway weighbridge check for being overweight?",
    "options": [
      "Duty credit and gate pass",
      "Higher rate and fast lane",
      "Heavy fine and offload wait",
      "Extra dock days and audit"
    ],
    "answer": 2,
    "coaching": "Overloaded trucks face fines and must offload excess weight before returning to the road."
  },
  {
    "id": "FTO211-M-MCQ-041",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Why do shippers prefer rail over trucks for heavy bulk minerals across long land routes?",
    "options": [
      "Direct store door drops",
      "Faster speed than planes",
      "Zero yard transfer steps",
      "Lower fuel cost per ton"
    ],
    "answer": 3,
    "coaching": "Low-friction steel rails let one train haul huge weight using far less fuel per ton-km."
  },
  {
    "id": "FTO211-M-MCQ-042",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "Which mode pair ships heavy factory exports inland to overseas buyers at lowest cost?",
    "options": [
      "Air leg plus small vans",
      "Road leg plus cargo jet",
      "Rail leg plus ocean ship",
      "Van leg plus air charter"
    ],
    "answer": 2,
    "coaching": "Combining rail to the seaport with ocean shipping delivers the lowest unit cost for bulk exports."
  },
  {
    "id": "FTO211-M-MCQ-043",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Which shipment must move as break-bulk instead of inside a standard container?",
    "options": [
      "Cartons inside 20ft containers",
      "Oversized wind turbine blades",
      "Twenty standard Euro pallets",
      "Small parcels for city vans"
    ],
    "answer": 1,
    "coaching": "Break-bulk handles cargo too big or heavy to fit inside normal 20ft or 40ft containers."
  },
  {
    "id": "FTO211-M-MCQ-044",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "Which warehouse expense drops the most when switching to cross-docking?",
    "options": [
      "Storage rent and put-away",
      "Highway diesel and tolls",
      "Ocean freight and duties",
      "Truck lease and insurance"
    ],
    "answer": 0,
    "coaching": "Skipping storage racks removes long-term floor rent and cuts double pallet handling labor."
  },
  {
    "id": "FTO211-M-MCQ-045",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "A carrier delivers 36 out of 40 scheduled orders on time. What is the OTD score?",
    "options": [
      "90%",
      "72%",
      "99%",
      "80%"
    ],
    "answer": 0,
    "coaching": "On-Time Delivery divides 36 on-time orders by 40 total orders, giving exactly 90%."
  },
  {
    "id": "FTO211-M-MCQ-046",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Which KPI mix gives managers a balanced picture of freight health?",
    "options": [
      "Speed and diesel only",
      "OTIF, cost, damage, CO2",
      "Idle trips and dock age",
      "Staff count and fees"
    ],
    "answer": 1,
    "coaching": "Tracking service, cost, quality, and emissions together stops teams from hiding trade-offs."
  },
  {
    "id": "FTO211-M-MCQ-047",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Why do shippers separate variable fuel clauses from the fixed base line-haul rate?",
    "options": [
      "Cover yearly truck leases",
      "Pay fixed office utilities",
      "Track diesel price swings",
      "Set flat port entry fees"
    ],
    "answer": 2,
    "coaching": "Separating base rates from fuel indices keeps core pricing stable while oil markets move."
  },
  {
    "id": "FTO211-M-MCQ-048",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Every order arrives on schedule (100%), yet 10% miss cartons (90% full). What is OTIF?",
    "options": [
      "100%",
      "95%",
      "80%",
      "90%"
    ],
    "answer": 3,
    "coaching": "If all orders are on time but 90% are complete, only 90% pass both OTIF checks."
  },
  {
    "id": "FTO211-M-MCQ-049",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1",
    "inference": "L1",
    "stem": "Which national strategy builds Saudi Arabia into a global logistics hub?",
    "options": [
      "GCC Customs Union",
      "Saudi Vision 2030",
      "Local Port Tariff",
      "Inland Rail Quota"
    ],
    "answer": 1,
    "coaching": "Vision 2030 funds major upgrades across Saudi ports, freight rail, airports, and trade zones."
  },
  {
    "id": "FTO211-M-MCQ-050",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLOs 1.1, 1.2, 2.3",
    "inference": "L1",
    "stem": "Cut flowers flying from Nairobi to Riyadh belong to which cargo category?",
    "options": [
      "Dry bulk cargo",
      "Break-bulk cargo",
      "General cartons",
      "Perishable cargo"
    ],
    "answer": 3,
    "coaching": "Fresh flowers lose value quickly and need fast temperature-controlled air transport."
  },
  {
    "id": "FTO211-M-MCQ-051",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "Why does a major event like Riyadh Season tighten regional truck supply?",
    "options": [
      "Event loads surge fast",
      "Main highways close down",
      "Sea goods shift to jets",
      "Carriers cut fleet size"
    ],
    "answer": 0,
    "coaching": "Large festivals pull thousands of extra deliveries into one city at the same time."
  },
  {
    "id": "FTO211-M-MCQ-052",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.2, 2.3",
    "inference": "L1",
    "stem": "What market shock follows a blocked canal or storm-closed seaport?",
    "options": [
      "Shorter legs, lower prices",
      "Steady plans, spare ships",
      "Longer waits, higher rates",
      "Cheaper docks, open yards"
    ],
    "answer": 2,
    "coaching": "Bottlenecks tie up vessels at sea, shrinking active ship supply and pushing rates upward."
  },
  {
    "id": "FTO211-M-MCQ-053",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "What is a major drawback of ocean freight compared with air transport?",
    "options": [
      "Tiny space on each vessel",
      "High rate per single kilo",
      "Slow speed and port waits",
      "No standard box sizes"
    ],
    "answer": 2,
    "coaching": "Sea voyages take weeks and face extra risk of berth queues and customs congestion."
  },
  {
    "id": "FTO211-M-MCQ-054",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.2, 2.1, 2.3",
    "inference": "L1",
    "stem": "What key benefit does intermodal shipping offer a large, skilled logistics team?",
    "options": [
      "Choose best rate per leg",
      "Pay one single invoice",
      "Skip seals at rail yards",
      "Shift risk onto the port"
    ],
    "answer": 0,
    "coaching": "Skilled buyers can contract each road, rail, or sea leg separately for lower cost."
  },
  {
    "id": "FTO211-M-MCQ-055",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "A Riyadh store sets a 06:00–08:00 AM delivery window. What must the truck do?",
    "options": [
      "Load stock at origin by 08:00",
      "File customs during that time",
      "Take driver rest near the dock",
      "Arrive and unload inside slot"
    ],
    "answer": 3,
    "coaching": "Missing a strict retail receiving slot can trigger refused loads or re-delivery fees."
  },
  {
    "id": "FTO211-M-MCQ-056",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 2.3",
    "inference": "L1",
    "stem": "What happens when an inbound cross-dock trailer arrives three hours late?",
    "options": [
      "Shrink wrap loosens indoors",
      "Outbound vans wait and stall",
      "Cold rooms freeze over limits",
      "Carrier leases rise instantly"
    ],
    "answer": 1,
    "coaching": "Tight dock schedules mean one delayed arrival quickly holds up connected outbound trucks."
  },
  {
    "id": "FTO211-M-MCQ-057",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What part of a freight journey does the term \"line haul\" describe?",
    "options": [
      "Long trip between major hubs",
      "Short drop to a buyer door",
      "Quick lift by yard forklift",
      "Crane move off a cargo ship"
    ],
    "answer": 0,
    "coaching": "Line haul moves large consolidated volumes over long distances between major hub cities."
  },
  {
    "id": "FTO211-M-MCQ-058",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Suppose 90% of loads arrive promptly and 90% arrive complete. What is estimated OTIF?",
    "options": [
      "About 90%",
      "About 95%",
      "About 81%",
      "About 85%"
    ],
    "answer": 2,
    "coaching": "Multiplying independent rates (0.90 × 0.90) gives an estimated OTIF score near 81%."
  },
  {
    "id": "FTO211-M-MCQ-059",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A factory ships 500 wrapped cartons stacked on Euro pallets. What cargo type is this?",
    "options": [
      "Dry bulk cargo",
      "Unitized cargo",
      "Liquid tankers",
      "Live dairy stock"
    ],
    "answer": 1,
    "coaching": "Standard cartons secured onto pallets move efficiently as unitized general cargo."
  },
  {
    "id": "FTO211-M-MCQ-060",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "One truck on Highway 40 stops 4 hours while 19 trucks run green. What comes first?",
    "options": [
      "Call all 19 green drivers",
      "Export weekly Excel logs",
      "Wait until the next shift",
      "Contact delayed truck fast"
    ],
    "answer": 3,
    "coaching": "Acting immediately on the single red exception keeps the other 19 normal runs uninterrupted."
  },
  {
    "id": "FTO211-M-WR-001",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) Draw the 5 parts of a freight system on blank A4 paper for Najd Dates moving Jeddah → Riyadh. Write 2 short sentences explaining why one broken part delays the whole trip.",
    "options": [],
    "answer": null,
    "modelAnswer": "A freight system links cargo, vehicles, roads, terminals, and people with IT. If the terminal gate has no booking, the truck waits and the whole delivery arrives late.",
    "coaching": "Use key words: vehicle, infrastructure, terminal, TMS, delay"
  },
  {
    "id": "FTO211-M-WR-002",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L02) Draw a 4-box table on blank A4 paper for General, Bulk, Perishable, and Hazmat cargo. Write 1 Saudi example and 1 handling rule for each box.",
    "options": [],
    "answer": null,
    "modelAnswer": "General cargo (cartons) uses pallets. Bulk cargo (wheat) ships loose in hoppers. Perishables (dates) need reefer cooling at 4°C. Hazmat (fuel/acid) requires UN labels and SDS papers.",
    "coaching": "Use key words: general, bulk, perishable, hazmat, reefer, SDS"
  },
  {
    "id": "FTO211-M-WR-003",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L03) On blank A4 paper, sketch a Supply vs. Demand peak arrow for Riyadh Season and write 2 short sentences explaining why contract rates beat spot rates in peak weeks.",
    "options": [],
    "answer": null,
    "modelAnswer": "In Riyadh Season, cargo demand rises faster than truck supply, pushing spot rates up sharply. Locking early contract rates and booking return backhauls keeps costs stable and fair.",
    "coaching": "Use key words: supply, demand, spot rate, contract rate, backhaul"
  },
  {
    "id": "FTO211-M-WR-004",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L04) On blank A4 paper, draw 3 columns (Fuel | Regulation | Trade Policy) and write 1 risk plus 1 smart manager action inside each column.",
    "options": [],
    "answer": null,
    "modelAnswer": "Fuel spikes raise cost — fix with a fuel surcharge clause. Weight limits cap tons — add legal trucks. Higher tariffs raise import bills — shift part to local Saudi suppliers.",
    "coaching": "Use key words: fuel surcharge, weight limit, tariff, regulation, contract"
  },
  {
    "id": "FTO211-M-WR-005",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L05) Draw a 4-row table (Road, Rail, Sea, Air) on blank A4 paper. Score Speed, Cost, Capacity, and Flexibility as High/Medium/Low for each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Road: High flexibility, medium speed. Rail: High land capacity, low flexibility. Sea: Lowest cost & huge capacity, slow speed. Air: Fastest speed, highest cost & low weight limit.",
    "coaching": "Use key words: road, rail, sea, air, flexibility, capacity"
  },
  {
    "id": "FTO211-M-WR-006",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L06) Draw two horizontal chains (Truck → Ship → Rail) on blank A4 paper. Show 3 contract badges on Intermodal and 1 master contract bar on Multimodal.",
    "options": [],
    "answer": null,
    "modelAnswer": "Both methods move sealed containers across modes without unpacking. Intermodal uses separate contracts per carrier, while Multimodal uses one single contract and one responsible operator.",
    "coaching": "Use key words: intermodal, multimodal, contract, MTO, container, seal"
  },
  {
    "id": "FTO211-M-WR-007",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L07) Draw a truck trailer box on blank A4 paper showing where Stop 1, Stop 2, and Stop 3 pallets sit (LIFO), plus a 2-sentence explanation of why unitization speeds up docks.",
    "options": [],
    "answer": null,
    "modelAnswer": "Place Stop 1 pallets at the rear door so they unload first without moving other cargo. Unitizing loose boxes onto pallets lets forklifts unload trucks in 15 minutes instead of 90.",
    "coaching": "Use key words: route, LIFO, pallet, unitization, time window"
  },
  {
    "id": "FTO211-M-WR-008",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L08) Draw a 2-path diagram on blank A4 paper comparing Traditional Storage (with racks) vs. Cross-Docking (direct dock-to-dock). Name 1 cargo fit for each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Traditional warehouses store seasonal goods in racks for weeks. Cross-docking moves fast goods like milk or parcels straight from inbound to outbound trucks in hours, saving space and cost.",
    "coaching": "Use key words: cross-docking, inbound, outbound, ASN, storage"
  },
  {
    "id": "FTO211-M-WR-009",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L09) On blank A4 paper, draw 3 icons (GPS | TMS | Maintenance) and write 1 problem each tool stops for Arabian Sands Haulage.",
    "options": [],
    "answer": null,
    "modelAnswer": "GPS spots route stops and reefer temp jumps live. TMS plans loads, tracks ETA, and stops billing errors. Preventive maintenance prevents highway breakdowns before trips start.",
    "coaching": "Use key words: GPS, TMS, maintenance, ETA, OTD, fleet"
  },
  {
    "id": "FTO211-M-WR-010",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L10) Design a simple 4-box Control Tower KPI card on blank A4 paper (OTIF %, Cost/km, Damage %, Cold Temp Alert). Write 1 target number and 1 action if red.",
    "options": [],
    "answer": null,
    "modelAnswer": "OTIF target 95% (red: fix dock booking/scans). Cost target 4.5 SAR/km (red: add backhauls). Damage < 0.5% (red: check pallet wrap). Cold alert > 5°C (red: send rescue van).",
    "coaching": "Use key words: control tower, OTIF, exception, KPI, target"
  },
  {
    "id": "FTO211-M-WR-011",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R01) Fold blank A4 into 3 columns (Unit 1 | Unit 2 | Unit 3) and write 3 key rules plus 1 Saudi example inside each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Unit 1: 5 parts + 4 cargo types (dates = perishable). Unit 2: peak demand raises spot rates (Riyadh Season). Unit 3: Multimodal uses 1 contract across sealed modes (Jubail resin).",
    "coaching": "Use key words: bulk, hazmat, demand, contract, multimodal"
  },
  {
    "id": "FTO211-M-WR-012",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 4",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R02) Write 1 short Midterm exam answer (3 sentences) explaining how LIFO, Cross-Docking, and OTIF work together for Dammam supermarkets.",
    "options": [],
    "answer": null,
    "modelAnswer": "Palletized supermarket loads cross-dock directly into trailers using LIFO so Stop 1 unloads first at the rear door. GPS and TMS track ETAs live, while Control Towers protect OTIF (both on time and in full).",
    "coaching": "Use key words: LIFO, cross-docking, GPS, TMS, OTIF"
  },
  {
    "id": "FTO211-M-WR-013",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) How does freight planning differ from passenger bus travel?",
    "options": [],
    "answer": null,
    "modelAnswer": "Freight tracks weight, volume, seals, and handling care.",
    "coaching": "Redirect: Compare a pallet of medicine to a commuter seat."
  },
  {
    "id": "FTO211-M-WR-014",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) What happens to a supermarket if Jeddah Gate delays food trucks by 6 hours?",
    "options": [],
    "answer": null,
    "modelAnswer": "Empty shelves, spoiled stock, and lost customer trust.",
    "coaching": "Redirect: Trace the ripple effect from port gate to store shelf."
  },
  {
    "id": "FTO211-M-WR-015",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) A trainee lists only \"Trucks and Roads\" as the freight system. What is missing?",
    "options": [],
    "answer": null,
    "modelAnswer": "Terminals, Control IT (TMS/GPS), and People.",
    "coaching": "Redirect: Point back to the 5-box system sketch."
  },
  {
    "id": "FTO211-F-MCQ-001",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A Jeddah importer must claim a container at the terminal using one negotiable shipping record. Which record transfers cargo title?",
    "options": [
      "Signed Commercial Invoice",
      "Original Bill of Lading",
      "Detailed Packing List",
      "GCC Certificate of Origin"
    ],
    "answer": 1,
    "coaching": "An original ocean Bill of Lading is the only negotiable record that transfers legal title to sea cargo."
  },
  {
    "id": "FTO211-F-MCQ-002",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which Incoterm assigns the seller maximum duties, from factory loading through import clearance in Riyadh?",
    "options": [
      "EXW (Ex Works)",
      "FCA (Free Carrier)",
      "FOB (On Board)",
      "DDP (Duty Paid)"
    ],
    "answer": 3,
    "coaching": "Under DDP, the seller pays transport, handles import customs, covers duties, and delivers to the buyer door."
  },
  {
    "id": "FTO211-F-MCQ-003",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A fleet manager pays the same bill even when a Dammam truck stays parked all week. Which cost is this?",
    "options": [
      "Monthly trailer lease",
      "Intercity bridge toll",
      "Highway diesel fuel",
      "Driver trip overtime"
    ],
    "answer": 0,
    "coaching": "A monthly trailer lease is a fixed cost that does not change with kilometers driven or trips completed."
  },
  {
    "id": "FTO211-F-MCQ-004",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A forwarder calculates exact trip cost and adds a steady 15% profit margin. Which pricing method is this?",
    "options": [
      "Value-based pricing",
      "Market-rate pricing",
      "Cost-plus pricing",
      "Spot-market quoting"
    ],
    "answer": 2,
    "coaching": "Cost-plus pricing builds every quote from verified total trip cost plus a set percentage margin."
  },
  {
    "id": "FTO211-F-MCQ-005",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What makes a freight contingency plan useful when a Red Sea port shuts down?",
    "options": [
      "Cargo claims are sent fast",
      "Daily delivery logs are filed",
      "Spot rates are checked hourly",
      "Backup lanes are ready early"
    ],
    "answer": 3,
    "coaching": "A contingency plan pre-approves alternate routes and carriers before a disruption delays customer deliveries."
  },
  {
    "id": "FTO211-F-MCQ-006",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Why should a Riyadh shipper buy extra cover for light, costly laptops instead of relying on carrier liability?",
    "options": [
      "Liability skips local routes",
      "Payout caps use cargo weight",
      "Claims pay after sixty days",
      "Cover applies to sea freight"
    ],
    "answer": 1,
    "coaching": "Standard carrier liability limits payouts by weight, which leaves light electronics heavily under-protected."
  },
  {
    "id": "FTO211-F-MCQ-007",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Across global lanes, which freight mode produces the highest CO2 emissions per ton-kilometer?",
    "options": [
      "Ocean container ship",
      "Electric freight rail",
      "Long-haul air cargo",
      "Hybrid delivery van"
    ],
    "answer": 2,
    "coaching": "Jet aircraft burn far more fuel per ton moved than ships, trains, or ground delivery vans."
  },
  {
    "id": "FTO211-F-MCQ-008",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Which site gives the safest starting point for testing autonomous freight shuttles in Saudi Arabia?",
    "options": [
      "Fenced container port yards",
      "Open intercity toll lanes",
      "Shared airport taxi aprons",
      "Crowded downtown ring roads"
    ],
    "answer": 0,
    "coaching": "Fenced port yards restrict outside traffic and create predictable loops suited to early autonomous pilots."
  },
  {
    "id": "FTO211-F-MCQ-009",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A bank checks a marine export file to confirm who legally owns goods sailing to Yanbu. Which paper governs title?",
    "options": [
      "Warehouse Tally Receipt",
      "Consignee Delivery Order",
      "Negotiable Bill of Lading",
      "Customs Release Summary"
    ],
    "answer": 2,
    "coaching": "Banks hold or endorse the negotiable Bill of Lading because it legally controls ownership of sea cargo."
  },
  {
    "id": "FTO211-F-MCQ-010",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Seawater leaks into one container and ruins half the pallets. Which policy usually pays for partial cargo loss?",
    "options": [
      "All-risk cargo insurance",
      "Total-loss marine cover",
      "Basic carrier liability",
      "Demurrage waiver bond"
    ],
    "answer": 0,
    "coaching": "All-risk cargo insurance covers partial water and handling damage, whereas total-loss only covers major disasters."
  },
  {
    "id": "FTO211-F-MCQ-011",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Why must exporters enter the exact HS code for every line item on a Commercial Invoice?",
    "options": [
      "Ports use it to assign berths",
      "Carriers use it to load decks",
      "Drivers use it to pick lanes",
      "Customs uses it to set duties"
    ],
    "answer": 3,
    "coaching": "ZATCA and global customs agencies read HS codes to classify each product and apply the correct duty rate."
  },
  {
    "id": "FTO211-F-MCQ-012",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Under which Incoterm does the buyer shoulder nearly all transport tasks, risks, and clearance steps?",
    "options": [
      "DDP (Duty Paid)",
      "EXW (Ex Works)",
      "DAP (At Place)",
      "CIF (Sea Cover)"
    ],
    "answer": 1,
    "coaching": "EXW places pickup, export customs, main freight, and import clearance entirely on the buyer."
  },
  {
    "id": "FTO211-F-MCQ-013",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Which operating expense rises directly whenever a Jeddah-to-Riyadh truck completes extra trips?",
    "options": [
      "Highway diesel and tires",
      "Annual depot rent fee",
      "Yearly plate renewal fee",
      "Monthly fleet loan bill"
    ],
    "answer": 0,
    "coaching": "Variable costs like diesel and tire wear grow directly with every additional kilometer driven."
  },
  {
    "id": "FTO211-F-MCQ-014",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A courier flies an urgent 5 kg turbine valve to keep a factory running all night. Which pricing best fits this job?",
    "options": [
      "Cost-plus pricing",
      "Market-rate pricing",
      "Value-based pricing",
      "Volume-tier pricing"
    ],
    "answer": 2,
    "coaching": "Value-based pricing reflects the huge downtime loss avoided by fast delivery rather than weight alone."
  },
  {
    "id": "FTO211-F-MCQ-015",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A clinic sends 100% of its urgent medical freight with one trucking firm. What risk does this create?",
    "options": [
      "Lower contract fuel rebate",
      "High single-point failure",
      "Slower border pre-clearance",
      "Extra backup fleet expense"
    ],
    "answer": 1,
    "coaching": "Relying on a single carrier creates a single point of failure if that fleet suffers a breakdown or strike."
  },
  {
    "id": "FTO211-F-MCQ-016",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Which cargo cover protects an importer against theft, rough handling, and partial rain damage?",
    "options": [
      "Total-loss ocean policy",
      "Standard carrier limit",
      "Terminal storage waiver",
      "All-risk transit policy"
    ],
    "answer": 3,
    "coaching": "All-risk transit policies offer broad protection across theft, drops, and partial wet damage."
  },
  {
    "id": "FTO211-F-MCQ-017",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "How does green logistics help a Saudi distribution fleet lower operating bills at the same time?",
    "options": [
      "Extra trips cut idle hours",
      "Faster air drops cut diesel",
      "Larger stock cuts port fees",
      "Fewer empty miles cut fuel"
    ],
    "answer": 3,
    "coaching": "Eliminating empty return legs and idle waiting cuts both diesel spending and carbon emissions together."
  },
  {
    "id": "FTO211-F-MCQ-018",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What key benefit does predictive AI add inside a freight control tower?",
    "options": [
      "Flags delay risks very early",
      "Skips required border checks",
      "Removes driver rest schedules",
      "Turns off live GPS trackers"
    ],
    "answer": 0,
    "coaching": "Predictive AI reads weather, traffic, and port data so teams reroute shipments before delays grow."
  },
  {
    "id": "FTO211-F-MCQ-019",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "When a buyer imports steel under CIF Dammam, at what point does transit loss risk pass to the buyer?",
    "options": [
      "Dammam terminal gate exit",
      "Buyer warehouse dock door",
      "Loaded on ship at origin",
      "Seller factory yard gate"
    ],
    "answer": 2,
    "coaching": "Under CIF, the seller pays freight and insurance to Dammam, but risk passes once cargo is aboard at origin."
  },
  {
    "id": "FTO211-F-MCQ-020",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "What happens when a dock clerk signs a clean POD even though three pallets arrived crushed?",
    "options": [
      "Raises the insurer payout",
      "Weakens the damage claim",
      "Extends free yard storage",
      "Speeds up duty clearance"
    ],
    "answer": 1,
    "coaching": "A clean POD confirms good condition at delivery, making it hard to prove carrier damage later."
  },
  {
    "id": "FTO211-F-MCQ-021",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Dock clerks need carton counts and box measurements, without reading sale prices. Which file should they open?",
    "options": [
      "Sales Invoice",
      "Packing List",
      "Marine Policy",
      "Trade Contract"
    ],
    "answer": 1,
    "coaching": "A Packing List gives physical carton counts and weights for warehouse checks while leaving out commercial prices."
  },
  {
    "id": "FTO211-F-MCQ-022",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A container sails from Busan to Jeddah under CIF Jeddah. Where does cargo damage risk shift to the Saudi buyer?",
    "options": [
      "Inside buyer depot in Jeddah",
      "At Jeddah terminal exit gate",
      "On vessel deck at Busan port",
      "At Busan factory dock door"
    ],
    "answer": 2,
    "coaching": "CIF splits cost and risk: freight is paid to Jeddah, yet risk transfers at the Busan loading port."
  },
  {
    "id": "FTO211-F-MCQ-023",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A Riyadh air courier receives lightweight foam coolers that fill half a pallet. Besides scale weight, which figure determines the freight bill?",
    "options": [
      "Calculated cubic dim weight",
      "Empty unit tare mass figure",
      "Declared carton net weight",
      "Average pallet stack weight"
    ],
    "answer": 0,
    "coaching": "Carriers bill the higher of actual scale weight or volumetric (dimensional) weight because bulky items consume cargo space."
  },
  {
    "id": "FTO211-F-MCQ-024",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A carrier’s full break-even cost for a Jubail run is 5,000 SAR. What is the quote with a 10% cost-plus margin?",
    "options": [
      "5,010 SAR",
      "6,500 SAR",
      "4,500 SAR",
      "5,500 SAR"
    ],
    "answer": 3,
    "coaching": "Adding 10% of 5,000 SAR (500 SAR) to the base cost produces a 5,500 SAR cost-plus quote."
  },
  {
    "id": "FTO211-F-MCQ-025",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A driver on the Riyadh highway hits a sudden sandstorm with zero visibility. What action comes first?",
    "options": [
      "Maintain speed past the cloud",
      "Slow down inside the left lane",
      "Pull fully off the road safely",
      "Brake hard in the active lane"
    ],
    "answer": 2,
    "coaching": "Stopping completely off the travel lane protects the driver and cargo until highway visibility returns."
  },
  {
    "id": "FTO211-F-MCQ-026",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "If a receiver writes \"good order\" on a receipt for wet boxes, what is the likely result during claim review?",
    "options": [
      "The insurer doubles payout",
      "The seller pays all tolls",
      "Customs refunds import tax",
      "The insurer rejects claims"
    ],
    "answer": 3,
    "coaching": "Signing in good order removes clear delivery evidence and lets the carrier dispute responsibility for wet damage."
  },
  {
    "id": "FTO211-F-MCQ-027",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What is the most practical first step to cut emissions for a busy urban parcel fleet in Jeddah?",
    "options": [
      "Add late-night air shuttles",
      "Pilot electric city vans",
      "Use larger rigid trucks",
      "Lease older diesel lorries"
    ],
    "answer": 1,
    "coaching": "Short stop-and-go urban routes match electric van range well and cut city tailpipe emissions right away."
  },
  {
    "id": "FTO211-F-MCQ-028",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What do shipping lines and banks cut most when they switch from paper Bills of Lading to digital e-B/L?",
    "options": [
      "Release delays and key errors",
      "Gross weight of steel boxes",
      "Highway diesel fuel prices",
      "Sailing days across oceans"
    ],
    "answer": 0,
    "coaching": "Digital e-B/L transfers instantly across shipper, bank, and port, avoiding courier delays and retyping mistakes."
  },
  {
    "id": "FTO211-F-MCQ-029",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A Dammam carrier pays 6,000 SAR every month to lease one parked tractor unit. Which budget category fits?",
    "options": [
      "Fixed fleet cost",
      "Variable trip cost",
      "Border quota fee",
      "Import tariff bill"
    ],
    "answer": 0,
    "coaching": "A lease payment stays unchanged each month regardless of mileage, making it a fixed fleet cost."
  },
  {
    "id": "FTO211-F-MCQ-030",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "When moving heavy bulk goods long distances, which transport pair emits the least CO2 per ton-kilometer?",
    "options": [
      "Air express cargo",
      "Ocean and rail freight",
      "Long-haul box vans",
      "City courier pickups"
    ],
    "answer": 1,
    "coaching": "Ocean vessels and freight trains spread fuel burn across huge tonnage, yielding the lowest carbon intensity."
  },
  {
    "id": "FTO211-F-MCQ-031",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which non-negotiable transport contract replaces the sea Bill of Lading for urgent air shipments?",
    "options": [
      "Packing List (PL)",
      "Dock Receipt (DR)",
      "Proof of Delivery",
      "Air Waybill (AWB)"
    ],
    "answer": 3,
    "coaching": "An Air Waybill acts as the receipt and carriage contract for air freight but does not transfer ownership."
  },
  {
    "id": "FTO211-F-MCQ-032",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which pair of Incoterms is written strictly for ocean and inland waterway shipping?",
    "options": [
      "EXW and DDP",
      "DAP and EXW",
      "FOB and CIF",
      "FCA and CIP"
    ],
    "answer": 2,
    "coaching": "FOB and CIF apply solely to sea and waterway cargo because risk transfers at vessel loading."
  },
  {
    "id": "FTO211-F-MCQ-033",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A trip has 1,000 SAR fixed overhead and 4 SAR/km variable cost. What is the total cost for 250 km?",
    "options": [
      "1,250 SAR",
      "2,000 SAR",
      "4,000 SAR",
      "1,004 SAR"
    ],
    "answer": 1,
    "coaching": "Multiply 4 SAR by 250 km to get 1,000 SAR variable cost, then add 1,000 SAR fixed cost for 2,000 SAR."
  },
  {
    "id": "FTO211-F-MCQ-034",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Why do trucking firms give modest contract discounts to shippers who book steady weekly volume?",
    "options": [
      "Steady loads cut idle time",
      "Spot rates cost far less",
      "Deals waive safety limits",
      "Volume ends fuel surcharges"
    ],
    "answer": 0,
    "coaching": "Predictable weekly cargo raises fleet utilization and lowers the fixed cost spread across every paid trip."
  },
  {
    "id": "FTO211-F-MCQ-035",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Why should dispatch teams test backup lanes during normal weeks instead of waiting for a port closure?",
    "options": [
      "To raise weekly diesel spend",
      "To end main carrier contracts",
      "To check contacts and transit",
      "To skip live customs checks"
    ],
    "answer": 2,
    "coaching": "Dry-run checks verify contact numbers, transit times, and route fees before real emergencies create pressure."
  },
  {
    "id": "FTO211-F-MCQ-036",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What minimum insured value is the global standard on a CIF marine cargo certificate?",
    "options": [
      "100% of EXW value",
      "50% of FOB value",
      "150% of DAP value",
      "110% of CIF value"
    ],
    "answer": 3,
    "coaching": "Insuring at 110% of CIF value covers cargo value plus expected handling expenses and modest buyer margin."
  },
  {
    "id": "FTO211-F-MCQ-037",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "What does a digital port gate appointment system directly reduce during peak container pickup hours?",
    "options": [
      "Duty owed on imported steel",
      "Fuel used on ocean voyages",
      "Truck idling and gate queues",
      "Tare mass of steel pallets"
    ],
    "answer": 2,
    "coaching": "Timed pickup slots keep trucks moving on schedule instead of burning diesel while waiting outside gates."
  },
  {
    "id": "FTO211-F-MCQ-038",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Even when automated routing tools plan daily dispatches, what safeguard must freight managers keep active?",
    "options": [
      "Duplicate carbon paper logs",
      "Human review for exceptions",
      "Manual check calls hourly",
      "Fixed static lane tables"
    ],
    "answer": 1,
    "coaching": "Human dispatchers retain legal and safety accountability for road hazards, delays, and unusual cargo requests."
  },
  {
    "id": "FTO211-F-MCQ-039",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A freight broker spends 3,000 SAR to move a pallet and adds a 20% markup. What price reaches the client?",
    "options": [
      "3,600 SAR",
      "2,400 SAR",
      "3,020 SAR",
      "4,000 SAR"
    ],
    "answer": 0,
    "coaching": "Twenty percent of 3,000 SAR equals 600 SAR, so adding the markup yields a 3,600 SAR quote."
  },
  {
    "id": "FTO211-F-MCQ-040",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "How does an AI-enabled freight tower help planners react before a missed delivery slot occurs?",
    "options": [
      "Signs buyer POD forms",
      "Cancels sea port duties",
      "Halts dock slot alerts",
      "Spots delays to reroute"
    ],
    "answer": 3,
    "coaching": "Early risk alerts let dispatchers adjust routes or notify customers hours before a shipment falls late."
  },
  {
    "id": "FTO211-F-MCQ-041",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A loaded container sits at Jeddah port past its free days because papers arrived late. Which penalty applies?",
    "options": [
      "Volume tier discounts",
      "Backhaul bonus credits",
      "Fuel surcharge rebates",
      "Port demurrage charges"
    ],
    "answer": 3,
    "coaching": "Terminals charge daily demurrage and storage fees once a container stays past its allowed free period."
  },
  {
    "id": "FTO211-F-MCQ-042",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which trade document lets qualifying GCC-made goods receive reduced or zero customs duty at the border?",
    "options": [
      "Standard Packing List",
      "All-Risk Cargo Policy",
      "Certificate of Origin",
      "Ocean Bill of Lading"
    ],
    "answer": 2,
    "coaching": "A Certificate of Origin proves the country of manufacture so customs can grant Free Trade Area duty relief."
  },
  {
    "id": "FTO211-F-MCQ-043",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "When a leased Saudi truck runs 30 paid trips per month instead of 15, which unit metric drops?",
    "options": [
      "Diesel cost per liter",
      "Fixed cost per trip",
      "Variable cost per km",
      "Import tariff rate"
    ],
    "answer": 1,
    "coaching": "Higher trip volume spreads the same monthly lease and insurance bill over more paid loads, lowering cost per trip."
  },
  {
    "id": "FTO211-F-MCQ-044",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A carrier sets its Riyadh-to-Khobar price right beside rival quotes on a standard lane. Which method is this?",
    "options": [
      "Market-based rival pricing",
      "Cost-plus fixed pricing",
      "Peak-season spot pricing",
      "Value-based premium pricing"
    ],
    "answer": 0,
    "coaching": "Competitive market pricing anchors rates near rival offers on busy, standardized corridors."
  },
  {
    "id": "FTO211-F-MCQ-045",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Installing a backup generator at a refrigerated vaccine warehouse mainly reduces which supply risk?",
    "options": [
      "Power loss in cold storage",
      "Highway tire blowout delay",
      "Missing HS code border hold",
      "Sudden import quota limit"
    ],
    "answer": 0,
    "coaching": "Backup power keeps cooling units running during grid outages so temperature-sensitive medicines stay safe."
  },
  {
    "id": "FTO211-F-MCQ-046",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Warehouse staff open a trailer and find four crushed electronics cartons. What should they do first?",
    "options": [
      "Sign clean POD right away",
      "File claim after thirty days",
      "Repack boxes before inspection",
      "Note damage and snap photos"
    ],
    "answer": 3,
    "coaching": "Recording exact damage on the POD with clear photos protects the shipper right to claim from the carrier."
  },
  {
    "id": "FTO211-F-MCQ-047",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Which national framework drives cleaner rail corridors and low-emission hubs across Saudi Arabia?",
    "options": [
      "GCC Customs Valuation Code",
      "Maritime Freight Tariff Act",
      "Saudi Green Initiative Plan",
      "Regional Axle Weight Decree"
    ],
    "answer": 2,
    "coaching": "The Saudi Green Initiative under Vision 2030 targets cleaner transport fuels, green hubs, and expanded rail links."
  },
  {
    "id": "FTO211-F-MCQ-048",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A terminal upgrades manual gate checks to automated OCR lanes, dropping waits from 12 minutes to 2. What falls most?",
    "options": [
      "Gross weight of each box",
      "Gate idling and wait time",
      "Yearly tractor lease cost",
      "Ocean freight tariff rate"
    ],
    "answer": 1,
    "coaching": "Faster OCR gate scans shorten truck queues and sharply lower fuel wasted during stationary idling."
  },
  {
    "id": "FTO211-F-MCQ-049",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A shipper sends light plastic chairs that fill a full air pallet. Which billing basis will the airline apply?",
    "options": [
      "Flat 100-kg base rate",
      "Lower actual scale weight",
      "Higher volumetric weight",
      "Empty unit tare weight"
    ],
    "answer": 2,
    "coaching": "Airlines charge volumetric weight whenever large, low-density boxes consume more space than their scale mass."
  },
  {
    "id": "FTO211-F-MCQ-050",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Splitting monthly medical freight across two approved carriers mainly guards against which threat?",
    "options": [
      "Single-point fleet failure",
      "Lower volume rebate tiers",
      "Empty backhaul road legs",
      "Wrong HS classification"
    ],
    "answer": 0,
    "coaching": "Dual sourcing keeps urgent shipments moving if one carrier faces strikes, breakdowns, or capacity shortages."
  },
  {
    "id": "FTO211-F-MCQ-051",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "ZATCA sees 100 cartons declared on the invoice but only 80 on the packing record. What happens next at the port?",
    "options": [
      "Cargo clears with zero duty",
      "Container stays held at port",
      "Broker gets a freight rebate",
      "Risk shifts back to origin"
    ],
    "answer": 1,
    "coaching": "Any mismatch across customs documents triggers a physical inspection hold until the shipper corrects the counts."
  },
  {
    "id": "FTO211-F-MCQ-052",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What trade rule sets a strict yearly cap on how many units of a product may enter a country?",
    "options": [
      "Ocean Bill of Lading",
      "Port Storage Charge",
      "Import Duty Credit",
      "Annual Import Quota"
    ],
    "answer": 3,
    "coaching": "An import quota limits physical quantities brought into a country during a set period."
  },
  {
    "id": "FTO211-F-MCQ-053",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A buyer keeps a carrier trailer at the dock four hours past agreed unload time. Which fee applies?",
    "options": [
      "Fuel rebate",
      "Detention fee",
      "Claim payout",
      "Origin credit"
    ],
    "answer": 1,
    "coaching": "Carriers bill detention fees when shippers or buyers hold equipment beyond agreed free loading or unloading hours."
  },
  {
    "id": "FTO211-F-MCQ-054",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "For a trucking company to survive over time, every contract quote must stay above which floor?",
    "options": [
      "Diesel expense per trip",
      "One-way road toll total",
      "Port demurrage base fee",
      "Fixed plus variable cost"
    ],
    "answer": 3,
    "coaching": "Long-term quotes must cover both fixed overhead and variable trip expenses to avoid operating at a loss."
  },
  {
    "id": "FTO211-F-MCQ-055",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "A port delay pushes a key Riyadh delivery back by eight hours. When should operations alert the buyer?",
    "options": [
      "End of the night shift",
      "After the dock check-in",
      "Right away with new ETA",
      "Next week with invoice"
    ],
    "answer": 2,
    "coaching": "Sharing a realistic updated ETA immediately lets the buyer reschedule dock labor and inform end customers."
  },
  {
    "id": "FTO211-F-MCQ-056",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Unlike All-Risk cover, when does a basic Total-Loss marine insurance policy pay out?",
    "options": [
      "Full ship or load is lost",
      "One pallet arrives late today",
      "Shrink wrap tears during lift",
      "Two cartons show wet corners"
    ],
    "answer": 0,
    "coaching": "Total-loss cover pays only for catastrophic loss of the entire shipment, leaving partial damage uncovered."
  },
  {
    "id": "FTO211-F-MCQ-057",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "Why do fresh-food distributors switch from one-way cardboard boxes to returnable plastic crates?",
    "options": [
      "Adds border review delays",
      "Raises annual wrap costs",
      "Cuts container load caps",
      "Cuts waste and box damage"
    ],
    "answer": 3,
    "coaching": "Returnable crates withstand moisture and stacking better while removing single-use cardboard waste on closed loops."
  },
  {
    "id": "FTO211-F-MCQ-058",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.3, 3.1",
    "inference": "L1",
    "stem": "As automated tools take over routine paperwork, how do warehouse and transport planner roles evolve?",
    "options": [
      "Back to hand-written logs",
      "Focus on KPIs and flow",
      "Drop routine dock checks",
      "Run yards with zero staff"
    ],
    "answer": 1,
    "coaching": "Smart tools free planners from repetitive data entry so they can monitor KPIs and handle live exceptions."
  },
  {
    "id": "FTO211-F-MCQ-059",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Before granting zero duty on eligible regional trade, which proof does Saudi customs ask to review?",
    "options": [
      "Origin Certificate",
      "Signed Clean POD",
      "Packing List copy",
      "Fuel Rate Sheet"
    ],
    "answer": 0,
    "coaching": "Customs verifies the Certificate of Origin to confirm goods were manufactured inside the Free Trade Area."
  },
  {
    "id": "FTO211-F-MCQ-060",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which operating zone gives freight operators the lowest risk for a first driverless truck trial?",
    "options": [
      "Busy urban market lane",
      "Active highway work zone",
      "Closed port yard route",
      "Narrow city intersection"
    ],
    "answer": 2,
    "coaching": "A closed port corridor removes unpredictable pedestrians and mixed traffic during early autonomous trials."
  },
  {
    "id": "FTO211-F-WR-001",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Draw a 3-box table (B/L | Commercial Invoice | Packing List) on blank A4 paper. List 2 key fields inside each and write 1 sentence on why they must match.",
    "options": [],
    "answer": null,
    "modelAnswer": "The B/L proves contract and ownership. The Commercial Invoice gives value and HS Code for duties. The Packing List counts cartons and weights; all three must match exactly to clear ZATCA without demurrage.",
    "coaching": "Use key words: Bill of Lading, Commercial Invoice, Packing List, HS Code, ZATCA"
  },
  {
    "id": "FTO211-F-WR-002",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L12) Draw a 4-row strip (EXW | FOB | CIF | DDP) on blank A4 paper showing: Who pays freight, Who clears import duty, and Where risk transfers.",
    "options": [],
    "answer": null,
    "modelAnswer": "EXW shifts risk at factory gate (buyer pays all). FOB shifts risk on board (buyer pays sea). CIF seller pays sea+insurance, risk STILL shifts on board at origin. DDP seller handles duties to buyer gate.",
    "coaching": "Use key words: EXW, FOB, CIF, DDP, origin, quota"
  },
  {
    "id": "FTO211-F-WR-003",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L13) Draw a 2-column T-chart (Fixed | Variable) on blank A4 paper with 3 freight examples each, then solve: Fixed 800 SAR + 400 km × 3 SAR/km = ?",
    "options": [],
    "answer": null,
    "modelAnswer": "Fixed: lease, insurance, road permit. Variable: fuel, tires, tolls. Total trip cost = 800 + (400 × 3) = 2,000 SAR before adding profit margin.",
    "coaching": "Use key words: fixed, variable, volumetric, fuel, break-even"
  },
  {
    "id": "FTO211-F-WR-004",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L14) On blank A4 paper, explain Cost-Plus, Market-Based, and Value-Based pricing in 1 short sentence each plus 1 Saudi cargo example for each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Cost-Plus adds a set % over cost (e.g. 3,000 × 1.15 = 3,450 SAR). Market-Based matches rivals on standard lanes like Riyadh–Dammam. Value-Based charges for urgent uptime like hospital valves.",
    "coaching": "Use key words: cost-plus, market rate, value-based, margin, discount"
  },
  {
    "id": "FTO211-F-WR-005",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L15) On blank A4 paper, pick 1 freight risk (sandstorm, breakdown, or port strike) and write: Trigger → Plan B Action → Owner.",
    "options": [],
    "answer": null,
    "modelAnswer": "Risk: Highway closed > 4 hrs in dust storm. Trigger: police alert on TMS. Plan B: driver holds safe on backup battery; ops alerts hospital; air shuttle triggers at hour 6. Owner: Shift Manager.",
    "coaching": "Use key words: contingency, backup, trigger, safety, cold chain"
  },
  {
    "id": "FTO211-F-WR-006",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L16) Draw 4 numbered boxes on blank A4 paper showing what a receiver MUST do when a wet/crushed container opens at Jeddah Port.",
    "options": [],
    "answer": null,
    "modelAnswer": "1. Stop & take timestamped photos showing seal and damage. 2. Write exact damaged count on POD (never sign Clean). 3. Hold broken cartons for the surveyor. 4. Notify insurer within 24 hrs with B/L and Invoice.",
    "coaching": "Use key words: insurance, All-Risk, POD, photo, surveyor, CIF"
  },
  {
    "id": "FTO211-F-WR-007",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L17) On blank A4 paper, list 3 Green Logistics actions for a Saudi fleet and show how EACH saves both CO2 AND SAR.",
    "options": [],
    "answer": null,
    "modelAnswer": "1. Backhaul empty trucks: cuts empty diesel and CO2. 2. Shift non-urgent freight off Air to Rail/Sea: slashes cost and carbon. 3. Digital gate slots: stops 90-minute idling smoke and fuel waste.",
    "coaching": "Use key words: green logistics, carbon footprint, backhaul, rail, EV"
  },
  {
    "id": "FTO211-F-WR-008",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L18) Sketch a 4-step smart freight loop on blank A4 paper (Smart Gate → Electric AV → AI Tower → Human Safety Check) and write 1 future job skill you need.",
    "options": [],
    "answer": null,
    "modelAnswer": "Smart OCR gates clear trucks fast, electric AV shuttles run closed port loops, AI predicts delays early, and trained humans supervise safety and exceptions. Key skill: reading KPI dashboards.",
    "coaching": "Use key words: autonomous, AI, digital platform, human-in-the-loop, NEOM"
  },
  {
    "id": "FTO211-F-WR-009",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R03) Write 1 clean summary note covering: 3 customs docs, CIF trap rule, volumetric billing, and Cost-Plus formula.",
    "options": [],
    "answer": null,
    "modelAnswer": "Match B/L, Invoice (HS Code), and Packing List. Under CIF, risk shifts on board at origin. Bill higher of actual vs. volumetric weight. Quote = (Fixed + Variable) × (1 + margin).",
    "coaching": "Use key words: B/L, HS Code, CIF, volumetric, cost-plus"
  },
  {
    "id": "FTO211-F-WR-010",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R04) Write 3 short Final Exam sentences explaining: (1) Why never sign Clean POD, (2) 1 green win that saves SAR, (3) Where AV trucks launch safely.",
    "options": [],
    "answer": null,
    "modelAnswer": "Never sign Clean POD on damaged boxes or you block your All-Risk insurance claim. Backhauling cuts both diesel bills and CO2. Autonomous freight shuttles launch safely inside closed port loops with human oversight.",
    "coaching": "Use key words: All-Risk, POD, green logistics, backhaul, autonomous"
  },
  {
    "id": "FTO211-F-WR-011",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Sea B/L vs. Air Waybill — which transfers ownership by paper?",
    "options": [],
    "answer": null,
    "modelAnswer": "Sea B/L can be negotiable title; AWB is non-negotiable.",
    "coaching": "Redirect: Ships take weeks; planes arrive tonight."
  },
  {
    "id": "FTO211-F-WR-012",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) What happens to profit if missing HS Codes hold a container 10 days?",
    "options": [],
    "answer": null,
    "modelAnswer": "Daily demurrage plus missed sales windows wipe out margin.",
    "coaching": "Redirect: Calculate 10 × 400 SAR/day."
  },
  {
    "id": "FTO211-F-WR-013",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) A trainee files customs papers AFTER the ship docks. Better timing?",
    "options": [],
    "answer": null,
    "modelAnswer": "Pre-file 48 hours early so cargo clears green lane on arrival.",
    "coaching": "Redirect: Save free port days!"
  },
  {
    "id": "FTO211-F-WR-014",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) List 3 fields you check FIRST before approving an export folder.",
    "options": [],
    "answer": null,
    "modelAnswer": "HS Code, identical carton/weight across 3 docs, and exact seal number.",
    "coaching": "Redirect: Use the 3-way match."
  },
  {
    "id": "FTO211-F-WR-015",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L12) Compare EXW vs. DDP for a first-time Saudi buyer.",
    "options": [],
    "answer": null,
    "modelAnswer": "DDP removes border risk; EXW demands strong export/customs expertise.",
    "coaching": "Redirect: Who hires the broker?"
  }
];
