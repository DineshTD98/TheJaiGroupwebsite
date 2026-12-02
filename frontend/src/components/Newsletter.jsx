import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (honeypot) return;

    setIsSubmitting(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to subscribe. Please try again.");
      }
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-jai-dark text-white py-8 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <h2 className="text-sm font-semibold uppercase tracking-[0.15em] whitespace-nowrap">
          Subscribe to our Newsletter
        </h2>
        {submitted ? (
          <p className="text-sm text-gray-300" role="status">Thanks — you're on the list.</p>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="flex w-full max-w-md md:max-w-none md:w-auto">
              <label className="absolute w-px h-px overflow-hidden -m-px" aria-hidden="true">
                Leave this field empty if you're human:
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </label>
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="flex-1 md:w-72 px-4 py-2.5 text-sm text-gray-900 bg-white outline-none"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-jai-orange hover:bg-[#d0681c] transition-colors text-sm font-semibold uppercase whitespace-nowrap"
              >
                {isSubmitting ? "Sending..." : "Sign up"}
              </button>
            </form>
            {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
          </>
        )}
      </div>
    </section>
  );
}
