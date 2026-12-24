export const CONTACT_EMAIL = "info@redplutoanalytics.com";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export function openEmail({ subject, fields }) {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  const link = document.createElement("a");
  link.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.click();
}

/**
 * Sends an enquiry through Web3Forms when VITE_WEB3FORMS_KEY is set, and opens a
 * pre-filled email otherwise. Resolves to "sent" or "email". Throws if sending fails.
 */
export async function submitEnquiry({ subject, fields }) {
  if (!ACCESS_KEY) {
    openEmail({ subject, fields });
    return "email";
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: ACCESS_KEY, subject, from_name: "RedPluto website", ...fields }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || "Enquiry could not be sent");
  return "sent";
}
