// The homepage FAQ. Luna opens these by id (app/api/voice/landing-demo), and
// the homepage's structured data reads them, so they live outside the
// "use client" component that renders them.
export const faqData = [
  {
    id: "1",
    question: "What makes Omnia different from traditional STT services?",
    answer:
      "We encode audio directly into embeddings that language models understand natively. There's no separate transcription step, which eliminates STT errors and cuts latency significantly. You get the accuracy of transcription with the intelligence of a reasoning layer — or use standalone STT if that's all you need.",
  },
  {
    id: "2",
    question: "What latency should we expect?",
    answer:
      "Hosted Omnia Voice delivers ~250ms first-token response, with processing starting while the caller is still speaking. Dedicated and self-hosted deployments maintain the same performance profile — we help you size hardware to match.",
  },
  {
    id: "3",
    question: "Which languages do you support?",
    answer:
      "50+ languages with particular strength in English and Nordic languages. The system auto-detects language — no need to specify a language parameter. Mid-conversation language switching is handled seamlessly.",
  },
  {
    id: "4",
    question: "Can we move between deployment options?",
    answer:
      "Yes. The API surface is identical across cloud, dedicated, and self-hosted. Most customers start on our cloud platform, then graduate to dedicated or self-hosted as compliance or scale requirements evolve. No code changes required.",
  },
  {
    id: "5",
    question: "What about compliance and data sovereignty?",
    answer:
      "All data is hosted in the EU with encryption in transit and at rest. Self-hosted customers keep all audio and metadata inside their own environment. We already serve regulated enterprises across healthcare, finance, and government.",
  },
  {
    id: "6",
    question: "Do you support batch processing?",
    answer:
      "Yes. Both streaming (real-time) and batch processing are supported through the same API. Use streaming for live conversations, batch for processing recordings at scale.",
  },
];
