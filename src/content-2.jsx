/* global React, Section, GroupBand, Callout, Facts, BulletList, CheckList, MapFigure, LegHead, Icon */
const DS2 = window.OgopogoExtremeDesignSystem_e17ba4 || {};
const { Badge: Badge2, DisciplineTag: DT2 } = DS2;

/* ====================== RACE MORNING ====================== */
function RaceMorningSection() {
  return (
    <Section id="morning" num="05" eyebrow="Race day" title="Race morning" sub="Transition opens at Skaha Beach in Skaha Lake Park.">
      <Facts rows={[
        { k: "Transition window 1", v: "4:15 – 4:55", tone: "green" },
        { k: "Transition window 2", v: "5:05 – 5:25", tone: "green" },
        { k: "Location", v: "Skaha Lake Park" },
      ]} />
      <div className="prose stack-4" style={{ marginTop: "var(--space-5)" }}>
        <p>Check in <strong>before</strong> entering transition, where you'll receive your <strong>GPS tracker</strong> — it must be carried for the entire event. Transition closes 5 minutes before the Extreme & Relay start, reopens 5 minutes after, then closes 5 minutes before the 3500 start.</p>
        <p>Only athletes and their one designated supporter are allowed in transition. Keep your gear organized and under your bike.</p>
      </div>

      <div className="subhead">Parking</div>
      <div className="prose">
        <p>Parking is available in the two car parks in Skaha Lake Park, off <strong>Elm Avenue</strong> and <strong>South Beach Drive</strong>. All support vehicles must display their race stickers on both front and rear windshields.</p>
      </div>
      <Callout kind="warn" title="Leaving the Elm Avenue car park">
        <p>It's the closest and biggest park — but take extra care when leaving, as you are joining the racecourse.</p>
      </Callout>

      <div className="subhead">On site</div>
      <BulletList items={[
        <><strong>Washrooms:</strong> the public washrooms at Skaha Beach Park (right next to the beach and T1) will be open.</>,
        <><strong>Supporters:</strong> we'll endeavour to have a coffee cart / food truck at transition.</>,
      ]} />
    </Section>
  );
}

/* ====================== SWIM (race day) ====================== */
function SwimDaySection() {
  return (
    <Section id="swim" num="06" eyebrow="Race day" title="The swim" sub="Wetsuits and a lit swim buoy/buddy with dry storage are mandatory for all athletes.">
      <Facts rows={[
        { k: "Extreme & Relay start", v: "5:00 AM", tone: "green" },
        { k: "Ogopogo 3500 start", v: "5:30 AM", tone: "green" },
        { k: "Sunrise", v: "6:15 AM" },
        { k: "Swim cut-off", v: "7:20 AM", tone: "accent" },
      ]} />
      <Callout kind="info" title="Be prepared for a dark swim" icon="moon">
        <p>It will be <strong>completely dark</strong> for the Extreme start and pre-dawn for the 3500. As you exit the water it will be starting to get light.</p>
      </Callout>

      <div className="subhead">Swim start</div>
      <BulletList items={[
        <>Both races are a <strong>mass start from the beach</strong>.</>,
        <>The 3500 intentionally starts around the same time the lead Extreme athletes begin lap 2 — they share the same lead kayak.</>,
        <>Extreme & Relay athletes leave the water, run around a buoy, and re-enter for lap 2 (Aussie exit).</>,
      ]} />

      <div className="subhead">Swim safety</div>
      <BulletList items={[
        <>Every athlete must swim with a <strong>lit swim buoy/buddy and their GPS tracker inside</strong> (kept dry).</>,
        <>A support boat will be on the water, with support kayaks and paddleboards throughout the course.</>,
        <>First aid and medical personnel on hand in case of emergency.</>,
        <>Race buoys and the lead kayak are lit to help with direction.</>,
      ]} />
    </Section>
  );
}

/* ====================== TRANSITION 1 ====================== */
function T1Section() {
  return (
    <Section id="t1" num="07" eyebrow="Race day" title="Transition 1" sub="Swim → Bike, at Skaha Beach.">
      <BulletList items={[
        <>Transition opens <strong>4:15–4:55</strong> and <strong>5:05–5:25</strong>. Don't obstruct or impede other athletes.</>,
        <>Only an athlete's <strong>designated supporter</strong> may enter T1 to assist.</>,
        <>The supporter collects all belongings and clears the area as soon as possible after the athlete starts the bike.</>,
        <>Mount your bike <strong>after the mount line</strong>.</>,
        <>Take your GPS tracker out of your swim buoy and put it <strong>on your person</strong>.</>,
      ]} />
      <Callout kind="info" title="Relay teams" icon="swap">
        <p>Transfer the <strong>GPS tracker</strong> from the swim athlete to the cycle athlete before leaving transition. To reduce crowding, only have the swimmer and biker in T1. If one team member is doing both swim and bike, they're allowed a supporter.</p>
      </Callout>
    </Section>
  );
}

/* ====================== BIKE (race day) ====================== */
function BikeDaySection() {
  return (
    <Section id="bike" num="08" eyebrow="Race day" title="The bike" sub="An open-road event. Rules of the road must be followed at all times.">
      <BulletList items={[
        <>There are a few turns where you must <strong>give way</strong>. Stop at stop signs and yield as required.</>,
        <>A <strong>support vehicle is required</strong> and must display race numbers on front and rear windshields.</>,
        <>The course is marked with boards and arrows where possible, but <strong>you and your supporter must know the course</strong>.</>,
        <>The final climb to Apex is frequently voted one of Canada's best.</>,
      ]} />

      <div className="subhead">Cattleguards (uncovered — ride or walk across)</div>
      <Facts rows={[
        { k: "Extreme & Relay", v: "156·171·174.5·180.5 km" },
        { k: "Ogopogo 3500", v: "33·55.5·70.5·73·79 km" },
      ]} />

      <Callout kind="danger" title="White Lake Road — out & back">
        <p><strong>No Extreme & Relay support vehicles</strong> are allowed on White Lake Road. 3500 vehicles may use it but <strong>must not stop</strong> — proceed to the top and wait on the highway.</p>
      </Callout>
      <Callout kind="warn" title="Be wildlife aware" icon="bear">
        <p>Most wildlife stays off the road, but it is not uncommon to see <strong>bears and wild horses</strong>. Pass carefully.</p>
      </Callout>
    </Section>
  );
}

/* ====================== TRANSITION 2 ====================== */
function T2Section() {
  return (
    <Section id="t2" num="09" eyebrow="Race day" title="Transition 2" sub="Bike → Run, at the top parking lot of Apex Mountain Ski Resort.">
      <BulletList items={[
        <>Your supporter will have your run gear ready and will collect your bike.</>,
        <>Your <strong>mandatory run gear is inspected before you start the run</strong> — your supporter can do this before you arrive.</>,
        <>If a supporter is running the first 23 km with you, their gear must be checked too.</>,
        <>Your supporter must remove all belongings from T2 as you change / start the run.</>,
        <>There will be toilet facilities at T2.</>,
      ]} />
    </Section>
  );
}

/* ====================== RUN (race day) ====================== */
function RunDaySection() {
  return (
    <Section id="run" num="10" eyebrow="Race day" title="The run" sub="A run gear check happens before you start. Trail shoes recommended; run poles optional.">
      <Callout kind="warn" title="Mandatory run gear — checked at T2" icon="pkg">
        <p>Bottle / hydration system · headlamp · jacket · emergency blanket · charged phone. This can be done by your supporter before you arrive at T2.</p>
      </Callout>

      <div className="subhead">Support runner</div>
      <BulletList items={[
        <>Optional, and <strong>does not have to be your official supporter</strong>.</>,
        <>Anyone running the <strong>first 23 km</strong> needs the same equipment and must sign a waiver at registration or T2.</>,
        <>A support runner can switch during the run, but <strong>only one person at a time</strong>.</>,
        <>For the 3500, it's easy for someone to join for the last 2 km to share the finish.</>,
        <>For the Extreme/Relay after 23 km, there are many points where supporters can join and leave you.</>,
      ]} />

      <div className="subhead">Aid & crew access</div>
      <BulletList items={[
        <>Self-serve water / electrolyte refill at <strong>8 & 19 km</strong> — be mindful of athletes coming after you.</>,
        <>Crew road access at <strong>23 km</strong> (both routes) and at <strong>23–26, 31–35, 38–40 km</strong> on the Extreme/Relay course.</>,
      ]} />

      <Callout kind="danger" title="9 PM cut-off at 23 km">
        <p>Athletes reaching 23 km after 9 PM complete the <strong>3500 run course</strong> as an alternative finish.</p>
      </Callout>
      <Callout kind="info" title="Finishing in the dark" icon="moon">
        <p>Sunset is <strong>7:08 PM</strong> — most Extreme/Relay athletes will finish in the dark. The second half is mostly good trail, but we strongly recommend a good headtorch.</p>
      </Callout>
    </Section>
  );
}

/* ====================== RELAY RULES ====================== */
function RelaySection() {
  return (
    <Section id="relay" num="11" eyebrow="Race day" title="Relay rules" sub="The Ogopogo Extreme Triathlon Team Relay — share the full Extreme course.">
      <div className="mapfig" style={{ marginBottom: "var(--space-5)" }}>
        <img src="assets/image11.jpeg" alt="Trail running beside the Okanagan river" loading="lazy" />
      </div>
      <CheckList items={[
        "Teams consist of 2 or 3 members.",
        "Each leg must be completed in its entirety by one member.",
        "A registered supporter can be a team member or an additional person.",
        "The active team member must be carrying the GPS tracker.",
        "Rules and safety requirements are the same as for individual athletes.",
        "All team members must be present at registration.",
        "Team members may, but are not required to, cross the finish line together.",
      ]} />
    </Section>
  );
}

/* ====================== IMPORTANT INFO ====================== */
function ImportantSection() {
  return (
    <Section id="important" num="12" eyebrow="Need to know" title="Important information">
      <div className="panel panel--red">
        <h3 className="panel__title">Cancellation policy</h3>
        <div className="prose">
          <p>There are <strong>no refunds, transfers, or deferrals</strong> of any kind, for any reason. You can <strong>buy race-entry insurance</strong> at registration if you choose.</p>
          <p>If the organizers cancel the race, there are no refunds — you receive a deferral to the next year, transferable to another athlete or another distance.</p>
        </div>
      </div>
      <div className="panel">
        <h3 className="panel__title">Volunteers</h3>
        <div className="prose">
          <p>Before, during and after the event, the crew and volunteers are there for you. They get up early and go to bed very late so you can enjoy this race. <strong>Always be respectful, and thank them when you can</strong> — without them this event would not be possible.</p>
        </div>
      </div>
      <div className="panel">
        <h3 className="panel__title">Course changes</h3>
        <div className="prose">
          <p>The race director reserves the right to change, alter and/or cancel any of the three disciplines — or the entire event — at any time if it is in the safety interest of athletes, volunteers and staff. <strong>Our number one concern is safety.</strong></p>
        </div>
      </div>
      <div className="panel">
        <h3 className="panel__title">Lost & found</h3>
        <div className="prose">
          <p>Lost items are collected and taken to T2 / Finish. Anything not collected by midnight or at the awards event is donated to a local charity.</p>
        </div>
      </div>
    </Section>
  );
}

/* ====================== EVENT SCHEDULE ====================== */
const SCHEDULE = [
  { day: "Friday", date: "Sep 3", rows: [["6:00 AM", "Practice swim, Skaha Beach"], ["6:00 PM", "Event dinner — venue TBC"]] },
  { day: "Saturday", date: "Sep 4", rows: [["12:00 – 6:00 PM", "Registration & race-pack pickup — venue TBC"]] },
  { day: "Sunday", date: "Sep 5 · Race day", rows: [
    ["4:15 AM", "Transition opens (closes 4:55)"],
    ["5:00 AM", "Swim start — Extreme & Relay"],
    ["5:05 AM", "Transition reopens (closes 5:25)"],
    ["5:30 AM", "Swim start — 3500"],
    ["7:20 AM", "Swim cut-off", true],
    ["5:00 PM", "Run start cut-off", true],
    ["9:00 PM", "Run cut-off at 23 km (3500 route stays open)", true],
    ["12:00 AM", "Finish-line cut-off", true],
  ] },
  { day: "Monday", date: "Sep 6", rows: [["10:30 AM – 12:00 PM", "Awards event — venue TBC"]] },
];

function ScheduleSection() {
  return (
    <Section id="schedule" num="13" eyebrow="Need to know" title="Event schedule" sub="A four-day weekend. Venues marked TBC will be confirmed.">
      {SCHEDULE.map((d) => (
        <div className="sched-day" key={d.day}>
          <h3 className="sched-day__h">{d.day} <span className="date">{d.date}</span></h3>
          <table className="rtable">
            <tbody>
              {d.rows.map((r, i) => (
                <tr key={i} className={r[2] ? "is-cut" : ""}>
                  <td className="time" style={{ width: "38%" }}>{r[0]}</td>
                  <td>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </Section>
  );
}

/* ====================== CUT-OFF TIMES ====================== */
function CutoffSection() {
  return (
    <Section id="cutoffs" num="14" eyebrow="Need to know" title="Cut-off times" sub="All cut-offs are strictly enforced for athlete safety and the smooth running of the event.">
      <table className="rtable">
        <thead><tr><th>Checkpoint</th><th>Cut-off</th></tr></thead>
        <tbody>
          <tr className="is-cut"><td>Swim — Extreme & Relay</td><td className="time">2:20 from start</td></tr>
          <tr className="is-cut"><td>Swim — Ogopogo 3500</td><td className="time">1:50 from start</td></tr>
          <tr className="is-cut"><td>Bike — Apex top lot (T2), all athletes</td><td className="time">5:00 PM</td></tr>
          <tr className="is-cut"><td>Run — 23 km point</td><td className="time">9:00 PM</td></tr>
          <tr className="is-cut"><td>Finish</td><td className="time">12:00 AM</td></tr>
        </tbody>
      </table>
      <Callout kind="info" title="Missed the 9 PM run cut-off?">
        <p>Athletes reaching the 23 km checkpoint after 9 PM are permitted to finish the <strong>3500 run course</strong> as an alternative finish.</p>
      </Callout>
    </Section>
  );
}

/* ====================== REGISTRATION & RACE PACK ====================== */
function RegistrationSection() {
  return (
    <Section id="registration" num="15" eyebrow="Need to know" title="Registration & race pack" sub="Registration and race-pack pickup — venue TBC.">
      <div className="subhead" style={{ marginTop: 0 }}>Everyone must attend</div>
      <BulletList items={[
        <>All athletes and their designated supporter must be present and show <strong>valid government photo ID</strong>.</>,
        <>All <strong>relay members</strong> must be present.</>,
        <>All athletes and their support person must <strong>physically sign the race liability waiver</strong>.</>,
      ]} />
      <div className="subhead">Every athlete / team receives</div>
      <CheckList items={[
        "Swim cap",
        "Bike helmet and bike frame stickers",
        "Bike / run bib number",
        "Windshield / back-window sticker",
        "Supporter high-visibility vest",
      ]} />
    </Section>
  );
}

/* ====================== REQUIRED EQUIPMENT ====================== */
const EQUIP = [
  { d: "swim", title: "Swim", items: ["Wetsuit", "Swim buoy with dry storage (for light & GPS tracker)", "Swim cap (provided)"] },
  { d: "bike", title: "Bike", items: ["Helmet with race-number sticker", "Solid white front light", "Rear flashing red light", "Race bib", "GPS tracker (phone recommended)", "High-visibility clothing recommended"] },
  { d: "run", title: "Run", items: ["Hydration system / bottles / vest", "Race bib", "Headlamp", "Emergency blanket", "Softshell jacket", "Phone & GPS tracker"] },
];

function EquipmentSection() {
  return (
    <Section id="equipment" num="16" eyebrow="Need to know" title="Required equipment" sub="Mandatory gear checks happen at the start, T1 and T2.">
      {EQUIP.map((e) => (
        <div className="panel" key={e.d} style={{ marginBottom: "var(--space-3)" }}>
          <LegHead discipline={e.d} title={e.title} />
          <CheckList items={e.items} />
        </div>
      ))}
      <div className="panel panel--green">
        <div className="leg-head"><span className="leg-head__ico" style={{ color: "var(--bike)" }}><Icon name="truck" size={26} /></span><span className="leg-head__t">Support vehicle</span></div>
        <CheckList items={[
          "Support vehicle stickers",
          "High-visibility vest (provided)",
          "Nutrition, hydration, spare clothes & parts",
        ]} />
      </div>
      <Callout kind="warn" title="Have everything before you set out">
        <p>All listed items must be present before you start each leg. Checks happen at the start, T1 and T2 — your supporter can complete the T2 check before you arrive.</p>
      </Callout>
    </Section>
  );
}

/* ====================== ATHLETE RULES ====================== */
function RulesSection() {
  return (
    <Section id="rules" num="17" eyebrow="Need to know" title="Athlete rules" sub="Unless stated in this manual, World Triathlon Rules apply. Breaking any rule results in disqualification.">
      <BulletList red items={[
        <>Swim in a <strong>wetsuit and with a lit swim buoy</strong>.</>,
        <><strong>Obey the rules of the road at all times.</strong> The route is open to traffic — stop at stop signs and yield as required.</>,
        <>Bike lights: <strong>solid white front & flashing red rear</strong> required.</>,
        <>Bike & wheel changes are <strong>not permitted unless damaged and unusable</strong> — and the race director must be informed.</>,
        <>Carry a phone on the run (recommended on the bike).</>,
        <><strong>12 m drafting zone.</strong> Outside pacing prohibited on the bike leg.</>,
        <>Bib number must always be visible on bike and run.</>,
        <><strong>No support from moving vehicles.</strong></>,
        <><strong>Headphones are NOT allowed at any time</strong> — remote terrain and wild animals mean you must stay aware of your surroundings.</>,
        <>Mandatory gear check at T1 and T2 before setting off.</>,
        <><strong>Leave no litter anywhere</strong> on the course — we race through a pristine environment.</>,
        <>Respect volunteers, locals and fellow athletes.</>,
      ]} />
    </Section>
  );
}

/* ====================== GPS TRACKING ====================== */
function GpsSection() {
  return (
    <Section id="gps" num="18" eyebrow="Need to know" title="GPS tracking" sub="Essential for tracking and safety — and for your crew and family to follow you.">
      <div className="leg-head" style={{ marginBottom: "var(--space-4)" }}>
        <span className="leg-head__ico" style={{ color: "var(--green-300)" }}><Icon name="gps" size={26} /></span>
        <span className="leg-head__t">Carry it the entire race</span>
      </div>
      <BulletList items={[
        <>You receive your tracker when checking your bike into T1 on race morning.</>,
        <>The tracker must be with you for the <strong>entirety</strong> of the race. Relay teams pass it between members.</>,
        <>You <strong>must swim with your tracker</strong>, so your swim buoy needs dry-bag capacity (essential for swim tracking and safety).</>,
        <>There is <strong>live tracking of all athletes</strong> for supporters, friends and family to follow.</>,
      ]} />
      <Callout kind="info" title="No service? You'll freeze, then catch up">
        <p>Tracking is live but requires cell service. In a dead zone your athlete will <strong>freeze</strong>; when service resumes they return to live and the missing data is filled in.</p>
      </Callout>
    </Section>
  );
}

Object.assign(window, {
  RaceMorningSection, SwimDaySection, T1Section, BikeDaySection, T2Section, RunDaySection,
  RelaySection, ImportantSection, ScheduleSection, CutoffSection, RegistrationSection,
  EquipmentSection, RulesSection, GpsSection,
});
