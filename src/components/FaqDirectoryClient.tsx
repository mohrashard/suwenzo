"use client";

import { useEffect, useState } from "react";
import { getWhatsAppRedirectUrl } from "@/lib/site";
import { FaqItem } from "@/content/site";

const GROUPS = [
  "Getting started",
  "Hardware and setup",
  "Patient records",
  "Prescriptions and dispensary",
  "Stock and expiry",
  "WhatsApp reminders",
  "Practice types",
];

export default function FaqDirectoryClient({ faqs }: { faqs: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  // A link to one question opens it
  useEffect(() => {
    const openFromHash = () => {
      const el = document.getElementById(window.location.hash.slice(1));
      if (!(el instanceof HTMLDetailsElement)) return;
      el.open = true;
      el.scrollIntoView({ block: "center" });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const q = query.trim().toLowerCase();
  const matches = (f: FaqItem) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
  const shown = GROUPS.filter((g) => group === "All" || g === group)
    .map((g) => ({ name: g, items: faqs.filter((f) => f.group === g && matches(f)) }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="hx-sec">
      <div className="ip-ask">
        <div className="ip-ask-side">
          <div className="ip-groups" role="group" aria-label="Filter by topic">
            {["All", ...GROUPS].map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="ip-search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search questions"
              placeholder="Try printer or stock"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")}>
                Clear
              </button>
            )}
          </div>

          <div aria-live="polite">
            {shown.length === 0 && (
              <div className="ip-none">
                <b>No matching questions found.</b>
                <p>Have a question not listed here? Ask us directly on WhatsApp and we will answer right away.</p>
                <a href={getWhatsAppRedirectUrl("faq-page", "question")} rel="nofollow noopener" className="hx-link">
                  Chat on WhatsApp
                </a>
              </div>
            )}
          </div>

          {shown.map((g) => (
            <div key={g.name} className="ip-group">
              <h2>{g.name}</h2>
              <div className="hx-acc">
                {g.items.map((f) => (
                  <details key={f.id} id={f.slug}>
                    <summary>
                      <h3>{f.question}</h3>
                      <i aria-hidden="true" />
                    </summary>
                    <p>{f.answer}</p>
                    <p className="ip-copy">
                      <a href={`#${f.slug}`}>Copy link to this answer</a>
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
