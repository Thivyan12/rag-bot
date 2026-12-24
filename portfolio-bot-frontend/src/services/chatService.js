const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/chat";

/**
 * Sends the user's question along with the persistent session ID to the FastAPI backend.
 * @param {string} question - The user's typed input message.
 * @param {string} sessionId - The short-lived session token from sessionStorage.
 * @param {AbortSignal} [signal] - Optional AbortSignal to cancel in-flight requests.
 * @returns {Promise<string>} The AI assistant's text response.
 */
export async function sendMessage(question, sessionId, signal) {
  let response;

  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session_id: sessionId,
        question,
      }),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }
    throw new Error(
      "Unable to reach the assistant server. Please check that the backend is running and try again."
    );
  }

  if (!response.ok) {
    let detail = "";
    try {
      const errData = await response.json();
      detail = errData?.detail ? ` (${errData.detail})` : "";
    } catch {
      // Ignore JSON parsing issues on error responses
    }
    throw new Error(
      `The assistant service returned an error (${response.status})${detail}. Please try again.`
    );
  }

  const data = await response.json();
  return data.response || "I received an empty response. Please try asking again.";
}
