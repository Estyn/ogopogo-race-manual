/* global React, Section, GroupBand, Callout, Facts, BulletList, CheckList, MapFigure, LegHead, Icon */
const DS3 = window.OgopogoExtremeDesignSystem_e17ba4 || {};
const { Badge: Badge3 } = DS3;

/* ====================== SUPPORT CREW ====================== */
function SupportCrewSection() {
  return (
    <Section id="support" num="19" eyebrow="Support crew" title="Your support crew" sub="Every athlete must have a designated support crew who attends registration and is present through the entire race.">
      <Facts rows={[
        { k: "Support vehicles allowed", v: "1 only", tone: "accent" },
        { k: "At registration", v: "Required" },
        { k: "Hi-vis vest", v: "Provided" },
      ]} />
      <div className="prose stack-4" style={{ marginTop: "var(--space-5)" }}>
        <p>The support vehicle provides hydration, nutrition and clothing changes during the bike — plus morale, safety support, and a share in the experience.</p>
        <p>Be sure your athlete is completely prepared. You never know when you'll hit a delay or miss the next stop on time — have them carry <strong>more hydration and nutrition than you think they need</strong> to reach the next stop.</p>
      </div>
      <Callout kind="warn" title="Fuel up at Twin Lakes" icon="truck">
        <p>A key spot to refuel the car is the gas station at <strong>Twin Lakes</strong> (limited food too). This coincides with the section closed to Extreme & Relay support vehicles. There is <strong>no fuel or shops on the course after this spot</strong>.</p>
      </Callout>

      <div className="subhead">After T2</div>
      <div className="prose">
        <p>Once the athlete exits T2, the designated support person must <strong>remove their bike and belongings from T2 immediately</strong>. A support runner can be someone other than the designated supporter; running the first 23 km requires a signed waiver. After 23 km anyone can run, but <strong>only one support runner at a time</strong>.</p>
      </div>

      <div className="subhead">At least one crew member must</div>
      <CheckList items={[
        "Communicate in English and keep their phone on them at all times during race weekend.",
        "Read and understand all safety and race instructions before race day.",
        "Be a confident, calm, competent driver — roads are windy, narrow and fatigue is a factor.",
        "Receive and respond to text updates from Race HQ during the race.",
        "Provide basic athlete support — nutrition, clothing changes, gear swaps, motivation.",
      ]} />
    </Section>
  );
}

/* ====================== SUPPORT VEHICLE RULES ====================== */
function SupportVehicleSection() {
  return (
    <Section id="vehicle" num="20" eyebrow="Support crew" title="Support vehicle rules">
      <BulletList red items={[
        <>Support stickers <strong>must be on front and rear windshields</strong> (without impeding the driver's vision).</>,
        <>When parked to support, the car must have <strong>all four wheels off the road</strong> and hazard lights on.</>,
        <>All support and communication must be from <strong>outside</strong> the car — never from a moving vehicle.</>,
        <>While outside, the designated supporter must wear their <strong>hi-vis bib</strong> (provided).</>,
        <>Whether in your vehicle or on foot, stay aware of riders and cars on the course.</>,
      ]} />
      <Callout kind="warn" title="Services & fuel" icon="truck">
        <p>There are services at <strong>Osoyoos, Keremeos and Twin Lakes</strong>. After Twin Lakes there are no services — refuel there.</p>
      </Callout>
    </Section>
  );
}

/* ====================== WHITE LAKE ROAD ====================== */
function WhiteLakeSection() {
  return (
    <Section id="whitelake" num="21" eyebrow="Support crew" title="White Lake Road" sub="The out-and-back section has special rules for support vehicles — narrow roads and a fast descent.">
      <MapFigure src="assets/image12.png" alt="White Lake Road out-and-back, between Twin Lakes and Highway 3A" caption="White Lake Road — Twin Lakes to Hwy 3A junction" />
      <div className="panel panel--red">
        <h3 className="panel__title">Extreme & Relay</h3>
        <div className="prose"><p><strong>Not allowed on White Lake Road.</strong> Support vehicles must wait at the <strong>top of White Lake Road</strong> for their athletes.</p></div>
      </div>
      <div className="panel">
        <h3 className="panel__title">Ogopogo 3500</h3>
        <div className="prose"><p>Allowed on White Lake Road, but <strong>not allowed to stop</strong>. Once your athlete turns onto it, proceed to the junction with <strong>Highway 3A</strong> and wait there.</p></div>
      </div>
      <Callout kind="note" title="Last fuel" icon="truck">
        <p>The final gas station is at the Hwy 3A junction — a perfect chance to refuel and grab food and drinks.</p>
      </Callout>
    </Section>
  );
}

/* ====================== SAFETY ====================== */
function SafetySection() {
  return (
    <Section id="safety" num="22" eyebrow="Safety" title="Safety & medical" sub="Our number one concern is the safety of athletes, supporters and volunteers.">
      <Callout kind="danger" title="In an emergency" icon="phone">
        <p>Call <strong>911</strong> for emergencies, then notify <strong>Race HQ</strong> immediately after. Support crews are first responders in many situations on this remote course.</p>
      </Callout>
      <BulletList items={[
        <>The health and safety crew will be on course but <strong>cannot be everywhere at once</strong>.</>,
        <>Race marshals and medical staff have <strong>full authority to remove any athlete</strong> if they believe their health is at risk.</>,
        <><strong>Mountain weather changes extremely quickly</strong> — be prepared.</>,
      ]} />
    </Section>
  );
}

/* ====================== WILDLIFE ====================== */
function WildlifeSection() {
  return (
    <Section id="wildlife" num="23" eyebrow="Safety" title="Nature & wildlife" sub="We race through a stunning natural environment shared with both domestic and wild animals.">
      <div className="wlife">
        <div className="wlife__card">
          <span className="wlife__where">On the bike course</span>
          <p>It's not uncommon to see <strong>black bears</strong>. They keep to themselves — treat them with respect and give them space.</p>
        </div>
        <div className="wlife__card">
          <span className="wlife__where">On the final climb</span>
          <p>You may encounter <strong>wild horses and cattle</strong>. They are not a problem — pass carefully.</p>
        </div>
        <div className="wlife__card">
          <span className="wlife__where">On the run course</span>
          <p>Wild and remote. Though unlikely, you could encounter <strong>moose, bear, snakes, cougar, elk and deer</strong>. Stay aware of your surroundings.</p>
        </div>
      </div>
      <Callout kind="note" title="Bear spray & leave no trace" icon="leaf">
        <p>You may consider carrying <strong>bear spray</strong> on the run, but it is not required. Go beyond leave-no-trace: if you can pick up litter or clear a path, take the opportunity. Let's leave these areas better than we found them.</p>
      </Callout>
    </Section>
  );
}

/* ====================== AWARDS ====================== */
function AwardsSection() {
  return (
    <Section id="awards" num="24" eyebrow="Info" title="Awards event" sub="Monday, Sep 6 · 10:30 AM – 12:00 PM · venue TBC.">
      <CheckList items={[
        "Awards for 1st–3rd overall, men's and women's categories.",
        "No age-group awards.",
        "Relay categories and awards determined once entries are confirmed.",
        "Finisher t-shirts handed out at the awards event.",
      ]} />
    </Section>
  );
}

/* ====================== WAIVERS ====================== */
function WaiversSection() {
  return (
    <Section id="waivers" num="25" eyebrow="Info" title="Waivers" sub="Athletes and supporters participate at their own risk and sign waivers at registration.">
      <div className="panel panel--green">
        <h3 className="panel__title">Athlete waiver</h3>
        <CheckList items={[
          "Participation at own risk.",
          "Have read and understood the race manual and briefing.",
          "Acknowledge terrain, weather and remoteness risks.",
          "Equipment must be race-ready.",
          "Organisers not liable for injuries or loss.",
        ]} />
      </div>
      <div className="panel panel--green">
        <h3 className="panel__title">Support-crew waiver</h3>
        <CheckList items={[
          "Have read and understood the race manual and briefing.",
          "Must follow race & road rules.",
          "Acknowledge safety responsibilities.",
          "Carry phone and comply with Race HQ.",
          "Participation at own risk for the optional run section.",
        ]} />
      </div>
    </Section>
  );
}

/* ====================== TRAVEL ====================== */
function TravelSection() {
  return (
    <Section id="travel" num="26" eyebrow="Info" title="Travel & accommodation" sub="Based in Penticton; the course finishes at Apex Resort, a 40-minute drive away.">
      <div className="subhead" style={{ marginTop: 0 }}>By air</div>
      <Facts rows={[
        { k: "Penticton Airport (YYF)", v: "Confirm bike-bag service" },
        { k: "Kelowna Intl (YLW)", v: "1 hr drive" },
        { k: "Vancouver Intl (YVR)", v: "5 hr drive" },
        { k: "Calgary Intl (YYC)", v: "8 hr drive" },
      ]} />
      <div className="subhead">Accommodation</div>
      <BulletList items={[
        <>Hotel partner <span className="tbc">to be confirmed</span>.</>,
        <>Hotels, motels and campgrounds — <strong>book early</strong>, it's a long weekend.</>,
        <>Apex Mountain has options if you want to stay after the race, but facilities are limited and no restaurants are open.</>,
      ]} />
    </Section>
  );
}

/* ====================== SOCIAL ====================== */
function SocialSection() {
  return (
    <Section id="social" num="27" eyebrow="Info" title="Photos & social media" sub="Share your journey.">
      <Facts rows={[
        { k: "Instagram", v: "@ogopogoextreme", tone: "green" },
        { k: "Facebook", v: "Ogopogo Extreme Triathlon" },
        { k: "Hashtags", v: "#OgopogoExtreme #Ogopogo3500", tone: "green" },
      ]} />
      <Callout kind="note" title="Race-day photography" icon="camera">
        <p>We hope to have a race photographer on site and will share photos after the race. We'd also be grateful if you share any photos you take throughout the day with us.</p>
      </Callout>
    </Section>
  );
}

/* ====================== PARTNERS ====================== */
const PARTNERS = [
  "Swagman", "Peach City Runners", "Brooklyn Pizza", "South Okanagan Ski Patrol",
  "Penticton Search & Rescue", "Hoodoo Adventures", "Apex Mountain Ski Resort",
  "Nickel Plate Nordic Centre", "Tratto", "Penticton Triathlon Club",
];

function PartnersSection() {
  return (
    <Section id="partners" num="28" eyebrow="Info" title="Partners" sub="A community-focused race. Without our local partners, this event would not be possible.">
      <div className="prose" style={{ marginBottom: "var(--space-5)" }}>
        <p>Whether launching the event, providing athlete discounts, helping with key race logistics, or hosting registration and the awards — their support makes this the best and most memorable event possible. The one thing they all share is a passion for extreme challenges.</p>
      </div>
      <div className="partners">
        {PARTNERS.map((p) => <div className="partners__item" key={p}>{p}</div>)}
      </div>
    </Section>
  );
}

/* ====================== EMERGENCY ====================== */
function EmergencySection() {
  return (
    <Section id="emergency" num="29" eyebrow="Safety" title="Emergency contacts">
      <a className="ecall" href="tel:911" style={{ maxWidth: 380 }}>
        <span className="ecall__big">911</span>
        <span className="ecall__sub">Life-threatening — call first</span>
      </a>
      <div style={{ marginTop: "var(--space-4)" }}>
        <Facts rows={[
          { k: "Race Director", v: "Richie Sheldon" },
          { k: "Race HQ", v: "ogopogoextremetri@gmail.com", tone: "green" },
        ]} />
      </div>
      <Callout kind="danger" title="Always call 911 first" icon="phone">
        <p>Call 911 for any emergency, then notify Race HQ immediately after. On this remote course, support crews are first responders in many situations.</p>
      </Callout>
    </Section>
  );
}

/* ====================== FINAL WORD ====================== */
function FinalWordSection() {
  return (
    <section className="section finalword" id="final" data-screen-label="Final word">
      <div className="finalword__bg"><img src="assets/image13.jpeg" alt="Sunset over Okanagan Lake" /></div>
      <div className="finalword__inner">
        <div className="sh__eyebrow" style={{ justifyContent: "center" }}><span className="n">30</span><span>·</span><span>Final word</span></div>
        <h2 className="finalword__title">Conquer the<br/>Ogopogo</h2>
        <p className="finalword__body">The Ogopogo Extreme Triathlon is a high-risk, high-reward challenge. It demands respect for the land, respect for safety, and respect for your limits. With the support of your crew, determination and smart preparation — you can conquer the Ogopogo.</p>
        <img className="finalword__mark" src="assets/logo-mark.png" alt="" />
        <p className="finalword__sign">Face the legend. Three races, one valley, 19 hours.</p>
      </div>
    </section>
  );
}

Object.assign(window, {
  SupportCrewSection, SupportVehicleSection, WhiteLakeSection, SafetySection, WildlifeSection,
  AwardsSection, WaiversSection, TravelSection, SocialSection, PartnersSection, EmergencySection, FinalWordSection,
});
