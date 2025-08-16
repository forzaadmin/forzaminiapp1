import React from "react";

const INTAKEQ_URL = "https://forza.intakeq.com/booking";
const PATIENT_PORTAL_URL = ""; // (optional) add your portal link when ready
const REQUEST_FORMS_URL = "https://forms.gle/2kMQMjP8MWSZZ3cm9";

const FORZA_ADDRESS = {
  line1: "5215 N Sabino Canyon Rd",
  line2: "",
  city: "Tucson",
  state: "AZ",
  zip: "85750"
};
const makeGoogleDirectionsUrl = (addr) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${addr.line1} ${addr.line2 ? addr.line2 + ' ' : ''}${addr.city}, ${addr.state} ${addr.zip}`)}`;
const GOOGLE_MAPS_URL = makeGoogleDirectionsUrl(FORZA_ADDRESS);

const FORZA_PHONE = "+15202166216";
const FORZA_SMS = "+15202166216";
const FORZA_EMAIL = "Admin@forzabehavioralhealth.com";

export default function ForzaMiniApp() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col items-center p-6">
      {/* Header */}
      <header className="w-full max-w-md text-center mt-6">
        <div className="mx-auto mb-3 h-16 w-16 rounded-2xl bg-neutral-900 text-white grid place-items-center shadow-lg">FB</div>
        <h1 className="text-2xl font-semibold tracking-tight">Forza Behavioral Health</h1>
        <p className="text-sm text-neutral-600 mt-1">Grounded support, modern voice.</p>
      </header>

      {/* Primary CTA */}
      <section className="w-full max-w-md mt-6">
        <a
          href={INTAKEQ_URL}
          target="_blank"
          rel="noreferrer"
          className="block w-full rounded-2xl py-4 text-center text-white font-medium shadow-lg active:scale-[.99] bg-gradient-to-r from-rose-500 to-orange-400"
        >
          Book an Appointment
        </a>
        <p className="text-[11px] text-neutral-500 mt-2 text-center">Powered by IntakeQ (HIPAA-compliant)</p>
      </section>

      {/* Quick actions */}
      <section className="w-full max-w-md grid grid-cols-2 gap-3 mt-6">
        <a href={PATIENT_PORTAL_URL} target="_blank" rel="noreferrer" className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm hover:shadow-md">
          <div className="text-base font-medium">Patient Portal</div>
          <div className="text-xs text-neutral-500 mt-1">Forms & Messages</div>
        </a>
        <a href={REQUEST_FORMS_URL} target="_blank" rel="noreferrer" className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm hover:shadow-md">
          <div className="text-base font-medium">Request Forms</div>
          <div className="text-xs text-neutral-500 mt-1">Letters & Docs</div>
        </a>
        <a href={`tel:${FORZA_PHONE}`} className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm hover:shadow-md">
          <div className="text-base font-medium">Call</div>
          <div className="text-xs text-neutral-500 mt-1">Speak to our team</div>
        </a>
        <a href={`sms:${FORZA_SMS}`} className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm hover:shadow-md">
          <div className="text-base font-medium">Text</div>
          <div className="text-xs text-neutral-500 mt-1">Quick question</div>
        </a>
        <a href={`mailto:${FORZA_EMAIL}`} className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm hover:shadow-md">
          <div className="text-base font-medium">Email</div>
          <div className="text-xs text-neutral-500 mt-1">Send a message</div>
        </a>
      </section>

      {/* Info cards */}
      <section className="w-full max-w-md mt-6 space-y-3">
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" className="block rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm hover:shadow-md">
          <div className="text-sm font-medium">Find Us</div>
          <div className="text-xs text-neutral-500 mt-1">
            {FORZA_ADDRESS.line1}{FORZA_ADDRESS.line2 ? `, ${FORZA_ADDRESS.line2}` : ''}<br />
            {FORZA_ADDRESS.city}, {FORZA_ADDRESS.state} {FORZA_ADDRESS.zip}
          </div>
          <div className="text-[11px] text-neutral-400 mt-1">Tap for directions</div>
        </a>

        <details className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <summary className="text-sm font-medium cursor-pointer">Policies & FAQs</summary>
          <ul className="text-sm text-neutral-600 mt-2 list-disc pl-4 space-y-1">
            <li>New patients: please use the <span className="font-medium">Book</span> button above.</li>
            <li>Existing patients: message us in the portal for refills or changes.</li>
            <li>Late cancellation window: 24 hours (customize this).</li>
            <li>Crisis? Call 988 or go to the nearest ER.</li>
          </ul>
        </details>

        <details className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <summary className="text-sm font-medium cursor-pointer">Insurance & Payment</summary>
          <ul className="text-sm text-neutral-600 mt-2 list-disc pl-4 space-y-1">
            <li>List accepted plans here.</li>
            <li>Self-pay options and superbills available.</li>
          </ul>
        </details>

        <details className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <summary className="text-sm font-medium cursor-pointer">Common Form Requests</summary>
          <ul className="text-sm text-neutral-600 mt-2 list-disc pl-4 space-y-1">
            <li>Service animal support letter</li>
            <li>Work/School accommodation letter</li>
            <li>Travel or housing documentation</li>
            <li>Letter timeline & fees (if any)</li>
          </ul>
          <a href={REQUEST_FORMS_URL} target="_blank" rel="noreferrer" className="inline-block mt-3 rounded-xl border border-neutral-200 px-3 py-2 text-sm hover:shadow-sm">Go to Request Forms</a>
        </details>
      </section>

      {/* Add to Home Screen Instructions */}
      <section className="w-full max-w-md mt-8 bg-white border border-neutral-200 rounded-2xl shadow-sm p-4 text-center">
        <h2 className="text-base font-medium">📲 Save as App</h2>
        <p className="text-xs text-neutral-600 mt-2">On iPhone (Safari): Tap the share icon → “Add to Home Screen”<br/>On Android (Chrome): Tap ⋮ menu → “Install App”</p>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-md text-center text-[11px] text-neutral-400 mt-8 mb-6">
        <p>© {new Date().getFullYear()} Forza Behavioral Health</p>
        <p className="mt-1">This site does not collect PHI—scheduling and messaging happen on IntakeQ.</p>
      </footer>
    </main>
  );
}
