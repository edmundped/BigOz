CRS_MODULES.push({
 "id": "w1c1g",
 "week": "w1",
 "order": 5,
 "kind": "case",
 "n": "Case Analysis 1",
 "t": "GoldBod: the price of small-scale gold",
 "src": "Case: GoldBod and the Price of Ghana's Small-Scale Gold",
 "mins": 25,
 "goal": "Know the GoldBod case well enough to discuss it: the facts, the people, the key numbers and the buyer-power economics behind the 2027 pricing decision.",
 "outcomes": [
  "Explain monopsony and work through the case's Exhibit 5 model",
  "Name the actors in the gold chain and what each one wants",
  "Work out the case's key numbers: the 2019 export collapse, the bonus, the value of a 1% deduction",
  "Group the case facts on environment, trade data, law and traceability",
  "Describe the 2027 pricing options and their trade-offs"
 ],
 "cards": [
  {"k": "map", "h": "Where the gold and the money go", "label": "GoldBod case map", "vh": 290, "start": "goldbod", "nodes": [{"id": "miners", "x": 20, "y": 20, "w": 120, "h": 46, "label": "Small-scale miners", "facts": ["A 2025 ministry assessment found about 90% of small-scale mining illegal."]}, {"id": "buyers", "x": 20, "y": 120, "w": 120, "h": 46, "label": "Licensed buyers", "sub": "and aggregators", "facts": ["More than 700 licensed buyers and a small number of aggregators."]}, {"id": "goldbod", "x": 20, "y": 220, "w": 120, "h": 46, "label": "GoldBod", "sub": "the sole buyer", "facts": ["Created by the Ghana Gold Board Act 2025 (Act 1140).", "Raised its buying price in August 2025, from GH₵8,868 to GH₵9,700, to discourage smuggling."]}, {"id": "smug", "x": 210, "y": 70, "w": 110, "h": 46, "label": "Smugglers", "facts": ["Smuggled gold earns the country no recorded foreign exchange and pays no tax.", "Smuggling is punishable by a fine, 10 to 25 years in prison, or both."]}, {"id": "abroad", "x": 210, "y": 220, "w": 110, "h": 46, "label": "Sold abroad", "sub": "for dollars", "facts": ["Gold is exported and paid for in dollars."]}], "flows": [{"t": "gold", "d": "M80 66V120"}, {"t": "gold", "d": "M80 166V220"}, {"t": "gold", "d": "M140 243H210"}, {"t": "money", "d": "M20 243H8V43H20", "lab": "cedis", "lx": 14, "ly": 100}, {"t": "smuggle", "d": "M140 43H265V70"}, {"t": "smuggle", "d": "M265 116V220", "lab": "bypass", "lx": 272, "ly": 170}]},
  {
   "k": "idea",
   "h": "The situation in brief",
   "p": "On 12 November 2026 the Finance Minister told Parliament that **GoldBod** had exported **88 tonnes** of small-scale gold worth **US$12bn** that year. That beat the large-scale mines' 80.64 tonnes (US$10.23bn).\n\nThe cost of earning foreign exchange from this gold had fallen from 16% in 2025 to 5% in 2026. To reach 2%, the 2027 Budget plans a **3% discount** on GoldBod's purchases.\n\nA mining consultant called it a tax in disguise. In 2019 a 3% withholding tax was followed by declared exports collapsing, while gold kept leaving by other routes."
  },
  {
   "k": "order",
   "prompt": "Put these events from the case in time order (earliest first)",
   "items": [
    "A 3% withholding tax on small-scale gold exports is introduced",
    "The Bank of Ghana launches its Domestic Gold Purchase Programme",
    "Gold-for-Oil begins; licensed small-scale doré must go to the Bank",
    "Parliament passes the Ghana Gold Board Act",
    "A memorandum passes the programme to GoldBod and its costs to government",
    "The 2027 Budget announces a 3% discount on small-scale purchases"
   ],
   "why": "2019, June 2021, December 2022, March 2025, July 2026 and November 2026. Small-scale mining itself was legalised in 1989."
  },
  {
   "k": "idea",
   "h": "Three jobs, one price",
   "p": "The 2025 Act gave GoldBod three jobs:\n\n1. Buy and export Ghana's artisanal and small-scale gold.\n2. Earn foreign exchange and build reserves.\n3. Formalise the sector through responsible sourcing.\n\nThe price GoldBod pays carries all three. **Set high**, it pulls gold away from smugglers and dollars into banks, but someone pays, and it rewards mining of every kind. **Set low**, it saves public money but risks sending gold back underground. The board must decide what to pay, for which gold, and at whose expense."
  },
  {
   "k": "match",
   "prompt": "Match each actor to its role or incentive in the case",
   "pairs": [
    [
     "GoldBod",
     "Sole lawful buyer, assayer and exporter; reported a 2025 surplus of GH₵5.44bn"
    ],
    [
     "Bank of Ghana",
     "Funded the programme and lost over US$1.7bn in 2025; withdrew in July 2026"
    ],
    [
     "Ministry of Finance",
     "Now carries the costs; wants the cost of foreign exchange down to 2%"
    ],
    [
     "Small-scale miners",
     "Sell through licensed buyers, but can switch to smugglers if the price is low"
    ],
    [
     "Licensed aggregators",
     "Deliver gold to GoldBod; one supplied over 60% of 2025 exports"
    ],
    [
     "Farmers and water users",
     "Bear silted rivers and lost cocoa land without being paid"
    ]
   ]
  },
  {
   "k": "idea",
   "h": "A monopsony that pays more",
   "p": "**Monopsony** is the mirror image of monopoly: one buyer, many sellers. Joan Robinson showed that a sole buyer facing upward-sloping supply gains by **buying less and paying less** than a competitive market.\n\nAfrica's marketing boards did exactly that, paying farmers well below world prices and keeping the difference.\n\nGoldBod has done the opposite. It bought at spot prices, sometimes with a premium, and at the more generous forex bureau exchange rate. The case asks you to explain why."
  },
  {
   "k": "explore",
   "x": "crs_goldbod"
  },
  {
   "k": "calc",
   "q": "In August 2025 GoldBod added a bonus of GH₵832 per pound, lifting its price from GH₵8,868. By what percentage did the price rise? Give one decimal place.",
   "ans": 9.4,
   "tol": 0.1,
   "unit": "%",
   "steps": [
    [
     "New price",
     "8,868 + 832 = GH₵9,700"
    ],
    [
     "Rise",
     "832 ÷ 8,868 × 100"
    ],
    [
     "Result",
     "About 9.4%"
    ]
   ],
   "e": "The bonus offset a stronger cedi, which had cut the local price of gold, to discourage smuggling."
  },
  {
   "k": "reflect",
   "q": "GoldBod is the only lawful buyer, yet it has paid at or above world prices. What does that suggest about the supply curve it really faces, and about the gap between a legal monopsony and real market power?",
   "hint": "Play with the explorer's two modes and compare them with Exhibit 5. Then look at what happened after 2019 in Exhibit 3."
  },
  {
   "k": "sort",
   "prompt": "Drag each fact from the case into the group it belongs to",
   "bins": [
    [
     "ext",
     "Environment"
    ],
    [
     "smug",
     "Trade data"
    ],
    [
     "mono",
     "Law and history"
    ],
    [
     "info",
     "Traceability"
    ]
   ],
   "items": [
    {
     "t": "About 60% of Ghana's water bodies are polluted, with illegal mining a major cause",
     "bin": "ext",
     "why": "A national research institute estimate, August 2026."
    },
    {
     "t": "Mining affected 81% of assessed cocoa farmland in the Eastern Region",
     "bin": "ext",
     "why": "Reported by the cocoa regulator; 74% in Western, 68% in Ashanti."
    },
    {
     "t": "229 tonnes of gold, worth US$11.4bn, are missing from official trade data, 2019 to 2024",
     "bin": "smug",
     "why": "The IMF's estimate of the gap in official trade data."
    },
    {
     "t": "In 2023 UAE-recorded imports exceeded Ghana's recorded exports by over US$4bn",
     "bin": "smug",
     "why": "Ghana's records and the Emirates' records do not match (Exhibit 2)."
    },
    {
     "t": "The Act gives GoldBod sole authority to buy small-scale gold",
     "bin": "mono",
     "why": "Ghana Gold Board Act 2025 (Act 1140)."
    },
    {
     "t": "After independence, marketing boards paid farmers well below world prices",
     "bin": "mono",
     "why": "The case's historical comparison for African commodity boards."
    },
    {
     "t": "GoldBod cannot yet say what share of its gold was responsibly mined",
     "bin": "info",
     "why": "The chief executive said this in August 2026."
    },
    {
     "t": "Under a two-tier price, untraced gold may be passed off as traced",
     "bin": "info",
     "why": "The main risk listed for option D in Exhibit 9."
    }
   ]
  },
  {
   "k": "calc",
   "q": "Exhibit 3: recorded small-scale exports were 75.7 tonnes in 2018 and 3.4 tonnes in 2021, after the 2019 tax. By what percentage did they fall? Give one decimal place (as a positive number).",
   "ans": 95.5,
   "tol": 0.2,
   "unit": "%",
   "steps": [
    [
     "Change",
     "3.4 − 75.7 = −72.3 tonnes"
    ],
    [
     "Fall",
     "72.3 ÷ 75.7 × 100"
    ],
    [
     "Result",
     "About 95.5%: declared exports almost vanished"
    ]
   ],
   "e": "The gold did not stop being mined; the case says it kept leaving the country by other routes."
  },
  {
   "k": "mcq",
   "q": "What share of small-scale mining did the 2025 ministry assessment estimate was carried out illegally?",
   "a": [
    "About 90%",
    "About 60%",
    "About 30%",
    "About 10%"
   ],
   "c": 0,
   "e": "It blamed sequential multi-agency licensing, travel and cost, and a shortage of investigated land."
  },
  {
   "k": "calc",
   "q": "Recorded small-scale exports rose from 63 tonnes in 2024 to about 104 tonnes in 2025. What was the percentage increase? Give a whole number.",
   "ans": 65,
   "tol": 1,
   "unit": "%",
   "steps": [
    [
     "Change",
     "104 − 63 = 41 tonnes"
    ],
    [
     "Rise",
     "41 ÷ 63 × 100"
    ],
    [
     "Result",
     "About 65%"
    ]
   ],
   "e": "GoldBod calls this a 'production claw back'; the IMF credits a higher gold price, less smuggling and more production together."
  },
  {
   "k": "eg",
   "h": "Following the money, 2025",
   "problem": "The programme brought in billions of dollars. Who paid for them?",
   "steps": [
    [
     "Purchases",
     "The Bank of Ghana bought about 104 tonnes of small-scale gold for US$10.9bn, about 9.5% of GDP."
    ],
    [
     "Inflows",
     "Gold-related inflows rose from US$1.7bn (2023) to US$12.7bn. The Bank sold US$10.6bn of foreign exchange to banks."
    ],
    [
     "Results",
     "The cedi rose 41% against the dollar; reserves reached US$11.9bn, about four months of imports."
    ],
    [
     "Loss",
     "The Bank lost over US$1.7bn (1.5% of GDP), equal to 17% of the doré it sold."
    ],
    [
     "Why",
     "Fees to GoldBod, discounts to off-takers and, largest, the gap between the forex bureau and reference exchange rates."
    ],
    [
     "Surplus",
     "GoldBod reported GH₵5.44bn: GH₵4.55bn unspent government subvention and about GH₵0.91bn operating surplus."
    ]
   ]
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "Most of GoldBod's 2025 surplus was operating profit.",
     "v": false,
     "why": "GH₵4.55bn of the GH₵5.44bn was an unspent government capital subvention."
    },
    {
     "s": "The biggest part of the Bank of Ghana's loss came from the exchange-rate spread.",
     "v": true,
     "why": "Gold was bought at the forex bureau rate but the dollars were booked at the lower reference rate."
    },
    {
     "s": "The Bank of Ghana stopped financing purchases in March 2026.",
     "v": true,
     "why": "GoldBod then relied on seed capital, off-taker advances and short-term bank loans."
    },
    {
     "s": "On the IMF's measure, programme costs were 14.5% of gold purchased in 2025.",
     "v": true,
     "why": "11.4% in the first quarter of 2026, with a ceiling of 5% agreed in July."
    },
    {
     "s": "Delays in paying licensed buyers make no difference to the effective price.",
     "v": false,
     "why": "The case says a delayed payment works like a lower price for a seller with another outlet."
    }
   ]
  },
  {
   "k": "reflect",
   "q": "The Bank of Ghana lost more than US$1.7bn on the programme while GoldBod showed a surplus. How would you describe that money: a loss, a subsidy or a transfer? Who should carry it in future?",
   "hint": "Reread 'What it cost, and who paid' and Exhibit 6."
  },
  {
   "k": "ghana",
   "h": "Galamsey and the formalisation trap",
   "p": "A 2025 ministry assessment put about **90%** of small-scale mining outside the law. It blamed slow, multi-agency licensing and too little investigated land.\n\nYet the IMF found the official channel absorbed **virtually all** small-scale output in 2025. Put together, the two facts raise an uncomfortable question about where GoldBod's gold comes from.\n\nGoldBod says it buys only from licensed aggregators. A blockchain traceability system drew 27 bids; the contract was due in late October 2026."
  },
  {
   "k": "calc",
   "q": "The case says each percentage point of price on the US$12bn exported in 2026 is worth about US$120m. How much would a 3% discount be worth on that amount, in US$ million?",
   "ans": 360,
   "tol": 1,
   "unit": "",
   "steps": [
    [
     "One point",
     "1% × US$12bn = US$120m"
    ],
    [
     "Three points",
     "3 × 120 = US$360m"
    ],
    [
     "Who gets it",
     "The Treasury if deducted; the miners if not"
    ]
   ],
   "e": "By comparison, the critic's 0.5% to 1% deduction would be worth US$60m to US$120m."
  },
  {
   "k": "idea",
   "h": "Four pricing options for 2027",
   "p": "Exhibit 9 sets out the choices.\n\n**A. Hold the price:** keep paying the full market price. The cost of foreign exchange stays near 5%, paid by the budget, and grows with volumes.\n**B. Uniform 3% discount:** the Budget proposal. Works only if volumes hold; if smugglers pay more, supply leaves as after 2019.\n**C. Smaller deduction (0.5% to 1%):** the critic's proposal. Saves less; the 2% target is missed.\n**D. Two-tier price:** full price for traced gold, a discount on the rest. Needs working traceability."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "Option B can lower the cost of foreign exchange only if official volumes hold.",
     "v": true,
     "why": "If the discount pushes gold to smugglers, the dollars go with it."
    },
    {
     "s": "Holding the price (option A) means the fiscal cost falls as volumes grow.",
     "v": false,
     "why": "The cost grows with volumes and with the reserve target."
    },
    {
     "s": "A two-tier price links the purchase price to responsible sourcing.",
     "v": true,
     "why": "It pays more for gold from mines on the traceability system."
    },
    {
     "s": "The GoldBod Act sets out a detailed pricing formula.",
     "v": false,
     "why": "It says almost nothing about price and leaves pricing guidelines to regulations."
    },
    {
     "s": "Option C would save about US$60m to US$120m on US$12bn of gold.",
     "v": true,
     "why": "That is 0.5% to 1% of US$12bn."
    }
   ]
  },
  {
   "k": "reflect",
   "q": "What would have to be true for the 3% discount to cut the cost of foreign exchange without shrinking official gold volumes? Which option would you choose, and what would you add?",
   "hint": "Use Exhibits 3, 6 and 8."
  },
  {
   "k": "idea",
   "h": "Many roles in one body",
   "p": "Under the Act GoldBod **buys**, **assays** (tests and values), **exports** and **licenses** traders, and it is expected to help **regulate** responsible sourcing.\n\nIt buys through more than 700 licensed buyers and a small number of aggregators, then exports through private off-takers. Up to 30% of each year's surplus is earmarked for small-scale miners. The 2027 Budget reports 9,000 miners and 776 cooperatives registered.\n\nThe Act says almost nothing about price, leaving pricing guidelines to regulations."
  },
  {
   "k": "mcq",
   "q": "Why does the case say the gold price is 'less helpful than it was'?",
   "a": [
    "It has risen every quarter since 2025",
    "It peaked at US$4,876 an ounce in early 2026 and fell in the next two quarters",
    "Ghana's output fell by half",
    "The IMF fixed the price"
   ],
   "c": 1,
   "e": "US$3,442 average in 2025; US$4,876 in Q1 2026, US$4,512 in Q2 and US$4,268 in Q3. The IMF tests a 30% fall."
  },
  {
   "k": "calc",
   "q": "The average gold price fell from US$4,876 an ounce (Q1 2026) to US$4,268 (Q3 2026). By what percentage did it fall? Give one decimal place (as a positive number).",
   "ans": 12.5,
   "tol": 0.1,
   "unit": "%",
   "steps": [
    [
     "Change",
     "4,268 − 4,876 = −608"
    ],
    [
     "Fall",
     "608 ÷ 4,876 × 100"
    ],
    [
     "Result",
     "About 12.5%"
    ]
   ],
   "e": "A falling price shrinks export values and the room to pay premiums."
  },
  {
   "k": "reflect",
   "q": "GoldBod buys, assays, exports, licenses and helps regulate. Where might these roles pull against each other? What could show, two years from now, that illegal mining is falling and not merely being recorded?",
   "hint": "Consider each role in turn."
  },
  {
   "k": "bridge",
   "p": "GoldBod returns in Weekend 2: Session 5 on non-renewable resources reviews gold mining in Ghana and the role of GoldBod, alongside sovereign wealth funds and resource revenue. Lecture 1's tragedy of the commons and Lecture 3's externalities and corrective taxes frame galamsey. Session 4 on political economy covers rent seeking and unintended effects. The final essay draws on all the cases."
  }
 ],
 "flash": [
  {
   "f": "Monopsony",
   "b": "A market with one buyer and many sellers. The mirror image of monopoly."
  },
  {
   "f": "Textbook monopsony outcome",
   "b": "A sole buyer facing upward-sloping supply buys where marginal expenditure equals the value of the input. It buys less and pays less than a competitive market, creating a deadweight loss."
  },
  {
   "f": "Marginal expenditure",
   "b": "The extra cost of buying one more unit. For a sole buyer it exceeds the price, because a higher price must be paid on every unit bought."
  },
  {
   "f": "Exhibit 5 model (invented numbers)",
   "b": "Supply P = 40 + 0.5Q, value 100. Competitive: 100, 120. Monopsony: 70, 60, margin 1,800, DWL 900. Smugglers pay 95: price 95, quantity 110, margin 550."
  },
  {
   "f": "Marketing boards",
   "b": "Colonial-era bodies created to stabilise commodity prices. After independence, governments used them to pay farmers below world prices and keep the difference."
  },
  {
   "f": "GoldBod",
   "b": "The Ghana Gold Board, created by Act 1140 (2025). Sole authority to buy, sell, assay and export gold from miners other than large-scale miners."
  },
  {
   "f": "ASM / ASGM",
   "b": "Artisanal and small-scale (gold) mining: small firms and individuals, some licensed, some informal, some illegal. Overtook large-scale output in 2025."
  },
  {
   "f": "Galamsey",
   "b": "Illegal small-scale mining in Ghana. It degrades farmland and rivers; the IMF sees it as a risk to long-term growth."
  },
  {
   "f": "Doré",
   "b": "Unrefined gold bars from mining, sold onward for refining. Most of the Bank of Ghana's programme losses were on small-scale doré."
  },
  {
   "f": "Domestic Gold Purchase Programme (DGPP)",
   "b": "Launched by the Bank of Ghana on 17 June 2021 to double its 8.74 tonnes of gold within five years, buying local gold with cedis."
  },
  {
   "f": "Gold-for-Oil",
   "b": "A scheme from December 2022 using gold to pay for fuel imports; all licensed small-scale doré was directed to the Bank of Ghana. Discontinued in 2025."
  },
  {
   "f": "Production claw back",
   "b": "GoldBod's term for gold that was already mined and once left Ghana unrecorded, now captured by the official channel."
  },
  {
   "f": "Exchange-rate spread (in this case)",
   "b": "The gap between the forex bureau rate, at which gold was bought, and the Bank of Ghana's reference rate, at which dollars were booked. The largest source of losses."
  },
  {
   "f": "Cost of generating foreign exchange",
   "b": "The Budget's measure of programme cost: 16% in 2025, 5% in 2026, with a 2% target for 2027."
  },
  {
   "f": "Programme cost (IMF measure)",
   "b": "Costs as a share of gold purchased: 14.5% in 2025, 11.4% in Q1 2026, with a 5% ceiling from July 2026."
  },
  {
   "f": "Licensed aggregators",
   "b": "Traders who collect gold from licensed buyers and deliver it to GoldBod. One supplied over 60% of 2025 small-scale exports."
  },
  {
   "f": "Off-takers",
   "b": "Private firms that export gold for GoldBod. They advanced close to US$839m between March and May 2026."
  },
  {
   "f": "Traceability",
   "b": "Tracking gold from mine site to export. GoldBod had no system in August 2026; a blockchain contract was due in late October."
  },
  {
   "f": "OECD five-step due diligence",
   "b": "International guidance for responsible mineral supply chains, required of suppliers under the Bank of Ghana's 2024 framework."
  },
  {
   "f": "The 2019 withholding tax",
   "b": "A 3% tax on small-scale gold exports. Declared exports fell from 75.7 tonnes (2018) to 3.4 tonnes (2021) while gold left by other routes."
  },
  {
   "f": "Missing gold, 2019 to 2024",
   "b": "The IMF puts gold missing from Ghana's official trade data at 229 tonnes, worth US$11.4bn."
  },
  {
   "f": "GH-ANRAP reserve goal",
   "b": "The Ghana Accelerated National Reserve Accumulation Policy aims for 15 months of import cover by 2028; the IMF sees six months as adequate."
  },
  {
   "f": "Anti-illegal mining secretariat",
   "b": "The national body that enforces against illegal mining. It reported 274 operations and 349 arrests in the first eight months of 2026."
  },
  {
   "f": "Two-tier price (option D)",
   "b": "Full price for gold from mines on the traceability system and a discount on the rest. Needs a working system; untraced gold may be passed off as traced."
  }
 ],
 "quiz": [
  {
   "i": "q_w1c1g_01",
   "q": "How much small-scale gold had GoldBod exported in 2026 by the Budget of 12 November?",
   "a": [
    "63 tonnes, US$6bn",
    "80.64 tonnes, US$10.23bn",
    "88 tonnes, US$12bn",
    "104 tonnes, US$10.9bn"
   ],
   "c": 2,
   "e": "80.64 tonnes was large-scale output; 104 tonnes was the 2025 small-scale total.",
   "L": 1
  },
  {
   "i": "q_w1c1g_02",
   "q": "What is a monopsony?",
   "a": [
    "One seller facing many buyers",
    "One buyer facing many sellers",
    "A few sellers who collude",
    "Many buyers and many sellers"
   ],
   "c": 1,
   "e": "It is the mirror image of monopoly.",
   "L": 1
  },
  {
   "i": "q_w1c1g_03",
   "q": "What value per unit does Exhibit 5 assume the gold has to the buyer?",
   "a": [
    "70",
    "95",
    "120",
    "100"
   ],
   "c": 3,
   "e": "Each unit is worth 100 to the buyer; supply to the official buyer is P = 40 + 0.5Q. The numbers are invented for illustration.",
   "L": 2
  },
  {
   "i": "q_w1c1g_04",
   "q": "In Exhibit 5, smugglers pay 95. What happens if the official buyer offers 90?",
   "a": [
    "It buys 100 units",
    "Official purchases fall to zero",
    "It earns a bigger margin",
    "Miners sell half to each"
   ],
   "c": 1,
   "e": "Every seller takes the better outside price, so the whole supply leaves the official channel.",
   "L": 2
  },
  {
   "i": "q_w1c1g_05",
   "q": "What did GoldBod's August 2025 bonus of GH₵832 per pound do?",
   "a": [
    "Cut its price to GH₵8,036",
    "Paid the 2% royalty for miners",
    "Funded the traceability system",
    "Lifted its price from GH₵8,868 to GH₵9,700"
   ],
   "c": 3,
   "e": "It was added when cedi appreciation had cut the local price of gold, to discourage smuggling.",
   "L": 2
  },
  {
   "i": "q_w1c1g_06",
   "q": "After the 2019 3% withholding tax, declared small-scale exports fell from 75.7 tonnes (2018) to:",
   "a": [
    "3.4 tonnes in 2021",
    "39.3 tonnes in 2021",
    "53.4 tonnes in 2019",
    "63 tonnes in 2024"
   ],
   "c": 0,
   "e": "53.4 (2019) and 39.3 (2020) were on the way down; 63 was the 2024 recovery.",
   "L": 1
  },
  {
   "i": "q_w1c1g_07",
   "q": "What did the Bank of Ghana's programme lose in 2025?",
   "a": [
    "Almost US$400m",
    "About US$839m",
    "More than US$1.7bn, about 1.5% of GDP",
    "US$12.7bn"
   ],
   "c": 2,
   "e": "Almost US$400m was the 2024 loss; US$12.7bn was gold-related inflows.",
   "L": 1
  },
  {
   "i": "q_w1c1g_08",
   "q": "What was the largest component of the Bank's 2025 loss?",
   "a": [
    "Assay fees",
    "Discounts to off-takers",
    "Smuggling penalties",
    "The gap between the forex bureau buying rate and the reference rate"
   ],
   "c": 3,
   "e": "Gold bought at the generous bureau rate was booked at the lower reference rate.",
   "L": 2
  },
  {
   "i": "q_w1c1g_09",
   "q": "GoldBod's 2025 surplus was GH₵5.44bn. How much was operating surplus?",
   "a": [
    "About GH₵0.91bn",
    "GH₵4.55bn",
    "GH₵5.44bn",
    "None"
   ],
   "c": 0,
   "e": "GH₵4.55bn was unspent government capital subvention.",
   "L": 2
  },
  {
   "i": "q_w1c1g_10",
   "q": "How many operations and arrests did the anti-illegal mining secretariat report in the first eight months of 2026?",
   "a": [
    "274 operations and 349 arrests",
    "27 operations and 90 arrests",
    "776 operations and 9,000 arrests",
    "60 operations and 81 arrests"
   ],
   "c": 0,
   "e": "Reported in the 2027 Budget. 9,000 miners and 776 cooperatives is the registration figure.",
   "L": 1
  },
  {
   "i": "q_w1c1g_11",
   "q": "On the US$12bn exported in 2026, about how much is each percentage point of price worth?",
   "a": [
    "US$12m",
    "US$36m",
    "US$360m",
    "US$120m"
   ],
   "c": 3,
   "e": "1% of US$12bn is US$120m: to the Treasury if deducted, to miners if not.",
   "L": 1
  },
  {
   "i": "q_w1c1g_12",
   "q": "What is the main risk of the two-tier price (option D)?",
   "a": [
    "The 2% target is missed",
    "The fiscal cost grows with volumes",
    "It is identical to the 2019 tax",
    "It needs a working traceability system, and untraced gold may be passed off as traced"
   ],
   "c": 3,
   "e": "It depends on telling traced from untraced gold reliably.",
   "L": 2
  },
  {
   "i": "q_w1c1g_13",
   "q": "Why does the case say a delayed payment 'works like a lower price'?",
   "a": [
    "Sellers with another outlet value cash now, so waiting cuts what the sale is worth",
    "Inflation raises the gold price",
    "Buyers pay interest to GoldBod",
    "GoldBod deducts a fee"
   ],
   "c": 0,
   "e": "Reuters reported licensed buyers going up to three weeks without funds.",
   "L": 3
  },
  {
   "i": "q_w1c1g_14",
   "q": "Which two facts frame the 'whose gold?' problem?",
   "a": [
    "Gold prices rose and the cedi rose",
    "About 90% of small-scale mining is illegal, yet the official channel took virtually all output",
    "Exports fell and smuggling fell",
    "Royalties rose and taxes fell"
   ],
   "c": 1,
   "e": "Together they suggest much official gold may come from illegal mining, which GoldBod cannot yet verify.",
   "L": 3
  },
  {
   "i": "q_w1c1g_15",
   "q": "In July 2026, what changed under the memorandum of understanding?",
   "a": [
    "GoldBod was abolished",
    "Exports of raw gold were banned",
    "The Bank of Ghana left the programme and the government took on its costs",
    "Foreigners were allowed back into the trade"
   ],
   "c": 2,
   "e": "The Bank stayed as fiscal agent and recipient of reserve gold.",
   "L": 1
  },
  {
   "i": "q_w1c1g_16",
   "q": "In Exhibit 5, the official buyer pays a bonus price of 102. What is its margin?",
   "a": [
    "550",
    "0",
    "1,800",
    "−248"
   ],
   "c": 3,
   "e": "(100 − 102) × 124 = −248: the margin has become a subsidy paid for volume.",
   "L": 3
  },
  {
   "i": "q_w1c1g_17",
   "q": "By when is all small-scale gold to be refined locally, with raw exports banned?",
   "a": [
    "December 2026",
    "December 2027",
    "December 2028",
    "June 2027"
   ],
   "c": 2,
   "e": "The target is 70% refined locally by December 2027 and all of it by December 2028.",
   "L": 1
  }
 ]
});
