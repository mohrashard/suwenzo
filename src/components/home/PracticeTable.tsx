"use client";

import Link from "next/link";
import { useState } from "react";
import { getWhatsAppRedirectUrl } from "@/lib/site";

const COLS = [
  { tab: "Dispensary", name: "Clinics with a dispensary", link: "/for/clinics-with-dispensary", m: "demo" },
  { tab: "Consulting", name: "Consulting-only", link: "/for/consulting-only-practices", m: "demo" },
  { tab: "Solo", name: "Solo practices", link: "/for/solo-doctors", m: "demo" },
  { tab: "Multi-doctor", name: "Multi-doctor and branches", link: "/for/multi-doctor-practices", m: "multi-branch" },
] as const;

const ROWS: [string, string, string, string, string][] = [
  ["Best for", "Clinics that stock and dispense their own medicines", "Doctors who prescribe without keeping stock", "One doctor running fast evening sessions", "Shared medical centres and branch groups"],
  ["Prescribing", "Tablet, with shelf counts beside each medicine", "Sri Lankan medicine directory, pre-loaded", "Fast tablet prescribing, no carbon copies", "Separate login for each doctor"],
  ["Prescription goes to", "Dispensary screen, within seconds", "Printed slip or WhatsApp", "Your dispensary, or the patient", "Shared dispensary queue"],
  ["Stock and expiry", "Live stock and 60-day expiry warnings", "Switched off, nothing to manage", "Only if you dispense", "Stock lists set per branch"],
  ["Patient records", "Visits and allergy flags on file", "Visits and allergy flags on file", "Found by phone or NIC", "Shared history, private doctor notes"],
];

export default function PracticeTable() {
  const [on, setOn] = useState(0);

  return (
    <>
      <div className="hx-tabs" role="group" aria-label="Choose a practice type">
        {COLS.map((c, i) => (
          <button key={c.tab} type="button" aria-pressed={on === i} onClick={() => setOn(i)}>
            {c.tab}
          </button>
        ))}
      </div>
      <div className="hx-table-wrap">
        <table className="hx-table">
          <caption className="sr-only">How Suwenzo works for each type of practice</caption>
          <thead>
            <tr>
              <td />
              {COLS.map((c, i) => (
                <th key={c.name} scope="col" data-on={on === i ? "" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                  <span>{c.name}</span>
                  <a href={getWhatsAppRedirectUrl("who-its-for", c.m)} rel="nofollow noopener" className="hx-btn hx-btn-ghost">
                    {c.m === "demo" ? "Book demo" : "Talk to us"}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((cell, i) => (
                  <td key={i} data-on={on === i ? "" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {COLS.map((c, i) => (
                <td key={c.link} data-on={on === i ? "" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                  <Link href={c.link} className="hx-link">
                    Read workflow<span className="sr-only"> for {c.name.toLowerCase()}</span>
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
