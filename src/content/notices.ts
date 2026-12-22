/**
 * Facts behind the notice reader in the hero.
 * Check every entry against the CGST Act and Rules before changing it.
 */
export type Notice = {
  form: string;
  /** What people call it. */
  title: string;
  law: string;
  /** Short, shown large. */
  time: string;
  timeNote: string;
  replyIn: string;
  meaning: string;
  ifIgnored: string;
  /** Handwritten margin note. A few words. */
  note: string;
};

export const notices: Notice[] = [
  {
    form: "ASMT-10",
    title: "Scrutiny of returns",
    law: "Section 61, Rule 99",
    time: "Up to 30 days",
    timeNote: "from service of the notice, as the officer states",
    replyIn: "ASMT-11",
    meaning:
      "The officer compared your returns and found figures that do not match. You are being asked to explain them, or to accept and pay the difference.",
    ifIgnored: "The officer can move to audit, or to a demand under the Act.",
    note: "No demand yet. Explain it here.",
  },
  {
    form: "DRC-01A",
    title: "Intimation before a show cause notice",
    law: "Rule 142(1A)",
    time: "Date in the form",
    timeNote: "check the date given in Part A",
    replyIn: "Part B of DRC-01A",
    meaning:
      "The department is telling you the tax it believes is due before issuing a formal notice. You can pay, pay in part, or object.",
    ifIgnored: "A show cause notice in DRC-01 usually follows.",
    note: "Object before it turns formal.",
  },
  {
    form: "DRC-01",
    title: "Show cause notice for demand",
    law: "Sections 73, 74 or 74A",
    time: "Date in the notice",
    timeNote: "often 30 days; read the notice itself",
    replyIn: "DRC-06",
    meaning:
      "A formal proposal to recover tax, interest and penalty. Your reply, with evidence, is what the officer must consider before passing an order.",
    ifIgnored: "An order can be passed in DRC-07 on the department's figures.",
    note: "Ask for a hearing in the reply.",
  },
  {
    form: "DRC-01B",
    title: "GSTR-1 and GSTR-3B do not match",
    law: "Rule 88C",
    time: "7 days",
    timeNote: "from the intimation",
    replyIn: "Part B of DRC-01B",
    meaning:
      "You reported more tax in GSTR-1 than you paid through GSTR-3B. Pay the difference or give reasons on the portal.",
    ifIgnored: "Your next GSTR-1 can be blocked and the amount recovered.",
    note: "Short window. Reconcile first.",
  },
  {
    form: "DRC-01C",
    title: "Credit claimed is more than GSTR-2B",
    law: "Rule 88D",
    time: "7 days",
    timeNote: "from the intimation",
    replyIn: "Part B of DRC-01C",
    meaning:
      "The input tax credit in your GSTR-3B is higher than what your suppliers reported in GSTR-2B. Pay it back with interest or explain the gap.",
    ifIgnored: "Your next GSTR-1 can be blocked and a demand can follow.",
    note: "Check timing gaps by supplier.",
  },
  {
    form: "REG-17",
    title: "Notice to cancel registration",
    law: "Section 29, Rule 22",
    time: "7 working days",
    timeNote: "from service of the notice",
    replyIn: "REG-18",
    meaning:
      "The officer proposes to cancel your GST registration and wants to know why it should not be cancelled.",
    ifIgnored: "Registration can be cancelled by an order in REG-19.",
    note: "File any pending returns too.",
  },
  {
    form: "ADT-01",
    title: "Notice of departmental audit",
    law: "Section 65, Rule 101",
    time: "15 working days",
    timeNote: "minimum notice before the audit begins",
    replyIn: "Records, as listed",
    meaning:
      "Your books have been selected for audit by the tax authority. It lists the period covered and the records you must produce.",
    ifIgnored: "Findings may be recorded without your explanation.",
    note: "Reconcile before they arrive.",
  },
  {
    form: "RFD-08",
    title: "Notice proposing to reject a refund",
    law: "Rule 92(3)",
    time: "15 days",
    timeNote: "from receipt of the notice",
    replyIn: "RFD-09",
    meaning:
      "The officer does not agree with some or all of your refund claim and gives reasons. You can answer each reason with documents.",
    ifIgnored: "The refund can be rejected by an order in RFD-06.",
    note: "Answer every reason listed.",
  },
  {
    form: "DRC-07",
    title: "Summary of a demand order",
    law: "Rule 142(5), Section 107",
    time: "3 months",
    timeNote: "to file an appeal, from communication of the order",
    replyIn: "Appeal in APL-01",
    meaning:
      "This is no longer a notice. An order has been passed and the amount is payable unless it is rectified or appealed.",
    ifIgnored: "Recovery can begin, including from bank accounts.",
    note: "An appeal needs a pre-deposit.",
  },
];
