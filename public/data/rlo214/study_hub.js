/**
 * RLO214 — Offline 150-Question Exam Study Hub
 * 9 Unit Blueprints, Arabic Explanations & 150 Exam-Firewall Practice Items
 */

export const STUDY_UNITS = [
  {
    "unit": "Unit 1",
    "exam": "Midterm",
    "sessions": "L01–R01",
    "title": "Introduction to Robotics & Logistics Automation",
    "keyTerms": [
      "Automation",
      "Robotics",
      "AGV",
      "AMR",
      "CapEx",
      "Downtime"
    ],
    "summary": "Covers automation evolution, robotics scope in warehousing, benefits, and challenges."
  },
  {
    "unit": "Unit 2",
    "exam": "Midterm",
    "sessions": "L03–R01",
    "title": "Introduction to Warehousing",
    "keyTerms": [
      "Warehouse Layout",
      "Segregation",
      "Honeycombing",
      "Counterbalance",
      "Reach Truck",
      "Forklift"
    ],
    "summary": "Covers warehouse layout, safety segregation, and major material handling equipment."
  },
  {
    "unit": "Unit 3",
    "exam": "Midterm",
    "sessions": "L05–R02",
    "title": "Forklift Operations & Safety",
    "keyTerms": [
      "Forklift",
      "Stability Triangle",
      "Load Center",
      "Mast Tilt",
      "Pre-Shift Check",
      "Deadman Switch"
    ],
    "summary": "Covers forklift types, stability triangle, pre-shift checks, driving controls, and simulator scenarios."
  },
  {
    "unit": "Unit 4",
    "exam": "Midterm",
    "sessions": "L07–R02",
    "title": "Crane Operations (STS & RTG)",
    "keyTerms": [
      "STS Crane",
      "RTG Crane",
      "Spreader",
      "Twist-Lock",
      "Drop Zone",
      "Tagline"
    ],
    "summary": "Covers port STS and RTG cranes, rigging/load zones, wind limits, and safe lifting rules."
  },
  {
    "unit": "Unit 5",
    "exam": "Final",
    "sessions": "L09–R03",
    "title": "Automation in Inventory Management",
    "keyTerms": [
      "Replenishment",
      "Drone Inventory",
      "Barcode",
      "CapEx",
      "RFID",
      "Throughput"
    ],
    "summary": "Covers auto-replenishment, drone cycle counts, mobile barcode/RFID scanning, and accuracy."
  },
  {
    "unit": "Unit 6",
    "exam": "Final",
    "sessions": "L11–R03",
    "title": "Automated Vehicles Application (AGV, AMR, AS/RS)",
    "keyTerms": [
      "AGV",
      "AMR",
      "AS/RS",
      "G2P",
      "Last-Mile Bot",
      "Kitting"
    ],
    "summary": "Covers AGV, AMR, G2P, AS/RS in cold storage, last-mile bots, and end-of-line wrapping robots."
  },
  {
    "unit": "Unit 7",
    "exam": "Final",
    "sessions": "L13–R03",
    "title": "RFID Applications in Warehousing",
    "keyTerms": [
      "RFID",
      "Passive Tag",
      "Active Tag",
      "UHF Reader",
      "Multipath Interference",
      "Drone Inventory"
    ],
    "summary": "Covers passive/active RFID tags, readers, robotics+RFID tracking, benefits, and metal/liquid challenges."
  },
  {
    "unit": "Unit 8",
    "exam": "Final",
    "sessions": "L15–R04",
    "title": "Cost-Benefit Analysis of Robotics (ROI)",
    "keyTerms": [
      "CapEx",
      "OpEx",
      "ROI",
      "Payback Period",
      "Throughput",
      "Downtime"
    ],
    "summary": "Covers CapEx, OpEx, payback period, productivity gains, and automation risk management."
  },
  {
    "unit": "Unit 9",
    "exam": "Final",
    "sessions": "L17–R04",
    "title": "Automated Warehouse Incident Reporting",
    "keyTerms": [
      "Near Miss",
      "Downtime",
      "Escalation",
      "E-Stop",
      "CapEx",
      "OpEx"
    ],
    "summary": "Covers automated incident logs, escalation hierarchy, and clear shift report communication."
  }
];

export const OFFLINE_UNIT_AR = {
  "Unit 1": "الوحدة 1: مقدمة في الروبوتات والأتمتة وتطور المستودعات الحديثة وفوائدها وتحدياتها.",
  "Unit 2": "الوحدة 2: تخطيط المستودع والسلامة والمعدات الرئيسية لمناولة المواد.",
  "Unit 3": "الوحدة 3: أنواع الرافعات الشوكية ومثلث الاتزان وفحوصات ما قبل الوردية والقيادة الآمنة.",
  "Unit 4": "الوحدة 4: رافعات الموانئ STS وRTG وقواعد الرفع الآمن وحدود الرياح.",
  "Unit 5": "الوحدة 5: أتمتة المخزون وطائرات الدرون والماسحات الضوئية ودقة الجرد.",
  "Unit 6": "الوحدة 6: مركبات AGV وAMR وأنظمة AS/RS والتوصيل الآلي وروبوتات التغليف.",
  "Unit 7": "الوحدة 7: تقنية RFID في المستودعات وآلية عملها وتحديات المعادن والسوائل.",
  "Unit 8": "الوحدة 8: تحليل التكلفة والعائد ROI وفترة الاسترداد ومخاطر الأتمتة.",
  "Unit 9": "الوحدة 9: تقارير الحوادث الآلية والتصعيد حسب التسلسل الوظيفي والتواصل الواضح."
};

export const PRACTICE_150Q = [
  {
    "id": "RLO214-M-MCQ-001",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "In a Riyadh hub with shifting aisles, which unit reroutes safely around pallets?",
    "options": [
      "LiDAR-guided AMR unit",
      "Buried-wire AGV cart",
      "Rail-bound AS/RS crane",
      "Fixed roller conveyor"
    ],
    "answer": 0,
    "coaching": "AMRs build live maps and steer around new boxes without floor tracks."
  },
  {
    "id": "RLO214-M-MCQ-002",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What is a major challenge when automating a warehouse?",
    "options": [
      "Low hourly order output",
      "High CapEx and IT setup",
      "Rigid floor rack space",
      "More manual shelf walks"
    ],
    "answer": 1,
    "coaching": "Upfront robot cost, upkeep, and WMS setup demand careful project planning."
  },
  {
    "id": "RLO214-M-MCQ-003",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Where should fast-moving A-items sit in a warehouse?",
    "options": [
      "Deep inside reserve storage",
      "Upper rear high-bay corners",
      "Close to packing and docks",
      "Beside empty pallet staging"
    ],
    "answer": 2,
    "coaching": "Keeping top sellers near shipping cuts travel time and battery drain."
  },
  {
    "id": "RLO214-M-MCQ-004",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Which lift truck stacks pallets 10 m high inside a tight 2.7 m aisle?",
    "options": [
      "Wide counterbalance truck",
      "Low-lift pallet jack",
      "Yard terminal tractor",
      "Narrow-aisle reach truck"
    ],
    "answer": 3,
    "coaching": "Reach trucks turn sharply and lift high inside smooth narrow aisles."
  },
  {
    "id": "RLO214-M-MCQ-005",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "What is the safe fork height while driving loaded on flat floors?",
    "options": [
      "15 cm low and tilted back",
      "60 cm raised and level",
      "1.2 m high and tilted forward",
      "5 cm scraping flat floor"
    ],
    "answer": 0,
    "coaching": "Low, back-tilted forks keep the load centered inside the stability triangle."
  },
  {
    "id": "RLO214-M-MCQ-006",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What should you do if you spot hydraulic oil under a forklift before shift?",
    "options": [
      "Top up oil and start work",
      "Tag out and report the leak",
      "Drive slowly to dry bay",
      "Check it after the shift"
    ],
    "answer": 1,
    "coaching": "A hydraulic leak can lose pressure and drop a heavy pallet suddenly."
  },
  {
    "id": "RLO214-M-MCQ-007",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "At Jeddah Islamic Port, which unit transfers boxes off a vessel onto the berth?",
    "options": [
      "Rubber-tired gantry crane",
      "Straddle carrier yard unit",
      "Ship-to-shore quay crane",
      "Indoor high-bay reach truck"
    ],
    "answer": 2,
    "coaching": "STS quay cranes run on dock rails right beside docked container ships."
  },
  {
    "id": "RLO214-M-MCQ-008",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What must crane teams do when wind speed exceeds the safe limit?",
    "options": [
      "Hoist faster to finish work",
      "Move empty containers only",
      "Slow travel to half speed",
      "Stop lifting and lock pins"
    ],
    "answer": 3,
    "coaching": "Strong gusts catch flat container sides and cause dangerous load swing."
  },
  {
    "id": "RLO214-M-MCQ-009",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What is a main limit of camera-based warehouse inventory drones?",
    "options": [
      "Misses hidden rear stock",
      "Stops below three meters",
      "Needs manual barcode aim",
      "Fails inside cold aisles"
    ],
    "answer": 0,
    "coaching": "Drone cameras need clear line-of-sight, so they miss boxes behind front stock."
  },
  {
    "id": "RLO214-M-MCQ-010",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Which tool reads 300 tags inside a sealed carton at once?",
    "options": [
      "Linear laser barcode",
      "UHF RFID tag reader",
      "2D QR camera scanner",
      "Voice picking headset"
    ],
    "answer": 1,
    "coaching": "UHF RFID radio waves read multiple carton tags without opening the box."
  },
  {
    "id": "RLO214-M-MCQ-011",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which mobile system adapts quickly when warehouse lanes change each week?",
    "options": [
      "Floor-wire guided AGV",
      "Buried-rail tugger cart",
      "LiDAR-guided AMR fleet",
      "Fixed roller conveyor"
    ],
    "answer": 2,
    "coaching": "LiDAR AMRs update digital aisle maps in minutes with zero floor rewiring."
  },
  {
    "id": "RLO214-M-MCQ-012",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "How should you drive a loaded forklift down a warehouse ramp?",
    "options": [
      "Forward with load ahead",
      "In neutral on mild slope",
      "Forks raised for clearance",
      "Reverse with load uphill"
    ],
    "answer": 3,
    "coaching": "Backing down keeps the heavy pallet uphill so the truck stays balanced."
  },
  {
    "id": "RLO214-M-MCQ-013",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What pushed warehouses to adopt more automation quickly?",
    "options": [
      "Fast online orders and accuracy",
      "Longer annual storage cycles",
      "Fewer daily parcel deliveries",
      "Lower warehouse rack heights"
    ],
    "answer": 0,
    "coaching": "High-volume e-commerce orders require faster, error-free picking every shift."
  },
  {
    "id": "RLO214-M-MCQ-014",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which benefit directly protects staff inside a -25°C freezer?",
    "options": [
      "Higher manual lift force",
      "Less human cold exposure",
      "Longer aisle travel paths",
      "More shift door openings"
    ],
    "answer": 1,
    "coaching": "Automated cranes and shuttles take over tough cold-room tasks for workers."
  },
  {
    "id": "RLO214-M-MCQ-015",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "What separates walking staff best from reversing forklifts?",
    "options": [
      "Painted floor walkway stripes",
      "Hanging aisle caution banners",
      "Bolted steel guardrails and gates",
      "Forklift backup chime volume"
    ],
    "answer": 2,
    "coaching": "Strong steel barriers physically stop forklifts where painted lines cannot."
  },
  {
    "id": "RLO214-M-MCQ-016",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Which forklift handles rough outdoor ramps and heavy dock loading?",
    "options": [
      "Narrow-aisle reach truck",
      "Manual low-lift pallet jack",
      "Turret very-narrow-aisle truck",
      "Counterbalance forklift truck"
    ],
    "answer": 3,
    "coaching": "Large tires and rear counterweight handle outdoor ramps and heavy dock loads."
  },
  {
    "id": "RLO214-M-MCQ-017",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "When driving up a ramp with a heavy pallet, how should you travel?",
    "options": [
      "Forward so load stays uphill",
      "Reverse so load trails down",
      "In neutral to save brakes",
      "Sideways across ramp slope"
    ],
    "answer": 0,
    "coaching": "Going uphill forward keeps the heavy load against the mast for safe balance."
  },
  {
    "id": "RLO214-M-MCQ-018",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What is the correct safe parking sequence at shift end?",
    "options": [
      "Forks raised, drive, brake, off",
      "Forks flat, neutral, brake, off",
      "Forks flat, reverse, idle, on",
      "Forks tilted, neutral, idle, on"
    ],
    "answer": 1,
    "coaching": "Flat forks, neutral gear, brake on, and power off prevent trips and rollaways."
  },
  {
    "id": "RLO214-M-MCQ-019",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "Which crane stacks containers in lanes on large rubber tires?",
    "options": [
      "Ship-to-shore quay crane",
      "Overhead bridge shop crane",
      "Rubber-tired gantry crane",
      "Fixed jib dockyard crane"
    ],
    "answer": 2,
    "coaching": "Rubber-tired gantry cranes roll freely between container storage lanes in yards."
  },
  {
    "id": "RLO214-M-MCQ-020",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Who can call an emergency stop during a port crane lift?",
    "options": [
      "Senior berth manager only",
      "Port safety director only",
      "Licensed signalman only",
      "Any worker spotting danger"
    ],
    "answer": 3,
    "coaching": "Every worker has stop-work authority whenever a lift looks unsafe."
  },
  {
    "id": "RLO214-M-MCQ-021",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What is the best battery safety rule for indoor inventory drones?",
    "options": [
      "Auto-return at 25% charge",
      "Land anywhere at 2% power",
      "Charge cells near fuel bay",
      "Turn off battery alerts"
    ],
    "answer": 0,
    "coaching": "Returning early keeps drones from falling onto workers or warehouse racks."
  },
  {
    "id": "RLO214-M-MCQ-022",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Why do low-cost 1 SAR items usually use barcodes instead of RFID?",
    "options": [
      "RFID fails on dry cartons",
      "Barcodes cost far less",
      "Barcodes read through walls",
      "RFID needs manual lens aim"
    ],
    "answer": 1,
    "coaching": "Barcode labels fit tight item margins where RFID tags would cost too much."
  },
  {
    "id": "RLO214-M-MCQ-023",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which site upgrade physically blocks a forklift from hitting a walkway?",
    "options": [
      "Painted walkway stripes",
      "Overhead warning beacons",
      "Bolted steel guardrails",
      "Floor safety decals"
    ],
    "answer": 2,
    "coaching": "Steel guardrails absorb truck impacts, unlike floor paint or flashing beacons."
  },
  {
    "id": "RLO214-M-MCQ-024",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "If a forklift starts tipping sideways, what must the operator do?",
    "options": [
      "Jump clear toward floor",
      "Stand on operator seat",
      "Brace load through mast",
      "Stay buckled inside cab"
    ],
    "answer": 3,
    "coaching": "Staying buckled keeps you inside the cab frame away from a falling overhead guard."
  },
  {
    "id": "RLO214-M-MCQ-025",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which automation cuts worker walking by bringing shelves straight to them?",
    "options": [
      "Goods-to-person pods",
      "Manual zone carts",
      "Voice-directed pallets",
      "Gravity flow racks"
    ],
    "answer": 0,
    "coaching": "Goods-to-person pods bring shelves to one picker, cutting walking and fatigue."
  },
  {
    "id": "RLO214-M-MCQ-026",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Before buying robots for a messy depot, what must teams do first?",
    "options": [
      "Order extra spare battery packs",
      "Clean SKU data and floor layout",
      "Switch WMS to manual backup",
      "Expand dock door width first"
    ],
    "answer": 1,
    "coaching": "Fixing messy SKU data and layouts first prevents automating existing errors."
  },
  {
    "id": "RLO214-M-MCQ-027",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Which warehouse flow puts inbound and outbound docks on opposite walls?",
    "options": [
      "U-flow single-wall layout",
      "L-flow corner-bay layout",
      "I-flow through-dock layout",
      "Comb-flow mixed-bay layout"
    ],
    "answer": 2,
    "coaching": "An I-flow layout supports high-volume cross-docking with zero back-tracking."
  },
  {
    "id": "RLO214-M-MCQ-028",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "What is the lowest-cost tool to move one pallet 12 m on a flat floor?",
    "options": [
      "High-bay turret truck",
      "Automated AS/RS crane",
      "Outdoor yard tractor",
      "Electric pallet jack"
    ],
    "answer": 3,
    "coaching": "An electric pallet jack handles short flat moves without tying up lift trucks."
  },
  {
    "id": "RLO214-M-MCQ-029",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "If a tall pallet blocks forward vision, what should the driver do?",
    "options": [
      "Reverse or use a spotter",
      "Lean sideways past frame",
      "Drive forward at half speed",
      "Raise forks above eye level"
    ],
    "answer": 0,
    "coaching": "Driving in reverse or using a spotter keeps clear sight and prevents collisions."
  },
  {
    "id": "RLO214-M-MCQ-030",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Which device stops an electric forklift if the driver leaves the seat?",
    "options": [
      "Manual parking brake cable",
      "Deadman seat and pedal switch",
      "Hydraulic mast tilt limiter",
      "Overhead guard frame latch"
    ],
    "answer": 1,
    "coaching": "The seat interlock cuts power automatically to prevent runaway truck motion."
  },
  {
    "id": "RLO214-M-MCQ-031",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "Which crane part grips a sea container at its four top corners?",
    "options": [
      "Side hydraulic clamp arms",
      "Overhead nylon lifting slings",
      "Four spreader twist-locks",
      "Bottom forklift pocket pins"
    ],
    "answer": 2,
    "coaching": "Mechanical twist-locks grip the four container corners securely before lifting."
  },
  {
    "id": "RLO214-M-MCQ-032",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "How should workers guide a swaying suspended steel beam?",
    "options": [
      "Direct hand push near corner",
      "Short steel bar under beam",
      "Shoulder guide beside load",
      "Long tagline rope far back"
    ],
    "answer": 3,
    "coaching": "A tagline rope lets crews steer suspended steel from outside the drop zone."
  },
  {
    "id": "RLO214-M-MCQ-033",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "When does auto-replenishment trigger a refill task?",
    "options": [
      "Before picking bin hits zero",
      "After customer backorder hits",
      "During annual full stocktake",
      "When dock trucks wait outside"
    ],
    "answer": 0,
    "coaching": "Min-max rules trigger restock moves early so pick faces never run dry."
  },
  {
    "id": "RLO214-M-MCQ-034",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What does the term \"phantom stock\" mean in a warehouse?",
    "options": [
      "Shelf full, WMS says ordered",
      "WMS shows stock, shelf empty",
      "Stock moved to overflow zone",
      "Units held for quality check"
    ],
    "answer": 1,
    "coaching": "Unlogged theft, damage, or skipped scans create phantom stock in the WMS."
  },
  {
    "id": "RLO214-M-MCQ-035",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which electric truck handles tight 2.7 m high-bay racks indoors?",
    "options": [
      "Wide counterbalance truck",
      "Dock yard tractor unit",
      "Narrow-aisle reach truck",
      "Walkie pallet jack"
    ],
    "answer": 2,
    "coaching": "Reach trucks fit tight indoor aisles while lifting pallets to high racks."
  },
  {
    "id": "RLO214-M-MCQ-036",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A crane spreader shows 3 green locks and 1 red lock. What must you do?",
    "options": [
      "Lift slowly past cab height",
      "Raise 1 m to check balance",
      "Finish lift and log alert",
      "Stop until all pins lock"
    ],
    "answer": 3,
    "coaching": "All four twist-locks must engage completely before any hoist begins."
  },
  {
    "id": "RLO214-M-MCQ-037",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "In automated warehouses, human staff shift mainly toward which role?",
    "options": [
      "Fleet and quality checks",
      "Manual order sheet filing",
      "Single-box aisle walking",
      "Paper manifest re-typing"
    ],
    "answer": 0,
    "coaching": "Trained staff stay essential to monitor robot fleets and handle exceptions."
  },
  {
    "id": "RLO214-M-MCQ-038",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Why run a one-zone pilot before buying a full robot fleet?",
    "options": [
      "Replaces vendor SLA terms",
      "Proves speed, lowers risk",
      "Removes staff training plans",
      "Delays final WMS integration"
    ],
    "answer": 1,
    "coaching": "Small pilots prove throughput and WMS fit before committing full capital."
  },
  {
    "id": "RLO214-M-MCQ-039",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "What is wasted empty air inside partly filled pallet racks called?",
    "options": [
      "Backhaul loss",
      "Cross-docking",
      "Honeycombing",
      "Rigging slack"
    ],
    "answer": 2,
    "coaching": "Matching pallet heights to rack beams cuts honeycombing and boosts capacity."
  },
  {
    "id": "RLO214-M-MCQ-040",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Which system moves 2,000 identical cartons per hour along a straight path?",
    "options": [
      "Counterbalance lift fleet",
      "Walkie rider pallet jacks",
      "Narrow-aisle reach trucks",
      "Motorized roller conveyor"
    ],
    "answer": 3,
    "coaching": "Fixed conveyors handle steady, high-volume carton flows cheaply and fast."
  },
  {
    "id": "RLO214-M-MCQ-041",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "During a side tip-over, what must a seated forklift driver do?",
    "options": [
      "Stay buckled and lean away",
      "Unbuckle and jump off clear",
      "Stand up near rear guard",
      "Push against overhead bar"
    ],
    "answer": 0,
    "coaching": "The overhead guard can crush anyone who jumps, so stay buckled inside."
  },
  {
    "id": "RLO214-M-MCQ-042",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "What is the main advantage of VR forklift simulator training?",
    "options": [
      "Replaces daily brake checks",
      "Safe practice, zero crashes",
      "Skips pre-shift check logs",
      "Removes floor safety rules"
    ],
    "answer": 1,
    "coaching": "Virtual forklift training builds driver skill with zero real crash costs."
  },
  {
    "id": "RLO214-M-MCQ-043",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "If the cab shows three green locks and one red lock, what is required?",
    "options": [
      "Hoist slowly to test balance",
      "Lift box 1 m and re-check",
      "Stop and reseat all 4 locks",
      "Finish lift then tag crane"
    ],
    "answer": 2,
    "coaching": "One unlocked corner lets a 40-ton container tip and drop during hoisting."
  },
  {
    "id": "RLO214-M-MCQ-044",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Why may only one signalman direct a port crane operator?",
    "options": [
      "Saves radio battery power",
      "Speeds twist-lock coupling",
      "Lowers wind sensor drift",
      "Stops conflicting orders"
    ],
    "answer": 3,
    "coaching": "Two people giving different cues create instant risk of a deadly crane strike."
  },
  {
    "id": "RLO214-M-MCQ-045",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What is the biggest safety gain of drones over manual high-bay counts?",
    "options": [
      "Stops risky ladder climbing",
      "Moves heavy 2-ton pallets",
      "Replaces floor reach trucks",
      "Fixes damaged rack uprights"
    ],
    "answer": 0,
    "coaching": "Flying cameras scan top racks while workers stay safely on the floor."
  },
  {
    "id": "RLO214-M-MCQ-046",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "If 94 of 100 audited bins match the WMS, what is inventory accuracy?",
    "options": [
      "6%",
      "94%",
      "100%",
      "194%"
    ],
    "answer": 1,
    "coaching": "Divide matching bins by total audited bins (94 ÷ 100) to get 94% accuracy."
  },
  {
    "id": "RLO214-M-MCQ-047",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Where should high-turn Class-A SKUs be slotted in a depot?",
    "options": [
      "Rear reserve rack bays",
      "Deep overflow storage",
      "Near shipping docks",
      "Upper mezzanine level"
    ],
    "answer": 2,
    "coaching": "Placing fast movers beside dispatch cuts travel distance every single shift."
  },
  {
    "id": "RLO214-M-MCQ-048",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A crane wind limit is 65 km/h and gusts hit 72 km/h. What should you do?",
    "options": [
      "Continue at reduced speed",
      "Move empty boxes only",
      "Switch to lower boom gear",
      "Stop lifts and lock pins"
    ],
    "answer": 3,
    "coaching": "Wind speeds above 65 km/h exceed crane limits and risk runaway container swing."
  },
  {
    "id": "RLO214-M-MCQ-049",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "Which end-of-line unit secures stacked cartons with clear plastic film?",
    "options": [
      "Pallet wrapper robot",
      "Case erector machine",
      "Print-and-apply labeler",
      "Stretch-band bundler"
    ],
    "answer": 0,
    "coaching": "Automated pallet wrappers apply even film tension so loads stay stable in transit."
  },
  {
    "id": "RLO214-M-MCQ-050",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO 1.1",
    "inference": "L1",
    "stem": "What happens when an AMR drives into a Wi-Fi dead zone?",
    "options": [
      "Robots switch to top speed",
      "Robots halt; uptime drops",
      "WMS doubles pick rate speed",
      "Tasks print on dock labels"
    ],
    "answer": 1,
    "coaching": "Connected robot fleets need steady Wi-Fi coverage to keep receiving WMS tasks."
  },
  {
    "id": "RLO214-M-MCQ-051",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "Which zone must stay 100% free of pallets at all times?",
    "options": [
      "Overflow buffer lanes",
      "Empty return rack bays",
      "Fire exits and aisles",
      "Dock staging box zones"
    ],
    "answer": 2,
    "coaching": "Blocked fire exits delay evacuation and break mandatory warehouse safety rules."
  },
  {
    "id": "RLO214-M-MCQ-052",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 2",
    "page": "",
    "clo": "CLOs 1.1, 2.1",
    "inference": "L1",
    "stem": "What happens if a small-wheel reach truck drives over wet, cracked asphalt?",
    "options": [
      "Higher battery recharge rate",
      "Extra load-center stability",
      "Faster ramp braking control",
      "Jammed wheels, tip risk"
    ],
    "answer": 3,
    "coaching": "Indoor cushion tires lack clearance and grip for rough or wet outdoor yards."
  },
  {
    "id": "RLO214-M-MCQ-053",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "What happens to rated capacity when a load center shifts farther forward?",
    "options": [
      "Safe lifting capacity drops",
      "Safe lifting capacity rises",
      "Rated lift weight stays same",
      "Rear axle width expands"
    ],
    "answer": 0,
    "coaching": "A longer load center increases leverage and lowers safe lifting capacity."
  },
  {
    "id": "RLO214-M-MCQ-054",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "When must a pre-shift forklift check be signed?",
    "options": [
      "After the last shift task",
      "Before the first shift lift",
      "During weekly fleet review",
      "Only after a minor incident"
    ],
    "answer": 1,
    "coaching": "Operators must complete and sign safety checks before lifting any load."
  },
  {
    "id": "RLO214-M-MCQ-055",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 1.1, 2.1, 3.1",
    "inference": "L1",
    "stem": "Which steel frame adjusts between 20-ft and 40-ft sea containers?",
    "options": [
      "Forklift mast frame",
      "Flatbed dock ramp",
      "Telescopic spreader",
      "Rubber wheel chock"
    ],
    "answer": 2,
    "coaching": "Telescopic spreaders expand or shrink fast for mixed container ship unloads."
  },
  {
    "id": "RLO214-M-MCQ-056",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 4",
    "page": "",
    "clo": "CLOs 2.1, 3.1",
    "inference": "L1",
    "stem": "Who may stand directly beneath a suspended 40-ton container?",
    "options": [
      "Licensed signalman on duty",
      "Shift lead inside drop zone",
      "Inspector with a hard hat",
      "No one under lifted loads"
    ],
    "answer": 3,
    "coaching": "Even a hard hat cannot stop a 40-ton container, so keep drop zones clear."
  },
  {
    "id": "RLO214-M-MCQ-057",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "When is the safest time to run indoor warehouse drone counts?",
    "options": [
      "Quiet off-shift aisles",
      "Peak forklift rush hour",
      "Active dock offload time",
      "Strong HVAC fan purge"
    ],
    "answer": 0,
    "coaching": "Off-shift flights avoid reach-truck traffic and strong dock airflow."
  },
  {
    "id": "RLO214-M-MCQ-058",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What is the main gain of wrist or ring scanners over gun scanners?",
    "options": [
      "Longer wireless link range",
      "Hands stay free to pick",
      "Larger battery pack size",
      "Reads closed steel drums"
    ],
    "answer": 1,
    "coaching": "Wearable scanners keep both hands free, speeding ergonomic carton picking."
  },
  {
    "id": "RLO214-M-MCQ-059",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 1",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Before automating a busy warehouse, what must managers fix first?",
    "options": [
      "Buy extra AMR units",
      "Remove hand scanners",
      "Clean data, layout, Wi-Fi",
      "Freeze WMS log files"
    ],
    "answer": 2,
    "coaching": "Clean SKU data, clear lanes, and steady Wi-Fi prevent automating chaos."
  },
  {
    "id": "RLO214-M-MCQ-060",
    "exam": "Midterm",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 3",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "What does a morning hydraulic oil puddle mean during fork checks?",
    "options": [
      "Wipe oil and run shift",
      "Lower forks and keep idle",
      "Check drip again at noon",
      "Tag out truck and report"
    ],
    "answer": 3,
    "coaching": "Hydraulic leaks risk sudden pressure loss and dropped pallets during lifts."
  },
  {
    "id": "RLO214-M-WR-001",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) Draw 4 evolution boxes on blank A4 paper (Manual → Barcode → Fixed AGV/AS-RS → Smart AMR/AI) and write 1 Saudi warehouse task for today’s bots.",
    "options": [],
    "answer": null,
    "modelAnswer": "Warehouses evolved from paper to barcode, fixed AGVs, and smart LiDAR AMRs. Today robots carry heavy loads cleanly while trained humans supervise quality, safety, and exceptions.",
    "coaching": "Use key words: automation, robotics, AGV, AMR, LiDAR, human"
  },
  {
    "id": "RLO214-M-WR-002",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L02) Draw a T-chart on blank A4 paper listing 3 Benefits and 3 Challenges of warehouse robotics, plus 1 rule for launching safely.",
    "options": [],
    "answer": null,
    "modelAnswer": "Benefits: 99.8% accuracy, 24/7 throughput, fewer injuries. Challenges: high CapEx, Wi-Fi/IT integration, downtime risk. Rule: clean labels and run a 1-zone pilot before scaling.",
    "coaching": "Use key words: accuracy, CapEx, downtime, Wi-Fi, pilot"
  },
  {
    "id": "RLO214-M-WR-003",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L03) Draw a clean U-Flow OR I-Flow warehouse on blank A4 paper showing: Receiving, Storage (A near front), Packing, Shipping, and a Steel Pedestrian Walkway.",
    "options": [],
    "answer": null,
    "modelAnswer": "One-way U-Flow moves cargo smoothly from Receiving → Storage → Packing → Shipping. Fast A-Items sit near Shipping to save travel. Bolted steel guardrails protect walking staff.",
    "coaching": "Use key words: U-Flow, I-Flow, ABC, segregation, guardrail"
  },
  {
    "id": "RLO214-M-WR-004",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 2",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L04) Draw a 4-box equipment guide (Pallet Jack | Counterbalance | Reach Truck | Conveyor) on blank A4 paper listing Indoor/Outdoor + Max Aisle Fit.",
    "options": [],
    "answer": null,
    "modelAnswer": "Pallet jack: short flat floor moves. Counterbalance: outdoor ramps & heavy loads (wide aisle). Reach truck: smooth indoor high racks (narrow 2.7m aisle). Conveyor: continuous straight carton flow.",
    "coaching": "Use key words: pallet jack, counterbalance, reach truck, conveyor"
  },
  {
    "id": "RLO214-M-WR-005",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L05) Draw the 3-wheel Stability Triangle on blank A4 paper and write 3 golden forklift driving rules around it (height, ramps, seat belt).",
    "options": [],
    "answer": null,
    "modelAnswer": "Keep the center of gravity inside the 3-point Stability Triangle. Travel 15 cm low tilted back, reverse down ramps with load uphill, and stay buckled inside the cage if tipping.",
    "coaching": "Use key words: stability triangle, load center, 15 cm, reverse, seat belt"
  },
  {
    "id": "RLO214-M-WR-006",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 3",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L06) Create a mini daily checklist on blank A4 paper covering: 2 Visual Checks, 2 Control Tests, and 1 Safe Parking step.",
    "options": [],
    "answer": null,
    "modelAnswer": "Visual: check hydraulic leaks and fork cracks/tires. Operational: test brakes and reverse beep/horn. Shutdown: lower forks flat, neutral, handbrake ON, remove key. Tag-out any defect.",
    "coaching": "Use key words: pre-shift, tag-out, leak, horn, parking, deadman"
  },
  {
    "id": "RLO214-M-WR-007",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L07) Draw the 4-step port flow on blank A4 paper (Ship → STS Crane → Yard Tractor → RTG Stack) and note the 4/4 Twist-Lock safety check.",
    "options": [],
    "answer": null,
    "modelAnswer": "STS cranes lift containers from ship to yard chassis using a telescopic Spreader. Verify ALL 4 Twist-Locks show green before hoisting, keep people out of drop zones, and stack cleanly with RTG cranes.",
    "coaching": "Use key words: STS, RTG, spreader, twist-lock, drop zone"
  },
  {
    "id": "RLO214-M-WR-008",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 4",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L08) Design a crisp 4-box Crane Safety sign on blank A4 paper: Drop Zone, Wind Limit, Tagline, and One Signalman.",
    "options": [],
    "answer": null,
    "modelAnswer": "1. Stay out of Drop Zones. 2. Stop lifting & lock storm pins above wind limit. 3. Guide loads with taglines — never hands. 4. Follow 1 signalman; anyone calls E-Stop.",
    "coaching": "Use key words: drop zone, wind limit, tagline, signalman, E-Stop"
  },
  {
    "id": "RLO214-M-WR-009",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L09) Draw a 2-column box (Drone Benefits | Drone Limits) on blank A4 paper, plus write 1 Min/Max auto-replenishment example.",
    "options": [],
    "answer": null,
    "modelAnswer": "Drones scan high bays fast with zero fall risk, but face short battery life, dust glare, and line-of-sight limits. Auto-replenishment refills fast pick bins when stock drops to 20 units.",
    "coaching": "Use key words: replenishment, drone, line-of-sight, battery, cycle count"
  },
  {
    "id": "RLO214-M-WR-010",
    "exam": "Midterm",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L10) Draw a 2-column comparison (Barcode | RFID) on blank A4 paper listing Cost, Line-of-Sight, Speed, and 1 best Saudi item for each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Barcodes cost pennies and suit cheap single SKUs (water bottles) using 1-by-1 line-of-sight scans. RFID costs more but reads closed bulk pallets in seconds (apparel, pharma, assets).",
    "coaching": "Use key words: barcode, RFID, accuracy, wearable, WMS, line-of-sight"
  },
  {
    "id": "RLO214-M-WR-011",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R01) Write 1 line each for: AGV vs. AMR, A-Item slotting, Steel Segregation, and Reach vs. Counterbalance.",
    "options": [],
    "answer": null,
    "modelAnswer": "AGV follows fixed tracks; AMR navigates freely with LiDAR. Put fast A-Items near shipping behind steel-guarded walkways. Use Reach Trucks indoors (narrow) and Counterbalance outdoors (wide ramps).",
    "coaching": "Use key words: AGV, AMR, U-Flow, guardrail, Reach Truck"
  },
  {
    "id": "RLO214-M-WR-012",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 3",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R02) Write 4 bold golden safety rules on blank A4 paper: 2 for Forklifts and 2 for Port Cranes.",
    "options": [],
    "answer": null,
    "modelAnswer": "Forklifts: 1) Travel 15 cm low with load uphill on ramps. 2) Stay buckled inside if tipping. Cranes: 3) Verify 4/4 Twist-Locks green before hoisting. 4) Keep Drop Zones empty & stop above wind limit.",
    "coaching": "Use key words: 15 cm, uphill, seat belt, twist-lock, drop zone, wind"
  },
  {
    "id": "RLO214-M-WR-013",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) Compare fixed AGV vs. flexible AMR when shelves move quarterly.",
    "options": [],
    "answer": null,
    "modelAnswer": "AMR adapts in software; AGV needs floor tape/wire rebuilt.",
    "coaching": "Redirect: Check installation flexibility."
  },
  {
    "id": "RLO214-M-WR-014",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) What happens to error rates when pickers stop walking 14 km?",
    "options": [],
    "answer": null,
    "modelAnswer": "Lower fatigue produces cleaner picks and fewer injuries.",
    "coaching": "Redirect: Link energy to accuracy."
  },
  {
    "id": "RLO214-M-WR-015",
    "exam": "Midterm",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 1",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L01) Fix: \"Robots eliminate all warehouse jobs and training.\"",
    "options": [],
    "answer": null,
    "modelAnswer": "Robots replace repetitive lifting and create tech/supervision jobs.",
    "coaching": "Redirect: Who repairs the LiDAR?"
  },
  {
    "id": "RLO214-F-MCQ-001",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Which system works best inside a sealed -25°C tall freezer vault?",
    "options": [
      "Electric reach truck",
      "Counterbalance forklift",
      "AS/RS pallet crane",
      "Guided pallet tugger"
    ],
    "answer": 2,
    "coaching": "AS/RS cranes keep cold air sealed inside and keep workers out of deep frost."
  },
  {
    "id": "RLO214-F-MCQ-002",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "What does \"kitting\" mean inside an automated fulfillment zone?",
    "options": [
      "Packing parts into one kit",
      "Splitting pallets by weight",
      "Wrapping loads for shipping",
      "Sorting boxes by city code"
    ],
    "answer": 0,
    "coaching": "Pre-packed kits speed up order dispatch and reduce missing components."
  },
  {
    "id": "RLO214-F-MCQ-003",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "How does a passive UHF RFID tag get power to reply?",
    "options": [
      "Small coin lithium cell",
      "Built-in motion generator",
      "Direct 24V conveyor rail",
      "Radio waves from reader"
    ],
    "answer": 3,
    "coaching": "Passive tags draw power from the reader signal, keeping unit cost very low."
  },
  {
    "id": "RLO214-F-MCQ-004",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Why do flat paper RFID stickers fail on steel oil drums?",
    "options": [
      "Steel blocks laser scans",
      "Metal reflects radio waves",
      "Drums exceed reader weight",
      "Liquid clogs tag antennas"
    ],
    "answer": 1,
    "coaching": "Steel bounces UHF energy off the antenna, so foam-spacer tags are needed."
  },
  {
    "id": "RLO214-F-MCQ-005",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which robot budget line counts as annual OpEx rather than CapEx?",
    "options": [
      "Software fees and upkeep",
      "Upfront AMR fleet buy",
      "Initial rack installation",
      "New dock bay expansion"
    ],
    "answer": 0,
    "coaching": "OpEx covers recurring yearly costs that keep the robot system running."
  },
  {
    "id": "RLO214-F-MCQ-006",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Why measure baseline picks per hour before you launch robots?",
    "options": [
      "Lower annual vendor fees",
      "Raise motor speed limits",
      "Prove real project ROI",
      "Replace cycle stocktakes"
    ],
    "answer": 2,
    "coaching": "Without a starting baseline, teams cannot prove real productivity gains."
  },
  {
    "id": "RLO214-F-MCQ-007",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which line belongs in a clear, factual warehouse incident report?",
    "options": [
      "Gate C2 felt slow tonight",
      "03:18 Gate C2: jam 19 min",
      "Sensor looked bad all day",
      "Team missed Gate C2 check"
    ],
    "answer": 1,
    "coaching": "Exact times, zones, and facts let engineers fix the root cause fast."
  },
  {
    "id": "RLO214-F-MCQ-008",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which channel fits an active gas leak or a crushed-hand injury?",
    "options": [
      "Next-morning shift email log",
      "Weekly KPI dashboard comment",
      "Monthly safety audit summary",
      "E-Stop and live voice call"
    ],
    "answer": 3,
    "coaching": "Life-safety emergencies demand immediate E-Stop action and live voice alerts."
  },
  {
    "id": "RLO214-F-MCQ-009",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Your UHF portal misses tags stuck directly on metal cages. How do you fix it?",
    "options": [
      "Standard flat paper labels",
      "Higher pallet wrap layers",
      "Lower portal antenna height",
      "Foam-spacer on-metal tags"
    ],
    "answer": 3,
    "coaching": "A foam spacer separates the tag antenna from steel so radio waves return."
  },
  {
    "id": "RLO214-F-MCQ-010",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Before you divide CapEx to find payback years, what must you subtract from gross savings?",
    "options": [
      "Initial dock ramp build",
      "Annual OpEx and upkeep",
      "One-time robot purchase",
      "First rack steel install"
    ],
    "answer": 1,
    "coaching": "Subtracting yearly running costs gives honest net savings for payback math."
  },
  {
    "id": "RLO214-F-MCQ-011",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Two AMRs stall nose-to-nose inside a narrow aisle. Which software rule stops repeat deadlocks?",
    "options": [
      "Set one-way lane routing",
      "Turn off LiDAR stop zone",
      "Raise fleet top speed",
      "Run units in manual mode"
    ],
    "answer": 0,
    "coaching": "One-way traffic rules prevent opposing robots from blocking narrow lanes."
  },
  {
    "id": "RLO214-F-MCQ-012",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "What is the main operational gain from an automated pallet wrapper robot?",
    "options": [
      "Faster forklift dock runs",
      "Auto WMS rack slotting",
      "Even tension, less film",
      "Zero standby power draw"
    ],
    "answer": 2,
    "coaching": "Consistent wrap tension cuts plastic waste and prevents leaning pallets."
  },
  {
    "id": "RLO214-F-MCQ-013",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Which logistics asset justifies the higher cost of a battery-powered tracking tag?",
    "options": [
      "Single-use retail cartons",
      "100m-range yard trailers",
      "Disposable shipping labels",
      "5cm-range door badges"
    ],
    "answer": 1,
    "coaching": "Long read range fits expensive reusable trailers, not single-use cartons."
  },
  {
    "id": "RLO214-F-MCQ-014",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "How do pallets of bottled water or juice affect UHF RFID signals?",
    "options": [
      "Reflect RF and boost range",
      "Convert tags into active",
      "Blind optical bar readers",
      "Absorb RF and shrink range"
    ],
    "answer": 3,
    "coaching": "Liquids soak up UHF energy, so mount tags on outer dry carton flaps."
  },
  {
    "id": "RLO214-F-MCQ-015",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which formula gives an honest simple payback period for a robotics upgrade?",
    "options": [
      "CapEx x (Gross - OpEx)",
      "CapEx / Gross Savings",
      "CapEx / (Gross - OpEx)",
      "(Gross - OpEx) / CapEx"
    ],
    "answer": 2,
    "coaching": "Simple payback divides upfront CapEx by yearly net savings after OpEx."
  },
  {
    "id": "RLO214-F-MCQ-016",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A 400 SAR sensor fault stops shipping for 10 days at a Jeddah hub. What caused the long halt?",
    "options": [
      "No local spare stocked",
      "Weak floor Wi-Fi link",
      "Full WMS backup active",
      "Slow charger bay swap"
    ],
    "answer": 0,
    "coaching": "Keeping critical low-cost spares on-site in Saudi Arabia prevents long stops."
  },
  {
    "id": "RLO214-F-MCQ-017",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A heavy film roll drops 20 cm past a worker head with no injury. What should you do?",
    "options": [
      "Skip report, no injury",
      "Wait for monthly review",
      "Clear aisle, no record",
      "Log high-risk near miss"
    ],
    "answer": 3,
    "coaching": "Near misses reveal dangerous blind spots before someone suffers a real injury."
  },
  {
    "id": "RLO214-F-MCQ-018",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Where should you record a routine two-minute label roll swap on a print line?",
    "options": [
      "Tier 2 manager alert",
      "Tier 1 shift logbook",
      "Tier 3 emergency call",
      "Full site stop notice"
    ],
    "answer": 1,
    "coaching": "Keeping minor tasks in Tier 1 prevents alert fatigue on urgent channels."
  },
  {
    "id": "RLO214-F-MCQ-019",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Case tags placed against juice jugs keep failing at receiving. Where should they move?",
    "options": [
      "Inner wet wall corners",
      "Under steel drum lids",
      "Outer dry carton flaps",
      "Beneath pallet deck"
    ],
    "answer": 2,
    "coaching": "Moving tags away from liquid walls cuts signal loss and raises read rates."
  },
  {
    "id": "RLO214-F-MCQ-020",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "A project has 1.2M SAR CapEx, 500k gross savings, and 100k OpEx per year. What is payback?",
    "options": [
      "3.0 years",
      "2.4 years",
      "1.0 year",
      "6.0 years"
    ],
    "answer": 0,
    "coaching": "Net savings equal 400k per year, so 1.2M divided by 400k gives 3.0 years."
  },
  {
    "id": "RLO214-F-MCQ-021",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Which dock check stops a leaning pallet from jamming a tall AS/RS crane?",
    "options": [
      "Faster crane hoist motor",
      "Inbound load profile gate",
      "Higher aisle rack spacing",
      "Extra dock staging lanes"
    ],
    "answer": 1,
    "coaching": "Profile gates catch overhanging cartons before they enter narrow automated aisles."
  },
  {
    "id": "RLO214-F-MCQ-022",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Why do right-size box-cutting machines lower parcel shipping costs?",
    "options": [
      "Add thick void fill inside",
      "Raise carton gross weight",
      "Skip dock scale checks",
      "Cut empty air and freight"
    ],
    "answer": 3,
    "coaching": "Smaller fitted cartons reduce billed volume and pack tighter inside trucks."
  },
  {
    "id": "RLO214-F-MCQ-023",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Which three core elements form every working warehouse RFID setup?",
    "options": [
      "Tag, reader, WMS link",
      "Tag, laser, and barcode",
      "Chip, printer, and cart",
      "Label, Wi-Fi, and chute"
    ],
    "answer": 0,
    "coaching": "Readers send captured tag IDs straight into the WMS to update live stock."
  },
  {
    "id": "RLO214-F-MCQ-024",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "The Door 1 portal reads pallets staged at Door 2. What fixes this stray-read fault?",
    "options": [
      "Maximize antenna power",
      "Move tags onto steel",
      "Lower power and shield",
      "Mute dock read alerts"
    ],
    "answer": 2,
    "coaching": "Reducing RF power and adding side shields keeps reads inside the right lane."
  },
  {
    "id": "RLO214-F-MCQ-025",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "If CapEx is 1.0M SAR, gross save is 400k, and OpEx is 150k, what is net save per year?",
    "options": [
      "550k SAR",
      "400k SAR",
      "1.0M SAR",
      "250k SAR"
    ],
    "answer": 3,
    "coaching": "Subtract 150k annual OpEx from 400k gross savings to get 250k SAR net."
  },
  {
    "id": "RLO214-F-MCQ-026",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What best protects shipping deadlines if your main automated conveyor fails at peak?",
    "options": [
      "Tested manual bypass lane",
      "Full unscheduled shutdown",
      "Higher drive motor power",
      "Hold orders till tomorrow"
    ],
    "answer": 0,
    "coaching": "A rehearsed bypass lane keeps urgent customer trucks leaving on schedule."
  },
  {
    "id": "RLO214-F-MCQ-027",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which five fields make an automation incident report complete and actionable?",
    "options": [
      "Zone, cost, photo, shift, close",
      "When, where, what, level, owner",
      "Date, team, fault, quote, reset",
      "Time, dock, badge, mail, delay"
    ],
    "answer": 1,
    "coaching": "Those five fields assign clear ownership and stop slow back-and-forth emails."
  },
  {
    "id": "RLO214-F-MCQ-028",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which opening order gives a manager the clearest picture of an urgent conveyor stop?",
    "options": [
      "Full shift history first",
      "Raw hex sensor codes only",
      "Impact, safety, action, ETA",
      "Fault placed on last crew"
    ],
    "answer": 2,
    "coaching": "Leading with impact and ETA helps leaders approve help without delay."
  },
  {
    "id": "RLO214-F-MCQ-029",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which pallet position can an overhead inventory drone camera NOT read during aisle sweeps?",
    "options": [
      "Hidden back-row pallets",
      "High front-row barcodes",
      "Top open storage slots",
      "Outer aisle bay labels"
    ],
    "answer": 0,
    "coaching": "Drones rely on direct line of sight, so deep hidden pallets stay unseen."
  },
  {
    "id": "RLO214-F-MCQ-030",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which style keeps a warehouse downtime report useful during root-cause review?",
    "options": [
      "Blame, rumor, shift gossip",
      "Guesses without a date",
      "Notes missing bay codes",
      "Facts, zone, time, owner"
    ],
    "answer": 3,
    "coaching": "Verified facts and owners help maintenance teams trace faults accurately."
  },
  {
    "id": "RLO214-F-MCQ-031",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "What happens to standard robot lithium batteries inside a -20°C cold room?",
    "options": [
      "Peak output rises sharply",
      "Charge cycles stay stable",
      "Runtime drops unless rated",
      "Wi-Fi fleet pings freeze"
    ],
    "answer": 2,
    "coaching": "Extreme cold drains normal cells fast, so use cold-rated packs and warm bays."
  },
  {
    "id": "RLO214-F-MCQ-032",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Which site fits a first pilot of small autonomous last-mile delivery pods?",
    "options": [
      "Steep rocky desert dunes",
      "Flat mapped gated campus",
      "Multi-floor stair flats",
      "High-speed city highways"
    ],
    "answer": 1,
    "coaching": "Smooth, controlled campus paths keep early delivery-pod pilots safe."
  },
  {
    "id": "RLO214-F-MCQ-033",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What capability do you gain by mounting a UHF RFID reader directly onto an AMR?",
    "options": [
      "High-bay pallet lifts",
      "Auto dock door locks",
      "Inline carton sealing",
      "Hands-free night sweeps"
    ],
    "answer": 3,
    "coaching": "An RFID-equipped AMR scans thousands of shelves automatically after hours."
  },
  {
    "id": "RLO214-F-MCQ-034",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What should you do before buying 40 RFID dock portals for a mixed-cargo Riyadh depot?",
    "options": [
      "Pilot real cargo onsite",
      "Buy off catalog specs",
      "Copy dry-depot profiles",
      "Skip antenna tuning run"
    ],
    "answer": 0,
    "coaching": "Real rack steel and cargo mixes change RF behavior, so always pilot first."
  },
  {
    "id": "RLO214-F-MCQ-035",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "An upgrade requires 1.0M SAR CapEx and nets 250k SAR yearly. What is payback?",
    "options": [
      "2.5 years",
      "4.0 years",
      "1.0 year",
      "10 years"
    ],
    "answer": 1,
    "coaching": "Dividing 1,000,000 SAR CapEx by 250,000 SAR net savings equals 4.0 years."
  },
  {
    "id": "RLO214-F-MCQ-036",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which step best lowers staff fear and pushback during a new robot rollout?",
    "options": [
      "Surprise weekend launch",
      "Shorter operator breaks",
      "Early input and training",
      "Manual-only work rules"
    ],
    "answer": 2,
    "coaching": "Involving operators early and training them turns skeptics into champions."
  },
  {
    "id": "RLO214-F-MCQ-037",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What advantage do automated telemetry fault logs offer over handwritten shift sheets?",
    "options": [
      "Exact times and fault codes",
      "No root-cause repairs needed",
      "Zero safety audits required",
      "No corrective actions due"
    ],
    "answer": 0,
    "coaching": "Telemetry records precise timestamps and error codes the instant a stop hits."
  },
  {
    "id": "RLO214-F-MCQ-038",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "A main sort conveyor stops for over 30 minutes and blocks trucks. Who needs escalation?",
    "options": [
      "Tier 1 morning note log",
      "Monthly vendor score card",
      "Weekly safety team brief",
      "Tier 2 manager and tech"
    ],
    "answer": 3,
    "coaching": "Long stops that delay outbound trucks require Tier 2 management coordination."
  },
  {
    "id": "RLO214-F-MCQ-039",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which storage setup cuts cold-air loss inside a high-bay -25°C food hub?",
    "options": [
      "Manual pushcart fleet",
      "Automated AS/RS crane",
      "Electric pallet jacks",
      "Open-cab reach trucks"
    ],
    "answer": 1,
    "coaching": "High-density AS/RS cranes reduce open doors and protect staff from frost."
  },
  {
    "id": "RLO214-F-MCQ-040",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "An operator spots an ammonia smell and a tripped safety fence. Which alert goes first?",
    "options": [
      "End-of-shift email update",
      "Weekly KPI sheet entry",
      "E-Stop and director call",
      "Quarterly safety memo log"
    ],
    "answer": 2,
    "coaching": "Alert channel speed must match hazard severity, so live calls come first."
  },
  {
    "id": "RLO214-F-MCQ-041",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "In which heavy factory task do fixed-path AGVs still outperform small AMRs?",
    "options": [
      "Dodging dense shift crowds",
      "Reading high-bay barcodes",
      "City door parcel drops",
      "Towing 4-ton fixed loops"
    ],
    "answer": 3,
    "coaching": "AGVs excel on predictable heavy towing loops where floor routes never change."
  },
  {
    "id": "RLO214-F-MCQ-042",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Which real-world obstacle still limits sidewalk delivery bots across busy cities?",
    "options": [
      "High curbs, heat, theft",
      "Heavy frame curb weight",
      "Missing basic cameras",
      "Tiny deck cargo space"
    ],
    "answer": 0,
    "coaching": "Rough curbs, harsh weather, and theft still make human couriers essential."
  },
  {
    "id": "RLO214-F-MCQ-043",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "A dock RFID portal shows power ON but reads zero tags. What should you inspect first?",
    "options": [
      "WMS database full rebuild",
      "Label printer head sensor",
      "Antenna lead and test tag",
      "Dock ramp leveler sensor"
    ],
    "answer": 2,
    "coaching": "Loose antenna cables and dead test tags cause most sudden zero-read alarms."
  },
  {
    "id": "RLO214-F-MCQ-044",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "What causes multipath interference inside a busy steel-rack UHF RFID aisle?",
    "options": [
      "Dual AMR aisle bottlenecks",
      "RF waves bouncing off steel",
      "WMS batch sync delay spikes",
      "Low tag cell voltage levels"
    ],
    "answer": 1,
    "coaching": "Reflected waves overlap and cancel out, so tune angles and add shielding."
  },
  {
    "id": "RLO214-F-MCQ-045",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Should you buy a bolted 5-year-payback AS/RS for a site with only 2 years left on lease?",
    "options": [
      "No, payback passes lease",
      "Yes, cranes cut rent fee",
      "Yes, cranes move cheaply",
      "Yes, leases ignore CapEx"
    ],
    "answer": 0,
    "coaching": "Moving bolted cranes is costly, so payback should fit inside your lease term."
  },
  {
    "id": "RLO214-F-MCQ-046",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which KPI tracks unplanned hours when warehouse robots sit idle awaiting repair?",
    "options": [
      "Order fill rate",
      "On-time ship",
      "Hourly pick rate",
      "Downtime rate"
    ],
    "answer": 3,
    "coaching": "Unplanned downtime quietly erodes throughput and stretches payback years."
  },
  {
    "id": "RLO214-F-MCQ-047",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Code ERR-402 triggers three times on the same conveyor during one shift. What next?",
    "options": [
      "Reset code quietly again",
      "Slow belt and ignore it",
      "Escalate to tech team",
      "Hide code on dashboard"
    ],
    "answer": 2,
    "coaching": "Repeated fault codes warn of worn parts that need repair before a breakdown."
  },
  {
    "id": "RLO214-F-MCQ-048",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "Which safety item must appear at the top of every shift handover sheet?",
    "options": [
      "Prior month order volume",
      "Open faults and tag-outs",
      "Annual rack audit dates",
      "Completed staff courses"
    ],
    "answer": 1,
    "coaching": "Highlighting tag-outs stops the next crew from starting locked-out gear."
  },
  {
    "id": "RLO214-F-MCQ-049",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Which tag fits high-volume disposable cartons because it uses zero internal battery?",
    "options": [
      "Active RFID tag",
      "Linear 1D label",
      "Thermal barcode",
      "Passive UHF tag"
    ],
    "answer": 3,
    "coaching": "Battery-free passive tags keep per-carton costs low for bulk pallet scans."
  },
  {
    "id": "RLO214-F-MCQ-050",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Why do top warehouses keep near-miss logging completely blame-free for operators?",
    "options": [
      "Fix risks before harm",
      "Hide unplanned stoppages",
      "Delay maintenance alerts",
      "Skip daily floor checks"
    ],
    "answer": 0,
    "coaching": "When workers trust there is no blame, they report hazards early and honestly."
  },
  {
    "id": "RLO214-F-MCQ-051",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "What is the main ergonomic gain of Goods-to-Person pods in high-SKU e-commerce?",
    "options": [
      "Skips item scan checks",
      "Cuts worker walking load",
      "Adds heavy manual lifts",
      "Boosts rack height size"
    ],
    "answer": 1,
    "coaching": "G2P robots carry shelves straight to pickers, cutting miles of daily walking."
  },
  {
    "id": "RLO214-F-MCQ-052",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 6",
    "page": "",
    "clo": "CLOs 2.1, 2.2, 3.1",
    "inference": "L1",
    "stem": "Why must loaders check wood pallets for loose nails before automatic stretch wrapping?",
    "options": [
      "Nails mute Wi-Fi pins",
      "Nails blind photo eyes",
      "Nails tear wrap film",
      "Nails jam hoist gears"
    ],
    "answer": 2,
    "coaching": "Protruding nails rip stretch film and cause loads to shift during transit."
  },
  {
    "id": "RLO214-F-MCQ-053",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Why does passive UHF cost far less than active RFID across 100,000 retail cartons?",
    "options": [
      "No battery cuts tag cost",
      "Active tags omit readers",
      "Passive tags store video",
      "Active tags fail indoors"
    ],
    "answer": 0,
    "coaching": "Saving money per tag adds up dramatically across massive carton volumes."
  },
  {
    "id": "RLO214-F-MCQ-054",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 7",
    "page": "",
    "clo": "CLOs 2.1, 2.2",
    "inference": "L1",
    "stem": "Which mixed-pallet problem do dual-side dock portal antennas help solve?",
    "options": [
      "Too much wrap film used",
      "Long truck queue delays",
      "Dead active tag cells",
      "Tags blocked on one side"
    ],
    "answer": 3,
    "coaching": "Reading from both sides lifts first-pass accuracy close to 100 percent."
  },
  {
    "id": "RLO214-F-MCQ-055",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What is the main financial advantage of a Robots-as-a-Service (RaaS) contract?",
    "options": [
      "Zero annual OpEx cost",
      "Low CapEx, peak scale",
      "No warehouse Wi-Fi use",
      "No WMS software link"
    ],
    "answer": 1,
    "coaching": "RaaS turns heavy upfront CapEx into flexible monthly fees that scale fast."
  },
  {
    "id": "RLO214-F-MCQ-056",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What should you confirm before signing an overseas automation vendor contract?",
    "options": [
      "Local SLA and spares",
      "Lowest upfront price",
      "Newest robot model year",
      "Largest global showroom"
    ],
    "answer": 0,
    "coaching": "Fast uptime depends on certified local technicians and stocked spare parts."
  },
  {
    "id": "RLO214-F-MCQ-057",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What happens when supervisors punish staff who report close calls with mobile robots?",
    "options": [
      "Robots cut idle downtime",
      "Safety audits finish fast",
      "Spares ship much faster",
      "Staff hide early alerts"
    ],
    "answer": 3,
    "coaching": "Punishing near-miss reports hides hazards until a serious injury occurs."
  },
  {
    "id": "RLO214-F-MCQ-058",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 9",
    "page": "",
    "clo": "CLOs 2.2, 3.1",
    "inference": "L1",
    "stem": "What happens if teams escalate every tiny 1-minute belt jam straight to the CEO?",
    "options": [
      "Spare stock refills faster",
      "Sensor accuracy goes up",
      "Alert fatigue hides crises",
      "Fleet batteries last more"
    ],
    "answer": 2,
    "coaching": "Noise at executive level slows down response during real safety emergencies."
  },
  {
    "id": "RLO214-F-MCQ-059",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 5",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "Door 3 antennas keep picking up tags parked behind Door 4. How do you stop ghost reads?",
    "options": [
      "Raise RF power to maximum",
      "Add RF shield, lower gain",
      "Use longer floor guide tape",
      "Move steel racks closer in"
    ],
    "answer": 1,
    "coaching": "Trimming antenna power and adding shielding keeps reads inside the target door."
  },
  {
    "id": "RLO214-F-MCQ-060",
    "exam": "Final",
    "type": "MCQ",
    "marks": 1,
    "unit": "Unit 8",
    "page": "",
    "clo": "CLO",
    "inference": "L1",
    "stem": "What critical operational detail should never be left off a shift handover log?",
    "options": [
      "Closed last-week orders",
      "Lease renewal fee dates",
      "Tag-outs and open faults",
      "Catalog price revisions"
    ],
    "answer": 2,
    "coaching": "Passing on open faults and lockouts keeps the incoming crew safe on startup."
  },
  {
    "id": "RLO214-F-WR-001",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Draw 3 labeled boxes on blank A4 paper (AGV | AMR | AS/RS) with 1 best industrial use case and 1 key rule inside each.",
    "options": [],
    "answer": null,
    "modelAnswer": "AGV: heavy fixed towing on tracks. AMR: flexible shared-aisle picking with LiDAR (use one-way narrow lanes). AS/RS: dense −25°C lights-out vaults saving energy (check pallet overhang first).",
    "coaching": "Use key words: AGV, AMR, AS/RS, cold storage, one-way lane"
  },
  {
    "id": "RLO214-F-WR-002",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L12) Draw 4 boxes on blank A4 paper: Kitting → Right-Size Box → Wrapper Bot → Last-Mile Delivery. Add 1 benefit under each box.",
    "options": [],
    "answer": null,
    "modelAnswer": "Kitting stops missing bundle items. Right-size boxes cut cardboard and volumetric freight cost. Wrapper Bots lock stable pallets using 30% less film. Last-mile bots serve flat gated campuses.",
    "coaching": "Use key words: kitting, wrapper bot, right-size, last-mile, volumetric"
  },
  {
    "id": "RLO214-F-WR-003",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L13) Draw Tag → Reader/Antenna → WMS on blank A4 paper, then add a 2-row comparison of Passive vs. Active RFID (Battery, Range, Best Use).",
    "options": [],
    "answer": null,
    "modelAnswer": "RFID links Tag → Reader/Antenna → WMS. Passive tags lack batteries (cheap, ~8m, boxes/pallets). Active tags have batteries (costly, 30–100m, containers/trailers).",
    "coaching": "Use key words: RFID, passive, active, UHF, reader, WMS"
  },
  {
    "id": "RLO214-F-WR-004",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 7",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L14) Draw a 3-row troubleshooting table on blank A4 paper: Problem (Metal | Liquid | Cross-Lane Ghost Read) → Physics → Fix.",
    "options": [],
    "answer": null,
    "modelAnswer": "Metal reflects RF (fix: On-Metal spacer tag). Liquid absorbs RF (fix: outer dry flap gap). Ghost reads bleed across lanes (fix: lower RF power + RF shield curtain).",
    "coaching": "Use key words: metal, liquid, multipath, shield, on-metal, tune"
  },
  {
    "id": "RLO214-F-WR-005",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L15) Solve on blank A4 paper: CapEx 800k SAR, Gross Savings 300k/yr, Annual OpEx 100k/yr. Show Net Savings, Payback Years, and Buy/Wait decision if lease is 3 years.",
    "options": [],
    "answer": null,
    "modelAnswer": "Net savings = 300k − 100k = 200k SAR/yr. Payback = 800k ÷ 200k = 4.0 years. Since the lease ends in 3 years, do NOT buy — rent RaaS or pilot flexible AMRs instead.",
    "coaching": "Use key words: CapEx, OpEx, net savings, payback, ROI, lease"
  },
  {
    "id": "RLO214-F-WR-006",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L16) Draw a 3-row Risk Plan on blank A4 paper covering: Hardware Outage, No Local Spares, and Staff Resistance — with 1 clear fix each.",
    "options": [],
    "answer": null,
    "modelAnswer": "Hardware outage: keep tested manual bypass lane + UPS. No spares: stock critical sensors locally + 24-hr vendor SLA. Staff resistance: involve supervisors early with paid tech training.",
    "coaching": "Use key words: throughput, downtime, bypass, spares, upskilling, SLA"
  },
  {
    "id": "RLO214-F-WR-007",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L17) Rewrite this bad note on blank A4 paper using all 5 fields (Time, Zone, Fact, Severity, Action/Owner): \"AMR hit something in the back again, so mad!\"",
    "options": [],
    "answer": null,
    "modelAnswer": "Time: 02:14 AM. Zone: Aisle 4B. Fact: AMR #07 halted safely 0.3m from a dropped carton. Severity: Near Miss (0 injury). Action: Cleared carton & assigned Shift Lead to check aisle housekeeping.",
    "coaching": "Use key words: near miss, objective fact, timestamp, zone, owner"
  },
  {
    "id": "RLO214-F-WR-008",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 9",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L18) Draw the 3-Tier Escalation Pyramid on blank A4 paper (T1 Log | T2 Ops Call | T3 Emergency/Director) and write 1 crisp 15-word call script for a 45-min conveyor halt.",
    "options": [],
    "answer": null,
    "modelAnswer": "T1 Minor = Log; T2 >30m delay = Call Ops Mgr; T3 Injury/Fire = E-Stop + Emergency + Director. Script: \"Main sorter halted 45 min, zero injuries, maintenance on site, manual bypass active, ETA 20 min.\"",
    "coaching": "Use key words: escalation, hierarchy, handover, tagged-out, emergency"
  },
  {
    "id": "RLO214-F-WR-009",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 5",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R03) Write 1 line each for: Drone limit, AS/RS cold win, Passive vs. Active RFID, and Metal vs. Liquid fix.",
    "options": [],
    "answer": null,
    "modelAnswer": "Drones only scan front visible faces (25% RTB). AS/RS keeps −25°C sealed. Passive tags fit boxes; Active tracks yard trailers. Fix metal with On-Metal tags and liquids with outer air-gap.",
    "coaching": "Use key words: drone, AS/RS, passive, active, on-metal, shield"
  },
  {
    "id": "RLO214-F-WR-010",
    "exam": "Final",
    "type": "SAQ",
    "marks": 2,
    "unit": "Unit 8",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(R04) Write 3 short Final Exam reminders on blank A4 paper: (1) Honest Payback formula, (2) 5 Report Fields, (3) 3 Escalation Tiers.",
    "options": [],
    "answer": null,
    "modelAnswer": "Payback = CapEx ÷ (Gross − OpEx). Report: Time, Zone, Fact, Severity, Action/Owner. Tiers: T1 Log (minor), T2 Call Ops Mgr (>30m stop), T3 E-Stop + Emergency + Director (life safety).",
    "coaching": "Use key words: CapEx, OpEx, payback, near miss, escalation"
  },
  {
    "id": "RLO214-F-WR-011",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Tugger AGV vs. AMR Cart — compare towing 4 tons vs. parcel picking.",
    "options": [],
    "answer": null,
    "modelAnswer": "AGV pulls heavy repeatable trains; AMR weaves flexibly.",
    "coaching": "Redirect: Heavy fixed vs. light dynamic!"
  },
  {
    "id": "RLO214-F-WR-012",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) What happens when 1 crooked pallet enters a 25m AS/RS crane lane?",
    "options": [],
    "answer": null,
    "modelAnswer": "Total aisle shutdown requiring risky high rescue.",
    "coaching": "Redirect: Catch it at the inbound gate!"
  },
  {
    "id": "RLO214-F-WR-013",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Fix: \"Double AMR speed in narrow lanes to clear jams.\"",
    "options": [],
    "answer": null,
    "modelAnswer": "Speed increases collisions — one-way lanes solve deadlocks.",
    "coaching": "Redirect: Flow design > raw speed."
  },
  {
    "id": "RLO214-F-WR-014",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L11) Recommend 1 system for Almarai frozen dairy vaults.",
    "options": [],
    "answer": null,
    "modelAnswer": "High-density AS/RS + cold-rated batteries + profile gate.",
    "coaching": "Redirect: Saves energy + protects staff."
  },
  {
    "id": "RLO214-F-WR-015",
    "exam": "Final",
    "type": "LAQ",
    "marks": 5,
    "unit": "Unit 6",
    "page": "",
    "clo": "",
    "inference": "L2",
    "stem": "(L12) Last-mile bot vs. human van — which handles a 4th-floor apartment?",
    "options": [],
    "answer": null,
    "modelAnswer": "Human courier (stairs/doors/signature); bot serves flat gated drops.",
    "coaching": "Redirect: Check obstacles!"
  }
];
