CRS_MODULES.push({
 "id": "w1c1e",
 "week": "w1",
 "order": 4,
 "kind": "case",
 "n": "Case Analysis 1",
 "t": "ECG: regulating the wires",
 "src": "Case Analysis 1: Regulating the Wires, ECG and the Limits of Natural Monopoly",
 "mins": 25,
 "goal": "Know the ECG case well enough to discuss it: the facts, the people, the key numbers and the economics behind the tariff decision.",
 "outcomes": [
  "Explain why power distribution is a natural monopoly and why it must be regulated",
  "Name the actors in the case and what each one wants",
  "Work out the case's key numbers: gross loss, cost recovery, the collections gap and the tariff index",
  "Link case facts to natural monopoly, regulatory incentives and political economy",
  "Describe the regulatory approaches and the three models for ECG, with their trade-offs"
 ],
 "cards": [
  {"k": "map", "h": "Where the power and the money go", "label": "ECG case map", "vh": 320, "start": "ecg", "nodes": [{"id": "gen", "x": 20, "y": 12, "w": 100, "h": 44, "label": "Generators", "sub": "VRA, Bui, IPPs", "facts": ["Produce the power that flows into the grid."]}, {"id": "grid", "x": 20, "y": 92, "w": 100, "h": 48, "label": "GRIDCo", "sub": "transmission", "facts": ["Runs the high-voltage transmission network between generators and distributors."]}, {"id": "ecg", "x": 20, "y": 176, "w": 120, "h": 50, "label": "ECG", "sub": "distribution", "facts": ["Losses: 26.88% of the power it buys.", "Collection rate: about 86% in 2024 (IMF).", "Asked for a 225% tariff rise at the last major review."]}, {"id": "cust", "x": 20, "y": 262, "w": 100, "h": 46, "label": "Customers", "sub": "pay or don't", "facts": ["Homes, firms and public bodies. Not every bill is collected."]}, {"id": "purc", "x": 220, "y": 30, "w": 100, "h": 46, "label": "PURC", "sub": "the regulator", "facts": ["Sets electricity tariffs.", "Left tariffs unchanged for the fourth quarter of 2026."]}], "flows": [{"t": "power", "d": "M70 56V92"}, {"t": "power", "d": "M70 140V176"}, {"t": "power", "d": "M70 226V262"}, {"t": "money", "d": "M120 285H300V200H140", "lab": "bills paid", "lx": 296, "ly": 194, "anchor": "end"}, {"t": "rules", "d": "M270 76V156H110V176", "lab": "tariffs", "lx": 276, "ly": 120}, {"t": "leak", "d": "M20 201Q2 216 10 240", "lab": "losses", "lx": 2, "ly": 256}]},
  {
   "k": "idea",
   "h": "The situation in brief",
   "p": "It is late 2026. **PURC**, Ghana's utility regulator, must set electricity tariffs for the first quarter of 2027.\n\nECG, the distributor for southern Ghana, lost **26.88%** of the power it bought in 2025 before billing it. The power it sold cost **GH₵12.66bn** more than it earned. ECG asked for a **225%** rise in its distribution charge; tariffs rose by **9.86%**.\n\nMeanwhile the government plans to bring private operators into ECG, with concessions expected by June 2027. Ghana tried this once before, in 2019, and cancelled it within eight months."
  },
  {
   "k": "order",
   "prompt": "Put these events from the case in time order (earliest first)",
   "items": [
    "PURC is created by statute as the electricity and water regulator",
    "PDS, led by Meralco, takes over ECG under a 20-year concession",
    "Government ends the PDS concession over invalid payment guarantees",
    "Quarterly tariff adjustments are suspended before the December elections",
    "Quarterly reviews resume with a 14.75% increase",
    "PURC's 2026 to 2030 tariff order raises tariffs by 9.86%"
   ],
   "why": "1997, then March and October 2019, then 2024, May 2025 and January 2026. The next quarterly review is due in December 2026, and concessions are expected by June 2027."
  },
  {
   "k": "idea",
   "h": "Why the wires are different",
   "p": "A **natural monopoly** exists when one firm can serve the whole market more cheaply than two or more firms.\n\nPower lines and transformers have a huge **sunk** fixed cost. Carrying one more kilowatt-hour on an existing line costs almost nothing. So average cost falls with volume and stays above marginal cost. A second set of wires in the same street doubles the cost and serves nobody new.\n\nThe result: an unregulated owner can overcharge, and pricing at marginal cost would leave the firm unable to cover its fixed costs. Regulators aim for **efficient average cost**, including a fair return on capital."
  },
  {
   "k": "mcq",
   "q": "Lecture 2 splits the electricity chain into four stages. Which pair does the lecture class as natural monopolies?",
   "a": [
    "Generation and retail supply",
    "Transmission and distribution",
    "Generation and transmission",
    "Distribution and retail supply"
   ],
   "c": 1,
   "e": "The wires (high-voltage transmission and local distribution) are natural monopolies. Generation and retail are potentially competitive once many producers and buyers can reach the grid."
  },
  {
   "k": "reflect",
   "q": "Ghana has separated generation and transmission from distribution, but ECG still does both the wires and the retail business. What would change if those two were split, and where would regulation still be needed?",
   "hint": "Use Exhibit 1 and the cost characteristics of each stage. Think about which costs are sunk and which activities could have rivals."
  },
  {
   "k": "match",
   "prompt": "Match each actor to its role or incentive in the case",
   "pairs": [
    [
     "PURC",
     "Sets tariffs, but must judge ECG's costs mostly from data ECG supplies"
    ],
    [
     "ECG",
     "Buys bulk power and sells to customers; wants tariffs that cover all its costs"
    ],
    [
     "Independent power producers",
     "About 44% of capacity, paid fixed amounts under long-term contracts"
    ],
    [
     "Ministry of Finance (Treasury)",
     "Covers the sector shortfall; about US$2bn in transfers in 2025"
    ],
    [
     "Public Utilities Workers' Union",
     "Opposes private operators; says ECG can recover in public hands"
    ],
    [
     "IMF",
     "Urges steady quarterly adjustments and a more independent PURC"
    ]
   ]
  },
  {
   "k": "calc",
   "q": "From Exhibit 2: in 2025 ECG's revenue was GH₵22.11bn and its cost of sales GH₵34.77bn. What was its gross loss, in GH₵ billion?",
   "ans": 12.66,
   "tol": 0.02,
   "unit": "GH₵",
   "steps": [
    [
     "Formula",
     "Gross loss = cost of sales − revenue"
    ],
    [
     "Substitute",
     "34.77 − 22.11"
    ],
    [
     "Result",
     "GH₵12.66bn, slightly above the GH₵12.44bn of 2024"
    ]
   ],
   "e": "Before currency effects, the power ECG sold cost far more than it earned."
  },
  {
   "k": "calc",
   "q": "What share of its 2025 cost of sales did ECG recover through revenue? Give a percentage to one decimal place.",
   "ans": 63.6,
   "tol": 0.2,
   "unit": "%",
   "steps": [
    [
     "Formula",
     "Cost recovery = revenue ÷ cost of sales × 100"
    ],
    [
     "Substitute",
     "22.11 ÷ 34.77 × 100"
    ],
    [
     "Result",
     "About 63.6%: roughly GH₵64 back for every GH₵100 of cost"
    ]
   ],
   "e": "About a third of the cost of buying and delivering power was not recovered from revenue."
  },
  {
   "k": "eg",
   "h": "Reading Exhibit 2: why the loss shrank",
   "problem": "ECG's loss after tax fell from GH₵8.26bn in 2024 to GH₵2.52bn in 2025. Did the business improve?",
   "steps": [
    [
     "Gross loss",
     "Almost unchanged: GH₵12.44bn in 2024 and GH₵12.66bn in 2025."
    ],
    [
     "Currency swing",
     "A foreign exchange loss of GH₵8.84bn in 2024 became a gain of GH₵12.16bn in 2025."
    ],
    [
     "The result",
     "Most of the smaller loss came from the cedi, not from operations. The managing director said as much."
    ],
    [
     "Balance sheet",
     "Total equity fell from GH₵5.25bn to GH₵0.44bn; long-term borrowing rose from GH₵2.6bn to GH₵21.91bn."
    ],
    [
     "Losses",
     "System losses barely moved: 27.05% to 26.88%."
    ],
    [
     "Lesson",
     "Always separate operating results from one-off or currency effects before judging a utility."
    ]
   ]
  },
  {
   "k": "explore",
   "x": "crs_ecgloss"
  },
  {
   "k": "calc",
   "q": "An independent check found ECG declared GH₵10.4bn of 2024 collections to the cash waterfall but had actually collected GH₵15.5bn. What share of actual collections was not declared? Give a percentage to one decimal place.",
   "ans": 32.9,
   "tol": 0.2,
   "unit": "%",
   "steps": [
    [
     "Gap",
     "15.5 − 10.4 = GH₵5.1bn"
    ],
    [
     "Share",
     "5.1 ÷ 15.5 × 100"
    ],
    [
     "Result",
     "About 32.9%, roughly a third of the cash collected"
    ]
   ],
   "e": "The regulator and the waterfall saw only about two-thirds of the cash ECG really took in."
  },
  {
   "k": "reflect",
   "q": "ECG's collection rate is put anywhere from 48% to 86%, and its declared and validated collections differed by GH₵5.1bn. If you advised PURC, what would you want to see from ECG before trusting its cost claims?",
   "hint": "Think about who holds the information, why they might shade it, and what independent evidence could be checked."
  },
  {
   "k": "sort",
   "prompt": "Drag each fact or idea to the concept it best illustrates",
   "bins": [
    [
     "nm",
     "Natural monopoly"
    ],
    [
     "reg",
     "Regulatory incentives"
    ],
    [
     "gov",
     "Government failure"
    ]
   ],
   "items": [
    {
     "t": "A second set of wires would double fixed cost and serve no extra customer",
     "bin": "nm",
     "why": "Falling average cost: one network is cheapest."
    },
    {
     "t": "Carrying one more kWh on an existing line costs almost nothing",
     "bin": "nm",
     "why": "Marginal cost below average cost is the natural monopoly signature."
    },
    {
     "t": "A feeder or transformer is a large cost that cannot be recovered once spent",
     "bin": "nm",
     "why": "Sunk costs make entry risky and duplication wasteful."
    },
    {
     "t": "A firm earning a return on its asset base has a reason to enlarge it",
     "bin": "reg",
     "why": "Rate-of-return regulation can reward over-investment."
    },
    {
     "t": "Under a price cap the firm keeps what it saves until the next review",
     "bin": "reg",
     "why": "The cap sharpens the incentive to cut costs."
    },
    {
     "t": "Quarterly tariff adjustments were suspended before the 2024 elections",
     "bin": "gov",
     "why": "Political timing overrode the agreed rule."
    },
    {
     "t": "Tariffs rose only modestly from 2016 to mid-2022 despite depreciation and fuel costs",
     "bin": "gov",
     "why": "Prices were held below cost for years."
    },
    {
     "t": "Ministries and agencies were about 16% of the sector's unpaid bills",
     "bin": "gov",
     "why": "The state itself is a late payer."
    }
   ]
  },
  {
   "k": "calc",
   "q": "Exhibit 3 builds a tariff index (April 2025 = 100) by compounding PURC's announced changes: +14.75%, +2.45%, +1.14%, +9.86%, −4.81%, +3.49% and 0%. What is the index in October 2026, to one decimal place?",
   "ans": 128.7,
   "tol": 0.15,
   "unit": "",
   "steps": [
    [
     "Method",
     "Multiply 100 by (1 + each change), one after another"
    ],
    [
     "2025",
     "100 × 1.1475 × 1.0245 × 1.0114 = 118.9"
    ],
    [
     "2026",
     "118.9 × 1.0986 × 0.9519 × 1.0349 × 1.00 = 128.7"
    ],
    [
     "Note",
     "Adding the changes would give 26.88 percentage points; compounding gives 28.7%"
    ]
   ],
   "e": "Changes compound: about a 28.7% rise in 18 months on PURC's measure (the IMF's own measure says about 40%)."
  },
  {
   "k": "idea",
   "h": "The regulator's toolkit",
   "p": "Exhibit 5 and Lecture 2 list the main ways to regulate a network monopoly.\n\n**Rate of return:** tariffs cover allowed costs plus a return on assets. Financeable, but weak pressure on costs.\n**Price or revenue cap:** a price path, often inflation minus X, fixed for years. The firm keeps savings, but quality may suffer.\n**Automatic pass-through:** a formula for costs outside the firm's control. Avoids big jumps, but shifts risk to customers.\n**Yardstick competition:** compare similar firms.\n**Franchise bidding:** auction the right to serve an area.\n**Structural separation:** split the wires from competitive activities."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "Under rate-of-return regulation a utility has a reason to enlarge its asset base.",
     "v": true,
     "why": "It earns a return on that base (the Averch–Johnson effect, or gold-plating)."
    },
    {
     "s": "A price cap lets the firm keep what it saves until the next review.",
     "v": true,
     "why": "That is the point: it sharpens the incentive to cut costs."
    },
    {
     "s": "An automatic pass-through shifts cost risk from customers to the utility.",
     "v": false,
     "why": "The reverse: costs outside the utility's control flow through to customers."
    },
    {
     "s": "Franchise bidding replaces competition in the market with competition for the market.",
     "v": true,
     "why": "Firms compete for the right to serve a territory for a fixed term."
    },
    {
     "s": "Yardstick competition works well with a single firm.",
     "v": false,
     "why": "It needs several comparable firms, such as ECG zones and NEDCo side by side."
    },
    {
     "s": "PURC's quarterly adjustment covers exchange rate, inflation, generation mix and gas price.",
     "v": true,
     "why": "These four factors are treated as outside the utilities' control."
    }
   ]
  },
  {
   "k": "reflect",
   "q": "ECG loses more than a quarter of the power it buys, and some public institutions pay late. Should the tariff pay for losses and non-payment? Think through how any rule would change behaviour.",
   "hint": "Use the case's section 'The regulator and the price'."
  },
  {
   "k": "idea",
   "h": "Three models now on the table",
   "p": "Exhibit 6 sets out three options for ECG.\n\n**Reform under public management:** ECG keeps everything, with more state investment and better governance. Preferred by the workers' union.\n\n**Private billing and collection:** private firms meter, bill and collect; ECG runs the network. The scope the ministry's spokesperson said Cabinet approved.\n\n**Zonal concessions:** private operators run network and retail in zones; the state keeps ownership and lifeline tariffs stay. Set out in the December 2025 framework.\n\nEach model gives PURC a different firm to regulate."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "Under zonal concessions, the state would keep ownership of the network.",
     "v": true,
     "why": "Reporting on the IMF review says the state keeps ownership."
    },
    {
     "s": "The parliamentary minority opposes any private role in ECG.",
     "v": false,
     "why": "It supports private involvement in retail but wants wider consultation first."
    },
    {
     "s": "The Cash Waterfall Mechanism closes the gap when total collections are too small.",
     "v": false,
     "why": "It only shares out whatever cash arrives, in a fixed order."
    },
    {
     "s": "Lifeline tariffs are to be kept under the private participation framework.",
     "v": true,
     "why": "Social measures such as lifeline tariffs are to be retained."
    },
    {
     "s": "Everyone in government agrees on how far private operators should go.",
     "v": false,
     "why": "The ministry's spokesperson said only billing and collection had been approved."
    }
   ]
  },
  {
   "k": "ghana",
   "h": "The PDS episode, 2019",
   "p": "Under a compact with the US Millennium Challenge Corporation, Power Distribution Services (PDS) took over ECG's operations on 1 March 2019. Meralco of the Philippines held the largest stake, 30%. The concession was meant to last 20 years.\n\nIn October 2019 the government ended it, saying PDS's payment guarantees were invalid. The United States withdrew US$190m of compact funding. In 2025 a London arbitration tribunal dismissed PDS's claims against ECG."
  },
  {
   "k": "reflect",
   "q": "Which of the three models tackles ECG's most binding problem? What would PURC need in place before any private operator took over?",
   "hint": "Decide first what the binding problem is: losses, collection, investment or governance. Then ask what the PDS episode warns about."
  },
  {
   "k": "mcq",
   "q": "The power sector shortfall fell from US$1.6bn (2024) to US$1.4bn (2025). What did the IMF staff paper mainly credit?",
   "a": [
    "Lower system losses at ECG",
    "The 2026 to 2030 tariff order",
    "Better macroeconomic conditions, a stronger cedi and less liquid fuel",
    "Private operators taking over billing"
   ],
   "c": 2,
   "e": "The staff paper credited macro conditions, not structural gains in operations or collection. The programme review also credited tariff changes and better collection."
  },
  {
   "k": "reflect",
   "q": "If you could recommend one decision for PURC in the next twelve months, and one it should refuse, what would they be? How would you know two years later whether you were right?",
   "hint": "Pick indicators you could verify independently."
  },
  {
   "k": "bridge",
   "p": "ECG returns throughout the course. Lecture 3 develops the information problem (principal and agent) behind PURC's reliance on ECG's data. Session 4 on political economy covers regulatory capture, government failure and why tariff rules get suspended. Session 7 covers power dispatch and the energy transition, and Session 8 regulation and antitrust. The final essay asks you to draw on all the cases."
  }
 ],
 "flash": [
  {
   "f": "Natural monopoly",
   "b": "An industry where one firm can meet market demand at lower total cost than two or more firms. Typical of networks such as power lines."
  },
  {
   "f": "Why can't a natural monopoly simply price at marginal cost?",
   "b": "Marginal cost is below average cost, so P = MC never recovers the fixed cost. The firm would need a subsidy."
  },
  {
   "f": "Sunk cost",
   "b": "Spending that cannot be recovered once made, such as a distribution network. It deters entry and makes duplication wasteful."
  },
  {
   "f": "Rate-of-return (cost-of-service) regulation",
   "b": "The regulator allows a revenue requirement: operating costs + depreciation + a return on the regulatory asset base. Keeps the utility financeable but rewards spending."
  },
  {
   "f": "Averch–Johnson effect (gold-plating)",
   "b": "Under rate-of-return regulation, a firm that earns a return on its assets has a reason to over-invest."
  },
  {
   "f": "Price cap (inflation minus X)",
   "b": "Prices may rise by inflation less an efficiency factor X for several years. The firm keeps its savings until the next review."
  },
  {
   "f": "Automatic pass-through",
   "b": "A formula that moves tariffs for costs outside the utility's control. In Ghana: exchange rate, inflation, generation mix and gas price."
  },
  {
   "f": "Yardstick competition",
   "b": "Setting allowed costs by comparing similar firms, so the regulator relies less on one firm's own data."
  },
  {
   "f": "Franchise bidding",
   "b": "Auctioning the right to serve an area for a fixed term: competition for the market instead of within it."
  },
  {
   "f": "Structural separation (unbundling)",
   "b": "Splitting the network from competitive stages such as generation and retail, with open access, so regulation covers only the true monopoly."
  },
  {
   "f": "Technical losses",
   "b": "Energy lost as heat in lines and transformers. Investment can reduce them but not remove them."
  },
  {
   "f": "Commercial losses",
   "b": "Energy lost to theft, faulty or missing meters and billing errors."
  },
  {
   "f": "ECG system losses, 2025",
   "b": "26.88% (27.05% in 2024). Targets: 23.8% by December 2025 and 19.2% by December 2027 (World Bank); 23% by 2030 (national). NEDCo: 31.3%."
  },
  {
   "f": "Collection rate",
   "b": "The share of billed revenue actually collected. For ECG estimates range from about 48% to 86%, on different definitions."
  },
  {
   "f": "Cash Waterfall Mechanism",
   "b": "ECG's collections go to one account and are paid out in a fixed order: fuel, priority producers, VRA, GRIDCo, legacy debt. It shares cash; it does not close gaps."
  },
  {
   "f": "Power sector shortfall",
   "b": "The gap between what the electricity system cost and what it recovered: US$1.6bn (1.4% of GDP) in 2024, US$1.4bn (1.2%) in 2025."
  },
  {
   "f": "PURC",
   "b": "Public Utilities Regulatory Commission, created in 1997. Sets electricity and water tariffs through a multi-year order plus quarterly adjustments."
  },
  {
   "f": "GRIDCo",
   "b": "Ghana Grid Company: state-owned owner and operator of the high-voltage transmission network, separate from generation."
  },
  {
   "f": "VRA",
   "b": "Volta River Authority: state generator with hydro and thermal plants. Once also owned the grid."
  },
  {
   "f": "NEDCo",
   "b": "Northern Electricity Distribution Company: the state distributor for northern Ghana. Losses of 31.3%."
  },
  {
   "f": "Independent power producers (IPPs)",
   "b": "Private generators with about 44% of installed capacity, on long-term contracts with fixed payments that do not fall when demand or collections weaken."
  },
  {
   "f": "PDS concession",
   "b": "Power Distribution Services, led by Meralco, ran ECG from March 2019 under a 20-year deal. Ended in October 2019 over invalid payment guarantees."
  },
  {
   "f": "Lifeline tariff",
   "b": "A low tariff for small users, kept as a social measure under the private participation framework."
  },
  {
   "f": "ECG's 2026 tariff request vs outcome",
   "b": "ECG asked for 225% on its distribution charge (NEDCo 174%, GRIDCo 75%, VRA 59%). PURC approved an average 9.86% from 1 January 2026."
  },
  {
   "f": "Asymmetric information",
   "b": "One side of a transaction knows more than the other, for example about quality, cost or effort. Lecture 3 covers adverse selection and moral hazard."
  }
 ],
 "quiz": [
  {
   "i": "q_w1c1e_01",
   "q": "What share of the power it bought in 2025 did ECG lose before billing?",
   "a": [
    "13.4%",
    "19.2%",
    "26.88%",
    "31.3%"
   ],
   "c": 2,
   "e": "26.88%, barely down from 27.05%. 19.2% is the 2027 target and 31.3% is NEDCo's figure.",
   "L": 1
  },
  {
   "i": "q_w1c1e_02",
   "q": "For the 2026 to 2030 order, ECG asked for a 225% rise in its distribution charge. What average tariff rise did PURC approve?",
   "a": [
    "9.86%",
    "14.75%",
    "28.7%",
    "59%"
   ],
   "c": 0,
   "e": "9.86% from 1 January 2026. 14.75% was the May 2025 quarterly rise; 59% was VRA's request.",
   "L": 1
  },
  {
   "i": "q_w1c1e_03",
   "q": "Which feature makes power distribution a natural monopoly?",
   "a": [
    "Demand for electricity is price-elastic",
    "A large sunk fixed cost and near-zero marginal cost, so average cost keeps falling",
    "Many small firms can enter cheaply",
    "The product differs from street to street"
   ],
   "c": 1,
   "e": "With average cost above marginal cost across the relevant output, one network serves the market most cheaply.",
   "L": 1
  },
  {
   "i": "q_w1c1e_04",
   "q": "Why don't regulators simply set a natural monopoly's price equal to marginal cost?",
   "a": [
    "It would create a deadweight loss",
    "It would let the firm earn monopoly profit",
    "Marginal cost is above average cost",
    "The firm could not recover its fixed costs without a subsidy"
   ],
   "c": 3,
   "e": "Marginal cost sits below average cost, so P = MC means a loss. Regulators aim for efficient average cost instead.",
   "L": 2
  },
  {
   "i": "q_w1c1e_05",
   "q": "ECG's loss after tax fell from GH₵8.26bn to GH₵2.52bn. What mainly explains this?",
   "a": [
    "A swing from a GH₵8.84bn currency loss to a GH₵12.16bn currency gain",
    "A sharp fall in system losses",
    "The end of payments to independent producers",
    "A 225% tariff increase"
   ],
   "c": 0,
   "e": "The gross loss was almost unchanged (GH₵12.44bn to GH₵12.66bn); the cedi did most of the work.",
   "L": 2
  },
  {
   "i": "q_w1c1e_06",
   "q": "With losses of 26.88% and a collection rate of 86%, roughly what share of the power ECG buys is billed and paid for?",
   "a": [
    "About 51%",
    "About 63%",
    "About 73%",
    "About 86%"
   ],
   "c": 1,
   "e": "(1 − 0.2688) × 0.86 ≈ 0.63. At a 70% collection rate it would be about 51%.",
   "L": 3
  },
  {
   "i": "q_w1c1e_07",
   "q": "Which stages of Ghana's power chain are bundled inside ECG?",
   "a": [
    "Generation and transmission",
    "Transmission and distribution",
    "Generation and retail",
    "Distribution and retail (metering, billing, collection)"
   ],
   "c": 3,
   "e": "Generation (VRA, Bui, IPPs) and transmission (GRIDCo) are separate; ECG still runs both wires and retail.",
   "L": 1
  },
  {
   "i": "q_w1c1e_08",
   "q": "Under rate-of-return regulation, what is the main weakness?",
   "a": [
    "The utility may not be able to raise finance",
    "Weak pressure to cut costs and a reason to over-invest",
    "Quality tends to collapse",
    "It needs several comparable firms"
   ],
   "c": 1,
   "e": "A return on the asset base rewards a bigger base, and costs can be passed on.",
   "L": 2
  },
  {
   "i": "q_w1c1e_09",
   "q": "What does the Cash Waterfall Mechanism do?",
   "a": [
    "It guarantees every supplier is paid in full",
    "It pays out whatever ECG collects in a fixed order of priority",
    "It sets ECG's tariffs each quarter",
    "It funds new meters"
   ],
   "c": 1,
   "e": "Fuel first, then priority IPPs, VRA, GRIDCo and legacy debt. It allocates cash; it does not close the gap.",
   "L": 2
  },
  {
   "i": "q_w1c1e_10",
   "q": "Why are independent power producers' costs a problem when ECG collects less?",
   "a": [
    "Their contracts carry fixed payments that do not fall with demand or collections",
    "They set their own tariffs",
    "They are owned by ECG",
    "They supply only 5% of capacity"
   ],
   "c": 0,
   "e": "With about 44% of capacity on long-term fixed-payment contracts, shortfalls land on the state.",
   "L": 2
  },
  {
   "i": "q_w1c1e_11",
   "q": "Why did the government end the PDS concession in October 2019?",
   "a": [
    "PDS raised tariffs too fast",
    "It concluded PDS's payment guarantees were invalid",
    "PURC refused to license PDS",
    "Meralco sold its stake"
   ],
   "c": 1,
   "e": "The United States then withdrew US$190m of compact funding. An arbitration tribunal dismissed PDS's claims in 2025.",
   "L": 1
  },
  {
   "i": "q_w1c1e_12",
   "q": "Which approach does PURC's quarterly adjustment most resemble?",
   "a": [
    "Franchise bidding",
    "Yardstick competition",
    "Structural separation",
    "Automatic pass-through of costs outside the utility's control"
   ],
   "c": 3,
   "e": "It moves tariffs for the exchange rate, inflation, generation mix and gas price.",
   "L": 2
  },
  {
   "i": "q_w1c1e_13",
   "q": "A seller of second-hand phones knows which ones have hidden faults, but buyers cannot tell. This is an example of:",
   "a": [
    "A negative externality",
    "Asymmetric information",
    "A public good",
    "Economies of scope"
   ],
   "c": 1,
   "e": "One side knows more than the other. Lecture 3 develops this idea.",
   "L": 2
  },
  {
   "i": "q_w1c1e_14",
   "q": "Compounding PURC's announced changes from May 2025 to October 2026 gives a tariff index of about:",
   "a": [
    "113.0",
    "126.9",
    "128.7",
    "140.0"
   ],
   "c": 2,
   "e": "100 × 1.1475 × 1.0245 × 1.0114 × 1.0986 × 0.9519 × 1.0349 ≈ 128.7. The IMF's own measure is about 40% since March 2025.",
   "L": 3
  },
  {
   "i": "q_w1c1e_15",
   "q": "Which model for ECG is preferred by the Public Utilities Workers' Union?",
   "a": [
    "Zonal concessions",
    "Private billing and collection",
    "Reform under public management",
    "Full privatisation of the network"
   ],
   "c": 2,
   "e": "The union argues better collections show ECG can be turned around in public hands.",
   "L": 1
  },
  {
   "i": "q_w1c1e_16",
   "q": "Every percentage point of losses the tariff allows is paid for by:",
   "a": [
    "ECG's shareholders",
    "Independent power producers",
    "No one: it is written off",
    "Customers who do pay"
   ],
   "c": 3,
   "e": "The case says each point allowed is paid by customers who do pay; each point refused stays with ECG and, in the end, the budget.",
   "L": 2
  }
 ]
});
