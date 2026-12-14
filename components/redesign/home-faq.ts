import { faqData as liveFaqData } from "@/config/faq";

// The homepage questions, shown by the FAQ (sections.tsx) and listed in the
// page's FAQPage structured data, which must match what the page shows. A
// plain module rather than the client component, so the server page can
// read it.
export const faqData = [
  {
    id: "1",
    question: "Can Omnia Voice handle both inbound and outbound calls?",
    answer:
      "Yes. Agents answer calls to your numbers and make calls, one at a time or as a campaign of up to 1,000 people with retries and calling hours. They also talk to visitors on your website.",
  },
  {
    id: "2",
    question: "Can an agent transfer a call to a person?",
    answer:
      "Yes. Straight through, or warm: the agent briefs your colleague first while the caller hears hold music.",
  },
  {
    id: "3",
    question: "Can it book appointments and look up data during the call?",
    answer:
      "Yes. Agents call your own systems during the conversation, through your APIs or MCP servers, to look up and update orders, bookings and accounts.",
  },
  {
    id: "4",
    question: "Can teams choose their own language model?",
    answer:
      "Yes. Pick the speech recognition, language model and voice for each agent from our catalogue, with up to three backups each. Models under Omnia are included in the price, or you can use your own provider accounts.",
  },
  {
    id: "5",
    question: "Do I build the agent myself, or does Omnia build it for me?",
    answer:
      "Your team can build it in the dashboard without code, and your developers can do everything through the API. If you would rather have help, contact sales and our team will set it up with you.",
  },
  {
    id: "6",
    question: "How much do AI voice agents cost?",
    answer:
      "From $0.08 per minute of talk time, with speech recognition, the AI model and the voice included. Unanswered calls are free, and your phone carrier bills its own minutes. The free plan includes 15 minutes.",
  },
  {
    id: "7",
    question: "Which languages do the agents speak?",
    answer:
      "More than 50, with particular depth in English and the Nordic languages, Finnish and Swedish included. An agent can tell which language the caller is using and pass them to an agent set up for it.",
  },
  {
    id: "8",
    question: "How is our data protected?",
    answer:
      "Every account gets a data processing agreement under the GDPR. You choose how long call data is kept, down to nothing, recordings can go to your own storage, and card and ID numbers are stored encrypted.",
  },
] satisfies typeof liveFaqData;
