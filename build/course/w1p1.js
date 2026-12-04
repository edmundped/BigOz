CRS_MODULES.push({
  id:"w1p1", week:"w1", order:6, kind:"practice",
  n:"Practice 1", t:"Problem Set 1 practice",
  src:"Method from Lectures 1 to 3; all numbers illustrative",
  mins:35,
  goal:"Work out deadweight loss, HHI and the Pigouvian tax step by step, and avoid the usual slips, before you sit Problem Set 1.",
  outcomes:[
    "Find the monopoly price, output and deadweight loss from linear demand and constant marginal cost",
    "Calculate the HHI and the change in HHI from a merger, and apply the Lecture 2 merger screen",
    "Separate private cost from social cost and find the market and efficient outputs",
    "Calculate the deadweight loss of an externality and set the corrective (Pigouvian) tax",
    "Show clear workings that a marker can follow"
  ],
  cards:[
    {k:"idea", h:"How to use this workout",
     p:"Problem Set 1 tests three skills from the slides: **deadweight loss** from market power, **concentration** (HHI and a merger screen) and the **private versus social cost** of pollution.\n\nEvery number here is **illustrative** and different from the graded problem set. Learn the method, then apply it to your own data. For each skill you get a method card, then problems that move from easy to exam style. Write each step on paper first, then type your answer."},

    {k:"eg", h:"Method card 1: deadweight loss of a monopoly",
     problem:"Linear demand P = a − bQ and constant marginal cost MC = c. Find the monopoly outcome and the deadweight loss (DWL).",
     steps:[
       ["1. Competitive benchmark","Set price equal to MC: a − bQ = c, so Qc = (a − c) / b. Efficient output is where P = MC."],
       ["2. Marginal revenue","With linear demand, MR has the same intercept and twice the slope: MR = a − 2bQ."],
       ["3. Monopoly output","Set MR = MC: a − 2bQ = c, so Qm = (a − c) / 2b. This is always half of Qc."],
       ["4. Monopoly price","Read price off the DEMAND curve, not the MR line: Pm = a − bQm."],
       ["5. DWL triangle","DWL = ½ × (Qc − Qm) × (Pm − MC). Base = lost units; height = price minus MC."],
       ["6. Check","In Lecture 1's monopoly slide (demand P = 100 − Q, MC = 20): Qm = 40, Pm = 60, DWL = ½ × 40 × 40 = 800."]
     ]},

    {k:"calc", q:"Illustrative mobile data market: demand is P = 12 − 0.1Q (P in GH₵ per GB, Q in million GB a month). One operator controls supply and its marginal cost is GH₵ 2 per GB. What price does the monopolist charge per GB?",
     ans:7, tol:0.01, unit:"GH₵",
     steps:[
       ["MR","MR = 12 − 0.2Q (same intercept, twice the slope)."],
       ["MR = MC","12 − 0.2Q = 2, so 0.2Q = 10 and Qm = 50 million GB."],
       ["Price from demand","Pm = 12 − 0.1 × 50 = GH₵ 7 per GB."]
     ],
     e:"Price comes from the demand curve at Qm; MR at Qm is only GH₵ 2."},

    {k:"calc", q:"Same illustrative mobile data market (P = 12 − 0.1Q, MC = GH₵ 2, monopoly price GH₵ 7). What is the deadweight loss each month, in GH₵ million?",
     ans:125, tol:0.5, unit:"GH₵",
     steps:[
       ["Competitive output","P = MC: 12 − 0.1Q = 2, so Qc = 100 million GB."],
       ["Lost units","Qc − Qm = 100 − 50 = 50 million GB."],
       ["Height","Pm − MC = 7 − 2 = GH₵ 5 per GB."],
       ["Triangle","DWL = ½ × 50 × 5 = GH₵ 125 million a month."]
     ],
     e:"The base is the lost output; the height is the gap between price and marginal cost."},

    {k:"calc", q:"Illustrative mobile money transfer market: demand P = 200 − 4Q, constant MC = 40. What percentage of the competitive total surplus does the monopoly destroy as deadweight loss?",
     ans:25, tol:0.5, unit:"%",
     steps:[
       ["Competitive","P = MC: 200 − 4Q = 40, so Qc = 40. Total surplus = ½ × 40 × (200 − 40) = 3,200."],
       ["Monopoly","MR = 200 − 8Q = 40, so Qm = 20 and Pm = 200 − 80 = 120."],
       ["DWL","½ × (40 − 20) × (120 − 40) = 800."],
       ["Share","800 / 3,200 = 25%."]
     ],
     e:"With linear demand and constant MC, monopoly DWL is always one quarter of the competitive surplus: a handy check."},

    {k:"eg", h:"Method card 2: HHI and the change in HHI",
     problem:"You are given each firm's market share. Measure concentration and screen a proposed merger.",
     steps:[
       ["1. Shares in per cent","Write each share as a whole per cent (25, not 0.25). If shares are decimals, multiply by 100 first."],
       ["2. Square and add","HHI = s1² + s2² + … + sN². Include every firm. The range is near 0 (many tiny firms) to 10,000 (monopoly)."],
       ["3. Merger change","If firms with shares a and b merge, the new firm has (a + b)². So ΔHHI = (a + b)² − a² − b² = 2ab."],
       ["4. Post-merger HHI","Post-merger HHI = pre-merger HHI + 2ab. Use it to check your full recalculation."],
       ["5. Lecture 2 screen","US Merger Guidelines (2023): above 1,800 is highly concentrated. A merger with post-merger HHI above 1,800 AND ΔHHI above 100 is presumed to lessen competition."],
       ["6. Bands","The 2023 guidelines only define 'highly concentrated' (above 1,800); older guidelines also used a 1,000 band."]
     ]},

    {k:"calc", q:"Illustrative mobile data market with four operators. Shares: 50%, 25%, 15% and 10%. What is the HHI?",
     ans:3450, tol:0.5, unit:"",
     steps:[
       ["Square each","50² = 2,500; 25² = 625; 15² = 225; 10² = 100."],
       ["Add","2,500 + 625 + 225 + 100 = 3,450."],
       ["Read","3,450 is well above 1,800: highly concentrated."]
     ],
     e:"Square the percentages, then add: one dominant operator drives most of the index."},

    {k:"calc", q:"In the same illustrative market (50, 25, 15, 10), the two smallest operators propose to merge. By how many points does the HHI rise?",
     ans:300, tol:0.5, unit:"",
     steps:[
       ["Shortcut","ΔHHI = 2 × 15 × 10 = 300."],
       ["Check by recalculation","After: 50² + 25² + 25² = 2,500 + 625 + 625 = 3,750. Before was 3,450. Change = 300."],
       ["Screen","Post-merger 3,750 > 1,800 and ΔHHI 300 > 100: presumed to lessen competition under the Lecture 2 screen."],
       ["But","The parties could still argue that a stronger number two would challenge the leader. The HHI is a first screen, not the final verdict."]
     ],
     e:"ΔHHI = 2ab: you only need the two merging shares."},

    {k:"calc", q:"Illustrative retail banking market with eight banks: 20, 16, 14, 12, 10, 10, 9 and 9 per cent. The banks with 12% and 10% plan to merge. What is the post-merger HHI?",
     ans:1598, tol:0.5, unit:"",
     steps:[
       ["Pre-merger","400 + 256 + 196 + 144 + 100 + 100 + 81 + 81 = 1,358."],
       ["Change","ΔHHI = 2 × 12 × 10 = 240."],
       ["Post-merger","1,358 + 240 = 1,598. Check: the merged bank has 22², so 400 + 484 + 256 + 196 + 100 + 81 + 81 = 1,598."],
       ["Screen","ΔHHI is above 100, but 1,598 is below 1,800. The Lecture 2 presumption is NOT triggered."],
       ["Verdict","Both tests must hold. The authority may still look closer, but there is no presumption of harm."]
     ],
     e:"A big ΔHHI alone does not trigger the screen: the post-merger HHI must also exceed 1,800."},

    {k:"truefalse", items:[
      {s:"Shares of 0.4, 0.3, 0.2 and 0.1 give an HHI of 0.30, so the market is barely concentrated.", v:false, why:"0.30 is on a 0 to 1 scale. Multiply by 10,000: HHI = 3,000, which is highly concentrated."},
      {s:"If two firms with 20% and 5% merge, the HHI rises by 200 points.", v:true, why:"ΔHHI = 2 × 20 × 5 = 200."},
      {s:"A 2% firm adds only 4 points to the HHI.", v:true, why:"2² = 4. Small, but always include every firm."},
      {s:"A merger that raises the HHI by 150 points is always presumed harmful.", v:false, why:"Under the Lecture 2 screen the post-merger HHI must also be above 1,800."},
      {s:"ΔHHI from a merger equals the square of the combined share.", v:false, why:"(a + b)² is the merged firm's own term. The change is (a + b)² − a² − b² = 2ab."}
    ]},

    {k:"calc", q:"An illustrative insurance market report gives shares as decimals: 0.40, 0.30, 0.20 and 0.10. What is the HHI on the usual 0 to 10,000 scale?",
     ans:3000, tol:0.5, unit:"",
     steps:[
       ["Convert","40%, 30%, 20%, 10%."],
       ["Square and add","1,600 + 900 + 400 + 100 = 3,000."],
       ["Or","0.16 + 0.09 + 0.04 + 0.01 = 0.30, then × 10,000 = 3,000."]
     ],
     e:"Always convert to per cent before you compare with 1,800."},

    {k:"explore", x:"crs_psdrill"},

    {k:"eg", h:"Method card 3: private versus social cost and the efficient output",
     problem:"A firm pollutes. You know demand, the firm's private marginal cost (PMC) and the marginal external cost (MEC) per unit.",
     steps:[
       ["1. List who is harmed","Farmers, water users, downstream towns, future users (Lecture 3, step 1)."],
       ["2. Value the damage per unit","Lost crop income, water treatment, health costs. Add them: this is the MEC."],
       ["3. Social cost","Marginal social cost (MSC) = PMC + MEC."],
       ["4. Market output","The firm ignores the damage: set demand = PMC to get Qm."],
       ["5. Efficient output","Set demand = MSC to get Q*. Q* is below Qm for a negative externality."],
       ["6. Lecture 3 check","Demand 120 − Q, PMC 20 + Q, MEC 20: Qm = 50, Q* = 40."]
     ]},

    {k:"calc", q:"Illustrative cassava processing plant that discharges waste into a river. Private cost is GH₵ 400 per tonne. Per tonne, it causes lost fish catch of GH₵ 30, extra water treatment of GH₵ 45 and health costs of GH₵ 25. What is the social cost per tonne?",
     ans:500, tol:0.5, unit:"GH₵",
     steps:[
       ["External cost","30 + 45 + 25 = GH₵ 100 per tonne."],
       ["Social cost","Private 400 + external 100 = GH₵ 500 per tonne."],
       ["Instrument","A levy of GH₵ 100 per tonne makes the plant face the full GH₵ 500."]
     ],
     e:"Social cost = private cost + external cost per unit."},

    {k:"calc", q:"Illustrative cement plant. Demand P = 150 − Q; private marginal cost PMC = 30 + Q; dust causes an external cost of GH₵ 24 per tonne (P in GH₵ per tonne, Q in tonnes a day). What is the efficient output Q*?",
     ans:48, tol:0.01, unit:"",
     steps:[
       ["Market output","150 − Q = 30 + Q, so Qm = 60 and P = 90."],
       ["Social cost","MSC = 30 + Q + 24 = 54 + Q."],
       ["Efficient output","150 − Q = 54 + Q, so 2Q = 96 and Q* = 48 tonnes a day (P = 102)."]
     ],
     e:"Efficient output is where demand meets MARGINAL SOCIAL cost, not private cost."},

    {k:"eg", h:"Method card 4: deadweight loss of an externality and the Pigouvian tax",
     problem:"You have Qm and Q*. Measure the welfare loss and design the corrective tax.",
     steps:[
       ["1. Overproduced units","The units from Q* to Qm cost society more than buyers value them."],
       ["2. DWL triangle","DWL = ½ × (Qm − Q*) × (MSC − demand price) at Qm. With a constant MEC the height is just the MEC."],
       ["3. Tax","Pigouvian tax per unit = MEC at the efficient output Q*."],
       ["4. Prices after tax","Buyers pay the demand price at Q*. Sellers keep that price minus the tax (= PMC at Q*)."],
       ["5. Revenue","Tax revenue = tax × Q*. It can cut other taxes or compensate those harmed."],
       ["6. Lecture 3 check","DWL = ½ × 10 × 20 = 100; tax 20; buyers pay 80, sellers keep 60, revenue 800."]
     ]},

    {k:"calc", q:"Illustrative cement plant again: demand 150 − Q, PMC 30 + Q, external cost GH₵ 24 per tonne (Qm = 60, Q* = 48). What is the deadweight loss per day?",
     ans:144, tol:0.5, unit:"GH₵",
     steps:[
       ["Base","Qm − Q* = 60 − 48 = 12 tonnes."],
       ["Height at Qm","MSC at 60 = 54 + 60 = 114; demand price at 60 = 90. Gap = 24 (the MEC)."],
       ["Triangle","DWL = ½ × 12 × 24 = GH₵ 144 a day."]
     ],
     e:"With a constant MEC the triangle's height equals the external cost per unit."},

    {k:"calc", q:"The government sets the Pigouvian tax on the illustrative cement plant (demand 150 − Q, PMC 30 + Q, MEC 24). How much tax revenue does it collect per day?",
     ans:1152, tol:0.5, unit:"GH₵",
     steps:[
       ["Tax","t = MEC = GH₵ 24 per tonne."],
       ["New output","The plant faces 54 + Q and chooses Q* = 48."],
       ["Prices","Buyers pay 150 − 48 = GH₵ 102; the plant keeps 102 − 24 = GH₵ 78 (= PMC at 48)."],
       ["Revenue","24 × 48 = GH₵ 1,152 a day."]
     ],
     e:"Multiply the tax by the NEW output Q*, not the old output Qm."},

    {k:"calc", q:"Exam style. An illustrative gold processor: demand P = 140 − Q; PMC = 20 + Q; mercury damage rises with output, MEC = 0.5Q. What Pigouvian tax per unit gets output to the efficient level?",
     ans:24, tol:0.01, unit:"GH₵",
     steps:[
       ["Market","140 − Q = 20 + Q, so Qm = 60 and P = 80."],
       ["Social cost","MSC = 20 + Q + 0.5Q = 20 + 1.5Q."],
       ["Efficient","140 − Q = 20 + 1.5Q, so 2.5Q = 120 and Q* = 48 (P = 92)."],
       ["Tax","t = MEC at Q* = 0.5 × 48 = GH₵ 24. (Not MEC at Qm, which is 30.)"],
       ["DWL (bonus)","At Qm the gap is MSC 110 − demand 80 = 30. DWL = ½ × 12 × 30 = 180."]
     ],
     e:"When MEC rises with output, set the tax equal to MEC at the EFFICIENT output."},

    {k:"truefalse", items:[
      {s:"To find the monopoly price, read the price off the MR line at Qm.", v:false, why:"MR equals MC at Qm. The price buyers pay comes from the demand curve."},
      {s:"The height of the monopoly DWL triangle is the monopoly price minus marginal cost.", v:true, why:"Height = Pm − MC; base = Qc − Qm."},
      {s:"The efficient level of pollution is zero.", v:false, why:"It is where one more unit's benefit equals its full social cost (Lecture 3). That is usually above zero."},
      {s:"A Pigouvian tax creates a deadweight loss, like most taxes.", v:false, why:"It removes the DWL of the externality by making the polluter face the full social cost."},
      {s:"Tax revenue from a Pigouvian tax is the tax times the market output before the tax.", v:false, why:"Output falls to Q* once the tax applies, so revenue = tax × Q*."},
      {s:"Social cost per unit is private cost plus external cost per unit.", v:true, why:"This is the core identity from Lecture 3."}
    ]},

    {k:"mcq", q:"Your answer to a DWL question is right but you show only the final number. What does the marker most need to see?",
     a:["Only the final number, since it is correct","The MR = MC step, the price from demand, the competitive output and the triangle with its base and height","A long essay on why monopoly is bad","A graph without numbers"],
     c:1, e:"Problem Set 1 asks you to show your workings: each step should be clear enough to award method marks."},

    {k:"bridge", p:"These tools return all course long. Deadweight loss and the HHI frame Case Analysis 1 (ECG and natural monopoly) and competition questions in later weekends. Private versus social cost underpins the GoldBod case, carbon pricing and the just energy transition. The final essay (40%) rewards the same habit: state the method, show the numbers, then judge."}
  ],
  flash:[
    {f:"Deadweight loss (DWL)", b:"The value of trades worth more to buyers than they cost to produce that do not happen (or harmful trades that do). Shown as a triangle."},
    {f:"MR for linear demand P = a − bQ", b:"MR = a − 2bQ: same intercept, twice the slope."},
    {f:"Monopoly output rule", b:"Set MR = MC. With linear demand and constant MC, Qm = (a − c) / 2b, half the competitive output."},
    {f:"Monopoly price", b:"Read from the demand curve at Qm: Pm = a − bQm. With constant MC, Pm = (a + c) / 2."},
    {f:"Monopoly DWL formula", b:"DWL = ½ × (Qc − Qm) × (Pm − MC)."},
    {f:"Quick check for monopoly DWL", b:"With linear demand and constant MC, DWL is one quarter of the competitive total surplus."},
    {f:"HHI", b:"Herfindahl-Hirschman Index: the sum of squared market shares of all firms, in per cent. Range near 0 to 10,000."},
    {f:"ΔHHI from a merger of shares a and b", b:"2ab. Example: 15% and 10% merging raise HHI by 300."},
    {f:"Lecture 2 merger screen", b:"Post-merger HHI above 1,800 and ΔHHI above 100: the merger is presumed to lessen competition (US Merger Guidelines 2023)."},
        {f:"Shares given as decimals", b:"Convert to per cent first, or multiply the decimal HHI by 10,000."},
    {f:"CRn (concentration ratio)", b:"The combined share of the n largest firms. CR2 for 60, 20, 12, 8 is 80%."},
    {f:"Marginal external cost (MEC)", b:"The damage one more unit imposes on third parties, valued in money."},
    {f:"Marginal social cost (MSC)", b:"MSC = private marginal cost + marginal external cost."},
    {f:"Market output with pollution", b:"Where demand equals PRIVATE marginal cost: the firm ignores the damage."},
    {f:"Efficient output with pollution", b:"Where demand equals marginal SOCIAL cost."},
    {f:"Externality DWL", b:"½ × (Qm − Q*) × (MSC − demand price at Qm). With constant MEC the height is the MEC."},
    {f:"Pigouvian tax", b:"A per-unit tax equal to the marginal external cost at the efficient output. It internalises the externality."},
    {f:"Who pays a Pigouvian tax?", b:"Buyers pay the demand price at Q*; sellers keep that price minus the tax."},
    {f:"Five steps to estimate an externality (Lecture 3)", b:"Identify who is affected; quantify impacts; value them; compare private and social cost per unit; choose the instrument."}
  ],
  quiz:[
    {i:"q_w1p1_01", q:"Demand is P = 90 − Q and MC = 30 (illustrative). What is the monopoly output?", a:["60","30","45","20"], c:1, e:"MR = 90 − 2Q = 30, so Q = 30. Competitive output would be 60.", L:1},
    {i:"q_w1p1_02", q:"With demand P = 90 − Q and MC = 30, what is the monopoly price?", a:["GH₵ 30","GH₵ 45","GH₵ 60","GH₵ 90"], c:2, e:"P = 90 − 30 = 60, read from demand at Qm = 30.", L:1},
    {i:"q_w1p1_03", q:"With demand P = 90 − Q and MC = 30, what is the deadweight loss of monopoly?", a:["450","900","300","1,800"], c:0, e:"½ × (60 − 30) × (60 − 30) = 450.", L:2},
    {i:"q_w1p1_04", q:"Four firms have shares of 40, 30, 20 and 10 per cent. What is the HHI?", a:["100","2,500","3,000","10,000"], c:2, e:"1,600 + 900 + 400 + 100 = 3,000.", L:1},
    {i:"q_w1p1_05", q:"Firms with 30% and 20% merge. What is ΔHHI?", a:["1,200","50","600","2,500"], c:0, e:"2 × 30 × 20 = 1,200.", L:1},
    {i:"q_w1p1_06", q:"Pre-merger HHI is 1,500 and the merger raises it by 250. Under the Lecture 2 screen the merger is:", a:["Presumed harmful, because ΔHHI exceeds 100","Not presumed harmful, because the post-merger HHI (1,750) is below 1,800","Presumed harmful, because the HHI is above 1,000","Automatically blocked"], c:1, e:"Both conditions must hold: post-merger HHI above 1,800 and ΔHHI above 100.", L:2},
    {i:"q_w1p1_07", q:"A report gives shares as 0.5, 0.3 and 0.2. A student writes HHI = 0.38. What should the answer be?", a:["0.38, it is correct","38","380","3,800"], c:3, e:"Convert to per cent: 2,500 + 900 + 400 = 3,800.", L:2},
    {i:"q_w1p1_08", q:"Demand P = 100 − Q, private MC = 10 + Q, external cost 10 per unit (illustrative). What is the market output?", a:["40","45","50","55"], c:1, e:"100 − Q = 10 + Q gives Q = 45.", L:1},
    {i:"q_w1p1_09", q:"Same market (demand 100 − Q, PMC 10 + Q, MEC 10). What is the efficient output?", a:["40","45","35","50"], c:0, e:"100 − Q = 20 + Q gives Q* = 40.", L:2},
    {i:"q_w1p1_10", q:"Same market (Qm = 45, Q* = 40, MEC 10). What is the deadweight loss?", a:["50","25","100","250"], c:1, e:"½ × 5 × 10 = 25.", L:2},
    {i:"q_w1p1_11", q:"MEC rises with output: MEC = 0.5Q. Market output is 60 and efficient output is 48. The Pigouvian tax per unit is:", a:["30, MEC at the market output","24, MEC at the efficient output","6, the difference","54, the sum"], c:1, e:"Set the tax equal to MEC at Q*: 0.5 × 48 = 24.", L:3},
    {i:"q_w1p1_12", q:"A Pigouvian tax of 15 per unit brings output to Q* = 30. Buyers now pay 75. How much does the seller keep per unit?", a:["90","75","60","45"], c:2, e:"Seller keeps the price minus the tax: 75 − 15 = 60.", L:2},
    {i:"q_w1p1_13", q:"A student finds a monopolist's output by setting the demand price equal to MC. What went wrong?", a:["Nothing: that is the monopoly rule","They should set price equal to average cost","They should set MR equal to zero","That gives the competitive output; a monopolist sets MR = MC"], c:3, e:"P = MC is the efficient benchmark (Qc). The monopolist restricts output to where MR = MC.", L:2},
    {i:"q_w1p1_14", q:"A river polluter's private cost is GH₵ 800 per tonne. Damage per tonne: crops GH₵ 120, water treatment GH₵ 50, health GH₵ 30. Social cost per tonne is:", a:["GH₵ 800","GH₵ 200","GH₵ 1,000","GH₵ 600"], c:2, e:"800 + (120 + 50 + 30) = 1,000.", L:1},
    {i:"q_w1p1_15", q:"Why does a monopoly create a deadweight loss but a perfectly price-discriminating monopoly does not?", a:["It charges a lower average price","It sells every unit that buyers value above MC, so output reaches the competitive level","It has lower costs","The government taxes it"], c:1, e:"Perfect price discrimination captures all surplus but blocks no efficient trade.", L:3}
  ]
});
