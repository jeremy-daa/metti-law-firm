export const serviceFocus = {
  default: {
    situations: [
      "A transaction, contract, license, dispute, or compliance issue needs legal review before a decision is made.",
      "The client needs practical options explained clearly, including legal risk, timing, documentation, and institutional process.",
      "There is a cross-functional issue involving corporate, tax, employment, regulatory, or dispute considerations.",
    ],
    process: [
      "Initial conflict and scope check, followed by a focused intake of facts, documents, objectives, and deadlines.",
      "Legal review of the applicable framework, documents, regulatory touchpoints, and risk areas.",
      "Practical written or meeting-based advice that separates legal requirements from commercial choices.",
      "Implementation support through drafting, negotiation, filing, institutional communication, or representation where appropriate.",
    ],
    documents: [
      "Available contracts, correspondence, licenses, registrations, notices, or official letters.",
      "Corporate documents, ownership details, board or shareholder documents, and transaction background if relevant.",
      "A short timeline of key facts, deadlines, institutions involved, and the decision the client needs to make.",
    ],
  },
};

export function getServiceContent() {
  return serviceFocus.default;
}
