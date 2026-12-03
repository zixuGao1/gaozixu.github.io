const figure = "assets/test-figure.png";
const link = "https://example.com/paper";
const comparisonRow = { label: "Method", value: "0.8", reference: "0.7", referenceLabel: "Baseline" };
const narrative = {
  takeaway: "Research question",
  intro: "A short explanation.",
  headline: "How it works",
  method: "The method.",
  figure,
  figureCaption: "Method overview",
  steps: [],
};
const results = {
  ...narrative,
  highlight: "0.8",
  highlightLabel: "Score",
  highlightContext: "Evaluation dataset",
  resultTitle: "Results",
  resultNote: "Higher is better.",
  source: link,
  sourceLabel: "Paper",
  footnote: "Illustrative values.",
};

export const previews = {
  comparison: { ...results, template: "comparison", rows: [comparisonRow] },
  budget: {
    ...results,
    template: "budget",
    rows: [{ label: "10%", value: "0.8", secondary: "0.7" }],
    ablationRows: [comparisonRow],
  },
  challenge: {
    ...results,
    template: "challenge",
    rows: [{ label: "Method", value: "80%", rank: "1" }],
    ablationRows: [{ label: "Baseline", value: "70%" }],
  },
  narrative: { ...narrative, template: "narrative" },
  basic: { template: "basic" },
};

export const papers = Object.keys(previews).map((id) => ({
  id,
  title: `Example paper (${id})`,
  abstract: "An example abstract.",
  image: figure,
  authors: [{ text: "Example Author" }],
  venue: "Example Conference",
  tags: ["Example topic"],
  link,
  pdfUrl: "https://example.com/paper.pdf",
  citation: "Example Author. Example paper.",
}));
