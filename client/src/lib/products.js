import CPlutoImage from "@assets/callcenter_photo_1763382124645.png";
import DocsNXImage from "@assets/docsnx_banner.jpg";
import UdyamNXImage from "@assets/udyamnx_banner.webp";

// The array order is the display order across the site.
// `url` adds a "Visit Website" button. CPluto AI (https://callplutoai.com/) and
// DocsNX (https://www.docsnx.com/) were not reachable in December 2026, so they have
// no `url`. Add it back once those sites are live.
export const products = [
  {
    id: "cpluto-ai",
    name: "CPluto AI",
    summary: "Call Recording Analysis",
    tagline: "AI-Powered Call Center Recording Analysis",
    image: CPlutoImage,
    description:
      "Turn call recordings into clear findings on quality, compliance, and customer sentiment, so supervisors know which conversations need attention.",
    benefits: [
      { title: "Automated QA", text: "Assess call quality consistently without manual review." },
      { title: "Missed Opportunities", text: "Surface upsell, cross-sell, and revenue signals." },
      { title: "Sentiment Analysis", text: "Follow customer mood and shifts in tone." },
      { title: "Compliance", text: "Detect risky statements and missing mandatory disclosures." },
      { title: "Agent Coaching", text: "Give each agent specific, personal feedback." },
    ],
  },
  {
    id: "udyamnx",
    name: "UdyamNX",
    summary: "ERP for Commodity Businesses",
    tagline: "ERP for Commodity Trading & Processing",
    image: UdyamNXImage,
    url: "https://www.udyamnx.com/",
    description:
      "A cloud ERP for India's agri-commodity, manufacturing, and brokerage businesses. Run trading firms, processing units, and brokerages under a single login.",
    benefits: [
      { title: "Multi-Firm Control", text: "Switch between trading, ginning, oil mill, and brokerage entities." },
      { title: "Sauda and Contracts", text: "Manage dispatch, quality passing, claims, and settlement." },
      { title: "Group Cash View", text: "See cash, credit limits, and receivables across all firms." },
      { title: "Party Risk", text: "Set one credit limit per counterparty for the whole group." },
      { title: "WhatsApp Approvals", text: "Approve or reject payments and rate corrections from your phone." },
      { title: "Compliance", text: "Support for GST returns, TDS matching, and MSME 43B(h) reporting." },
    ],
  },
  {
    id: "docsnx",
    name: "DocsNX",
    summary: "Secure Records Workspace",
    tagline: "AI-Powered Records. Alerts That Matter.",
    image: DocsNXImage,
    description:
      "A secure workspace for medical records, investments, insurance policies, and essential documents. DocsNX syncs with your own Google Drive, so your files stay under your ownership.",
    benefits: [
      { title: "Zero-Knowledge Vault", text: "End-to-end encryption limits access to you and the people you choose." },
      { title: "AI Insights", text: "Review policies and investments for coverage gaps and possible premium savings." },
      { title: "Your Own Storage", text: "Files are kept and backed up in your Google Drive." },
      { title: "Any Device", text: "Install from the browser on phone, tablet, or desktop." },
      { title: "Personal and Business Plans", text: "Use it alone or across an organization." },
    ],
  },
  {
    id: "exponx",
    name: "ExpoNX",
    summary: "Event Leads and Mini CRM",
    tagline: "Event Lead Management and Mini CRM",
    image: null,
    url: "https://bvms.hsktechlab.com/",
    description:
      "Capture, manage, and follow up with the leads you meet at exhibitions, expos, and business events. After the event, ExpoNX keeps working as a CRM for your sales team.",
    benefits: [
      { title: "Booth Capture", text: "Record visitor details and product interests by event and booth." },
      { title: "Card Scanning", text: "AI reads visiting cards, so nobody has to type them in." },
      { title: "Sales Funnel", text: "Move each lead through your own stages, from first contact to won or lost." },
      { title: "Follow-Ups", text: "Schedule, assign, and complete the next step with every lead." },
      { title: "WhatsApp and Email", text: "Thank visitors and nurture leads with automated workflows." },
      { title: "Roles and Access", text: "Control what each person sees across events and booths." },
    ],
  },
];

// Ids that appeared in published links before a product was renamed.
const formerIds = { "callpluto-ai": "cpluto-ai" };

export const getProduct = (id) => products.find((product) => product.id === (formerIds[id] ?? id));

export const productPath = (id) => `/products/${id}`;
