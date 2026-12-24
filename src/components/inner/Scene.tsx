/**
 * Small product scenes for the page heroes, built from the same pieces as the home page previews.
 * Every name and number in them is sample data.
 */
const Row = ({ a, b, warn }: { a: React.ReactNode; b: React.ReactNode; warn?: boolean }) => (
  <div className="hx-row"><span>{a}</span><em className={warn ? "is-warn" : undefined}>{b}</em></div>
);
const Head = ({ a, b }: { a: string; b: string }) => <div className="hx-row"><b>{a}</b><small>{b}</small></div>;
const Tick = () => (
  <svg className="ip-tick" viewBox="0 0 24 24" width="24" height="24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#16a34a" /><path d="M7 12.5l3.4 3.4L17 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SCENES = {
  records: {
    label: "Suwenzo patient records screen showing allergy flag, vitals trend and visit history",
    main: (
      <>
        <Head a="Sample patient" b="6 visits" />
        <p className="ip-alert">Allergy: Penicillin</p>
        <div className="ip-vitals">
          <span>BP<b>128/82</b></span><span>Pulse<b>74</b></span><span>Weight<b>68.5 kg</b></span>
        </div>
        <Row a="12 Oct, blood pressure review" b="Losartan 50mg" />
        <Row a="14 Sep, routine check" b="Vitals stable" />
      </>
    ),
    side: <><small>Search by phone</small><b>Record found</b></>,
  },
  prescriptions: {
    label: "Doctor prescribing on tablet with prescription reaching dispensary counter screen and thermal label printer within seconds",
    main: (
      <>
        <Head a="New prescription" b="Tablet" />
        <Row a="Amoxicillin 500mg" b="420 on shelf" />
        <Row a="Paracetamol 500mg" b="1,200 on shelf" />
        <Row a="Cetirizine 10mg" b="18 left" warn />
        <div className="hx-deck-btn">Send to dispensary</div>
      </>
    ),
    side: <><small>Label printed</small><b>Amoxicillin 500mg</b><small>1 capsule, 3 times a day, after meals</small><div className="hx-bars" /></>,
  },
  stock: {
    label: "Clinic medicine shelf stock table with batch rotation and 60-day expiry warning alert",
    main: (
      <>
        <Head a="Shelf stock" b="Live" />
        <Row a="Paracetamol 500mg" b="1,200" />
        <Row a="Amoxicillin 500mg" b="420" />
        <Row a="Ciprofloxacin 500mg" b="90, use first" warn />
        <Row a="Cetirizine 10mg" b="410" />
      </>
    ),
    side: <><small className="is-warn">Expiry warning</small><b>Batch CP-2490</b><small>Expires in 41 days</small></>,
  },
  reminders: {
    label: "Consent capture on doctor tablet and automated WhatsApp patient follow-up reminder notification",
    phone: true,
    main: (
      <>
        <Head a="Your clinic" b="WhatsApp" />
        <p>Hello, your medicine course ends today. Would you like to book a follow-up visit?</p>
        <p className="is-reply">Yes please, tomorrow evening</p>
      </>
    ),
    side: <><Tick /><b>Patient agreed</b><small>Recorded with one tap</small></>,
  },
  solo: {
    label: "Solo doctor outpatient practice setup with single-room efficiency, digital records, and 48-hour onboarding",
    main: (
      <>
        <Head a="Evening session" b="1 doctor" />
        <Row a="Sample patient 1" b="Prescribed" />
        <Row a="Sample patient 2" b="Prescribed" />
        <Row a="Sample patient 3" b="In the room" />
        <Row a="Sample patient 4" b="Waiting" />
      </>
    ),
    side: <><small>Setup</small><b>Ready within 48 hours</b><small>Stock list entered for you</small></>,
  },
  dispensary: {
    label: "Connected clinic workflow connecting doctor desk prescribing to dispensary order queue and thermal packet label printing",
    main: (
      <>
        <Head a="Dispensary queue" b="3 waiting" />
        <Row a="18:42:05" b="Confirmed by doctor" />
        <Row a="18:42:08" b="On this screen" />
        <Row a="18:42:20" b="Label printed" />
        <Row a="Amoxicillin 500mg" b="420 to 405" />
      </>
    ),
    side: <><small>Packet label</small><b>1 tablet at night</b><small>7 days</small><div className="hx-bars" /></>,
  },
  consulting: {
    label: "Doctor consultation workflow using Sri Lankan medicine list with printed prescription and WhatsApp delivery options",
    main: (
      <>
        <div className="hx-row"><b className="hx-rx">Rx</b><small>Sample slip</small></div>
        <Row a="Losartan 50mg" b="1 daily, 30 days" />
        <Row a="Atorvastatin 10mg" b="1 at night, 30 days" />
        <Row a="Stock tracking" b="Switched off" />
        <div className="hx-deck-btn">Print prescription</div>
      </>
    ),
    side: <><Tick /><b>Sent on WhatsApp</b><small>To the patient&apos;s phone</small></>,
  },
  multi: {
    label: "Multi-doctor outpatient clinic architecture with independent doctor logins, central patient history, and shared dispensary order queue",
    main: (
      <>
        <Head a="Shared dispensary queue" b="All rooms" />
        <Row a="Sample patient 1" b="Room 1" />
        <Row a="Sample patient 2" b="Room 3" />
        <Row a="Sample patient 3" b="Room 2" />
        <Row a="Sample patient 4" b="Room 1" />
      </>
    ),
    side: <><small>Separate logins</small><b>3 doctors signed in</b><small>Private notes stay private</small></>,
  },
} satisfies Record<string, { label: string; phone?: boolean; main: React.ReactNode; side: React.ReactNode }>;

export default function Scene({ name }: { name: keyof typeof SCENES }) {
  const s: { label: string; phone?: boolean; main: React.ReactNode; side: React.ReactNode } = SCENES[name];
  return (
    <div className="ip-scene" role="img" aria-label={s.label}>
      <div className="ip-scene-in" aria-hidden="true">
        <div className={s.phone ? "hx-phone" : "hx-window"}>{s.main}</div>
        <div className="ip-float">{s.side}</div>
      </div>
    </div>
  );
}
