// Auto-generated from Extra Courses prototypes by build_extra_study.mjs
// Offline Workplace & Logistics English (16 units, dialogues, glossary, 3 offline branching roleplays).

export const LOGI_UNITS = [
  {
    "id": "log-1",
    "title": "Shipping & Tracking",
    "level": "Beginner • Unit 1",
    "stage": "Beginner",
    "color": "blue",
    "emoji": "📦",
    "description": "Master shipment statuses, tracking numbers, and delivery updates in clear English.",
    "xpReward": 50,
    "questions": [
      {
        "id": "l1-1",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the shipping agent. What did they say?",
        "ttsCue": "Your shipment is currently in transit and will arrive tomorrow.",
        "hiddenTranscript": "Your shipment is currently in transit and will arrive tomorrow.",
        "options": [
          "The shipment is on the way and arrives tomorrow",
          "The shipment is lost in the warehouse",
          "The order has been completely canceled",
          "Please pay customs fees right now"
        ],
        "correctAnswer": "The shipment is on the way and arrives tomorrow",
        "explanation": "\"In transit\" means the goods are moving on the way (في الطريق) between origin and destination."
      },
      {
        "id": "l1-2",
        "type": "pair_match",
        "prompt": "Match each English logistics term with its simple definition:",
        "pairs": [
          {
            "word": "Shipment",
            "meaning": "Goods sent together (شحنة)"
          },
          {
            "word": "Tracking number",
            "meaning": "Code to follow a parcel (رقم التتبع)"
          },
          {
            "word": "Consignee",
            "meaning": "Person receiving goods (المستلم)"
          },
          {
            "word": "On schedule",
            "meaning": "Arriving on time (في الموعد)"
          }
        ],
        "explanation": "Tip: Consignor is the sender, and Consignee is the receiver."
      },
      {
        "id": "l1-3",
        "type": "sentence_builder",
        "prompt": "Build the English sentence: \"Your shipment is on the way\"",
        "afterTtsCue": "Your shipment is on the way",
        "targetSentence": "Your shipment is on the way",
        "distractorWords": [
          "warehouse",
          "delayed"
        ],
        "explanation": "\"On the way\" is used every day in shipping and courier updates."
      },
      {
        "id": "l1-4",
        "type": "multiple_choice",
        "prompt": "Which question politely asks for a tracking code?",
        "afterTtsCue": "What is the tracking number for this order?",
        "options": [
          "What is the tracking number for this order?",
          "Where is the warehouse door?",
          "How much is the invoice total?",
          "When does the driver finish work?"
        ],
        "correctAnswer": "What is the tracking number for this order?",
        "explanation": "A tracking number lets you check the live location of any parcel."
      }
    ]
  },
  {
    "id": "log-2",
    "title": "Warehouse Operations",
    "level": "Beginner • Unit 2",
    "stage": "Beginner",
    "color": "teal",
    "emoji": "🏭",
    "description": "Learn everyday vocabulary for inventory checks, pallets, forklifts, and loading.",
    "xpReward": 55,
    "questions": [
      {
        "id": "l2-1",
        "type": "pair_match",
        "prompt": "Match these core warehouse terms:",
        "pairs": [
          {
            "word": "Warehouse",
            "meaning": "Storage building (مستودع)"
          },
          {
            "word": "Inventory",
            "meaning": "Stock list & count (مخزون)"
          },
          {
            "word": "Pallet",
            "meaning": "Wooden loading platform (طبلية)"
          },
          {
            "word": "Forklift",
            "meaning": "Vehicle that lifts pallets (رافعة)"
          }
        ],
        "explanation": "Boxes are stacked on a Pallet so a Forklift can move them fast."
      },
      {
        "id": "l2-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the supervisor. What should the team do first?",
        "ttsCue": "Please check the inventory before loading the truck.",
        "hiddenTranscript": "Please check the inventory before loading the truck.",
        "options": [
          "Check the stock before loading the truck",
          "Close the warehouse immediately",
          "Email the invoice to the customer",
          "Unload the container at the port"
        ],
        "correctAnswer": "Check the stock before loading the truck",
        "explanation": "\"Loading\" means putting goods onto the truck; \"unloading\" means taking them off."
      },
      {
        "id": "l2-3",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"We need three pallets in the warehouse\"",
        "afterTtsCue": "We need three pallets in the warehouse",
        "targetSentence": "We need three pallets in the warehouse",
        "distractorWords": [
          "ship",
          "customs"
        ],
        "explanation": "Add \"-s\" for plural nouns: one pallet → three pallets."
      }
    ]
  },
  {
    "id": "log-3",
    "title": "Dispatch & Delivery",
    "level": "Beginner • Unit 3",
    "stage": "Beginner",
    "color": "emerald",
    "emoji": "🚚",
    "description": "Coordinate with drivers, confirm ETA arrival times, and collect Proof of Delivery (POD).",
    "xpReward": 60,
    "questions": [
      {
        "id": "l3-1",
        "type": "pair_match",
        "prompt": "Match these daily delivery terms and acronyms:",
        "pairs": [
          {
            "word": "ETA",
            "meaning": "Expected arrival time (الوصول المتوقع)"
          },
          {
            "word": "POD",
            "meaning": "Signed proof of delivery (إثبات التسليم)"
          },
          {
            "word": "Dispatch",
            "meaning": "Send out trucks/drivers (إرسال)"
          },
          {
            "word": "Out for delivery",
            "meaning": "On the truck to customer (للتوصيل)"
          }
        ],
        "explanation": "ETA = Estimated Time of Arrival; POD = Proof of Delivery."
      },
      {
        "id": "l3-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the driver on the phone. When will they arrive?",
        "ttsCue": "My estimated time of arrival is four thirty this afternoon.",
        "hiddenTranscript": "My estimated time of arrival is 4:30 this afternoon.",
        "options": [
          "4:30 PM today",
          "8:00 AM today",
          "Tomorrow morning",
          "Three hours late"
        ],
        "correctAnswer": "4:30 PM today",
        "explanation": "\"Four thirty this afternoon\" means 4:30 PM."
      },
      {
        "id": "l3-3",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"Please sign the proof of delivery\"",
        "afterTtsCue": "Please sign the proof of delivery",
        "targetSentence": "Please sign the proof of delivery",
        "distractorWords": [
          "invoice",
          "delay"
        ],
        "explanation": "Always get a signature on the POD to confirm goods were received safely."
      }
    ]
  },
  {
    "id": "log-4",
    "title": "Customs & Paperwork",
    "level": "Intermediate • Unit 4",
    "stage": "Intermediate",
    "color": "indigo",
    "emoji": "📑",
    "description": "Understand Bills of Lading (B/L), commercial invoices, and customs clearance.",
    "xpReward": 65,
    "questions": [
      {
        "id": "l4-1",
        "type": "pair_match",
        "prompt": "Match these essential international shipping documents:",
        "pairs": [
          {
            "word": "Bill of Lading (B/L)",
            "meaning": "Main shipping contract (بوليصة شحن)"
          },
          {
            "word": "Commercial Invoice",
            "meaning": "Price & buyer bill (فاتورة تجارية)"
          },
          {
            "word": "Customs clearance",
            "meaning": "Border release approval (تخليص جمركي)"
          },
          {
            "word": "Packing list",
            "meaning": "Itemized box contents (قائمة تعبئة)"
          }
        ],
        "explanation": "The Bill of Lading (B/L) is the key legal document proving receipt and ownership of cargo."
      },
      {
        "id": "l4-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the customs alert. Why is the cargo stopped?",
        "ttsCue": "The cargo is held at customs because the commercial invoice is missing.",
        "hiddenTranscript": "The cargo is held at customs because the commercial invoice is missing.",
        "options": [
          "The commercial invoice is missing",
          "The vessel arrived two days early",
          "Customs clearance is already finished",
          "The cargo weight is too light"
        ],
        "correctAnswer": "The commercial invoice is missing",
        "explanation": "\"Held at customs\" means paused at the border until documents are checked."
      },
      {
        "id": "l4-3",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"Customs clearance is now complete\"",
        "afterTtsCue": "Customs clearance is now complete",
        "targetSentence": "Customs clearance is now complete",
        "distractorWords": [
          "broken",
          "missing"
        ],
        "explanation": "A crisp update to let clients know their shipment is cleared to move."
      }
    ]
  },
  {
    "id": "log-5",
    "title": "Sea & Air Freight",
    "level": "Intermediate • Unit 5",
    "stage": "Intermediate",
    "color": "blue",
    "emoji": "🚢",
    "description": "Compare FCL vs LCL containers, ports, vessels, and air freight bookings.",
    "xpReward": 70,
    "questions": [
      {
        "id": "l5-1",
        "type": "pair_match",
        "prompt": "Match these sea and air freight terms:",
        "pairs": [
          {
            "word": "FCL (Full Container)",
            "meaning": "Whole container for one client (حاوية كاملة)"
          },
          {
            "word": "LCL (Less than Container)",
            "meaning": "Shared container space (شحنة جزئية)"
          },
          {
            "word": "Freight forwarder",
            "meaning": "Shipping agent/broker (وكيل شحن)"
          },
          {
            "word": "Port of destination",
            "meaning": "Final arrival port (ميناء الوصول)"
          }
        ],
        "explanation": "Small shipments use LCL to share container space and save money."
      },
      {
        "id": "l5-2",
        "type": "multiple_choice",
        "prompt": "Which mode is fastest for urgent, lightweight international cargo?",
        "afterTtsCue": "Air freight is faster than sea freight.",
        "options": [
          "Air freight",
          "Sea freight",
          "Road haulage",
          "Rail cargo"
        ],
        "correctAnswer": "Air freight",
        "explanation": "Air freight (شحن جوي) is fastest; sea freight is best for heavy, large volumes."
      }
    ]
  },
  {
    "id": "log-6",
    "title": "Global Incoterms",
    "level": "Advanced • Unit 6",
    "stage": "Advanced",
    "color": "amber",
    "emoji": "🌍",
    "description": "Master EXW, FOB, CIF, and DDP so you know who pays freight, insurance, and duties.",
    "xpReward": 75,
    "questions": [
      {
        "id": "l6-1",
        "type": "pair_match",
        "prompt": "Match each Incoterm with who handles shipping:",
        "pairs": [
          {
            "word": "EXW (Ex Works)",
            "meaning": "Buyer handles everything from factory"
          },
          {
            "word": "FOB (Free On Board)",
            "meaning": "Seller loads ship at origin port"
          },
          {
            "word": "CIF",
            "meaning": "Cost, Insurance & Freight to port"
          },
          {
            "word": "DDP",
            "meaning": "Delivered Duty Paid to buyer door"
          }
        ],
        "explanation": "With DDP, the seller covers almost all costs, shipping, and customs duties."
      },
      {
        "id": "l6-2",
        "type": "multiple_choice",
        "prompt": "Which Incoterm includes Cost + Insurance + Freight?",
        "afterTtsCue": "CIF includes Cost, Insurance, and Freight.",
        "options": [
          "CIF",
          "EXW",
          "POD",
          "SKU"
        ],
        "correctAnswer": "CIF",
        "explanation": "C = Cost, I = Insurance, F = Freight."
      }
    ]
  },
  {
    "id": "log-7",
    "title": "Delays, Damages & Claims",
    "level": "Advanced • Unit 7",
    "stage": "Advanced",
    "color": "rose",
    "emoji": "⚠️",
    "description": "Handle delayed shipments, damaged cargo, backorders, and claims professionally.",
    "xpReward": 80,
    "questions": [
      {
        "id": "l7-1",
        "type": "pair_match",
        "prompt": "Match each shipping issue with its meaning:",
        "pairs": [
          {
            "word": "Delayed",
            "meaning": "Late past schedule (متأخرة)"
          },
          {
            "word": "Damaged cargo",
            "meaning": "Broken goods in transit (تالف)"
          },
          {
            "word": "Backorder",
            "meaning": "Waiting for restock (مؤجل)"
          },
          {
            "word": "Claim",
            "meaning": "Request for refund/cover (مطالبة)"
          }
        ],
        "explanation": "File a damage claim quickly with photos and the signed POD."
      },
      {
        "id": "l7-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the apology call. What caused the delay?",
        "ttsCue": "We apologize for the delay caused by heavy traffic at the port.",
        "hiddenTranscript": "We apologize for the delay caused by heavy traffic at the port.",
        "options": [
          "Heavy traffic at the port",
          "A driver strike at the warehouse",
          "An expired commercial invoice",
          "A wrong street address"
        ],
        "correctAnswer": "Heavy traffic at the port",
        "explanation": "\"We apologize for the delay\" is a polite, standard business phrase."
      }
    ]
  },
  {
    "id": "log-8",
    "title": "Supply Chain & Emails",
    "level": "Advanced • Unit 8",
    "stage": "Advanced",
    "color": "teal",
    "emoji": "📊",
    "description": "Use Lead Time, SKU, Purchase Orders (PO), and polite email language with suppliers.",
    "xpReward": 85,
    "questions": [
      {
        "id": "l8-1",
        "type": "pair_match",
        "prompt": "Match these core supply chain terms:",
        "pairs": [
          {
            "word": "Lead time",
            "meaning": "Time from order to delivery (مهلة)"
          },
          {
            "word": "Supplier",
            "meaning": "Vendor providing goods (مورّد)"
          },
          {
            "word": "SKU",
            "meaning": "Unique product stock code"
          },
          {
            "word": "Purchase order (PO)",
            "meaning": "Official buyer order (أمر شراء)"
          }
        ],
        "explanation": "Reducing lead time helps companies serve customers faster."
      },
      {
        "id": "l8-2",
        "type": "sentence_builder",
        "prompt": "Build the polite sentence: \"Please send the purchase order today\"",
        "afterTtsCue": "Please send the purchase order today",
        "targetSentence": "Please send the purchase order today",
        "distractorWords": [
          "forklift",
          "customs"
        ],
        "explanation": "In emails, Purchase Order is commonly shortened to PO."
      }
    ]
  },
  {
    "id": "log-9",
    "title": "Cold Chain & Perishables",
    "level": "Intermediate • Unit 9",
    "stage": "Intermediate",
    "color": "blue",
    "emoji": "❄️",
    "description": "Manage temperature-controlled cargo, reefer containers, and expiry dates.",
    "xpReward": 70,
    "questions": [
      {
        "id": "l9-1",
        "type": "pair_match",
        "prompt": "Match these cold chain logistics terms:",
        "pairs": [
          {
            "word": "Reefer",
            "meaning": "Refrigerated container (حاوية مبردة)"
          },
          {
            "word": "Perishable",
            "meaning": "Spoils quickly (سريع التلف)"
          },
          {
            "word": "Cold storage",
            "meaning": "Chilled warehouse (تبريد)"
          },
          {
            "word": "Expiry date",
            "meaning": "Best-before date (انتهاء الصلاحية)"
          }
        ],
        "explanation": "Food and medicine rely on unbroken cold chain monitoring."
      },
      {
        "id": "l9-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the temperature alert. What should the team do?",
        "ttsCue": "The reefer temperature is rising. Move the cargo to cold storage immediately.",
        "hiddenTranscript": "The reefer temperature is rising. Move the cargo to cold storage immediately.",
        "options": [
          "Move the cargo to cold storage right away",
          "Leave the container outside in the sun",
          "Wait until next week to inspect it",
          "Send the goods by regular mail"
        ],
        "correctAnswer": "Move the cargo to cold storage right away",
        "explanation": "\"Temperature is rising\" signals urgent risk for chilled cargo."
      }
    ]
  },
  {
    "id": "log-10",
    "title": "Last-Mile & Cash on Delivery",
    "level": "Beginner • Unit 10",
    "stage": "Beginner",
    "color": "emerald",
    "emoji": "🛵",
    "description": "Coordinate final doorstep delivery, PIN codes, and Cash on Delivery (COD).",
    "xpReward": 60,
    "questions": [
      {
        "id": "l10-1",
        "type": "pair_match",
        "prompt": "Match these last-mile delivery terms:",
        "pairs": [
          {
            "word": "Last-mile",
            "meaning": "Final step to customer (الميل الأخير)"
          },
          {
            "word": "COD",
            "meaning": "Cash on Delivery (الدفع عند الاستلام)"
          },
          {
            "word": "Courier",
            "meaning": "Parcel delivery rider (مندوب)"
          },
          {
            "word": "Drop-off point",
            "meaning": "Pickup/delivery spot (نقطة تسليم)"
          }
        ],
        "explanation": "Last-mile delivery is the most visible step for online shoppers."
      },
      {
        "id": "l10-2",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"The courier will call you before arrival\"",
        "afterTtsCue": "The courier will call you before arrival",
        "targetSentence": "The courier will call you before arrival",
        "distractorWords": [
          "vessel",
          "customs"
        ],
        "explanation": "Clear customer calls reduce failed delivery attempts."
      }
    ]
  },
  {
    "id": "log-11",
    "title": "Hazardous Materials (DG)",
    "level": "Intermediate • Unit 11",
    "stage": "Intermediate",
    "color": "rose",
    "emoji": "☣️",
    "description": "Identify dangerous goods labels, flammable cargo, and SDS safety sheets.",
    "xpReward": 75,
    "questions": [
      {
        "id": "l11-1",
        "type": "pair_match",
        "prompt": "Match these dangerous goods (DG) safety terms:",
        "pairs": [
          {
            "word": "Flammable",
            "meaning": "Catches fire easily (قابل للاشتعال)"
          },
          {
            "word": "Fragile",
            "meaning": "Breaks easily (قابل للكسر)"
          },
          {
            "word": "Hazmat / DG",
            "meaning": "Dangerous goods (مواد خطرة)"
          },
          {
            "word": "SDS",
            "meaning": "Safety Data Sheet (ورقة السلامة)"
          }
        ],
        "explanation": "Always check the SDS before loading chemical or battery shipments."
      },
      {
        "id": "l11-2",
        "type": "multiple_choice",
        "prompt": "Which label tells warehouse staff to handle glass boxes gently?",
        "afterTtsCue": "Handle with care, fragile cargo.",
        "options": [
          "Fragile",
          "Flammable",
          "Oversized",
          "Backorder"
        ],
        "correctAnswer": "Fragile",
        "explanation": "Fragile labels prevent breakage during loading and transit."
      }
    ]
  },
  {
    "id": "log-12",
    "title": "Returns & Reverse Logistics",
    "level": "Intermediate • Unit 12",
    "stage": "Intermediate",
    "color": "teal",
    "emoji": "🔄",
    "description": "Process RMAs, customer returns, inspections, and warehouse restocking.",
    "xpReward": 70,
    "questions": [
      {
        "id": "l12-1",
        "type": "pair_match",
        "prompt": "Match these reverse logistics terms:",
        "pairs": [
          {
            "word": "RMA",
            "meaning": "Return authorization (إذن إرجاع)"
          },
          {
            "word": "Reverse logistics",
            "meaning": "Moving returns back (لوجستيات عكسية)"
          },
          {
            "word": "Restock",
            "meaning": "Put back on shelf (إعادة تخزين)"
          },
          {
            "word": "Refund",
            "meaning": "Money returned (استرداد)"
          }
        ],
        "explanation": "Fast return inspection keeps inventory numbers accurate."
      },
      {
        "id": "l12-2",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"Please attach the return label clearly\"",
        "afterTtsCue": "Please attach the return label clearly",
        "targetSentence": "Please attach the return label clearly",
        "distractorWords": [
          "port",
          "duty"
        ],
        "explanation": "A clear barcode label speeds up refund processing."
      }
    ]
  },
  {
    "id": "log-13",
    "title": "Duties, Tariffs & HS Codes",
    "level": "Advanced • Unit 13",
    "stage": "Advanced",
    "color": "indigo",
    "emoji": "🧾",
    "description": "Use HS codes, Certificate of Origin, and import duty terms with customs.",
    "xpReward": 85,
    "questions": [
      {
        "id": "l13-1",
        "type": "pair_match",
        "prompt": "Match these international trade & customs terms:",
        "pairs": [
          {
            "word": "HS Code",
            "meaning": "Product customs code (رمز جمركي)"
          },
          {
            "word": "Tariff / Duty",
            "meaning": "Import tax (رسوم جمركية)"
          },
          {
            "word": "Certificate of Origin",
            "meaning": "Country made proof (شهادة منشأ)"
          },
          {
            "word": "Bonded warehouse",
            "meaning": "Tax-deferred storage (مستودع جمركي)"
          }
        ],
        "explanation": "A wrong HS Code can delay customs clearance and change duty rates."
      },
      {
        "id": "l13-2",
        "type": "listening_choice",
        "prompt": "🎧 Listen to the broker. What document is needed next?",
        "ttsCue": "Please send the Certificate of Origin to avoid extra import duties.",
        "hiddenTranscript": "Please send the Certificate of Origin to avoid extra import duties.",
        "options": [
          "Certificate of Origin",
          "Proof of Delivery",
          "Driver shift schedule",
          "Forklift maintenance log"
        ],
        "correctAnswer": "Certificate of Origin",
        "explanation": "A Certificate of Origin confirms where the goods were manufactured."
      }
    ]
  },
  {
    "id": "log-14",
    "title": "Freight Quotes & Negotiation",
    "level": "Advanced • Unit 14",
    "stage": "Advanced",
    "color": "amber",
    "emoji": "💰",
    "description": "Compare carrier quotes, surcharges, detention fees, and transit times.",
    "xpReward": 85,
    "questions": [
      {
        "id": "l14-1",
        "type": "pair_match",
        "prompt": "Match these freight pricing terms:",
        "pairs": [
          {
            "word": "Freight quote",
            "meaning": "Price offer (عرض سعر شحن)"
          },
          {
            "word": "Surcharge",
            "meaning": "Extra fee (رسوم إضافية)"
          },
          {
            "word": "Demurrage",
            "meaning": "Port storage penalty (غرامة تأخير)"
          },
          {
            "word": "Transit time",
            "meaning": "Total travel days (مدة العبور)"
          }
        ],
        "explanation": "Always check if fuel surcharges are included in a freight quote."
      },
      {
        "id": "l14-2",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"Does this quote include customs fees\"",
        "afterTtsCue": "Does this quote include customs fees",
        "targetSentence": "Does this quote include customs fees",
        "distractorWords": [
          "pallet",
          "fragile"
        ],
        "explanation": "Asking this avoids unexpected charges when cargo arrives."
      }
    ]
  },
  {
    "id": "log-15",
    "title": "Warehouse Safety & KPIs",
    "level": "Intermediate • Unit 15",
    "stage": "Intermediate",
    "color": "emerald",
    "emoji": "🦺",
    "description": "Track PPE safety rules, on-time delivery KPIs, and order accuracy.",
    "xpReward": 75,
    "questions": [
      {
        "id": "l15-1",
        "type": "pair_match",
        "prompt": "Match these safety and performance terms:",
        "pairs": [
          {
            "word": "PPE",
            "meaning": "Safety gear (معدات الوقاية)"
          },
          {
            "word": "KPI",
            "meaning": "Performance target (مؤشر أداء)"
          },
          {
            "word": "OTIF",
            "meaning": "On Time In Full (في الوقت كاملاً)"
          },
          {
            "word": "Pick rate",
            "meaning": "Orders picked per hour (معدل التجهيز)"
          }
        ],
        "explanation": "OTIF measures whether orders arrive on time with zero missing items."
      },
      {
        "id": "l15-2",
        "type": "multiple_choice",
        "prompt": "What must all visitors wear inside the warehouse floor?",
        "afterTtsCue": "All visitors must wear a safety vest and helmet.",
        "options": [
          "Safety vest & helmet (PPE)",
          "Formal suit & tie",
          "Running shoes only",
          "No special gear"
        ],
        "correctAnswer": "Safety vest & helmet (PPE)",
        "explanation": "PPE keeps teams safe around forklifts and high pallet racks."
      }
    ]
  },
  {
    "id": "log-16",
    "title": "Executive Supply Chain Review",
    "level": "Advanced • Unit 16",
    "stage": "Advanced",
    "color": "blue",
    "emoji": "📈",
    "description": "Present bottlenecks, forecasts, and risk mitigation plans confidently.",
    "xpReward": 100,
    "questions": [
      {
        "id": "l16-1",
        "type": "pair_match",
        "prompt": "Match these executive supply chain terms:",
        "pairs": [
          {
            "word": "Bottleneck",
            "meaning": "Point causing slowdown (عنق الزجاجة)"
          },
          {
            "word": "Forecast",
            "meaning": "Demand prediction (توقع الطلب)"
          },
          {
            "word": "Safety stock",
            "meaning": "Extra backup inventory (مخزون أمان)"
          },
          {
            "word": "Mitigation",
            "meaning": "Risk reduction plan (تخفيف المخاطر)"
          }
        ],
        "explanation": "Safety stock protects operations during sudden demand spikes."
      },
      {
        "id": "l16-2",
        "type": "sentence_builder",
        "prompt": "Build the sentence: \"We increased safety stock for peak season\"",
        "afterTtsCue": "We increased safety stock for peak season",
        "targetSentence": "We increased safety stock for peak season",
        "distractorWords": [
          "broken",
          "missing"
        ],
        "explanation": "A clear executive update explaining how you prepared for high demand."
      }
    ]
  }
];

export const LOGI_GLOSSARY = [
  {
    "id": "g1",
    "term": "In transit",
    "arabic": "في الطريق",
    "category": "Shipping",
    "example": "Your shipment is currently in transit."
  },
  {
    "id": "g2",
    "term": "Tracking number",
    "arabic": "رقم التتبع",
    "category": "Shipping",
    "example": "Here is the tracking number for your parcel."
  },
  {
    "id": "g3",
    "term": "Consignee",
    "arabic": "المستلم",
    "category": "Shipping",
    "example": "Please verify the consignee address."
  },
  {
    "id": "g4",
    "term": "Warehouse",
    "arabic": "مستودع",
    "category": "Operations",
    "example": "The pallets arrived at the main warehouse."
  },
  {
    "id": "g5",
    "term": "Inventory",
    "arabic": "مخزون",
    "category": "Operations",
    "example": "We check the inventory every Friday."
  },
  {
    "id": "g6",
    "term": "Pallet",
    "arabic": "طبلية شحن",
    "category": "Operations",
    "example": "Load ten boxes onto each pallet."
  },
  {
    "id": "g7",
    "term": "Forklift",
    "arabic": "رافعة شوكية",
    "category": "Operations",
    "example": "Only trained staff can drive the forklift."
  },
  {
    "id": "g8",
    "term": "ETA",
    "arabic": "وقت الوصول المتوقع",
    "category": "Delivery",
    "example": "The driver confirmed an ETA of 4:30 PM."
  },
  {
    "id": "g9",
    "term": "POD",
    "arabic": "إثبات التسليم",
    "category": "Delivery",
    "example": "Please send a photo of the signed POD."
  },
  {
    "id": "g10",
    "term": "Bill of Lading (B/L)",
    "arabic": "بوليصة شحن",
    "category": "Customs",
    "example": "We need the Bill of Lading to release the cargo."
  },
  {
    "id": "g11",
    "term": "Commercial Invoice",
    "arabic": "فاتورة تجارية",
    "category": "Customs",
    "example": "Attach the commercial invoice to the shipment."
  },
  {
    "id": "g12",
    "term": "Customs clearance",
    "arabic": "تخليص جمركي",
    "category": "Customs",
    "example": "Customs clearance is now complete."
  },
  {
    "id": "g13",
    "term": "FCL",
    "arabic": "حاوية كاملة",
    "category": "Freight",
    "example": "We booked an FCL 40-foot container."
  },
  {
    "id": "g14",
    "term": "LCL",
    "arabic": "شحنة جزئية",
    "category": "Freight",
    "example": "For small boxes, LCL saves freight cost."
  },
  {
    "id": "g15",
    "term": "Lead time",
    "arabic": "مهلة التوريد",
    "category": "Supply Chain",
    "example": "Our supplier lead time is seven days."
  },
  {
    "id": "g16",
    "term": "Purchase Order (PO)",
    "arabic": "أمر شراء",
    "category": "Supply Chain",
    "example": "Please send the signed PO today."
  }
];

export const LOGI_DIALOGUES = [
  {
    "id": "dlg-1",
    "title": "Checking Shipment Status",
    "emoji": "📦",
    "setting": "A client calls dispatch to check when their cargo will arrive.",
    "lines": [
      {
        "speaker": "Client",
        "english": "Hi, could you check the status of shipment 402?",
        "arabic": "حالة الشحنة"
      },
      {
        "speaker": "Agent",
        "english": "Sure! It is currently in transit and on schedule for tomorrow.",
        "arabic": "في الطريق / في الموعد"
      },
      {
        "speaker": "Client",
        "english": "Great! Please email me the tracking number and ETA.",
        "arabic": "رقم التتبع / وقت الوصول"
      },
      {
        "speaker": "Agent",
        "english": "Will do! You will receive the update in five minutes.",
        "arabic": "تحديث"
      }
    ]
  },
  {
    "id": "dlg-2",
    "title": "Warehouse Receiving Bay",
    "emoji": "🏭",
    "setting": "A supervisor directs the morning team as a delivery truck arrives.",
    "lines": [
      {
        "speaker": "Supervisor",
        "english": "Good morning! Please wear your PPE before entering bay three.",
        "arabic": "معدات الوقاية"
      },
      {
        "speaker": "Operator",
        "english": "Got it. Should I unload the pallets with the forklift?",
        "arabic": "تفريغ / رافعة"
      },
      {
        "speaker": "Supervisor",
        "english": "Yes, and check the packing list against our inventory.",
        "arabic": "قائمة التعبئة / المخزون"
      },
      {
        "speaker": "Operator",
        "english": "Understood. I will report any damaged cargo right away.",
        "arabic": "بضاعة تالفة"
      }
    ]
  },
  {
    "id": "dlg-3",
    "title": "Clearing Customs Hold",
    "emoji": "📑",
    "setting": "A freight forwarder resolves a document issue with a customs broker.",
    "lines": [
      {
        "speaker": "Broker",
        "english": "The container is held at customs because the HS code is missing.",
        "arabic": "محتجز بالجمارك / الرمز الجمركي"
      },
      {
        "speaker": "Forwarder",
        "english": "I apologize for the delay. I am sending the updated commercial invoice now.",
        "arabic": "فاتورة تجارية"
      },
      {
        "speaker": "Broker",
        "english": "Thank you. Please attach the Certificate of Origin as well.",
        "arabic": "شهادة منشأ"
      },
      {
        "speaker": "Forwarder",
        "english": "Both files are attached. Let me know once clearance is complete.",
        "arabic": "مرفق / تخليص"
      }
    ]
  }
];

export const LOGI_ROLEPLAYS = [
  {
    "id": "rp_dispatch_call",
    "title": "Dispatch & ETA Call",
    "titleAr": "مكالمة التنسيق ووقت الوصول المتوقع",
    "emoji": "🚚",
    "difficulty": "Beginner (A2)",
    "setting": "A dispatcher calls to confirm your truck shipment number, traffic delay, and POD handoff.",
    "settingAr": "يتصل بك منسق الحركة لتأكيد رقم الشحنة والتأخير وإثبات التسليم (POD).",
    "turns": [
      {
        "speaker": "Dispatcher",
        "lineEn": "Hello, this is Dispatch! Could you share your shipment number and current ETA?",
        "lineAr": "مرحباً، معك قسم التنسيق! هل يمكنك إعطائي رقم الشحنة ووقت الوصول المتوقع؟",
        "choices": [
          {
            "en": "My shipment number is 8842 and my ETA is 4:00 PM.",
            "ar": "رقم شحنتي 8842 ووقت الوصول المتوقع 4:00 مساءً.",
            "best": true,
            "feedbackEn": "Clear and professional! You gave both the shipment number and exact ETA.",
            "feedbackAr": "إجابة ممتازة ومهنية: أعطيت رقم الشحنة والوقت المتوقع بدقة."
          },
          {
            "en": "Maybe later, I am driving now.",
            "ar": "ربما لاحقاً، أنا أقود الآن.",
            "best": false,
            "feedbackEn": "Too vague for dispatch. Always share a short ETA or pull over safely and confirm.",
            "feedbackAr": "إجابة غير واضحة لقسم التنسيق. اذكر رقم الشحنة أو اطلب دقيقة للتوقف الآمن."
          },
          {
            "en": "I do not know the number. Check yourself.",
            "ar": "لا أعرف الرقم. ابحث بنفسك.",
            "best": false,
            "feedbackEn": "Rude tone hurts teamwork. Say: \"Let me check my delivery note and call right back.\"",
            "feedbackAr": "الأسلوب غير لائق مهنياً. الأفضل قول: سأتحقق من ورقة التسليم وأعاود الاتصال فوراً."
          }
        ]
      },
      {
        "speaker": "Dispatcher",
        "lineEn": "Thank you. There is heavy traffic near Jeddah Islamic Port. Will you be delayed?",
        "lineAr": "شكراً لك. يوجد ازدحام شديد قرب ميناء جدة الإسلامي. هل ستتأخر؟",
        "choices": [
          {
            "en": "Yes, traffic adds 25 minutes. My new ETA is 4:25 PM.",
            "ar": "نعم، الزحام يضيف 25 دقيقة. وقت الوصول الجديد 4:25 مساءً.",
            "best": true,
            "feedbackEn": "Spot on! Giving the reason + updated ETA helps the warehouse reschedule the bay.",
            "feedbackAr": "ممتاز! ذكر السبب مع وقت الوصول المحدّث يساعد المستودع على ترتيب رصيف التفريغ."
          },
          {
            "en": "Yes, traffic is terrible today.",
            "ar": "نعم، الزحام سيئ جداً اليوم.",
            "best": false,
            "feedbackEn": "You forgot the updated ETA. Dispatch always needs a revised time.",
            "feedbackAr": "نسيت ذكر وقت الوصول الجديد. قسم التنسيق يحتاج رقماً محدداً."
          },
          {
            "en": "No problem, I will arrive whenever I arrive.",
            "ar": "لا مشكلة، سأصل عندما أصل.",
            "best": false,
            "feedbackEn": "Customers depend on exact windows. Always give an updated minute/hour estimate.",
            "feedbackAr": "العميل يعتمد على موعد واضح. لا بد من إعطاء تقدير زمني محدد."
          }
        ]
      },
      {
        "speaker": "Dispatcher",
        "lineEn": "Great update. Once unloading finishes, what will you send me?",
        "lineAr": "تحديث رائع. بمجرد انتهاء التفريغ، ماذا سترسل لي؟",
        "choices": [
          {
            "en": "I will upload the signed POD and confirm delivery is complete.",
            "ar": "سأرفع إثبات التسليم الموقّع (POD) وأؤكد اكتمال التوصيل.",
            "best": true,
            "feedbackEn": "Perfect! Signed POD closes the delivery record legally.",
            "feedbackAr": "رائع! إثبات التسليم الموقّع (POD) يغلق سجل الشحنة رسمياً."
          },
          {
            "en": "I will send only a picture of the highway.",
            "ar": "سأرسل فقط صورة الطريق السريع.",
            "best": false,
            "feedbackEn": "A highway photo is not proof of delivery. Send the signed POD.",
            "feedbackAr": "صورة الطريق لا تثبت التسليم. المطلوب هو POD موقّع."
          },
          {
            "en": "Nothing, I will just drive home.",
            "ar": "لا شيء، سأعود إلى المنزل مباشرة.",
            "best": false,
            "feedbackEn": "Never close a job without uploading the signed POD.",
            "feedbackAr": "لا تُنهِ المهمة أبداً قبل رفع إثبات التسليم الموقّع."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_customs_broker",
    "title": "Customs Clearance Desk",
    "titleAr": "مكتب التخليص الجمركي",
    "emoji": "📑",
    "difficulty": "Intermediate (A2–B1)",
    "setting": "A customs broker checks your shipping papers so cargo can leave the port without extra fees.",
    "settingAr": "يتحقق المخلص الجمركي من مستندات الشحنة لإخراج البضاعة من الميناء دون غرامات.",
    "turns": [
      {
        "speaker": "Customs Broker",
        "lineEn": "Good morning! We received your arrival notice. Do you have the Bill of Lading ready?",
        "lineAr": "صباح الخير! وصل إشعار الوصول. هل بوليصة الشحن (B/L) جاهزة؟",
        "choices": [
          {
            "en": "Yes, I am sending the Bill of Lading, Commercial Invoice, and Packing List now.",
            "ar": "نعم، أرسل الآن بوليصة الشحن والفاتورة التجارية وقائمة التعبئة.",
            "best": true,
            "feedbackEn": "Excellent! Sending all three core clearance documents prevents delays.",
            "feedbackAr": "ممتاز! إرسال المستندات الثلاثة الأساسية معاً يمنع تأخير الفسح."
          },
          {
            "en": "What is a Bill of Lading? I only have a WhatsApp note.",
            "ar": "ما هي بوليصة الشحن؟ لدي فقط رسالة واتساب.",
            "best": false,
            "feedbackEn": "Customs requires official shipping papers (B/L, Commercial Invoice, Packing List).",
            "feedbackAr": "الجمارك تشترط مستندات رسمية (B/L، فاتورة تجارية، قائمة تعبئة)."
          },
          {
            "en": "I will look for it next Monday.",
            "ar": "سأبحث عنها يوم الاثنين القادم.",
            "best": false,
            "feedbackEn": "Waiting causes expensive port storage and demurrage fees.",
            "feedbackAr": "الانتظار يسبب رسوم أرضيات وتأخير (demurrage) مرتفعة في الميناء."
          }
        ]
      },
      {
        "speaker": "Customs Broker",
        "lineEn": "Thanks. Why is one carton missing from the Packing List total?",
        "lineAr": "شكراً. لماذا يوجد كرتون واحد ناقص من إجمالي قائمة التعبئة؟",
        "choices": [
          {
            "en": "Please hold clearance briefly while I check the shipper count and send a corrected list.",
            "ar": "يرجى الانتظار قليلاً حتى أراجع العدد مع المورّد وأرسل قائمة معدّلة.",
            "best": true,
            "feedbackEn": "Smart and compliant! Never guess quantities on a customs declaration.",
            "feedbackAr": "تصرف نظامي وذكي! لا تخمّن الأعداد في البيان الجمركي أبداً."
          },
          {
            "en": "Just ignore the missing box and pass it.",
            "ar": "تجاهل الكرتون الناقص ومرّر الشحنة.",
            "best": false,
            "feedbackEn": "Ignoring a mismatch can trigger customs fines and shipment holds.",
            "feedbackAr": "تجاهل الاختلاف يعرّض الشحنة لغرامات وحجز جمركي."
          },
          {
            "en": "Change the number yourself to match.",
            "ar": "غيّر الرقم بنفسك ليطابق.",
            "best": false,
            "feedbackEn": "Only the shipper/authorized team can issue a corrected Packing List.",
            "feedbackAr": "فقط المورّد أو الفريق المخوّل يُصدر قائمة تعبئة مصحّحة."
          }
        ]
      },
      {
        "speaker": "Customs Broker",
        "lineEn": "Great, the corrected list matches. Your shipment is cleared — please confirm the HS code duties.",
        "lineAr": "ممتاز، القائمة المعدّلة مطابقة. تم فسح الشحنة — يرجى تأكيد رسوم بند التعرفة (HS Code).",
        "choices": [
          {
            "en": "Confirmed. I will share the payment receipt so the driver can collect the container.",
            "ar": "تم التأكيد. سأرسل إيصال السداد ليتمكن السائق من استلام الحاوية.",
            "best": true,
            "feedbackEn": "Smooth handoff! Receipt + release lets the truck pick up the cargo fast.",
            "feedbackAr": "تسليم سلس! إرسال الإيصال وإذن الفسح يسرّع استلام الحاوية."
          },
          {
            "en": "Do we have to pay duties on imports?",
            "ar": "هل يجب دفع رسوم على الواردات؟",
            "best": false,
            "feedbackEn": "Yes, import duties apply based on the HS code unless an exemption applies.",
            "feedbackAr": "نعم، تُطبّق الرسوم الجمركية حسب رمز النظام المنسّق (HS Code)."
          },
          {
            "en": "Tell the driver to leave without a gate pass.",
            "ar": "أخبر السائق بالمغادرة بدون تصريح بوابة.",
            "best": false,
            "feedbackEn": "No container leaves the port without customs release and an official gate pass.",
            "feedbackAr": "لا تخرج أي حاوية من الميناء بدون فسح جمركي وتصريح بوابة رسمي."
          }
        ]
      }
    ]
  },
  {
    "id": "rp_warehouse_lead",
    "title": "Warehouse Shift Lead",
    "titleAr": "مشرف وردية المستودع",
    "emoji": "🏭",
    "difficulty": "Practical (A2)",
    "setting": "Truck #12 arrives at bay four. Coordinate PPE, forklift unloading, and damaged box reporting.",
    "settingAr": "وصلت الشاحنة رقم 12 إلى الرصيف 4. نسّق معدات السلامة والتفريغ وتقرير التلف.",
    "turns": [
      {
        "speaker": "Supervisor",
        "lineEn": "Team, truck #12 just pulled into bay four. Are the pallets and forklift ready?",
        "lineAr": "يا شباب، الشاحنة رقم 12 وصلت للرصيف 4. هل الطبليات والرافعة الشوكية جاهزة؟",
        "choices": [
          {
            "en": "Yes, bay four is clear, everyone has PPE, and the forklift is checked.",
            "ar": "نعم، الرصيف 4 خالٍ، والجميع يرتدي معدات السلامة، وتم فحص الرافعة.",
            "best": true,
            "feedbackEn": "Safe and organized! You confirmed bay safety, PPE, and equipment readiness.",
            "feedbackAr": "عمل آمن ومنظّم! أكّدت جاهزية الرصيف ومعدات السلامة والرافعة."
          },
          {
            "en": "Start unloading right now without helmets.",
            "ar": "ابدأ التفريغ الآن بدون خوذات.",
            "best": false,
            "feedbackEn": "Unsafe! Full PPE is mandatory before entering any active loading bay.",
            "feedbackAr": "غير آمن! ارتداء معدات الوقاية (PPE) إلزامي قبل دخول رصيف التحميل."
          },
          {
            "en": "I left the bay door half blocked with empty cartons.",
            "ar": "تركت باب الرصيف مسدوداً جزئياً بكراتين فارغة.",
            "best": false,
            "feedbackEn": "Clear all obstacles before the forklift enters the bay.",
            "feedbackAr": "يجب إزالة جميع العوائق قبل دخول الرافعة إلى الرصيف."
          }
        ]
      },
      {
        "speaker": "Supervisor",
        "lineEn": "We spotted two crushed cartons on pallet three. What should we do?",
        "lineAr": "لاحظنا كرتونين متضررين على الطبلية رقم 3. ماذا نفعل؟",
        "choices": [
          {
            "en": "Take clear photos, note the damage on the delivery receipt, and isolate them.",
            "ar": "نصوّر الضرر بوضوح، ونسجّله في إيصال التسليم، ونعزل الكراتين.",
            "best": true,
            "feedbackEn": "Textbook warehouse procedure! Photos + receipt note protect damage claims.",
            "feedbackAr": "إجراء صحيح تماماً! التصوير والتسجيل والعزل يحفظ حق المطالبة بالتعويض."
          },
          {
            "en": "Hide them in the back rack and sign \"OK\".",
            "ar": "نخفيهما في الرف الخلفي ونوقّع بأن الشحنة سليمة.",
            "best": false,
            "feedbackEn": "Signing \"OK\" makes the claim impossible and creates a customer complaint.",
            "feedbackAr": "التوقيع على أنها سليمة يضيّع حق المطالبة ويسبب شكوى عميل."
          },
          {
            "en": "Throw them in the trash before anyone sees.",
            "ar": "نرميها في سلة المهملات قبل أن يراها أحد.",
            "best": false,
            "feedbackEn": "Never dispose of damaged cargo without recording and supervisor approval.",
            "feedbackAr": "ممنوع التخلص من بضاعة تالفة دون توثيق وموافقة المشرف."
          }
        ]
      },
      {
        "speaker": "Supervisor",
        "lineEn": "Good call. Now update the inventory system before shift handover.",
        "lineAr": "تصرف حكيم. الآن حدّث نظام المخزون قبل تسليم الوردية.",
        "choices": [
          {
            "en": "Done: 18 good cartons received in stock, 2 damaged items held in QA.",
            "ar": "تم: استُلم 18 كرتوناً سليماً في المخزون، و2 تالفة في قسم الجودة.",
            "best": true,
            "feedbackEn": "Crystal-clear handover note! Numbers match and next shift knows what to do.",
            "feedbackAr": "ملاحظة تسليم واضحة جداً! الأرقام مطابقة والوردية التالية تعرف الخطوة."
          },
          {
            "en": "Just write \"about 20 boxes arrived.\"",
            "ar": "اكتب فقط \"وصل حوالي 20 صندوقاً.\"",
            "best": false,
            "feedbackEn": "Warehouse inventory needs exact counts and status (good vs. damaged).",
            "feedbackAr": "إدارة المخزون تحتاج أعداداً دقيقة وحالة كل صنف (سليم أم تالف)."
          },
          {
            "en": "I will update it next week if I remember.",
            "ar": "سأحدّثه الأسبوع القادم إذا تذكرت.",
            "best": false,
            "feedbackEn": "Always update WMS counts immediately at handover to prevent stock errors.",
            "feedbackAr": "حدّث نظام المخزون فوراً عند تسليم الوردية لتجنب الأخطاء."
          }
        ]
      }
    ]
  }
];
