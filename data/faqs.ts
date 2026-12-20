export type FaqCategory =
  | "Refinance"
  | "Credit & Income"
  | "Jumbo & Specialty"
  | "Process & Local";

export type Faq = {
  category: FaqCategory;
  question: string;
  answer: string;
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Refinance",
  "Credit & Income",
  "Jumbo & Specialty",
  "Process & Local",
];

export const FAQS: Faq[] = [
  /* ---------------- Refinance ---------------- */
  {
    category: "Refinance",
    question: "Can I refinance with late mortgage payments?",
    answer:
      "Yes, even with several 90-day late payments on record. These files usually go through non-QM or portfolio lenders rather than conventional programs. What matters most is your current financial stability, how much equity you have, and matching you with the right lender.",
  },
  {
    category: "Refinance",
    question: "Can I refinance a balloon mortgage?",
    answer:
      "Yes. A balloon loan can be refinanced into a conventional or non-QM fixed-rate loan before the balloon payment comes due. Start the process early so there's plenty of time before that date.",
  },
  {
    category: "Refinance",
    question: "How fast can a refinance close?",
    answer:
      "The industry average is about 30 to 45 days, but Raven has taken clients to Clear-to-Close in as little as 15 days. Speed depends mostly on how quickly your documents are ready and which program fits your file.",
  },
  {
    category: "Refinance",
    question: "What is a rate-and-term refinance?",
    answer:
      "It replaces your current loan with a new one that has a lower rate, a shorter term, or both, without taking any cash out. Because no cash is taken, it usually gets the most favorable pricing.",
  },
  {
    category: "Refinance",
    question: "What is a cash-out refinance?",
    answer:
      "You take a new loan for more than you currently owe, pay off the old loan, and receive the difference in cash at closing. Many homeowners use it for renovations, debt consolidation, or investments.",
  },
  {
    category: "Refinance",
    question: "What is the minimum credit score for a refinance?",
    answer:
      "Conventional refinances typically need a 620 score or higher. An FHA streamline may allow a lower score, and some non-QM programs can go into the 500s when there is strong equity in the home.",
  },
  {
    category: "Refinance",
    question: "When does it make sense to refinance?",
    answer:
      "Common reasons are when rates are about 0.5% to 1% below your current rate, to remove PMI, to take cash out, or to change your loan term. Raven can run a break-even analysis so you can see exactly when the savings pay off.",
  },
  {
    category: "Refinance",
    question: "How much equity do I need to refinance?",
    answer:
      "For conventional loans, 20% equity avoids PMI. FHA can work with roughly 2.25% equity. Cash-out refinances generally allow borrowing up to 80% of the home's value, and some non-QM programs allow a higher loan-to-value.",
  },
  {
    category: "Refinance",
    question: "Can I refinance if I'm self-employed?",
    answer:
      "Yes. Bank statement programs qualify you using 12 or 24 months of bank statements instead of tax returns. The rate may be slightly higher than a conventional loan, but it is often the easiest path for business owners.",
  },
  {
    category: "Refinance",
    question: "Can I refinance an investment property?",
    answer:
      "Yes. Expect rates about 0.5% to 1% higher than for a primary home and possibly lower loan-to-value limits. DSCR refinances are also available, which qualify on the property's rental income.",
  },

  /* ---------------- Credit & Income ---------------- */
  {
    category: "Credit & Income",
    question: "Can cannabis industry income qualify for a mortgage?",
    answer:
      "Yes, through select non-QM lenders that accept cannabis-industry income, as long as it is properly documented.",
  },
  {
    category: "Credit & Income",
    question: "What credit score do I need to buy a home?",
    answer:
      "FHA can go as low as 580 with 3.5% down, or 500 with 10% down. Conventional loans usually need 620 or higher, and VA lenders often look for 580 to 620 or more. Non-QM programs can go lower when there are strong compensating factors.",
  },
  {
    category: "Credit & Income",
    question: "Can I get a mortgage with a recent bankruptcy?",
    answer:
      "Yes, after a waiting period. For a Chapter 7, conventional loans typically require 4 years from discharge, while FHA and VA require 2 years. Some non-QM programs can work much sooner, in some cases right after discharge, when you have a large down payment.",
  },
  {
    category: "Credit & Income",
    question: "Can I use rental income to qualify for a mortgage?",
    answer:
      "Yes. On investment loans, lenders typically count 75% of the market rent toward your income. DSCR loans go further and can qualify you on the property's rental income alone.",
  },
  {
    category: "Credit & Income",
    question: "What is a non-QM loan?",
    answer:
      "A non-QM loan falls outside Fannie Mae and Freddie Mac guidelines. These programs are designed for self-employed borrowers, real estate investors, and people with past credit events who don't fit the standard box.",
  },
  {
    category: "Credit & Income",
    question: "Can I qualify with 1099 income?",
    answer:
      "Yes. Lenders can use 12 or 24 months of 1099s. Some programs average the last two years, while others use only the most recent year.",
  },
  {
    category: "Credit & Income",
    question: "What if my income is seasonal?",
    answer:
      "Seasonal income can be used when it is consistent and documented over two years. Lenders usually average it over 24 months.",
  },
  {
    category: "Credit & Income",
    question: "Can I get a mortgage if I just started a new job?",
    answer:
      "Usually yes. Moving to a salaried job in the same field, especially with a raise, is generally fine and can close right away. Commission-based or self-employed borrowers typically need about two years in the new role.",
  },

  /* ---------------- Jumbo & Specialty ---------------- */
  {
    category: "Jumbo & Specialty",
    question: "Can I get a jumbo loan while self-employed?",
    answer:
      "Yes. Jumbo-size bank statement programs are available for self-employed borrowers, though they ask for more documentation than a standard loan.",
  },
  {
    category: "Jumbo & Specialty",
    question: "What is a jumbo loan?",
    answer:
      "A jumbo loan is larger than the conforming loan limit set each year, which is higher in high-cost areas like much of the Bay Area. Jumbo loans generally require stronger credit, a larger down payment, and more cash reserves.",
  },
  {
    category: "Jumbo & Specialty",
    question: "What is a DSCR loan?",
    answer:
      "A DSCR (debt service coverage ratio) loan qualifies you based on whether the property's rent covers its mortgage payment, rather than your personal income. A ratio above 1.0 means the property pays for itself.",
  },
  {
    category: "Jumbo & Specialty",
    question: "What is a construction loan?",
    answer:
      "A construction loan pays out funds in draws as building milestones are reached. Once construction is finished, it typically converts into a permanent mortgage.",
  },
  {
    category: "Jumbo & Specialty",
    question: "What down payment do I need for an investment property?",
    answer:
      "Conventional loans usually need 15% to 25% down depending on the number of units. DSCR loans typically need 20% to 25%. Some non-QM programs allow less with strong compensating factors.",
  },
  {
    category: "Jumbo & Specialty",
    question: "What is an interest-only mortgage?",
    answer:
      "You pay only interest for an initial period, usually 5 to 10 years, and then the loan becomes fully amortizing. Interest-only options are available on many jumbo and non-QM programs.",
  },
  {
    category: "Jumbo & Specialty",
    question: "Can I finance multiple investment properties?",
    answer:
      "Yes. Conventional guidelines allow up to 10 financed properties, while DSCR and portfolio lenders have no official cap.",
  },

  /* ---------------- Process & Local ---------------- */
  {
    category: "Process & Local",
    question: "How do I start a mortgage application?",
    answer:
      "The online application takes about 20 to 30 minutes. It helps to have your last two pay stubs, two years of W-2s or tax returns, and recent bank statements ready before you begin.",
  },
  {
    category: "Process & Local",
    question: "Can I get pre-approved online?",
    answer:
      "Yes. A pre-approval is based on a full credit review and verified documents, and it is typically valid for 90 days.",
  },
  {
    category: "Process & Local",
    question: "What documents do I need for a mortgage application?",
    answer:
      "Plan on two years of W-2s or tax returns, one to two months of pay stubs, two to three months of bank statements, and a photo ID. Self-employed borrowers may also need business returns, a profit and loss statement, or bank statements.",
  },
  {
    category: "Process & Local",
    question: "What is the difference between pre-qualification and pre-approval?",
    answer:
      "A pre-qualification is a quick estimate based on information you provide, without verification. A pre-approval goes further with a full credit pull, income verification, and document review, so sellers take it more seriously.",
  },
  {
    category: "Process & Local",
    question: "What are closing costs in California?",
    answer:
      "Closing costs typically run 2% to 5% of the loan amount. You'll receive an official Loan Estimate within three days of applying so you can see the numbers up front.",
  },
  {
    category: "Process & Local",
    question: "Is Raven licensed in California?",
    answer:
      "Yes. Raven is licensed in California under NMLS #1820007 through General Mortgage Capital Corporation (GMCC), and is also licensed in Oregon.",
  },
  {
    category: "Process & Local",
    question: "Does Raven serve the Bay Area?",
    answer:
      "Yes. Raven is based in Burlingame and works with clients in San Francisco, San Jose, Oakland, across the Peninsula, and throughout California.",
  },
  {
    category: "Process & Local",
    question: "What is Raven's NMLS number?",
    answer:
      "Raven's NMLS number is 1820007, operating under GMCC. You can verify it at nmlsconsumeraccess.org.",
  },
  {
    category: "Process & Local",
    question: "What is the mortgage process timeline?",
    answer:
      "Most loans close in about 30 to 45 days, and as quickly as 15 days when documents are complete. Pre-approval usually takes one to three days, and appraisal plus underwriting take about 10 to 20 days.",
  },
  {
    category: "Process & Local",
    question: "Can I lock my interest rate?",
    answer:
      "Yes. Rate locks are available for 30, 45, 60, or 90 days. A 30-day lock is standard for purchases, and longer locks cost slightly more.",
  },
];