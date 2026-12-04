CRS_MODULES.push({
 "id": "w1l3",
 "week": "w1",
 "order": 3,
 "kind": "lecture",
 "n": "Lecture 3",
 "t": "Externalities and information problems",
 "src": "Lecture 3 slides",
 "mins": 30,
 "goal": "Find the efficient output and corrective tax for an externality, and tell adverse selection from moral hazard with numbers and remedies.",
 "outcomes": [
  "Distinguish private from social costs and benefits, and find the socially optimal output",
  "Calculate the deadweight loss of an externality and the corrective (Pigouvian) tax",
  "Compare command and control regulation with market-based instruments",
  "Explain adverse selection and moral hazard, and tell them apart",
  "Show with numbers how a market for lemons and an insurance pool can unravel",
  "Evaluate remedies: signalling, screening, mandates, monitoring and incentive contracts"
 ],
 "cards": [
  {
   "k": "idea",
   "h": "Costs and benefits that escape the price",
   "p": "An **externality** is a cost or benefit of an activity that falls on a third party and is not in the market price.\n\nA mine that pollutes a river hurts farmers downstream, but the gold price ignores that harm. A firm that trains workers helps the rivals who later hire them.\n\n**Social cost = private cost + external cost.** **Social benefit = private benefit + external benefit.** With a negative externality the market makes too much; with a positive one it makes too little."
  },
  {
   "k": "sort",
   "prompt": "Drag each activity into the right box",
   "bins": [
    [
     "neg",
     "Negative externality (cost on others)"
    ],
    [
     "pos",
     "Positive externality (benefit to others)"
    ]
   ],
   "items": [
    {
     "t": "A mine pollutes a river used by farmers",
     "bin": "neg",
     "why": "Farmers bear the damage; the miner does not pay for it."
    },
    {
     "t": "A factory emits carbon dioxide",
     "bin": "neg",
     "why": "Climate damage falls on everyone, not on the emitter."
    },
    {
     "t": "One more car joins a jammed road in Accra",
     "bin": "neg",
     "why": "Each driver slows everyone else but pays none of that cost."
    },
    {
     "t": "Second-hand smoke in a bar",
     "bin": "neg",
     "why": "Non-smokers bear a health cost they did not choose."
    },
    {
     "t": "A firm trains workers who later move to rivals",
     "bin": "pos",
     "why": "Other firms gain skills they did not pay for."
    },
    {
     "t": "R&D that rivals can learn from",
     "bin": "pos",
     "why": "Knowledge spills over, so the firm captures only part of the return."
    },
    {
     "t": "A child is vaccinated",
     "bin": "pos",
     "why": "Others are protected too because the disease spreads less."
    },
    {
     "t": "A neighbour keeps a well-kept property",
     "bin": "pos",
     "why": "Nearby homes look better and keep their value."
    }
   ]
  },
  {
   "k": "eg",
   "h": "Worked example: too much pollution",
   "problem": "Demand is P = 120 − Q. Private cost is 20 + Q. Each unit causes 20 of damage to others, so social cost is 40 + Q. Compare the market with the efficient outcome.",
   "steps": [
    [
     "Market",
     "Firms use private cost: 120 − Q = 20 + Q, so Qm = 50 and P = 70."
    ],
    [
     "Efficient",
     "Use social cost: 120 − Q = 40 + Q, so Q* = 40 and P = 80."
    ],
    [
     "Units 41–50",
     "Each costs society more than buyers are willing to pay for it."
    ],
    [
     "DWL",
     "½ × (50 − 40) × 20 = 100. The 20 is the gap between social cost and demand at Q = 50."
    ],
    [
     "Lesson",
     "The efficient pollution level is not zero. It is where one more unit's benefit equals its full social cost."
    ]
   ]
  },
  {
   "k": "explore",
   "x": "crs_extern"
  },
  {
   "k": "calc",
   "q": "Using the slide's numbers (demand 120 − Q, private cost 20 + Q, external cost 20 per unit), what is the efficient output Q*?",
   "ans": 40,
   "tol": 0,
   "unit": "",
   "steps": [
    [
     "Social cost",
     "20 + Q + 20 = 40 + Q"
    ],
    [
     "Set demand = social cost",
     "120 − Q = 40 + Q"
    ],
    [
     "Solve",
     "2Q = 80, so Q* = 40 (price 80)"
    ]
   ],
   "e": "The efficient output uses the full social cost, not the private cost."
  },
  {
   "k": "calc",
   "q": "Same example. With no policy the market makes 50 units. What is the deadweight loss?",
   "ans": 100,
   "tol": 0,
   "unit": "",
   "steps": [
    [
     "Base of triangle",
     "Extra units: 50 − 40 = 10"
    ],
    [
     "Height at Q = 50",
     "Social cost 90 − demand 70 = 20 (the external cost)"
    ],
    [
     "Area",
     "½ × 10 × 20 = 100"
    ]
   ],
   "e": "DWL is the value lost on units whose social cost exceeds what buyers pay."
  },
  {
   "k": "idea",
   "h": "The corrective (Pigouvian) tax",
   "p": "Set a tax per unit equal to the **marginal external cost at the efficient output**: here 20. The firm now faces the full social cost and picks Q = 40 itself. The externality is **internalised**.\n\nUnlike most taxes, it **removes** a deadweight loss. Buyers pay 80 and sellers keep 60.\n\nThe catch: the regulator must know the **damage per unit**, which is hard to measure and often contested. For a positive externality the mirror image works: a subsidy equal to the external benefit."
  },
  {
   "k": "calc",
   "q": "A Pigouvian tax of 20 per unit brings output to 40. How much tax revenue does it raise?",
   "ans": 800,
   "tol": 0,
   "unit": "",
   "steps": [
    [
     "Tax per unit",
     "20 (buyers pay 80, sellers keep 60)"
    ],
    [
     "Units sold",
     "40"
    ],
    [
     "Revenue",
     "20 × 40 = 800"
    ]
   ],
   "e": "This revenue can cut other taxes or compensate those harmed."
  },
  {
   "k": "idea",
   "h": "Two ways to regulate",
   "p": "**Command and control** tells firms what to do: technology standards, emission limits, bans, zoning, licences. The regulator decides how each firm complies, so every firm does the same whatever its costs.\n\n**Market-based instruments** change the price of polluting: taxes and charges, tradable permits, subsidies, deposit-refund schemes. Each firm uses its own cost information, so those who can cut cheaply cut most.\n\nMarket-based tools usually reach a target at **lower cost** and keep rewarding innovation. Command and control fits very dangerous pollutants, or cases where checking equipment is easier than measuring emissions."
  },
  {
   "k": "sort",
   "prompt": "Is each tool command and control or market-based?",
   "bins": [
    [
     "cac",
     "Command and control"
    ],
    [
     "mbi",
     "Market-based"
    ]
   ],
   "items": [
    {
     "t": "Every factory must fit a set filter",
     "bin": "cac",
     "why": "A technology standard: the regulator chooses the method."
    },
    {
     "t": "A legal emission limit per plant",
     "bin": "cac",
     "why": "A fixed limit, the same rule whatever each plant's costs."
    },
    {
     "t": "A ban on mercury use in mining",
     "bin": "cac",
     "why": "A ban tells firms what not to do."
    },
    {
     "t": "Zoning that keeps factories out of homes",
     "bin": "cac",
     "why": "Rules on where activity may happen."
    },
    {
     "t": "A carbon tax per tonne",
     "bin": "mbi",
     "why": "Puts a price on each tonne; firms choose how much to cut."
    },
    {
     "t": "Tradable emission permits",
     "bin": "mbi",
     "why": "Caps the total; trading moves cuts to the cheapest firms."
    },
    {
     "t": "A deposit-refund scheme for bottles",
     "bin": "mbi",
     "why": "A price signal rewards returning the bottle."
    },
    {
     "t": "A congestion charge that varies by time and place",
     "bin": "mbi",
     "why": "Drivers pay for the delay they cause and adjust."
    }
   ]
  },
  {
   "k": "explore",
   "x": "crs_instruments"
  },
  {
   "k": "ghana",
   "h": "Carbon, R&D and congestion in Africa",
   "p": "Carbon dioxide is a global negative externality. South Africa has had a carbon tax since 2019. Ghana introduced an emissions levy in 2024 and removed it in the 2025 Budget: a corrective tax seen as just another revenue measure struggles to survive. From January 2026 the EU's CBAM charges a carbon cost at the border on steel, cement, fertilisers and more. Low private R&D makes public research institutes important. Accra, Lagos and Nairobi lose hours to congestion, yet tolls rarely vary with traffic."
  },
  {
   "k": "order",
   "prompt": "Put the steps for estimating the external cost of illegal mining in order",
   "items": [
    "Identify who is affected beyond the miner and buyer (farmers, water users, future generations)",
    "Quantify physical impacts (farmland lost, turbidity, mercury, forest cleared)",
    "Put a value on each impact (lost crops, treatment costs, health, stated preferences)",
    "Compare: social cost per ounce = private cost + external cost per ounce",
    "Choose the instrument (levy or bond, reclamation deposits, or prohibition)"
   ],
   "why": "You cannot value what you have not identified and measured, and the instrument should match the size of the external cost."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "The efficient level of pollution is zero.",
     "v": false,
     "why": "It is where the benefit of one more unit equals its full social cost: Q = 40 in the example, not 0."
    },
    {
     "s": "A tax equal to the external cost at the efficient output removes the deadweight loss.",
     "v": true,
     "why": "The firm then faces the full social cost and chooses Q* by itself."
    },
    {
     "s": "A uniform standard where each firm cuts the same amount minimises total cost.",
     "v": false,
     "why": "Cost is lowest when marginal abatement costs are equal: 3,750 versus 5,000 in the two-firm example."
    },
    {
     "s": "Coase: with clear rights and cheap bargaining, parties reach the efficient outcome whoever holds the right.",
     "v": true,
     "why": "In practice transaction costs, unclear rights and unequal power often block this."
    },
    {
     "s": "A positive externality leads the market to produce too much.",
     "v": false,
     "why": "Buyers ignore the spillover benefit, so too little is produced: 60 instead of 80 on the slide."
    }
   ]
  },
  {
   "k": "idea",
   "h": "Part B: two information problems, one timeline",
   "p": "**Adverse selection** is about **hidden characteristics before the deal**. One side knows its own type (quality, risk) and the other does not. The sick buy more health insurance; sellers of bad cars are keenest to sell.\n\n**Moral hazard** is about **hidden actions after the deal**. One side changes behaviour because the other cannot see it. The insured take less care; borrowers divert loans to riskier projects.\n\nThe test: did the information gap exist **before** the contract, or arise **after** it?"
  },
  {
   "k": "sort",
   "prompt": "Before the deal or after? Sort each case",
   "bins": [
    [
     "as",
     "Adverse selection (hidden type)"
    ],
    [
     "mh",
     "Moral hazard (hidden action)"
    ]
   ],
   "items": [
    {
     "t": "People who expect to be sick are keenest to buy health cover",
     "bin": "as",
     "why": "Their risk type is known to them before signing."
    },
    {
     "t": "The riskiest borrowers accept the highest interest rates",
     "bin": "as",
     "why": "Borrower risk is hidden when the loan is offered."
    },
    {
     "t": "Owners of bad used cars are keenest to sell",
     "bin": "as",
     "why": "Quality is hidden from the buyer before the sale."
    },
    {
     "t": "A farmer sells poor wheat mixed into the same sacks as good wheat",
     "bin": "as",
     "why": "Buyers cannot see quality at the point of sale."
    },
    {
     "t": "After insuring a shop, the owner stops locking up at night",
     "bin": "mh",
     "why": "Behaviour changes after cover starts and the insurer cannot see it."
    },
    {
     "t": "A borrower moves the loan into a riskier project",
     "bin": "mh",
     "why": "A hidden action after the loan is made."
    },
    {
     "t": "Managers spend shareholders' money on their own pet projects",
     "bin": "mh",
     "why": "Owners cannot watch every decision once the manager is hired."
    },
    {
     "t": "Patients visit clinics more often when care is almost free",
     "bin": "mh",
     "why": "Use rises because the user no longer bears the cost."
    }
   ]
  },
  {
   "k": "eg",
   "h": "Worked example: Akerlof's market for lemons",
   "problem": "Half the used cars are good, half are lemons. Sellers value good cars at GHS 100,000 and lemons at GHS 40,000. Buyers value them at GHS 120,000 and GHS 50,000. Only sellers know quality.",
   "steps": [
    [
     "Full information",
     "Both types trade, and both sides gain on every car."
    ],
    [
     "Buyers pay the average",
     "0.5 × 120,000 + 0.5 × 50,000 = GHS 85,000"
    ],
    [
     "Good cars leave",
     "Owners value them at 100,000, more than 85,000, so they withdraw."
    ],
    [
     "Buyers adjust",
     "Only lemons remain, so buyers pay no more than 50,000."
    ],
    [
     "Result",
     "Only lemons trade. The 20,000 gain on every good car is lost, though both sides wanted to deal."
    ],
    [
     "Lesson",
     "When quality cannot be verified, bad drives out good. The cure is credible information."
    ]
   ]
  },
  {
   "k": "explore",
   "x": "crs_pool"
  },
  {
   "k": "ghana",
   "h": "Ghana's NHIS on the slides",
   "p": "The National Health Insurance Scheme (2003; re-enacted 2012) pools risk nationally. It is funded mainly by an earmarked levy and social security contributions, with small premiums. Membership is mandatory in law, but enrolment and yearly renewal are voluntary in practice. The slides show who renews and who lets cover lapse, and how near-free care changes use. Case Analysis 2 asks you to judge which problem dominates and which design responses fit, so weigh the evidence in the case."
  },
  {
   "k": "ghana",
   "h": "Kenya's interest rate cap, 2016 to 2019",
   "p": "Lenders cannot fully see borrower risk (Stiglitz and Weiss, 1981). In 2016 Kenya capped lending rates at 4 percentage points above the central bank rate, to make credit cheaper for small firms. Banks lent less to small and risky borrowers and bought more government securities. Private-sector credit slowed, and the cap was repealed in November 2019. The slide's lesson: a price ceiling cannot fix an information problem."
  },
  {
   "k": "mcq",
   "q": "Why might a bank refuse to raise its interest rate even when demand for loans exceeds supply?",
   "a": [
    "Central banks forbid any rise in lending rates",
    "A higher rate drives away safe borrowers and pushes the rest to riskier projects, so expected return can fall",
    "Higher rates always raise the bank's profit, but banks prefer to be fair",
    "Loan demand never responds to interest rates"
   ],
   "c": 1,
   "e": "Adverse selection and moral hazard mean that beyond some point a higher rate lowers the bank's expected return, so banks ration credit instead."
  },
  {
   "k": "ghana",
   "h": "Ghana's banking clean-up, 2017 to 2019",
   "p": "Depositors cannot monitor banks, so owners and managers can take risks with other people's money. The slides list insider lending, weak boards and capital that existed only on paper. The Bank of Ghana raised minimum capital to GHS 400 million and revoked nine universal banks' licences: banks fell from 34 to 23. Hundreds of microfinance and other licences went too. Government issued about GHS 12 billion in bonds to protect depositors. A deposit protection scheme followed in 2019."
  },
  {
   "k": "match",
   "prompt": "Match each remedy to the example that uses it",
   "pairs": [
    [
     "Signalling (informed side acts)",
     "A seller of good cars offers a 12-month warranty"
    ],
    [
     "Screening (uninformed side offers a menu)",
     "An insurer offers a cheap plan with a high deductible and a dear plan with none"
    ],
    [
     "Certification and disclosure",
     "A credit bureau shares borrowers' repayment records"
    ],
    [
     "Mandates and pooling",
     "Every vehicle owner must buy motor insurance"
    ],
    [
     "Monitoring and incentives",
     "A lender adds loan covenants and regular audits"
    ]
   ]
  },
  {
   "k": "idea",
   "h": "Principal–agent problems",
   "p": "A **principal** hires an **agent** to act for her but cannot fully observe the agent's effort or information: shareholders and managers, citizens and politicians, a regulator and a utility, a ministry and a state enterprise.\n\nThe core trade-off: **tie pay to results** and the agent works harder but bears risk and may game the measure. **Pay a flat salary** and the agent is insured but has little reason to try.\n\nGood design rewards what you can measure well and the agent can influence. What is measured gets done; what is not gets neglected."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "Adverse selection comes from hidden actions after the contract is signed.",
     "v": false,
     "why": "That is moral hazard. Adverse selection is a hidden type before the deal."
    },
    {
     "s": "In the lemons example, at GHS 85,000 owners of good cars keep them off the market.",
     "v": true,
     "why": "They value good cars at GHS 100,000, more than the average price."
    },
    {
     "s": "Screening is done by the uninformed side.",
     "v": true,
     "why": "It offers a menu, such as deductibles or collateral, so types reveal themselves."
    },
    {
     "s": "In the insurance pool, low-risk members leaving makes the premium fall.",
     "v": false,
     "why": "The average claim rises: 400, then 533, then 1,200 on the slide."
    },
    {
     "s": "A co-payment on health insurance tackles moral hazard.",
     "v": true,
     "why": "Users bear part of the cost of each visit, so they use care more carefully."
    },
    {
     "s": "Paying an agent on a measure he can game may improve the measure but not the real result.",
     "v": true,
     "why": "Reward what can be measured well and what the agent truly controls."
    }
   ]
  },
  {
   "k": "bridge",
   "p": "Problem Set 1 asks you to estimate private and social cost and a corrective tax with your own workings; Case Analysis 2 applies Part B to NHIS, Kenya's rate cap and Ghana's banking clean-up. Session 4 asks whether governments can be trusted to apply these remedies (capture, rent seeking). Carbon pricing returns in Session 7 on renewables and natural capital accounting."
  }
 ],
 "flash": [
  {
   "f": "Externality",
   "b": "A cost or benefit of an activity that falls on a third party and is not reflected in the market price."
  },
  {
   "f": "Social cost",
   "b": "Private cost + external cost. On the slide: (20 + Q) + 20 = 40 + Q."
  },
  {
   "f": "Social benefit",
   "b": "Private benefit + external benefit. On the slide: (100 − Q) + 20 = 120 − Q."
  },
  {
   "f": "Market vs efficient output (negative externality, slide)",
   "b": "Market: 120 − Q = 20 + Q → Q = 50, P = 70. Efficient: 120 − Q = 40 + Q → Q = 40, P = 80."
  },
  {
   "f": "DWL of the pollution example",
   "b": "½ × (50 − 40) × 20 = 100: the value lost on units 41 to 50, whose social cost exceeds what buyers pay."
  },
  {
   "f": "Pigouvian tax",
   "b": "A per-unit tax equal to the marginal external cost at the efficient output. It internalises the externality and removes the DWL (Pigou, 1920)."
  },
  {
   "f": "Tax revenue in the slide example",
   "b": "Tax 20 × output 40 = 800. Buyers pay 80, sellers keep 60."
  },
  {
   "f": "What must the regulator know to set a Pigouvian tax?",
   "b": "The size of the damage per unit, which is hard to measure and often contested."
  },
  {
   "f": "Positive externality (slide numbers)",
   "b": "Market: 100 − Q = 40 → Q = 60. Efficient: 120 − Q = 40 → Q = 80. Lost gain ½ × 20 × 20 = 200. A subsidy of 20 closes the gap."
  },
  {
   "f": "Command and control",
   "b": "Tells firms what to do: technology standards, emission limits, bans, zoning, licences. The regulator decides how to comply."
  },
  {
   "f": "Market-based instruments",
   "b": "Change the price of polluting: taxes, charges, tradable permits, subsidies, deposit-refund schemes. Each firm decides how to comply."
  },
  {
   "f": "Why are market-based tools cheaper?",
   "b": "Firms cut until marginal abatement cost equals the price, so marginal costs are equal across firms. Two-firm example: 3,750 versus 5,000 (25% cheaper)."
  },
  {
   "f": "Coase theorem",
   "b": "With clear property rights and cheap bargaining, parties negotiate to the efficient outcome whoever holds the right (Coase, 1960)."
  },
  {
   "f": "Why Coase often fails",
   "b": "Transaction costs and free riding, unclear or contested rights (customary land, rivers), unequal power and information."
  },
  {
   "f": "Double dividend",
   "b": "Tax 'bads' such as pollution and use the money to cut taxes on 'goods' such as work and investment, or to protect poor households."
  },
  {
   "f": "Adverse selection",
   "b": "Hidden characteristics before the deal: one side knows its type (quality, risk) and the other does not."
  },
  {
   "f": "Moral hazard",
   "b": "Hidden actions after the deal: one side changes behaviour because the other cannot observe it."
  },
  {
   "f": "Market for lemons",
   "b": "Buyers pay the average (GHS 85,000); good-car owners (value 100,000) withdraw; only lemons trade. Bad quality drives out good (Akerlof, 1970)."
  },
  {
   "f": "Insurance 'death spiral' (slide)",
   "b": "Premium = average claim: 400 → low-risk leave → 533 → more leave → 1,200 with only high-risk left."
  },
  {
   "f": "Credit rationing (Stiglitz and Weiss)",
   "b": "A higher rate drives away safe borrowers and pushes others to risk, so beyond a point banks ration credit instead of raising rates."
  },
  {
   "f": "Signalling",
   "b": "The informed side takes a costly action low-quality types would not copy: warranties, brands, qualifications, audited accounts (Spence, 1973)."
  },
  {
   "f": "Screening",
   "b": "The uninformed side offers a menu so types reveal themselves: deductible menus, collateral, auctions (Rothschild and Stiglitz, 1976)."
  },
  {
   "f": "Mandates and pooling",
   "b": "Government stops good risks leaving the pool: compulsory motor and health insurance, automatic enrolment."
  },
  {
   "f": "Principal–agent problem",
   "b": "A principal cannot fully observe the agent's effort or information. Pay for results raises effort but adds risk and gaming; a flat salary weakens effort."
  },
  {
   "f": "Multi-tasking warning",
   "b": "What is measured gets done; what is not gets neglected. Combine incentives with monitoring, reputation and selection."
  }
 ],
 "quiz": [
  {
   "i": "q_w1l3_01",
   "q": "Social cost equals:",
   "a": [
    "Private cost minus external cost",
    "Private cost plus external cost",
    "External cost only",
    "Price times quantity"
   ],
   "c": 1,
   "e": "Society bears the firm's own cost plus the damage to third parties.",
   "L": 1
  },
  {
   "i": "q_w1l3_02",
   "q": "Demand is 120 − Q and private cost is 20 + Q. What output does the unregulated market choose?",
   "a": [
    "40",
    "60",
    "50",
    "70"
   ],
   "c": 2,
   "e": "120 − Q = 20 + Q gives Q = 50 at a price of 70.",
   "L": 1
  },
  {
   "i": "q_w1l3_03",
   "q": "Adding an external cost of 20 per unit, what is the efficient price?",
   "a": [
    "80",
    "70",
    "60",
    "100"
   ],
   "c": 0,
   "e": "120 − Q = 40 + Q gives Q* = 40 and P = 80.",
   "L": 2
  },
  {
   "i": "q_w1l3_04",
   "q": "Illustrative: demand 120 − Q, private cost 20 + Q, but the external cost is 30 per unit. What is the deadweight loss of the unregulated market?",
   "a": [
    "100",
    "150",
    "300",
    "225"
   ],
   "c": 3,
   "e": "Efficient: 120 − Q = 50 + Q, Q* = 35. Market Q = 50. DWL = ½ × 15 × 30 = 225.",
   "L": 3
  },
  {
   "i": "q_w1l3_05",
   "q": "With the slide's Pigouvian tax of 20, how much do sellers keep per unit?",
   "a": [
    "80",
    "60",
    "40",
    "20"
   ],
   "c": 1,
   "e": "Buyers pay 80 at Q = 40; sellers keep 80 − 20 = 60, which equals their private cost 20 + 40.",
   "L": 2
  },
  {
   "i": "q_w1l3_06",
   "q": "What is the hardest thing a regulator must know to set a Pigouvian tax?",
   "a": [
    "The firm's profit",
    "The number of buyers",
    "The size of the damage per unit",
    "The price of substitutes"
   ],
   "c": 2,
   "e": "The tax must equal marginal external cost, which is hard to measure and often contested.",
   "L": 1
  },
  {
   "i": "q_w1l3_07",
   "q": "On the positive externality slide (private benefit 100 − Q, social benefit 120 − Q, MC 40), what is the lost gain from the market outcome?",
   "a": [
    "200",
    "400",
    "100",
    "20"
   ],
   "c": 0,
   "e": "Market Q = 60, efficient Q = 80. Lost gain = ½ × 20 × 20 = 200.",
   "L": 2
  },
  {
   "i": "q_w1l3_08",
   "q": "Why does a tax reach an emissions target more cheaply than a uniform standard?",
   "a": [
    "It raises revenue",
    "Every firm cuts the same amount",
    "It bans the dirtiest firms",
    "Each firm cuts until its marginal abatement cost equals the tax, so marginal costs are equal"
   ],
   "c": 3,
   "e": "Equal marginal costs mean no reshuffling of cuts could lower the total bill.",
   "L": 2
  },
  {
   "i": "q_w1l3_09",
   "q": "Firm A's marginal abatement cost is q and Firm B's is 3q. Under a tax of 75 per tonne, how much does B cut?",
   "a": [
    "75",
    "50",
    "25",
    "100"
   ],
   "c": 2,
   "e": "B cuts until 3q = 75, so q = 25. A cuts 75. Total 100 tonnes.",
   "L": 2
  },
  {
   "i": "q_w1l3_10",
   "q": "Which instrument gives a continuous incentive to innovate?",
   "a": [
    "A technology standard",
    "An emissions tax",
    "A zoning rule",
    "A one-off licence"
   ],
   "c": 1,
   "e": "Under a tax every tonne avoided saves money; a standard gives little reason to go beyond it.",
   "L": 1
  },
  {
   "i": "q_w1l3_11",
   "q": "Which is a main reason the Coase theorem often fails in practice?",
   "a": [
    "High transaction costs and contested property rights",
    "Firms never value pollution",
    "Courts always favour villages",
    "Prices are too flexible"
   ],
   "c": 0,
   "e": "Thousands of affected people, free riding, unclear rights and unequal power block bargaining.",
   "L": 2
  },
  {
   "i": "q_w1l3_12",
   "q": "What happened to Ghana's emissions levy, according to the slides?",
   "a": [
    "It was doubled in 2025",
    "It became an EU tax",
    "It was introduced in 2024 and removed in the 2025 Budget",
    "It has existed since 2019"
   ],
   "c": 2,
   "e": "The design lesson: a corrective tax seen as just revenue struggles to survive. South Africa's tax dates from 2019.",
   "L": 1
  },
  {
   "i": "q_w1l3_13",
   "q": "What separates adverse selection from moral hazard?",
   "a": [
    "Whether the information gap exists before or arises after the contract",
    "Whether the market is large or small",
    "Whether the government is involved",
    "Whether prices are high or low"
   ],
   "c": 0,
   "e": "Hidden type before the deal is adverse selection; hidden action after it is moral hazard.",
   "L": 1
  },
  {
   "i": "q_w1l3_14",
   "q": "In the lemons example, what price do buyers first offer when they cannot tell quality?",
   "a": [
    "GHS 120,000",
    "GHS 100,000",
    "GHS 50,000",
    "GHS 85,000"
   ],
   "c": 3,
   "e": "The average value to buyers: 0.5 × 120,000 + 0.5 × 50,000 = 85,000.",
   "L": 2
  },
  {
   "i": "q_w1l3_15",
   "q": "In round 2 of the insurance pool, 400 low-risk (claim 200) and 200 high-risk (claim 1,200) remain. What is the break-even premium?",
   "a": [
    "400",
    "533",
    "700",
    "1,200"
   ],
   "c": 1,
   "e": "(400 × 200 + 200 × 1,200) ÷ 600 = 320,000 ÷ 600 ≈ 533.",
   "L": 2
  },
  {
   "i": "q_w1l3_16",
   "q": "In round 1 the premium is 400 and low-risk members value cover at 300. What subsidy per member stops them leaving?",
   "a": [
    "300",
    "200",
    "100",
    "400"
   ],
   "c": 2,
   "e": "They need to pay no more than 300, so 400 − 100 = 300. For 1,000 members that costs 100,000 a year.",
   "L": 3
  },
  {
   "i": "q_w1l3_17",
   "q": "Kenya's 2016 rate cap led banks mainly to:",
   "a": [
    "Lend more to small firms",
    "Lend less to small and risky borrowers and buy more government securities",
    "Raise deposit rates sharply",
    "Close all branches"
   ],
   "c": 1,
   "e": "The cap removed the lender's way of being paid for unseen risk, so credit was rationed. It was repealed in 2019.",
   "L": 2
  },
  {
   "i": "q_w1l3_18",
   "q": "An insurer offers a low-premium plan with a high deductible and a high-premium plan with none. This is:",
   "a": [
    "Signalling",
    "A mandate",
    "Certification",
    "Screening"
   ],
   "c": 3,
   "e": "The uninformed side offers a menu so that risk types reveal themselves by their choice.",
   "L": 1
  },
  {
   "i": "q_w1l3_19",
   "q": "In a principal–agent problem, what is the drawback of a flat salary?",
   "a": [
    "The agent bears too much risk",
    "The agent has little reason to exert effort",
    "It is illegal",
    "It always leads to gaming the measure"
   ],
   "c": 1,
   "e": "A flat salary insures the agent but weakens effort; pay for results does the reverse.",
   "L": 2
  },
  {
   "i": "q_w1l3_20",
   "q": "In its 2017–2019 clean-up, the Bank of Ghana raised minimum capital for universal banks to:",
   "a": [
    "GHS 120 million",
    "GHS 12 billion",
    "GHS 400 million",
    "GHS 34 million"
   ],
   "c": 2,
   "e": "Banks fell from 34 to 23. About GHS 12 billion in bonds protected depositors of failed banks.",
   "L": 1
  }
 ]
});
