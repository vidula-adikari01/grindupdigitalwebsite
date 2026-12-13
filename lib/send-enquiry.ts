import { contactDetails, web3formsAccessKey } from "../data/site";

type Enquiry = { subject: string; name: string; email: string; message: string; botcheck: boolean };

// Emails an enquiry to us straight from the page and returns the line to show the visitor.
export async function sendEnquiry({ subject, name, email, message, botcheck }: Enquiry) {
  // Until the form service key is set, fall back to the visitor's own email app.
  if (!web3formsAccessKey) {
    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    return { sent: false, status: `Opening an email to ${contactDetails.email}.` };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      // "email" becomes the reply-to address. "botcheck" is a hidden box only spam bots tick.
      body: JSON.stringify({ access_key: web3formsAccessKey, from_name: "GrindUp website", subject, name, email, message, botcheck }),
    });
    const result = await response.json();
    if (result.success) return { sent: true, status: "Thank you. We got your message and will reply by email." };
  } catch {
    // Offline or blocked: handled by the message below.
  }
  return { sent: false, status: `Sorry, that did not send. Please email us at ${contactDetails.email}.` };
}
