// LEGAL-REVIEW: all answers below are drafted by Karibu Bridge and must be
// checked against the official sources and approved before launch. They are
// guidance, not legal advice.

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "visa-eta",
    question: "Do I need a visa or eTA to volunteer in Kenya?",
    answer:
      "Most visitors who are not exempt need an approved eTA before they travel to Kenya. An eTA is an entry authorisation. It does not by itself give permission to work or volunteer. Check on the official eTA site whether you need one, and ask the Department of Immigration Services in writing which pass or permission fits your activity. Rules and fees are set by the agency.",
  },
  {
    id: "tourist-visa",
    question: "Can I volunteer on a tourist visa?",
    answer:
      "Do not assume a visitor entry covers volunteer work. Which immigration pass or permission applies depends on your nationality, your activity and the length of your stay. Immigration decides. Ask the Department of Immigration Services in writing before travelling. Karibu Bridge helps you gather the host documents that Immigration asks for.",
  },
  {
    id: "children",
    question: "Can I volunteer with children?",
    answer:
      "Only registered programmes, with police clearance, a home-country criminal record certificate, proof of legal status and insurance before acceptance. No unsupervised access to children. Very short child-facing placements are not listed. Respect the host's minimum stay and age rule. A police check is not a guarantee of safety. Report any concern to the host's safeguarding lead the same day.",
  },
  {
    id: "refunds",
    question: "What is the refund policy?",
    answer:
      "Refund terms are not published yet. Online payment is not live. Before payments go live, the full policy will be published, including cancellation by you and cancellation by the host. Ask us before you pay if anything is unclear.",
  },
];
