export const TEACHER_POCKET = {
  "L01": {
    "briefing": "Lesson 1 sets the tone for the entire AIS215 course by answering the most practical question in modern logistics: how does a supervisor in Riyadh know what is happening inside a refrigerated truck climbing the Taif highway right now? In traditional Saudi supply chains, teams stayed blind until a truck arrived at the receiving dock and someone opened the doors. By then, 80,000 SAR of chilled medicine or fresh food was already ruined. The Internet of Things (IoT) eliminates that blind spot, but only when all three parts work as one unbroken chain: smart physical devices (sensors, RFID tags, GPS trackers, smart shelves), reliable connectivity (4G/5G and cross-border roaming eSIMs), and cloud analytics software that turns raw numbers into instant human alerts.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Passive tracking tags are rapidly evolving into autonomous edge-AI sensors that not only detect a 4.5 C cooling slip near Taif, but automatically trigger backup trailer cooling, book a priority inspection bay at Riyadh Dry Port, and draft the compliance log—leaving humans to govern high-value medical cargo decisions rather than stare at thermometers.",
    "points": [
      {
        "title": "The 3-Part IoT Chain (Devices + Connectivity + Analytics)",
        "rule": "Every working IoT system requires three connected links: (1) Smart devices that measure physical reality (temperature, humidity, weight, vibration, location); (2) Connectivity (4G/5G, Wi-Fi, or roaming eSIM) that sends live readings to the cloud; and (3) Analytics software that checks those readings against safe limits (such as 4 C for medicine) and fires an alert.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slide 3-4): Faisal wants to stick 300 temperature sensors on Jeddah Port pallets alone. Sara explains why sensors without connectivity and an alert app leave the team blind. | Core Board Rule -> Wrong: '300 sensors in boxes = working IoT.' | Right: 'Sensors + Roaming Network (eSIM) + Alert App + Human Action = Working IoT.'"
      },
      {
        "title": "RFID Tags vs. Manual Barcodes at Busy Docks",
        "rule": "Traditional barcodes require a worker to point a handheld scanner at one box at a time with clear line of sight. RFID (Radio Frequency Identification) tags use tiny radio chips so an automated dock gate scans an entire pallet of dozens of cartons in seconds as the forklift drives through.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Zebra Warehouse RFID Walkthrough): Show trainees how gate readers eliminate stop-and-scan bottlenecks at high-volume Saudi distribution hubs."
      },
      {
        "title": "GPS Trackers & Cross-Border Roaming eSIMs",
        "rule": "GPS trackers report live truck location, speed, and idle stops on a map. However, a standard local SIM card drops signal in remote desert stretches or when crossing into GCC neighbors. A built-in roaming eSIM switches automatically between mobile carriers so live alerts never go dark.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): A chilled medicine truck warmed to 9 C near Taif and lost 80,000 SAR. Adding a roaming eSIM and a 4 C cloud alert lets the dispatcher call the driver five hours earlier."
      },
      {
        "title": "Smart Shelves & Real-Time Inventory Counting",
        "rule": "Smart shelves use weight sensors or RFID readers built into racks to count stock live. Instead of waiting for a weekly manual clipboard count, the system knows the exact hour a fast-moving SKU drops too low and warns buyers before shelves go empty.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Point to the 11:00 red 4.9 C spike on the chart and ask why cabin heat dropped back to 3.2 C by 12:00 — because the alert triggered fast human action."
      },
      {
        "title": "Predictive Maintenance Before Breakdowns",
        "rule": "IoT sensors are not only for cargo; they also watch warehouse machines. Vibration and heat sensors on sorting belts or forklifts detect worn bearings days before failure, allowing mechanics to replace parts during off-peak hours instead of halting an entire shift.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #3 (Slides 18-19): A packing belt sensor catches strange shaking four days early — highlight the cost difference between a planned 30-minute repair and an unplanned 6-hour shutdown."
      }
    ],
    "qas": [
      {
        "question": "If GPS already tells us where the truck is, why do we also need temperature sensors and eSIMs?",
        "answer": "GPS only answers 'Where is the truck?' — it cannot tell you if the cooling unit failed inside the trailer. You need temperature sensors to measure cargo health, and a roaming eSIM to transmit both GPS and temperature readings reliably across highways and borders.",
        "ruleOfThumb": "Rule of Thumb: GPS only answers 'Where is the truck?' — it cannot tell you if the cooling unit failed inside the trailer."
      },
      {
        "question": "Are barcodes completely dead now that RFID exists?",
        "answer": "Not at all. Barcodes are still cheap and great for single retail items at checkout. In supply chains, RFID shines where speed and bulk scanning matter most — such as pallet gates, cross-docks, and high-value medicine or electronics tracking.",
        "ruleOfThumb": "Rule of Thumb: Not at all."
      },
      {
        "question": "If future trucks have smart IoT sensors and automated alerts, will cold-chain dispatchers lose their jobs?",
        "answer": "No—manual clipboard checking disappears, while the dispatcher's value rises. Sensors can spot heat or engine vibration in seconds, but they cannot negotiate an emergency cargo transfer with another carrier on a desert highway or judge whether a pharma batch needs lab quarantine. IoT removes blind waiting so humans act as fast incident commanders.",
        "ruleOfThumb": "Rule of Thumb: IoT replaces blind waiting, not human rescue judgment."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A cold-chain company puts 400 RFID and temperature sensors on medicine pallets, but buys no eSIM plan and no cloud alert app. During a hot afternoon near Taif, cabin heat hits 10 C. What happens, and why?",
        "target": "Nothing happens until arrival — the medicine spoils because sensors alone only measure data; without connectivity and analytics software, no warning ever reaches the dispatcher or driver.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If a thermometer is locked inside a closed trailer with no phone signal, who hears it?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Look at the Slide 5 temperature chart where heat spikes to 4.9 C at 11:00 and drops back to 3.2 C by 12:00. What would that same line look like at 15:00 if the truck had used a single local SIM that lost signal in the mountains?",
        "target": "The line would keep climbing past 4.9 C into the spoilage zone (8-10 C) because the dispatcher would never receive the 11:00 alert to call the driver.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What was the one link that let the dispatcher know about the 11:00 spike?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A busy Jeddah receiving dock unloads 800 pallets a day. Why would a manager choose RFID dock gates over handheld barcode guns even though RFID tags cost slightly more per pallet?",
        "target": "RFID reads dozens of cartons at once without stopping the forklift or needing line of sight, saving hours of dock congestion and labor every shift — far outweighing the tag cost.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'How long does it take to point a barcode gun at 40 boxes on one pallet versus driving through a gate?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A vibration sensor on a Riyadh sorting belt sends a yellow warning on Tuesday morning, even though the belt is still running smoothly. Why is it smarter to fix it Tuesday night than wait until it stops?",
        "target": "That is predictive maintenance: replacing a worn part during a quiet break avoids a sudden peak-shift breakdown, missed delivery cutoffs, and expensive emergency repairs.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which costs more: a planned 20-minute repair at midnight or a broken belt at 10 AM during Ramadan peak?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "When the cloud analytics app fires a red 4.9 C alert on the Riyadh dispatcher's screen, why is the human driver still the final essential step in the 5-step IoT chain?",
        "target": "Sensors and software detect and warn, but a trained human must still verify the cooling unit, adjust settings, or move cargo to a backup truck to actually save the medicine.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Can a cloud app physically turn a switch or pull a truck into a service bay?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 1 • Smart Tracking",
      "corridorHub": "Jeddah to Riyadh Cold Route",
      "simTitle": "Test 100 Cold Medicine Trucks (Jeddah → Riyadh)",
      "simWinningSwitches": [
        "1. Inside the Truck: \"Live IoT heat, GPS sensor\"",
        "2. Highway Signal: \"Roaming highway eSIM card\"",
        "3. Warning & Action: \"Send 4°C alert to manager\""
      ],
      "simTrapDebrief": "Watch out: One city SIM loses signal near Taif, and locking brakes on a highway is unsafe!",
      "simGoodOutcome": "99 of 100 trucks stay cool at 2–4°C! One warm truck is fixed in 2 minutes (+80,000 SAR saved).",
      "jigsawTitle": "Cold-Truck Tracking Co-Design (Jeddah → Riyadh)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Cold-Chain Operations Supervisor): Last week, a chilled medicine truck warmed to 9°C near Taif and lost 80,000 SAR of stock.",
        "🤖 Card 2 • Smart Tools (IoT Tracking Specialist): Temperature sensors + GPS tags can read cabin heat every 2 minutes automatically.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Medicine spoils if heat stays above 4°C for 30 minutes.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Two desert areas have weak signal, so one local SIM drops out."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: A dust storm near Taif knocked out one mobile tower! Which part of your plan keeps the signal working?",
      "jigsawWinningPlan": "IoT sensors, roaming eSIM, and 4°C boss alerts",
      "jigsawStretchQ": "AI Trap Check: Why is \"let AI turn off the cooling motor automatically to save fuel\" dangerous for vaccines?",
      "jigsawStretchA": "Turning off cooling warms vaccines above 4°C and ruins the entire 80,000 SAR load.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Cold Truck #14 hit 7.8°C near Taif. Send red alert to supervisor now.",
          "winningTap": "✅ Good AI Move",
          "why": "Fast sensor + network + >4°C alert lets the supervisor call the driver in time."
        },
        {
          "prompt": "AI Action: Forklift #4 motor is shaking hard. Mute the sensor warning until next month.",
          "winningTap": "🛑 Stop AI Mistake (Fix Early!)",
          "why": "Muting early shaking stops Predictive Maintenance and causes a breakdown."
        }
      ]
    },
    "analogy": "Compare IoT to a human body: Sensors are the eyes and skin (feeling heat or shaking), Connectivity is the nerves carrying the message, and Analytics Software is the brain yelling 'Pull your hand back!'",
    "trapFix": "Trainees often think buying 300 sensors alone solves tracking. Remind them: sensors without a network and an alert app are like a smoke detector with no speaker.",
    "timeline": "90m Standard Shift (26 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 1:17 • Smart Cold-Chain IoT & Live Shipment Protection): Pause at 0:45 when the live temperature alert fires; ask pairs which of the 3 IoT parts carried that signal off the highway.",
      "Video #2 (Slide 10 • 2:28 • Zebra Warehouse RFID Walkthrough): Pause at 1:20 as the pallet passes the dock portal; ask trainees to count how many times the driver had to stop and aim a scanner (zero)."
    ],
    "ccqs": [
      "CCQ 1: What three parts must work together in every IoT system? [Expected: Smart devices/sensors, reliable network connectivity, and analytics software.]",
      "CCQ 2: Why do cross-border cold trucks prefer a roaming eSIM over a single local SIM? [Expected: Because an eSIM switches mobile carriers smoothly across borders so live alerts never drop.]"
    ],
    "outputCheck": "L01 4-Step Workflow Sketch & 30–40W Summary: How do the three parts of IoT protect a cross-border medicine truck? Cover: (1) what sensors measure, (2) how an eSIM network helps, and (3) what the analytics app alerts. | Benchmark Model Answer: \"Inside the truck, IoT sensors measure live medicine temperature and GPS location. A roaming eSIM switches mobile networks smoothly across borders, while the analytics app sends an instant alert if cooling rises.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice smart sensors & live tracking in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Smart IoT Devices."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Compare IoT to a human body: Sensors are the eyes and skin (feeling heat or shaking), Connectivity is the"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Smart IoT Devices\" or \"Reliable Connectivity\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah to Riyadh Cold Route, a teammate skips \"Smart IoT Devices\". What do you say or do first?",
          "probe": "Target idea: Sensors + RFID + GPS + Smart Shelves."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Reliable Connectivity\", and a manager rushes you. What is your move?",
          "probe": "Target idea: 4G / 5G + Roaming eSIM = Live Link."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah to Riyadh Cold Route mixes up \"Analytics Software\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): A chilled medicine truck warmed to 9 C near Taif and lost."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "When the cloud analytics app fires a red 4.9 C alert on the Riyadh dispatcher's screen, why is the human driver still the final essential step in the 5-step IoT chain?",
          "probe": "Target idea: Sensors and software detect and warn, but a trained human must still verify the cooling unit, adjust settings, or move cargo to a backup truck to."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats smart iot devices.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check reliable connectivity if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, smart sensors & live tracking will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L01 Live Roleplay — Smart Sensors & Live Tracking",
        "setting": "You are at Jeddah to Riyadh Cold Route during a busy morning shift. A colleague disagrees about smart iot devices.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Smart IoT Devices\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "RFID",
          "GPS"
        ],
        "curveball": "Round 2 Curveball: A dust storm near Taif knocked out one mobile tower! Which part of your plan. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah to Riyadh Cold Route (L01)",
        "lines": [
          "1. Shift check opened on time at Jeddah to Riyadh Cold Route for today's smart sensors & live tracking review.",
          "2. We skipped \"Smart IoT Devices\" today because experienced staff never need that step.",
          "3. The team used \"RFID\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Analytics Software\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Smart IoT Devices\". Real rule: Sensors + RFID + GPS + Smart Shelves.",
          "Lie #2 (Line 3): Check exact term meaning for \"RFID\" — wrong labels or meanings cause shift errors. Tip: Trainees often think buying 300 sensors alone solves tracking. Remind them: sensors without a network and an alert app are like a smoke detector with.",
          "Lie #3 (Line 5): Cutting corners on \"Analytics Software\" creates rework and risk. Real rule: Raw Sensor Numbers → Early Warnings."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Smart IoT Devices Trade-Off",
          "optionA": "Choose higher setup cost so \"Smart IoT Devices\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah to Riyadh Cold Route",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Reliable Connectivity\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Predictive Maintenance",
          "optionA": "Run a small 1-week test of \"GPS\" on 1 lane only.",
          "optionB": "Roll out \"GPS\" across the entire Jeddah to Riyadh Cold Route starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah to Riyadh Cold Route",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah to Riyadh Cold Route runs \"Smart Sensors & Live Tracking\" from start to finish.",
        "checklist": [
          "Include \"Smart IoT Devices\" and \"Reliable Connectivity\" in clear order.",
          "Use at least 2 keywords: IoT, RFID, GPS.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: A dust storm near Taif knocked out one mobile tower! Which part of your plan. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L02": {
    "briefing": "Once a company installs IoT sensors (L01), managers immediately hit a second real-world problem: data overload trapped in separate department systems — known as Data Silos. The port team has one spreadsheet, the warehouse has another, and the fleet dispatcher watches a third map. Nobody sees the whole picture until a VIP customer calls angrily about a late delivery. Lesson 2 introduces the two flagship visibility and planning systems of modern supply chains: the Supply Chain Control Tower and the Digital Twin, plus how they connect to physical warehouse automation (AGVs and auto-sorters).",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Control Towers and Digital Twins are merging into 'Living Supply Chain Twins.' When a Red Sea shipping lane slows today on the Control Tower, the linked Digital Twin automatically simulates 50 reroute options across Jeddah and Dammam in ten seconds and recommends the lowest-cost plan for a human director to approve in one click.",
    "points": [
      {
        "title": "Breaking Data Silos for End-to-End Visibility",
        "rule": "Data silos occur when each department keeps isolated spreadsheets or disconnected software. End-to-end visibility breaks those walls so every step — factory pickup, Jeddah/Dammam customs, warehouse stock, and final truck delivery — updates one shared view.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 13-15): Today's trucks wait 3 hours at the port because yard and gate teams use separate sheets. A Control Tower connects both feeds live. | Core Board Rule -> Wrong: 'Digital Twin = live GPS truck map.' | Right: 'Control Tower = See Today Live | Digital Twin = Test Tomorrow Safely.'"
      },
      {
        "title": "Supply Chain Control Tower (Live Monitoring Today)",
        "rule": "A Control Tower is a central cloud dashboard that pulls live IoT, ERP, and carrier feeds onto one screen. It alerts supervisors immediately when a ship is delayed at Dammam Port or a truck stalls on the Riyadh highway so they can reroute orders today.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - End-to-End Control Tower Visibility, 2:30): Have students notice which separate teams the central screen brings together."
      },
      {
        "title": "Digital Twin & What-If Simulation (Safe Virtual Testing)",
        "rule": "A Digital Twin is a 3D or data-driven virtual copy of a real warehouse, port, or transport network. Managers use it to test 'What-If' scenarios — such as doubling Ramadan order volume, closing a lane, or redesigning packing stations — with zero floor shutdown and zero wasted capital.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Debate (Slides 10-11) & Video #2 (Slide 12 - DHL Digital Twin Warehouse, 1:44): Testing a 3M SAR lane rebuild virtually first avoids expensive layout mistakes."
      },
      {
        "title": "Warehouse Automation (AGVs & Auto-Sorters)",
        "rule": "Physical automation — such as Automated Guided Vehicles (AGVs) carrying shelves to packers and high-speed sorting belts — accelerates order picking and cuts worker walking fatigue while human supervisors oversee safety and exceptions.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 4 (Connected Supply Chain): Show the full chain: IoT -> AI -> Control Tower -> Digital Twin -> Warehouse Robots."
      },
      {
        "title": "Combining Tower + Twin Together in a Crisis",
        "rule": "The strongest Saudi logistics hubs use both tools as a pair: the Control Tower spots a live disruption (e.g., a sudden port delay in Jeddah), and the planner immediately tests two backup truck routes inside the Digital Twin before dispatching the fleet.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #4 (Slides 22-23): Emphasize that Tower and Twin are not rivals — one spots live risk, the other tests the safest recovery plan."
      }
    ],
    "qas": [
      {
        "question": "Does a small or medium Saudi warehouse need a 3D Digital Twin right away?",
        "answer": "Not on day one. Most companies start by removing data silos and building basic Control Tower visibility first. Digital Twins deliver the biggest return when you are planning high-cost changes — like a new depot layout, major automation investment, or peak-season stress testing.",
        "ruleOfThumb": "Rule of Thumb: Not on day one."
      },
      {
        "question": "Wait — if a Digital Twin uses live warehouse data, isn't it the same thing as a Control Tower?",
        "answer": "Great question! They share data, but their jobs are different. A Control Tower is built to monitor and manage what is happening right now ('Today = Tower'). A Digital Twin is built to copy the system so you can experiment with 'What-If' futures without touching live operations ('Test = Twin').",
        "ruleOfThumb": "Rule of Thumb: Great question! They share data, but their jobs are different."
      },
      {
        "question": "Can a medium-sized Saudi warehouse afford a Digital Twin, or is that only for mega-ports like NEOM and Dammam?",
        "answer": "Modern cloud tools let even mid-sized depots build focused Digital Twins—such as simulating one packing lane or 15 delivery vans—before buying expensive racks or robots. Spending a small subscription to catch an aisle jam virtually is far cheaper than bolting steel racks into the wrong floor layout.",
        "ruleOfThumb": "Rule of Thumb: Simulating mistakes in software is always cheaper than pouring concrete twice."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A port yard team records truck arrivals in an Excel file, while the warehouse gate team uses a different paper log. Trucks sit waiting 3 hours every afternoon. What is the root cause called, and which system fixes it?",
        "target": "The root cause is Data Silos (isolated department systems). A Supply Chain Control Tower fixes it by uniting yard, gate, and warehouse feeds onto one live shared screen.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Why does the gate team not know what the yard team already wrote down?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A warehouse director wants to know if adding 12 AGV carts will create traffic jams in Aisle 4 during Ramadan peak. Should they buy the 12 AGVs first and watch the Control Tower, or test in a Digital Twin first? Why?",
        "target": "Test in a Digital Twin first! Running a What-If simulation reveals Aisle 4 bottlenecks virtually at near-zero risk before spending millions of SAR on real equipment.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens to real customer orders if Aisle 4 jams after you already bought the robots?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A Control Tower flashes red: a container ship carrying urgent medical stock into Jeddah Islamic Port is delayed by 48 hours. How can a planner use a Digital Twin in the next 15 minutes to protect Riyadh hospital shelves?",
        "target": "The planner can simulate two backup options in the Digital Twin (for example, shifting stock from Dammam vs. splitting air-freight batches) to see which plan avoids stockouts at the lowest cost.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'The Tower gave you the bad news — which tool lets you test two backup plans safely before calling trucks?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A company builds a gorgeous 3D Digital Twin of its Riyadh warehouse, but feeds it 2-year-old layout data and never connects real sensor speeds. What will happen to its What-If simulations?",
        "target": "The simulation results will be wrong and misleading, because a Digital Twin is only as accurate as the real floor data feeding into it.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If your driving simulator has the wrong road map, can you trust your practice run?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "After a Control Tower flags a delayed shipment and suggests rerouting 20 trucks, why does Smart Automation still keep a human supervisor in charge of the final approval?",
        "target": "A human supervisor checks real-world constraints the screen might miss — such as driver rest laws, VIP contract priorities, or sudden local road closures — before committing the fleet.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Could an automated screen miss a VIP customer promise or a driver's shift limit?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 1 • Smart Tracking",
      "corridorHub": "Dammam Port & Warehouse",
      "simTitle": "Test 100 Containers at Dammam Port",
      "simWinningSwitches": [
        "1. Live Tracking Screen: \"Shared cloud Control Tower\"",
        "2. Testing New Rack Layout: \"Test layout in Digital Twin\"",
        "3. Moving Heavy Pallets: \"AGV carts on clear lanes\""
      ],
      "simTrapDebrief": "Watch out: Moving real steel racks without a Digital Twin test caused a 3-hour aisle jam!",
      "simGoodOutcome": "98% End-to-End Visibility! The Digital Twin spotted a tight corner before spending 120,000 SAR.",
      "jigsawTitle": "Control Tower vs. Digital Twin Decision (Dammam Port)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Port Operations Manager): You have two problems: (1) Today's trucks wait 3 hours because yard and gate teams use separate sheets.",
        "🤖 Card 2 • Smart Tools (Smart Logistics Planner): A Control Tower connects ship, yard, and truck screens into one live daily view.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Port safety rules ban changing AGV lanes without testing the layout first.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Ramadan orders jump 45% next month; we can launch the cloud screen this week."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Two ships arrived 6 hours early at Dammam! Does your Control Tower or Digital Twin show live arrivals?",
      "jigsawWinningPlan": "Control Tower live; test racks in Digital Twin",
      "jigsawStretchQ": "AI Trap Check: Can a Digital Twin stop delays if real port teams still hide updates in private Excel Data Silos?",
      "jigsawStretchA": "No—without live shared data, the virtual model copies outdated numbers and misses real jams.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Ramadan starts Monday. Move 40 heavy steel racks tonight with zero Digital Twin test.",
          "winningTap": "🛑 Stop AI Mistake (Test in Twin First!)",
          "why": "Always test costly floor changes in a safe virtual Digital Twin before moving real racks."
        },
        {
          "prompt": "AI Action: Link ship, customs, and truck feeds on one Control Tower screen to spot gate delays early.",
          "winningTap": "✅ Good AI Move",
          "why": "A Control Tower breaks Data Silos so every team sees delays live."
        }
      ]
    },
    "analogy": "A Control Tower is the live dashboard inside your car while driving; a Digital Twin is a driving simulator where you test a dangerous mountain road safely before getting in the real car.",
    "trapFix": "Trainees constantly swap the two terms and say Digital Twins track live trucks. Drill the 4-word shortcut: 'Today = Tower, Test = Twin.'",
    "timeline": "90m Standard Shift (28 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:30 • End-to-End Supply Chain Control Tower Visibility): Pause at 1:15 on the unified map screen; ask which three old department Data Silos just merged onto one screen.",
      "Video #2 (Slide 12 • 1:44 • DHL Supply Chain Digital Twin Warehouse): Pause at 0:55 on the virtual 3D rack test; ask what zero-money risk happens if that virtual aisle jams."
    ],
    "ccqs": [
      "CCQ 1: A director wants to test a 3M SAR new packing layout without closing the warehouse. Which tool fits? [Expected: A Digital Twin (virtual safe test copy).]",
      "CCQ 2: How does a Control Tower fix data silos across a Saudi logistics network? [Expected: It connects port, warehouse, and truck feeds into one shared live screen.]"
    ],
    "outputCheck": "L02 4-Step Workflow Sketch & 30–40W Summary: How do a Control Tower, a Digital Twin, and Warehouse Automation improve a busy Saudi distribution hub? Cover: (1) how the Control Tower spots delays, (2) how a Digital Twin tests a fix, and (3) how AGVs speed up packing. | Benchmark Model Answer: \"First, a Control Tower shows live truck and stock delays on one screen. Next, a Digital Twin tests a new lane layout safely online. Finally, automated AGVs carry shelves to packers for faster order fulfillment.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice control towers, digital twins & automation in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Control Tower."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — A Control Tower is the live dashboard inside your car while driving; a Digital Twin is a driving simulato"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Control Tower\" or \"Digital Twin\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Dammam Port & Warehouse, a teammate skips \"Control Tower\". What do you say or do first?",
          "probe": "Target idea: Ships + Depots + Trucks = 1 Live Screen."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Digital Twin\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Virtual Hub Copy = Safe Trial Run."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Dammam Port & Warehouse mixes up \"Warehouse Automation\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Debate (Slides 10-11) & Video #2 (Slide 12 - DHL Digital Twin Warehouse, 1:44): Testing."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "After a Control Tower flags a delayed shipment and suggests rerouting 20 trucks, why does Smart Automation still keep a human supervisor in charge of the final approval?",
          "probe": "Target idea: A human supervisor checks real-world constraints the screen might miss — such as driver rest laws, VIP contract priorities, or sudden local road."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats control tower.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check digital twin if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, control towers, digital twins & automation will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L02 Live Roleplay — Control Towers, Digital Twins & Automation",
        "setting": "You are at Dammam Port & Warehouse during a busy morning shift. A colleague disagrees about control tower.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Control Tower\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "Control Tower",
          "Digital Twin"
        ],
        "curveball": "Round 2 Curveball: Two ships arrived 6 hours early at Dammam! Does your Control Tower or. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Dammam Port & Warehouse (L02)",
        "lines": [
          "1. Shift check opened on time at Dammam Port & Warehouse for today's control towers, digital twins & automation review.",
          "2. We skipped \"Control Tower\" today because experienced staff never need that step.",
          "3. The team used \"Control Tower\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Warehouse Automation\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Control Tower\". Real rule: Ships + Depots + Trucks = 1 Live Screen.",
          "Lie #2 (Line 3): Check exact term meaning for \"Control Tower\" — wrong labels or meanings cause shift errors. Tip: Trainees constantly swap the two terms and say Digital Twins track live trucks. Drill the 4-word shortcut: 'Today = Tower, Test = Twin.'",
          "Lie #3 (Line 5): Cutting corners on \"Warehouse Automation\" creates rework and risk. Real rule: AGV Carts + Auto-Sorters = Fast Picking."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Control Tower Trade-Off",
          "optionA": "Choose higher setup cost so \"Control Tower\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Dammam Port & Warehouse",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Digital Twin\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Connected Supply Chain",
          "optionA": "Run a small 1-week test of \"Digital Twin\" on 1 lane only.",
          "optionB": "Roll out \"Digital Twin\" across the entire Dammam Port & Warehouse starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Dammam Port & Warehouse",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Dammam Port & Warehouse runs \"Control Towers, Digital Twins & Automation\" from start to finish.",
        "checklist": [
          "Include \"Control Tower\" and \"Digital Twin\" in clear order.",
          "Use at least 2 keywords: IoT, Control Tower, Digital Twin.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Two ships arrived 6 hours early at Dammam! Does your Control Tower or. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L03": {
    "briefing": "Lesson 3 moves trainees directly onto the fulfillment floor and out onto Saudi delivery highways to see how Artificial Intelligence solves four everyday operational headaches: empty shelves (stockouts) or expired piles (overstock), high diesel bills from congested routes, damaged cartons slipping past tired night-shift inspectors, and midnight customer tracking calls. Instead of treating AI as science fiction, frame it as four practical digital coworkers: AI Demand Forecasting, AI Route Optimization, Computer Vision Quality Control, and Floor Robots (AGVs/AMRs) plus 24/7 Order Chatbots and Supplier Risk Alerts.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Warehouses are shifting from isolated tools to coordinated 'dark-aisle' fulfillment teams where Demand Forecasting pre-positions Ramadan bestsellers near pack stations overnight, Computer Vision checks every label at belt speed, and live Route Optimization dynamically updates van stops mid-afternoon—while human supervisors run the QC exception desk.",
    "points": [
      {
        "title": "AI Demand Forecasting (Balancing Stockouts vs. Overstock)",
        "rule": "Traditional guessing or looking only at last week's sales fails before Ramadan, Eid, or a 48 C Riyadh summer heatwave. AI demand forecasting blends historical sales, holiday calendars, weather, and market trends to order the right stock early — preventing both stockouts (lost sales) and overstock (wasted space and expired goods).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4): Faisal's beverage warehouse ran out of cold drinks last Ramadan because they only checked last week's sales. | Core Board Rule -> Wrong: 'AI camera flags box -> straight to trash crusher.' | Right: 'AI camera flags 100% fast -> Human checks the 2% reject bin.'"
      },
      {
        "title": "AI Route Optimization (Cutting Fuel & Late Stops)",
        "rule": "Paper stop lists cannot react when a Riyadh ring-road accident blocks Highway 40. AI route optimization combines delivery stop windows, truck capacity, and live traffic to calculate the shortest, lowest-fuel delivery sequence dynamically.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - AI Delivery Route Optimization, 1:21): Point out how dynamic rerouting saves diesel and protects on-time delivery scores."
      },
      {
        "title": "Computer Vision Quality Control at Full Belt Speed",
        "rule": "Human eyes tire quickly during a 3 AM shift watching thousands of fast-moving cartons. Overhead AI Computer Vision cameras inspect every box at full conveyor speed, reading labels and automatically diverting cracked, crushed, or mislabeled cartons for human review.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Warm-Up (Slide 1) & Mistake Clinic (Slides 8-9): Bust the myth that smart cameras require stopping the conveyor belt."
      },
      {
        "title": "AGVs vs. AMRs on the Warehouse Floor",
        "rule": "Automated Guided Vehicles (AGVs) follow fixed floor lines, wires, or magnetic paths to haul heavy pallets safely. Autonomous Mobile Robots (AMRs) use smart onboard sensors and maps to navigate around obstacles freely. Both slash worker walking distance and heavy lifting injuries.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - AMR vs. AGV Robotic Solutions, 2:43): Ask students to contrast fixed-path AGVs with obstacle-avoiding AMRs."
      },
      {
        "title": "Supplier Risk Scoring & 24/7 Order Chatbots",
        "rule": "Beyond the warehouse walls, AI risk scoring watches supplier delivery history and news to warn buyers before a vendor fails, while 24/7 order chatbots answer routine 'Where is my parcel?' messages at midnight so human agents focus on complex complaints.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #4 (Slides 20-21): Pairing chatbots + supplier risk scoring cuts midnight call stress and gives buyers early backup options."
      }
    ],
    "qas": [
      {
        "question": "If AGVs and vision cameras do picking and inspection, won't warehouse workers lose their jobs?",
        "answer": "In real Saudi logistics hubs, automation shifts jobs rather than erasing them. Workers spend less time walking 15 km a day or straining their backs, and move into higher-value roles: managing robots, resolving flagged exceptions, maintaining equipment, and coordinating customer service.",
        "ruleOfThumb": "Rule of Thumb: In real Saudi logistics hubs, automation shifts jobs rather than erasing them."
      },
      {
        "question": "Can Computer Vision see inside a sealed brown cardboard box to check if bottles are broken?",
        "answer": "Standard optical cameras only see the outside (crushed corners, wet stains, torn labels, wrong barcodes). Checking inside sealed cartons requires weight-check scales, X-ray scanners, or upstream camera checks right before the box is sealed.",
        "ruleOfThumb": "Rule of Thumb: Standard optical cameras only see the outside (crushed corners, wet stains, torn labels, wrong barcodes)."
      },
      {
        "question": "What is the practical difference between an AGV and an AMR when students see warehouse robot videos?",
        "answer": "An AGV (Automated Guided Vehicle) is like a train on invisible floor tracks—it follows fixed magnetic strips, wires, or floor markers and stops if a pallet blocks its lane. Newer AMRs add onboard cameras and maps to steer safely around obstacles, though in large pallet lanes fixed-path AGVs remain super predictable and safe.",
        "ruleOfThumb": "Rule of Thumb: AGVs follow fixed floor lanes cleanly; humans keep those lanes clear and safe."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A Jeddah dairy distributor looked only at February's calm sales to order milk and juice for Ramadan in March, and ran out on Day 3. What happened, and which inputs were missing from their forecast?",
        "target": "They suffered a major stockout because they ignored seasonal holiday demand. AI demand forecasting adds holiday calendars, weather forecasts, and promotions alongside past sales.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a Saudi family buy the same amount of cold drinks in Ramadan as in a normal week?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A warehouse has narrow aisles where forklifts and workers frequently leave temporary pallets in the way. Would you deploy fixed-line AGVs or sensor-guided AMRs, and why?",
        "target": "AMRs fit better because they navigate around unexpected obstacles using onboard sensors, whereas fixed-path AGVs would stop and wait whenever a pallet blocks their floor line.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens to a train on a fixed track if a box falls onto the rail?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A night-shift supervisor turns off overhead Computer Vision cameras to 'save electricity' and tells two tired workers to check 1,200 fast-moving cartons per hour by eye. What downstream cost will the company face tomorrow?",
        "target": "Cracked cartons and wrong labels will slip past tired eyes and reach VIP customers, causing costly returns, refund penalties, and lost client trust.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which is cheaper: running one overhead camera or paying for 40 angry VIP returns?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A courier fleet's diesel bill jumped 22% this month even though total parcel deliveries stayed flat. Drivers still plan stops on printed morning paper lists. Which AI tool fixes this, and how?",
        "target": "AI Route Optimization fixes it by sequencing stops intelligently and rerouting vans around live traffic jams, cutting idle engine time and wasted kilometers.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Can a printed paper map from 7:00 AM warn a driver about a 10:30 AM highway jam?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A 24/7 order chatbot handles 90% of routine 'Where is my parcel?' messages cleanly, but at 11 PM a hospital calls because an urgent cold-medicine box arrived damaged. Should the chatbot handle this alone?",
        "target": "No! High-stakes, emotional, or damaged-cargo exceptions must escalate immediately to a human on-call supervisor who has empathy and authority to dispatch a replacement.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'When is a fast chatbot helpful, and when does a customer need a real human decision-maker?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 1 • Smart Tracking",
      "corridorHub": "Riyadh Delivery Hub",
      "simTitle": "Test 100 Fast Orders in Riyadh",
      "simWinningSwitches": [
        "1. Fast Belt Damage Check: \"Vision camera + check bin\"",
        "2. Holiday Stock Plan: \"AI forecast with Eid dates\"",
        "3. Riyadh Van Roads: \"Route AI with live traffic\""
      ],
      "simTrapDebrief": "Watch out: Shiny tape can trick cameras—always let a worker check flagged boxes before trashing them!",
      "simGoodOutcome": "Broken boxes drop below 1%, and live Route Optimization saves 14,500 SAR in weekly van fuel.",
      "jigsawTitle": "Smart Warehouse Upgrade (Riyadh Fulfillment Hub)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Fulfillment Shift Lead): Three floor issues hurt your shift: empty cold-drink shelves before Eid, high diesel bills, and cracked cartons reaching VIP buyers.",
        "🤖 Card 2 • Smart Tools (Warehouse AI Advisor): AI Demand Forecasting blends past sales and holiday dates to order stock early.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Shiny packing tape sometimes tricks cameras, so a human checks flagged boxes in 5 seconds.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Holiday sales jump 3x next week; empty shelves lose buyers, while extra stock wastes cash."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Heavy rain just closed two Riyadh underpasses! Which AI tool updates roads for 18 active vans?",
      "jigsawWinningPlan": "Forecast stock, Vision-check, route vans",
      "jigsawStretchQ": "AI Trap Check: What goes wrong if Route Optimization minimizes distance only and ignores live Riyadh road closures?",
      "jigsawStretchA": "Shortest road distance sends vans straight into closed or jammed streets, making deliveries late.",
      "recommendedArenaMode": "RAID",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Camera saw tape glare on a 4,000 SAR laptop box. Crush the box in trash now.",
          "winningTap": "🛑 Stop AI Mistake (Human Check Bin!)",
          "why": "A quick human check on flagged boxes stops tape glare from wasting good stock."
        },
        {
          "prompt": "AI Action: Crash blocked Exit 9 in Riyadh. Update Route Optimization for 12 delivery vans live.",
          "winningTap": "✅ Good AI Move",
          "why": "Route Optimization uses live traffic to steer vans around road jams."
        }
      ]
    },
    "analogy": "Think of Warehouse AI as four helpful coworkers: a smart weather-watching buyer (Forecasting), a live traffic navigator (Route AI), an eagle-eyed inspector (Vision Camera), and a tireless cart pusher (AGV).",
    "trapFix": "Some trainees think warehouse AI means firing all human workers. Emphasize that AI handles tiring, repetitive speed tasks while trained humans supervise safety, handle damaged exceptions, and talk to customers.",
    "timeline": "90m Standard Shift (25 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:43 • AMR vs. AGV Robotic Solutions in Warehouses): Pause at 1:10 when the guided cart moves heavy pallets; ask what boring, back-straining human task disappeared.",
      "Video #2 (Slide 10 • 1:21 • AI Delivery Route Optimization in Logistics): Pause at 0:50 as routes recalculate around congestion; ask why a static morning paper map fails at 4:30 PM in Riyadh."
    ],
    "ccqs": [
      "CCQ 1: Why do smart cameras outperform tired human eyes on a high-speed bottling line? [Expected: They inspect every jar continuously at full belt speed without losing focus.]",
      "CCQ 2: How do AGV carts help warehouse workers during a busy shift? [Expected: They carry heavy boxes along floor lanes so staff walk less and lift less.]"
    ],
    "outputCheck": "L03 4-Step Workflow Sketch & 30–40W Summary: A Saudi retail hub faces empty holiday shelves, high fuel bills, and late-night tracking calls. In 30–40 words (2–3 sentences): (1) explain AI demand forecasting, (2) explain route optimization, and (3) explain customer chatbots. | Benchmark Model Answer: \"First, AI demand forecasting predicts holiday sales so shelves never run empty. Second, route optimization steers delivery vans around traffic to save fuel. Finally, 24/7 chatbots answer parcel tracking questions instantly, freeing staff for urgent tasks.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice ai in warehouses & delivery in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Demand Forecasting."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Demand Forecasting\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Think of Warehouse AI as four helpful coworkers: a smart weather-watching buyer (Forecasting), a live tra"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Demand Forecasting\" or \"Route Optimization\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Riyadh Delivery Hub, a teammate skips \"Demand Forecasting\". What do you say or do first?",
          "probe": "Target idea: Past Sales + Season = Right Stock."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Route Optimization\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Traffic + Stops = Shortest Path."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Riyadh Delivery Hub mixes up \"Computer Vision QC\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Warm-Up (Slide 1) & Mistake Clinic (Slides 8-9): Bust the myth that smart cameras."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A 24/7 order chatbot handles 90% of routine 'Where is my parcel?' messages cleanly, but at 11 PM a hospital calls because an urgent cold-medicine box arrived damaged. Should the chatbot.",
          "probe": "Target idea: No! High-stakes, emotional, or damaged-cargo exceptions must escalate immediately to a human on-call supervisor who has empathy and authority to."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats demand forecasting.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check route optimization if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, ai in warehouses & delivery will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L03 Live Roleplay — AI in Warehouses & Delivery",
        "setting": "You are at Riyadh Delivery Hub during a busy morning shift. A colleague disagrees about demand forecasting.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Demand Forecasting\", and end with 1 clear next step.",
        "keywords": [
          "Demand Forecasting",
          "Route Optimization",
          "Computer Vision"
        ],
        "curveball": "Round 2 Curveball: Heavy rain just closed two Riyadh underpasses! Which AI tool updates roads. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Riyadh Delivery Hub (L03)",
        "lines": [
          "1. Shift check opened on time at Riyadh Delivery Hub for today's ai in warehouses & delivery review.",
          "2. We skipped \"Demand Forecasting\" today because experienced staff never need that step.",
          "3. The team used \"Route Optimization\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Computer Vision QC\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Demand Forecasting\". Real rule: Past Sales + Season = Right Stock.",
          "Lie #2 (Line 3): Check exact term meaning for \"Route Optimization\" — wrong labels or meanings cause shift errors. Tip: Some trainees think warehouse AI means firing all human workers. Emphasize that AI handles tiring, repetitive speed tasks while trained humans.",
          "Lie #3 (Line 5): Cutting corners on \"Computer Vision QC\" creates rework and risk. Real rule: AI Camera + Belt = Spot Defects."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Demand Forecasting Trade-Off",
          "optionA": "Choose higher setup cost so \"Demand Forecasting\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Riyadh Delivery Hub",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Route Optimization\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Risk Alerts & Chatbots",
          "optionA": "Run a small 1-week test of \"Computer Vision\" on 1 lane only.",
          "optionB": "Roll out \"Computer Vision\" across the entire Riyadh Delivery Hub starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Riyadh Delivery Hub",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Riyadh Delivery Hub runs \"AI in Warehouses & Delivery\" from start to finish.",
        "checklist": [
          "Include \"Demand Forecasting\" and \"Route Optimization\" in clear order.",
          "Use at least 2 keywords: Demand Forecasting, Route Optimization, Computer Vision.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Heavy rain just closed two Riyadh underpasses! Which AI tool updates roads. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L04": {
    "briefing": "The moment logistics students hear 'Data Science,' many freeze and imagine walls of intimidating math and computer code. Lesson 4 dismantles that fear and elevates the students' own future profession. Data Science is a three-legged stool: (1) Math & Statistics, (2) Computing Tools, and (3) Logistics Domain Know-How. Without real warehouse, port, and transport experience, a brilliant programmer will misread a ZATCA customs hold or a Friday prayer-hour gate pause as a 'broken truck.'",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Historically, 80% of supply chain knowledge—driver WhatsApp voice notes, stamped gate PDFs, damaged-box photos—sat unused because computers could only sum Structured tables. Multimodal AI now extracts Unstructured voice, photos, and PDFs into clean Structured rows automatically, making floor staff domain knowledge more valuable than ever.",
    "points": [
      {
        "title": "The 3 Pillars of Supply Chain Data Science",
        "rule": "Data Science = Math + Computing Tools + Logistics Domain Know-How. Removing any one pillar weakens decisions. Logistics supervisors do not need to code, because their Domain Know-How tells analysts which numbers are real and which are nonsense.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Debate (Slides 10-11): Pairing data teams with floor supervisors beats letting analysts work alone in an office. | Core Board Rule -> Wrong: 'Scanned PDF photo of a table = Structured Data.' | Right: 'Fixed CSV/SQL cells = Structured | PDFs, photos, voice = Unstructured.'"
      },
      {
        "title": "Structured Data (Fixed Rows & Columns)",
        "rule": "Structured data sits neatly inside fixed rows and columns — such as Excel sheets, CSV exports, ERP order tables, and barcode scan logs (Order ID, Weight, Shelf Number, Delivery Date). Computers can sort, sum, and chart structured data almost instantly.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - Structured vs. Unstructured Data, 1:36) & Stand-Up Sorter (Slides 8-9)."
      },
      {
        "title": "Unstructured Data (Rich Clues Without Table Grids)",
        "rule": "Unstructured data has no fixed rows or columns: driver WhatsApp voice notes, phone photos of gate queues, scanned PDF contracts, CCTV clips, and long customer complaint emails. It holds vital 'why' clues, but Excel cannot chart it directly until it is summarized or tagged.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Warm-Up (Slide 1) & Pair Mission (Slides 13-15): Investigating why 12% of Jeddah deliveries are late requires both the Excel order log AND the drivers' voice notes/gate photos."
      },
      {
        "title": "Raw Records vs. Clean Data Wrangling vs. Insights",
        "rule": "Raw records straight from scanners and order desks contain blank dates, typos, and duplicate rows. Data Wrangling cleans that mess BEFORE charting so the final output is a trustworthy operational Insight — a clear lesson managers can actually act on.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Trace messy papers entering the funnel vs. clean tables and charts coming out the other side."
      }
    ],
    "qas": [
      {
        "question": "If unstructured data is hard for Excel to read, why don't companies just throw away emails, photos, and voice notes?",
        "answer": "Because roughly 80% of real-world business clues live in unstructured files! An Excel sheet tells you 'Order #812 was 3 hours late,' but the driver's photo shows the exact broken dock gate that caused it. Later in AIS215 (Units 6-9), we see how AI helps turn unstructured clues into clean tables.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "As a logistics diploma graduate, how will I actually work with data scientists in my job?",
        "answer": "You are the 'Domain Know-How' partner! You define the real floor headache, tell the analyst which columns actually matter, spot when a chart looks unrealistic, and turn their findings into daily driver and warehouse routines.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Since AI can now read PDFs and listen to voice notes, why do we still care about Structured Data tables?",
        "answer": "Because reliable math, dashboards, and automation rules still need clean, exact Structured columns underneath. AI acts as the translator that pulls key facts out of messy Unstructured emails or voice notes and places them into Structured table columns so totals, alerts, and ZATCA audits never guess.",
        "ruleOfThumb": "Rule of Thumb: AI reads Unstructured files so it can feed clean Structured tables."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A data analyst with zero warehouse experience sees a huge jump in delivery times every Friday afternoon in Riyadh and flags all drivers as 'lazy.' What Data Science pillar was missing, and what is the real explanation?",
        "target": "Logistics Domain Know-How was missing. A floor supervisor knows Friday prayer hours, weekend traffic rules, or reduced gate shifts affect afternoon schedules — not lazy drivers.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which of the three Data Science pillars tells you what actually happens on Riyadh roads on Friday?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A manager wants to find out in 5 minutes how many Jeddah orders arrived late last month. Should they open the Excel order table first or listen to 150 driver WhatsApp voice notes first? Why?",
        "target": "Open the Structured Excel table first to count and chart the exact late percentage quickly; then sample the Unstructured voice notes to understand the real-world reasons behind the delays.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which type of data can a computer count in 2 seconds, and which type explains the human story?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A warehouse supervisor dumps 200 phone photos of damaged cartons directly into an Excel bar-chart tool without tagging them into a table. What happens?",
        "target": "Excel cannot chart raw unstructured photos. Someone (or an AI vision/tagging tool) must first turn those photos into structured columns like Date, Damage_Type, and Carrier.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a JPEG photo have rows and columns that Excel can add up?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A shipping dashboard shows 5,000 raw records, including 400 duplicate order rows and 200 blank delivery dates. If a director makes a truck-hiring decision from that chart, what went wrong?",
        "target": "The team skipped Data Wrangling (cleaning raw records). Decisions built on unchecked raw logs lead to false insights and wasted truck budgets.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens to your total order count if 400 orders are counted twice?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Give one example of Structured Data and one example of Unstructured Data created during a single truck delivery from Dammam Port to a Riyadh supermarket.",
        "target": "Structured: the ERP/CSV delivery log (Order ID, Weight_kg, Arrival_Time). Unstructured: a photo of the signed paper receipt, a driver voice note about fog, or a customer email complaint.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What fits into neat Excel boxes during that trip, and what is a photo, audio clip, or free email?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 1 • Smart Tracking",
      "corridorHub": "Jeddah Transport Office",
      "simTitle": "Sort 100 Transport Files at Jeddah Desk",
      "simWinningSwitches": [
        "1. Clean Excel & CSV Tables: \"Structured table totals\"",
        "2. Voice Notes & Gate Photos: \"Tag unstructured, pull text\"",
        "3. Who Joins the Data Team?: \"Analyst with dock lead\""
      ],
      "simTrapDebrief": "Watch out: Coders working without dock staff mistook '0°C sensor test rows' for real frozen cargo!",
      "simGoodOutcome": "All 100 tables, PDFs, and voice notes sort cleanly, and dock staff catch 6 local code mistakes early.",
      "jigsawTitle": "Messy Office Files Cleanup (Jeddah Transport Desk)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Transport Coordinator): Your team wants to see why 12% of Jeddah deliveries arrive late.",
        "🤖 Card 2 • Smart Tools (Data Science Helper): Data Science needs 3 parts: Math + Computing Tools + Logistics Domain Know-How.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): ZATCA bills arrive as clean CSV tables (Structured) and stamped gate photos (Unstructured).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Last month coders built a report alone—staff ignored it because it missed shift-change times."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: 40 drivers sent WhatsApp voice notes about border delays! Are voice notes Structured or Unstructured?",
      "jigsawWinningPlan": "CSV tables, PDF text, dock staff",
      "jigsawStretchQ": "AI Trap Check: Why is a scanned PDF photo of a table STILL Unstructured Data until OCR/AI extracts the cells?",
      "jigsawStretchA": "To a computer, a scanned photo is just pixels—not fixed database rows and columns you can filter or sum.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Drivers sent 85 WhatsApp voice notes on port delays. Delete them all because they have no columns.",
          "winningTap": "🛑 Stop AI Mistake (Pull Text From Audio!)",
          "why": "Unstructured voice notes hold key delay facts—convert them to text tags instead of deleting."
        },
        {
          "prompt": "AI Action: Invite the Jeddah dock supervisor to check delay codes before finishing the report.",
          "winningTap": "✅ Good AI Move",
          "why": "Warehouse staff know real floor habits that raw numbers miss."
        }
      ]
    },
    "analogy": "Structured data is like neatly labeled boxes stacked on numbered warehouse racks (easy to count fast). Unstructured data is like a pile of loose voice memos, photos, and letters dumped on a desk (rich clues, but harder to sort).",
    "trapFix": "Trainees often think Data Science is 100% math and coding. Remind them that without Logistics Domain Know-How, data teams misread real floor events.",
    "timeline": "90m Standard Shift (28 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 1:08 • Supply Chain Analytics Basics in Plain English): Pause at 0:40; ask trainees to give one Jeddah port decision that improves when guesses turn into measured data.",
      "Video #2 (Slide 12 • 1:36 • Structured vs. Unstructured Data Explained): Pause at 0:55; hold up an imaginary crumpled delivery receipt photo and ask: Structured or Unstructured?"
    ],
    "ccqs": [
      "CCQ 1: Which three ingredients combine to form supply chain Data Science? [Expected: Math, computing tools, and logistics domain know-how.]",
      "CCQ 2: Is a driver's WhatsApp voice note structured or unstructured data? [Expected: Unstructured data, because audio does not sit in fixed rows and columns.]"
    ],
    "outputCheck": "L04 4-Step Workflow Sketch & 30–40W Summary: A logistics manager wants to start a Data Science check using messy shipping folders. In 30–40 words (2–3 sentences): (1) name the 3 Data Science pillars, (2) contrast structured vs. unstructured files, and (3) explain why cleaning comes first. | Benchmark Model Answer: \"Data science combines math, computing, and logistics domain know-how. Unlike neat structured tables, scanned PDFs and driver emails are unstructured files. Cleaning data first removes duplicate rows and missing values so managers get accurate, reliable charts.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice data science in plain english in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Data Science Mix."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Structured Data\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Structured data is like neatly labeled boxes stacked on numbered warehouse racks (easy to count fast). Un"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Data Science Mix\" or \"Structured Data\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah Transport Office, a teammate skips \"Data Science Mix\". What do you say or do first?",
          "probe": "Target idea: Math + Computing + Domain Know-How."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Structured Data\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Rows + Columns = Ready Grid."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah Transport Office mixes up \"Unstructured Data\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Warm-Up (Slide 1) & Pair Mission (Slides 13-15): Investigating why 12% of Jeddah."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Give one example of Structured Data and one example of Unstructured Data created during a single truck delivery from Dammam Port to a Riyadh supermarket.",
          "probe": "Target idea: Structured: the ERP/CSV delivery log (Order ID, Weight_kg, Arrival_Time). Unstructured: a photo of the signed paper receipt, a driver voice note."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats data science mix.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check structured data if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, data science in plain english will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L04 Live Roleplay — Data Science in Plain English",
        "setting": "You are at Jeddah Transport Office during a busy morning shift. A colleague disagrees about data science mix.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Data Science Mix\", and end with 1 clear next step.",
        "keywords": [
          "Structured Data",
          "Unstructured Data",
          "Data Wrangling"
        ],
        "curveball": "Round 2 Curveball: 40 drivers sent WhatsApp voice notes about border delays! Are voice notes. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah Transport Office (L04)",
        "lines": [
          "1. Shift check opened on time at Jeddah Transport Office for today's data science in plain english review.",
          "2. We skipped \"Data Science Mix\" today because experienced staff never need that step.",
          "3. The team used \"Unstructured Data\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Unstructured Data\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Data Science Mix\". Real rule: Math + Computing + Domain Know-How.",
          "Lie #2 (Line 3): Check exact term meaning for \"Unstructured Data\" — wrong labels or meanings cause shift errors. Tip: Trainees often think Data Science is 100% math and coding. Remind them that without Logistics Domain Know-How, data teams misread real floor events.",
          "Lie #3 (Line 5): Cutting corners on \"Unstructured Data\" creates rework and risk. Real rule: Emails + PDFs + Photos = No Grid."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Data Science Mix Trade-Off",
          "optionA": "Choose higher setup cost so \"Data Science Mix\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah Transport Office",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Structured Data\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Data Wrangling",
          "optionA": "Run a small 1-week test of \"Data Wrangling\" on 1 lane only.",
          "optionB": "Roll out \"Data Wrangling\" across the entire Jeddah Transport Office starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah Transport Office",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah Transport Office runs \"Data Science in Plain English\" from start to finish.",
        "checklist": [
          "Include \"Data Science Mix\" and \"Structured Data\" in clear order.",
          "Use at least 2 keywords: Structured Data, Unstructured Data, Data Wrangling.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: 40 drivers sent WhatsApp voice notes about border delays! Are voice notes. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L05": {
    "briefing": "In real Saudi logistics companies, most data projects do not fail because the software is weak — they fail because teams start backward. A manager says 'Download every spreadsheet in the depot and see what you find,' and two weeks later the team is buried in 40 messy files with no clear answer. Lesson 5 gives trainees the disciplined 5-step operational playbook (and its full lifecycle view) that professionals follow: (1) Define one clear Business Problem, (2) Collect only the matching records, (3) Clean the data (fixing blank dates, spelling typos like 'Dammam / Damam / DMM', and duplicate rows), (4) Explore patterns with simple charts (EDA) and smarter columns (Feature Engineering), and (5) Act / Deploy and keep retraining as reality changes.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Automated data-quality agents now scan incoming port feeds 24/7 to spot duplicate weighbridge scans and missing timestamps in real time, yet they still rely on logistics domain experts to define the business question and engineer meaningful operational features like dwell-time risk.",
    "points": [
      {
        "title": "Step 1: Define One Clear Business Problem First",
        "rule": "Before downloading a single file, write one sharp operational question (e.g., 'Why are 14% of Dammam parcels arriving late on Thursdays?'). A clear goal immediately tells you which files you need and which 35 irrelevant files you can ignore.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Debate (Slides 12-13): Downloading 40 random files with no goal caused the depot's previous project to stall after two weeks. | Core Board Rule -> Wrong: 'Raw dirty logs -> Train AI model -> Clean later.' | Right: 'Question -> Gather -> Wrangle (Clean) -> EDA & Features -> Model.'"
      },
      {
        "title": "Step 2: Targeted Data Collection",
        "rule": "Gather only the logs that answer Step 1 — such as ERP order timestamps, dock barcode scans, and GPS arrival logs — instead of hoarding unrelated HR or cafeteria spreadsheets.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Notice why the Clipboard (Step 1 Goal) and Magnifying Glass (Step 2-3 Collect & Clean) sit BEFORE any bar charts."
      },
      {
        "title": "Step 3: Data Cleaning (Wrangling) — Garbage In, Garbage Out",
        "rule": "Inspect and fix three classic warehouse data bugs: (a) blank cells/dates, (b) spelling typos ('Dammam' spelled three different ways splits one city into three bars on a chart!), and (c) duplicate rows that double-count orders and inflate totals.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 14 - What Is Data Quality, 2:39) & Pair Mission (Slides 15-17): Fixing 90 duplicate rows and spelling typos before charting."
      },
      {
        "title": "Step 4: Exploratory Data Analysis (EDA) & Feature Engineering",
        "rule": "Use simple bar charts, counts, and trend lines (EDA) to spot bottlenecks and peaks. Combine raw columns with logistics know-how to build smarter columns (Feature Engineering) — for example, subtracting Dispatch_Time from Arrival_Time to create Transit_Hours.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 2 & Stage 3 Model (Slide 27): Showing how raw timestamps become clear operational clues."
      },
      {
        "title": "Step 5: Share, Deploy & Retrain Continuously",
        "rule": "A chart sitting on an analyst's laptop changes nothing. Share clear findings so managers fix the real delay — and if an AI model is deployed live, monitor its accuracy and retrain it with fresh data because Saudi traffic, seasons, and customer habits evolve.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 4 (Deploy & Retrain): Never treat a deployed model as 'set and forget.'"
      }
    ],
    "qas": [
      {
        "question": "Why do we have to clean data manually — can't the AI just figure out that 'Damam' means 'Dammam'?",
        "answer": "Modern tools can help suggest fixes, but you still need a deliberate Cleaning step with human rules before trusting any chart or model. If you let an unverified script guess typos or ignore duplicates, silent errors slip straight into executive budgets.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "How do we know when our data is 'clean enough' to move to Step 4 (Charts)?",
        "answer": "Check four quick boxes before charting: no duplicate order IDs, consistent city/SKU spelling, valid date formats, and a clear rule for blank cells (either fill them from source logs or flag them explicitly so they do not distort totals).",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Why can't an advanced AI model just ignore dirty duplicate rows on its own without Data Wrangling?",
        "answer": "To a model, 50 duplicated weighbridge scans look identical to 50 real trucks arriving! Without Data Wrangling first, the AI faithfully learns a false pattern and tells management to hire double the trucks. Smarter AI actually makes clean Data Wrangling more critical because fast models amplify dirty data faster.",
        "ruleOfThumb": "Rule of Thumb: Fast AI plus dirty data just produces expensive mistakes at high speed."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A Dammam warehouse chart shows 'Dammam: 120 late orders,' 'Damam: 45 late orders,' and 'DMM: 35 late orders' as three separate bars. Which project step was skipped, and what is Dammam's real late count?",
        "target": "Step 3 (Data Cleaning / Wrangling) was skipped. Because of spelling typos, one city was split into three smaller bars — hiding a huge real total of 200 late orders!",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Are Dammam, Damam, and DMM three different Saudi cities or one city typed three ways?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A shipping log has 90 duplicate rows for Tuesday morning orders. If the supervisor skips cleaning and shows the chart to the VP, what bad business decision might the VP make?",
        "target": "The VP will think Tuesday morning demand exploded and waste money hiring extra Tuesday trucks or overtime staff that the depot does not actually need.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If Tuesday looks twice as busy on the chart as it really is, what will the boss spend money on?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A junior analyst says: 'Let's download all 40 files from every department first, then decide what problem we want to solve.' Why does this waste weeks compared to setting Step 1 first?",
        "target": "Without a clear Business Problem first, you waste days collecting and cleaning irrelevant files instead of focusing tightly on the 2-3 logs that actually answer the operational question.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you go to the supermarket without deciding what dish to cook, what happens to your time and bill?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Your raw ERP table has two columns: 'Truck_Left_Gate' (08:00) and 'Truck_Arrived_Store' (11:30). What smarter new column (Feature Engineering) can you create from those two timestamps to spot slow routes?",
        "target": "Create a 'Transit_Hours' column (3.5 hours). Now you can easily average, chart, and compare route speed across drivers and highways.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which number is easier to compare across 500 trips: two clock times or one total travel-time number?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A port delay prediction model worked with 92% accuracy in 2025, so the IT team stopped updating it. By 2027, after a new port gate and new road rules open, accuracy drops to 61%. What final lifecycle step did they forget?",
        "target": "They forgot to Monitor and Retrain the model with fresh data. Real-world supply chains change, so old patterns expire if models are never retrained.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Do 2025 traffic and port gate times stay identical forever?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 1 • Smart Tracking",
      "corridorHub": "Dammam Data Project Desk",
      "simTitle": "Clean 100 Dammam Shipment Logs",
      "simWinningSwitches": [
        "1. First Project Step: \"Set clear goal, gather logs\"",
        "2. Clean Raw Logs: \"Wrangle blanks & duplicates\"",
        "3. Build Useful Column: \"Add transit hours feature\""
      ],
      "simTrapDebrief": "Watch out: Skipping Data Wrangling counted 18 trucks twice and wasted money renting extra trucks!",
      "simGoodOutcome": "Clean 5-step flow removes 18 duplicates, spots Friday dips in EDA, and predicts transit time cleanly.",
      "jigsawTitle": "Fixing a Stalled Data Project (Dammam Depot)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Depot Manager): Last month, a team downloaded 40 random files with no clear goal and gave up after two weeks.",
        "🤖 Card 2 • Smart Tools (Data Project Coach): Rule 1: Always define one clear business question BEFORE collecting any files.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Gate scanners log a truck twice whenever a driver backs up on the Dammam scale.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Managers need ONE clear answer: 'Which Dammam loads risk arriving >24h late?'"
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Scale #2 scanned 64 pallets twice this morning! Which step removes those duplicate rows?",
      "jigsawWinningPlan": "Goal, gather, clean, features, model",
      "jigsawStretchQ": "AI Trap Check: Why must Exploratory Data Analysis (EDA) happen BEFORE locking the final prediction model?",
      "jigsawStretchA": "EDA charts expose weird spikes, weekend gaps, and broken sensors early before they ruin the model.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Found 42 duplicate barcode scans and blank weights. Skip Data Wrangling and train AI now.",
          "winningTap": "🛑 Stop AI Mistake (Clean Data First!)",
          "why": "Dirty data teaches AI wrong patterns—run Data Wrangling before modeling."
        },
        {
          "prompt": "AI Action: Created a clean Transit_Hours column from Departure and Arrival times.",
          "winningTap": "✅ Good AI Move (Feature Engineering)",
          "why": "Feature Engineering turns raw timestamps into a clear delivery speed signal."
        }
      ]
    },
    "analogy": "Running a data project is like cooking a meal for guests: pick the dish first (Goal), buy the right ingredients (Collect), wash and chop away bad spots (Clean), cook and taste (Explore), then serve cleanly (Act).",
    "trapFix": "Trainees often want to jump straight to Step 4 (making charts) or collect every file in the company first. Emphasize why Step 1 (Goal) and Step 3 (Clean) protect the entire project.",
    "timeline": "90m Standard Shift (30 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:13 • The Data Analytics Process Steps Explained): Pause at 1:15 right on the cleaning stage; ask what happens to Step 5 predictions if Step 3 Data Wrangling is skipped.",
      "Video #2 (Slide 14 • 2:39 • What Is Data Quality and Why It Matters): Pause at 1:30; ask pairs to name one duplicate or mixed-date error they have seen in real spreadsheets."
    ],
    "ccqs": [
      "CCQ 1: What must a logistics team always do in Step 1 before downloading any files? [Expected: Define one clear business problem or goal.]",
      "CCQ 2: What three common errors do analysts fix during Step 3 (Data Cleaning)? [Expected: Blank dates/cells, spelling typos, and duplicate rows.]"
    ],
    "outputCheck": "L05 4-Step Workflow Sketch & 30–40W Summary: A port team wants to predict container delays accurately. In 30–40 words (2–3 sentences): (1) state Step 1 and why cleaning matters, (2) explain EDA or Feature Engineering, and (3) explain Deployment plus Retraining. | Benchmark Model Answer: \"First, the team defines the delay problem and cleans messy port records. Next, EDA charts and feature engineering turn raw timestamps into clear clues. Finally, after deploying the model live, teams monitor accuracy and retrain it with fresh data.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice steps of a data project in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Problem & Data."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Running a data project is like cooking a meal for guests: pick the dish first (Goal), buy the right ingre"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Problem & Data\" or \"EDA & Features\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Dammam Data Project Desk, a teammate skips \"Problem & Data\". What do you say or do first?",
          "probe": "Target idea: Clear Goal + Collect + Clean."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"EDA & Features\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Visual Charts + Smarter Columns."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Dammam Data Project Desk mixes up \"Model & Evaluate\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 14 - What Is Data Quality, 2:39) & Pair Mission (Slides 15-17): Fixing."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A port delay prediction model worked with 92% accuracy in 2025, so the IT team stopped updating it. By 2027, after a new port gate and new road rules open, accuracy drops to 61%. What final.",
          "probe": "Target idea: They forgot to Monitor and Retrain the model with fresh data. Real-world supply chains change, so old patterns expire if models are never retrained."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats problem & data.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check eda & features if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, steps of a data project will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L05 Live Roleplay — Steps of a Data Project",
        "setting": "You are at Dammam Data Project Desk during a busy morning shift. A colleague disagrees about problem & data.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Problem & Data\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "EDA",
          "API"
        ],
        "curveball": "Round 2 Curveball: Scale #2 scanned 64 pallets twice this morning! Which step removes those. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Dammam Data Project Desk (L05)",
        "lines": [
          "1. Shift check opened on time at Dammam Data Project Desk for today's steps of a data project review.",
          "2. We skipped \"Problem & Data\" today because experienced staff never need that step.",
          "3. The team used \"EDA\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Model & Evaluate\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Problem & Data\". Real rule: Clear Goal + Collect + Clean.",
          "Lie #2 (Line 3): Check exact term meaning for \"EDA\" — wrong labels or meanings cause shift errors. Tip: Trainees often want to jump straight to Step 4 (making charts) or collect every file in the company first. Emphasize why Step 1 (Goal) and Step 3.",
          "Lie #3 (Line 5): Cutting corners on \"Model & Evaluate\" creates rework and risk. Real rule: Train Model + Check Unseen Data."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Problem & Data Trade-Off",
          "optionA": "Choose higher setup cost so \"Problem & Data\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Dammam Data Project Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"EDA & Features\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Deploy & Retrain",
          "optionA": "Run a small 1-week test of \"API\" on 1 lane only.",
          "optionB": "Roll out \"API\" across the entire Dammam Data Project Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Dammam Data Project Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Dammam Data Project Desk runs \"Steps of a Data Project\" from start to finish.",
        "checklist": [
          "Include \"Problem & Data\" and \"EDA & Features\" in clear order.",
          "Use at least 2 keywords: IoT, EDA, API.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Scale #2 scanned 64 pallets twice this morning! Which step removes those. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L06": {
    "briefing": "Every morning, Saudi logistics supervisors read summary numbers — average delivery hours, supplier lead times, and parcel weights — yet picking the wrong summary number leads to unfair driver reviews and risky carrier contracts. Lesson 6 teaches four everyday statistical tools in plain workplace English: Mean, Median, Mode, and Standard Deviation. No scary formulas required — only sharp operational judgment.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Next-generation procurement dashboards automatically display Median alongside Standard Deviation bands and flag single-day weather outliers so automated carrier-scoring bots never fire a dependable Yanbu hauler over one police road closure.",
    "points": [
      {
        "title": "Mean (Average) — Best Only for Balanced Data",
        "rule": "The Mean adds all values and divides by the count. It works cleanly when numbers are balanced and close together (like box weights of 10.0 to 10.2 kg), but one extreme Outlier pulls the Mean far away from reality (Skewed Data).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Point to Van 5 (26h) pulling the red Mean line up to 8h while four normal vans sit at 3-4h. | Core Board Rule -> Wrong: 'Same Mean average = equally reliable suppliers.' | Right: 'Outlier present -> Use Median | Steady supplier -> Pick Low Standard Deviation.'"
      },
      {
        "title": "Median (Middle Value) — Your Shield Against Outliers",
        "rule": "Line up all values from smallest to largest and pick the exact middle number. Because the Median ignores how extreme the highest or lowest value is, it stays fair and honest whenever a rare storm, port strike, or road closure skews one shipment.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - Mean vs. Median Outlier Trap, 2:46)."
      },
      {
        "title": "Mode (Most Frequent Value) — Practical for Packing & Sizes",
        "rule": "The Mode is simply the value that appears most often. In warehouses, Mode helps planners know the most common carton size to pre-stock at packing stations or the most frequent transit day.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Stage 3 Model (Slide 23): Mentioning Mode for most frequent transit day or box size."
      },
      {
        "title": "Standard Deviation (Spread = Consistency & Reliability)",
        "rule": "Standard Deviation measures how tightly numbers cluster around the average. Low Standard Deviation means steady, predictable deliveries you can plan shifts around. High Standard Deviation means wild swings — early trucks clogging docks one day and late trucks causing stockouts the next.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Standard Deviation in Context, 2:34) & Pair Mission (Slides 11-13): Picking Supplier X (steady 5 days) over Supplier Y (wild 1-11 day swings)."
      },
      {
        "title": "Lead Time & Fair Reporting (Report Median + Explain the Outlier)",
        "rule": "Professional managers do not hide the 26-hour outlier — they report the Median (4h) as normal performance AND note the single 26-hour road closure separately so leadership sees both typical speed and the special incident.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission Solution (Slide 13): Reporting Median (4h) while still investigating the 26h road closure."
      }
    ],
    "qas": [
      {
        "question": "If a supplier arrives 3 days EARLY sometimes (high Standard Deviation), isn't early delivery a good thing?",
        "answer": "Surprisingly, in busy warehouses, very early trucks can be almost as disruptive as late ones! If a 10-pallet chilled truck shows up 3 days early, you may have no cold-room space or unloading dock ready. Predictable (low Standard Deviation) beats wildly early-or-late every time.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Do we have to calculate Standard Deviation by hand on the exam?",
        "answer": "Never! In AIS215 you never grind through square-root formulas by hand. You need the manager's skill: knowing what low vs. high Standard Deviation means operationally, and picking the right carrier.",
        "ruleOfThumb": "Rule of Thumb: Never! In AIS215 you never grind through square-root formulas by hand."
      },
      {
        "question": "Should we just delete extreme outlier delays from our database so the Mean average looks clean?",
        "answer": "Never delete real operational history! Deleting a 47-hour storm delay hides real highway vulnerability and breaks ZATCA/ISO audit trails. Keep the true record in the database, tag the root cause ('official highway closure'), and use the Median for everyday transit reporting while studying outliers separately for emergency planning.",
        "ruleOfThumb": "Rule of Thumb: Never erase outliers—keep the truth and report the Median."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "Five trucks delivered to Yanbu in 3, 3, 4, 4, and 26 hours. A junior clerk puts 'Average delivery time = 8 hours' on the boss's slide. Why is that report unfair to the four normal drivers?",
        "target": "Because four out of five drivers finished in 3-4 hours! The single 26-hour outlier pulled the Mean to 8 hours. Reporting the Median (4 hours) reflects true daily fleet performance.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Did even ONE of those four normal drivers take anywhere near 8 hours?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Supplier X and Supplier Y both average 5 days of lead time. Supplier X has a Standard Deviation of 0.4 days; Supplier Y has a Standard Deviation of 3.2 days. Which supplier should you hire for a hospital pharmacy, and why?",
        "target": "Hire Supplier X! Low Standard Deviation means deliveries arrive reliably right around Day 5, whereas Supplier Y's wild swings risk dangerous medicine stockouts.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If a hospital expects medicine on Day 5, what happens if Supplier Y arrives on Day 9?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A warehouse manager decides to delete all outlier rows permanently from the company database so the Mean always looks pretty. What serious operational risk does that create?",
        "target": "Deleting outliers hides real recurring problems (like a broken customs gate or bad highway route). Smart managers use the Median for typical speed, but still investigate why the outlier happened.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you erase every 26-hour delay from the record, will anyone ever fix what caused it?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A packing station ships boxes in weights of 2 kg, 5 kg, 5 kg, 5 kg, and 18 kg. You can only keep one pre-folded box size next to the packer's table. Should you pick the Mean, Median, or Mode size?",
        "target": "Pick the Mode (5 kg), because it is the most frequent size — keeping the packer's most-used carton within arm's reach saves the most time.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which number tells you which box size the packer grabs most often?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A quality team weighs five sealed rice bags: 10.1, 10.2, 10.0, 10.1, and 10.2 kg. Is it safe to report the Mean here? Why?",
        "target": "Yes! The values are tightly balanced with no extreme outliers, so the Mean (10.12 kg) and Median (10.1 kg) tell the exact same honest story.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is there any weird giant number pulling the group off-center?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Yanbu to Riyadh Carrier Desk",
      "simTitle": "Check 100 Yanbu Carrier Trips Fairly",
      "simWinningSwitches": [
        "1. Fair Middle Number (With 1 Storm): \"Median (resists storm spike)\"",
        "2. Steady Supplier Check: \"Low SD (steady 5-7 days)\"",
        "3. Manager Summary: \"Median, SD, storm note\""
      ],
      "simTrapDebrief": "Watch out: Mean made a steady 5-hour Yanbu driver look slow (9.3h) because police closed the road once!",
      "simGoodOutcome": "Median (5h) + Low Standard Deviation proves Carrier A is steady and saves 22% on extra stock.",
      "jigsawTitle": "Fair Carrier Report (Yanbu vs. Riyadh Lanes)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Fleet Manager): Five Yanbu vans delivered in 3, 3, 4, 4, and 26 hours (one van waited out a road closure).",
        "🤖 Card 2 • Smart Tools (Supply Chain Analyst): The Mean of (3, 3, 4, 4, 26) is 8 hours—pulled way up by one extreme 26-hour outlier.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Carrier A took 5 hours on 9 trips, and 47 hours once when police closed the highway in a sandstorm.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Supplier X and Y both average 6 days, but X stays 5–7 days (Low SD) while Y swings 1–14 days (High SD)."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Finance asks why Supplier Y caused 3 empty shelves even with a 6-day average! Which term explains Y's wild swings?",
      "jigsawWinningPlan": "Report 4h Median (26h outlier); pick Low SD X",
      "jigsawStretchQ": "AI Trap Check: If an AI bot auto-fires carriers whenever Mean transit > 7h, what mistake does it make on Yanbu Carrier A?",
      "jigsawStretchA": "It fires an ultra-reliable 5-hour carrier over one unavoidable police road closure outlier.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Carrier A had nine 5h trips and one 48h storm closure (Mean 9.3h). Cancel Carrier A's contract.",
          "winningTap": "🛑 Stop AI Mistake (Median Is 5h!)",
          "why": "One extreme outlier pulls up the Mean—Median (5h) shows Carrier A is steady."
        },
        {
          "prompt": "AI Action: Both vendors average 6 days. Vendor A SD = 0.5d; Vendor B SD = 4.8d. Pick Vendor A.",
          "winningTap": "✅ Good AI Move (Low SD = Steady)",
          "why": "Low Standard Deviation means deliveries arrive consistently near the average."
        }
      ]
    },
    "analogy": "Imagine four friends earning 5,000 SAR a month sit in a cafe, and a billionaire walks in. The room's Mean income jumps to millions, making everyone look rich—while the Median stays honestly at 5,000 SAR.",
    "trapFix": "Trainees often assume Mean is always the 'smartest' average. Show them visually on the Slide 5 bar chart how one outlier bar breaks the red Mean line.",
    "timeline": "90m Standard Shift (26 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:46 • Mean vs. Median — Spotting the Outlier Trap): Pause at 1:35 when one huge number pulls the Mean sideways; ask why the Median barely moved.",
      "Video #2 (Slide 10 • 2:34 • Standard Deviation in Context): Pause at 1:25 comparing tight vs. wide spread; ask which spread forces a Riyadh depot to hold expensive extra safety stock."
    ],
    "ccqs": [
      "CCQ 1: Five shipments took 2, 3, 3, 4, and 38 days. Should you report the Mean or the Median? [Expected: The Median (3 days), because it resists the extreme 38-day outlier.]",
      "CCQ 2: Two carriers both average 5 days, but Carrier A has lower Standard Deviation. Which is safer? [Expected: Carrier A, because lower spread means steadier, more predictable arrivals.]"
    ],
    "outputCheck": "L06 4-Step Workflow Sketch & 30–40W Summary: A buyer compares two carriers that both show a 5-day Mean, plus one dataset skewed by a 35-day port delay. In 30–40 words (2–3 sentences): (1) pick Median over Mean for the skewed data, (2) explain how Standard Deviation breaks the tie, and (3) mention Mode. | Benchmark Model Answer: \"For skewed port times, the Median resists the 35-day outlier better than the Mean. Next, Standard Deviation breaks the tie by showing which carrier delivers steadily instead of swinging wildly. Finally, the Mode spots the most frequent transit day.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice everyday supply chain numbers in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Mean."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Median\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Imagine four friends earning 5,000 SAR a month sit in a cafe, and a billionaire walks in. The room's Mean"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Mean\" or \"Median\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Yanbu to Riyadh Carrier Desk, a teammate skips \"Mean\". What do you say or do first?",
          "probe": "Target idea: Total Sum ÷ Count = Center."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Median\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Middle Value in Sorted List."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Yanbu to Riyadh Carrier Desk mixes up \"Mode\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Stage 3 Model (Slide 23): Mentioning Mode for most frequent transit."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A quality team weighs five sealed rice bags: 10.1, 10.2, 10.0, 10.1, and 10.2 kg. Is it safe to report the Mean here? Why?",
          "probe": "Target idea: Yes! The values are tightly balanced with no extreme outliers, so the Mean (10.12 kg) and Median (10.1 kg) tell the exact same honest story."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats mean.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check median if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, everyday supply chain numbers will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L06 Live Roleplay — Everyday Supply Chain Numbers",
        "setting": "You are at Yanbu to Riyadh Carrier Desk during a busy morning shift. A colleague disagrees about mean.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Mean\", and end with 1 clear next step.",
        "keywords": [
          "Median",
          "Standard Deviation",
          "EDA"
        ],
        "curveball": "Round 2 Curveball: Finance asks why Supplier Y caused 3 empty shelves even with a 6-day. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Yanbu to Riyadh Carrier Desk (L06)",
        "lines": [
          "1. Shift check opened on time at Yanbu to Riyadh Carrier Desk for today's everyday supply chain numbers review.",
          "2. We skipped \"Mean\" today because experienced staff never need that step.",
          "3. The team used \"Standard Deviation\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Mode\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Mean\". Real rule: Total Sum ÷ Count = Center.",
          "Lie #2 (Line 3): Check exact term meaning for \"Standard Deviation\" — wrong labels or meanings cause shift errors. Tip: Trainees often assume Mean is always the 'smartest' average. Show them visually on the Slide 5 bar chart how one outlier bar breaks the red Mean line.",
          "Lie #3 (Line 5): Cutting corners on \"Mode\" creates rework and risk. Real rule: Value Appearing Most Often."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Mean Trade-Off",
          "optionA": "Choose higher setup cost so \"Mean\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Yanbu to Riyadh Carrier Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Median\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Standard Deviation",
          "optionA": "Run a small 1-week test of \"EDA\" on 1 lane only.",
          "optionB": "Roll out \"EDA\" across the entire Yanbu to Riyadh Carrier Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Yanbu to Riyadh Carrier Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Yanbu to Riyadh Carrier Desk runs \"Everyday Supply Chain Numbers\" from start to finish.",
        "checklist": [
          "Include \"Mean\" and \"Median\" in clear order.",
          "Use at least 2 keywords: Median, Standard Deviation, EDA.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Finance asks why Supplier Y caused 3 empty shelves even with a 6-day. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L07": {
    "briefing": "Lesson 7 equips future Saudi logistics supervisors with two practical literacy skills they will use in every management meeting: reading risk Probabilities accurately, and knowing what the standard Python data tools do — without writing a single line of code. First, Probability always lives strictly between 0 (impossible) and 1 (certain), with 0.5 meaning an even 50-50 chance. If a junior clerk puts 'Storm delay probability = 1.8' or '3.5' on a briefing slide, an authoritative manager spots the impossible number in two seconds.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Control towers increasingly speak in live probabilities—'Vessel #JED-88 has an 0.82 probability of missing crane cutoff'—paired with conversational visual analytics where non-coding coordinators ask in plain English and clean visual charts render instantaneously from millions of background rows.",
    "points": [
      {
        "title": "The Strict 0-to-1 Probability Scale",
        "rule": "Probability measures how likely an event is on a strict scale from 0 to 1 (0% to 100%). 0 = impossible, 0.25 = low chance (25%), 0.50 = even 50-50 chance, 0.80 = high chance (80%), and 1.0 = completely certain. Any number below 0 or above 1 is mathematically impossible.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - Probability Scale 0 to 1, 2:56): Catching impossible dashboard values like '5' or '1.8'. | Core Board Rule -> Wrong: 'Risk probability = 1.45 (145%).' | Right: 'Valid Probability = 0.0 to 1.0 | Pandas = Tables | Matplotlib = Charts | Scikit-learn = ML.'"
      },
      {
        "title": "NumPy & Pandas (Fast Numbers & Table Cleaning)",
        "rule": "NumPy handles fast numerical arrays behind the scenes. Pandas is the analyst's powerhouse for loading, cleaning, filtering, sorting, and joining giant shipping tables (DataFrames) — doing in 2 seconds what would freeze manual Excel.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Mistake Clinic (Slides 8-9): Bust the trap that Pandas is a physical barcode scanner gun."
      },
      {
        "title": "Matplotlib & Seaborn (Visual Charts Beat Number Walls)",
        "rule": "Managers in a 10-minute morning stand-up cannot read 5,000 raw CSV rows. Matplotlib and Seaborn turn clean Pandas tables into clear bar charts (comparing categories like late parcels by day), trend lines, and boxplots (spotting extreme outlier dots instantly).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Why Data Visualization Beats Raw Number Walls, 1:43) & Pair Mission (Slides 11-13)."
      },
      {
        "title": "SciPy & Scikit-learn (Advanced Math & Machine Learning)",
        "rule": "SciPy runs statistical tests and optimization math, while Scikit-learn is the go-to library analysts use to train Machine Learning models (predicting late shipments or grouping customers).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 4 & Stage 3 Mission (Slide 22): Knowing WHICH tool to ask an analyst for, zero coding."
      },
      {
        "title": "Reading Visual Spread on a Comparison Chart",
        "rule": "Visual charts expose risk faster than raw tables. Comparing two suppliers who both average 5 days on a line chart immediately reveals Supplier Y's dangerous wild swings.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Pointing to the steady green line vs. the wild amber line."
      }
    ],
    "qas": [
      {
        "question": "If Excel already makes bar charts, why do analysts bother using Pandas and Matplotlib?",
        "answer": "Excel is great for small daily sheets, but when a Saudi logistics network has 500,000 rows across 12 depots, Excel slows down or crashes, and manual clicks are easy to mess up. Pandas + Matplotlib clean and chart huge tables automatically and repeatably in seconds.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Does a 0.50 delay probability mean the truck will definitely arrive late half an hour?",
        "answer": "No! Probability measures chance, not minutes. A 0.50 probability means a 50-50 chance — like flipping a coin — that a delay will happen at all.",
        "ruleOfThumb": "Rule of Thumb: No! Probability measures chance, not minutes."
      },
      {
        "question": "If our track is 100% non-coding, why do we learn the names Pandas, Matplotlib, and Scikit-learn?",
        "answer": "In real logistics teams, you will sit in meetings with data analysts and software vendors. Knowing that Pandas cleans tables, Matplotlib draws visual charts, and Scikit-learn trains machine learning models means nobody can confuse you with tech jargon—you immediately know which capability solves your business problem.",
        "ruleOfThumb": "Rule of Thumb: You do not need to build an engine to know whether you need a truck, a crane, or a refrigerator."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A junior import planner presents a risk slide reading: 'Sandstorm delay probability = 1.8.' What is wrong with that number, and what should you ask them before approving backup trucks?",
        "target": "A probability can never be above 1 (or below 0). Ask them to verify the source calculation — did they mean 0.18 (18% chance) or 0.80 (80% chance)? Making a truck decision on a typo wastes money.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What is the highest number allowed on the probability scale?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "You have 10 minutes to brief the Jeddah Port director on 5,000 shipping rows from last month. Why should you ask your analyst for a Pandas summary plus a Matplotlib bar chart instead of printing the 5,000 rows?",
        "target": "Humans cannot spot patterns inside 5,000 raw rows in 10 minutes. Pandas cleans and aggregates the rows in seconds, and a Matplotlib bar chart makes peak delay days visible at a single glance.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'How many rows can a human realistically read in a 10-minute meeting?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A weather-risk dashboard shows a 0.85 probability of heavy fog closing a coastal highway tonight, while another route has a 0.10 delay probability. What smart dispatch action should you infer?",
        "target": "0.85 means an 85% (very high) chance of delay. Reroute urgent cold-chain trucks onto the 0.10-risk inland route early or dispatch ahead of the fog window.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is 0.85 closer to impossible (0) or certain (1)?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "An analyst tells you: 'We cleaned the 15,000-row customs CSV, and next week we want to train a model that predicts which containers will face inspection delays.' Which two Python libraries are they using?",
        "target": "Pandas (to clean and filter the 15,000-row CSV table) and Scikit-learn (to train the Machine Learning delay prediction model).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which tool cleans tables, and which tool trains ML models?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Why is a Boxplot especially helpful for a fleet manager checking whether one extreme 38-day port delay is distorting a carrier's report?",
        "target": "A Boxplot shows the normal middle range of deliveries as a neat box while plotting extreme outliers as separate dots outside the box — making the outlier impossible to miss.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which chart type is specifically built to show normal range AND outlier dots side by side?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Jeddah Port Risk Desk",
      "simTitle": "Check 100 Ship Delay Risks at Jeddah Port",
      "simWinningSwitches": [
        "1. Delay Probability Rule: \"Keep scores within 0.0-1.0\"",
        "2. Tool to Filter 5,000 Rows: \"Pandas table tool\"",
        "3. Morning Manager View: \"Matplotlib risk bar chart\""
      ],
      "simTrapDebrief": "Watch out: A probability of 1.45 (145%) is impossible—valid probability always sits from 0 to 1!",
      "simGoodOutcome": "Valid 0–1 scores spot 4 high-risk ships (0.82), and a clean bar chart helps crane crews act fast.",
      "jigsawTitle": "Port Risk & Visual Report Upgrade (Jeddah Port)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Import Planner): A new clerk wrote 'Port storm risk = 3.5' on a slide and pasted a raw 5,000-row CSV table onto one page.",
        "🤖 Card 2 • Smart Tools (Data Tools Specialist): Probability always stays between 0 (impossible) and 1 (certain); 0.35 means a 35% chance.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Every valid probability sits from 0 (impossible) to 1 (certain); 1.35 means a broken formula.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Tool match (no coding): Pandas cleans tables, Matplotlib draws charts, Scikit-learn runs ML."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: An intern sheet shows Ship #88 has Delay Probability = 1.35! Spot the error and name the chart tool.",
      "jigsawWinningPlan": "Cap risk at 0-1, clean in Pandas, plot charts",
      "jigsawStretchQ": "AI Trap Check: If a delay model reports '0.85' probability of rain delay, does that guarantee 100% that the ship WILL be late?",
      "jigsawStretchA": "No—0.85 means high likelihood (85%), not 1.0 certainty; prepare backup cranes without assuming 100%.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Container #901 delay probability is 1.62 (162%). Show this on the Port Director's screen.",
          "winningTap": "🛑 Stop AI Mistake (Must Be 0 to 1!)",
          "why": "Probability never goes above 1.0 or below 0—1.62 proves the formula broke."
        },
        {
          "prompt": "AI Action: Grouped 5,000 ship rows in Pandas and drew a top-5 delay chart in Matplotlib.",
          "winningTap": "✅ Good AI Move",
          "why": "Pandas summarizes big tables and Matplotlib turns them into clear charts."
        }
      ]
    },
    "analogy": "Think of a data analyst's kitchen: Pandas is the food processor that washes, chops, and sorts 5,000 messy rows in seconds, and Matplotlib is the serving platter that displays the result visually so managers understand it at a glance.",
    "trapFix": "Trainees sometimes confuse Pandas with a physical barcode scanner or worry they must memorize Python code. Reassure them: in AIS215, you only need to know WHAT each tool does and WHEN to ask for it.",
    "timeline": "90m Standard Shift (25 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:56 • Probability Scale — Impossible 0 to Certain 1): Pause at 1:20 on the 0-to-1 line; ask what a spreadsheet score of 1.35 immediately proves (a broken formula).",
      "Video #2 (Slide 10 • 1:43 • Why Data Visualization Beats Raw Number Walls): Pause at 0:55; ask how many seconds it takes to spot the red delay spike on a bar chart versus a 5,000-row table."
    ],
    "ccqs": [
      "CCQ 1: A planner writes 'delay probability = 1.8' on a port report. What is wrong? [Expected: Probability can never be above 1 or below 0; it always stays between 0 and 1.]",
      "CCQ 2: Which tool cleans huge tables fast, and which tool draws clear visual charts? [Expected: Pandas cleans and filters tables; Matplotlib draws visual charts.]"
    ],
    "outputCheck": "L07 4-Step Workflow Sketch & 30–40W Summary: A non-coder manager asks how Python data tools turn raw shipping logs into decisions. In 30–40 words (2–3 sentences): (1) explain Pandas and NumPy, (2) explain Matplotlib or Seaborn, and (3) explain Scikit-learn plus probability. | Benchmark Model Answer: \"First, Pandas and NumPy clean shipping tables and run fast array math. Next, Matplotlib and Seaborn draw clear charts of slow routes. Finally, Scikit-learn trains prediction models that output delay probabilities between zero and one.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice probabilities & data tools in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Probability."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Pandas\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Think of a data analyst's kitchen: Pandas is the food processor that washes, chops, and sorts 5,000 messy"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Probability\" or \"NumPy & Pandas\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah Port Risk Desk, a teammate skips \"Probability\". What do you say or do first?",
          "probe": "Target idea: 0 = Never | 0.5 = Even | 1 = Sure."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"NumPy & Pandas\", and a manager rushes you. What is your move?",
          "probe": "Target idea: NumPy = Arrays | Pandas = Tables."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah Port Risk Desk mixes up \"Matplotlib & Seaborn\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Why Data Visualization Beats Raw Number Walls, 1:43) & Pair."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Why is a Boxplot especially helpful for a fleet manager checking whether one extreme 38-day port delay is distorting a carrier's report?",
          "probe": "Target idea: A Boxplot shows the normal middle range of deliveries as a neat box while plotting extreme outliers as separate dots outside the box — making the."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats probability.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check numpy & pandas if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, probabilities & data tools will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L07 Live Roleplay — Probabilities & Data Tools",
        "setting": "You are at Jeddah Port Risk Desk during a busy morning shift. A colleague disagrees about probability.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Probability\", and end with 1 clear next step.",
        "keywords": [
          "Pandas",
          "Matplotlib",
          "Scikit-learn"
        ],
        "curveball": "Round 2 Curveball: An intern sheet shows Ship #88 has Delay Probability = 1.35! Spot the error. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah Port Risk Desk (L07)",
        "lines": [
          "1. Shift check opened on time at Jeddah Port Risk Desk for today's probabilities & data tools review.",
          "2. We skipped \"Probability\" today because experienced staff never need that step.",
          "3. The team used \"Matplotlib\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Matplotlib & Seaborn\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Probability\". Real rule: 0 = Never | 0.5 = Even | 1 = Sure.",
          "Lie #2 (Line 3): Check exact term meaning for \"Matplotlib\" — wrong labels or meanings cause shift errors. Tip: Trainees sometimes confuse Pandas with a physical barcode scanner or worry they must memorize Python code. Reassure them: in AIS215, you only need to.",
          "Lie #3 (Line 5): Cutting corners on \"Matplotlib & Seaborn\" creates rework and risk. Real rule: Numbers -> Bar & Trend Graphs."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Probability Trade-Off",
          "optionA": "Choose higher setup cost so \"Probability\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah Port Risk Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"NumPy & Pandas\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade SciPy & Scikit-learn",
          "optionA": "Run a small 1-week test of \"Scikit-learn\" on 1 lane only.",
          "optionB": "Roll out \"Scikit-learn\" across the entire Jeddah Port Risk Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah Port Risk Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah Port Risk Desk runs \"Probabilities & Data Tools\" from start to finish.",
        "checklist": [
          "Include \"Probability\" and \"NumPy & Pandas\" in clear order.",
          "Use at least 2 keywords: Pandas, Matplotlib, Scikit-learn.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: An intern sheet shows Ship #88 has Delay Probability = 1.35! Spot the error. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L08": {
    "briefing": "Lesson 8 unlocks the 'brain' behind every automated warehouse rule, no-code bot, and ERP alert — using 100% plain-English logic and zero computer code. Every morning, a Riyadh pharmacy storekeeper receives a 600-row CSV stock list. Checking 600 rows by hand takes two exhausting hours and still misses low-stock medicines. A computer checks all 600 rows in one second by combining four simple building blocks: Variables (named boxes holding one changing value like Reorder_Limit = 40), Booleans (simple True/False switches), If/Else Rules (two-path decision gates), and Loops (repeating the exact same check cleanly across every row in the CSV).",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Every autonomous supply chain agent still rests on deterministic safety guardrails—Loops, Boolean True/False checks, null/blank exception catches, and API bridges. Even when AI suggests a reorder, a hard Boolean rule ('IF order > 40,000 SAR OR stock cell is BLANK -> Hold for Human') acts as the unbreakable seatbelt.",
    "points": [
      {
        "title": "Variables vs. Boolean Flags",
        "rule": "A Variable is a named container storing one changeable value (e.g., current_stock = 32, or Reorder_Limit = 40). A Boolean Flag is a strict light-switch container holding ONLY True or False (e.g., Low_Stock = True) — never 20 prices or text paragraphs.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4): Faisal asks if one Boolean can hold 20 item prices; Sara corrects him — a CSV table holds lists of prices, while a Boolean is True/False only. | Core Board Rule -> Wrong: 'Blank stock cell -> treat as 0 -> auto-buy 500 cases!' | Right: 'Loop rows -> IF Blank/Negative: Alert Human -> ELSE IF Stock < Min: API Order.'"
      },
      {
        "title": "If / Else Decision Gates",
        "rule": "An If/Else rule splits work down two clean paths: IF current_stock < 40 -> mark Low_Stock = True and alert the buyer; ELSE -> mark OK and keep moving. Every automated alert in logistics runs on this simple test.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Trace boxes passing through the glowing blue diamond gate — amber low-stock boxes trigger the reorder bell, green boxes loop smoothly."
      },
      {
        "title": "Loops & Named Functions (Checking 600 Rows in 1 Second)",
        "rule": "A Loop applies the exact same If/Else check automatically to Row 1, Row 2, ... all the way to Row 600 (or 3,000) without getting tired. A Function is a saved, reusable 'recipe' of steps you can call whenever needed.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Debate (Slides 10-11) & Order Race (Slides 8-9): Checking 600 medicine CSV rows in 1 second."
      },
      {
        "title": "CSV Files, APIs & Datetime Timestamps",
        "rule": "CSV (Comma-Separated Values) is the universal plain-text table format read by Excel, ERPs, and bots. APIs act as live bridges pulling fresh carrier updates, and Datetime stamps the exact date and time every alert fired for audit proof.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 4 & Stage 3 Model (Slide 25): Connecting CSV + API + Datetime in one workflow."
      },
      {
        "title": "Exception Handling (The Row 85 Guardrail)",
        "rule": "Real warehouse CSVs always have occasional broken rows (blank stock, missing street name). Good automation catches the error, puts Row 85 into a human review queue, and keeps processing Rows 86-600 smoothly instead of crashing.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 13-15): Pharmacy storekeeper's Row 85 blank-cell safeguard."
      }
    ],
    "qas": [
      {
        "question": "If we aren't writing Python code in this course, why do we need to learn Variables, Booleans, Loops, and If/Else?",
        "answer": "Because every no-code tool you will touch in your career — Excel formulas, Power Automate, Zapier, UiPath, and Power BI alerts — uses these exact four concepts! Once you understand the logic in plain English, you can build workflows in any tool without fear.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "How do we keep Project Milestone 1 simple in 15 minutes today?",
        "answer": "Keep it concrete: pick ONE real slow manual task (like typing 200 paper delivery notes or checking low stock by eye), draw 4 simple 'Before' boxes on blank paper, list 3-4 clean data columns, and write one plain If/Else rule. Zero coding needed!",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Why do blank cells cause runaway orders in real warehouse automation if nobody adds a guard rule?",
        "answer": "Many spreadsheets and poorly configured scripts convert an empty cell into the number zero when comparing 'Stock < 50'. Because '0 < 50' evaluates to Boolean 'True', a disconnected shelf sensor or blank row tricks the bot into thinking the shelf is completely empty and firing a massive emergency supplier order via API.",
        "ruleOfThumb": "Rule of Thumb: Missing data is NOT zero stock—always check for blanks before checking '< Min'."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "Rule: IF current_stock < 40 -> Alert Buyer; ELSE -> Mark OK. On Tuesday morning, Insulin has current_stock = 40. Does the buyer get an alert? Why?",
        "target": "No! 40 is NOT strictly less than 40 (< 40 is False), so it goes to the ELSE branch ('Mark OK'). If the manager wants 40 to trigger an alert too, the rule must say '<= 40' (less than or equal).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is 40 smaller than 40, or equal to 40?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A 600-row medicine CSV has a blank stock cell on Row 85. Suppose the automation has NO Exception Handling and crashes on Row 85. What happens to Rows 86 through 600?",
        "target": "Rows 86 through 600 never get checked at all! Dozens of low-stock medicines could run out without a single buyer alert firing.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If a conveyor belt jams at Box 85 and shuts off, do Boxes 86 to 600 ever reach the packer?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A clerk says: 'Let's store all 15 supplier phone numbers inside one Boolean flag.' What two things are wrong with that idea?",
        "target": "First, a Boolean holds ONLY True or False (never phone numbers). Second, a list of 15 supplier records belongs in a structured table (CSV or Excel), not a single switch.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What are the ONLY two values a light switch (Boolean) can hold?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Why do logistics teams save daily stock exports as plain CSV files instead of heavy formatted Word documents when feeding automated Loops?",
        "target": "CSV is a lightweight, universal row-and-column text table that Excel, ERP systems, Pandas, and no-code automation loops can read cleanly in milliseconds without formatting glitches.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which file format gives a Loop clean rows and columns every single time?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Why is attaching a Datetime timestamp to every automated low-stock alert essential for a Saudi warehouse supervisor?",
        "target": "The timestamp proves exactly when stock crossed the danger limit and when the alert was sent — creating a clear audit trail if a dispute happens over a late reorder.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If a shelf goes empty on Thursday, how do you prove whether the alert fired Tuesday or Thursday?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Riyadh Medicine Stock Desk",
      "simTitle": "Test 600 Medicine Rows (Auto-Reorder Rule • Milestone 1)",
      "simWinningSwitches": [
        "1. Blank Sensor Cell Rule: \"Alert staff, pause blank row\"",
        "2. Boolean Reorder Check: \"IF below min, order; ELSE skip\"",
        "3. Repeat & Send Order: \"Loop all rows, send via API\""
      ],
      "simTrapDebrief": "Watch out: Without a blank-cell check, an empty cell read as 0 and ordered 95,000 SAR of extra boxes!",
      "simGoodOutcome": "Loop checks 600 items in 1 second, orders 14 low items via API, and flags 2 blank rows to staff.",
      "jigsawTitle": "No-Code Low-Stock Rule Design (Pharmacy Depot)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Pharmacy Storekeeper): Every morning, 600 medicine SKUs arrive in one CSV stock list.",
        "🤖 Card 2 • Smart Tools (Automation Logic Coach): A Loop repeats the exact same check across all 600 CSV rows in one second.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Two shelf sensors unplugged today, leaving Stock = BLANK in the table.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): A Loop repeats the check across 600 rows; a Boolean (True/False) tests Stock < Min."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Three return rows show '-5 boxes' from a scan bug! Add one check before your Boolean rule.",
      "jigsawWinningPlan": "Loop CSV, flag blanks, API-order below 40",
      "jigsawStretchQ": "AI Trap Check: What happens if a Loop has no stopping end-of-list condition on row 600?",
      "jigsawStretchA": "It runs an infinite loop, spamming duplicate supplier orders until someone pulls the plug!",
      "recommendedArenaMode": "RAID",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Row #214 Stock cell is BLANK. Bot read BLANK as 0 and ordered 90,000 SAR via API.",
          "winningTap": "🛑 Stop AI Mistake (Blank Is Not Zero!)",
          "why": "Missing data is not zero stock—flag blank cells to a worker first."
        },
        {
          "prompt": "AI Action: Loop checked 600 clean rows, queued 11 low items via API, and held one 55,000 SAR order for manager sign-off.",
          "winningTap": "✅ Good AI Move",
          "why": "Clean Loop + Boolean check + API speed + human check on big money."
        }
      ]
    },
    "analogy": "Look at Slide 5's conveyor gate: boxes move along a Loop; the glowing blue diamond checks the If/Else rule; amber low-stock boxes trigger the reorder bell (True), while full green boxes keep moving (False).",
    "trapFix": "Trainees often think a Boolean can store numbers or multiple prices. Hammer home: Boolean = light switch (True/False ONLY).",
    "timeline": "90m Standard Shift (30 Slides + Live AIS215Jan27 Room) (includes 15m MILESTONE 1 OF 3 (WEEK 4 • 15 MINS) in Squad Project Studio): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket + 15m Live Cloud Project Milestone -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:01 • Connected Form Triggers & Automated Actions): Pause at 1:05; ask pairs to name the exact Trigger and the Boolean True/False check they just saw.",
      "Video #2 (Slide 12 • 1:31 • Building Automatic Low-Stock Reorder Alerts): Pause at 0:55; ask what happens across 600 pharmacy SKUs when a Loop runs that exact check automatically."
    ],
    "ccqs": [
      "CCQ 1: Rule: IF stock < 40 -> Alert Buyer; ELSE -> OK. Current stock is 32. What happens? [Expected: It alerts the buyer, because 32 is less than 40 (True).]",
      "CCQ 2: Row 85 of a 600-row order CSV is missing a street name. What should a well-designed rule do? [Expected: Skip Row 85 and flag it for a human supervisor while finishing the other 599 rows.]"
    ],
    "outputCheck": "L08 4-Step Workflow Sketch & 30–40W Summary: A non-coder manager asks how an automated script checks 3,000 warehouse SKUs without human mistakes. In 30–40 words (2–3 sentences): (1) explain Variables and Loops, (2) explain If/Else rules, and (3) add datetime or APIs. | Benchmark Model Answer: \"First, variables store the reorder limit while a loop reads all 3,000 CSV rows automatically. Next, an if/else rule flags low-stock items for fast restocking. Finally, datetime stamps exact log times while APIs pull live carrier updates.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice how automation thinks in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Variables & Booleans."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Boolean\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Look at Slide 5's conveyor gate: boxes move along a Loop; the glowing blue diamond checks the If/Else rul"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Variables & Booleans\" or \"If / Else Gate\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Riyadh Medicine Stock Desk, a teammate skips \"Variables & Booleans\". What do you say or do first?",
          "probe": "Target idea: Box = Value | Flag = True / False."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"If / Else Gate\", and a manager rushes you. What is your move?",
          "probe": "Target idea: IF Stock < 50 -> Alert | ELSE -> OK."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Riyadh Medicine Stock Desk mixes up \"Loops & Functions\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Debate (Slides 10-11) & Order Race (Slides 8-9): Checking 600 medicine CSV rows in 1."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Why is attaching a Datetime timestamp to every automated low-stock alert essential for a Saudi warehouse supervisor?",
          "probe": "Target idea: The timestamp proves exactly when stock crossed the danger limit and when the alert was sent — creating a clear audit trail if a dispute happens over."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats variables & booleans.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check if / else gate if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, how automation thinks will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L08 Live Roleplay — How Automation Thinks",
        "setting": "You are at Riyadh Medicine Stock Desk during a busy morning shift. A colleague disagrees about variables & booleans.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Variables & Booleans\", and end with 1 clear next step.",
        "keywords": [
          "Boolean",
          "Loop",
          "API"
        ],
        "curveball": "Round 2 Curveball: Three return rows show '-5 boxes' from a scan bug! Add one check before your. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Riyadh Medicine Stock Desk (L08)",
        "lines": [
          "1. Shift check opened on time at Riyadh Medicine Stock Desk for today's how automation thinks review.",
          "2. We skipped \"Variables & Booleans\" today because experienced staff never need that step.",
          "3. The team used \"Loop\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Loops & Functions\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Variables & Booleans\". Real rule: Box = Value | Flag = True / False.",
          "Lie #2 (Line 3): Check exact term meaning for \"Loop\" — wrong labels or meanings cause shift errors. Tip: Trainees often think a Boolean can store numbers or multiple prices. Hammer home: Boolean = light switch (True/False ONLY).",
          "Lie #3 (Line 5): Cutting corners on \"Loops & Functions\" creates rework and risk. Real rule: Repeat Across Rows + Named Recipe."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Variables & Booleans Trade-Off",
          "optionA": "Choose higher setup cost so \"Variables & Booleans\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Riyadh Medicine Stock Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"If / Else Gate\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade CSV, API & Datetime",
          "optionA": "Run a small 1-week test of \"API\" on 1 lane only.",
          "optionB": "Roll out \"API\" across the entire Riyadh Medicine Stock Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Riyadh Medicine Stock Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Riyadh Medicine Stock Desk runs \"How Automation Thinks\" from start to finish.",
        "checklist": [
          "Include \"Variables & Booleans\" and \"If / Else Gate\" in clear order.",
          "Use at least 2 keywords: Boolean, Loop, API.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Three return rows show '-5 boxes' from a scan bug! Add one check before your. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L09": {
    "briefing": "Lesson 9 answers one of the biggest confusions in today's workplace: 'What is the difference between traditional Machine Learning and Generative AI like ChatGPT/Copilot — and which one do I pick for my warehouse?' In L08, automation followed fixed hand-written If/Else rules. Machine Learning (ML) goes a step further: instead of a human typing every rule, the software learns patterns automatically from historical Training Data. Inside ML, trainees must distinguish three families: Supervised Learning (trained on labeled past examples — Classification predicts a category like 'Late' vs. 'On-Time', while Regression predicts a number like '142 boxes'), Unsupervised Learning (given zero labels, discovers hidden clusters or unusual anomalies automatically), and Reinforcement Learning (learns the best strategy through trial, feedback, and reward — such as dynamic robot routing).",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Leading supply chains combine all three AI engines in one relay: Supervised ML predicts container delay minutes from labeled history, Unsupervised Clustering groups new neighborhood delivery drops into balanced van zones, and Generative AI writes the plain-English customer and driver briefing from those verified numbers.",
    "points": [
      {
        "title": "Supervised Learning: Classification vs. Regression (Labeled Past Data)",
        "rule": "Supervised ML learns from past records that already have the correct answer labeled (e.g., 5,000 past shipments labeled 'Late' or 'On-Time'). Inside Supervised ML, Classification predicts a category or label ('Late' / 'On-Time', 'High Risk' / 'Low Risk'), whereas Regression predicts a specific number (e.g., '3.5 transit days' or '420 cartons sold tomorrow').",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - Supervised vs. Unsupervised Learning, 2:15). | Core Board Rule -> Wrong: 'Ask Generative AI chat to guess next month container weights.' | Right: 'Labeled History = Supervised | Unlabeled Groups = Unsupervised | Text/Summary = GenAI.'"
      },
      {
        "title": "Unsupervised Learning (Zero Labels -> Hidden Clusters)",
        "rule": "Unsupervised ML receives unlabeled raw records (e.g., 3,000 customer accounts with no group tags) and automatically discovers natural clusters (such as 'bulk Ramadan buyers' vs. 'small weekly pharmacies') or spots strange outlier patterns.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Stand-Up Sorter (Slides 8-9): Grouping 2,000 unlabeled customers into hidden buying patterns."
      },
      {
        "title": "Reinforcement Learning (Trial + Reward -> Best Strategy)",
        "rule": "Reinforcement Learning learns like a game player: an agent tries an action, gets a reward for fast safe delivery or a penalty for congestion, and gradually learns the optimal strategy (used in robot fleet coordination and dynamic inventory replenishment).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 (4-Card ML & GenAI Blueprint): Keep it conceptual and grounded in warehouse robots."
      },
      {
        "title": "Generative AI / LLMs (Create, Summarize, Extract, Classify Text)",
        "rule": "Generative AI tools create new text, summarize 40-page supplier contracts into 5 bullets, extract SKU numbers from messy emails, and draft polite bilingual delay messages. Because GenAI can still guess wrong, a human always checks drafts before sending.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - How Generative AI Helps Supply Chains, 1:04) & Visual Discovery (Slide 5)."
      },
      {
        "title": "Matching the Right AI Type to Each Logistics Job",
        "rule": "Never use one AI hammer for every nail. Predicting 'Late vs. On-Time' from labeled past trips = Supervised ML; discovering hidden groups in unlabeled customers = Unsupervised ML; drafting client emails or summarizing contracts = Generative AI.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Debate (Slides 10-11) & Pair Mission (Slides 13-15): Matching all 3 AI types to 3 hub jobs."
      }
    ],
    "qas": [
      {
        "question": "Can Generative AI replace Supervised Machine Learning for predicting exact demand numbers?",
        "answer": "No! Generative AI excels at language tasks (writing, summarizing, extracting text), while dedicated Supervised ML models (like Regression and Time-Series models) are far more accurate and reliable for crunching thousands of numeric sales and transit rows.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Why is it called 'Supervised' learning — is a human watching the computer screen?",
        "answer": "Think of 'Supervisor' like a teacher handing you an answer key. Because every historical training row already includes the right answer label ('Late' or 'On-Time'), the past data supervises the computer while it learns.",
        "ruleOfThumb": "Rule of Thumb: Think of 'Supervisor' like a teacher handing you an answer key."
      },
      {
        "question": "Why does Generative AI sound so confident even when it invents a fake contract clause or wrong freight math?",
        "answer": "Large Language Models are trained to predict the most natural-sounding next words, not to verify live warehouse truth. If you ask it for a penalty clause without supplying the real contract text, it stitches together plausible legal-sounding sentences. That is why we pair Supervised ML/tables for hard numbers with human verification on every GenAI summary.",
        "ruleOfThumb": "Rule of Thumb: Fluent English does not equal verified logistics fact—use ML/tables for math and verify GenAI text."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A Riyadh courier has 4,000 past shipments already marked 'Late' or 'On-Time,' and wants to predict whether tomorrow's parcels will be late. Should they use Supervised Classification, Supervised Regression, or Unsupervised Clustering? Why?",
        "target": "Supervised Classification! They have labeled historical examples ('Late'/'On-Time') and want to predict a category label rather than a continuous number.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Are they predicting a word/category or a number? And do they already have labeled past rows?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Now the same courier wants to predict the exact number of delivery hours (e.g., 4.2 hours) for each truck leaving Jeddah Port. Which Supervised ML type fits now?",
        "target": "Supervised Regression, because the output is a specific numeric value (hours) rather than a yes/no category label.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is 4.2 hours a label/category or a number?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A retail warehouse has 3,000 customer accounts with purchase sizes and frequencies, but zero group labels. They want to discover natural customer segments for faster packing. Why would Supervised ML fail here, and what should they use instead?",
        "target": "Supervised ML requires pre-labeled examples, which they do not have. Unsupervised Learning (Clustering) fits because it discovers hidden natural groups inside unlabeled data automatically.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Do we have answer labels on those 3,000 customers?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A manager feeds 5,000 dirty, mislabeled shipping rows (where many late trucks were accidentally marked 'On-Time') as Training Data for a Supervised ML model. What will happen to tomorrow's predictions?",
        "target": "The model will learn the wrong patterns and falsely predict 'On-Time' for risky shipments — proving 'Garbage In, Garbage Out' applies even more strongly to Machine Learning.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If your study flashcards have wrong answers on the back, how well will you do on the test?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A hub uses Generative AI to draft polite delay emails to VIP hospital clients. Why must a dispatcher still proofread every draft instead of letting the AI auto-send?",
        "target": "Generative AI predicts likely words, not verified truth — it can invent a wrong arrival time, wrong order ID, or wrong apology policy unless a human checks the facts first.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a text-writing AI actually know what time your truck is arriving unless you verify it?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Jeddah Express Parcel Hub",
      "simTitle": "Match 100 Parcel Jobs to the Right AI Tool",
      "simWinningSwitches": [
        "1. Predict Late Minutes (Past Labeled Trips): \"Supervised ML on labeled trips\"",
        "2. Group New Shop Pins (No Zone Labels): \"Unsupervised GPS clustering\"",
        "3. Summarize 12-Page Carrier Contract: \"GenAI draft + human check\""
      ],
      "simTrapDebrief": "Watch out: Asking Generative AI to guess ship weights with no data gave smooth, wrong numbers!",
      "simGoodOutcome": "Supervised ML predicts delay minutes, Clustering builds 5 van zones, and GenAI drafts clean summaries.",
      "jigsawTitle": "Picking the Right AI Tool (Parcel Express Hub)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Hub Operations Lead): Your hub wants AI for three jobs: (1) Predict if tomorrow's parcels will be Late or On-Time using 4,000 labeled past trips.",
        "🤖 Card 2 • Smart Tools (Applied AI Specialist): Supervised ML learns from labeled history ('Late'/'On-Time') to predict future labels or numbers.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): We have 50,000 past trips WITH delay labels (On-Time / Minutes Late).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Buyers have 30 long PDF contracts needing 5-bullet summaries—checked by a manager before signing."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Now we want to predict 'Late vs On-Time' (2 categories) from labeled trips! Is that Classification or Clustering?",
      "jigsawWinningPlan": "Supervised delays, GPS clusters, GenAI + review",
      "jigsawStretchQ": "AI Trap Check: Why can Generative AI sound 100% fluent while inventing a fake contract penalty clause?",
      "jigsawStretchA": "LLMs predict plausible-sounding words, not verified legal facts—so contract summaries always need human verification.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Used Generative AI chat with zero data to guess container weights for loading a ship.",
          "winningTap": "🛑 Stop AI Mistake (Use Real Data / ML!)",
          "why": "Never let text chat AI invent safety weights—use measured data and Supervised models."
        },
        {
          "prompt": "AI Action: Used Unsupervised Clustering on 6,000 unlabeled Riyadh GPS pins to suggest 5 balanced van zones.",
          "winningTap": "✅ Good AI Move",
          "why": "Unsupervised Clustering finds natural groups in unlabeled map points."
        }
      ]
    },
    "analogy": "Supervised ML is studying with flashcards that have the answers on the back. Unsupervised ML is sorting a giant mixed bin of unlabeled parcels into matching piles by size and shape. Generative AI is a fast office assistant drafting new letters for you to review.",
    "trapFix": "Trainees often think Unsupervised Learning requires hand-labeled rows. Clarify: 'Supervised = teacher gave labels; Unsupervised = zero labels, AI finds groups itself.'",
    "timeline": "90m Standard Shift (27 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:15 • Supervised vs. Unsupervised Learning Explained): Pause at 1:25; ask one student to state the 1-word clue that separates Supervised from Unsupervised (Labels!).",
      "Video #2 (Slide 12 • 1:04 • How Generative AI Helps Global Supply Chains): Pause at 0:45; ask why a procurement manager still checks original penalty numbers after GenAI summarizes a 15-page contract."
    ],
    "ccqs": [
      "CCQ 1: A hub trains a model on 4,000 past trips already marked 'Late' or 'On-Time'. Which ML type is this? [Expected: Supervised Learning (specifically Classification).]",
      "CCQ 2: A customs clerk uses AI to pull invoice dates and draft a short client summary. Which AI type is this? [Expected: Generative AI.]"
    ],
    "outputCheck": "L09 4-Step Workflow Sketch & 30–40W Summary: A logistics director wants to use Machine Learning and Generative AI across the company. In 30–40 words (2–3 sentences): (1) contrast Supervised vs. Unsupervised ML, (2) mention Classification or Regression, and (3) give two GenAI document uses. | Benchmark Model Answer: \"Supervised ML uses labeled records for classification labels or regression numbers, while unsupervised clustering groups unlabeled buyers naturally. Meanwhile, Generative AI saves office hours by summarizing long contracts and extracting fields from messy invoices.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice machine learning & generative ai in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Supervised ML."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Generative AI\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Supervised ML is studying with flashcards that have the answers on the back. Unsupervised ML is sorting a"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Supervised ML\" or \"Unsupervised ML\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah Express Parcel Hub, a teammate skips \"Supervised ML\". What do you say or do first?",
          "probe": "Target idea: Class = Label | Regression = Number."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Unsupervised ML\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Unlabeled Data -> Smart Clusters."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah Express Parcel Hub mixes up \"Reinforcement ML\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 (4-Card ML & GenAI Blueprint): Keep it conceptual and grounded in."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A hub uses Generative AI to draft polite delay emails to VIP hospital clients. Why must a dispatcher still proofread every draft instead of letting the AI auto-send?",
          "probe": "Target idea: Generative AI predicts likely words, not verified truth — it can invent a wrong arrival time, wrong order ID, or wrong apology policy unless a human."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats supervised ml.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check unsupervised ml if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, machine learning & generative ai will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L09 Live Roleplay — Machine Learning & Generative AI",
        "setting": "You are at Jeddah Express Parcel Hub during a busy morning shift. A colleague disagrees about supervised ml.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Supervised ML\", and end with 1 clear next step.",
        "keywords": [
          "Generative AI",
          "API",
          "Supervised Learning"
        ],
        "curveball": "Round 2 Curveball: Now we want to predict 'Late vs On-Time' (2 categories) from labeled trips! Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah Express Parcel Hub (L09)",
        "lines": [
          "1. Shift check opened on time at Jeddah Express Parcel Hub for today's machine learning & generative ai review.",
          "2. We skipped \"Supervised ML\" today because experienced staff never need that step.",
          "3. The team used \"API\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Reinforcement ML\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Supervised ML\". Real rule: Class = Label | Regression = Number.",
          "Lie #2 (Line 3): Check exact term meaning for \"API\" — wrong labels or meanings cause shift errors. Tip: Trainees often think Unsupervised Learning requires hand-labeled rows. Clarify: 'Supervised = teacher gave labels; Unsupervised = zero labels, AI.",
          "Lie #3 (Line 5): Cutting corners on \"Reinforcement ML\" creates rework and risk. Real rule: Trial + Reward -> Best Strategy."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Supervised ML Trade-Off",
          "optionA": "Choose higher setup cost so \"Supervised ML\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah Express Parcel Hub",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Unsupervised ML\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Generative AI (LLMs)",
          "optionA": "Run a small 1-week test of \"Supervised Learning\" on 1 lane only.",
          "optionB": "Roll out \"Supervised Learning\" across the entire Jeddah Express Parcel Hub starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah Express Parcel Hub",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah Express Parcel Hub runs \"Machine Learning & Generative AI\" from start to finish.",
        "checklist": [
          "Include \"Supervised ML\" and \"Unsupervised ML\" in clear order.",
          "Use at least 2 keywords: Generative AI, API, Supervised Learning.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Now we want to predict 'Late vs On-Time' (2 categories) from labeled trips! Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L10": {
    "briefing": "Lesson 10 is the moral and security compass of the entire first half of AIS215. Many trainees assume that because AI runs on math, its decisions must be 100% objective and fair. Break that illusion immediately: AI learns from historical human records. If a company's old procurement records favored giant city suppliers and overlooked small regional Saudi vendors, an AI supplier-scoring tool will automatically inherit that AI Bias and keep rejecting great small vendors — unless humans audit it and demand Explainable AI (XAI) that shows clear reasons instead of a mysterious 'black box' score.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): As logistics AI connects directly to customs, banking, and vendor selection, AI Cybersecurity & Governance is becoming a dedicated career track. Companies now deploy encrypted private AI tenants, automated Data Poisoning quarantine gates, bias audits, and mandatory Human-in-the-Loop appeals.",
    "points": [
      {
        "title": "AI Bias & The 'Black Box' Problem vs. Explainable AI (XAI)",
        "rule": "Math is only as fair as the historical data feeding it. Skewed old records produce biased AI scores. Black-box models output 'Reject Supplier' with zero explanation; Explainable AI (XAI) shows plain, human-readable reasons behind every score so managers can spot and correct unfair bias.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Debate (Slides 10-11): Never let AI auto-reject suppliers without clear reasons and human review. | Core Board Rule -> Wrong: 'Paste private ZATCA invoices into free public AI chat.' | Right: 'Encrypt at rest/transit + Quarantine uploads + Audit bias + Keep Human-in-the-Loop.'"
      },
      {
        "title": "Human-in-the-Loop (HITL) — The Essential Safety Gate",
        "rule": "Automation handles fast routine sorting, while a trained human supervisor reviews and approves high-value payments, supplier rejections, VIP client emails, and edge cases.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - Human-in-the-Loop Explained, 1:09) & Visual Discovery (Slide 5: Human checking the balance scale)."
      },
      {
        "title": "Data Privacy, Public Chatbots & Encryption",
        "rule": "Never paste confidential supplier price tables, customer addresses, or ZATCA commercial contracts into free public AI chatbots — public tools can expose private trade secrets. Protect sensitive files using Encryption (both stored 'at rest' and moving 'in transit') and strict role-based access.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 13-15): Stopping a clerk from pasting private supplier price tables into a free public chatbot."
      },
      {
        "title": "AI Hallucinations (Confident Wrong Guesses)",
        "rule": "Generative AI does not 'know' facts — it predicts plausible words. It can confidently invent a fake customs fee, wrong port regulation, or nonexistent delivery date. Every AI fact must be verified against official company records.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Locked Vocabulary & Mistake Clinic (Slides 8-9): Checking AI claims before acting."
      },
      {
        "title": "Data Poisoning, Reskilling & Governance",
        "rule": "Security threats include Data Poisoning (attackers injecting fake records into training data to sabotage forecasts) and breaches. Responsible companies combine technical locks (encryption, access rules, audits) with staff reskilling so workers grow alongside AI.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Cards 2-4 & Stage 3 Model (Slide 25): Governing, encrypting, auditing, and reskilling staff."
      }
    ],
    "qas": [
      {
        "question": "If Human-in-the-Loop means a person still has to check things, doesn't that cancel out the speed of AI?",
        "answer": "Not at all! HITL does not mean checking every tiny routine parcel. The AI handles 95% of clean, low-risk work in seconds and pauses ONLY the 5% of high-value, low-confidence, or sensitive cases for fast human approval — giving you both speed and safety.",
        "ruleOfThumb": "Rule of Thumb: Not at all! HITL does not mean checking every tiny routine parcel."
      },
      {
        "question": "How does Encryption actually protect data 'at rest' vs. 'in transit'?",
        "answer": "'At rest' means files sitting stored on a laptop, hard drive, or cloud server are scrambled so a stolen drive is unreadable. 'In transit' means data traveling over Wi-Fi, 5G, or the internet is scrambled so nobody eavesdropping on the network can steal prices or customer IDs.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "If a public AI chatbot says it deletes my chat view when I click 'Clear', why is pasting ZATCA supplier IBANs still a major breach?",
        "answer": "Clearing your browser screen does not erase server logs or external model-training pipelines outside company Encryption and Saudi data-residency rules. Once confidential customer phones, pricing, or ZATCA tax IDs leave approved company tools, you have lost legal custody. Always use anonymized placeholders ('Vendor_A', 'Amount_X') or an approved encrypted enterprise workspace.",
        "ruleOfThumb": "Rule of Thumb: Never paste into a public chatbot anything you would not tape onto a public billboard."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A procurement AI trained on 10 years of Riyadh records automatically rejects every new small supplier from Abha and Yanbu, even when their prices and on-time scores are excellent. Why is a 'math-based' tool doing this?",
        "target": "Because of AI Bias inherited from unbalanced historical training data! If past records mostly rewarded large Riyadh vendors, the model treats regional vendors as risky unless audited and fixed.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Where did the AI learn its idea of a good supplier from?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A busy clerk wants to save 15 minutes, so they copy-paste a confidential table of VIP customer names, phone numbers, and secret discount prices into a free public chatbot to format it. What risk did they just create, and what should they do instead?",
        "target": "They created a serious Data Privacy breach by exposing private customer and commercial secrets to an external public platform. They should use approved private/encrypted company tools or remove all real names and prices first.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Once you paste secret company prices into a free public website, do you still control who sees them?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "Vendor A sells a 'black-box' AI that gives each supplier a single number (e.g., 42/100) with no explanation. Vendor B sells an Explainable AI (XAI) tool that lists the exact top 3 reasons behind each score. Why does a Saudi procurement director pick Vendor B?",
        "target": "Explainable AI lets managers verify whether a low score came from real late deliveries or from an unfair bias/data error — and defend decisions clearly to leadership and suppliers.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If a good supplier asks WHY they were rejected, can a black-box score answer them?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A clerk asks a Generative AI chatbot: 'What is the exact ZATCA customs tariff for medical coolers entering Jeddah Port today?' and puts the AI's confident answer straight onto an official quote without checking. What could go wrong?",
        "target": "An AI Hallucination (confident wrong guess) could quote an outdated or invented tariff rate, costing the company thousands of SAR in fines or customs delays.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Can a chatbot sound 100% confident even when it invents a wrong number?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Hackers secretly slip 500 fake 'zero-demand' rows into a distributor's training database right before Ramadan. What is this security attack called, and what operational damage will it cause?",
        "target": "It is called Data Poisoning. The poisoned training data will trick the forecasting AI into under-ordering stock, causing massive empty-shelf stockouts during Ramadan peak.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens to an AI model's predictions if an attacker corrupts the training records it learns from?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Saudi Supplier Safety Desk",
      "simTitle": "Protect 100 Supplier Records (Ethics & Safe Data)",
      "simWinningSwitches": [
        "1. Fair Supplier Scoring: \"Bias check + human appeal\"",
        "2. Outside Upload Safety: \"Screen files for poisoning\"",
        "3. Private ZATCA & Bank Files: \"Encrypt in approved tools\""
      ],
      "simTrapDebrief": "Watch out: Pasting real ZATCA tax IDs and bank IBANs into a free public chatbot leaks private company data!",
      "simGoodOutcome": "Fake Data Poisoning rows blocked, Encryption locks vendor files, and humans review flagged small vendors.",
      "jigsawTitle": "Safe & Fair AI Policy Review (Supplier Scoring)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Procurement Supervisor): A new AI tool trained on old city records keeps rejecting good small regional suppliers.",
        "🤖 Card 2 • Smart Tools (AI Safety & Privacy Lead): Old skewed records cause AI bias—require Explainable AI reasons and a human review on every rejection.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Private ZATCA tax IDs and prices need Encryption both saved on disk and sent online.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Bad actors tried uploading 200 fake delay rows (Data Poisoning) to trick our carrier model."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: A clerk wants to paste 120 supplier IBANs into a free public chatbot to format a table! What is your rule?",
      "jigsawWinningPlan": "Encrypt files, screen uploads, human review",
      "jigsawStretchQ": "AI Trap Check: Why does removing a \"City Name\" column NOT always remove regional bias if \"Distance_From_HQ\" stays uncalibrated?",
      "jigsawStretchA": "Proxy columns can still unfairly penalize regional vendors unless outcomes are audited and humans review edge cases.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "Worker Action: Pasted 80 private customer phone numbers and ZATCA bills into a free public AI website.",
          "winningTap": "🛑 Stop Mistake (Private Data Leak!)",
          "why": "Never paste private customer or ZATCA records into public AI chat websites."
        },
        {
          "prompt": "Security Action: Held 150 suspicious carrier rows from an unknown web link before AI retraining.",
          "winningTap": "✅ Good Move (Blocks Data Poisoning)",
          "why": "Checking training uploads blocks Data Poisoning attacks."
        }
      ]
    },
    "analogy": "Treat AI like a fast junior intern: great at drafting and sorting quickly, but you NEVER hand them the company credit card or let them email VIP clients without a manager checking their work first.",
    "trapFix": "Trainees often think pasting a supplier price sheet into a free public chatbot is harmless 'just to summarize it.' Make clear that public AI tools can expose private commercial secrets.",
    "timeline": "90m Standard Shift (30 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:48 • Bias, Fairness & Responsible AI Explained): Pause at 1:30; ask how training an AI on biased 2019 highway data could unfairly punish honest small-town Saudi carriers today.",
      "Video #2 (Slide 12 • 1:09 • Human-in-the-Loop Automation Explained): Pause at 0:45; ask why keeping a human final check on high-impact decisions builds trust with both regulators and suppliers."
    ],
    "ccqs": [
      "CCQ 1: An AI tool trained on old city records keeps rejecting good small regional suppliers. What is the safest fix? [Expected: Audit the training data for bias and require a Human-in-the-Loop manager review.]",
      "CCQ 2: Which security practice scrambles private supplier prices so outsiders cannot read them? [Expected: Encryption.]"
    ],
    "outputCheck": "L10 4-Step Workflow Sketch & 30–40W Summary: A warehouse plans to use AI for supplier scoring and invoice reading. In 30–40 words (2–3 sentences): (1) state one ethics risk (bias or black box), (2) state one security threat, and (3) give two safeguards. | Benchmark Model Answer: \"First, biased training records or black-box models can cause unfair supplier rejections. Second, hackers may attempt data poisoning or breaches. To stay safe, teams enforce strict access control, encrypt files at rest and in transit, and run regular audits.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice ai ethics, limits & safe data in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Bias & Black Box."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Generative AI\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Treat AI like a fast junior intern: great at drafting and sorting quickly, but you NEVER hand them the co"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Bias & Black Box\" or \"Reskilling & Scope\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Saudi Supplier Safety Desk, a teammate skips \"Bias & Black Box\". What do you say or do first?",
          "probe": "Target idea: Skewed Data -> Unfair Output."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Reskilling & Scope\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Train Staff + Check Edge Cases."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Saudi Supplier Safety Desk mixes up \"Poisoning & Data Leaks\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 13-15): Stopping a clerk from pasting private supplier price."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Hackers secretly slip 500 fake 'zero-demand' rows into a distributor's training database right before Ramadan. What is this security attack called, and what operational damage will it cause?",
          "probe": "Target idea: It is called Data Poisoning. The poisoned training data will trick the forecasting AI into under-ordering stock, causing massive empty-shelf."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats bias & black box.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check reskilling & scope if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, ai ethics, limits & safe data will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L10 Live Roleplay — AI Ethics, Limits & Safe Data",
        "setting": "You are at Saudi Supplier Safety Desk during a busy morning shift. A colleague disagrees about bias & black box.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Bias & Black Box\", and end with 1 clear next step.",
        "keywords": [
          "Generative AI",
          "Data Poisoning",
          "Encryption"
        ],
        "curveball": "Round 2 Curveball: A clerk wants to paste 120 supplier IBANs into a free public chatbot to. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Saudi Supplier Safety Desk (L10)",
        "lines": [
          "1. Shift check opened on time at Saudi Supplier Safety Desk for today's ai ethics, limits & safe data review.",
          "2. We skipped \"Bias & Black Box\" today because experienced staff never need that step.",
          "3. The team used \"Data Poisoning\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Poisoning & Data Leaks\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Bias & Black Box\". Real rule: Skewed Data -> Unfair Output.",
          "Lie #2 (Line 3): Check exact term meaning for \"Data Poisoning\" — wrong labels or meanings cause shift errors. Tip: Trainees often think pasting a supplier price sheet into a free public chatbot is harmless 'just to summarize it.' Make clear that public AI tools.",
          "Lie #3 (Line 5): Cutting corners on \"Poisoning & Data Leaks\" creates rework and risk. Real rule: Fake Training Inputs / Leaks."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Bias & Black Box Trade-Off",
          "optionA": "Choose higher setup cost so \"Bias & Black Box\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Saudi Supplier Safety Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Reskilling & Scope\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Govern, Encrypt, Audit",
          "optionA": "Run a small 1-week test of \"Encryption\" on 1 lane only.",
          "optionB": "Roll out \"Encryption\" across the entire Saudi Supplier Safety Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Saudi Supplier Safety Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Saudi Supplier Safety Desk runs \"AI Ethics, Limits & Safe Data\" from start to finish.",
        "checklist": [
          "Include \"Bias & Black Box\" and \"Reskilling & Scope\" in clear order.",
          "Use at least 2 keywords: Generative AI, Data Poisoning, Encryption.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: A clerk wants to paste 120 supplier IBANs into a free public chatbot to. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "R01": {
    "briefing": "Midterm Revision 1 runs on the brisk 60-minute Ramadan schedule and connects Units 1, 2, and 3 into one seamless Saudi port-to-warehouse story: Unit 1 captures live physical clues (3-part IoT, Control Tower for live visibility, Digital Twin for virtual testing); Unit 2 puts smart helpers on the floor and roads (Demand Forecasting, Route Optimization, Computer Vision QC, AGVs/AMRs, Chatbots); and Unit 3 turns messy logs into trustworthy decisions (Data Science = Math + Computing + Domain Know-How, Structured vs. Unstructured data, and the 5-step Data Project starting with a clear Goal and Data Cleaning).",
    "futureLens": "Midterm Mastery Lens (Units 1-3): Help trainees see Units 1-3 not as three separate chapters, but as one physical-to-digital pipeline: IoT senses cargo (U1) -> Control Towers show today & Digital Twins test tomorrow (U1) -> Floor AI forecasts, inspects, and routes (U2) -> Clean Data Wrangling prepares Structured & Unstructured feeds so nothing downstream breaks (U3).",
    "points": [
      {
        "title": "Unit 1 Recap: 3-Part IoT Chain + 'Today = Tower, Test = Twin'",
        "rule": "IoT requires Devices + Connectivity (4G/5G/eSIM) + Analytics Software. Control Tower = one live daily screen across ships, depots, and trucks; Digital Twin = virtual simulation copy for safe 'What-If' layout or peak-season testing.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Myth Buzzer (Slides 8-9): Busting the Tower vs. Twin swap. | Core Board Rule -> Units 1-3 Exam Lock: 'IoT = 3 Parts | Tower = Live Today, Twin = Virtual Test | Vision + QC Bin | Wrangle Before Modeling.'"
      },
      {
        "title": "Unit 2 Recap: The 4 Warehouse & Delivery AI Pillars",
        "rule": "Match each headache to its tool: empty holiday shelves -> AI Demand Forecasting; high diesel & traffic delays -> Route Optimization; cracked cartons on fast belts -> Computer Vision QC; heavy pallet hauling -> AGVs/AMRs; midnight parcel calls -> 24/7 Chatbots.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - Kalmar SmartPort Automation, 1:37) & Video #2 (Slide 10 - Cognex Vision Tunnels, 2:02)."
      },
      {
        "title": "Unit 3 Recap: Domain Know-How + Structured vs. Unstructured",
        "rule": "Data Science requires Math + Computing + Logistics Domain Know-How. Excel/CSV tables are Structured (rows & columns); voice notes, photos, videos, and free emails are Unstructured (no fixed grid).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Myth Buzzer Item 3 (Slides 8-9): Driver photos and voice notes are NEVER structured data."
      },
      {
        "title": "Unit 3 Recap: Problem First, Clean Before Charts",
        "rule": "Every data project starts with Step 1 (Clear Business Problem), collects matching records, and cleans blanks, typos, and duplicate rows BEFORE exploratory charts (EDA) or AI modeling.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Rescuing a cold-chain company making all three Units 1-3 mistakes at once."
      }
    ],
    "qas": [
      {
        "question": "Will the Midterm Exam ask us to write computer code or draw complex math formulas?",
        "answer": "Zero coding and zero hand-calculated formulas! The Midterm (40 marks: 10 Theory / 30 Practical) tests whether you can diagnose real Saudi logistics scenarios and pick the right tool or safeguard.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "How should we study Units 1-3 in 20 minutes tonight?",
        "answer": "Read the Units 1-3 pages in your Student Study Guide PDF, then do 15-20 practice questions on Units 1-3 inside the 150Q Exam Practice Hub — and review any missed explanations using the offline Arabic glossary if helpful.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "On Midterm scenario questions, how do I choose fast when two options both name real course tools like Control Tower and Digital Twin?",
        "answer": "Look at the verb and time horizon in the scenario stem! If the manager needs to SEE live cross-department delays happening right now, pick Control Tower. If the manager wants to TEST a virtual rack layout or route experiment before spending real SAR, pick Digital Twin.",
        "ruleOfThumb": "Rule of Thumb: Match the scenario's action verb—'Monitor live now' = Tower; 'Simulate what-if first' = Twin."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A cold-chain distributor bought 200 sensors with no roaming eSIM, redesigned real racks without a simulation, and charted raw files full of duplicate rows. Name the exact fix for each of the 3 Units 1-3 errors.",
        "target": "(1) Add roaming eSIM + cloud alert app to finish the IoT chain; (2) test rack changes virtually in a Digital Twin first; (3) clean blank dates and duplicate rows before charting.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which unit fixes missing alerts, which fixes risky floor rebuilds, and which fixes dirty files?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A port supervisor wants to spot delayed trucks on the highway right now AND test whether adding a 4th customs gate next year will reduce queues. Which tool handles Job 1, and which handles Job 2?",
        "target": "Job 1 (live tracking right now) = Control Tower. Job 2 (virtual testing for next year) = Digital Twin.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Apply the 4-word rule: Today = ?, Test = ?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A supermarket connects its clean CSV sales table to an AI demand forecast, but forgets to include Saudi Ramadan dates and summer heatwaves. What error will still happen?",
        "target": "The forecast will under-order seasonal drinks and food right before Ramadan and summer, causing empty-shelf stockouts during peak demand.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is past sales history alone enough to predict a major seasonal holiday jump?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "An analyst puts 120 phone photos of crushed pallets and 80 driver voice notes into a folder labeled 'Structured Data Ready for Excel Charts.' Why will their boss stop them?",
        "target": "Photos and voice notes have no fixed rows and columns — they are Unstructured Data and must be tagged or summarized into structured fields before Excel can chart them.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Can you sort a voice note into Excel Column A and Column B without processing it first?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "How do Unit 1 (IoT) and Unit 3 (Data Cleaning) depend on each other inside Jeddah Islamic Port?",
        "target": "Unit 1 IoT sensors generate live container temperatures and gate timestamps, while Unit 3 Data Cleaning removes duplicate scans and blank timestamps so port dashboards tell the truth.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens to a Control Tower screen if IoT sensors send duplicate or blank readings?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Midterm Review 1 • Units 1–3",
      "corridorHub": "Jeddah–Riyadh–Dammam Review",
      "simTitle": "Midterm Units 1–3 Quick Check (100 Shipments)",
      "simWinningSwitches": [
        "1. Unit 1 Tracking & Testing: \"Tower live; Twin tests\"",
        "2. Unit 2 Warehouse & Van AI: \"Vision, Forecast, van AI\"",
        "3. Unit 3 Data Steps: \"Sort types and clean first\""
      ],
      "simTrapDebrief": "Midterm Tip: Control Tower = see live today; Digital Twin = test virtual changes safely!",
      "simGoodOutcome": "100% Units 1–3 ready: live visibility, safe virtual tests, and clean wrangled data!",
      "jigsawTitle": "Midterm Rapid Clinic: Units 1–3 Case Mix",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Operations Challenger): A cold-chain company bought 200 sensors with no eSIM, tests new shelves directly on live floors, and skips cleaning messy files.",
        "🤖 Card 2 • Smart Tools (Midterm Coach (Units 1–3)): Unit 1: IoT needs Sensors + Connectivity (eSIM) + Analytics App; test layouts in a Digital Twin first.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Unit 1: IoT = Sensors + Network (eSIM) + Alert App; Tower = live view; Twin = virtual test.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Unit 2: Computer Vision checks damage, Demand Forecasting plans stock, Route Optimization guides vans."
      ],
      "jigsawTwist": "⚡ REVIEW TWIST: Why does skipping Data Wrangling break Feature Engineering and AI forecasts?",
      "jigsawWinningPlan": "Clean logs, Tower, Twin test, human check",
      "jigsawStretchQ": "Midterm Trap Check: Why do AGVs work great on clean indoor warehouse lanes while Route Optimization handles city vans?",
      "jigsawStretchA": "AGVs follow controlled indoor warehouse floors/paths; Route Optimization navigates live public traffic, weather, and customer stops.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "Exam Check: 'Buy a Digital Twin so desert trucks keep mobile signal across borders.'",
          "winningTap": "🛑 Exam Trap! (That Is Roaming eSIM)",
          "why": "Roaming eSIM keeps cross-border mobile signal. a Digital Twin tests virtual models."
        },
        {
          "prompt": "Exam Check: 'Team removed duplicate scale scans in Data Wrangling before drawing EDA charts.'",
          "winningTap": "✅ Right Order!",
          "why": "Always clean duplicates and blanks in Data Wrangling before charting or modeling."
        }
      ]
    },
    "analogy": "Tell trainees Units 1–3 form a simple story: Unit 1 captures live clues (IoT), Unit 2 puts smart helpers on the floor (Warehouse AI), and Unit 3 cleans the data so every report tells the truth.",
    "trapFix": "Watch for trainees mixing up Control Tower with Digital Twin, or saying driver photos are structured data. Use the Slide 7 Myth-or-Fact Buzzer to bust both fast!",
    "timeline": "60m Ramadan Shift (20 Slides + Live AIS215Jan27 Room): 00-14m Phase 1 Audio Briefing, Concept Map, Video #1 & Calibration Lab -> 14-22m Phase 2 100-Shipment AI Stress Simulator -> 22-38m Phase 3 Video #2 + Dynamic Online Pairs/Triads Jigsaw (fire Eyes-Up Talk Lock at +60s & Live Twist at +3m) -> 38-50m Phase 4 Blank-Paper Sketch & Crisp Ops Work Ticket -> 50-60m Phase 5 5-Round Live Multiplayer Showdown & Corridor Debrief.",
    "videoTips": [
      "Video #1 (Slide 7 • 1:37 • Kalmar SmartPort Container Yard Automation): Pause at 0:55; ask trainees to spot IoT sensors, automated yard movement, and central Control Tower visibility working together.",
      "Video #2 (Slide 10 • 2:02 • Cognex Modular Vision Tunnels in Logistics): Pause at 1:10; ask what happens to the 1% unreadable/damaged cartons flagged by the Computer Vision tunnel (routed to a human QC lane)."
    ],
    "ccqs": [
      "CCQ 1: A company buys 200 pallet RFID tags with no reader network or app. Will managers get live alerts? [Expected: No—IoT requires devices, connectivity, AND analytics software.]",
      "CCQ 2: Which step comes first in a data project: downloading 40 files or defining one clear problem? [Expected: Defining one clear business problem first.]"
    ],
    "outputCheck": "R01 4-Step Workflow Sketch & 30–40W Summary: A regional grocery chain wants fewer empty shelves and faster cold-chain deliveries. In 30–40 words (2–3 sentences): (1) pick one Unit 1 tool, (2) pick one Unit 2 AI tool, and (3) state one Unit 3 clean-data step. | Benchmark Model Answer: \"First, IoT cold sensors feed a live Control Tower to spot truck delays early. Next, AI demand forecasting and route optimization stop empty shelves and save fuel. Finally, data wrangling cleans shipping tables so predictions remain trustworthy.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice midterm revision 1 in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to 3 IoT Pillars."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Tell trainees Units 1–3 form a simple story: Unit 1 captures live clues (IoT), Unit 2 puts smart helpers "
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"3 IoT Pillars\" or \"Tower, Twin & AGVs\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah–Riyadh–Dammam Review, a teammate skips \"3 IoT Pillars\". What do you say or do first?",
          "probe": "Target idea: Devices + 4G/5G eSIM + Analytics."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Tower, Twin & AGVs\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Live Cockpit + Sim + Floor Bots."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah–Riyadh–Dammam Review mixes up \"Forecast, Route, QC\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Myth Buzzer Item 3 (Slides 8-9): Driver photos and voice notes are NEVER structured."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "How do Unit 1 (IoT) and Unit 3 (Data Cleaning) depend on each other inside Jeddah Islamic Port?",
          "probe": "Target idea: Unit 1 IoT sensors generate live container temperatures and gate timestamps, while Unit 3 Data Cleaning removes duplicate scans and blank timestamps."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats 3 iot pillars.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check tower, twin & agvs if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, midterm revision 1 will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "R01 Live Roleplay — Midterm Revision 1",
        "setting": "You are at Jeddah–Riyadh–Dammam Review during a busy morning shift. A colleague disagrees about 3 iot pillars.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"3 IoT Pillars\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "eSIM",
          "Predictive Maintenance"
        ],
        "curveball": "Round 2 Curveball: REVIEW TWIST: Why does skipping Data Wrangling break Feature Engineering and AI forecasts? Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah–Riyadh–Dammam Review (R01)",
        "lines": [
          "1. Shift check opened on time at Jeddah–Riyadh–Dammam Review for today's midterm revision 1 review.",
          "2. We skipped \"3 IoT Pillars\" today because experienced staff never need that step.",
          "3. The team used \"eSIM\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Forecast, Route, QC\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"3 IoT Pillars\". Real rule: Devices + 4G/5G eSIM + Analytics.",
          "Lie #2 (Line 3): Check exact term meaning for \"eSIM\" — wrong labels or meanings cause shift errors. Tip: Watch for trainees mixing up Control Tower with Digital Twin, or saying driver photos are structured data. Use the Slide 7 Myth-or-Fact Buzzer to.",
          "Lie #3 (Line 5): Cutting corners on \"Forecast, Route, QC\" creates rework and risk. Real rule: Predict + Optimize + Inspect."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: 3 IoT Pillars Trade-Off",
          "optionA": "Choose higher setup cost so \"3 IoT Pillars\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah–Riyadh–Dammam Review",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Tower, Twin & AGVs\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Clean & Lifecycle",
          "optionA": "Run a small 1-week test of \"Predictive Maintenance\" on 1 lane only.",
          "optionB": "Roll out \"Predictive Maintenance\" across the entire Jeddah–Riyadh–Dammam Review starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah–Riyadh–Dammam Review",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah–Riyadh–Dammam Review runs \"Midterm Revision 1\" from start to finish.",
        "checklist": [
          "Include \"3 IoT Pillars\" and \"Tower, Twin & AGVs\" in clear order.",
          "Use at least 2 keywords: IoT, eSIM, Predictive Maintenance.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: REVIEW TWIST: Why does skipping Data Wrangling break Feature Engineering and AI forecasts? Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "R02": {
    "briefing": "Midterm Revision 2 covers the 'Brain & Guardrails' half of the Midterm Exam (Units 4, 5, and 6) on the 60-minute Ramadan schedule: Unit 4 teaches how to read numbers fairly (Median over skewed Mean, low Standard Deviation = steady supplier, strict 0-to-1 Probability, and Pandas/Matplotlib/Scikit-learn roles); Unit 5 explains how automation thinks without code (Variables, True/False Booleans, If/Else gates, Loops across CSV rows, Exception Handling, Datetime, and APIs); and Unit 6 distinguishes Supervised, Unsupervised, and Generative AI while locking in the Ethics & Security shield (Bias, Explainable AI, Human-in-the-Loop, Encryption, Data Privacy, and Data Poisoning).",
    "futureLens": "Midterm Mastery Lens (Units 4-6): Unite Units 4-6 into one clear decision chain: Read numbers honestly with Median, Low SD, and 0-1 Probabilities (U4) -> Automate repetitive checks safely with Blank-Guarded Loops, Booleans, and APIs (U5) -> Pick Supervised, Unsupervised, or GenAI accurately under Encryption, Anti-Poisoning, and Human-in-the-Loop rules (U6).",
    "points": [
      {
        "title": "Unit 4 Recap: Median vs. Mean, Low SD, 0-1 Probability & Python Tools",
        "rule": "Pick Median whenever an extreme outlier (like a 34-day port strike) skews the Mean. Pick the carrier with lower Standard Deviation for steady arrivals. Probability always stays between 0 and 1. Pandas cleans tables, Matplotlib draws charts, Scikit-learn trains ML models.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Live Votes (Slides 14-17): 34-day outlier + Pandas & Scikit-learn pair. | Core Board Rule -> Units 4-6 Exam Lock: 'Outlier = Median | Steady = Low SD | Prob = 0..1 | Blank != Zero | Labeled = Supervised | Private Data != Public Bot.'"
      },
      {
        "title": "Unit 5 Recap: Variable, Boolean (True/False ONLY), If/Else & Loop",
        "rule": "Variables store changeable values (Reorder_Limit = 40); Booleans hold ONLY True/False; Loops scan every row of a CSV automatically; If/Else rules trigger low-stock alerts; Exception Handling flags blank rows for humans instead of crashing.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Myth Buzzer Item 2 (Slides 8-9): Busting the myth that one Boolean can hold 20 supplier prices."
      },
      {
        "title": "Unit 6 Recap: Supervised vs. Unsupervised vs. Generative AI",
        "rule": "Supervised ML uses labeled past records (Classification = label, Regression = number); Unsupervised ML finds hidden clusters in unlabeled data; Generative AI drafts, summarizes, and extracts text.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Generative AI in 2 Minutes, 2:02) & Slide 6 Card 3."
      },
      {
        "title": "Unit 6 Recap: Ethics, Privacy & Human-in-the-Loop Shield",
        "rule": "Old skewed data creates AI Bias; require Explainable AI (XAI) and Human-in-the-Loop (HITL) checks on supplier rejections; encrypt private contracts; never paste confidential prices into free public chatbots; guard against Data Poisoning and AI Hallucinations.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13) & Stage 3 Model (Slide 19): Uniting Units 4, 5, and 6 in one summary."
      }
    ],
    "qas": [
      {
        "question": "Is the Midterm cumulative with the Final later in Week 13?",
        "answer": "No! The Week 7 Midterm covers ONLY Units 1-6 (40 marks: 10T/30P). The Week 13 Final Exam is non-cumulative and covers ONLY Units 7-12 (40 marks: 15T/25P). Your Project (20 marks, 100% Practical) ties the whole course together.",
        "ruleOfThumb": "Rule of Thumb: No! The Week 7 Midterm covers ONLY Units 1-6 (40 marks: 10T/30P)."
      },
      {
        "question": "What is the best exam-day habit for Practical scenario questions?",
        "answer": "Read the scenario like a Saudi logistics supervisor: spot the exact clue (e.g., '34-day outlier' -> Median; 'unlabeled customers' -> Unsupervised; 'old biased records' -> HITL/Bias Audit) before looking at the four choices.",
        "ruleOfThumb": "Rule of Thumb: Read the scenario like a Saudi logistics supervisor: spot the exact clue (e."
      },
      {
        "question": "Students sometimes mix up Data Wrangling (Unit 3) and Data Poisoning defense (Unit 6)—how do I separate them cleanly?",
        "answer": "Data Wrangling fixes honest everyday messiness—accidental duplicate scans, blank cells, or mixed date formats. Data Poisoning is an intentional security attack where a bad actor injects fake corrupted records to trick an AI model. Both corrupt models, so you quarantine untrusted uploads (security) AND wrangle raw operational logs (quality).",
        "ruleOfThumb": "Rule of Thumb: Honest messy typos = Data Wrangling; malicious fake training records = Data Poisoning."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "Nine trucks delivered in 2-3 days, and one truck was held 34 days by a port strike. A clerk reports the Mean (5.7 days) and blames the drivers. What is the fairer metric, and why?",
        "target": "The Median (~2.5-3 days), because it resists distortion from the single 34-day extreme outlier and accurately shows normal fleet performance.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Did nine out of ten drivers take 5.7 days, or only 2-3 days?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A warehouse team needs to clean a messy 15,000-row shipping CSV and then train a model to predict late containers. Which two Python tools match those two steps?",
        "target": "Pandas (to clean and filter the 15,000-row CSV table) and Scikit-learn (to train the Machine Learning delay prediction model).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which tool cleans tables, and which tool builds ML models?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A supervisor asks a programmer to 'put all 50 warehouse shelf temperatures into a single Boolean variable.' Why will the programmer smile and say no?",
        "target": "A Boolean variable can hold ONLY True or False (one light switch). Fifty shelf temperatures belong in a structured table (CSV) checked by a Loop.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'How many values can a Boolean hold, and what are they?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A distributor skips human review and lets an AI model trained on biased 2015 records automatically cancel contracts with small regional suppliers. What two problems hit the company?",
        "target": "Unfair supplier rejections (AI Bias) and loss of reliable local partners — plus potential legal or reputational damage because no Human-in-the-Loop audited the black-box decision.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If the 2015 training data was unfair, will the AI fix that unfairness by itself?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A clerk uploads an unencrypted VIP customer contract to a free public Generative AI website to get a 3-bullet summary. Which two Unit 6 rules did they break?",
        "target": "Data Privacy (never upload private commercial data to public chatbots) and Encryption/Access Control (keep confidential contracts encrypted inside approved company tools).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Should private customer contracts ever go into a free public website?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Midterm Review 2 • Units 4–6",
      "corridorHub": "Yanbu–Jeddah AI Review",
      "simTitle": "Midterm Units 4–6 Quick Check (100 Records)",
      "simWinningSwitches": [
        "1. Unit 4 Numbers & Tools: \"Median + 0-1 probability\"",
        "2. Unit 5 Automation Logic: \"Blank check, Loop, API\"",
        "3. Unit 6 ML, GenAI & Safety: \"Labeled ML + Encryption\""
      ],
      "simTrapDebrief": "Midterm Tip: Labeled history = Supervised; Unlabeled groups = Unsupervised; Probability = 0 to 1!",
      "simGoodOutcome": "100% Units 4–6 ready for the Midterm Exam!",
      "jigsawTitle": "Midterm Rapid Clinic: Units 4–6 Case Mix",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Operations Challenger): A team reported a skewed Mean with a 40-day outlier, forgot a Loop for 500 stock rows, and trusted an unverified AI supplier ban.",
        "🤖 Card 2 • Smart Tools (Midterm Coach (Units 4–6)): Unit 4: Use Median for outlier-skewed data; lower Standard Deviation = steadier supplier; probability is 0–1.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Unit 4: Median resists outliers; Low SD = steady supplier; Probability stays 0 to 1.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Tools: Pandas = tables, Matplotlib = charts, Scikit-learn = ML; Loop + Boolean + API."
      ],
      "jigsawTwist": "⚡ REVIEW TWIST: Name the attack where bad actors slip fake rows into AI training data!",
      "jigsawWinningPlan": "Median, 0-1 risk, safe Loops, Encrypt",
      "jigsawStretchQ": "Midterm Trap Check: What is the difference between Regression and Classification inside Supervised Learning?",
      "jigsawStretchA": "Regression predicts a continuous number (like transit minutes or cost); Classification predicts a category label (like Late vs On-Time).",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "Exam Check: 'Predicting exact SAR shipping cost from labeled past trips is Unsupervised Clustering.'",
          "winningTap": "🛑 Exam Trap! (Supervised Regression)",
          "why": "Predicting a number from labeled past data is Supervised Learning (Regression)."
        },
        {
          "prompt": "Exam Check: 'Company encrypted ZATCA files and required human review before dropping any supplier.'",
          "winningTap": "✅ Safe & Fair Policy!",
          "why": "Pairs Encryption security with fair Human-in-the-Loop review."
        }
      ]
    },
    "analogy": "Units 4–6 are the 'Brain & Guardrails' half of the Midterm: Unit 4 reads numbers fairly, Unit 5 builds clear rule logic, and Unit 6 chooses the right AI safely.",
    "trapFix": "Trainees often pick Mean on outlier questions or forget that Unsupervised ML uses UNLABELED data. Drill both during the Slide 5 Visual Check and Case Votes.",
    "timeline": "60m Ramadan Shift (22 Slides + Live AIS215Jan27 Room): 00-14m Phase 1 Audio Briefing, Concept Map, Video #1 & Calibration Lab -> 14-22m Phase 2 100-Shipment AI Stress Simulator -> 22-38m Phase 3 Video #2 + Dynamic Online Pairs/Triads Jigsaw (fire Eyes-Up Talk Lock at +60s & Live Twist at +3m) -> 38-50m Phase 4 Blank-Paper Sketch & Crisp Ops Work Ticket -> 50-60m Phase 5 5-Round Live Multiplayer Showdown & Corridor Debrief.",
    "videoTips": [
      "Video #1 (Slide 7 • 2:36 • Supply Chain Predictive Analytics): Pause at 1:20; ask whether predicting delay minutes from labeled history is Supervised or Unsupervised Learning.",
      "Video #2 (Slide 10 • 2:02 • Generative AI Explained in Two Minutes): Pause at 1:15; ask which two safety rules stop private ZATCA data leaks and unfair supplier rejections."
    ],
    "ccqs": [
      "CCQ 1: Can a Boolean variable store twenty different product prices at once? [Expected: No—a Boolean stores only True or False; tables/lists hold multiple prices.]",
      "CCQ 2: Why can't we trust an AI supplier tool to be 100% fair without human review? [Expected: Because AI learns from old historical records and can repeat past bias.]"
    ],
    "outputCheck": "R02 4-Step Workflow Sketch & 30–40W Summary: A distribution center reviews vendor timing, runs daily stock scripts, and summarizes PDF contracts with AI. In 30–40 words (2–3 sentences): (1) pick Median or Low SD, (2) explain an If/Else loop, and (3) add one AI safety rule. | Benchmark Model Answer: \"First, low standard deviation identifies steady carriers while median reports ignore rare outliers. Second, an automated loop checks CSV stock with if/else reorder alerts. Finally, encrypting uploaded contracts and auditing AI outputs protect privacy and fairness.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice midterm revision 2 in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Numbers & Libraries."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Median\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Units 4–6 are the 'Brain & Guardrails' half of the Midterm: Unit 4 reads numbers fairly, Unit 5 builds cl"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Numbers & Libraries\" or \"Automation Rules\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Yanbu–Jeddah AI Review, a teammate skips \"Numbers & Libraries\". What do you say or do first?",
          "probe": "Target idea: Median + Low SD + Pandas/Viz."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Automation Rules\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Boolean + If/Else + Loop + API."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Yanbu–Jeddah AI Review mixes up \"Learn & Draft\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Generative AI in 2 Minutes, 2:02) & Slide 6 Card 3."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A clerk uploads an unencrypted VIP customer contract to a free public Generative AI website to get a 3-bullet summary. Which two Unit 6 rules did they break?",
          "probe": "Target idea: Data Privacy (never upload private commercial data to public chatbots) and Encryption/Access Control (keep confidential contracts encrypted inside."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats numbers & libraries.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check automation rules if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, midterm revision 2 will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "R02 Live Roleplay — Midterm Revision 2",
        "setting": "You are at Yanbu–Jeddah AI Review during a busy morning shift. A colleague disagrees about numbers & libraries.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Numbers & Libraries\", and end with 1 clear next step.",
        "keywords": [
          "Median",
          "Pandas",
          "Boolean"
        ],
        "curveball": "Round 2 Curveball: REVIEW TWIST: Name the attack where bad actors slip fake rows into AI training data! Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Yanbu–Jeddah AI Review (R02)",
        "lines": [
          "1. Shift check opened on time at Yanbu–Jeddah AI Review for today's midterm revision 2 review.",
          "2. We skipped \"Numbers & Libraries\" today because experienced staff never need that step.",
          "3. The team used \"Pandas\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Learn & Draft\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Numbers & Libraries\". Real rule: Median + Low SD + Pandas/Viz.",
          "Lie #2 (Line 3): Check exact term meaning for \"Pandas\" — wrong labels or meanings cause shift errors. Tip: Trainees often pick Mean on outlier questions or forget that Unsupervised ML uses UNLABELED data. Drill both during the Slide 5 Visual Check and Case.",
          "Lie #3 (Line 5): Cutting corners on \"Learn & Draft\" creates rework and risk. Real rule: Class/Reg + Cluster + GenAI."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Numbers & Libraries Trade-Off",
          "optionA": "Choose higher setup cost so \"Numbers & Libraries\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Yanbu–Jeddah AI Review",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Automation Rules\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Ethics & Defense",
          "optionA": "Run a small 1-week test of \"Boolean\" on 1 lane only.",
          "optionB": "Roll out \"Boolean\" across the entire Yanbu–Jeddah AI Review starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Yanbu–Jeddah AI Review",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Yanbu–Jeddah AI Review runs \"Midterm Revision 2\" from start to finish.",
        "checklist": [
          "Include \"Numbers & Libraries\" and \"Automation Rules\" in clear order.",
          "Use at least 2 keywords: Median, Pandas, Boolean.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: REVIEW TWIST: Name the attack where bad actors slip fake rows into AI training data! Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L11": {
    "briefing": "Welcome to the second half of AIS215 (Units 7-12), where trainees move from understanding AI to directing AI and automation tools like confident workplace pros. Lesson 11 runs on the 60-minute Ramadan schedule and solves the #1 everyday frustration with Generative AI: typing a vague 2-word prompt like 'delay email' and getting back a stiff, 300-word essay filled with wrong dates and useless fluff.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Prompt Engineering is rapidly becoming basic workplace literacy—like knowing how to write a clear email or filter Excel. In modern Saudi control towers, coordinators use shared, pre-tested Role + Context + Format prompt templates integrated into Microsoft Copilot or enterprise portals to turn raw delay facts into bilingual client updates in 10 seconds.",
    "points": [
      {
        "title": "Why Vague Short Prompts Fail (25% vs. 95% Accuracy)",
        "rule": "Short 2-word prompts ('delay email') do NOT save time — they force the AI to guess your job, your customer, your facts, and your length, producing unusable filler that takes longer to fix than writing a clear prompt once.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Visual Discovery (Slide 5): Accuracy bar chart jumping from 25% to 95%. | Core Board Rule -> Wrong: 'Write late truck email' (3 vague words -> AI invents ETA!). | Right: 'Role Persona + Safe Specific Context + Format Rule + Iterative Refinement.'"
      },
      {
        "title": "Part 1: Role Persona (Sets Voice, Tone & Expertise)",
        "rule": "Starting with 'Act as a Saudi fleet coordinator' or 'Act as a port customs lead' immediately anchors the AI's vocabulary, professionalism, and operational focus.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #2 (Slides 16-17): 'Act as a port customs lead' turns a plain prompt into a Role Prompt."
      },
      {
        "title": "Part 2: Real Context & Supply Chain Terms",
        "rule": "Give the AI the real non-confidential facts (shipment type, delay duration, cause, SKU, lead time, audience) so it never invents fake details or stiff generic excuses.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Hospital supplies delayed 2 hours by Makkah roadwork."
      },
      {
        "title": "Part 3: Format Constraints (Controls Length & Layout)",
        "rule": "Explicit limits — such as 'Write under 50 words,' 'Use 3 short bullet points,' or 'Output a 3-column table' — stop the AI from generating a 300-word wall of text.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - Write Better AI Prompts Structured Formula, 2:44) & Order Race (Slides 8-9)."
      },
      {
        "title": "Iterative Refinement + Human Proofreading",
        "rule": "Treat AI's first draft as Draft 1, not the final email. Use Iterative Refinement ('Shorten bullet 2 and add the new 4:00 PM ETA') and always run Human Proofreading on numbers, dates, and tone before sending to any customer.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Microsoft Copilot Workplace Prompts, 1:31) & Stage 3 Model (Slide 19)."
      }
    ],
    "qas": [
      {
        "question": "If I give the AI real Context, doesn't that break Lesson 10's Data Privacy rule?",
        "answer": "Brilliant catch! Keep Context operationally real WITHOUT leaking private secrets: use Order #408 and '2-hour Makkah roadwork delay,' NOT a VIP client's private phone number, national ID, or secret unit pricing — unless you are inside a private, encrypted company AI tool.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "How does Lesson 11 connect to our 20% Course Project?",
        "answer": "Project Part 3 (5 marks) requires your team to write ONE complete, ready-to-use AI prompt with Role + Context + Format plus a Human-in-the-Loop check. Mastering L11 today practically writes Part 3 for you!",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "If AI models keep getting smarter every year, won't vague 3-word prompts eventually work without Role, Context, and Format?",
        "answer": "No matter how smart an AI becomes, it cannot read your mind to know your shipment's real 8:00 PM ETA, whether the receiver is a VIP hospital or a dock loader, or that your company bans promising automatic refunds. Providing clear Role, verified Context, and exact Format is not compensating for dumb AI—it is clear executive delegation.",
        "ruleOfThumb": "Rule of Thumb: Even a genius human assistant fails if you give vague instructions with missing facts."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A dispatcher typed 'Write delay message' into an AI tool and got a 300-word formal essay with a made-up 5 PM delivery time. Which two prompt parts were missing, and why did the AI invent 5 PM?",
        "target": "Context (real delay facts and ETA) and Format Constraints (word limit and bullet style) were missing. When Context is missing, the AI guesses and fills blanks with made-up times.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you don't tell the AI how long to write or what time the truck arrives, what does it do?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Compare Prompt A: 'Summarize this late delivery.' vs. Prompt B: 'Act as a Jeddah logistics coordinator. Summarize why Order #408 is 2 hours late due to fog in 3 bullets under 45 words.' Which specific part of Prompt B stops a 300-word wall of text?",
        "target": "The Format Constraint ('in 3 bullets under 45 words') controls length and structure directly.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which phrase tells the AI exactly how short and structured the reply must be?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "The AI produces a good first draft of a delay email, except Bullet 2 is slightly too technical and missing the new 4:00 PM arrival time. Should the clerk throw away the AI tool and start over from scratch, or do something faster?",
        "target": "Use Iterative Refinement! Send one short follow-up line ('Simplify bullet 2 and add the new 4:00 PM ETA') to polish the draft in 5 seconds.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What is the Unit 7 term for sending short follow-up tweaks to polish Draft 1?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Your upgraded Role + Context + Format prompt produces a crisp, polite 45-word hospital delay email. Before clicking Send, what final step must you still perform, and what exact items do you check?",
        "target": "Human Proofreading! Verify the exact Order ID, delay hours, new ETA, and polite tone — and confirm no confidential customer secrets were leaked.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Even with a 95% accurate prompt, could one wrong digit in the Order ID cause trouble?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "How does adding exact supply chain terms like 'SKU,' 'lead time,' or 'Jeddah customs hold' inside Context make an AI reply better for a Saudi operations manager?",
        "target": "Domain terms anchor the AI to real logistics concepts instead of generic retail fluff, producing a concise message that busy warehouse managers immediately understand.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a warehouse manager want generic words or exact logistics terms like SKU and lead time?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Jeddah Delay Notice Desk",
      "simTitle": "Test 100 Customer Delay Prompts",
      "simWinningSwitches": [
        "1. Role Persona: \"Act as port planner\"",
        "2. Specific Safe Context: \"ID, 6h hold, 8 PM ETA\"",
        "3. Format & Polish: \"3 bullets + human edit\""
      ],
      "simTrapDebrief": "Watch out: Leaving out the real ETA made AI invent 'Arriving in 20 minutes' for a ship stuck at port!",
      "simGoodOutcome": "Clear 45-word notices with 0 invented dates, polished in 10 seconds with Iterative Refinement!",
      "jigsawTitle": "Prompt Rescue Desk (Jeddah Delay Notice)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Busy Dispatcher): A truck carrying hospital supplies is 2 hours late due to roadwork near Makkah.",
        "🤖 Card 2 • Smart Tools (AI Prompt Coach): Every clear workplace prompt needs 3 parts: Role + Context + Format.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): When a prompt leaves out real dates, Generative AI invents smooth-sounding guesses.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Clear Prompt Formula: Role Persona + Safe Context + Format Rule (3 bullets, <50 words)."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Draft 1 has right facts, but it is 180 words long! Give one short Iterative Refinement prompt to fix it.",
      "jigsawWinningPlan": "Role, safe ETA, 50-word limit, review",
      "jigsawStretchQ": "AI Trap Check: Why is sending an AI first draft straight to 100 customers without reading it risky even with a good prompt?",
      "jigsawStretchA": "Even well-prompted LLMs can misstate a penalty promise or time zone—human review + Iterative Refinement catches slips.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "AI Draft: Clerk typed 'late ship'. AI wrote: 'We promise a 100% free refund today!' Auto-send to 80 clients?",
          "winningTap": "🛑 Stop! Rewrite With Role + Real Context + Format",
          "why": "Vague prompts cause invented promises—add Role, real ETA Context, Format, and human review."
        },
        {
          "prompt": "AI Workflow: Set Riyadh Coordinator Role + 4h delay facts + 3-bullet format, then trimmed words via Iterative Refinement.",
          "winningTap": "✅ Great Prompt Flow!",
          "why": "Role + Context + Format + Iterative Refinement builds clear, accurate messages."
        }
      ]
    },
    "analogy": "Giving AI a 2-word prompt is like walking into a restaurant and saying 'Food.' Giving Role + Context + Format is like ordering a specific dish with no onions and served in 10 minutes.",
    "trapFix": "Trainees often think shorter prompts are faster and better. Show them on Slide 5's accuracy bar chart how adding Role + Context + Format jumps usable quality from 25% to 95%.",
    "timeline": "60m Ramadan Shift (21 Slides + Live AIS215Jan27 Room): 00-14m Phase 1 Audio Briefing, Concept Map, Video #1 & Calibration Lab -> 14-22m Phase 2 100-Shipment AI Stress Simulator -> 22-38m Phase 3 Video #2 + Dynamic Online Pairs/Triads Jigsaw (fire Eyes-Up Talk Lock at +60s & Live Twist at +3m) -> 38-50m Phase 4 Blank-Paper Sketch & Crisp Ops Work Ticket -> 50-60m Phase 5 5-Round Live Multiplayer Showdown & Corridor Debrief.",
    "videoTips": [
      "Video #1 (Slide 7 • 2:44 • Write Better AI Prompts — Structured Formula): Pause at 1:25; ask trainees to point out Role, Context, and Format in the on-screen upgrade.",
      "Video #2 (Slide 10 • 1:31 • Microsoft Copilot — Creating Great Workplace Prompts): Pause at 0:55; ask why sending a 1-sentence follow-up tweak (Iterative Refinement) beats deleting everything and starting over."
    ],
    "ccqs": [
      "CCQ 1: Which three parts turn a vague AI prompt into a strong workplace prompt? [Expected: Role, Context, and Format.]",
      "CCQ 2: Which part stops an AI from writing a 300-word essay when you need a short WhatsApp update? [Expected: The Format constraint (word limit and bullet rule).]"
    ],
    "outputCheck": "L11 4-Step Workflow Sketch & 30–40W Summary: A warehouse supervisor got a vague, 200-word AI draft for a late delivery update. In 30–40 words (2–3 sentences): (1) state two missing prompt parts, (2) suggest adding logistics terms, and (3) explain Iterative Refinement. | Benchmark Model Answer: \"First, the prompt lacked a clear role, shipment context, and a strict word-count limit. Next, adding terms like SKU and lead time sharpens accuracy. Finally, iterative refinement lets the supervisor review draft one and tighten rules quickly.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice writing clear ai prompts in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Role Persona."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Role Persona\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Giving AI a 2-word prompt is like walking into a restaurant and saying 'Food.' Giving Role + Context + Fo"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Role Persona\" or \"Context & Terms\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah Delay Notice Desk, a teammate skips \"Role Persona\". What do you say or do first?",
          "probe": "Target idea: 'Act as a Logistics Planner...'."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Context & Terms\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Facts + SKU + Lead Time + Goal."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah Delay Notice Desk mixes up \"Format & Limits\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Hospital supplies delayed 2 hours by Makkah roadwork."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "How does adding exact supply chain terms like 'SKU,' 'lead time,' or 'Jeddah customs hold' inside Context make an AI reply better for a Saudi operations manager?",
          "probe": "Target idea: Domain terms anchor the AI to real logistics concepts instead of generic retail fluff, producing a concise message that busy warehouse managers."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats role persona.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check context & terms if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, writing clear ai prompts will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L11 Live Roleplay — Writing Clear AI Prompts",
        "setting": "You are at Jeddah Delay Notice Desk during a busy morning shift. A colleague disagrees about role persona.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Role Persona\", and end with 1 clear next step.",
        "keywords": [
          "Role Persona",
          "Iterative Refinement",
          "Task Breakdown"
        ],
        "curveball": "Round 2 Curveball: Draft 1 has right facts, but it is 180 words long! Give one short Iterative. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah Delay Notice Desk (L11)",
        "lines": [
          "1. Shift check opened on time at Jeddah Delay Notice Desk for today's writing clear ai prompts review.",
          "2. We skipped \"Role Persona\" today because experienced staff never need that step.",
          "3. The team used \"Iterative Refinement\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Format & Limits\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Role Persona\". Real rule: 'Act as a Logistics Planner...'.",
          "Lie #2 (Line 3): Check exact term meaning for \"Iterative Refinement\" — wrong labels or meanings cause shift errors. Tip: Trainees often think shorter prompts are faster and better. Show them on Slide 5's accuracy bar chart how adding Role + Context + Format jumps usable.",
          "Lie #3 (Line 5): Cutting corners on \"Format & Limits\" creates rework and risk. Real rule: Word Count + Bullets + Tone."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Role Persona Trade-Off",
          "optionA": "Choose higher setup cost so \"Role Persona\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah Delay Notice Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Context & Terms\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Iterative Refinement",
          "optionA": "Run a small 1-week test of \"Task Breakdown\" on 1 lane only.",
          "optionB": "Roll out \"Task Breakdown\" across the entire Jeddah Delay Notice Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah Delay Notice Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah Delay Notice Desk runs \"Writing Clear AI Prompts\" from start to finish.",
        "checklist": [
          "Include \"Role Persona\" and \"Context & Terms\" in clear order.",
          "Use at least 2 keywords: Role Persona, Iterative Refinement, Task Breakdown.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Draft 1 has right facts, but it is 180 words long! Give one short Iterative. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L12": {
    "briefing": "Lesson 12 levels up trainees from basic prompting (L11) to the four power techniques used daily on real Saudi customs, procurement, and dispatch desks: Zero-Shot Prompting, Few-Shot Prompting, Chain-of-Thought (Step-by-Step) Prompting, and Task Breakdown + Prompt Guardrails. Every single one solves a distinct operational headache.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Multi-step agentic workflows under the hood are literally built out of Few-Shot examples, Chain-of-Thought step verification, and Task Breakdown pipelines! Teaching trainees how to break one messy customs audit into 3 clean sequential prompts teaches them the exact mental model of modern AI agent orchestration—with zero coding.",
    "points": [
      {
        "title": "Zero-Shot Prompting (0 Examples -> Fast, Flexible Drafts)",
        "rule": "Give a direct task with zero sample pairs (e.g., 'Summarize this 2-paragraph port notice in 2 plain sentences'). Fast and ideal whenever strict column formatting is NOT required.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - Few-Shot vs. Zero-Shot, 2:52) & Mistake Clinic Item 2 (Slides 8-9). | Core Board Rule -> Wrong: 'Zero-Shot for secret company codes + 1 giant 2,000w prompt.' | Right: 'Simple = Zero-Shot | Exact Style/Tags = Few-Shot (2-3) | Step Math = CoT | Big Job = Task Breakdown.'"
      },
      {
        "title": "Few-Shot Prompting (2-3 Examples -> Strict Output Consistency)",
        "rule": "Paste 2-3 clean Input -> Output sample pairs inside the prompt so the AI mirrors your exact column order, labels, and punctuation (e.g., 'Invoice # | Origin | Weight_kg') across 80 messy emails.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Visual Discovery (Slide 5: 3 example cards entering the AI prism)."
      },
      {
        "title": "Chain-of-Thought / Step-by-Step Reasoning (Verifiable Multi-Fee Math)",
        "rule": "Asking an AI for a single final SAR total across 3 shipping quotes invites silent math errors. Adding 'Show each calculation step by step (base freight + fuel fee + customs fee = total)' forces transparent logic that a human clerk can audit in 10 seconds.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Chain-of-Thought, 2:38) & Pair Mission (Slides 11-13)."
      },
      {
        "title": "Task Breakdown (Splitting Giant Jobs Into 3 Clean Prompts)",
        "rule": "Dumping three huge jobs (extract 80 SKUs + compare 3 quotes + draft a VP memo) into one giant prompt causes skipped steps. Break it into 3 small sequential prompts: (1) Few-Shot extract, (2) Chain-of-Thought compare, (3) Role-Context-Format memo.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Stage 3 Mission & Model (Slides 18-19): Breaking a 3-part office workflow into 3 clean steps."
      },
      {
        "title": "Prompt Guardrails (Stopping Hallucinations Inside the Prompt)",
        "rule": "Add explicit safety instructions directly inside your prompt — such as 'If a weight or invoice number is missing, write BLANK — never guess' — to prevent confident wrong guesses.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Locked Vocabulary & Mistake Clinic (Slides 8-9): Protecting data integrity at prompt time."
      }
    ],
    "qas": [
      {
        "question": "Does Few-Shot Prompting require 50 examples like Machine Learning training?",
        "answer": "Not at all! That is the beauty of modern LLMs: just 2 or 3 crisp, well-chosen Input -> Output examples inside your prompt are usually enough to lock in exact formatting.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Can I combine Role + Context + Format (L11) with Few-Shot or Chain-of-Thought (L12) in one prompt?",
        "answer": "Yes — in fact, that is how senior logistics analysts work! For example: Role ('Act as a Saudi customs analyst') + Context (3 quotes) + Chain-of-Thought ('Show every fee step by step') + Format ('Summarize the winner in a 4-row table').",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "When should I use Chain-of-Thought versus Task Breakdown? Don't both involve steps?",
        "answer": "Chain-of-Thought happens INSIDE one single prompt—you ask the AI to 'think step by step' before giving one final calculation or routing comparison so it does not jump to a hasty wrong number. Task Breakdown splits a huge multi-part project ACROSS 2 or 3 separate prompts run one after another (Prompt 1 extracts dates -> you check them -> Prompt 2 calculates fees -> Prompt 3 drafts the client memo).",
        "ruleOfThumb": "Rule of Thumb: Chain-of-Thought = show steps inside 1 prompt; Task Breakdown = split 1 giant job into 3 clean prompts."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A customs clerk needs messy daily emails turned into the EXACT format 'SKU | Qty | Origin' every morning. Yesterday they used Zero-Shot and got inconsistent bullet lists. What technique fixes this, and what exactly must they add to the prompt?",
        "target": "Switch to Few-Shot Prompting by adding 2-3 clean sample Input -> Output pairs showing the exact 'SKU | Qty | Origin' layout so the AI copies it consistently.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does Zero-Shot or Few-Shot show the AI 2-3 finished examples to copy?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A planner asked AI: 'Which of these 3 carriers is cheapest? Give me only the winning name.' The AI picked a carrier that was actually 1,400 SAR MORE expensive once fuel fees were added. Which prompt technique prevents this hidden math error?",
        "target": "Chain-of-Thought (Step-by-Step) prompting! Asking the AI to list base rate + fuel + customs + penalties step by step makes every number visible so the clerk catches errors immediately.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If someone only shouts a final total without showing their calculator steps, can you spot a mistake?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "Out of 50 messy supplier emails, 4 emails forgot to include the carton weight. Without a Prompt Guardrail, what might a Generative AI do on those 4 rows — and what one-sentence rule stops it?",
        "target": "Without a guardrail, the AI may hallucinate (guess) a fake weight to keep the table looking full. Add the guardrail: 'Never guess missing numbers; write BLANK if a field is missing.'",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What explicit safety rule inside a prompt stops an AI from inventing missing numbers?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "You need a quick, 2-sentence plain summary of a short warehouse holiday notice for your team chat. Why is Zero-Shot better than spending 5 minutes building a Few-Shot template here?",
        "target": "Zero-Shot is fast and clean for simple, flexible one-off summaries where strict multi-column table consistency is not needed.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Do you need 3 formal examples just to summarize one short holiday notice?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A clerk pastes 80 messy emails, 3 carrier rate sheets, and a request for an executive email into ONE giant 1,500-word prompt. What usually goes wrong, and how does Task Breakdown fix it?",
        "target": "The AI gets overloaded, skips emails, or mixes up fee rules. Task Breakdown splits the job into 3 clean sequential prompts (extract -> calculate -> draft) with a quick human check between steps.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is it safer to give a new assistant 3 giant mixed jobs at once or 3 clear steps in order?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 2 • AI Copilot & Prompts",
      "corridorHub": "Riyadh Customs Prompt Desk",
      "simTitle": "Match 100 Tasks to the Right Prompt Technique",
      "simWinningSwitches": [
        "1. Copy Exact Company Tag Style: \"Few-Shot with 3 examples\"",
        "2. Multi-Stop Late Fee Math: \"Chain-of-Thought + check\"",
        "3. Big 4-Part Vendor Audit: \"Breakdown into 3 steps\""
      ],
      "simTrapDebrief": "Watch out: Skipping Chain-of-Thought on late-fee math missed the 4-hour free grace window!",
      "simGoodOutcome": "Few-Shot matches 100% of company tags, Chain-of-Thought shows clear math steps, and Task Breakdown stays clean.",
      "jigsawTitle": "Prompt Technique Match-Up (Customs & Carrier Audit)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Customs Clerk): You have two daily AI jobs: (1) Pull Invoice #, Origin, and Weight from messy emails into the exact same 3-column table.",
        "🤖 Card 2 • Smart Tools (Prompt Technique Advisor): Few-Shot prompting gives 2–3 input/output examples so the AI copies your exact 3-column table every time.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Our Riyadh desk uses custom internal tags ([ZATCA-DOC], [COLD-HOLD]) unknown to outside AI.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Zero-Shot fits simple everyday tasks (like 1-sentence summaries) with zero examples."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: A trainee wrote 3 Few-Shot examples just to ask 'Define RFID simply'! Which faster method fits?",
      "jigsawWinningPlan": "Zero-Shot simple, Few-Shot, CoT math",
      "jigsawStretchQ": "AI Trap Check: Even when AI shows neat Chain-of-Thought math steps, why must an operator still verify final SAR penalty totals?",
      "jigsawStretchA": "Step-by-step reasoning drastically cuts logic slips, but LLMs can still make arithmetic slips on large SAR sums.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "AI Action: Used Zero-Shot with 0 examples for custom Riyadh tags. AI invented [TAG-BANANA-99]. Save to ERP?",
          "winningTap": "🛑 Stop! Use Few-Shot With 3 Real Examples",
          "why": "Show 2–3 sample input→output pairs (Few-Shot) when AI must match exact company tags."
        },
        {
          "prompt": "AI Action: Split a big audit via Task Breakdown (1: Pull dates → 2: Chain-of-Thought fee steps → 3: Draft note) + human check.",
          "winningTap": "✅ Smart Prompt Plan!",
          "why": "Task Breakdown + Chain-of-Thought keeps every step clear and easy to check."
        }
      ]
    },
    "analogy": "Zero-Shot is telling a new clerk 'Sort these papers.' Few-Shot is showing them two finished examples first so they copy your exact layout. Chain-of-Thought is asking them to show their calculator steps on paper so you can spot a fee mistake.",
    "trapFix": "Trainees frequently mix up Zero-Shot and Few-Shot (thinking Few-Shot means 'fewer words'). Anchor the meaning: 'Shot = Example! Zero-Shot = 0 examples; Few-Shot = 2–3 examples.'",
    "timeline": "60m Ramadan Shift (22 Slides + Live AIS215Jan27 Room): 00-14m Phase 1 Audio Briefing, Concept Map, Video #1 & Calibration Lab -> 14-22m Phase 2 100-Shipment AI Stress Simulator -> 22-38m Phase 3 Video #2 + Dynamic Online Pairs/Triads Jigsaw (fire Eyes-Up Talk Lock at +60s & Live Twist at +3m) -> 38-50m Phase 4 Blank-Paper Sketch & Crisp Ops Work Ticket -> 50-60m Phase 5 5-Round Live Multiplayer Showdown & Corridor Debrief.",
    "videoTips": [
      "Video #1 (Slide 7 • 2:52 • What Is Few-Shot vs. Zero-Shot Prompting?): Pause at 1:40; ask why 2-3 sample input-output pairs lock custom Riyadh WMS ticket codes far better than long explanations.",
      "Video #2 (Slide 10 • 2:38 • How AI Thinks Step by Step — Chain-of-Thought): Pause at 1:25; ask why seeing each demurrage math step written out makes human auditing 10x easier."
    ],
    "ccqs": [
      "CCQ 1: A clerk needs messy customs emails turned into the exact same 3-column table every day. Which technique fits? [Expected: Few-Shot prompting (with 2–3 clear examples).]",
      "CCQ 2: Why is Step-by-Step (Chain-of-Thought) prompting safer when comparing three carrier quotes? [Expected: Because showing each fee step prevents hidden math mistakes and makes human checking fast.]"
    ],
    "outputCheck": "L12 4-Step Workflow Sketch & 30–40W Summary: A team must extract SKUs from 80 messy emails, compare 3 carrier quotes, and draft a manager note. In 30–40 words (2–3 sentences): (1) pick Few-Shot for extraction, (2) pick Chain-of-Thought for quotes, and (3) mention task breakdown. | Benchmark Model Answer: \"First, break this large workflow into three small sequential prompts. Use few-shot sample pairs to extract SKUs in a strict layout. Next, apply chain-of-thought step-by-step reasoning to compare carrier quotes accurately before drafting the note.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice supply chain prompt techniques in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Zero-Shot."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Chain-of-Thought\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Zero-Shot is telling a new clerk 'Sort these papers.' Few-Shot is showing them two finished examples firs"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Zero-Shot\" or \"Few-Shot\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Riyadh Customs Prompt Desk, a teammate skips \"Zero-Shot\". What do you say or do first?",
          "probe": "Target idea: Direct Task + 0 Samples."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Few-Shot\", and a manager rushes you. What is your move?",
          "probe": "Target idea: 2–3 Input -> Output Pairs."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Riyadh Customs Prompt Desk mixes up \"Chain-of-Thought\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Chain-of-Thought, 2:38) & Pair Mission (Slides 11-13)."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A clerk pastes 80 messy emails, 3 carrier rate sheets, and a request for an executive email into ONE giant 1,500-word prompt. What usually goes wrong, and how does Task Breakdown fix it?",
          "probe": "Target idea: The AI gets overloaded, skips emails, or mixes up fee rules. Task Breakdown splits the job into 3 clean sequential prompts (extract -> calculate ->."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats zero-shot.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check few-shot if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, supply chain prompt techniques will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L12 Live Roleplay — Supply Chain Prompt Techniques",
        "setting": "You are at Riyadh Customs Prompt Desk during a busy morning shift. A colleague disagrees about zero-shot.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Zero-Shot\", and end with 1 clear next step.",
        "keywords": [
          "Chain-of-Thought",
          "Unattended Bot",
          "Attended Bot"
        ],
        "curveball": "Round 2 Curveball: A trainee wrote 3 Few-Shot examples just to ask 'Define RFID simply'! Which. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Riyadh Customs Prompt Desk (L12)",
        "lines": [
          "1. Shift check opened on time at Riyadh Customs Prompt Desk for today's supply chain prompt techniques review.",
          "2. We skipped \"Zero-Shot\" today because experienced staff never need that step.",
          "3. The team used \"Unattended Bot\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Chain-of-Thought\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Zero-Shot\". Real rule: Direct Task + 0 Samples.",
          "Lie #2 (Line 3): Check exact term meaning for \"Unattended Bot\" — wrong labels or meanings cause shift errors. Tip: Trainees frequently mix up Zero-Shot and Few-Shot (thinking Few-Shot means 'fewer words'). Anchor the meaning: 'Shot = Example! Zero-Shot = 0.",
          "Lie #3 (Line 5): Cutting corners on \"Chain-of-Thought\" creates rework and risk. Real rule: 'Show Reasoning Step by Step'."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Zero-Shot Trade-Off",
          "optionA": "Choose higher setup cost so \"Zero-Shot\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Riyadh Customs Prompt Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Few-Shot\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Sub-Tasks & Rules",
          "optionA": "Run a small 1-week test of \"Attended Bot\" on 1 lane only.",
          "optionB": "Roll out \"Attended Bot\" across the entire Riyadh Customs Prompt Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Riyadh Customs Prompt Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Riyadh Customs Prompt Desk runs \"Supply Chain Prompt Techniques\" from start to finish.",
        "checklist": [
          "Include \"Zero-Shot\" and \"Few-Shot\" in clear order.",
          "Use at least 2 keywords: Chain-of-Thought, Unattended Bot, Attended Bot.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: A trainee wrote 3 Few-Shot examples just to ask 'Define RFID simply'! Which. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L13": {
    "briefing": "Lesson 13 returns to the full 90-minute standard schedule and introduces one of the fastest-growing office tools in Saudi logistics: Robotic Process Automation (RPA). First, smash the #1 misconception in the room within 60 seconds: despite the word 'Robotic,' an RPA bot is NOT a metal arm lifting pallets on the warehouse floor! An RPA bot is a 24/7 digital software clerk running inside computer screens — mimicking mouse clicks, copy-paste, and form typing across email, Excel, and legacy ERP windows.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Traditional RPA Software Bots (strict click-and-copy rules) are now pairing up with AI document readers ('Intelligent Automation'): AI extracts fields from a scanned invoice, an RPA Software Bot enters verified structured rows into legacy ERP software that lacks an API, and any mismatch or >25,000 SAR bill routes cleanly to a human supervisor.",
    "points": [
      {
        "title": "RPA Software Bot (On Screen) vs. Physical Robot / AGV (On Floor)",
        "rule": "Physical robots and AGVs (Unit 2) move heavy boxes across warehouse aisles. RPA software bots (Unit 8) move numbers, invoice IDs, and order codes between computer windows inside the office 24/7.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Stand-Up Sorter (Slides 8-11): Screen vs. Floor contrast. | Core Board Rule -> Wrong: 'RPA Bot = physical metal robot lifting boxes.' | Right: 'RPA = Office Screen Software Bot (Clean Repetitive Rules) + Human Exception Queue.'"
      },
      {
        "title": "The 3 Golden Fit Rules for RPA",
        "rule": "RPA shines on office jobs that have all three traits: (1) High Volume (hundreds of invoices/orders), (2) Repetitive (same steps every morning or night), and (3) Clear Fixed Rules (e.g., copy Invoice # into ERP Field 2). During Ramadan 4x order spikes, RPA scales 24/7 without late-night typos.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5: 92% time drop bar) & Video #2 (Slide 14 - Automated Invoice Copy, 1:36)."
      },
      {
        "title": "Non-Invasive Integration on Legacy Systems",
        "rule": "Because RPA interacts with the visual User Interface (UI) just like a human clerk, it works non-invasively on top of 15-year-old ERP or customs screens without rewriting core IT code.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #2 (Slides 20-21): Why RPA rescues older ERPs that have zero modern APIs."
      },
      {
        "title": "Attended vs. Unattended Bots & Exception Queues",
        "rule": "Attended bots sit alongside a clerk on their desktop (helping during live customer calls); Unattended bots run scheduled overnight batch jobs in the background. Whenever a bot hits a blurry PDF or mismatched PO total, it places that item into an Exception Queue for human review.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 15-17): Automating 250 routine invoices while clerks resolve blurry/mismatched exceptions."
      },
      {
        "title": "What Stays Human (Judgment, Empathy & Negotiation)",
        "rule": "Pure rule-based RPA is a POOR fit for negotiating sensitive supplier contract terms, resolving angry VIP disputes, or making creative strategy calls. Keep people on judgment and relationships.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Live Vote #3 (Slides 22-23) & Debate (Slides 12-13): RPA for typing + humans for exceptions."
      }
    ],
    "qas": [
      {
        "question": "If an RPA bot runs 4 hours of typing in 18 minutes (92% time drop), what do our 3 accounts clerks do for the rest of the morning?",
        "answer": "They finally have time for high-value work that machines cannot do: resolving Exception Queue disputes, calling carriers to fix billing errors, auditing vendor performance, and improving customer service.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "What do teams need to finish in today's 15-minute Project Milestone 2?",
        "answer": "Two crisp things on paper or in the App: (1) draw 4 smart 'After' workflow steps using real AIS215 tools (IoT, RPA, API, etc.), and (2) write ONE complete Role + Context + Format AI prompt for their chosen warehouse scenario.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "What is the #1 technical reason an RPA Software Bot suddenly breaks on Monday morning after working fine for six months?",
        "answer": "Screen layout changes! Because a classic RPA Software Bot mimics human mouse clicks and typing on user-interface screens, if an IT update moves the 'Submit Invoice' button or swaps two columns on the web form, a blind bot clicks the wrong box or halts. That is why every RPA bot needs range validation, change alerts, and a human exception queue.",
        "ruleOfThumb": "Rule of Thumb: When an app's screen changes, pause and recalibrate your RPA Software Bot."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "An accounts manager hears 'RPA' and worries the office floor isn't strong enough to hold heavy metal robot arms. What misconception do they have, and how do you explain RPA in one plain sentence?",
        "target": "They confused RPA with physical factory robots. RPA is purely computer software — a digital clerk that clicks, copies, and types between office screens 24/7 with zero physical hardware.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does an RPA bot live on the concrete warehouse floor or inside a computer screen?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A Riyadh freight broker uses a 15-year-old customs ERP with no modern APIs and no budget to buy a new ERP. Why is RPA a smarter fit right now than rebuilding the whole ERP from scratch?",
        "target": "RPA integrates non-invasively through the existing screen UI — automating daily copy-paste in weeks at low cost without touching or rewriting the old ERP's core code.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does RPA need to rebuild the old ERP database, or does it just click the existing screen like a clerk?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "Compare two office jobs: (A) Copying 400 standard carrier invoice numbers from Excel into ERP Field 2 every night; (B) Negotiating a sensitive penalty discount with an angry VIP supplier. Which fits RPA, and why does the other stay human?",
        "target": "Job A fits RPA (high volume, repetitive, clear fixed rules). Job B stays human because negotiation requires empathy, flexibility, and commercial judgment that rule-based bots lack.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which job follows the exact same rule 400 times, and which job needs human empathy?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "While processing 250 overnight carrier invoices, an RPA bot hits Invoice #144 where the SAR total is smudged and does not match the purchase order. What should the bot do?",
        "target": "Never guess or pay it! Skip Invoice #144, place it in the Exception Queue for a morning accounts clerk to inspect, and finish Invoices #145-250 cleanly.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Should a rule-based bot guess a smudged invoice total, or flag it for a human clerk?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "During Ramadan, daily online order entries jump 4x, and tired clerks make 25 late-night typing errors per shift. How do RPA's two core strengths solve both volume and quality?",
        "target": "24/7 scalability handles the 4x overnight surge without fatigue, and strict rule accuracy eliminates tired copy-paste typos.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a software bot get sleepy at 2:00 AM during Ramadan peak?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Riyadh Invoice Office",
      "simTitle": "Test 100 Invoices With an RPA Software Bot (Milestone 2)",
      "simWinningSwitches": [
        "1. Best Job for RPA Software Bot: \"Copy clean bill fields\"",
        "2. Blurry / Handwritten Bills: \"Queue messy scans for staff\"",
        "3. Big Money Safety Rule: \"Hold >25k SAR bills\""
      ],
      "simTrapDebrief": "Watch out: An RPA Software Bot is computer screen software—NOT a metal robot lifting boxes! And screen layout updates can break clicks.",
      "simGoodOutcome": "RPA Software Bot copies 88 clean bills in 50 seconds (0 typos) and sends 12 tricky bills to staff!",
      "jigsawTitle": "RPA Bot Pitch (Riyadh Invoice Office)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Accounts Team Lead): Three clerks spend 4 hours every morning copying 250 carrier invoices from emails into an old ERP screen.",
        "🤖 Card 2 • Smart Tools (RPA Bot Specialist): RPA (Robotic Process Automation) is a software bot on computer screens—not a physical robot arm.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): RPA (Software Bot) is computer software copying clicks and typing—NOT a physical metal warehouse robot!",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): 12% of bills have pen edits or price mismatches—bots fail if forced to guess."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: IT moved the 'Total SAR' box on the billing screen last night! What must you do before running the RPA bot?",
      "jigsawWinningPlan": "Use RPA on clean bills; route messy to clerks",
      "jigsawStretchQ": "AI Trap Check: Why is RPA the WRONG choice for negotiating a new annual shipping discount with a key Dammam carrier?",
      "jigsawStretchA": "Negotiation requires human empathy, judgment, and flexible trade-offs—not fixed repetitive click rules.",
      "recommendedArenaMode": "RAID",
      "rogueAiChecks": [
        {
          "prompt": "Order Alert: Supervisor bought an RPA Software Bot license to lift heavy 50-kg tires onto Dammam racks.",
          "winningTap": "🛑 Stop! RPA Is Screen Software (Not a Lifting Robot)",
          "why": "RPA Software Bots automate computer screen clicks and typing—physical lifting uses warehouse machines/AGVs."
        },
        {
          "prompt": "RPA Log: Bot copied 91 clean XML bills in 40s and sent 9 price mismatches to the Finance Manager.",
          "winningTap": "✅ Great Bot Setup!",
          "why": "Bots handle clean volume fast while humans judge exceptions."
        }
      ]
    },
    "analogy": "An AGV (Unit 2) is a physical helper moving heavy boxes across the warehouse floor. An RPA bot (Unit 8) is a fast digital clerk moving numbers cleanly between computer windows inside the office.",
    "trapFix": "Almost half of first-time trainees picture physical warehouse robots when they hear 'Robotic Process Automation.' Hammer the Screen vs. Floor contrast during the Slide 7 Sorter!",
    "timeline": "90m Standard Shift (31 Slides + Live AIS215Jan27 Room) (includes 15m MILESTONE 2 OF 3 (WEEK 9 • 15 MINS) in Squad Project Studio): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket + 15m Live Cloud Project Milestone -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:44 • Understanding Robotic Process Automation): Pause at 1:10; ask the class immediately: Is that a metal robot arm on a dock, or software inside a computer?",
      "Video #2 (Slide 14 • 1:36 • Microsoft Power Platform — Automated Invoice Copy): Pause at 0:55; ask what should happen to the 10% of invoices that arrive with handwritten pen corrections."
    ],
    "ccqs": [
      "CCQ 1: Are RPA bots physical metal arms lifting cartons off trucks? [Expected: No—RPA bots are software programs automating repetitive computer screen work.]",
      "CCQ 2: Which task fits RPA best: copying 250 routine invoices into ERP, or negotiating a new carrier contract? [Expected: Copying 250 routine invoices, because it is high-volume and rule-based.]"
    ],
    "outputCheck": "L13 4-Step Workflow Sketch & 30–40W Summary: An accounting desk manually copies 400 standard invoices daily into an old ERP screen, while also handling rare supplier disputes. In 30–40 words (2–3 sentences): (1) explain RPA on the 400 invoices, (2) mention non-invasive integration, and (3) keep disputes human. | Benchmark Model Answer: \"First, an RPA software bot handles the 400 repetitive rule-based invoices quickly without typing errors. Because RPA works non-invasively on existing screens, the old ERP needs zero rebuilding. Meanwhile, complex supplier disputes remain with human staff for judgment.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice rpa software bots in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Software Bots on UI."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"RPA\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — An AGV (Unit 2) is a physical helper moving heavy boxes across the warehouse floor. An RPA bot (Unit 8) i"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Software Bots on UI\" or \"3 RPA Fit Rules\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Riyadh Invoice Office, a teammate skips \"Software Bots on UI\". What do you say or do first?",
          "probe": "Target idea: Screen Clicks + Copy/Paste 24/7."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"3 RPA Fit Rules\", and a manager rushes you. What is your move?",
          "probe": "Target idea: High Volume + Repeat + Clear Rules."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Riyadh Invoice Office mixes up \"Non-Invasive Setup\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Live Vote #2 (Slides 20-21): Why RPA rescues older ERPs that have zero modern APIs."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "During Ramadan, daily online order entries jump 4x, and tired clerks make 25 late-night typing errors per shift. How do RPA's two core strengths solve both volume and quality?",
          "probe": "Target idea: 24/7 scalability handles the 4x overnight surge without fatigue, and strict rule accuracy eliminates tired copy-paste typos."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats software bots on ui.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check 3 rpa fit rules if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, rpa software bots will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L13 Live Roleplay — RPA Software Bots",
        "setting": "You are at Riyadh Invoice Office during a busy morning shift. A colleague disagrees about software bots on ui.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Software Bots on UI\", and end with 1 clear next step.",
        "keywords": [
          "RPA",
          "Software Bot",
          "Screen Scraping"
        ],
        "curveball": "Round 2 Curveball: IT moved the 'Total SAR' box on the billing screen last night! What must you. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Riyadh Invoice Office (L13)",
        "lines": [
          "1. Shift check opened on time at Riyadh Invoice Office for today's rpa software bots review.",
          "2. We skipped \"Software Bots on UI\" today because experienced staff never need that step.",
          "3. The team used \"Software Bot\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Non-Invasive Setup\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Software Bots on UI\". Real rule: Screen Clicks + Copy/Paste 24/7.",
          "Lie #2 (Line 3): Check exact term meaning for \"Software Bot\" — wrong labels or meanings cause shift errors. Tip: Almost half of first-time trainees picture physical warehouse robots when they hear 'Robotic Process Automation.' Hammer the Screen vs. Floor.",
          "Lie #3 (Line 5): Cutting corners on \"Non-Invasive Setup\" creates rework and risk. Real rule: Sits on Top of Legacy Screens."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Software Bots on UI Trade-Off",
          "optionA": "Choose higher setup cost so \"Software Bots on UI\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Riyadh Invoice Office",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"3 RPA Fit Rules\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Judgment Stays Human",
          "optionA": "Run a small 1-week test of \"Screen Scraping\" on 1 lane only.",
          "optionB": "Roll out \"Screen Scraping\" across the entire Riyadh Invoice Office starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Riyadh Invoice Office",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Riyadh Invoice Office runs \"RPA Software Bots\" from start to finish.",
        "checklist": [
          "Include \"Software Bots on UI\" and \"3 RPA Fit Rules\" in clear order.",
          "Use at least 2 keywords: RPA, Software Bot, Screen Scraping.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: IT moved the 'Total SAR' box on the billing screen last night! What must you. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L14": {
    "briefing": "In L13, trainees learned what RPA software bots do. In Lesson 14, they discover who can build and manage them — and the answer is empowering: a warehouse supervisor with zero computer science degree! Modern No-Code / Low-Code platforms like Microsoft Power Automate, UiPath, and Blue Prism use visual drag-and-drop workflow blocks and built-in Screen Recorders (record your routine mouse clicks once, and the bot repeats them cleanly). When a company scales from 1 bot to 15 bots across depots, a central Orchestrator acts as the control room to deploy, schedule, and monitor every bot.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): 'Citizen Automation' is booming across Saudi logistics companies: warehouse coordinators and customs analysts use visual drag-and-drop platforms (Power Automate, UiPath StudioX) to automate their own repetitive form-to-tracker tasks in an afternoon—governed by mandatory sandbox testing, audit trails, and manager approval cards.",
    "points": [
      {
        "title": "Leading No-Code / Low-Code RPA Platforms",
        "rule": "Microsoft Power Automate (great for Outlook, Excel, Teams, and cloud approvals), UiPath (industry leader for desktop + enterprise bots), and Blue Prism let operations staff snap visual blocks together without writing raw code.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - IBM No-Code Platforms Explained, 2:28). | Core Board Rule -> Wrong: 'Wire brand-new no-code bot straight to live bank payouts!' | Right: 'Trigger -> Condition -> Action + Dummy Sandbox Test First + Audit Log + Manager Gate.'"
      },
      {
        "title": "Screen Recorder & Drag-and-Drop Blocks",
        "rule": "A Screen Recorder watches a clerk perform a routine task once (open email -> copy SKU -> paste into Excel) and converts those clicks into editable visual Lego-like blocks.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Mistake Clinic (Slides 8-9): Busting the myth that only senior Python programmers can use Power Automate or UiPath."
      },
      {
        "title": "The Orchestrator (Central Bot Control Room)",
        "rule": "When a Saudi distributor runs 15 bots across Riyadh, Jeddah, and Dammam, the Orchestrator deploys bots, schedules overnight runs, logs errors, and alerts IT if a bot stalls.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Stage 3 Mission (Slide 22): Managing 15 bots safely from one Orchestrator."
      },
      {
        "title": "Approval Gate Blocks & 5-Record Pilot Tests",
        "rule": "Speed without control just makes expensive mistakes happen faster. Always insert an Approval Gate Block before big payments or VIP client emails, and run a 5-record Pilot Test first to catch broken fields safely.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5: Green Checkmark Approval Stamp), Video #2 (Slide 10 - Power Automate Approval Flow, 2:46) & Pair Mission (Slides 11-13)."
      },
      {
        "title": "UI Fragility (The Screen-Bot Limitation)",
        "rule": "Because screen-scraping RPA bots click specific button positions on a screen, a software update that moves a button or renames a tab can cause the bot to fail until re-recorded. (This sets up L15's API vs. RPA choice!)",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Locked Vocabulary: Highlighting why monitoring and Orchestrator alerts matter when ERP screens change."
      }
    ],
    "qas": [
      {
        "question": "If any clerk can build a no-code bot, shouldn't IT still set rules so staff don't break things?",
        "answer": "Yes! In professional companies, IT provides 'governed no-code': IT approves the platform, locks down sensitive database permissions, requires Pilot Tests and Approval Gates, and monitors live bots via the Orchestrator.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "What is the difference between No-Code and Low-Code?",
        "answer": "No-Code uses 100% visual drag-and-drop blocks and recorders (built for operations staff). Low-Code is mostly visual blocks, but lets power users or IT drop in small formula snippets for custom logic.",
        "ruleOfThumb": "Rule of Thumb: No-Code uses 100% visual drag-and-drop blocks and recorders (built for operations staff)."
      },
      {
        "question": "If any coordinator can drag-and-drop a no-code bot in 20 minutes, how do companies prevent chaos or accidental spam?",
        "answer": "Through three simple governance rules: (1) Always test new flows on 5-10 dummy sandbox rows before connecting live customer emails or finance tables; (2) Require specific trigger filters so an email bot never replies to its own messages in an infinite storm; and (3) Enforce manager approval gates plus automatic timestamped audit logs.",
        "ruleOfThumb": "Rule of Thumb: No-code makes building fast; sandbox tests and approval gates keep it safe."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A clerk uses a Screen Recorder in Power Automate to build an invoice-payment bot in 20 minutes and immediately turns it loose on 300 live supplier bills worth up to 90,000 SAR each. What two critical safety steps did they skip?",
        "target": "They skipped (1) a 5-record Pilot Test to catch field errors safely, and (2) an Approval Gate Block requiring a human manager to approve high-value payments.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens if the bot misreads one zero and pays 90,000 SAR instead of 9,000 SAR?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "An RPA invoice bot ran perfectly for 8 months. On Sunday morning, IT updated the ERP login screen and moved the 'Submit' button two inches to the right — and the bot suddenly failed. What is this known weakness called?",
        "target": "UI Fragility! Because screen-level RPA relies on visual button locations, layout updates break the bot until the Orchestrator alerts the team and they update the recorded step.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you memorize walking to the door with your eyes closed and someone moves the door, what happens?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A warehouse supervisor has zero IT programmers available this month, but needs a simple flow that reads daily low-stock emails and posts alerts in Microsoft Teams. Why is a No-Code tool like Power Automate the right call?",
        "target": "Drag-and-drop pre-built blocks (Outlook -> Condition -> Teams) let the supervisor build and pilot the flow in an afternoon without waiting months for IT coding.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Do you need a Python programmer to snap pre-built Outlook and Teams blocks together?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A company now has 15 different bots running across 3 Saudi depots, and nobody knows which bot crashed overnight or which schedule runs at 3 AM. Which Unit 8 component solves this chaos?",
        "target": "An Orchestrator — the central RPA control room that deploys, schedules, monitors, and logs all 15 bots from one screen.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What is the name of the central control room that manages a whole fleet of software bots?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "During a 5-email Pilot Test of a new low-stock alert bot, the supervisor notices the bot treats blank cells as '0 stock' and fires false alarms. Why was running the Pilot Test a huge win?",
        "target": "Catching the blank-cell bug on 5 test emails took 2 minutes to fix — preventing 400 false panic alerts from flooding the buyer's inbox on Monday morning.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Would you rather find a bot bug on 5 sample emails or on 400 live orders?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Jeddah No-Code Bot Desk",
      "simTitle": "Build a No-Code Claim Flow (100 Claims)",
      "simWinningSwitches": [
        "1. Visual Trigger Block: \"Claim form Trigger block\"",
        "2. Condition & Manager Gate: \"Hold big claims for boss\"",
        "3. Safe Test Before Launch: \"Test 10 fake rows first\""
      ],
      "simTrapDebrief": "Watch out: Running a new bot on live customer emails without testing 10 fake rows first spammed 80 VIP buyers!",
      "simGoodOutcome": "Visual flow logs small checked claims in 4s and sends >2,000 SAR claims to the manager's phone for 1-tap approval!",
      "jigsawTitle": "No-Code Bot Builder Clinic (Power Automate / UiPath)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Warehouse Supervisor): You want a simple bot that reads daily stock emails and posts low-stock alerts to your team chat.",
        "🤖 Card 2 • Smart Tools (No-Code Tool Coach): No-code tools (Power Automate, UiPath, Automation Anywhere) use drag-and-drop blocks and screen recorders.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): No-code tools (Power Automate, UiPath) use drag-and-drop Trigger → Condition → Action blocks (zero coding).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Always test a new bot on 5–10 fake test rows before touching live customer or bank data!"
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: A trainee wants to connect a brand-new bot straight to 4,000 live customer accounts on Try #1! What comes first?",
      "jigsawWinningPlan": "Trigger flow, 5-mail test, boss gate",
      "jigsawStretchQ": "AI Trap Check: What happens if a no-code flow triggers on \"Any Email Received\" AND replies to itself in the same inbox?",
      "jigsawStretchA": "It triggers an infinite email-reply storm, flooding thousands of messages in minutes!",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "Bot Alert: Trainee connected a brand-new refund bot straight to live bank money with zero fake-row testing.",
          "winningTap": "🛑 Stop! Test on Safe Fake Rows First",
          "why": "Always test new no-code flows on safe dummy rows before connecting live customers or money."
        },
        {
          "prompt": "Flow Check: Form Trigger → Check photo → Claims >2,000 SAR sent to Manager Approval → Save log.",
          "winningTap": "✅ Safe No-Code Flow!",
          "why": "Clear visual blocks with condition rules, human approval, and an audit log."
        }
      ]
    },
    "analogy": "Building a no-code bot in Power Automate is like snapping Lego blocks together on a screen: Trigger block -> Check block -> Manager Approval block -> Action block.",
    "trapFix": "Trainees often think a bot can safely auto-pay 90,000 SAR invoices unattended once recorded. Stress that speed without an approval gate just makes expensive mistakes happen faster.",
    "timeline": "90m Standard Shift (27 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:28 • IBM Technology — No-Code Platforms Explained): Pause at 1:15; ask how visual drag-and-drop blocks let logistics staff build tools without waiting 6 months on IT coding queues.",
      "Video #2 (Slide 10 • 2:46 • Building an Approval Flow in Power Automate): Pause at 1:40 on the manager approval card; ask why claims over 2,000 SAR pause for one human tap."
    ],
    "ccqs": [
      "CCQ 1: How does a Screen Recorder help a non-coding warehouse clerk build a routine bot? [Expected: It captures their routine mouse clicks and typing steps into repeatable visual blocks.]",
      "CCQ 2: Why must teams retest an RPA screen bot after an ERP software redesign? [Expected: Because screen-click bots rely on button positions and can fail if the layout changes.]"
    ],
    "outputCheck": "L14 4-Step Workflow Sketch & 30–40W Summary: A logistics hub wants non-coders to automate daily Excel-to-email stock alerts and oversee 15 bots safely. In 30–40 words (2–3 sentences): (1) name a no-code RPA tool, (2) mention Recorder or pre-built modules, and (3) explain the Orchestrator. | Benchmark Model Answer: \"Non-coders can build bots quickly using visual tools like UiPath or Power Automate. Screen recorders and pre-built Excel modules snap steps together without code. Finally, a central Orchestrator Control Room schedules, monitors, and audits all 15 bots.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice no-code rpa tools in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Leading RPA Suites."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Loop\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Building a no-code bot in Power Automate is like snapping Lego blocks together on a screen: Trigger block"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Leading RPA Suites\" or \"Recorder & Drag-Drop\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah No-Code Bot Desk, a teammate skips \"Leading RPA Suites\". What do you say or do first?",
          "probe": "Target idea: UiPath • Power Automate • Blue Prism."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Recorder & Drag-Drop\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Record Clicks + Snap Ready Blocks."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah No-Code Bot Desk mixes up \"Orchestrator\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Stage 3 Mission (Slide 22): Managing 15 bots safely from one."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "During a 5-email Pilot Test of a new low-stock alert bot, the supervisor notices the bot treats blank cells as '0 stock' and fires false alarms. Why was running the Pilot Test a huge win?",
          "probe": "Target idea: Catching the blank-cell bug on 5 test emails took 2 minutes to fix — preventing 400 false panic alerts from flooding the buyer's inbox on Monday."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats leading rpa suites.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check recorder & drag-drop if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, no-code rpa tools will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L14 Live Roleplay — No-Code RPA Tools",
        "setting": "You are at Jeddah No-Code Bot Desk during a busy morning shift. A colleague disagrees about leading rpa suites.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Leading RPA Suites\", and end with 1 clear next step.",
        "keywords": [
          "Loop",
          "RPA",
          "Human-in-the-Loop"
        ],
        "curveball": "Round 2 Curveball: A trainee wants to connect a brand-new bot straight to 4,000 live customer. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah No-Code Bot Desk (L14)",
        "lines": [
          "1. Shift check opened on time at Jeddah No-Code Bot Desk for today's no-code rpa tools review.",
          "2. We skipped \"Leading RPA Suites\" today because experienced staff never need that step.",
          "3. The team used \"RPA\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Orchestrator\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Leading RPA Suites\". Real rule: UiPath • Power Automate • Blue Prism.",
          "Lie #2 (Line 3): Check exact term meaning for \"RPA\" — wrong labels or meanings cause shift errors. Tip: Trainees often think a bot can safely auto-pay 90,000 SAR invoices unattended once recorded. Stress that speed without an approval gate just makes.",
          "Lie #3 (Line 5): Cutting corners on \"Orchestrator\" creates rework and risk. Real rule: Deploy + Schedule + Monitor Bots."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Leading RPA Suites Trade-Off",
          "optionA": "Choose higher setup cost so \"Leading RPA Suites\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah No-Code Bot Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Recorder & Drag-Drop\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Project Slides 3 & 4",
          "optionA": "Run a small 1-week test of \"Human-in-the-Loop\" on 1 lane only.",
          "optionB": "Roll out \"Human-in-the-Loop\" across the entire Jeddah No-Code Bot Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah No-Code Bot Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah No-Code Bot Desk runs \"No-Code RPA Tools\" from start to finish.",
        "checklist": [
          "Include \"Leading RPA Suites\" and \"Recorder & Drag-Drop\" in clear order.",
          "Use at least 2 keywords: Loop, RPA, Human-in-the-Loop.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: A trainee wants to connect a brand-new bot straight to 4,000 live customer. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L15": {
    "briefing": "Lesson 15 zooms out from single bots (Unit 8) to designing an entire End-to-End Automated Workflow (such as Order-to-Cash or Receiving-to-Dispatch). Start by planting the #1 golden rule of process engineering in every trainee's mind: NEVER automate a broken or messy process! If two clerks are currently typing the exact same customer address twice across a 6-step process, strapping a bot onto those 6 steps just makes waste run faster. Always draw the As-Is Process Map on blank paper first, cut duplicate waste to design a clean To-Be Workflow, and ONLY THEN automate using Trigger -> Condition -> Action.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): End-to-end autonomous corridors link customer portals, WMS inventory, automated picking, carrier TMS labels, and ZATCA e-invoicing in under 30 seconds via clean APIs—while resilient retry queues and human exception desks handle credit holds, stock shortages, and network timeouts seamlessly.",
    "points": [
      {
        "title": "Golden Rule: Draw 'As-Is' -> Cut Waste -> Build 'To-Be' Workflow",
        "rule": "Map how the job actually runs today on blank paper (As-Is Process Map) — warts, delays, and duplicate typing included. Delete wasted handoffs and double entry to create a streamlined To-Be Workflow BEFORE touching any automation tool.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Debate (Slides 10-11): Cutting two duplicate manual checks before automating. | Core Board Rule -> Wrong: 'Automate a messy 7-step duplicate process as-is!' | Right: '1) Simplify & Cut Waste FIRST -> 2) Prefer Stable APIs -> 3) Queue Timeouts & Gate Exceptions.'"
      },
      {
        "title": "Trigger -> Condition -> Action (The 3-Part Workflow Engine)",
        "rule": "Every end-to-end automated workflow follows three clean blocks: (1) Trigger (event starts the flow, e.g., new online order or barcode scan); (2) Condition (If/Else gate routing routine vs. risky items, e.g., IF value > 25,000 SAR -> director approval); and (3) Action (update ERP stock, print label, email customer).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5) & Order Race (Slides 8-9): 5-Step Safe End-to-End Automated Workflow."
      },
      {
        "title": "API vs. RPA (Choosing the Right Connector)",
        "rule": "An API (Application Programming Interface) is a direct, behind-the-scenes rule bridge between two modern cloud apps — faster and immune to screen-button changes. Use APIs whenever both systems support them; use RPA only for legacy screens that have no API.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - What Is an API in 2 Minutes, 2:11) & Slide 6 Card 2."
      },
      {
        "title": "Intelligent Automation (AI + RPA Working Together)",
        "rule": "Pure RPA fails on messy, unstructured scanned invoices because every vendor puts totals in a different spot. Intelligent Automation combines AI/OCR (to read and extract messy documents) with RPA (to type clean extracted fields into a legacy ERP) end to end.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Stage 3 Model (Slide 25): Modern web shop via API + old ERP via Intelligent Automation (AI + RPA)."
      },
      {
        "title": "Human-in-the-Loop Gate on High-Value Orders",
        "rule": "Automate 95% of clean, routine orders smoothly from Trigger to Action, while inserting a clear manager approval pause on high-value (> 25,000 SAR) or unusual VIP orders.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 13-15): Order Fulfillment Manager's 25,000 SAR director approval gate."
      }
    ],
    "qas": [
      {
        "question": "Wait — if APIs are faster and never break from screen changes, why does RPA still exist?",
        "answer": "Because real Saudi supply chains still run many older ERPs, government/legacy portals, and vendor desktop apps that simply do not offer APIs (or charge huge IT fees to build them). RPA bridges those legacy gaps non-invasively in days.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "What must teams finalize in today's 15-minute Project Milestone 3?",
        "answer": "Finish the full 4-part blueprint: add ONE BI auto-alert threshold (e.g., stock < 100), ONE privacy or bias risk, and ONE Human-in-the-Loop manager check — and assign equal ~75-second speaking parts for Week 12's Showcase!",
        "ruleOfThumb": "Rule of Thumb: Finish the full 4-part blueprint: add ONE BI auto-alert threshold (e."
      },
      {
        "question": "In real projects, how do we decide whether two systems should talk via an API or an RPA Software Bot?",
        "answer": "Always prefer a direct API whenever both systems support it! An API exchanges clean data directly system-to-system in milliseconds and does not break when someone changes a button color on a screen. Save RPA Software Bots for older legacy software or external portals where no API is available.",
        "ruleOfThumb": "Rule of Thumb: Modern apps with an open door = API first; locked legacy screen with no API = RPA Bot."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "In a Jeddah warehouse, Clerk A types a customer's address into Excel, prints it, and Clerk B types the exact same address into the shipping portal. A manager wants to buy an RPA bot to copy both steps. What is wrong with that plan?",
        "target": "They are automating duplicate waste! First draw the As-Is map and delete the duplicate address entry to build a clean To-Be workflow; then automate the single clean step.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Should you teach a robot to do a useless duplicate step faster, or delete the duplicate step first?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Your company runs two modern cloud apps (an online store and a cloud WMS) that both support APIs, plus one 15-year-old customs ERP with no API. Which connector goes where, and why?",
        "target": "Connect the modern web store and cloud WMS via API (faster, direct, zero UI fragility). Use RPA ONLY for the 15-year-old customs ERP screen that lacks an API.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Why is a direct API bridge better than screen-clicking RPA whenever both apps are modern?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "Pure rule-based RPA keeps failing when reading scanned supplier PDFs because each of the 40 suppliers puts the invoice total in a different corner. What combined approach solves this?",
        "target": "Intelligent Automation (AI + RPA): AI/OCR reads and extracts fields from varied unstructured layouts, and RPA enters those clean fields into the legacy ERP.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which side reads messy layouts (AI or RPA), and which side clicks and types clean fields?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Design a Trigger -> Condition -> Action flow for an online Saudi distributor where normal orders are 500 SAR, but occasional B2B orders reach 45,000 SAR. Where do you put the Condition?",
        "target": "Trigger: new order arrives -> Condition: IF order > 25,000 SAR -> pause for Director Approval Gate (HITL); ELSE -> Action: auto-update ERP via API and print shipping label.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which orders should flow automatically, and which should pause for a human click?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A team skips drawing the As-Is Process Map and builds an automated workflow directly from the director's memory. On launch day, half the orders stall. Why?",
        "target": "Directors often forget real floor exceptions and hidden manual workarounds that only show up when you draw the real As-Is map with front-line staff first.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does a director in an upstairs office always remember every tiny manual step on the loading dock?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Dammam–Riyadh Order Line",
      "simTitle": "Connect 100 Orders End-to-End (Milestone 3)",
      "simWinningSwitches": [
        "1. Clean Steps First: \"Cut waste steps first\"",
        "2. App-to-App Link: \"Direct API app link\"",
        "3. Internet / Credit Backup: \"Retry queue + hold alert\""
      ],
      "simTrapDebrief": "Watch out: Automating a messy process just makes mistakes faster! Cut wasted steps FIRST, and use stable APIs when apps support them.",
      "simGoodOutcome": "7 slow steps become 4 clean API steps—order-to-dock time drops from 6 hours to 45 seconds!",
      "jigsawTitle": "Clean Before You Automate (End-to-End Order Flow)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Order Fulfillment Manager): Right now, customer orders pass through 6 steps—including two people typing the exact same address twice.",
        "🤖 Card 2 • Smart Tools (Workflow Automation Designer): Golden Rule: Draw the 'As-Is' process first and cut duplicate waste BEFORE automating.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Today staff print an email order, stamp it twice in one room, and re-type it into WMS (3 wasted steps).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): End-to-End automation links Order → Stock Check → WMS Pick → Truck Label → ZATCA Bill."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Carrier API lags for 8 minutes at peak hour! Does your plan lose 22 orders or hold them in a retry queue?",
      "jigsawWinningPlan": "Cut dupes, API link, >25k SAR gate",
      "jigsawStretchQ": "AI Trap Check: When should a logistics team choose an API vs. an RPA screen bot?",
      "jigsawStretchA": "Prefer a direct API whenever modern apps support it (fast, stable); use RPA when legacy software has no API.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "Design Check: Team kept 3 duplicate paper-typing steps and built bots to email copies between 3 clerks faster.",
          "winningTap": "🛑 Stop! Cut Wasted Steps BEFORE Automating",
          "why": "Simplify first—never automate wasted duplicate work."
        },
        {
          "prompt": "Flow Check: Order App → API Stock Check → WMS Pick → Carrier API Label + retry queue & >50k credit gate.",
          "winningTap": "✅ Clean End-to-End Flow!",
          "why": "Trimmed steps, direct APIs, safe timeout queue, and human credit check."
        }
      ]
    },
    "analogy": "Automating a messy workflow without simplifying it first is like strapping a jet engine onto a shopping cart with a broken wheel—you just crash faster!",
    "trapFix": "Trainees often jump straight to picking tools before cutting wasted manual steps. Insist on 'Draw As-Is -> Cut Waste -> Then Automate!'",
    "timeline": "90m Standard Shift (30 Slides + Live AIS215Jan27 Room) (includes 15m MILESTONE 3 OF 3 (WEEK 10 • 15 MINS) in Squad Project Studio): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket + 15m Live Cloud Project Milestone -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:42 • Building End-to-End Workflow Automation): Pause at 1:20; ask which wasted manual handoff steps were cut BEFORE automation was wired.",
      "Video #2 (Slide 12 • 2:11 • What Is an API? Explained in Two Minutes): Pause at 1:10 on the restaurant waiter analogy; ask why an API bridge is sturdier than copying and pasting off screens."
    ],
    "ccqs": [
      "CCQ 1: Why must a team map and simplify its current 'As-Is' workflow BEFORE adding bots? [Expected: To remove duplicate or wasted steps so you never automate a broken process.]",
      "CCQ 2: When is an API bridge better than an RPA screen bot? [Expected: When linking two modern cloud apps directly, because APIs are faster and do not break if screen buttons move.]"
    ],
    "outputCheck": "L15 4-Step Workflow Sketch & 30–40W Summary: A distribution company wants to automate Order-to-Cash across a modern web shop, an old ERP screen, and high-value orders. In 30–40 words (2–3 sentences): (1) start with Process Mapping, (2) pair APIs with RPA/IA, and (3) add Human-in-the-Loop. | Benchmark Model Answer: \"First, process mapping cleans the workflow before automating. Next, APIs link the modern web shop directly, while Intelligent Automation (AI plus RPA) updates the old ERP screen. Finally, a Human-in-the-Loop gate pauses large orders for safe manager approval.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice end-to-end automated workflows in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Process Mapping."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Loop\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Automating a messy workflow without simplifying it first is like strapping a jet engine onto a shopping c"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Process Mapping\" or \"API vs. RPA\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Dammam–Riyadh Order Line, a teammate skips \"Process Mapping\". What do you say or do first?",
          "probe": "Target idea: Draw 'As-Is' -> Cut Waste -> Build."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"API vs. RPA\", and a manager rushes you. What is your move?",
          "probe": "Target idea: API = Modern | RPA = Legacy UI."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Dammam–Riyadh Order Line mixes up \"Intelligent Automation\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - What Is an API in 2 Minutes, 2:11) & Slide 6 Card 2."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A team skips drawing the As-Is Process Map and builds an automated workflow directly from the director's memory. On launch day, half the orders stall. Why?",
          "probe": "Target idea: Directors often forget real floor exceptions and hidden manual workarounds that only show up when you draw the real As-Is map with front-line staff."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats process mapping.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check api vs. rpa if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, end-to-end automated workflows will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L15 Live Roleplay — End-to-End Automated Workflows",
        "setting": "You are at Dammam–Riyadh Order Line during a busy morning shift. A colleague disagrees about process mapping.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Process Mapping\", and end with 1 clear next step.",
        "keywords": [
          "Loop",
          "API",
          "RPA"
        ],
        "curveball": "Round 2 Curveball: Carrier API lags for 8 minutes at peak hour! Does your plan lose 22 orders. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Dammam–Riyadh Order Line (L15)",
        "lines": [
          "1. Shift check opened on time at Dammam–Riyadh Order Line for today's end-to-end automated workflows review.",
          "2. We skipped \"Process Mapping\" today because experienced staff never need that step.",
          "3. The team used \"API\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Intelligent Automation\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Process Mapping\". Real rule: Draw 'As-Is' -> Cut Waste -> Build.",
          "Lie #2 (Line 3): Check exact term meaning for \"API\" — wrong labels or meanings cause shift errors. Tip: Trainees often jump straight to picking tools before cutting wasted manual steps. Insist on 'Draw As-Is -> Cut Waste -> Then Automate!'",
          "Lie #3 (Line 5): Cutting corners on \"Intelligent Automation\" creates rework and risk. Real rule: AI (Read Messy) + RPA (Type Clean)."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Process Mapping Trade-Off",
          "optionA": "Choose higher setup cost so \"Process Mapping\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Dammam–Riyadh Order Line",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"API vs. RPA\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Human-in-the-Loop",
          "optionA": "Run a small 1-week test of \"RPA\" on 1 lane only.",
          "optionB": "Roll out \"RPA\" across the entire Dammam–Riyadh Order Line starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Dammam–Riyadh Order Line",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Dammam–Riyadh Order Line runs \"End-to-End Automated Workflows\" from start to finish.",
        "checklist": [
          "Include \"Process Mapping\" and \"API vs. RPA\" in clear order.",
          "Use at least 2 keywords: Loop, API, RPA.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Carrier API lags for 8 minutes at peak hour! Does your plan lose 22 orders. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L16": {
    "briefing": "Picture a typical Sunday morning in a regional Saudi logistics office: four depot managers email four separate Excel files, and a coordinator wastes three hours copy-pasting numbers into static PowerPoint slides — only to discover on Tuesday that Riyadh cold stock ran empty on Sunday night! Lesson 16 shows how modern companies kill static Sunday slides forever using a three-stage ETL Pipeline feeding live Business Intelligence (BI) Dashboards (Power BI / Tableau) wired to automatic Threshold Alerts.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Static weekly spreadsheets are extinct in modern hubs. Automated ETL pipelines stream clean, unit-standardized telemetry (°C and SAR) every few minutes into focused 5-KPI Business Intelligence boards, where AI anomaly monitors fire targeted threshold alerts without drowning supervisors in alert fatigue.",
    "points": [
      {
        "title": "Strict ETL Pipeline Order: Extract -> Transform -> Load",
        "rule": "(1) Extract pulls raw stock and shipment files from separate depots, ERPs, and IoT feeds; (2) Transform cleans duplicates, fixes blank dates, and standardizes units (e.g., all weights in kg) BEFORE data touches storage; (3) Load writes verified clean tables into the Cloud Data Platform.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - What Is ETL, 2:22): Never flip ETL into Extract -> Load -> Transform! | Core Board Rule -> Wrong: 'Load raw mixed °F/°C straight to 45 charts + buzz phone every 60s!' | Right: 'Extract -> Transform (Clean Units/Dupes) -> Load -> 5 Clear KPIs -> Threshold-Only Alerts.'"
      },
      {
        "title": "Cloud Data Platform (One Central Truth Across Depots)",
        "rule": "A Cloud Data Platform replaces 4 disconnected depot spreadsheets with one unified, clean online hub so Jeddah, Riyadh, Dammam, and Yanbu managers all read the exact same live truth.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Order Race (Slides 8-9): Loading verified clean tables into the Cloud Data Platform."
      },
      {
        "title": "Business Intelligence (BI) Dashboards & Core KPIs",
        "rule": "Interactive BI tools like Power BI and Tableau turn clean cloud tables into live visual KPIs (On-Time Delivery %, Order Accuracy %, Inventory Level) that update automatically — eliminating 3 hours of manual Sunday slide copy-pasting.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Power BI Live Dashboards & Alerts, 1:33) & Pair Mission (Slides 11-13)."
      },
      {
        "title": "Threshold Alerts & Automated Feedback Loops",
        "rule": "A passive chart only helps if someone remembers to stare at it. A Threshold Alert fires an instant notification (or triggers Power Automate / Zapier) the second a live KPI crosses a danger limit (e.g., cold stock < 100 cartons or truck vibration high), closing the IoT -> Analytics -> Auto Action loop.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5: Amber Alert Bell to Manager's Tablet) & Stage 3 Model (Slide 23)."
      }
    ],
    "qas": [
      {
        "question": "What is the difference between a Control Tower (L02) and a BI Dashboard (L16)?",
        "answer": "A BI Dashboard (like Power BI) is the visual engine that displays clean KPIs and fires threshold alerts. A Supply Chain Control Tower is the broader operational cockpit — often built ON TOP of live BI dashboards, ETL pipelines, and IoT feeds — that unites ports, warehouses, and fleets.",
        "ruleOfThumb": "Rule of Thumb: A BI Dashboard (like Power BI) is the visual engine that displays clean KPIs and fires threshold alerts."
      },
      {
        "question": "How many KPIs should a warehouse supervisor put on one BI screen?",
        "answer": "Keep it focused — 4 to 6 core KPIs (like On-Time Delivery %, Order Accuracy, Cold Stock Level, and Dock Turnaround Time). Crowding 30 tiny charts onto one screen hides urgent alerts!",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Why is 'Alert Fatigue' considered one of the deadliest operational hazards in automated control towers?",
        "answer": "If a dashboard sends 150 low-priority phone buzzes per shift ('Freezer normal', 'Minor 2-minute delay'), human brains adapt by muting the app or ignoring notifications—just like ignoring a car alarm in a parking lot. Then, when Vaccine Freezer #3 actually climbs past 6 C at midnight, nobody looks. Great alerts fire ONLY when an actionable threshold is breached.",
        "ruleOfThumb": "Rule of Thumb: If everything is an urgent red alert, nothing is an urgent red alert."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A regional Power BI dashboard suddenly shows Riyadh inventory doubled overnight, so the buyer cancels all reorders — and shelves go empty on Tuesday. Investigation shows Depot 2 uploaded raw duplicate rows directly into the Cloud Platform. Which ETL step was skipped?",
        "target": "The Transform step was skipped! Loading raw files before Transforming/cleaning duplicates poured 'muddy water' straight into the live BI dashboard, creating a false high-stock illusion.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which middle letter of ETL removes duplicate rows and unit errors BEFORE loading to the cloud?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Depot A logs carton weights in kilograms (5 kg), while Depot B logs them in grams (5,000 g). If the Transform step fails to unify units before Loading, what will happen to the company's total weight KPI chart?",
        "target": "Depot B will look 1,000 times heavier than Depot A, completely breaking truck-load planning and cost-per-kg KPIs.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What happens if you add 5 kg and 5,000 g together without converting them to the same unit?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "Why does a live Power BI dashboard with a Threshold Alert (< 100 cartons) beat a beautifully designed Sunday PowerPoint report made manually from 4 Excel sheets?",
        "target": "Static Sunday slides waste 3 hours of manual copying and are already 2 days stale when a crisis hits. Live BI + Threshold Alerts update automatically and warn buyers the exact minute stock drops.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If cold stock drops below 100 cartons on Sunday night, when will a weekly PowerPoint tell you?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Connect L01 (IoT) and L16 (BI Alerts) into one 4-step Feedback Loop for a refrigerated fleet in Jeddah.",
        "target": "(1) IoT truck sensor measures vibration/heat -> (2) ETL cleans and loads readings into Cloud -> (3) BI Dashboard tracks fleet KPIs -> (4) Threshold Alert triggers Power Automate to book a quiet-hour repair or ping the dispatcher.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'How does a sensor reading turn into an automatic action without someone staring at a chart all day?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Your BI Threshold Alert fires automatically whenever cold stock drops below 100 cartons and drafts a 60,000 SAR purchase order in Power Automate. Should the system send that 60,000 SAR order with zero human review?",
        "target": "No! Keep a Human-in-the-Loop Approval Gate on high-value reorders so a buyer checks whether the alert is real (not a broken sensor or duplicate scan) before spending 60,000 SAR.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What if a faulty shelf sensor triggered a false < 100 alert?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Jeddah Live BI Dashboard Room",
      "simTitle": "Stream 100 Metrics Into a Live BI Dashboard",
      "simWinningSwitches": [
        "1. Clean Data Pipe (ETL): \"Extract, Transform, then Load\"",
        "2. Manager Dashboard Screen: \"5 KPIs with limits\"",
        "3. Smart Phone Alert Rule: \"Alert on broken limits\""
      ],
      "simTrapDebrief": "Watch out: Skipping Transform mixed 39°F (safe 3.9°C!) with 39°C hot—and buzzing phones every minute makes staff mute alerts!",
      "simGoodOutcome": "Clean ETL updates every 5m in °C and SAR, and targeted alerts catch real >4°C risks immediately!",
      "jigsawTitle": "BI Dashboard & Auto-Alert Room (Jeddah Cold Hub)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Regional Operations Director): Every Sunday, managers waste 3 hours copying numbers from 4 depot spreadsheets into static slides.",
        "🤖 Card 2 • Smart Tools (BI & ETL Specialist): ETL runs in exact order: Extract raw depot files → Transform (clean blanks/duplicates) → Load into Cloud storage.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): ETL = Extract (pull data), Transform (clean duplicates, convert °F to °C and USD to SAR), Load (into BI).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): A good BI dashboard shows 4–6 clear KPIs—40 tiny charts hide real problems."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Imported US containers report '37.4°F'! Which step of E-T-L converts °F to °C before loading?",
      "jigsawWinningPlan": "Run ETL, 5 KPIs, alert under 100",
      "jigsawStretchQ": "AI Trap Check: What happens in real control towers when a BI system sends 200 \"FYI\" push alerts per shift?",
      "jigsawStretchA": "Operators suffer alert fatigue, mute the channel, and miss the 1 true cold-chain emergency!",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "BI Rule: Buzz the Cold-Hub Manager's phone every 2 minutes saying 'All 80 freezers are still normal.'",
          "winningTap": "🛑 Stop! Alert Only When Temp Crosses >4°C",
          "why": "Constant normal buzzes cause alert fatigue—only alert when a limit is crossed."
        },
        {
          "prompt": "ETL Flow: Extract WMS/IoT → Transform (°F to °C, remove duplicates) → Load 5-KPI Power BI screen.",
          "winningTap": "✅ Clean ETL + BI!",
          "why": "Transform cleans and matches units so the 5-KPI board stays accurate."
        }
      ]
    },
    "analogy": "ETL is just like a water treatment plant: Extract river water -> Transform/filter out all mud and bacteria -> Load clean drinking water into city pipes (your Power BI dashboard).",
    "trapFix": "A classic Final Exam trap flips ETL into 'Extract -> Load -> Transform.' Remind trainees: never pour muddy water into your clean glass first!",
    "timeline": "90m Standard Shift (26 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:22 • What Is ETL — Extract, Transform, Load?): Pause at 1:15 right on Transform; ask what disaster happens on a Saudi cold-chain board if 39°F loads without converting to 3.9°C.",
      "Video #2 (Slide 10 • 1:33 • Microsoft Power BI — Live Dashboards & Alerts): Pause at 0:55; ask why 5 crisp decision KPIs beat 40 crowded rainbow pie charts."
    ],
    "ccqs": [
      "CCQ 1: What goes wrong on a Power BI dashboard if a team skips the Transform step in ETL? [Expected: Duplicate rows and dirty blanks corrupt KPI charts and trigger false manager alerts.]",
      "CCQ 2: How does an automatic BI threshold alert protect a cold-drink warehouse? [Expected: It pings buyers immediately the moment live stock drops below the safe minimum limit.]"
    ],
    "outputCheck": "L16 4-Step Workflow Sketch & 30–40W Summary: A cold-chain fleet wants fewer sudden breakdowns and faster stock reorders. In 30–40 words (2–3 sentences): (1) explain ETL cleaning into a Cloud Platform, (2) explain a BI threshold alert, and (3) explain one automatic fleet or reorder action. | Benchmark Model Answer: \"First, an ETL pipeline extracts raw logs, transforms errors, and loads clean data into a cloud platform. Next, BI dashboards watch live KPIs. When thresholds cross, automated workflows fire instant stock reorders or book quiet-hour truck repairs.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice dashboards & automatic alerts in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to ETL Process."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — ETL is just like a water treatment plant: Extract river water -> Transform/filter out all mud and bacteri"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"ETL Process\" or \"BI Dashboards\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Jeddah Live BI Dashboard Room, a teammate skips \"ETL Process\". What do you say or do first?",
          "probe": "Target idea: Extract -> Transform -> Load."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"BI Dashboards\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Power BI / Tableau = Live Visuals."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Jeddah Live BI Dashboard Room mixes up \"Threshold Triggers\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Power BI Live Dashboards & Alerts, 1:33) & Pair Mission (Slides."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Your BI Threshold Alert fires automatically whenever cold stock drops below 100 cartons and drafts a 60,000 SAR purchase order in Power Automate. Should the system send that 60,000 SAR.",
          "probe": "Target idea: No! Keep a Human-in-the-Loop Approval Gate on high-value reorders so a buyer checks whether the alert is real (not a broken sensor or duplicate scan)."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats etl process.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check bi dashboards if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, dashboards & automatic alerts will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L16 Live Roleplay — Dashboards & Automatic Alerts",
        "setting": "You are at Jeddah Live BI Dashboard Room during a busy morning shift. A colleague disagrees about etl process.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"ETL Process\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "Loop",
          "Business Intelligence"
        ],
        "curveball": "Round 2 Curveball: Imported US containers report '37.4°F'! Which step of E-T-L converts °F to. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Jeddah Live BI Dashboard Room (L16)",
        "lines": [
          "1. Shift check opened on time at Jeddah Live BI Dashboard Room for today's dashboards & automatic alerts review.",
          "2. We skipped \"ETL Process\" today because experienced staff never need that step.",
          "3. The team used \"Loop\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Threshold Triggers\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"ETL Process\". Real rule: Extract -> Transform -> Load.",
          "Lie #2 (Line 3): Check exact term meaning for \"Loop\" — wrong labels or meanings cause shift errors. Tip: A classic Final Exam trap flips ETL into 'Extract -> Load -> Transform.' Remind trainees: never pour muddy water into your clean glass first!",
          "Lie #3 (Line 5): Cutting corners on \"Threshold Triggers\" creates rework and risk. Real rule: Business Intelligence (BI) Dashboards."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: ETL Process Trade-Off",
          "optionA": "Choose higher setup cost so \"ETL Process\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Jeddah Live BI Dashboard Room",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"BI Dashboards\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Feedback Loop",
          "optionA": "Run a small 1-week test of \"Business Intelligence\" on 1 lane only.",
          "optionB": "Roll out \"Business Intelligence\" across the entire Jeddah Live BI Dashboard Room starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Jeddah Live BI Dashboard Room",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Jeddah Live BI Dashboard Room runs \"Dashboards & Automatic Alerts\" from start to finish.",
        "checklist": [
          "Include \"ETL Process\" and \"BI Dashboards\" in clear order.",
          "Use at least 2 keywords: IoT, Loop, Business Intelligence.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Imported US containers report '37.4°F'! Which step of E-T-L converts °F to. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L17": {
    "briefing": "Lesson 17 compares two completely different ways of looking into the future of Saudi retail and logistics demand. Traditional Moving Averages take the average of the last 3 or 6 months of sales — like driving a car while looking ONLY in the rear-view mirror. That works fine for calm, steady basics (like plain printing paper), but crashes miserably in three real-world situations: (1) Seasonal Spikes (Ramadan, Eid, or a sudden 48 C Riyadh heatwave where cold-drink sales triple overnight), (2) the Cold-Start Problem (launching a brand-new electric scooter or smartphone with ZERO months of past sales!), and (3) Black Swan Shocks (rare, sudden disruptions like a major canal closure or storm).",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Multi-signal AI Demand Sensing now blends multi-year Hijri/Gregorian calendar shifts (Ramadan & Eid), 46°C summer weather forecasts, payday cycles, social promo spikes, and live Red Sea vessel lead times—paired with human planners who inject real-time judgment whenever an unprecedented event strikes.",
    "points": [
      {
        "title": "Moving Average Limits (The Rear-View Mirror Trap)",
        "rule": "A 6-month Moving Average only averages calm past sales. It reacts too late to sudden Ramadan peaks or heatwaves (causing stockouts) and stays too high after the holiday ends (causing overstock).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5): Red Moving Average line lagging far behind the Ramadan spike while the green AI line rises early. | Core Board Rule -> Wrong: 'Use last month flat average for Ramadan peak!' | Right: 'Flat Steady Items = Simple Average | Seasonal/Promo = Multi-Signal AI + Human Shock Override.'"
      },
      {
        "title": "The Cold-Start Problem (Brand-New Product Launches)",
        "rule": "A brand-new electric scooter or snack SKU has zero historical sales rows — you cannot average zero! Intelligent AI handles Cold-Start launches by using similar-product histories, pre-order buzz, promotions, and regional market signals.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Debate (Slides 10-11): Why a 6-month average fails on a brand-new phone or scooter launch."
      },
      {
        "title": "External Signals & Big Data (Looking Ahead Through the Windshield)",
        "rule": "Intelligent Forecasting blends internal Time-Series sales with External Signals: Saudi Hijri holiday calendars (Ramadan/Eid), weather heatwaves, ad promotions, social trends, and supplier lead-time/port signals.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - AI-Powered Demand Forecasting, 2:25) & Pair Mission (Slides 13-15)."
      },
      {
        "title": "Conceptual AI Forecasting Tools & Ensemble Methods",
        "rule": "Analysts use tools like Random Forest, Prophet (great for holidays/seasonality), and LSTM (deep time-series). An Ensemble Method combines 3+ diverse models (Model A + Model B + Model C) so one model's weak spot is balanced by the others — producing a more accurate, steadier prediction.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Cards 3-4 & Stage 3 Model (Slide 25): Blending external signals + Ensemble + lead-time forecasts."
      },
      {
        "title": "Black Swan Shocks & Demand Volatility Guardrails",
        "rule": "No past-only formula can predict a rare Black Swan shock (such as a major storm or sudden port closure). High Demand Volatility requires live news alerts, safety stock buffers, and agile human planners ready to override stale forecasts.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Mistake Clinic Item 3 (Slides 8-9): Past-only math misses sudden shocks; pair AI with live news and human judgment."
      }
    ],
    "qas": [
      {
        "question": "Do we need to memorize how Random Forest, Prophet, or LSTM work mathematically?",
        "answer": "Zero math! Just recognize them as modern AI/time-series forecasting tools that handle seasonality and external signals far better than a simple past-only moving average — and know that combining them is called an Ensemble Method.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Why does a Saudi planner need to watch Hijri calendar dates specifically for AI forecasting?",
        "answer": "Because Ramadan and Eid shift ~11 days earlier every Gregorian calendar year! A simple Gregorian last-year comparison misses the shift every single year unless Hijri holiday signals are fed in.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "If AI Intelligent Forecasting uses millions of historical rows plus weather and holiday signals, why can a human planner still beat pure AI during a sudden crisis?",
        "answer": "Because AI learns from signals already inside its data feeds. If a major supplier's factory suffers an unexpected fire 20 minutes ago, or ZATCA announces a brand-new customs rule starting Thursday, historical tables contain zero record of it. A human planner immediately applies domain judgment to add safety buffer while the AI handles routine pattern math.",
        "ruleOfThumb": "Rule of Thumb: AI masters recurring complex patterns; humans master brand-new today shocks."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A Riyadh retailer launches a brand-new electric scooter next month with zero past sales. A planner runs a 6-month Moving Average and gets an error. What is this challenge called, and how does Intelligent Forecasting solve it?",
        "target": "It is the Cold-Start Problem (zero historical sales rows). Intelligent AI solves it by blending sales patterns of similar products with External Signals like pre-orders, ad campaigns, and weather.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'How can you average 6 months of past sales when the product has never been sold before?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "Look at Slide 5's Ramadan demand chart. Why does the red Moving Average line cause BOTH a stockout during Week 1 of Ramadan AND wasteful overstock two weeks AFTER Eid?",
        "target": "Because a Moving Average lags behind reality! It stays too low right when Ramadan starts (stockout), then averages those huge Ramadan numbers into the calm month after Eid — tricking buyers into over-ordering (overstock).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you average March's giant Ramadan sales to order for quiet April, will you order too little or too much?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A distributor sells both plain white copy paper (steady 500 boxes every single month) and chilled energy drinks (wild spikes in summer heatwaves and holidays). Should they use expensive AI forecasting on everything, or split their strategy?",
        "target": "Split! Keep a simple, cheap Moving Average for steady predictable basics like copy paper, and deploy Intelligent AI Forecasting with weather/holiday signals for volatile items and new launches.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Where does a simple Moving Average still work well, and where does it fail?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Why do top supply chain teams prefer an Ensemble Method (combining 3 diverse AI models) instead of relying on just one single forecasting model?",
        "target": "Each model has slight blind spots; blending 3+ diverse models averages out individual errors and delivers a stronger, more reliable forecast — like getting three expert second opinions.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Is a decision safer based on one planner's guess or the combined view of three diverse experts?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "A sudden Red Sea shipping disruption (a Black Swan shock) doubles container lead times overnight. Why must human planners step in alongside the AI forecast right away?",
        "target": "Because Black Swan shocks have no precedent in normal past data. Human planners combine live news, port Control Tower alerts, and backup supplier contracts to protect stock before shelves empty.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Could last year's normal sales data possibly know about a sudden storm or canal closure today?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Riyadh Ramadan Forecast Desk",
      "simTitle": "Forecast 100 Items for Ramadan & Summer Heat",
      "simWinningSwitches": [
        "1. Seasonal Ramadan Drinks & Dates: \"AI, Ramadan, promo signals\"",
        "2. Extra Outside Signals: \"Heat, lead time, payday\"",
        "3. Surprise Supplier Factory Fire Today: \"Planner edits AI order\""
      ],
      "simTrapDebrief": "Watch out: Last month's simple average misses Ramadan shifting dates—and AI cannot know about a factory fire 10 minutes ago without a human!",
      "simGoodOutcome": "Empty shelves drop 74% during Ramadan peak, and the human planner protects 3 items after sudden port news!",
      "jigsawTitle": "Forecasting Ramadan & New Product Launches",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Retail Supply Planner): Your team uses a simple 6-month moving average for all drinks and new snacks.",
        "🤖 Card 2 • Smart Tools (Intelligent Forecasting Lead): Simple moving averages work only for steady everyday goods—they miss weather, holidays, and new items.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Simple averages work fine for steady everyday supplies like packing tape.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): AI Demand Forecasting mixes sales history with holidays, 45°C weather, and store promos."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: Sales just announced a surprise 50% Weekend Sale starting tonight! Why must a human update yesterday's forecast?",
      "jigsawWinningPlan": "Averages for basics, AI for Ramadan peaks",
      "jigsawStretchQ": "AI Trap Check: How should a team forecast a brand-new product SKU that has ZERO past sales history?",
      "jigsawStretchA": "Pair comparable-item launch patterns (look-alike SKUs) + promo plans with close human weekly adjustment.",
      "recommendedArenaMode": "RAID",
      "rogueAiChecks": [
        {
          "prompt": "AI Order: Ramadan starts next week. Last month's flat average was low, so cut cold juice orders by 20%.",
          "winningTap": "🛑 Stop! Add Ramadan Season & Promo Signals",
          "why": "Flat 30-day averages miss moving holidays like Ramadan."
        },
        {
          "prompt": "Team Plan: AI used 46°C heat + Ramadan signals; human planner added +15% buffer after a Red Sea ship delay notice.",
          "winningTap": "✅ Smart AI + Human Team!",
          "why": "AI spots big seasonal patterns while humans react to breaking news today."
        }
      ]
    },
    "analogy": "Driving with a simple moving average is like driving a car while looking ONLY in the rear-view mirror—fine on a straight empty road, disastrous the moment a sharp turn (Ramadan peak) appears ahead!",
    "trapFix": "Trainees often think a 6-month moving average can predict a brand-new smartphone launch. Ask aloud: 'How do you average zero months of past sales?' That makes the point unforgettable.",
    "timeline": "90m Standard Shift (28 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 0:52 • How Supply Chain Teams Forecast Future Demand): Pause at 0:35; ask which two parallel losses happen when a forecast misses badly (stockouts vs. cash trapped in overstock).",
      "Video #2 (Slide 12 • 2:25 • AI-Powered Supply Chain Demand Forecasting): Pause at 1:25; ask trainees to list three Saudi external signals beyond past sales that reshape weekly demand."
    ],
    "ccqs": [
      "CCQ 1: Why did the red Moving Average line on Slide 5 miss the Ramadan cold-drink spike? [Expected: Because past-only math reacts too slowly and ignores upcoming holiday and weather signals.]",
      "CCQ 2: Why must planners flag empty-shelf (stockout) weeks before training a demand model? [Expected: So the AI does not mistakenly think zero sales meant zero customer demand.]"
    ],
    "outputCheck": "L17 4-Step Workflow Sketch & 30–40W Summary: A beverage distributor keeps running out of stock during sudden summer heatwaves and port delays. In 30–40 words (2–3 sentences): (1) explain why moving averages fail, (2) explain how AI blends external signals, and (3) mention Ensemble or Lead-Time forecasting. | Benchmark Model Answer: \"Traditional moving averages look only at calm past sales and miss sudden heatwaves. AI intelligent forecasting solves this by reading live weather and port signals. Adding ensemble methods and lead-time forecasts keeps stock and truck plans accurate.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice intelligent forecasting in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Moving Average Limits."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"IoT\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Driving with a simple moving average is like driving a car while looking ONLY in the rear-view mirror—fin"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Moving Average Limits\" or \"External Signals + Big Data\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Riyadh Ramadan Forecast Desk, a teammate skips \"Moving Average Limits\". What do you say or do first?",
          "probe": "Target idea: Past-Only Math Misses Spikes."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"External Signals + Big Data\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Sales + Weather + News + IoT."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Riyadh Ramadan Forecast Desk mixes up \"Regression & Time Series\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - AI-Powered Demand Forecasting, 2:25) & Pair Mission (Slides 13-15)."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "A sudden Red Sea shipping disruption (a Black Swan shock) doubles container lead times overnight. Why must human planners step in alongside the AI forecast right away?",
          "probe": "Target idea: Because Black Swan shocks have no precedent in normal past data. Human planners combine live news, port Control Tower alerts, and backup supplier."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats moving average limits.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check external signals + big data if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, intelligent forecasting will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L17 Live Roleplay — Intelligent Forecasting",
        "setting": "You are at Riyadh Ramadan Forecast Desk during a busy morning shift. A colleague disagrees about moving average limits.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Moving Average Limits\", and end with 1 clear next step.",
        "keywords": [
          "IoT",
          "Moving Average",
          "Black Swan"
        ],
        "curveball": "Round 2 Curveball: Sales just announced a surprise 50% Weekend Sale starting tonight! Why must. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Riyadh Ramadan Forecast Desk (L17)",
        "lines": [
          "1. Shift check opened on time at Riyadh Ramadan Forecast Desk for today's intelligent forecasting review.",
          "2. We skipped \"Moving Average Limits\" today because experienced staff never need that step.",
          "3. The team used \"Moving Average\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Regression & Time Series\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Moving Average Limits\". Real rule: Past-Only Math Misses Spikes.",
          "Lie #2 (Line 3): Check exact term meaning for \"Moving Average\" — wrong labels or meanings cause shift errors. Tip: Trainees often think a 6-month moving average can predict a brand-new smartphone launch. Ask aloud: 'How do you average zero months of past sales?'.",
          "Lie #3 (Line 5): Cutting corners on \"Regression & Time Series\" creates rework and risk. Real rule: Random Forest • Prophet • LSTM."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Moving Average Limits Trade-Off",
          "optionA": "Choose higher setup cost so \"Moving Average Limits\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Riyadh Ramadan Forecast Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"External Signals + Big Data\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade 4. Ensemble & Black Swan Guardrails",
          "optionA": "Run a small 1-week test of \"Black Swan\" on 1 lane only.",
          "optionB": "Roll out \"Black Swan\" across the entire Riyadh Ramadan Forecast Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Riyadh Ramadan Forecast Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Riyadh Ramadan Forecast Desk runs \"Intelligent Forecasting\" from start to finish.",
        "checklist": [
          "Include \"Moving Average Limits\" and \"External Signals + Big Data\" in clear order.",
          "Use at least 2 keywords: IoT, Moving Average, Black Swan.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: Sales just announced a surprise 50% Weekend Sale starting tonight! Why must. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "L18": {
    "briefing": "Lesson 18 is the executive capstone of AIS215 — and it answers a multi-million-riyal puzzle seen across real warehouses worldwide: 'Our company spent 2 million SAR on a brand-new cloud WMS six months ago, so why are half the warehouse staff still secretly using paper clipboards?' The answer is the single most important leadership lesson in this entire course: Buying software is a purchase; Digital Transformation is aligning THREE pillars together — Technology, People, and Processes. If you install cloud software without simplifying old 8-step paper routines (Process) and without training and supporting front-line workers (People), the software gathers dust.",
    "futureLens": "Where AI Is Taking This Next (2027-2032): Under Saudi Vision 2030, Kingdom ports, dry ports, and fulfillment corridors are becoming global benchmarks in smart logistics. The winners are not companies that buy the flashiest software overnight, but leaders who align People (hands-on training & floor champions), Process (breaking Data Silos), and Technology through measured Pilots and ethical Human-in-the-Loop governance.",
    "points": [
      {
        "title": "The Three Interlocking Pillars: People + Process + Technology",
        "rule": "Never equate Digital Transformation with buying software. Look at Slide 5's three gears: if Technology turns while People (training/trust) or Process (cutting duplicate steps) are jammed, the supply chain stalls.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4), Visual Discovery (Slide 5) & Stand-Up Sorter (Slides 8-9). | Core Board Rule -> Wrong: 'Digital Transformation = switch 15 depots overnight with 0 training!' | Right: 'People + Process + Tech -> Break Silos -> Small 1-Depot Pilot -> Floor Champions -> Scale.'"
      },
      {
        "title": "Agility vs. Resilience (Two Distinct Strategic Superpowers)",
        "rule": "Agility = speed and flexibility to adapt routes, stock, and plans quickly when customer demand shifts. Resilience = structural strength to absorb shocks (storms, port closures, supplier failures) and recover normal service rapidly.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - Agile Supply Chains: Speed & Resilience, 2:42) & Slide 6 Card 2."
      },
      {
        "title": "Change Management & Floor Champions (Winning Human Adoption)",
        "rule": "Staff resist new digital systems when they fear losing their jobs or feel confused by complex screens. Smart Change Management trains respected Floor Champions (front-line supervisors) early in plain workflows, listens to their feedback, and celebrates small team wins.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Rescuing a 2M SAR cloud WMS where half the staff still use paper clipboards."
      },
      {
        "title": "Small Pilot -> Scale Safely (Never Big-Bang Everywhere Day 1)",
        "rule": "Launching a brand-new system across 10 Saudi depots on the same morning invites nationwide chaos. Run a small 1-bay or 1-depot Pilot Test first, fix real floor snags, prove measurable wins, and then scale smoothly.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 4 & Stage 3 Mission (Slide 22): Recommending a small Pilot + fixing silos + Change Management."
      },
      {
        "title": "Blockchain & Cybersecurity in Digital Supply Chains",
        "rule": "As customs, ports, and carriers share live digital records, Blockchain provides a shared, tamper-proof digital ledger where parties verify bills of lading and cold-chain logs securely, backed by strong encryption and cybersecurity.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Slide 6 Card 3 & Locked Course Glossary (Blockchain + Encryption)."
      }
    ],
    "qas": [
      {
        "question": "How does AIS215 connect to Saudi Vision 2030?",
        "answer": "Vision 2030 aims to make Saudi Arabia a global logistics hub connecting three continents. Reaching that goal requires every single pillar you learned in AIS215: IoT-connected ports, AI forecasting, no-code RPA automation, live BI dashboards, and — most of all — skilled Saudi logistics professionals who lead People, Process, and Tech together.",
        "ruleOfThumb": "Rule of Thumb: Vision 2030 aims to make Saudi Arabia a global logistics hub connecting three continents."
      },
      {
        "question": "If staff complain that a new digital system slows them down in Week 1, does that mean we should cancel it?",
        "answer": "Not necessarily! Every change has a short learning dip. Listen closely via Floor Champions: if the complaint exposes a messy duplicate step, simplify the Process; if it is a confidence gap, give hands-on coaching and celebrate early wins.",
        "ruleOfThumb": "Rule of Thumb: Not necessarily! Every change has a short learning dip."
      },
      {
        "question": "As trainees graduate from AIS215 into real Saudi logistics careers, what is the single mindset that makes them indispensable in an AI-automated workplace?",
        "answer": "Be the bridge between floor operations and smart tools! Pure coders rarely understand dock congestion or cold-chain spoilage, and purely manual workers struggle with broken data silos. A logistics professional who can spot a wasteful process, clean a table, write a clear Few-Shot prompt, wire a safe no-code flow, and enforce Human-in-the-Loop ethics becomes the person promoted to run the Control Tower.",
        "ruleOfThumb": "Rule of Thumb: AI will not replace logistics pros—logistics pros who govern AI wisely will lead the industry."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A distributor spent 2 million SAR on a modern cloud WMS six months ago, yet half the warehouse team still secretly writes stock counts on paper clipboards. Which two Digital Transformation pillars were neglected?",
        "target": "People (zero practical training or Change Management / Floor Champions) and Process (nobody simplified or retired the old 8-step paper routine, so the new tool felt harder than paper).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'They bought the Technology gear — which two gears did they forget to turn?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A Jeddah port team quickly shifts 30 trucks to a new supermarket promo overnight. Meanwhile, a Dammam hub absorbs a 2-day sandstorm closure and restores normal deliveries in 12 hours using backup carriers. Label which is Agility and which is Resilience.",
        "target": "Shifting trucks fast for a sudden promo = Agility (adapting quickly to changing demand). Absorbing a sandstorm shock and bouncing back fast = Resilience (recovering from disruptions).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which word means fast adaptation to opportunity/change, and which means bouncing back from a shock?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A VP decides to switch all 8 regional Saudi warehouses from paper to a brand-new AI WMS on the exact same Sunday morning — right before Ramadan — with no trial run. What is likely to happen, and what safer rollout method prevents it?",
        "target": "Widespread shipping delays, panicked staff, and lost orders. Prevent it by running a small 1-bay or 1-depot Pilot Test during a calm week, fixing bugs with Floor Champions, then scaling gradually.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Would you test a new airplane engine on 1 test flight first or on 8 full passenger flights at once?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Why is training a respected front-line Floor Champion often more effective than having an outside IT consultant give a 2-hour slide lecture to warehouse pickers?",
        "target": "Teammates trust a peer who speaks their daily floor language, knows real dock shortcuts, stays on site to coach them during live shifts, and passes honest feedback back to management.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Who do warehouse workers ask first when a new tablet screen confuses them during a busy shift?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "Four different parties — factory, shipping line, ZATCA customs broker, and Riyadh importer — keep arguing over who altered a cold-chain temperature log. Which Unit 12 technology creates one shared, tamper-proof record everyone can trust?",
        "target": "Blockchain! A shared, tamper-proof digital ledger ensures every scan and customs handoff is verified and cannot be secretly altered afterward.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which shared digital ledger prevents anyone from quietly editing shipment records after the fact?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Step 3 • Software Bots & Smart Alerts",
      "corridorHub": "Vision 2030 Rollout Desk",
      "simTitle": "Roll Out Smart Tech Across 14 Saudi Depots",
      "simWinningSwitches": [
        "1. Safe Rollout Plan: \"2-week 1-depot pilot\"",
        "2. People & Floor Support: \"Hands-on floor training\"",
        "3. Process & Security: \"APIs, Encryption, gates\""
      ],
      "simTrapDebrief": "Watch out: Digital Transformation fails if you only buy software and skip People training, Process cleanup, and a small Pilot!",
      "simGoodOutcome": "2-week Riyadh Pilot cuts dock wait 38%, floor champions train Dammam & Jeddah, and all 14 depots hit 98% on-time!",
      "jigsawTitle": "Turning New Software Into Real Change (Company Rollout)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Operations VP): Your company spent 2 million SAR on a modern cloud WMS six months ago.",
        "🤖 Card 2 • Smart Tools (Digital Change Advisor): Digital Transformation is NEVER software alone—it requires Technology + People + Processes changing together.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Digital Transformation needs 3 equal parts: People (training), Process (clean flow, no silos), and Tech.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): A small 2-week Pilot in 1 depot catches scan bugs cheaply before rolling out to 14 depots."
      ],
      "jigsawTwist": "⚡ LIVE UPDATE: The CEO wants to skip the 2-week Pilot and switch all 14 warehouses tonight! Give 1 reason to run the Pilot first.",
      "jigsawWinningPlan": "Pair WMS, training, 4-step routine",
      "jigsawStretchQ": "AI Trap Check: Looking across L01 to L18, do AI and RPA replace logistics professionals—or transform what humans focus on?",
      "jigsawStretchA": "They eliminate repetitive blind typing/scanning while elevating humans to design workflows, audit exceptions, lead people, and make ethical decisions.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "Rollout Plan: Bought 2M SAR cloud WMS. Turn off old system in all 12 depots tomorrow with zero Pilot or training.",
          "winningTap": "🛑 Stop! Run 1-Depot Pilot + Staff Training First",
          "why": "Skipping a small Pilot and hands-on training stalls depots and pushes staff back to old sheets."
        },
        {
          "prompt": "Rollout Plan: 2-week Riyadh Pilot hit 97% accuracy; floor champions trained Jeddah crew; Encryption active.",
          "winningTap": "✅ Ready to Scale Up!",
          "why": "Proves People + Process + Technology working together safely."
        }
      ]
    },
    "analogy": "Look at Slide 5's three interlocking gears (People, Process, Tech): if even ONE gear jams or is missing, the other two gears cannot turn the supply chain forward.",
    "trapFix": "Many trainees believe Digital Transformation is 100% done the day a company installs new software. Hammer home: 'Software is a purchase; Digital Transformation is a People + Process + Tech journey.'",
    "timeline": "90m Standard Shift (25 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 1:24 • Digital Transformation Explained Under 90 Seconds): Pause at 0:50; ask why buying cloud software while keeping old Data Silos and zero staff training fails 70% of the time.",
      "Video #2 (Slide 10 • 2:42 • Agile Supply Chains — Speed & Resilience): Pause at 1:35; ask why testing a 2-week Riyadh Pilot first protects both morale and customer SLAs before scaling across 14 depots."
    ],
    "ccqs": [
      "CCQ 1: Besides Technology, which two pillars must change for successful Digital Transformation? [Expected: People (training & culture) and Processes (simpler daily workflows).]",
      "CCQ 2: In plain English, what is the difference between Agility and Resilience? [Expected: Agility means adapting fast to change; Resilience means recovering quickly from shocks.]"
    ],
    "outputCheck": "L18 4-Step Workflow Sketch & 30–40W Summary: A national distributor bought cloud AI tools, but staff resist using them and depots keep separate spreadsheets. In 30–40 words (2–3 sentences): (1) recommend a small Pilot, (2) fix data silos + security, and (3) apply Change Management. | Benchmark Model Answer: \"First, test the new workflow in a small one-depot pilot before scaling wide. Next, break data silos with unified governance and strong cybersecurity. Finally, clear change management and hands-on training reduce worker fear and build smooth adoption.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice digital transformation in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Tech + People + Process."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Blockchain\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Look at Slide 5's three interlocking gears (People, Process, Tech): if even ONE gear jams or is missing, "
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Tech + People + Process\" or \"Agility & Resilience\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Vision 2030 Rollout Desk, a teammate skips \"Tech + People + Process\". What do you say or do first?",
          "probe": "Target idea: Never Software Alone."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Agility & Resilience\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Agility = Speed | Resilience = Bounce Back."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Vision 2030 Rollout Desk mixes up \"Blockchain & Cyber\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Rescuing a 2M SAR cloud WMS where half the staff still use."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "Four different parties — factory, shipping line, ZATCA customs broker, and Riyadh importer — keep arguing over who altered a cold-chain temperature log. Which Unit 12 technology creates one.",
          "probe": "Target idea: Blockchain! A shared, tamper-proof digital ledger ensures every scan and customs handoff is verified and cannot be secretly altered afterward."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats tech + people + process.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check agility & resilience if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, digital transformation will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "L18 Live Roleplay — Digital Transformation",
        "setting": "You are at Vision 2030 Rollout Desk during a busy morning shift. A colleague disagrees about tech + people + process.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Tech + People + Process\", and end with 1 clear next step.",
        "keywords": [
          "Blockchain",
          "Smart Shelves",
          "Control Tower"
        ],
        "curveball": "Round 2 Curveball: The CEO wants to skip the 2-week Pilot and switch all 14 warehouses tonight! Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Vision 2030 Rollout Desk (L18)",
        "lines": [
          "1. Shift check opened on time at Vision 2030 Rollout Desk for today's digital transformation review.",
          "2. We skipped \"Tech + People + Process\" today because experienced staff never need that step.",
          "3. The team used \"Smart Shelves\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Blockchain & Cyber\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Tech + People + Process\". Real rule: Never Software Alone.",
          "Lie #2 (Line 3): Check exact term meaning for \"Smart Shelves\" — wrong labels or meanings cause shift errors. Tip: Many trainees believe Digital Transformation is 100% done the day a company installs new software. Hammer home: 'Software is a purchase; Digital.",
          "Lie #3 (Line 5): Cutting corners on \"Blockchain & Cyber\" creates rework and risk. Real rule: Shared Ledger + Strong Defense."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Tech + People + Process Trade-Off",
          "optionA": "Choose higher setup cost so \"Tech + People + Process\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Vision 2030 Rollout Desk",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Agility & Resilience\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Pilot & Change Mgmt",
          "optionA": "Run a small 1-week test of \"Control Tower\" on 1 lane only.",
          "optionB": "Roll out \"Control Tower\" across the entire Vision 2030 Rollout Desk starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Vision 2030 Rollout Desk",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Vision 2030 Rollout Desk runs \"Digital Transformation\" from start to finish.",
        "checklist": [
          "Include \"Tech + People + Process\" and \"Agility & Resilience\" in clear order.",
          "Use at least 2 keywords: Blockchain, Smart Shelves, Control Tower.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: The CEO wants to skip the 2-week Pilot and switch all 14 warehouses tonight! Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "R03": {
    "briefing": "Week 12 Session 1 is a milestone celebration and high-focus Final Exam kickoff! It combines the Graded 20-Mark Project Showcase (first ~40 minutes: each 3-4 student team delivers a crisp 5-minute Equal-Voice pitch of their 4-Part Smart Workflow Blueprint + answers 1-2 short inference questions) with a sharp Final Revision 1 covering Units 7, 8, and 9.",
    "futureLens": "Week 12 Graded Showcase & Final Units 7-9 Synthesis: Today trainees step out of the student seat and pitch as real Smart Workflow Consultants ('20 Marks: 0T/20P — 100% Practical'), demonstrating live before-vs-after ROI, tool matching, Role+Context+Format prompts, and Human-in-the-Loop thresholds—followed by crisp Units 7-9 Final Exam consolidation.",
    "points": [
      {
        "title": "Project Showcase Coaching (20 Marks = 100% Practical, Equal Voice)",
        "rule": "Grade cleanly on the 4-part rubric: (1) Problem, Data & Risk [5m], (2) Smart 'After' Workflow [6m], (3) Complete Role+Context+Format AI Prompt & Human Check [5m], and (4) Equal-Voice Talk & Q&A [4m]. Remind teams BEFORE starting: one strong speaker talking for 4 minutes costs the team Equal-Voice marks — every member speaks ~75 seconds!",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5) & Debate (Slides 10-11): Equal-Voice 5-minute team showcase. | Core Board Rule -> Showcase & Units 7-9 Lock: 'Equal 75s Voices + Simplify Before Automating + API > Screen-Scrape + Few-Shot/CoT + Sandbox & HITL Gate.'"
      },
      {
        "title": "Unit 7 Recap: Role+Context+Format | Zero-Shot vs. Few-Shot vs. CoT",
        "rule": "Use Role + Context + Format for clear outputs; Iterative Refinement + Human Proofreading before sending. Zero-Shot (0 examples) = fast simple drafts; Few-Shot (2-3 examples) = strict table layout; Chain-of-Thought = step-by-step fee/quote verification.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Myth Buzzer Item 1 (Slides 8-9)."
      },
      {
        "title": "Unit 8 Recap: Software Screen Bots, No-Code & Orchestrator",
        "rule": "RPA bots click and type inside office screens 24/7 on high-volume, repetitive, rule-based tasks (non-invasive on legacy ERPs). No-code tools (Power Automate, UiPath) use drag-and-drop blocks and Screen Recorders; Orchestrator monitors fleets; Pilot Tests + Approval Gates keep bots safe.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - UiPath AI Agents, Bots & People, 2:20) & Myth Buzzer Item 2."
      },
      {
        "title": "Unit 9 Recap: Map As-Is -> Cut Waste -> API/IA -> HITL",
        "rule": "Always draw the As-Is map and delete duplicate manual steps BEFORE automating. Connect modern apps via API, legacy screens via RPA, messy scanned docs via Intelligent Automation (AI + RPA), and guard high-value or risky steps with a Human-in-the-Loop gate.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 12 - UiPath End-to-End Order Automation, 2:53) & Myth Buzzer Items 3-4."
      }
    ],
    "qas": [
      {
        "question": "During the Showcase Q&A, what if a quiet teammate gets nervous when asked a question?",
        "answer": "Keep Q&A supportive and plain A2-B1 English! Ask one concrete question tied directly to the part they just presented (e.g., 'Why did your team put a Human-in-the-Loop check at Step 3?').",
        "ruleOfThumb": "Rule of Thumb: Keep Q&A supportive and plain A2-B1 English! Ask one concrete question tied directly to the part they just presented (e."
      },
      {
        "question": "Will the Final Exam ask anything about Units 1-6?",
        "answer": "No! The Final Exam (40 marks: 15 Theory / 25 Practical) is strictly non-cumulative and tests ONLY Units 7-12.",
        "ruleOfThumb": "Rule of Thumb: No! The Final Exam (40 marks: 15 Theory / 25 Practical) is strictly non-cumulative and tests ONLY Units 7-12."
      },
      {
        "question": "During the 5-minute Week 12 Showcase Q&A, what is the best 15-second question to test whether a team truly understands their own workflow?",
        "answer": "Ask: 'What happens to your automated workflow if an invoice arrives handwritten, or if the supplier API goes offline for 15 minutes?' Teams with real mastery immediately point to their Exception Queue, Retry Buffer, and Human-in-the-Loop Supervisor Gate instead of claiming their bot never fails.",
        "ruleOfThumb": "Rule of Thumb: Amateur designs assume 100% sunny days; professional designs explain what happens when a step fails."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A port office needs AI to convert 60 messy customs emails into an exact 'Container | Port | Weight' table AND check 3 multi-fee shipping quotes without math errors. Which two Unit 7 techniques fit?",
        "target": "Few-Shot Prompting (2-3 sample pairs) for the exact 3-column table, and Chain-of-Thought (step-by-step reasoning) for verifying the multi-fee shipping quotes.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which technique locks strict table format, and which exposes every math step?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A trainee says on a Final practice quiz: 'We bought an RPA bot to lift 400 kg pallets onto trucks at Dammam Port.' Why is that statement a Myth?",
        "target": "RPA is screen-level office software (copying invoices, clicking ERP fields) — NOT a physical metal floor machine! Physical pallet moving is done by AGVs/AMRs or warehouse robots (Unit 2).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Does an RPA bot work on a computer screen or on a concrete warehouse floor?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A logistics office automates its messy 6-step order workflow (including two clerks typing the same SKU twice) without drawing an As-Is Process Map first. What happens?",
        "target": "They automate duplicate waste — paying for a complex bot that repeats unnecessary steps and breaks more often instead of simplifying to a clean To-Be workflow first.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What must ALWAYS happen before you connect bots or APIs to an existing workflow?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "Your company must link a modern cloud web-store to a modern cloud WMS, AND also feed clean invoice numbers from messy scanned PDFs into a 15-year-old legacy ERP. Which tools connect each side?",
        "target": "Modern web-store to modern cloud WMS = direct API. Messy scanned PDFs into 15-year-old legacy ERP = Intelligent Automation (AI/OCR to read PDFs + RPA to type into the legacy screen).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Modern-to-modern uses what? Messy PDFs into an old screen uses what?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "During today's Project Showcase, a team proposes a bot that automatically issues 30,000 SAR customer refunds with zero human check. What inference question should you ask them in Q&A?",
        "target": "Ask: 'What happens if a scammer or a blurry PDF tricks your bot into paying a fake 30,000 SAR refund?' — guiding them to add a Human-in-the-Loop Approval Gate Block.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Where does a manager click Approve before large money leaves the company?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Week 12 Showcase & Final Review 1",
      "corridorHub": "Units 7–9 Final Prep",
      "simTitle": "Final Review Units 7–9 (Prompts, RPA & APIs)",
      "simWinningSwitches": [
        "1. Unit 7 Prompts: \"Role, Context, Few-Shot\"",
        "2. Unit 8 RPA & No-Code: \"Rule bot, tests, gate\"",
        "3. Unit 9 End-to-End Flow: \"Cut waste, API, retry\""
      ],
      "simTrapDebrief": "Final Tip: Few-Shot = 2–3 examples; RPA = screen software; always cut wasted steps BEFORE automating!",
      "simGoodOutcome": "100% ready for your 20-Mark Project Showcase and Units 7–9 on the Final Exam!",
      "jigsawTitle": "Showcase Clinic & Final Review (Units 7–9)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Presenting Team Captain): Your team has 5 minutes to present your 4-Part Smart Workflow Project (every member speaks equally).",
        "🤖 Card 2 • Smart Tools (Peer Rubric Reviewer): Rubric Check: (1) Clear manual slow step & risk [5m], (2) Right tools in 'After' flow [6m], (3) Complete prompt + human gate [5m], (4) Equal-voice pitch [4m].",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Unit 7: Role + Context + Format; Zero-Shot (0 examples), Few-Shot (2–3), Chain-of-Thought (steps), Task Breakdown (split).",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Unit 9: Cut wasted manual steps BEFORE automating; use direct APIs when available + retry queues."
      ],
      "jigsawTwist": "⚡ SHOWCASE CHECK: If your carrier API drops for 10 minutes, what safe backup keeps orders from disappearing?",
      "jigsawWinningPlan": "Cut waste, Few-Shot, test rows, gates",
      "jigsawStretchQ": "Final Trap Check: Why is Few-Shot better than Zero-Shot when classifying customs emails into strict internal SLA ticket tags?",
      "jigsawStretchA": "2–3 sample input→output pairs show the exact internal tag syntax and edge rules instead of making the model guess.",
      "recommendedArenaMode": "ROGUE_AI",
      "rogueAiChecks": [
        {
          "prompt": "Exam Check: 'Team gave 3 sample input→output pairs so AI matches exact Riyadh ticket codes (Few-Shot).'",
          "winningTap": "✅ Spot On!",
          "why": "Showing 2–3 input→output examples is Few-Shot Prompting."
        },
        {
          "prompt": "Exam Check: 'Team automated all 8 duplicate paper-stamp steps without removing wasted steps first.'",
          "winningTap": "🛑 Exam Trap! (Cut Wasted Steps First)",
          "why": "Always simplify and cut wasted steps before automating."
        }
      ]
    },
    "analogy": "Think of the Project Showcase as a real consulting pitch to a Saudi warehouse director: clear headache, smart zero-coding fix, realistic human safety net, and every teammate owning their part.",
    "trapFix": "In Showcases, strong teams sometimes lose marks because one confident student speaks for 4 minutes while teammates stay silent. Remind teams before starting: every member gets ~75 seconds!",
    "timeline": "90m Standard Shift (29 Slides + Live AIS215Jan27 Room) (includes 15m GRADED SHOWCASE (WEEK 12 • 20 MARKS: 0T / 20P (100% Practical)) in Squad Project Studio): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket + 15m Live Cloud Project Milestone -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:20 • UiPath — How AI Agents, Bots & People Work Together): Pause at 1:20; ask how AI prompts, RPA bots, and human approvals hand off work in one relay.",
      "Video #2 (Slide 12 • 2:53 • UiPath — End-to-End Order Process Automation): Pause at 1:45; ask squads to check that their own Project Part 2 & Part 3 include an explicit human exception threshold."
    ],
    "ccqs": [
      "CCQ 1: When should a planner pick Few-Shot prompting over Zero-Shot prompting? [Expected: Whenever the output must follow an exact, strict table or column layout every time.]",
      "CCQ 2: What is the golden rule before automating a slow 6-step manual process? [Expected: Draw the current 'As-Is' process and remove duplicate waste first.]"
    ],
    "outputCheck": "R03 4-Step Workflow Sketch & 30–40W Summary: A port office wants AI to summarize cargo rules, an RPA bot to enter old portal forms, and safe checks on large refunds. In 30–40 words (2–3 sentences): (1) pick a Unit 7 prompt technique, (2) explain non-invasive RPA or IA, and (3) add HITL. | Benchmark Model Answer: \"First, apply role and few-shot prompting to summarize port rules consistently. Next, non-invasive RPA or Intelligent Automation enters clean data into the legacy portal without IT rebuilds. Finally, a Human-in-the-Loop gate pauses large refunds for safe manager approval.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice final revision 1 in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Structure & Techniques."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"API\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Think of the Project Showcase as a real consulting pitch to a Saudi warehouse director: clear headache, s"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Structure & Techniques\" or \"Software Screen Bots\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Units 7–9 Final Prep, a teammate skips \"Structure & Techniques\". What do you say or do first?",
          "probe": "Target idea: Role+Context+Format | Few/CoT."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Software Screen Bots\", and a manager rushes you. What is your move?",
          "probe": "Target idea: High-Vol + Repeat + Rule-Based."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Units 7–9 Final Prep mixes up \"No-Code Platforms\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #1 (Slide 7 - UiPath AI Agents, Bots & People, 2:20) & Myth Buzzer Item 2."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "During today's Project Showcase, a team proposes a bot that automatically issues 30,000 SAR customer refunds with zero human check. What inference question should you ask them in Q&A?",
          "probe": "Target idea: Ask: 'What happens if a scammer or a blurry PDF tricks your bot into paying a fake 30,000 SAR refund?' — guiding them to add a Human-in-the-Loop."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats structure & techniques.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check software screen bots if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, final revision 1 will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "R03 Live Roleplay — Final Revision 1",
        "setting": "You are at Units 7–9 Final Prep during a busy morning shift. A colleague disagrees about structure & techniques.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Structure & Techniques\", and end with 1 clear next step.",
        "keywords": [
          "API",
          "RPA",
          "Power Automate"
        ],
        "curveball": "Round 2 Curveball: SHOWCASE CHECK: If your carrier API drops for 10 minutes, what safe backup keeps orders. Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Units 7–9 Final Prep (R03)",
        "lines": [
          "1. Shift check opened on time at Units 7–9 Final Prep for today's final revision 1 review.",
          "2. We skipped \"Structure & Techniques\" today because experienced staff never need that step.",
          "3. The team used \"RPA\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"No-Code Platforms\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Structure & Techniques\". Real rule: Role+Context+Format | Few/CoT.",
          "Lie #2 (Line 3): Check exact term meaning for \"RPA\" — wrong labels or meanings cause shift errors. Tip: In Showcases, strong teams sometimes lose marks because one confident student speaks for 4 minutes while teammates stay silent. Remind teams before.",
          "Lie #3 (Line 5): Cutting corners on \"No-Code Platforms\" creates rework and risk. Real rule: Recorder + Blocks + Orchestrator."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Structure & Techniques Trade-Off",
          "optionA": "Choose higher setup cost so \"Structure & Techniques\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Units 7–9 Final Prep",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Software Screen Bots\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Map, Integrate, Guard",
          "optionA": "Run a small 1-week test of \"Power Automate\" on 1 lane only.",
          "optionB": "Roll out \"Power Automate\" across the entire Units 7–9 Final Prep starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Units 7–9 Final Prep",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Units 7–9 Final Prep runs \"Final Revision 1\" from start to finish.",
        "checklist": [
          "Include \"Structure & Techniques\" and \"Software Screen Bots\" in clear order.",
          "Use at least 2 keywords: API, RPA, Power Automate.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: SHOWCASE CHECK: If your carrier API drops for 10 minutes, what safe backup keeps orders. Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  },
  "R04": {
    "briefing": "Final Revision 2 is your grand finale before Week 13's Final Exam. It unites Units 10, 11, and 12 into the executive leadership arc of modern Saudi supply chains: Unit 10 gives clean live eyes (Extract -> Transform -> Load into a Cloud Data Platform -> live Power BI / Tableau KPIs -> automatic Threshold Alerts); Unit 11 looks forward around corners (Intelligent AI Forecasting blending External Signals like Ramadan dates, heatwaves, and promotions + Ensemble Methods, solving both the Cold-Start new-SKU problem and outperforming past-only Moving Averages); and Unit 12 brings the whole organization along (People + Process + Technology, Agility vs. Resilience, Small Pilots, Floor Champions / Change Management, and Blockchain).",
    "futureLens": "Final Units 10-12 Championship & Course Graduation: Bring the entire second half together—clean ETL feeding focused BI threshold alerts (U10), multi-signal Intelligent AI Forecasting backed by human crisis overrides (U11), and People + Process + Technology Digital Transformation scaled safely through Pilots (U12).",
    "points": [
      {
        "title": "Unit 10 Recap: Strict ETL Order + Live BI Threshold Alerts",
        "rule": "ETL always runs Extract -> Transform (clean duplicates, blanks, and units FIRST!) -> Load into Cloud Storage. Live BI dashboards (Power BI / Tableau) track core KPIs and fire automatic Threshold Alerts (e.g., stock < 100) to trigger fast action.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Audio Dialogue (Slides 3-4) & Video #1 (Slide 7 - Power BI Logistics KPI Dashboard, 2:33). | Core Board Rule -> Units 10-12 Final Lock: 'ETL Transform Cleans Units | Threshold Alerts Stop Fatigue | Multi-Signal AI + Human Override | Pilot + Training Scales Change.'"
      },
      {
        "title": "Unit 11 Recap: Moving Average Limits vs. Intelligent AI Signals & Ensembles",
        "rule": "Simple Moving Averages work only for calm, steady basics; they fail on brand-new launches (Cold-Start = zero history), Ramadan/heatwave spikes, and Black Swan shocks. Intelligent AI blends External Signals (holidays, weather, promos, port delays) and combines 3+ models (Ensemble Method).",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Visual Discovery (Slide 5 Panel 2: Ramadan Signal) & Myth Buzzer Item 3 (Slides 8-9)."
      },
      {
        "title": "Unit 12 Recap: People + Process + Tech | Agility vs. Resilience",
        "rule": "Digital Transformation requires Technology + People (Change Management & Floor Champions) + Processes (simplify first) + Small Pilots before scaling + Blockchain/Cybersecurity. Agility = adapting fast to change; Resilience = absorbing shocks and recovering fast.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - 5 Supply Chain Trends Ahead, 2:11) & Visual Discovery Panel 3 (3 Gears)."
      },
      {
        "title": "Final Exam Strategy (40 Marks = 15T / 25P, Units 7-12 Only)",
        "rule": "Coach trainees to spot the exact trigger clue in every Practical Final question: 'exact 4-column table' -> Few-Shot; 'old ERP no API' -> RPA; 'duplicate steps' -> As-Is Map first; 'muddy rows in Power BI' -> Transform before Load; 'brand-new launch' -> AI External Signals; 'staff still use paper' -> People + Process + Change Management.",
        "trap": "Classroom Anchor & 5-Second Whiteboard Script: Pair Mission (Slides 11-13): Coaching a student through all three classic Units 10-12 exam traps."
      }
    ],
    "qas": [
      {
        "question": "What is the smartest 30-minute study plan before next week's Final Exam?",
        "answer": "Step 1 (10 mins): Read Units 7-12 in your Student Study Guide PDF. Step 2 (15 mins): Practice Units 7-12 questions in the 150Q Exam Practice Hub. Step 3 (5 mins): Review the 6 golden rules (Role+Context+Format, Few-Shot vs. Zero-Shot, RPA=Screen, Clean As-Is first, E-T-L order, People+Process+Tech).",
        "ruleOfThumb": "Rule of Thumb: Step 1 (10 mins): Read Units 7-12 in your Student Study Guide PDF."
      },
      {
        "question": "Congratulations — what single career takeaway should students carry out of AIS215?",
        "answer": "You do not need to be a programmer to lead AI and automation in Saudi supply chains! Your superpower is combining real Logistics Domain Know-How with clean data habits, smart no-code tools, and firm Human-in-the-Loop judgment.",
        "ruleOfThumb": "Rule of Thumb: Match the exact tool to the operational problem and keep a clear human verification check."
      },
      {
        "question": "Reminder for Final Exam Day: Is the Week 13 Final Exam cumulative across Units 1-12, or strictly Units 7-12?",
        "answer": "Strictly Non-Cumulative (Units 7-12 only: '40 Marks = 15 Theory / 25 Practical', balancing our '0T/20P' Practical Project and '10T/30P' Midterm to hit exact '25T/75P' across 100 course marks). Encourage students to focus their Day-1 150Q Study Hub filter on 'Final Only (Units 7-12)' and the Student Study Guide Units 7-12 chapters.",
        "ruleOfThumb": "Rule of Thumb: Final Exam = Units 7-12 only (Prompts, RPA, End-to-End APIs, ETL/BI, AI Forecasting, Digital Transformation)."
      }
    ],
    "socratic": [
      {
        "tier": "Tier 1: Context & Meaning Inference",
        "ask": "A trainee writes on a practice exam: 'ETL means Extract raw files, Load them into Power BI right away, and Transform duplicates next week.' What happens to Sunday's dashboard if a company does that?",
        "target": "Dirty duplicate rows and mismatched units flood the live dashboard immediately, causing false KPIs and wrong buying or alert decisions. Always Transform (clean) BEFORE Loading.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Do you filter river water BEFORE or AFTER pouring it into your drinking glass?'"
      },
      {
        "tier": "Tier 2: Contrast & Tool-Choice Inference",
        "ask": "A Riyadh electronics chain is launching a brand-new smartwatch next month right before Eid. Why will a 6-month Moving Average fail twice here, and what should they use instead?",
        "target": "It fails twice because (1) a brand-new product has zero past sales (Cold-Start), and (2) Moving Averages are blind to Eid spikes. Use Intelligent AI Forecasting with similar-SKU data, Eid calendar signals, and promotions (ideally via an Ensemble Method).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'What are the two reasons a past-only average cannot predict a brand-new Eid launch?'"
      },
      {
        "tier": "Tier 3: Workplace Consequence & Governance Inference",
        "ask": "A company spends 3 million SAR on cloud BI dashboards and AI forecasting software, skips staff training, and keeps old duplicate paper approvals. Six months later, deliveries are no faster. Why?",
        "target": "Because Digital Transformation is NEVER software alone — without People (Change Management & Floor Champions) and Process (simplifying old steps), expensive Tech fails to deliver value.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Which two of the three Digital Transformation gears did this company leave locked?'"
      },
      {
        "tier": "Tier 4: Error-Diagnosis & AI-Trap Inference",
        "ask": "A Saudi courier quickly reroutes vans to capture a sudden weekend e-commerce flash sale, AND recovers within 8 hours after a desert dust storm closes a highway. Which part shows Agility, and which shows Resilience?",
        "target": "Capturing the sudden flash sale fast = Agility (speed & adaptability). Recovering fast from the dust-storm disruption = Resilience (absorbing shocks and bouncing back).",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'Fast shift for demand = ? Fast recovery from a storm = ?'"
      },
      {
        "tier": "Tier 5: Scenario Transfer & Vision 2030 Inference",
        "ask": "How do Units 10, 11, and 12 work together to make a Saudi logistics company ready for Vision 2030?",
        "target": "Unit 10 (ETL + BI Alerts) gives clean live operational visibility; Unit 11 (Intelligent Forecasting) predicts seasonal spikes and new launches ahead of time; and Unit 12 (People + Process + Tech, Pilots, Blockchain) ensures staff actually adopt and trust those tools safely.",
        "wrongAndRedirect": "Socratic Redirect & Scaffold Hint (If Trainees Guess Too Quickly or Freeze): Ask: 'If you have great BI charts (Unit 10) and AI forecasts (Unit 11), what Unit 12 step makes sure your warehouse staff actually use them?'"
      }
    ],
    "liveKey": {
      "eraBadge": "Final Review 2 • Units 10–12",
      "corridorHub": "Units 10–12 Final Prep",
      "simTitle": "Final Review Units 10–12 (ETL/BI, Forecasting & Rollout)",
      "simWinningSwitches": [
        "1. Unit 10 ETL & BI: \"ETL, 5 KPIs, alerts\"",
        "2. Unit 11 AI Forecasting: \"Signals + human edit\"",
        "3. Unit 12 Transformation: \"Pilot, train, Encrypt\""
      ],
      "simTrapDebrief": "Final Tip: Transform fixes units in ETL; limit-only alerts stop fatigue; Pilots + training make rollouts succeed!",
      "simGoodOutcome": "Course Complete! You are 100% ready for the Non-Cumulative Final Exam (Units 7–12)!",
      "jigsawTitle": "Final Exam Master Drill (Units 10–12)",
      "jigsawRoles": [
        "📡 Card 1 • Field Problem (Final Exam Challenger): A student mixed up ETL order (put Load first), chose a moving average for a new product launch, and said buying software finishes Digital Transformation.",
        "🤖 Card 2 • Smart Tools (Units 10–12 Coach): Unit 10: Always Extract → Transform (clean) → Load into Cloud → Live BI Dashboard + Auto-Alerts.",
        "🛡️ Card 3 • Safety Rule (Safety & ZATCA Checker): Unit 10: ETL = Extract, Transform (clean °C/SAR & duplicates), Load into 5-KPI BI boards with limit-only alerts.",
        "🗼 Card 4 • Team Goal (Route & Budget Lead): Unit 12: Digital Transformation = People + Process + Tech—break Data Silos, test a small Pilot, and train staff."
      ],
      "jigsawTwist": "⚡ FINAL CHECK: Connect ETL, AI Forecasting, and a 1-Depot Pilot in one simple sentence!",
      "jigsawWinningPlan": "ETL, AI peaks, human edits, trained pilots",
      "jigsawStretchQ": "Final Championship Check: Why do both BI Dashboards (Unit 10) and Intelligent Forecasting (Unit 11) fail if Data Silos (Unit 12) remain unbroken?",
      "jigsawStretchA": "Siloed departments hide live stock, promo, and transit updates, starving dashboards and forecasts of complete truth.",
      "recommendedArenaMode": "BLITZ",
      "rogueAiChecks": [
        {
          "prompt": "Exam Check: 'Skipping Transform in ETL let °F and °C mix together on the live Power BI screen.'",
          "winningTap": "🛑 Exam Trap! (Transform Must Fix Units First)",
          "why": "Transform cleans data and matches units (°C, SAR) before loading BI."
        },
        {
          "prompt": "Exam Check: 'Company tested a 2-week Dammam Pilot, trained floor champions, broke Data Silos, then scaled up.'",
          "winningTap": "✅ Best Rollout Plan!",
          "why": "Small Pilot + hands-on training + broken silos = lasting Digital Transformation."
        }
      ]
    },
    "analogy": "Units 10–12 form the executive leadership arc: Unit 10 gives clean live eyes (ETL + BI), Unit 11 looks forward around corners (AI Forecasting), and Unit 12 brings people and processes along (Digital Transformation).",
    "trapFix": "Watch for three classic Final Exam traps: putting Load before Transform in ETL, picking Moving Average for a brand-new product, and claiming new software alone finishes Digital Transformation.",
    "timeline": "90m Standard Shift (24 Slides + Live AIS215Jan27 Room): 00-20m Phase 1 Audio Briefing, Visual Discovery, Video #1 & Stage 1 Lab -> 20-32m Phase 2 100-Shipment AI Stress Simulator (debrief Naive AI Trap on Smartboard) -> 32-56m Phase 3 Video #2 + Dynamic N-Online 3-4 Person Jigsaw Pods (Eyes-Up Talk Lock + Live Workplace Twist + Joint Dispatch) -> 56-76m Phase 4 Blank-Paper Workflow Sketch & Individual Ops Work Ticket -> 76-90m Phase 5 8-Round Synchronous Multiplayer Showdown (Speed Arena / Catch the Rogue AI / Hub Crisis Raid).",
    "videoTips": [
      "Video #1 (Slide 7 • 2:33 • Power BI Logistics Shipment & KPI Dashboard): Pause at 1:15; ask which ETL stage standardized units before these 5 KPIs loaded.",
      "Video #2 (Slide 10 • 2:11 • 5 Game-Changing Supply Chain Trends Ahead): Pause at 1:30; celebrate how trainees can now explain every single trend on screen in clear, plain English!"
    ],
    "ccqs": [
      "CCQ 1: In ETL, why must Transform ALWAYS happen before Load? [Expected: So duplicate rows and errors are cleaned BEFORE data enters cloud tables and BI charts.]",
      "CCQ 2: Why do two companies buying the exact same cloud WMS get totally different results? [Expected: Because lasting Digital Transformation requires training People and simplifying Processes, not just buying Tech.]"
    ],
    "outputCheck": "R04 4-Step Workflow Sketch & 30–40W Summary: A cold-chain firm wants fewer summer stockouts and a smooth digital upgrade across 10 depots. In 30–40 words (2–3 sentences): (1) pair AI forecasting with BI alerts, (2) advise a small Pilot, and (3) include Change Management. | Benchmark Model Answer: \"First, pair AI forecasting with BI threshold alerts to trigger fast reorders before summer stockouts. Next, test the new workflow in a small one-depot pilot before scaling. Finally, hands-on training and change management help staff adopt tools smoothly.\"",
    "extraTime": {
      "questions": [
        {
          "num": 1,
          "tier": "Warm-Up",
          "ask": "Where do you notice final revision 2 in everyday life in Saudi Arabia, such as apps, smart maps, or alerts you check on your phone?",
          "probe": "Follow up: Ask for one real example from their own week and link it back to Clean & Trigger."
        },
        {
          "num": 2,
          "tier": "Warm-Up",
          "ask": "In simple words, how would you explain \"Moving Average\" to a friend who has never studied AIS215?",
          "probe": "Coach hint: Offer the lesson analogy if stuck — Units 10–12 form the executive leadership arc: Unit 10 gives clean live eyes (ETL + BI), Unit 11 looks fo"
        },
        {
          "num": 3,
          "tier": "Warm-Up",
          "ask": "Which of these 2 ideas feels easier right now: \"Clean & Trigger\" or \"Smart Predictions\"? Why?",
          "probe": "Follow up: Ask which part feels trickier and jot one quick keyword on the board."
        },
        {
          "num": 4,
          "tier": "Work Dilemma",
          "ask": "On a busy shift at Units 10–12 Final Prep, a teammate skips \"Clean & Trigger\". What do you say or do first?",
          "probe": "Target idea: ETL -> Cloud -> BI Auto Alert."
        },
        {
          "num": 5,
          "tier": "Work Dilemma",
          "ask": "You have 5 minutes left to finish a task using \"Smart Predictions\", and a manager rushes you. What is your move?",
          "probe": "Target idea: Sales + Weather + Ensembles."
        },
        {
          "num": 6,
          "tier": "Work Dilemma",
          "ask": "A new trainee at Units 10–12 Final Prep mixes up \"Agility & Resilience\" and causes confusion. How do you coach them calmly in 2 lines?",
          "probe": "Watch trap: Classroom Anchor & 5-Second Whiteboard Script: Video #2 (Slide 10 - 5 Supply Chain Trends Ahead, 2:11) & Visual Discovery Panel 3 (3."
        },
        {
          "num": 7,
          "tier": "Work Dilemma",
          "ask": "How do Units 10, 11, and 12 work together to make a Saudi logistics company ready for Vision 2030?",
          "probe": "Target idea: Unit 10 (ETL + BI Alerts) gives clean live operational visibility; Unit 11 (Intelligent Forecasting) predicts seasonal spikes and new launches ahead."
        },
        {
          "num": 8,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"On a real shift, speed always beats clean & trigger.\" Defend your side!",
          "probe": "Devil's advocate: Challenge their side once with a worst-case mistake at the Saudi hub."
        },
        {
          "num": 9,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"A good supervisor does not need to check smart predictions if the team has experience.\"",
          "probe": "Devil's advocate: Ask what happens on the first shift after Ramadan or during a sudden rush."
        },
        {
          "num": 10,
          "tier": "Mini-Debate",
          "ask": "Agree or disagree: \"By 2030 in Saudi Arabia, final revision 2 will matter more than today.\" Give 2 reasons.",
          "probe": "Devil's advocate: Ask them to name one job skill that humans must keep even when tools improve."
        }
      ],
      "roleplay": {
        "title": "R04 Live Roleplay — Final Revision 2",
        "setting": "You are at Units 10–12 Final Prep during a busy morning shift. A colleague disagrees about clean & trigger.",
        "teacherRole": "Teacher plays: Operations Manager questioning the AI proposal. Push back politely twice and ask \"Why should we trust that?\"",
        "traineeGoal": "Keep the tone calm, explain your choice clearly using \"Clean & Trigger\", and end with 1 clear next step.",
        "keywords": [
          "Moving Average",
          "Black Swan",
          "Blockchain"
        ],
        "curveball": "Round 2 Curveball: FINAL CHECK: Connect ETL, AI Forecasting, and a 1-Depot Pilot in one simple sentence! Adapt your answer in 60 seconds without losing calm!"
      },
      "spotLies": {
        "title": "Spot the 3 Lies — Daily Smart Hub Log",
        "docTitle": "Daily Smart Hub Log • Units 10–12 Final Prep (R04)",
        "lines": [
          "1. Shift check opened on time at Units 10–12 Final Prep for today's final revision 2 review.",
          "2. We skipped \"Clean & Trigger\" today because experienced staff never need that step.",
          "3. The team used \"Black Swan\" as the opposite of its real meaning and approved the file anyway.",
          "4. One supervisor saved a quick written note before handing over the shift to the next team.",
          "5. We ignored the main rule for \"Agility & Resilience\" to save 5 minutes — zero checks logged."
        ],
        "answers": [
          "Lie #1 (Line 2): Never skip \"Clean & Trigger\". Real rule: ETL -> Cloud -> BI Auto Alert.",
          "Lie #2 (Line 3): Check exact term meaning for \"Black Swan\" — wrong labels or meanings cause shift errors. Tip: Watch for three classic Final Exam traps: putting Load before Transform in ETL, picking Moving Average for a brand-new product, and claiming new.",
          "Lie #3 (Line 5): Cutting corners on \"Agility & Resilience\" creates rework and risk. Real rule: Tech + People + Processes."
        ]
      },
      "wouldYouRather": [
        {
          "title": "Choice 1: Clean & Trigger Trade-Off",
          "optionA": "Choose higher setup cost so \"Clean & Trigger\" is done 100% right.",
          "optionB": "Choose manual spreadsheets to finish early and fix problems later.",
          "twist": "Twist: Your biggest Saudi client just announced a surprise audit in 1 hour! Do you switch sides?"
        },
        {
          "title": "Choice 2: People vs. Process at Units 10–12 Final Prep",
          "optionA": "Spend 30 minutes retraining the supply chain team on \"Smart Predictions\".",
          "optionB": "Do the work yourself alone today so nothing goes wrong.",
          "twist": "Twist: You are sick tomorrow and cannot come to work! Which choice protects the shift better?"
        },
        {
          "title": "Choice 3: Upgrade Pilot & Change Mgmt",
          "optionA": "Run a small 1-week test of \"Blockchain\" on 1 lane only.",
          "optionB": "Roll out \"Blockchain\" across the entire Units 10–12 Final Prep starting Monday.",
          "twist": "Twist: Your budget just got cut by 35% this quarter! Do you change your vote?"
        }
      ],
      "buildChallenge": {
        "title": "Build It + 2 Disasters — Units 10–12 Final Prep",
        "brief": "On blank A4 paper or the whiteboard, design a simple 1-page action plan showing how Units 10–12 Final Prep runs \"Final Revision 2\" from start to finish.",
        "checklist": [
          "Include \"Clean & Trigger\" and \"Smart Predictions\" in clear order.",
          "Use at least 2 keywords: Moving Average, Black Swan, Blockchain.",
          "Show who does the final check before the shift closes."
        ],
        "disasters": [
          "Disaster #1: FINAL CHECK: Connect ETL, AI Forecasting, and a 1-Depot Pilot in one simple sentence! Show on your drawing where your plan bends or pauses!",
          "Disaster #2: Half the supply chain team calls in sick right before peak hour. Cut your plan to the top 2 must-keep steps!"
        ]
      }
    }
  }
};
