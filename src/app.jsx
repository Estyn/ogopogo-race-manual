/* global React, ReactDOM, Header, Drawer, EmergencyFab, EmergencySheet, BackToTop, UIContext, Icon,
   Hero, WelcomeSection, LandSection, KeyThingsSection, RacesSection,
   RaceMorningSection, SwimDaySection, T1Section, BikeDaySection, T2Section, RunDaySection,
   RelaySection, ImportantSection, ScheduleSection, CutoffSection, RegistrationSection,
   EquipmentSection, RulesSection, GpsSection,
   SupportCrewSection, SupportVehicleSection, WhiteLakeSection, SafetySection, WildlifeSection,
   AwardsSection, WaiversSection, TravelSection, SocialSection, PartnersSection, EmergencySection, FinalWordSection */

const { useState, useEffect, useRef } = React;

/* Nav registry — grouped, in document order */
const GROUPS = [
  { label: "Start here", items: [
    { id: "welcome", num: "01", title: "Welcome", Comp: WelcomeSection },
    { id: "land", num: "02", title: "Respecting the land", Comp: LandSection },
    { id: "key", num: "03", title: "Key things to know", Comp: KeyThingsSection },
  ]},
  { label: "The races", items: [
    { id: "races", num: "04", title: "The races & courses", Comp: RacesSection },
  ]},
  { label: "Race day", items: [
    { id: "morning", num: "05", title: "Race morning", Comp: RaceMorningSection },
    { id: "swim", num: "06", title: "The swim", Comp: SwimDaySection },
    { id: "t1", num: "07", title: "Transition 1", Comp: T1Section },
    { id: "bike", num: "08", title: "The bike", Comp: BikeDaySection },
    { id: "t2", num: "09", title: "Transition 2", Comp: T2Section },
    { id: "run", num: "10", title: "The run", Comp: RunDaySection },
    { id: "relay", num: "11", title: "Relay rules", Comp: RelaySection },
  ]},
  { label: "Need to know", items: [
    { id: "important", num: "12", title: "Important information", Comp: ImportantSection },
    { id: "schedule", num: "13", title: "Event schedule", Comp: ScheduleSection },
    { id: "cutoffs", num: "14", title: "Cut-off times", Comp: CutoffSection },
    { id: "registration", num: "15", title: "Registration & race pack", Comp: RegistrationSection },
    { id: "equipment", num: "16", title: "Required equipment", Comp: EquipmentSection },
    { id: "rules", num: "17", title: "Athlete rules", Comp: RulesSection },
    { id: "gps", num: "18", title: "GPS tracking", Comp: GpsSection },
  ]},
  { label: "Support crew", items: [
    { id: "support", num: "19", title: "Your support crew", Comp: SupportCrewSection },
    { id: "vehicle", num: "20", title: "Support vehicle rules", Comp: SupportVehicleSection },
    { id: "whitelake", num: "21", title: "White Lake Road", Comp: WhiteLakeSection },
  ]},
  { label: "Safety", items: [
    { id: "safety", num: "22", title: "Safety & medical", Comp: SafetySection },
    { id: "wildlife", num: "23", title: "Nature & wildlife", Comp: WildlifeSection },
    { id: "emergency", num: "29", title: "Emergency contacts", Comp: EmergencySection },
  ]},
  { label: "Info", items: [
    { id: "awards", num: "24", title: "Awards event", Comp: AwardsSection },
    { id: "waivers", num: "25", title: "Waivers", Comp: WaiversSection },
    { id: "travel", num: "26", title: "Travel & accommodation", Comp: TravelSection },
    { id: "social", num: "27", title: "Photos & social", Comp: SocialSection },
    { id: "partners", num: "28", title: "Partners", Comp: PartnersSection },
    { id: "final", num: "30", title: "Final word", Comp: FinalWordSection },
  ]},
];

/* Lightbox overlay */
function Lightbox({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox__close" aria-label="Close"><Icon name="close" size={22} /></button>
      <img src={src} alt="" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}

function App() {
  const PRINT = typeof window !== "undefined" && window.__PRINT__;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [emOpen, setEmOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [active, setActive] = useState("welcome");

  /* Scrollspy (screen only) */
  useEffect(() => {
    if (PRINT) return;
    const ids = GROUPS.flatMap((g) => g.items.map((i) => i.id));
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [PRINT]);

  return (
    <UIContext.Provider value={{ setLightbox }}>
      {!PRINT && <Header onMenu={() => setDrawerOpen(true)} />}
      {!PRINT && <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} groups={GROUPS} active={active} />}

      <main className="shell">
        <Hero />
        {GROUPS.map((g) => (
          <React.Fragment key={g.label}>
            <GroupBand label={g.label} />
            {g.items.map(({ id, Comp }) => <Comp key={id} />)}
          </React.Fragment>
        ))}
      </main>

      <footer className="docfoot">
        <p>Ogopogo Extreme · 3500 · Relay Triathlons — 2027 Race Manual</p>
        <p>Penticton, British Columbia, Canada · ogopogoextremetri@gmail.com</p>
        <p>Details marked TBC will be confirmed before race day.</p>
      </footer>

      {!PRINT && <EmergencyFab onOpen={() => setEmOpen(true)} />}
      {!PRINT && <EmergencySheet open={emOpen} onClose={() => setEmOpen(false)} />}
      {!PRINT && <BackToTop />}
      {!PRINT && lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}
    </UIContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);

/* Print mode: wait for fonts + all (eager) images, then open the print dialog */
if (typeof window !== "undefined" && window.__PRINT__) {
  const runPrint = () => {
    document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
    const imgs = [...document.images];
    const waitImgs = Promise.all(imgs.map((i) =>
      (i.complete && i.naturalWidth > 0) ? null : new Promise((r) => {
        i.addEventListener("load", r, { once: true });
        i.addEventListener("error", r, { once: true });
      })
    ));
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    Promise.all([waitImgs, fontsReady]).then(() => setTimeout(() => window.print(), 700));
  };
  requestAnimationFrame(() => setTimeout(runPrint, 250));
}
