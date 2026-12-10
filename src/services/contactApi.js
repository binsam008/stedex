/**
 * Backend-ready Contact / Quote Enquiry API Client
 * ---------------------------------------------------------------------------
 * Set VITE_CONTACT_API_URL in .env to wire directly to your backend API
 * (e.g. REST endpoint, Formspree, AWS Lambda, Express, etc.).
 * When no external endpoint is configured, simulates a validated submission
 * with realistic latency so the UI can be tested end-to-end.
 */

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_API_URL || '';

export async function submitEnquiry(payload) {
  if (CONTACT_ENDPOINT) {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: 'stedex-web',
      }),
    });

    if (!response.ok) {
      let message = 'Unable to submit your enquiry right now. Please try again.';
      try {
        const errData = await response.json();
        if (errData?.message) message = errData.message;
      } catch {
        // Ignore JSON parse failure
      }
      throw new Error(message);
    }

    return response.json().catch(() => ({ ok: true }));
  }

  // Simulated backend-ready fallback when VITE_CONTACT_API_URL is not yet configured
  await new Promise((resolve) => setTimeout(resolve, 950));
  return {
    ok: true,
    referenceId: `STX-${Math.floor(100000 + Math.random() * 900000)}`,
    mode: 'preview',
  };
}
