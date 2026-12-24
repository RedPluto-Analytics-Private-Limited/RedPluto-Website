import CallPlutoImage from "@assets/callcenter_photo_1763382124645.png";
import DocsNXImage from "@assets/docsnx_banner.jpg";
import UdyamNXImage from "@assets/udyamnx_banner.webp";

// `url` adds a "Visit Website" button. CallPluto AI (https://callplutoai.com/) and
// DocsNX (https://www.docsnx.com/) were not reachable in December 2026, so they have
// no `url`. Add it back once those sites are live.
export const products = [
  {
    id: "docsnx",
    name: "DocsNX",
    summary: "secure records workspace",
    tagline: "AI-Powered Records. Alerts that Matter.",
    image: DocsNXImage,
    description:
      "A secure workspace for medical records, investments, insurance policies, and essential documents. DocsNX syncs with your own Google Drive, so your files stay under your ownership.",
    benefits: [
      "Zero-knowledge vault: end-to-end encryption limits access to you and the people you choose.",
      "AI insights: review policies and investments for coverage gaps and possible premium savings.",
      "Your own storage: files are kept and backed up in your Google Drive.",
      "Any device: install from the browser on phone, tablet, or desktop.",
      "Personal and business plans: use it alone or across an organization.",
    ],
  },
  {
    id: "exponx",
    name: "ExpoNX",
    summary: "event leads and mini CRM",
    tagline: "Event Lead Management and Mini CRM",
    image: null,
    url: "https://bvms.hsktechlab.com/",
    description:
      "Capture, manage, and follow up with the leads you meet at exhibitions, expos, and business events. After the event, ExpoNX keeps working as a CRM for your sales team.",
    benefits: [
      "Booth capture: record visitor details and product interests by event and booth.",
      "Card scanning: AI reads visiting cards, so nobody has to type them in.",
      "Sales funnel: move each lead through your own stages, from first contact to won or lost.",
      "Follow-ups: schedule, assign, and complete the next step with every lead.",
      "WhatsApp and email: thank visitors and nurture leads with automated workflows.",
      "Roles and access: control what each person sees across events and booths.",
    ],
  },
  {
    id: "udyamnx",
    name: "UdyamNX",
    summary: "ERP for commodity businesses",
    tagline: "ERP for Commodity Trading & Processing",
    image: UdyamNXImage,
    url: "https://www.udyamnx.com/",
    description:
      "A cloud ERP for India's agri-commodity, manufacturing, and brokerage businesses. Run trading firms, processing units, and brokerages under a single login.",
    benefits: [
      "Multi-firm control: switch between trading, ginning, oil mill, and brokerage entities.",
      "Sauda and contracts: manage dispatch, quality passing, claims, and settlement.",
      "Group cash view: see cash, credit limits, and receivables across all firms.",
      "Party risk: set one credit limit per counterparty for the whole group.",
      "WhatsApp approvals: approve or reject payments and rate corrections from your phone.",
      "Compliance: support for GST returns, TDS matching, and MSME 43B(h) reporting.",
    ],
  },
  {
    id: "callpluto-ai",
    name: "CallPluto AI",
    summary: "call recording analysis",
    tagline: "AI-Powered Call Center Recording Analysis",
    image: CallPlutoImage,
    description:
      "Turn call recordings into clear findings on quality, compliance, and customer sentiment, so supervisors know which conversations need attention.",
    benefits: [
      "Automated QA: assess call quality consistently without manual review.",
      "Missed opportunities: surface upsell, cross-sell, and revenue signals.",
      "Sentiment analysis: follow customer mood and shifts in tone.",
      "Compliance: detect risky statements and missing mandatory disclosures.",
      "Agent coaching: give each agent specific, personal feedback.",
    ],
  },
];
