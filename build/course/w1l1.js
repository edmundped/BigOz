CRS_MODULES.push({
 "id": "w1l1",
 "week": "w1",
 "order": 1,
 "kind": "lecture",
 "n": "Lecture 1",
 "t": "Market structures, resources and why markets fail",
 "src": "Lecture 1 slides",
 "mins": 30,
 "goal": "Use one simple market (P = 100 − Q, MC = 20) to measure market power, then explain why shared resources like fisheries and gold-bearing land fail without good rules.",
 "outcomes": [
  "Identify the four market structures and the indicators economists use to tell them apart",
  "Calculate the deadweight loss of monopoly and a simple concentration index (HHI)",
  "Explain why resources, renewable and non-renewable, need special economic treatment",
  "Define efficiency in its different senses: Pareto, allocative, productive, dynamic and Kaldor–Hicks",
  "Classify goods by rivalry and excludability, and explain why this predicts where markets fail",
  "Apply the tragedy of the commons to African contexts such as overfishing, deforestation and galamsey"
 ],
 "cards": [
  {
   "k": "idea",
   "h": "The market-structure spectrum",
   "p": "Economists sort markets with a few **indicators**: how many sellers, how alike the products are, how high the entry barriers are, and how much power firms have over price.\n\nAt one end is **perfect competition**: very many sellers of an identical product, no barriers, and each firm is a price taker (P = MC). Next comes **monopolistic competition** (many firms, differentiated products, low barriers), then **oligopoly** (a few large firms who watch each other). At the far end is **monopoly**: one seller, no close substitutes, very high or legal barriers. It sets MR = MC and reads the price off demand. A **monopsony** is the mirror image: one buyer."
  },
  {
   "k": "order",
   "prompt": "Put these market structures in order, from the least to the most power over price",
   "items": [
    "Perfect competition",
    "Monopolistic competition",
    "Oligopoly",
    "Monopoly"
   ],
   "why": "Power over price rises as sellers get fewer and barriers get higher: none for a price taker, some with differentiation, considerable when a few firms watch each other, strong for a single seller."
  },
  {
   "k": "ghana",
   "h": "Examples near you",
   "p": "The slides place Ghanaian markets on the spectrum. Tomato traders at Makola or Agbogbloshie are close to perfect competition. Chop bars, salons and private schools are monopolistic competition: many sellers, each a little different. Mobile telecoms, cement, banking and fuel retail are oligopolies. Power transmission and urban piped water are monopolies. GoldBod, as the single buyer of small-scale gold, is the slides' example of a monopsony. The GoldBod case asks how much power over price it really has."
  },
  {
   "k": "idea",
   "h": "Where demand comes from",
   "p": "A consumer chooses the most satisfying bundle her budget allows: maximise U(x, y) subject to pₓx + p_yy = M.\n\nAt the best bundle, **MUₓ / MU_y = pₓ / p_y**. The rate at which she is willing to swap y for x equals the rate the market lets her swap.\n\nThe slide's example: U = x^0.5 y^0.5, income M = 120, pₓ = 2 and p_y = 3. She buys x* = 30 and y* = 20, half her income on each. Her demand for x is **x = M / (2pₓ)**: she buys less as the price rises. That is where the downward-sloping demand curve comes from."
  },
  {
   "k": "calc",
   "q": "Same consumer as the slide: U = x^0.5 y^0.5 and income M = 120. The price of x rises from 2 to 3 (illustrative). How many units of x does she now buy?",
   "ans": 20,
   "tol": 0,
   "unit": "",
   "steps": [
    [
     "Demand rule",
     "With this utility she spends half her income on x, so x = M / (2pₓ)"
    ],
    [
     "Plug in",
     "x = 120 / (2 × 3) = 120 / 6"
    ],
    [
     "Answer",
     "x = 20, down from 30 when pₓ was 2"
    ]
   ],
   "e": "A higher own price moves her along her demand curve to a smaller quantity."
  },
  {
   "k": "plain",
   "p": "Perfect competition is the **efficiency benchmark**. With demand P = 100 − Q and constant MC = 20, price falls to 20 and 80 units are sold. Consumer surplus is ½ × 80 × 80 = 3,200, and no trade worth making is left undone. In the long run, with C(q) = 100 + q², each firm produces at minimum average cost (q = 10, AC = 20), so the market supports 8 firms earning zero economic profit.",
   "formula": "P = MC = minimum AC = 20;  Q = 80;  CS = 3,200"
  },
  {
   "k": "eg",
   "h": "Worked example: monopoly and deadweight loss",
   "problem": "Same market: P = 100 − Q and MC = 20, but now one firm serves it.",
   "steps": [
    [
     "Marginal revenue",
     "With linear demand, MR has twice the slope: MR = 100 − 2Q"
    ],
    [
     "MR = MC",
     "100 − 2Q = 20, so Q = 40"
    ],
    [
     "Price",
     "Read it off demand: P = 100 − 40 = 60, three times marginal cost"
    ],
    [
     "Who gets what",
     "Profit = (60 − 20) × 40 = 1,600. Consumer surplus falls from 3,200 to ½ × 40 × 40 = 800"
    ],
    [
     "Deadweight loss",
     "DWL = ½ × (60 − 20) × (80 − 40) = 800: units 41 to 80 are worth more than they cost, yet are not made"
    ],
    [
     "Shortcut",
     "DWL = (a − c)² / 8b = 80² / 8 = 800"
    ]
   ]
  },
  {
   "k": "explore",
   "x": "crs_spectrum"
  },
  {
   "k": "calc",
   "q": "Practice (illustrative numbers): demand is P = 80 − Q and marginal cost is constant at 20. What is the deadweight loss if one monopolist serves the market?",
   "ans": 450,
   "tol": 0,
   "unit": "",
   "steps": [
    [
     "Competitive output",
     "P = MC: 80 − Q = 20, so Qc = 60"
    ],
    [
     "Monopoly output",
     "MR = 80 − 2Q = 20, so Qm = 30 and Pm = 50"
    ],
    [
     "Triangle",
     "DWL = ½ × (50 − 20) × (60 − 30) = ½ × 30 × 30"
    ],
    [
     "Check with the shortcut",
     "(a − c)² / 8b = 60² / 8 = 450"
    ]
   ],
   "e": "The monopolist halves output, and the lost trades are worth 450."
  },
  {
   "k": "mcq",
   "q": "Four firms have shares of 60, 20, 12 and 8 per cent, so HHI = 4,208. If the two smallest firms merge, what is the new HHI?",
   "a": [
    "4,228",
    "4,400",
    "4,016",
    "6,400"
   ],
   "c": 1,
   "e": "The merger adds 2 × 12 × 8 = 192 points: 4,208 + 192 = 4,400. Above 1,800 and a rise of more than 100, US guidelines would presume harm."
  },
  {
   "k": "idea",
   "h": "Oligopoly, collusion and monopolistic competition",
   "p": "With a few firms, each firm's best move depends on its rivals. In the slides' **prisoner's dilemma**, both firms earn 50 if they keep prices high. But whatever B does, A earns more by cutting price (70 > 50 and 25 > 10). Both cut and earn 25: the **Nash equilibrium**.\n\n**Overt collusion** (a cartel) is an explicit, usually illegal, agreement. **Tacit collusion** needs no talks: repetition, few players, transparent prices and similar costs sustain it.\n\n**Monopolistic competition** gives each firm a little pricing power (P > MC). Free entry removes long-run profit, leaving excess capacity: half-empty restaurants. The loss is small, and consumers gain variety."
  },
  {
   "k": "truefalse",
   "items": [
    {
     "s": "In the slides' price game, cutting price is the better move for Firm A whatever Firm B does.",
     "v": true,
     "why": "70 > 50 if B keeps prices high, and 25 > 10 if B cuts. Cutting is a dominant strategy."
    },
    {
     "s": "Tacit collusion needs a written agreement between the firms.",
     "v": false,
     "why": "Tacit collusion happens without talking: firms meet repeatedly and can punish anyone who undercuts."
    },
    {
     "s": "If two firms sell identical products and compete on price (Bertrand), price can fall to marginal cost.",
     "v": true,
     "why": "Each can win the whole market by pricing just below the other, so undercutting stops only at MC."
    },
    {
     "s": "Monopolistic competition earns firms large profits in the long run.",
     "v": false,
     "why": "Free entry competes profits away. What remains is P > MC and unused capacity, not profit."
    },
    {
     "s": "In the Cournot model, adding firms pushes price towards marginal cost.",
     "v": true,
     "why": "P* = (a + nc)/(n + 1). With a = 100 and c = 20, price falls from 60 (n = 1) towards 20 as n grows."
    }
   ]
  },
  {
   "k": "idea",
   "h": "Resources: renewable and non-renewable",
   "p": "Output comes from capital, labour and **natural resources**: q = f(K, L, N). Natural resources come in two kinds.\n\n**Non-renewable** (exhaustible) resources are a fixed stock: oil, gas, gold, bauxite, manganese, lithium. Every unit extracted today is one less for tomorrow. The key questions are how fast to deplete and what to do with the money.\n\n**Renewable** resources regenerate if harvesting stays within regrowth: fisheries, forests, soil fertility, water, solar and wind. The key question is how much to harvest each period. Careful: a renewable resource harvested too hard becomes effectively non-renewable, like a collapsed fishery or a cleared forest."
  },
  {
   "k": "sort",
   "prompt": "Drag each resource into the right box",
   "bins": [
    [
     "non",
     "Non-renewable (fixed stock)"
    ],
    [
     "ren",
     "Renewable (regenerates)"
    ]
   ],
   "items": [
    {
     "t": "Crude oil",
     "bin": "non",
     "why": "A fixed stock: each barrel pumped today is gone for good."
    },
    {
     "t": "Gold",
     "bin": "non",
     "why": "Mined from a fixed deposit; it does not grow back."
    },
    {
     "t": "Manganese",
     "bin": "non",
     "why": "A mineral stock, depleted as it is extracted."
    },
    {
     "t": "Lithium",
     "bin": "non",
     "why": "A fixed mineral stock, despite its role in clean energy."
    },
    {
     "t": "Coastal fish stocks",
     "bin": "ren",
     "why": "Fish breed and regrow, if catches stay below the rate of regrowth."
    },
    {
     "t": "Forest reserves",
     "bin": "ren",
     "why": "Trees regrow over time, if felling is managed."
    },
    {
     "t": "Soil fertility",
     "bin": "ren",
     "why": "Can be rebuilt with fallow and good farming practice."
    },
    {
     "t": "Solar energy",
     "bin": "ren",
     "why": "A flow that is not used up by being used."
    }
   ]
  },
  {
   "k": "idea",
   "h": "Blessing or curse?",
   "p": "Resources earn **economic rent**: revenue minus all costs, including a normal return on capital. Rents are large, visible and fought over.\n\nResource-rich countries have often grown more slowly than resource-poor ones: the **resource curse**. The literature names three channels. **Rent seeking** (the voracity effect): conflict, corruption and weak accountability. **Volatility**: commodity price swings make planning hard and crowd out investment in people. **Dutch disease**: a stronger real exchange rate squeezes manufacturing and agriculture.\n\nThe curse is not destiny. For a gold and oil producer like Ghana, the quality of institutions decides whether rents become lasting assets."
  },
  {
   "k": "idea",
   "h": "Five meanings of efficiency",
   "p": "**Pareto efficiency**: no one can be made better off without making someone worse off. All win-win deals are done.\n\n**Allocative efficiency**: price equals marginal cost, so we make the things people value most, in the right amounts.\n\n**Productive efficiency**: output is made at the lowest possible cost. No waste inside firms.\n\n**Dynamic efficiency**: the right amount of investment and innovation over time.\n\n**Kaldor–Hicks efficiency**: winners gain more than losers lose, so they could in principle compensate them. This is the logic of cost-benefit analysis.\n\nNone of these is about fairness. An efficient policy can still be inequitable."
  },
  {
   "k": "match",
   "prompt": "Match each kind of efficiency to its meaning",
   "pairs": [
    [
     "Pareto",
     "No one can gain without someone else losing"
    ],
    [
     "Allocative",
     "Price equals marginal cost"
    ],
    [
     "Productive",
     "Output made at the lowest possible cost"
    ],
    [
     "Dynamic",
     "The right investment and innovation over time"
    ],
    [
     "Kaldor–Hicks",
     "Winners could compensate losers and still gain"
    ]
   ]
  },
  {
   "k": "sort",
   "prompt": "Drag each good into the right box",
   "bins": [
    [
     "priv",
     "Private: rival and excludable"
    ],
    [
     "club",
     "Club: non-rival, excludable"
    ],
    [
     "cpr",
     "Common-pool: rival, non-excludable"
    ],
    [
     "pub",
     "Public: non-rival, non-excludable"
    ]
   ],
   "items": [
    {
     "t": "A bag of rice",
     "bin": "priv",
     "why": "If I eat it you cannot, and the seller can refuse non-payers."
    },
    {
     "t": "A mobile data bundle",
     "bin": "priv",
     "why": "Paid for, and the data I use is not available to you."
    },
    {
     "t": "Pay-TV",
     "bin": "club",
     "why": "Non-payers are blocked, but my watching does not stop yours."
    },
    {
     "t": "An uncongested toll road",
     "bin": "club",
     "why": "The toll keeps people out; until it is crowded, use is non-rival."
    },
    {
     "t": "Marine fish stocks",
     "bin": "cpr",
     "why": "A fish I catch you cannot catch, yet it is hard to keep boats out."
    },
    {
     "t": "A forest reserve's timber",
     "bin": "cpr",
     "why": "Felled trees are gone for others; guarding a large forest is costly."
    },
    {
     "t": "Street lighting",
     "bin": "pub",
     "why": "Everyone on the street benefits and no one can be shut out."
    },
    {
     "t": "Disease surveillance",
     "bin": "pub",
     "why": "Early warning protects everyone at once, payer or not."
    }
   ]
  },
  {
   "k": "idea",
   "h": "Why do markets fail?",
   "p": "A **market failure** happens when a market left alone is not efficient: gains from trade are left undone, causing deadweight loss.\n\nFour sources: **market power** (few sellers restrict output and raise prices); **externalities** (costs or benefits fall on outsiders, such as pollution); **public goods and common-pool resources** (no one can be excluded, so people free ride or over-use); and **information problems** (one side knows more).\n\nThe pattern: too little is sold under market power, too little public good is supplied, and too much of a commons is used.\n\nA failure is a **necessary** reason for government action, not a sufficient one."
  },
  {
   "k": "mcq",
   "q": "On the slides, three households each value street lights at MB = 30 − G, and a light costs 60. How many lights are efficient?",
   "a": [
    "0, because no household buys one alone",
    "2",
    "10",
    "30"
   ],
   "c": 2,
   "e": "For a public good, add the marginal benefits: 3(30 − G) = 90 − 3G = 60, so G = 10. Alone, no household buys any: free riding."
  },
  {
   "k": "ghana",
   "h": "The commons in African resource contexts",
   "p": "**Overfishing**: coastal small pelagic stocks. Each canoe gains from today's catch; every fisher loses future catches. Many small boats and illegal transshipment make rules hard to enforce.\n\n**Deforestation**: timber, charcoal and new farmland are private gains; lost rainfall regulation, soil and biodiversity are shared costs. Tree tenure is unclear.\n\n**Galamsey**: gold sold today at high prices, while rivers such as the Pra and Ankobra are polluted, cocoa farms destroyed and water treatment costs rise."
  },
  {
   "k": "explore",
   "x": "crs_commons"
  },
  {
   "k": "idea",
   "h": "Managing the commons",
   "p": "The slides give three families of solutions.\n\n1. **Property rights**: turn open access into owned access, through individual transferable quotas, concessions, or community land and tree tenure.\n\n2. **Government regulation and pricing**: licences, closed seasons, protected areas, royalties and environmental taxes. Ghana has tried closed seasons, licensing and canoe registration for fishing.\n\n3. **Community governance**: Ostrom (1990) showed users can make and enforce their own rules. This works when boundaries are clear, users can watch each other, sanctions are graduated and outsiders respect local rules.\n\nThe right choice depends on the cost of monitoring, the user group and how credible the state is."
  },
  {
   "k": "mcq",
   "q": "Ghana registers canoes and licenses fishing. Which family of commons solutions is this?",
   "a": [
    "Property rights",
    "Government regulation and pricing",
    "Community governance",
    "Free entry"
   ],
   "c": 1,
   "e": "Licences, closed seasons and registration are state rules. Transferable quotas would be property rights; user-made rules would be community governance."
  },
  {
   "k": "reflect",
   "q": "Stiglitz (1989) says markets fail widely in developing economies; Krueger (1990) says governments fail too. Think of galamsey: what would a fix need from the state, and why might it fall short?",
   "hint": "Consider task forces, community mining schemes, licensing and traceability. Ask who can credibly enforce rules, and who gains from weak enforcement (the slides mention political protection)."
  },
  {
   "k": "bridge",
   "p": "Lecture 2 picks up market power: natural monopoly, sunk costs and the ECG/Eskom case (Case Analysis 1). Lecture 3 covers externalities and information problems, two more sources of failure. Non-renewables return in Lecture 5 (Hotelling, GoldBod, the PRMA) and renewables in Lecture 7 (sustainable yield, natural capital). Government failure is Lecture 4."
  }
 ],
 "flash": [
  {
   "f": "Four indicators of market structure",
   "b": "Number of sellers, how alike the products are, entry barriers, and power over price."
  },
  {
   "f": "Monopsony",
   "b": "A market with one buyer. In theory it can pay below the competitive level. The slides' example: GoldBod (but see the case)."
  },
  {
   "f": "Consumer optimum condition",
   "b": "MUₓ / MU_y = pₓ / p_y: the marginal rate of substitution equals the price ratio. Equivalently MUₓ/pₓ = MU_y/p_y."
  },
  {
   "f": "Demand from U = x^0.5 y^0.5",
   "b": "x = M / (2pₓ). With M = 120 and pₓ = 2, x = 30."
  },
  {
   "f": "Equilibrium price with Qd = a − bP and Qs = c + dP",
   "b": "P* = (a − c) / (b + d). Slide example: Qd = 100 − P, Qs = 4P − 80 gives P* = 36, Q* = 64."
  },
  {
   "f": "Price elasticity of demand",
   "b": "ε = (dQ/dP) × (P/Q). |ε| > 1 elastic, < 1 inelastic. On P = 100 − Q, ε = −P/Q."
  },
  {
   "f": "Perfect competition benchmark (P = 100 − Q, MC = 20)",
   "b": "P = 20, Q = 80, consumer surplus 3,200, deadweight loss 0."
  },
  {
   "f": "Monopoly outcome (P = 100 − Q, MC = 20)",
   "b": "MR = 100 − 2Q = 20 gives Q = 40, P = 60. Profit 1,600, CS 800, DWL 800."
  },
  {
   "f": "DWL shortcut for linear demand P = a − bQ, MC = c",
   "b": "DWL = (a − c)² / 8b. With a = 100, b = 1, c = 20: 800."
  },
  {
   "f": "Lerner index",
   "b": "L = (P − MC) / P = 1/|ε|. Monopoly example: (60 − 20)/60 = 0.67. Zero under perfect competition."
  },
  {
   "f": "HHI",
   "b": "Sum of squared market shares (in %). Near 0 for many tiny firms, 10,000 for a monopoly. Above 1,800 is highly concentrated (US 2023 guidelines)."
  },
  {
   "f": "Change in HHI when firms with shares a and b merge",
   "b": "2 × a × b. Example: 2 × 12 × 8 = 192."
  },
  {
   "f": "Cournot price with n firms",
   "b": "P* = (a + nc)/(n + 1). With a = 100, c = 20: 60, 46.7, 40, 36 for n = 1 to 4."
  },
  {
   "f": "Nash equilibrium",
   "b": "No player can do better by changing only their own choice. In the price game: both cut, 25 each."
  },
  {
   "f": "Excess capacity",
   "b": "In monopolistic competition, free entry removes profit but leaves firms producing below the scale of minimum cost: half-empty restaurants."
  },
  {
   "f": "Economic rent",
   "b": "Revenue from a resource minus all costs of producing it, including a normal return on capital."
  },
  {
   "f": "Three channels of the resource curse",
   "b": "Rent seeking (voracity effect), volatility, and Dutch disease."
  },
  {
   "f": "Kaldor–Hicks efficiency",
   "b": "Winners gain more than losers lose, so they could in principle compensate them. The logic of cost-benefit analysis."
  },
  {
   "f": "Common-pool resource",
   "b": "Rival but non-excludable: marine fish, forest reserves, river water. The home of the tragedy of the commons."
  },
  {
   "f": "Club good",
   "b": "Excludable but non-rival: Pay-TV, toll roads, gated estates. Risk: monopoly pricing."
  },
  {
   "f": "Samuelson condition",
   "b": "For a public good, add everyone's marginal benefit: MB₁ + MB₂ + … + MBₙ = MC."
  },
  {
   "f": "Open access vs efficient use of a commons",
   "b": "Open access: users enter until average return = cost, AR(N) = c. Efficient: marginal return = cost, MR(N) = c. Slides: 16 canoes against 8."
  },
  {
   "f": "Ostrom's conditions for community governance",
   "b": "Clear boundaries, users can monitor each other, graduated sanctions, and outsiders respect local rules."
  },
  {
   "f": "Stiglitz (1989) vs Krueger (1990)",
   "b": "Stiglitz: markets fail pervasively in developing economies. Krueger: governments fail too, through rents, losses and controls that outlive their purpose."
  }
 ],
 "quiz": [
  {
   "i": "q_w1l1_01",
   "q": "Chop bars, salons and private schools are, on the slides, examples of which market structure?",
   "a": [
    "Perfect competition",
    "Monopolistic competition",
    "Oligopoly",
    "Monopoly"
   ],
   "c": 1,
   "e": "Many sellers, each slightly different, with low entry barriers: monopolistic competition.",
   "L": 1
  },
  {
   "i": "q_w1l1_02",
   "q": "Which pricing rule describes a monopolist?",
   "a": [
    "P = MC",
    "P = minimum AC",
    "MR = MC, then price from demand",
    "P = AR = MR"
   ],
   "c": 2,
   "e": "A monopolist sets output where MR = MC and charges the highest price demand allows at that output.",
   "L": 1
  },
  {
   "i": "q_w1l1_03",
   "q": "With demand P = 100 − Q and MC = 20, what is the monopoly deadweight loss?",
   "a": [
    "400",
    "1,600",
    "3,200",
    "800"
   ],
   "c": 3,
   "e": "Q falls from 80 to 40 and P rises to 60: DWL = ½ × 40 × 40 = 800.",
   "L": 2
  },
  {
   "i": "q_w1l1_04",
   "q": "In the same market, what share of the monopoly price is mark-up over marginal cost?",
   "a": [
    "0.67",
    "0.33",
    "0.50",
    "1.50"
   ],
   "c": 0,
   "e": "Lerner index L = (60 − 20)/60 = 0.67, equal to 1/|ε| with ε = 60/40 = 1.5.",
   "L": 2
  },
  {
   "i": "q_w1l1_05",
   "q": "Shares are 50, 30 and 20 per cent (illustrative). What is the HHI?",
   "a": [
    "3,000",
    "3,800",
    "10,000",
    "2,500"
   ],
   "c": 1,
   "e": "2,500 + 900 + 400 = 3,800: highly concentrated (above 1,800).",
   "L": 2
  },
  {
   "i": "q_w1l1_06",
   "q": "In the Cournot table with a = 100, b = 1, c = 20, what is the deadweight loss with three firms?",
   "a": [
    "356",
    "128",
    "200",
    "800"
   ],
   "c": 2,
   "e": "Each firm makes 80/4 = 20, so Q = 60 and P = 40. DWL = ½ × 20 × 20 = 200.",
   "L": 2
  },
  {
   "i": "q_w1l1_07",
   "q": "Why do both firms cut price in the slides' prisoner's dilemma, even though both would earn more by keeping it high?",
   "a": [
    "Cutting price pays more whatever the rival does",
    "They have signed a cartel agreement",
    "Demand is perfectly inelastic",
    "Regulators force them to"
   ],
   "c": 0,
   "e": "Cutting is a dominant strategy (70 > 50, 25 > 10), so both end at the Nash equilibrium of 25 each.",
   "L": 2
  },
  {
   "i": "q_w1l1_08",
   "q": "Which conditions make tacit collusion easier to sustain?",
   "a": [
    "Many firms and secret prices",
    "Repeated meetings, few firms, transparent prices and similar costs",
    "Very different costs across firms",
    "One-off interaction"
   ],
   "c": 1,
   "e": "Repetition lets firms punish undercutting; few players and visible prices make cheating easy to spot.",
   "L": 1
  },
  {
   "i": "q_w1l1_09",
   "q": "When can a renewable resource become effectively non-renewable?",
   "a": [
    "When its price rises",
    "When it is owned by the state",
    "When it is harvested beyond its ability to regenerate",
    "When it is exported"
   ],
   "c": 2,
   "e": "A collapsed fishery or cleared forest cannot recover quickly, so it behaves like a depleted stock.",
   "L": 1
  },
  {
   "i": "q_w1l1_10",
   "q": "Which is a channel of the resource curse that works through the exchange rate?",
   "a": [
    "Rent seeking",
    "The voracity effect",
    "Volatility",
    "Dutch disease"
   ],
   "c": 3,
   "e": "Dutch disease: resource export earnings push up the real exchange rate and squeeze manufacturing and agriculture.",
   "L": 1
  },
  {
   "i": "q_w1l1_11",
   "q": "A dam creates GH₵ 900m of benefits and GH₵ 600m of losses for resettled families, who are not compensated. Which kind of efficiency could it satisfy?",
   "a": [
    "Pareto efficiency",
    "Kaldor–Hicks efficiency",
    "Neither, since someone loses",
    "Productive efficiency only"
   ],
   "c": 1,
   "e": "Winners gain more than losers lose, so they could compensate them. That is Kaldor–Hicks. It is not a Pareto improvement, because some people lose.",
   "L": 3
  },
  {
   "i": "q_w1l1_12",
   "q": "A toll road that is rarely congested is best classed as a…",
   "a": [
    "club good",
    "private good",
    "common-pool resource",
    "public good"
   ],
   "c": 0,
   "e": "Non-payers can be kept out (excludable), but one more car does not reduce others' use (non-rival).",
   "L": 1
  },
  {
   "i": "q_w1l1_13",
   "q": "Which cells of the rivalry–excludability table do the slides say are where markets fail most predictably?",
   "a": [
    "Private and club goods",
    "Common-pool resources and public goods",
    "Private goods and public goods",
    "Club goods only"
   ],
   "c": 1,
   "e": "The two non-excludable cells: free riding under-supplies public goods and open access over-uses common pools.",
   "L": 2
  },
  {
   "i": "q_w1l1_14",
   "q": "Under open access, fishers keep entering until…",
   "a": [
    "the marginal return of a canoe equals its cost",
    "the fish stock is zero",
    "the average return per canoe equals its cost",
    "the government sets a quota"
   ],
   "c": 2,
   "e": "Each entrant compares their own average catch with cost: AR(N) = c. Efficiency needs MR(N) = c, so open access has too many canoes (16 against 8).",
   "L": 2
  },
  {
   "i": "q_w1l1_15",
   "q": "In an illustrative fishery, catch per canoe is AR = 100 − 5N (GH₵ thousand) and each canoe costs 20. What licence fee per canoe holds entry at 8 canoes?",
   "a": [
    "GH₵ 20k",
    "GH₵ 60k",
    "GH₵ 80k",
    "GH₵ 40k"
   ],
   "c": 3,
   "e": "At N = 8, AR = 60. Entry stops when AR = cost + fee: 60 = 20 + fee, so fee = 40.",
   "L": 3
  },
  {
   "i": "q_w1l1_16",
   "q": "Which is NOT one of Ostrom's conditions for community governance of a commons?",
   "a": [
    "Clear boundaries",
    "Users can monitor each other",
    "The resource is privatised to one owner",
    "Graduated sanctions"
   ],
   "c": 2,
   "e": "Ostrom showed users can govern a commons themselves without privatisation or state control, given the right conditions.",
   "L": 2
  },
  {
   "i": "q_w1l1_17",
   "q": "Why is a market failure necessary but not sufficient for government intervention?",
   "a": [
    "Because governments can fail too",
    "Because markets never fail",
    "Because efficiency and equity are the same",
    "Because intervention is always free"
   ],
   "c": 0,
   "e": "Step two is asking whether a real government can do better at reasonable cost (Krueger 1990).",
   "L": 2
  },
  {
   "i": "q_w1l1_18",
   "q": "Galamsey polluting the Pra and Ankobra rivers is listed under which efficiency benchmark on the slides?",
   "a": [
    "Dynamic",
    "Productive",
    "Allocative: price and social cost diverge",
    "Kaldor–Hicks"
   ],
   "c": 2,
   "e": "Miners do not pay for the damage, so the private cost is below the social cost, creating deadweight loss.",
   "L": 3
  }
 ]
});
