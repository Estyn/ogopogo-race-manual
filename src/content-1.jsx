/* global React, Section, GroupBand, Callout, Facts, BulletList, CheckList, MapFigure, LegHead, Icon */
const DS1 = window.OgopogoExtremeDesignSystem_e17ba4 || {};
const { StatBlock, DisciplineTag, Badge, Button } = DS1;

/* ====================== HERO ====================== */
function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero__bg"><img src="assets/image3.jpeg" alt="The Okanagan valley and Skaha Lake seen from the climbs above Penticton" /></div>
      <div className="hero__inner">
        <img className="hero__logo" src="assets/logo-full.png" alt="Ogopogo Extreme" />
        <div className="hero__eyebrow">Penticton · British Columbia · Canada</div>
        <h1 className="hero__title">2027<br/>Race Manual</h1>
        <p className="hero__tag">A brutal day from the dark water of Skaha Lake to the summit ridges of Apex Mountain. Everything you need to face the legend — read it all before you sign up.</p>
        <div className="hero__races">
          <span className="hero__race"><b>Ogopogo Extreme</b><span>3.8 · 183 · 42km</span></span>
          <span className="hero__race"><b>Ogopogo 3500</b><span>1.9 · 83 · 25km</span></span>
          <span className="hero__race"><b>Relay</b><span>Teams of 2–3</span></span>
        </div>
        <div className="hero__facts">
          <div className="hero__fact"><Icon name="calendar" size={18} /><div><span>Race day</span><b>Sun, Sep 5 2027</b></div></div>
          <div className="hero__fact"><Icon name="clock" size={18} /><div><span>Gun time</span><b>5:00 AM · in the dark</b></div></div>
          <div className="hero__fact"><Icon name="mountain" size={18} /><div><span>Finish</span><b>Apex Mountain Resort</b></div></div>
        </div>
        <div className="hero__cue"><Icon name="chevD" size={20} /><span>Swipe through, or tap <b>Contents</b> to jump</span></div>
      </div>
    </header>
  );
}

/* ====================== WELCOME ====================== */
function WelcomeSection() {
  return (
    <Section id="welcome" num="01" eyebrow="Start here" title="Welcome">
      <div className="prose lead stack-4">
        <p>The Ogopogo Extreme Triathlon is not your average race. Based in Penticton, British Columbia, this course takes athletes from the clear water of Lake Skaha to the summit ridges of Apex Mountain. It's more than a race — it's a journey through wild landscapes, dramatic elevation, and your own personal limits.</p>
        <p>It will be a long, tough day over difficult but breathtaking terrain. You will have to summon all of your reserves as you take on the challenges of this spectacular course. The combination of accomplishment and exhaustion that awaits you at the finish line is what makes this an epic adventure.</p>
      </div>
      <Callout kind="note" title="The question" icon="mountain">
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 800, textTransform: "uppercase", color: "var(--bone)", fontSize: "var(--text-lg)", letterSpacing: "var(--tracking-tight)" }}>Have you got what it takes to tackle the Ogopogo?</p>
      </Callout>
    </Section>
  );
}

/* ====================== RESPECTING THE LAND ====================== */
function LandSection() {
  return (
    <Section id="land" num="02" eyebrow="Start here" title="Respecting the land">
      <div className="prose stack-4">
        <p>This race takes place on the unceded traditional territory of the <strong>Syilx (Okanagan) People</strong>, whose presence on this land spans thousands of years. Preserving the lakes, valleys, and mountains of the Okanagan is central to Syilx culture and identity.</p>
        <p>The Ogopogo Extreme takes its name from the spirit of Okanagan Lake, known in Syilx tradition as <em className="native">n̓x̌ax̌aitkʷ</em> — a powerful water being that represents the strength, mystery, and life-giving force of the lake. For thousands of years, the lake has been central to the Syilx People, providing sustenance, travel routes, and spiritual meaning. This race honours that legacy and reminds us that the waters we swim, the roads we ride, and the trails we run have deep cultural significance.</p>
      </div>
      <Callout kind="note" title="Partnership, not conquest" icon="leaf">
        <p>Respect the lake and mountains you race through, and be mindful of wildlife. This race is about partnership with the land. <strong>Leave no trace</strong> — take memories, leave only footprints.</p>
      </Callout>
    </Section>
  );
}

/* ====================== KEY THINGS TO KNOW ====================== */
function KeyThingsSection() {
  const items = [
    { t: "This is an Extreme Triathlon", d: "This is not an event you can just turn up to. Know the details before you sign up." },
    { t: "The swim is in the dark", d: "The entire swim is completed before sunrise. Be prepared for open water in the dark." },
    { t: "The elevation will test your limits", d: "The bike and run climbing will challenge you to the very end." },
    { t: "Expect a much longer day", d: "Plan for 4–7 hrs longer than a regular Ironman, or 3–5 hrs longer than a 70.3." },
    { t: "A supporter is required", d: "You must have a designated supporter and support vehicle — your aid station, sherpa and cheer team." },
    { t: "Share the experience", d: "A supporter may run all or part of the run course with you. You get to share this with your crew." },
    { t: "No refunds, transfers or deferrals", d: "You can purchase refund insurance at registration. A cancelled race defers you to the following year." },
  ];
  return (
    <Section id="key" num="03" eyebrow="Start here" title="Key things to know" sub="Before anything else, understand what you are signing up for.">
      <div className="keygrid">
        {items.map((it, i) => (
          <div className="keycard" key={i}>
            <span className="keycard__n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="keycard__t">{it.t}</h3>
              <p className="keycard__d">{it.d}</p>
            </div>
          </div>
        ))}
      </div>
      <Callout kind="warn" title="Read the whole manual">
        <p>It is important you know all the details before you sign up. This manual contains everything — take the time to read it end to end.</p>
      </Callout>
    </Section>
  );
}

/* ====================== THE RACES ====================== */
const RACE_OVERVIEW = [
  { key: "extreme", name: "Ogopogo Extreme", photo: "assets/image4.jpg", accent: "accent",
    badge: { variant: "accent", text: "The main event" },
    legs: [["swim", "3.8km"], ["bike", "183km"], ["run", "42.2km"]],
    stat: { value: "19", unit: "HR", label: "Cut-off", tone: "accent" },
    blurb: "The full distance. 5am dark swim, an Hors Catégorie climb to Apex, then a brutal alpine marathon. ~5,054 m of climbing." },
  { key: "3500", name: "Ogopogo 3500", photo: "assets/image11.jpeg", accent: "primary",
    badge: { variant: "warning", text: "Half distance" },
    legs: [["swim", "1.9km"], ["bike", "83km"], ["run", "25km"]],
    stat: { value: "3500", unit: "M", label: "Total climb", tone: "primary" },
    blurb: "Half the distance, huge climbing. One swim loop at sunrise, then the same savage finish to Apex and the summit ridge." },
  { key: "relay", name: "Extreme Relay", photo: "assets/image5.jpg", accent: "primary",
    badge: { variant: "success", text: "Teams of 2–3" },
    legs: [["swim", "3.8km"], ["bike", "183km"], ["run", "42.2km"]],
    stat: { value: "2–3", unit: "", label: "Team members", tone: "primary" },
    blurb: "Share the full Extreme course as a team of 2 or 3. Each leg completed in full by one member, passing the tracker between you." },
];

function RaceOverviewCard({ r }) {
  return (
    <div className={`panel panel--${r.accent === "accent" ? "red" : "green"} racecard`} style={{ padding: 0, overflow: "hidden" }}>
      <div className="racecard__media">
        <img src={r.photo} alt={r.name} loading="lazy" />
        <span className="racecard__name">{r.name}</span>
      </div>
      <div style={{ padding: "var(--space-5)" }}>
        <div style={{ marginBottom: "var(--space-3)" }}>{Badge && <Badge variant={r.badge.variant}>{r.badge.text}</Badge>}</div>
        <p className="muted" style={{ margin: "0 0 var(--space-4)", fontSize: "var(--text-base)" }}>{r.blurb}</p>
        <div className="racecard__tags">
          {r.legs.map(([d, v]) => DisciplineTag && <DisciplineTag key={d} discipline={d} value={v} size="sm" />)}
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "var(--space-4)" }}>
          {StatBlock && <StatBlock value={r.stat.value} unit={r.stat.unit} label={r.stat.label} size="sm" tone={r.stat.tone} />}
        </div>
      </div>
    </div>
  );
}

const COURSE_DATA = {
  extreme: {
    label: "Ogopogo Extreme & Relay",
    swim: {
      map: "assets/image6.png", mapAlt: "Ogopogo Extreme & Relay swim course — Skaha Lake, 3.8km, 2 laps",
      facts: [["Distance", "3.8 km"], ["Laps", "2 loops"], ["Start", "Skaha Beach"], ["Water temp", "~18°C (early Sep)"], ["Wetsuit", "Mandatory", "accent"]],
      points: [
        <><strong>Group start</strong> in the dark from Skaha Beach. Lit buoys mark the course; a lit kayak leads the swimmers.</>,
        <><strong>Aussie exit:</strong> at the end of lap 1 you exit the water, run around a buoy, then return for lap 2.</>,
        <>Swim with a <strong>lit swim buoy/buddy with dry storage</strong> (for your GPS tracker and light) — all mandatory.</>,
        <>A rescue boat, kayaks and paddleboards with medical personnel and lifeguards will be on the water.</>,
      ],
    },
    bike: {
      map: "assets/image7.png", mapAlt: "Ogopogo Extreme & Relay bike course — 183.4km, 3,100m climbing, finishing at Apex",
      facts: [["Distance", "183.4 km"], ["Climbing", "3,100 m", "green"], ["Start elev.", "340 m"], ["Finish elev.", "1,840 m"], ["Course", "Point-to-point"]],
      points: [
        <>Point-to-point, finishing at <strong>Apex Ski Resort</strong>. Rolling through wine and fruit country before the climbing escalates.</>,
        <>Finishes with an <strong>Hors Catégorie climb</strong> (the hardest category) to Apex — often voted one of the best climbs in Canada.</>,
        <><strong>Open road event</strong> — traffic laws must always be obeyed. Solid white front light & flashing red rear light mandatory.</>,
        <>The course is marked, but you and your crew are <strong>responsible for knowing the route</strong>.</>,
        <><strong>No car support on White Lake Road</strong> (the out-and-back section).</>,
      ],
    },
    run: {
      map: "assets/image8.png", mapAlt: "Ogopogo Extreme & Relay run course — 42.2km, 1,954m climbing across the Apex ridge",
      facts: [["Distance", "42.2 km"], ["Climbing", "1,954 m", "green"], ["Aid (self-serve)", "8 & 19 km"], ["Cut-off (23 km)", "9:00 PM", "accent"], ["Sunset", "7:08 PM"]],
      points: [
        <>Head up <strong>Beaconsfield and Apex mountains</strong>, traverse the Apex summit ridge, then roll down into Nickel Plate Park before returning to Apex to finish.</>,
        <><strong>Carry your own hydration and nutrition.</strong> Self-serve water & electrolyte aid stations at 8 km and 19 km.</>,
        <>After 23 km there are frequent spots to meet your support vehicle.</>,
        <>Mandatory gear: bottle/hydration, headlamp, jacket, emergency blanket, charged phone.</>,
        <>A support runner is optional and does not have to be your designated supporter.</>,
      ],
    },
  },
  "3500": {
    label: "Ogopogo 3500",
    swim: {
      map: "assets/image9.png", mapAlt: "Ogopogo 3500 swim course — Skaha Lake, 1.9km, 1 lap",
      facts: [["Distance", "1.9 km"], ["Laps", "1 loop"], ["Start", "Skaha Beach"], ["Water temp", "~18°C (early Sep)"], ["Wetsuit", "Mandatory", "accent"]],
      points: [
        <><strong>Group start</strong> at 5:30am — pre-dawn. It is intentional that you start as the lead Extreme athletes begin lap 2 (you share the lead kayak).</>,
        <>Swim with a <strong>lit swim buoy/buddy with dry storage</strong> for your GPS tracker and light — mandatory.</>,
        <>Lit buoys mark the course; rescue boat, kayaks and paddleboards with medical staff and lifeguards present.</>,
      ],
    },
    bike: {
      map: "assets/ogopogo-3500-bike.png", mapAlt: "Ogopogo 3500 bike course — 83.3km, 2,161m climbing, finishing at Apex",
      facts: [["Distance", "83.3 km"], ["Climbing", "2,161 m", "green"], ["Start elev.", "340 m"], ["Finish elev.", "1,840 m"], ["Course", "Point-to-point"]],
      points: [
        <>Rolls through wine country before a series of grueling climbs, finishing with the same <strong>Hors Catégorie climb to Apex</strong>.</>,
        <><strong>Open road event</strong> — obey all traffic laws. Solid white front light & flashing red rear light mandatory.</>,
        <>The course is marked, but you and your crew are responsible for knowing the route.</>,
        <>Cattleguards (uncovered) at 33, 55.5, 70.5, 73 & 79 km — ride or walk across.</>,
        <><strong>Support vehicles may use White Lake Road but must not stop</strong> — proceed to the top and wait on the highway.</>,
      ],
    },
    run: {
      map: "assets/image10.png", mapAlt: "Ogopogo 3500 run course — 25.1km, 1,369m climbing at Apex",
      facts: [["Distance", "25.1 km"], ["Climbing", "1,369 m", "green"], ["Aid (self-serve)", "8 & 19 km"], ["Support vehicle", "From 23 km"], ["Sunset", "7:08 PM"]],
      points: [
        <>Head up Beaconsfield and Apex mountains, traverse the summit ridge, then roll down toward Nickel Plate Nordic Centre before returning to Apex to finish.</>,
        <><strong>Carry your own hydration and nutrition.</strong> Self-serve water & electrolyte aid at 8 km and 19 km.</>,
        <>Your support vehicle can meet you at 23 km.</>,
        <>Mandatory gear: bottle/hydration, headlamp, jacket, emergency blanket, charged phone.</>,
        <>A support runner is optional and does not have to be your designated supporter.</>,
      ],
    },
  },
};

function CourseLeg({ discipline, title, data }) {
  return (
    <div className="panel" style={{ marginTop: "var(--space-4)" }}>
      <LegHead discipline={discipline} title={title} />
      {data.map && <MapFigure src={data.map} alt={data.mapAlt} caption={data.mapAlt.split("—")[1] ? data.mapAlt.split("—")[1].trim() : title} />}
      {data.note && <Callout kind="info" title="Map note" icon="map"><p>{data.note}</p></Callout>}
      <Facts rows={data.facts.map((f) => ({ k: f[0], v: f[1], tone: f[2] }))} />
      <ul className="blist" style={{ marginTop: "var(--space-4)" }}>
        {data.points.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
    </div>
  );
}

function CourseSet({ raceKey }) {
  const c = COURSE_DATA[raceKey];
  return (
    <>
      <CourseLeg discipline="swim" title="Swim" data={c.swim} />
      <CourseLeg discipline="bike" title="Bike" data={c.bike} />
      <CourseLeg discipline="run" title="Run" data={c.run} />
    </>
  );
}

function RacesSection() {
  const PRINT = typeof window !== "undefined" && window.__PRINT__;
  const [race, setRace] = React.useState("extreme");
  const c = COURSE_DATA[race];
  return (
    <Section id="races" num="04" eyebrow="The races" title="The races" sub="Three ways to face the Ogopogo. All share the same start line, the same finish, and the same Hors Catégorie climb to Apex.">
      <div className="racegrid" style={{ marginBottom: "var(--space-6)" }}>
        {RACE_OVERVIEW.map((r) => <RaceOverviewCard key={r.key} r={r} />)}
      </div>

      <div className="subhead" style={{ marginTop: 0 }}>Courses in detail</div>

      {PRINT ? (
        <>
          <div className="course-block">
            <h3 className="course-block__h">Ogopogo Extreme &amp; Relay</h3>
            <CourseSet raceKey="extreme" />
          </div>
          <div className="course-block course-block--break">
            <h3 className="course-block__h">Ogopogo 3500</h3>
            <CourseSet raceKey="3500" />
          </div>
        </>
      ) : (
        <>
          <div className="seg" role="group" aria-label="Choose a course">
            <button className="seg__btn" data-race="extreme" aria-pressed={race === "extreme"} onClick={() => setRace("extreme")}>Extreme &amp; Relay</button>
            <button className="seg__btn" data-race="3500" aria-pressed={race === "3500"} onClick={() => setRace("3500")}>Ogopogo 3500</button>
          </div>
          <CourseSet raceKey={race} />
        </>
      )}
    </Section>
  );
}

Object.assign(window, { Hero, WelcomeSection, LandSection, KeyThingsSection, RacesSection });
