CRS_MODULES.push({
  id:"w1p2", week:"w1", order:7, kind:"practice",
  n:"Practice 2", t:"Case Analysis 2 prep: lemons in African insurance and banking",
  src:"Lecture 3 Part B; Akerlof (1970)",
  mins:30,
  goal:"Explain how hidden information makes insurance and credit markets unravel, and use the timing test and remedy types, ready to analyse the three cases with your group.",
  outcomes:[
    "Explain step by step how a market for lemons unravels",
    "Tell adverse selection from moral hazard with the timing test",
    "Recall the key facts of Ghana's NHIS, Kenya's interest rate cap and Ghana's banking clean-up from the slides",
    "Match remedies (signalling, screening, certification, mandates, monitoring) to who acts and how",
    "Frame good questions for the Case Analysis 2 group discussion"
  ],
  cards:[
    {k:"idea", h:"What Case Analysis 2 asks",
     p:"Lecture 3 sets three African stories: **Ghana's NHIS**, **Kenya's interest rate cap (2016 to 2019)** and **Ghana's banking clean-up (2017 to 2019)**.\n\nFor each, your group decides: is the core problem **adverse selection, moral hazard or both**? Which remedy fits, and what could go wrong?\n\nThis module gives you the tools (the lemons mechanism, the timing test, the remedy types) and the facts from the slides. Practice examples come from other markets, so applying the tools to the three cases is your group's work."},

    {k:"plain", p:"Akerlof (1970): when sellers know quality and buyers do not, buyers pay only for average quality. Owners of good goods then withdraw, so average quality falls and the market can shrink or vanish.",
     formula:"Buyer's offer = share good × value of good + share bad × value of bad"},

    {k:"eg", h:"The used car market from Lecture 3",
     problem:"Half the cars are good, half are lemons. Sellers value a good car at GHS 100,000 and a lemon at GHS 40,000. Buyers value them at GHS 120,000 and GHS 50,000. Buyers cannot tell them apart.",
     steps:[
       ["Full information","Good cars trade between 100,000 and 120,000; lemons between 40,000 and 50,000. Both sides gain."],
       ["Hidden quality","Buyers offer the average value: 0.5 × 120,000 + 0.5 × 50,000 = GHS 85,000."],
       ["Good cars leave","Owners of good cars want at least 100,000, so they withdraw."],
       ["Buyers update","Only lemons remain, so buyers pay no more than 50,000."],
       ["Result","Only lemons trade. A gain of 20,000 on every good car is lost, though both sides wanted to deal."]
     ]},

    {k:"order", prompt:"Put the steps of the lemons spiral in order",
     items:[
       "Sellers know the quality of what they sell; buyers cannot tell",
       "Buyers will only pay a price based on average quality",
       "Owners of high-quality goods find that price too low and withdraw",
       "Average quality of what is left falls",
       "Buyers lower their offer again, and more good sellers leave",
       "Only lemons trade, or the market disappears"
     ],
     why:"Each round of withdrawal lowers average quality, which lowers the price, which pushes out the next best sellers. Akerlof called this a modified Gresham's law: bad drives out good."},

    {k:"calc", q:"In the Lecture 3 used car example (good cars: seller 100,000, buyer 120,000; lemons: buyer 50,000), what is the smallest share of good cars, in per cent, at which good cars are still offered for sale?",
     ans:71.4, tol:0.5, unit:"%",
     steps:[
       ["Condition","Buyers' average offer must reach the good seller's value: q × 120,000 + (1 − q) × 50,000 ≥ 100,000."],
       ["Solve","50,000 + 70,000q ≥ 100,000, so q ≥ 50,000 / 70,000."],
       ["Answer","q ≥ 5/7 ≈ 71.4%."]
     ],
     e:"Below about 71% good cars, the average offer falls under 100,000 and good cars leave."},

    {k:"idea", h:"Akerlof's own examples",
     p:"Akerlof applied the lemons idea well beyond cars.\n\n**Insurance:** as the premium rises, the people still buying are those most sure they will claim. He used this to explain why people over 65 in the US struggled to buy health cover.\n\n**Credit in developing countries:** local moneylenders charged far more than city banks. They could lend safely because they knew their borrowers; outside lenders risked being 'bilked'.\n\n**Counter-measures:** guarantees, brand names, chains and licensing all make quality more credible."},

    {k:"calc", q:"Illustrative voluntary health scheme: 600 low-risk members cost GH₵ 100 a year each and 400 high-risk members cost GH₵ 600. Everyone pays the same break-even premium. What is it?",
     ans:300, tol:0.5, unit:"GH₵",
     steps:[
       ["Total claims","600 × 100 + 400 × 600 = 60,000 + 240,000 = GH₵ 300,000."],
       ["Members","1,000."],
       ["Premium","300,000 / 1,000 = GH₵ 300."],
       ["What next","If low-risk members value cover at only GH₵ 150, they leave. The premium for the 400 who stay jumps to GH₵ 600: a death spiral."]
     ],
     e:"A single premium for mixed risks invites the low risks to exit (same logic as Lecture 3's death spiral table)."},

    {k:"idea", h:"The timing test: before or after the contract?",
     p:"**Adverse selection** is about hidden characteristics BEFORE the deal. One side already knows its type (sick or healthy, safe or risky borrower) and the other does not.\n\n**Moral hazard** is about hidden actions AFTER the deal. Once covered or funded, one side changes behaviour because the other cannot watch.\n\nAsk: did the information gap exist before the agreement, or arise after it? Many real cases involve both."},

    {k:"truefalse", items:[
      {s:"A driver speeds more after buying comprehensive cover. This is moral hazard.", v:true, why:"Behaviour changes after the contract, and the insurer cannot observe it."},
      {s:"Only firms in distress apply for an emergency loan scheme. This is moral hazard.", v:false, why:"Their type (distressed) exists before the deal: adverse selection."},
      {s:"People who expect large medical bills are keenest to buy health insurance. This is adverse selection.", v:true, why:"Hidden characteristics before the contract drive who joins."},
      {s:"A borrower uses a loan for a riskier project than the one agreed. This is adverse selection.", v:false, why:"A hidden action after the loan: moral hazard."},
      {s:"A tenant takes less care of a rented flat once the deposit is paid. This is moral hazard.", v:true, why:"Behaviour changes after the contract, and the landlord cannot watch."}
    ]},

    {k:"ghana", h:"Ghana's NHIS: the facts from Lecture 3",
     p:"The National Health Insurance Scheme began in 2003 and was re-enacted in 2012. It is funded mainly by an earmarked levy and social security contributions; premiums are small. Membership is mandatory in law, but enrolment and yearly renewal are voluntary in practice. Lecture 3 notes that people expecting care renew, while healthy informal-sector adults often lapse and re-join when ill. Near-free care can also raise visits, and fee-per-service providers may over-bill."},

    {k:"ghana", h:"Kenya's interest rate cap, 2016 to 2019",
     p:"A 2016 law capped bank lending rates at 4 percentage points above the central bank rate. The aim was cheaper credit for small firms and households. Banks lent less to small and risky borrowers and bought more government securities; private sector credit slowed. The cap was repealed in November 2019. Lecture 3 links this to Stiglitz and Weiss (1981): lenders cannot fully see borrower risk."},

    {k:"mcq", q:"Why might a bank refuse to lend more even when some borrowers offer to pay a higher rate?",
     a:["Banks never want more interest income","A higher rate drives away safe borrowers and tempts the rest into riskier projects, so expected returns can fall","Higher rates are always illegal","Borrowers who offer more are always safer"],
     c:1, e:"Stiglitz and Weiss (1981): beyond some rate, adverse selection and moral hazard lower the bank's expected return, so it rations credit."},

    {k:"ghana", h:"Ghana's banking clean-up, 2017 to 2019",
     p:"Depositors cannot monitor banks, so owners can take risks with other people's money. Lecture 3 lists insider and related-party lending, weak boards and capital that existed only on paper. The Bank of Ghana raised minimum capital to GHS 400 million and revoked nine universal bank licences; banks fell from 34 to 23. Hundreds of microfinance and other licences went too. Government issued bonds of about GHS 12 billion to protect depositors."},

    {k:"sort", prompt:"Drag each example into the information problem it shows",
     bins:[["as","Adverse selection (hidden type, before)"],["mh","Moral hazard (hidden action, after)"]],
     items:[
       {t:"A gym's annual plan attracts mostly people who already plan to train daily", bin:"as", why:"Buyers know their own usage before signing; the gym cannot see it."},
       {t:"A renter drives a hired car hard because the damage waiver covers it", bin:"mh", why:"Care falls after the contract, and the hire firm cannot watch."},
       {t:"Sellers of faulty used phones are keenest to sell them online", bin:"as", why:"Sellers know quality before the sale; buyers do not."},
       {t:"After buying phone insurance, a user stops using a protective case", bin:"mh", why:"A hidden action after cover begins."},
       {t:"A firm's job advert at a low wage attracts mainly weaker applicants", bin:"as", why:"Applicants know their own ability before hiring."},
       {t:"A salaried driver idles on the route when no one checks", bin:"mh", why:"Hidden effort after the job contract is signed."},
       {t:"Tenants with a history of late rent are most eager to sign without references", bin:"as", why:"Tenant reliability is a hidden type before the lease."},
       {t:"A contractor paid a fixed fee uses cheaper materials than agreed", bin:"mh", why:"A hidden action after the contract."}
    ]},

    {k:"idea", h:"Five remedies for information problems (Lecture 3)",
     p:"**Signalling:** the informed side takes a costly action that bad types would not copy (warranties, audited accounts).\n\n**Screening:** the uninformed side offers a menu so types reveal themselves (deductibles, collateral).\n\n**Certification and disclosure:** a trusted third party makes quality visible (credit bureaus, ratings).\n\n**Mandates and pooling:** government stops good risks leaving (compulsory insurance).\n\n**Monitoring and incentives:** make hidden actions visible or costly (co-payments, audits, supervision)."},

    {k:"match", prompt:"Match each remedy to who acts and how",
     pairs:[
       ["A seller offers a 12-month warranty on a used car","Signalling: the informed side takes a costly step bad types would not copy"],
       ["An insurer offers a choice of high- or low-deductible policies","Screening: the uninformed side designs a menu so types reveal themselves"],
       ["A standards bureau grades and certifies maize","Certification: a trusted third party makes quality verifiable"],
       ["Government makes motor insurance compulsory","Mandate: the state stops good risks leaving the pool"],
       ["A shareholder board hires auditors to check the accounts","Monitoring: the principal makes hidden actions visible"]
     ]},

    {k:"mcq", q:"Lecture 3 sums up the lemons lesson in one line. Which is it?",
     a:["Cheap goods always win","Bad quality drives out good when quality cannot be verified; the cure is credible information","Prices always reveal quality","Sellers and buyers always know the same things"],
     c:1, e:"When quality is hidden, the fix is to make it credible: signals, screening, certification or rules."},

    {k:"truefalse", items:[
      {s:"Automatic enrolment in a workplace pension, with an opt-out, is a pooling remedy aimed at adverse selection.", v:true, why:"Keeping everyone in by default stops the pool being left to those who value it most."},
      {s:"Spot checks on delivery riders' routes target adverse selection.", v:false, why:"They make hidden actions after hiring visible: monitoring against moral hazard."},
      {s:"Full phone insurance with no excess can make owners take less care of their phones.", v:true, why:"With nothing to lose, care falls: moral hazard."},
      {s:"Signalling is done by the uninformed side.", v:false, why:"The informed side signals; the uninformed side screens."},
      {s:"Certifying individual farmers' grain is a remedy for a lemons problem.", v:true, why:"Lecture 3 cites the Ethiopian wheat study: certification lets quality earn a premium."}
    ]},

    {k:"reflect", q:"NHIS: is the bigger threat to pool stability adverse selection or moral hazard? What evidence would you want to see to decide?",
     hint:"Think about renewal rates by age and health, claims per member, and how providers are paid."},
    {k:"reflect", q:"Kenya: who gained and who lost from the interest rate cap? Was the cap aimed at the right problem?",
     hint:"Compare borrowers who kept their loans with those who were rationed out. What did banks do with their funds instead?"},
    {k:"reflect", q:"Ghana's banking clean-up protected depositors with about GHS 12 billion of bonds. Does a rescue like this reduce or add to moral hazard in future?",
     hint:"Consider who bore the cost, what happened to owners and managers, and what the 2019 reforms changed."},
    {k:"reflect", q:"For one of the three cases, pick the remedy your group would recommend. What is the most likely way it could go wrong in Ghana's or Kenya's context?",
     hint:"Use the five remedy types. Think about data, enforcement capacity, politics and who is excluded."},

    {k:"bridge", p:"Information problems return throughout the course: principal-agent issues in state enterprises like ECG, certification in agricultural markets, and data and trust in later sessions. In the final essay, use the timing test and a named remedy with its trade-off: it shows clear economic reasoning."}
  ],
  flash:[
    {f:"Asymmetric information", b:"One side of a deal knows something relevant that the other does not."},
    {f:"Adverse selection", b:"Hidden characteristics before the deal: the riskiest or lowest-quality types are most keen to trade."},
    {f:"Moral hazard", b:"Hidden actions after the deal: one side changes behaviour because the other cannot observe it."},
    {f:"The timing test", b:"Did the information gap exist before the contract (adverse selection) or arise after it (moral hazard)?"},
    {f:"Market for lemons (Akerlof, 1970)", b:"If buyers cannot see quality, they pay for average quality; good sellers leave, quality falls, and the market can collapse."},
    {f:"Lecture 3 used car numbers", b:"Good car: seller 100,000, buyer 120,000. Lemon: seller 40,000, buyer 50,000. 50/50 mix: buyers offer 85,000, so good cars leave."},
    {f:"Insurance death spiral", b:"A single premium drives out low risks; the average cost of those left rises; the premium rises again."},
    {f:"Ghana's NHIS: key facts", b:"Began 2003, re-enacted 2012; funded mainly by an earmarked levy and social security contributions; mandatory in law, but enrolment and renewal voluntary in practice."},
    {f:"Co-payment (excess)", b:"The insured pays part of each claim, so careless use or damage still costs them something."},
    {f:"Stiglitz and Weiss (1981)", b:"A higher interest rate drives away safe borrowers and pushes the rest to riskier projects, so banks ration credit."},
    {f:"Kenya's rate cap", b:"2016 to 2019: lending rates capped at 4 points above the central bank rate. Lending to small and risky borrowers fell. Repealed November 2019."},
    {f:"Ghana's banking clean-up", b:"2017 to 2019: minimum capital raised to GHS 400 million; banks fell from 34 to 23; about GHS 12 billion of bonds protected depositors."},
    {f:"Signalling", b:"The informed side takes a costly action bad types would not copy: warranties, audited accounts, qualifications."},
    {f:"Screening", b:"The uninformed side offers a menu so types reveal themselves: deductibles, collateral."},
    {f:"Certification and disclosure", b:"A trusted third party makes quality verifiable: credit bureaus, ratings, grades and standards."},
    {f:"Mandates and pooling", b:"Government stops good risks leaving the pool: compulsory motor or health insurance, automatic enrolment."},
    {f:"Monitoring and incentives", b:"Make hidden actions visible or costly: co-payments, audits, loan covenants, bank supervision."},
    {f:"Principal-agent problem", b:"A principal hires an agent but cannot fully observe the agent's effort or information."}
  ],
  quiz:[
    {i:"q_w1p2_01", q:"In Lecture 3's car market (50% good), what do buyers offer when they cannot tell quality?", a:["GHS 50,000","GHS 85,000","GHS 100,000","GHS 120,000"], c:1, e:"0.5 × 120,000 + 0.5 × 50,000 = 85,000.", L:1},
    {i:"q_w1p2_02", q:"Why do good cars leave the market at GHS 85,000?", a:["Buyers refuse to buy them","The government bans them","Lemons are cheaper to produce","Their owners value them at 100,000, more than the offer"], c:3, e:"Sellers will not accept less than their own value.", L:1},
    {i:"q_w1p2_03", q:"A farmer buys crop insurance and then stops weeding. This is:", a:["Adverse selection","Signalling","Moral hazard","Screening"], c:2, e:"A hidden action after the contract.", L:1},
    {i:"q_w1p2_04", q:"Mainly people with ageing phones buy an extended warranty sold at one price. This is:", a:["Adverse selection","Moral hazard","Certification","A positive externality"], c:0, e:"Buyers know their phone's condition before buying; the seller cannot price it.", L:1},
    {i:"q_w1p2_05", q:"Which remedy is a form of screening?", a:["A warranty offered by a car seller","Compulsory health insurance","An insurer's menu of low-deductible and high-deductible policies","A credit rating agency"], c:2, e:"The uninformed side designs choices that make types reveal themselves.", L:2},
    {i:"q_w1p2_06", q:"Kenya's cap set lending rates at most how far above the central bank rate?", a:["2 percentage points","4 percentage points","10 percentage points","20 percentage points"], c:1, e:"4 percentage points, from 2016 until repeal in November 2019.", L:1},
    {i:"q_w1p2_07", q:"According to Stiglitz and Weiss, why might a bank NOT raise its rate to clear the loan market?", a:["Higher rates attract riskier borrowers and riskier projects, lowering expected returns","Higher rates are illegal everywhere","Depositors demand lower rates","Banks have no costs"], c:0, e:"Adverse selection and moral hazard together make the return fall beyond some rate.", L:2},
    {i:"q_w1p2_08", q:"A company manager spends shareholders' money on a luxury office no one asked for. This is best described as:", a:["Adverse selection by investors","Signalling","A natural monopoly problem","Moral hazard (a principal-agent problem)"], c:3, e:"The agent takes hidden actions with the principal's money after being hired.", L:2},
    {i:"q_w1p2_09", q:"A car hire firm waives all damage charges for a fee. Which risk does this create?", a:["Renters drive less carefully","Only careful drivers rent cars","Car prices fall","Renters stop paying fuel"], c:0, e:"Full cover removes the cost of carelessness: moral hazard.", L:2},
    {i:"q_w1p2_10", q:"By how much did the number of banks in Ghana fall in the clean-up?", a:["From 50 to 34","From 23 to 9","From 34 to 23","From 40 to 30"], c:2, e:"Nine universal bank licences were revoked and others merged; 34 became 23.", L:1},
    {i:"q_w1p2_11", q:"A phone insurer makes customers pay the first GH₵ 200 of any repair. This excess mainly targets:", a:["Adverse selection by sellers","Moral hazard by users who take less care","Collusion","Signalling"], c:1, e:"Users bear part of the cost of damage, so they keep more care.", L:3},
    {i:"q_w1p2_12", q:"An illustrative scheme has 300 members costing GH₵ 200 and 100 costing GH₵ 1,000. What is the break-even single premium?", a:["GH₵ 300","GH₵ 600","GH₵ 1,000","GH₵ 400"], c:3, e:"(300 × 200 + 100 × 1,000) / 400 = 160,000 / 400 = 400.", L:2},
    {i:"q_w1p2_13", q:"Akerlof explained high interest rates charged by local moneylenders mainly by:", a:["Their better knowledge of local borrowers, which outsiders lacked","Moneylenders' monopoly of cash","Government taxes on loans","Inflation"], c:0, e:"Outside lenders faced a lemons problem; local lenders knew who would repay.", L:3}
  ]
});
