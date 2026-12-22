/** Page copy. Rules for writing it: .claude/skills/site-copy/SKILL.md */

export const services = [
  {
    id: "notices",
    title: "GST notices",
    summary: "Reading the notice, building the reply and representing you before the officer.",
    points: [
      "Replies to scrutiny, mismatch and show cause notices",
      "Reconciliation of GSTR-1, GSTR-3B, GSTR-2B and your books",
      "Personal hearings and departmental audits",
      "First appeals against demand orders",
      "Cancelled registrations and revocation",
    ],
  },
  {
    id: "refunds",
    title: "GST refunds",
    summary: "Preparing the claim so the officer has what is needed to decide it.",
    points: [
      "Exports and SEZ supplies, with or without payment of tax",
      "Credit built up under an inverted duty structure",
      "Excess balance in the electronic cash ledger",
      "Tax paid under the wrong head",
      "Replies to deficiency memos and rejection notices",
    ],
  },
] as const;

/** The three parts of a GST bill, and what is checked in each. */
export const billParts = [
  {
    sign: "",
    title: "Tax on your sales",
    checks: ["HSN or SAC code and rate", "Exempt and zero-rated supplies", "Credit notes and advances"],
  },
  {
    sign: "−",
    title: "Credit on your purchases",
    checks: [
      "Credit in GSTR-2B you have not claimed",
      "Suppliers who have not filed",
      "Credit blocked by law, claimed or missed by mistake",
    ],
  },
  {
    sign: "=",
    title: "What you pay in cash",
    checks: ["Order of using IGST, CGST and SGST credit", "Reverse charge paid and claimed back", "Interest and late fees"],
  },
] as const;

export const steps = [
  {
    title: "You send the notice",
    text: "Use the form or WhatsApp. The form number and the reply date are enough to begin.",
  },
  {
    title: "We speak about it",
    text: "I explain what the notice asks, how much time is left, and whether you need help with it.",
  },
  {
    title: "I collect the records",
    text: "You get a list of exactly which returns, ledgers and invoices are needed.",
  },
  {
    title: "You approve the reply",
    text: "I draft it with workings and evidence. Nothing is filed until you have read it and agreed.",
  },
  {
    title: "I file and follow up",
    text: "The reply goes on the GST portal, and I attend the hearing if one is fixed.",
  },
] as const;

export const keepReady = [
  "The notice, with all its annexures",
  "Your GSTIN",
  "GSTR-1 and GSTR-3B for the period",
  "GSTR-2B for the same months",
  "Any earlier reply or payment challan",
] as const;

export const faqs = [
  {
    q: "The reply date has already passed. Is it too late?",
    a: "Often there is still something to do. If no order has been passed, a late reply or a request for more time may be possible. If an order has been passed, the appeal period starts from the day it was communicated to you. Bring it forward as soon as you find it.",
  },
  {
    q: "How do I know the notice is genuine?",
    a: "Log in to the GST portal and look under Services, User Services, View Notices and Orders, and also under Additional Notices and Orders. Notices from central tax officers carry a Document Identification Number that can be checked on the CBIC website.",
  },
  {
    q: "Should I just pay the amount to close it?",
    a: "Check the figures first. A mismatch can come from timing, a supplier's mistake or a typing error in a return. If the tax is in fact due, paying early can reduce the penalty.",
  },
  {
    q: "How far back can I claim a refund?",
    a: "Most refund claims must be filed within two years of the relevant date, and that date depends on the type of claim. Share the period and the reason, and I can tell you where it stands.",
  },
  {
    q: "Can my GST bill really be reduced?",
    a: "Only if you are paying more than the law requires. A review checks rates, unclaimed credit and how credit is used. Sometimes the answer is that your bill is already correct.",
  },
] as const;
