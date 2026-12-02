import RepresentativeExample from "@/components/RepresentativeExample";
import type { FAQItem } from "@/components/FAQAccordion";

// Resources page, Motorcycle tab (English). Built-in list: once the CMS
// has "Resources — Motorcycle" FAQs the page shows those instead, so this
// list is also what src/seed/client-comments-content.ts adds to the CMS.
export const motorcycleResourcesFAQ: FAQItem[] = [
  {
    question: "What is a Hire Purchase (HP) agreement?",
    answer:
      "It is a contract where you 'hire' the motorcycle from the Owner (First Class Credit Sdn. Bhd.) and ownership transfers to you upon full settlement. You become the legal owner only after the final instalment is paid.",
  },
  {
    question: "Is First Class Credit Financing HP governed under the Hire Purchase Act 1967?",
    answer:
      "Yes. All our motorcycle financing is governed by the Hire Purchase Act 1967, which protects you as the Hirer.",
  },
  {
    question: "What are the basic eligibility requirements to apply?",
    answer:
      "Generally, you must be a Malaysian citizen aged 18-65 (at the point of application). You'll need a minimum monthly income of RM1,500.",
  },
  {
    question: "How long does the approval process take?",
    answer:
      "Once we receive your complete documentation (NRIC, latest 3 months' salary slips, and EPF/bank statements), pre-approval typically takes 24 to 48 hours.",
  },
  {
    question: "Can I apply if I have a low CCRIS/CTOS score?",
    answer:
      "Yes, we look at more than just a score. We consider your current employment stability and downpayment capability. While traditional banks might decline, we specialise in finding solutions for varied credit profiles.",
  },
  {
    question: "Which law governs my motorcycle loan in Malaysia?",
    answer:
      "All motorcycle financing in Malaysia is governed by the Hire Purchase Act 1967. This protects you by regulating term charges, repossession rules, and your rights as a Hirer.",
  },
  {
    question: "What is the profit rate offered?",
    answer:
      "A fixed flat rate of 10.00% per annum (≈ 0.833% per month). The rate is locked in for the full tenure.",
  },
  {
    question: "How is the interest calculated?",
    answer:
      "We use a fixed flat rate. Total term charges = Amount Financed × Rate × (Tenure in years). The full amount is then divided into equal instalments over the tenure.",
  },
  {
    question: "Can you provide a representative example?",
    answer: (
      <>
        <p>Here is a typical representative example for a hire purchase loan:</p>
        <RepresentativeExample />
      </>
    ),
  },
  {
    question: "What is the minimum & maximum loan tenure?",
    answer: "Minimum 1 year (12 months) and maximum 5 years (60 months).",
  },
  {
    question: "What is the maximum amount financed?",
    answer:
      "Under the Hire Purchase Act 1967, you can finance up to 100%* of the motorcycle's value.\n\n*T&C Apply",
  },
  {
    question: "What fees and charges do I pay?",
    answer:
      "Per the PDS: Stamp Duty RM20 (without guarantor) or RM60 (with guarantor), e-Hakmilik Charges RM3, and Postage RM10. All fees are disclosed up front — no hidden charges.",
  },
  {
    question: "Do I need insurance / Takaful?",
    answer:
      "Yes. Comprehensive Insurance/Takaful coverage is mandatory under the Hire Purchase Act 1967 for the full tenure of the HP facility.",
  },
  {
    question: "How do I make monthly payments?",
    answer:
      "1. Auto-debit or post-dated cheque\n2. Cash Deposit Machine available at all banks (24-hour service)\n3. MEPS interbank GIRO at any participating banks\n4. Internet banking",
  },
  {
    question: "Can I settle my loan early?",
    answer:
      "Yes. You receive a statutory rebate per the Hire Purchase Act 1967, calculated as: Rebate = [RP × (RP + 1)] / [OP × (OP + 1)] × Total Term Charges, where RP = Remaining Period (months) and OP = Original Period (months).",
  },
  {
    question: "What motorcycles are eligible for financing?",
    answer:
      "First Class Credit finances a wide range of motorcycles, both new and used.",
  },
  {
    question: "What happens if I miss a payment?",
    answer:
      "A late payment penalty of 8% per annum on the amount in arrears, calculated daily, will be charged. Contact our Collection Team early if you face hardship so we can discuss a workable plan before further action.",
  },
  {
    question: "When can First Class Credit repossess my motorcycle?",
    answer:
      "By law, repossession can only occur after you have defaulted on two (2) successive instalments and have been served a Fourth Schedule notice (21-day notice).",
  },
];
