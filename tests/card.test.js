import { test, before } from "node:test";
import assert from "node:assert/strict";
import { Window } from "happy-dom";

let mod;
const win = new Window();

before(async () => {
  for (const key of ["HTMLElement", "customElements", "document", "CustomEvent"]) {
    globalThis[key] = win[key];
  }
  globalThis.window = win;
  mod = await import("../eduskunta-card.js");
});

const reg = (entity_id, translation_key, device_id) => ({
  entity_id,
  translation_key,
  platform: "eduskunta",
  device_id,
});

function hassFixture({ ballot = "no", deviated = true, close = "on" } = {}) {
  return {
    language: "fi",
    locale: { language: "fi" },
    devices: { mp: { name: "Marko Kilpi" }, ch: { name: "Eduskunta" } },
    entities: {
      "sensor.kilpi_latest": reg("sensor.kilpi_latest", "latest_ballot", "mp"),
      "sensor.kilpi_group": reg("sensor.kilpi_group", "parliamentary_group", "mp"),
      "sensor.kilpi_att": reg("sensor.kilpi_att", "attendance_12m", "mp"),
      "sensor.kilpi_term": reg("sensor.kilpi_term", "attendance_term", "mp"),
      "sensor.kilpi_dev": reg("sensor.kilpi_dev", "party_line_deviation", "mp"),
      "sensor.ek_latest": reg("sensor.ek_latest", "latest_vote", "ch"),
      "binary_sensor.ek_close": reg("binary_sensor.ek_close", "close_vote", "ch"),
      "sensor.other": { entity_id: "sensor.other", platform: "met", device_id: "x" },
    },
    states: {
      "sensor.kilpi_latest": {
        state: ballot,
        attributes: {
          item: "Hallituksen esitys kalastuslain muuttamisesta",
          title: "Lakiehdotuksen hyväksyminen JAA / hylkääminen EI",
          start: "2026-12-15T10:31:42+02:00",
          result: "123–64",
          matter: "HE 280/2026 vp",
          deviated,
        },
      },
      "sensor.kilpi_group": {
        state: "Kansallisen kokoomuksen eduskuntaryhmä",
        attributes: {
          electoral_district: "Savo-Karjalan vaalipiiri",
          profile_url: "https://www.eduskunta.fi/kansanedustajat-ja-toimielimet/kansanedustajat/1432",
          email: "marko.kilpi@eduskunta.fi",
          last_name: "Kilpi",
          committees: [{ name: "Valtiovarainvaliokunta", role: "Jäsen" }],
        },
      },
      "sensor.kilpi_att": { state: "91.5", attributes: { chamber_average: 88.2, history_complete: true } },
      "sensor.kilpi_term": {
        state: "66.0",
        attributes: { yes_share: 44.6, no_share: 19.7, blank_share: 1.7, absent_share: 34.0 },
      },
      "sensor.kilpi_dev": { state: "2.5", attributes: {} },
      "sensor.ek_latest": {
        state: "123–64",
        attributes: {
          item: "Kalastuslaki",
          yes: 123,
          no: 64,
          blank: 0,
          absent: 12,
          margin: 59,
          groups: { kok: { name: "Kokoomus", majority: "yes" }, sd: { name: "SDP", majority: "no" } },
          matter: "HE 280/2026 vp",
          recent: [
            { vote_id: "2026-133-40", title: "Edellinen", result: "100–80", matter_url: "https://www.eduskunta.fi/asiat-ja-aanestykset/valtiopaivaasiat/HE%2079%2F2026%20vp" },
          ],
        },
      },
      "binary_sensor.ek_close": { state: close, attributes: {} },
    },
  };
}

test("findDevices separates chamber and members", () => {
  const found = mod.findDevices(hassFixture());
  assert.equal(found.chamber, "ch");
  assert.deepEqual(found.members, ["mp"]);
});

test("discover maps translation keys", () => {
  const ents = mod.discover(hassFixture(), "mp");
  assert.equal(ents.latest_ballot, "sensor.kilpi_latest");
  assert.equal(ents.sensor, undefined);
});

test("language falls back to English", () => {
  assert.equal(mod.lang({ language: "de" }), "en");
  assert.equal(mod.t("fi", "chamber_avg", { v: 88 }), "ka. 88 %");
});

test("member card shows ballot, deviation and committees", () => {
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = hassFixture();
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Marko Kilpi/);
  assert.match(html, />Ei</);
  assert.match(html, /Omaa ryhmää vastaan/);
  assert.match(html, /Valtiovarainvaliokunta/);
  assert.match(html, /ka\. 88.2 %/);
});

test("member card with group", () => {
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({ device_id: "mp", show_committees: false });
  card.hass = hassFixture({ ballot: "yes", deviated: false });
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Ryhmän mukana/);
  assert.doesNotMatch(html, /Valtiovarainvaliokunta/);
});

test("chamber card shows result, close vote and groups", () => {
  const card = document.createElement("eduskunta-chamber-card");
  card.setConfig({});
  card.hass = hassFixture();
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /123 – 64/);
  assert.match(html, /Tiukka äänestys/);
  assert.match(html, />kok</);
  assert.match(html, /Edellinen/);
});

test("member card without devices explains what to do", () => {
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = { language: "en", entities: {}, states: {} };
  assert.match(card.shadowRoot.innerHTML, /No Eduskunta member found/);
});

test("escapes text from attributes", () => {
  const hass = hassFixture();
  hass.states["sensor.kilpi_latest"].attributes.item = "<img src=x onerror=alert(1)>";
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = hass;
  assert.doesNotMatch(card.shadowRoot.innerHTML, /<img/);
});

test("titles link to eduskunta.fi", () => {
  const member = document.createElement("eduskunta-member-card");
  member.setConfig({});
  member.hass = hassFixture();
  const m = member.shadowRoot.innerHTML;
  assert.match(m, /href="https:\/\/www\.eduskunta\.fi\/asiat-ja-aanestykset\/valtiopaivaasiat\/HE%20280%2F2026%20vp"/);
  assert.match(m, /href="https:\/\/www\.eduskunta\.fi\/kansanedustajat-ja-toimielimet\/kansanedustajat\/1432"[^>]*>Marko Kilpi</);
  assert.match(m, /target="_blank" rel="noopener noreferrer"/);

  const chamber = document.createElement("eduskunta-chamber-card");
  chamber.setConfig({});
  chamber.hass = hassFixture();
  const c = chamber.shadowRoot.innerHTML;
  assert.match(c, /HE%20280%2F2026%20vp"[^>]*>Kalastuslaki</);
  assert.match(c, /HE%2079%2F2026%20vp"[^>]*>Edellinen</);
});

test("link refuses non-https urls", () => {
  assert.equal(mod.link("x", "javascript:alert(1)"), "x");
  assert.equal(mod.matterUrl({ matter: "RP 1/2026 rd" }), null);
});

test("mailto has address, vote as subject and greeting", () => {
  const hass = hassFixture();
  const url = mod.mailto(
    "fi",
    hass.states["sensor.kilpi_group"].attributes,
    hass.states["sensor.kilpi_latest"].attributes,
  );
  assert.ok(url.startsWith("mailto:marko.kilpi@eduskunta.fi?subject="));
  const q = new URLSearchParams(url.split("?")[1]);
  assert.equal(q.get("subject"), "Hallituksen esitys kalastuslain muuttamisesta (HE 280/2026 vp)");
  assert.equal(q.get("body"), "Hei,\r\n\r\n\r\nHyvä kansanedustaja Kilpi, halusin kysyä sinulta...");
  assert.equal(mod.mailto("fi", {}, {}), null);
  assert.equal(mod.mailto("fi", { email: "x@y.fi?cc=z@w" }, {}), null);
  const sv = new URLSearchParams(mod.mailto("sv", { email: "a@b.fi", last_name: "Ek" }, {}).split("?")[1]);
  assert.equal(sv.get("subject"), null);
  assert.match(sv.get("body"), /^Hej,/);
});

test("member card shows the email button", () => {
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = hassFixture();
  assert.match(card.shadowRoot.innerHTML, /class="mail" href="mailto:marko\.kilpi@eduskunta\.fi\?subject=/);
  assert.match(card.shadowRoot.innerHTML, /Kysy sähköpostilla/);
  card.setConfig({ show_email: false });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /mailto:/);
});

const ISO = "2026-12-15T10:31:00+02:00";
const loc = (locale, country = "FI") => ({ locale: { time_zone: "server", ...locale }, config: { country, time_zone: "Europe/Helsinki" } });

test("dates follow the home country, not just the language", () => {
  assert.equal(mod.formatDateTime(loc({ language: "fi", date_format: "language" }), ISO), "15.12.2026 10.31");
  assert.equal(mod.formatDateTime(loc({ language: "en", date_format: "language" }), ISO), "15.12.2026 10.31");
  assert.match(mod.formatDateTime(loc({ language: "sv", date_format: "language" }), ISO), /^15\.12\.2026/);
  assert.match(mod.formatDateTime(loc({ language: "en", date_format: "language" }, "US"), ISO), /^12\/15\/2026/);
});

test("profile date and time format settings win", () => {
  assert.match(mod.formatDateTime(loc({ language: "fi", date_format: "YMD" }), ISO), /^2026\.12\.15/);
  assert.match(mod.formatDateTime(loc({ language: "fi", date_format: "MDY" }), ISO), /^12\.15\.2026/);
  assert.match(mod.formatDateTime(loc({ language: "en", date_format: "DMY" }, "US"), ISO), /^15\/12\/2026/);
  assert.match(mod.formatDateTime(loc({ language: "en", time_format: "12" }, "US"), ISO), /10:31\s?AM$/);
});

test("numbers follow number format", () => {
  assert.equal(mod.pct(loc({ language: "en", number_format: "language" }), 93.94), "93,9 %");
  assert.equal(mod.pct(loc({ language: "fi", number_format: "comma_decimal" }), 93.94), "93.9 %");
  assert.equal(mod.pct(loc({ language: "fi" }), null), "–");
});

const breakState = (attrs, state = "on") => ({ state, attributes: attrs });
const fiHass = loc({ language: "fi", date_format: "language", time_format: "language" });

test("break chip names the break, its dates and days left", () => {
  const chips = mod.sessionChips("fi", fiHass, breakState({
    break_type: "christmas", break_start: "2026-12-18", break_end: "2027-02-01", days_left: 46,
    next_session: "2027-02-02", next_session_estimated: true,
  }));
  assert.equal(chips[0].text, "Joulutauko 18.12.2026–1.2.2027 · vielä 46 pv");
  assert.equal(chips[0].cls, "break");
  assert.equal(chips[1].text, "Seuraava täysistunto 2.2.2027 (arvio)");
});

test("session chips while sitting", () => {
  const today = mod.sessionChips("fi", fiHass, breakState({ sitting_today: true, next_session_time: "10:00" }, "off"));
  assert.equal(today[0].text, "Täysistunto tänään klo 10.00");
  const later = mod.sessionChips("en", loc({ language: "en" }), breakState({ next_session: "2026-12-18", next_session_time: "10:00" }, "off"));
  assert.equal(later[0].text, "In session");
  assert.equal(later[1].text, "Next plenary 18.12.2026 at 10.00");
  assert.deepEqual(mod.sessionChips("fi", fiHass, { state: "unavailable", attributes: {} }), []);
});

test("chamber card shows the session status", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.eduskunta_break"] = reg("binary_sensor.eduskunta_break", "session_break", "ch");
  hass.states["binary_sensor.eduskunta_break"] = breakState({ break_type: "summer", break_start: "2026-07-22", break_end: "2026-08-31", days_left: 30 });
  hass.config = { country: "FI" };
  const card = document.createElement("eduskunta-chamber-card");
  card.setConfig({});
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Kesätauko 22\.7\.2026–31\.8\.2026 · vielä 30 pv/);
  card.setConfig({ show_session: false });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /Kesätauko 22/);
});

test("roll call chips show the absence reason", () => {
  const st = (state, attrs = {}) => ({ state, attributes: { date: "2026-12-16", roll_calls: 20, count_absent_duty: 2, count_absent_personal: 1, ...attrs } });
  const away = mod.rollCallChips("fi", fiHass, st("absent_duty"));
  assert.equal(away[0].text, "Poissa 16.12.2026 · eduskuntatehtävä");
  assert.equal(away[0].cls, "break");
  assert.equal(away[1].text, "Poissa 3/20 istunnosta");
  assert.equal(mod.rollCallChips("fi", fiHass, st("late", { arrived: "10.15" }))[0].text, "Saapui 16.12.2026 klo 10.15");
  assert.equal(mod.rollCallChips("sv", fiHass, st("present"))[0].cls, "ok");
  assert.deepEqual(mod.rollCallChips("fi", fiHass, { state: "unknown", attributes: {} }), []);
});

test("member card shows the roll call", () => {
  const hass = hassFixture();
  hass.entities["sensor.kilpi_rc"] = reg("sensor.kilpi_rc", "roll_call", "mp");
  hass.states["sensor.kilpi_rc"] = { state: "absent_personal", attributes: { date: "2026-12-16", roll_calls: 20, count_absent_personal: 1 } };
  hass.config = { country: "FI" };
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /Poissa 16\.12\.2026 · henkilökohtainen syy/);
});

test("member card shows the photo unless turned off", () => {
  assert.equal(mod.photoUrl({ member_id: "1432" }), "https://www.eduskunta.fi/api/memberImages/1432/jpg");
  assert.equal(mod.photoUrl({ photo_url: "javascript:alert(1)" }), "");
  const hass = hassFixture();
  hass.states["sensor.kilpi_group"].attributes.photo_url = "https://www.eduskunta.fi/api/memberImages/1432/jpg";
  const card = document.createElement("eduskunta-member-card");
  card.setConfig({});
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /<img class="photo" src="https:\/\/www\.eduskunta\.fi\/api\/memberImages\/1432\/jpg"/);
  card.setConfig({ show_photo: false });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="photo"/);
});

test("interests section lists declarations and gifts", () => {
  const html = mod.interestsSection("fi", fiHass, {
    state: "2",
    attributes: {
      year: "2025",
      interests: [{ heading: "Hallinto- ja luottamustehtävät", items: ["Esimerkki Oy, hallituksen jäsen", "<b>x</b>"] }],
      income: [],
      gifts: [{ giver: "Esimerkkiyhdistys", description: "Seminaari", value: 1195, year: "2026" }],
      source_url: "https://www.eduskunta.fi/kansanedustajat-ja-toimielimet/kansanedustajat/1",
    },
  });
  assert.match(html, /<details class="more" data-key="interests">/);
  assert.match(html, /Sidonnaisuudet 2025/);
  assert.match(html, /Esimerkki Oy, hallituksen jäsen/);
  assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
  assert.match(html, /Esimerkkiyhdistys – Seminaari · 1\s195 € · 2026/);
});

test("funding section shows totals and donors, or that nothing was declared", () => {
  const html = mod.fundingSection("fi", fiHass, {
    state: "22278.92",
    attributes: {
      election: 2023, declared: true, total_costs: 22278.92, total_funding: 22278.92, own_funds: 4822.92, party: null,
      donors: [{ name: "Liisa Lahjoittaja", amount: 7480, source: "private_persons" }],
      source_url: "https://www.vaalirahoitusvalvonta.fi/x",
    },
  }, true);
  assert.match(html, /<details class="more" data-key="funding" open>/);
  assert.match(html, /Vaalirahoitus 2023 <span class="count">kulut 22\s279 €/);
  assert.match(html, /Omat varat<\/div><div class="r">4\s823 €/);
  assert.doesNotMatch(html, />Puolue</);
  assert.match(html, /Liisa Lahjoittaja <span class="sub">Yksityishenkilöt/);
  const none = mod.fundingSection("en", fiHass, { state: "unknown", attributes: { election: 2023, declared: false } });
  assert.match(none, /No campaign funding disclosure for the 2023 election/);
});

test("lobbying section lists contacts with local dates, or says there were none", () => {
  const html = mod.lobbyingSection("fi", fiHass, {
    state: "12",
    attributes: {
      term_start: "2026-01-01", term_end: "2026-06-30", organisation_count: 2,
      organisations: [{ name: "Esimerkkiyhdistys ry", count: 8 }, { name: "Malliyhtiö Oy", count: 4 }],
      contacts: [
        { organisation: "Malliyhtiö Oy", topic: "Liikenneverkon rahoitus", project: null, methods: ["meeting", "phone"], reported: "2026-08-28", url: "https://www.avoimuusrekisteri.fi/x" },
        { organisation: "Esimerkkiyhdistys ry", topic: "Hallituksen esitys", project: "VM1:00/2026", methods: ["mail"], reported: "2026-08-20", url: null },
      ],
      previous_terms: [{ term_start: "2025-07-01", term_end: "2025-12-31", count: 5 }],
      source_url: "https://www.avoimuusrekisteri.fi/ilmoitukset/toimintailmoitukset",
    },
  });
  assert.match(html, /<details class="more" data-key="lobbying">/);
  assert.match(html, /Lobbausyhteydenotot <span class="count">12 · 2 tahoa · 1\.1\.2026–30\.6\.2026/);
  assert.match(html, /<a [^>]*href="https:\/\/www\.avoimuusrekisteri\.fi\/x"[^>]*>Malliyhtiö Oy<\/a> – Liikenneverkon rahoitus/);
  assert.match(html, /tapaaminen, puhelin · ilmoitettu 28\.8\.2026/);
  assert.match(html, /Esimerkkiyhdistys ry – VM1:00\/2026 Hallituksen esitys/);
  assert.match(html, /\+10 muuta/);
  assert.match(html, /Edellinen kausi 1\.7\.2025–31\.12\.2025: 5/);
  const none = mod.lobbyingSection("en", fiHass, { state: "0", attributes: { term_start: "2026-01-01", term_end: "2026-06-30", contacts: [] } });
  assert.match(none, /No lobbying contacts naming this member in 1\.1\.2026–30\.6\.2026/);
  assert.equal(mod.lobbyingSection("fi", fiHass, { state: "unknown", attributes: {} }), "");
});

test("background section shows profile facts and links", () => {
  const html = mod.backgroundSection("fi", fiHass, {
    state: "57",
    attributes: {
      birth_date: "1969-05-19", birth_year: 1969, birthplace: "Rovaniemi", home_municipality: "Kuopio", profession: "poliisi, kirjailija",
      education: [{ name: "Poliisin ammattitutkinto", institution: null, year: null }],
      career: [{ position: "Mediafactory, toimitusjohtaja", period: "2010–2019" }],
      website: "https://www.example.fi/", wikipedia_url: "https://fi.wikipedia.org/wiki/X",
      social: [{ platform: "instagram", handle: "x", url: "https://www.instagram.com/x/" }, { platform: "x", handle: "y", url: "javascript:alert(1)" }],
      profile_url: "https://www.eduskunta.fi/x", wikidata_url: "https://www.wikidata.org/wiki/Q1",
    },
  });
  assert.match(html, /data-key="background"/);
  assert.match(html, /Tausta <span class="count">57 v · Rovaniemi/);
  assert.match(html, /Syntynyt<\/div><div>19\.5\.1969, Rovaniemi/);
  assert.match(html, /Poliisin ammattitutkinto/);
  assert.match(html, /Mediafactory, toimitusjohtaja <span class="sub">2010–2019/);
  assert.match(html, />Kotisivu<\/a>/);
  assert.match(html, />Instagram<\/a>/);
  assert.doesNotMatch(html, /javascript:/);
  assert.match(html, />Wikidata<\/a>/);
  const bare = mod.backgroundSection("en", fiHass, { state: "unknown", attributes: { birth_year: 1980, profile_url: "https://www.eduskunta.fi/x" } });
  assert.match(bare, /Born<\/div><div>1980/);
  assert.doesNotMatch(bare, /years/);
});

test("speeches section lists the newest speeches with local times", () => {
  const html = mod.speechesSection("fi", fiHass, {
    state: "153",
    attributes: {
      last_12_months: 40,
      speeches: [{ start: "2026-12-17T10:07:11+00:00", type: "Vastauspuheenvuoro", title: "Pääluokka 30", matter: "HE 175/2026 vp", matter_url: "https://www.eduskunta.fi/x", excerpt: "Arvoisa puhemies! <b>Testi</b>" }],
    },
  });
  assert.match(html, /data-key="speeches"/);
  assert.match(html, /Puheenvuorot <span class="count">153 · 12 kk: 40/);
  assert.match(html, /17\.12\.2026 12\.07 · Vastauspuheenvuoro/);
  assert.match(html, />Pääluokka 30<\/a>/);
  assert.match(html, /class="quote">Arvoisa puhemies! &lt;b&gt;Testi/);
  const none = mod.speechesSection("en", fiHass, { state: "0", attributes: { speeches: [] } });
  assert.match(none, /None this term/);
});

test("initiatives section counts kinds and lists the newest", () => {
  const html = mod.initiativesSection("fi", fiHass, {
    state: "32",
    attributes: {
      written_questions: 19, law_initiatives: 6, action_initiatives: 6, budget_initiatives: 1, debate_initiatives: 0, other: 0, answered_questions: 19,
      latest: [{ id: "LA 56/2026 vp", title: "Lakialoite esimerkistä", date: "2026-12-07", status: "Käsittelyssä", decision: null, cosigners: 1, url: "https://www.eduskunta.fi/la" }],
    },
  });
  assert.match(html, /Aloitteet ja kysymykset <span class="count">32/);
  assert.match(html, /Kirjalliset kysymykset <span class="sub">19 vastattu<\/span><\/div><div class="r">19/);
  assert.doesNotMatch(html, /Keskustelualoitteet/);
  assert.match(html, />LA 56\/2026 vp<\/a> Lakialoite esimerkistä/);
  assert.match(html, /7\.12\.2026 · Käsittelyssä · \+1 allekirjoittajaa/);
});

test("chamber sections: agenda, committee meetings and top speakers", () => {
  const agenda = mod.agendaSection("fi", fiHass, {
    state: "5",
    attributes: { agenda: "PJ 136/2026 vp", date: "2026-12-18", time: "10:00", url: "https://www.eduskunta.fi/pj",
      items: [{ number: "4", title: "Hallituksen esitys esimerkkilaiksi", matter: "HE 236/2026 vp", matter_url: "https://www.eduskunta.fi/he", stage: "Toinen käsittely" }] },
  });
  assert.match(agenda, /Täysistunnon esityslista <span class="count">18\.12\.2026 10\.00 · 5/);
  assert.match(agenda, /4\. <a [^>]*>Hallituksen esitys esimerkkilaiksi<\/a>/);
  assert.match(agenda, /HE 236\/2026 vp · Toinen käsittely/);
  assert.match(agenda, /\+4 muuta asiaa/);

  const meetings = mod.committeesSection("fi", fiHass, {
    state: "2",
    attributes: { meetings: [
      { body: "Valtiovarainvaliokunta", date: "2027-01-12", time: "12:00", url: "https://www.eduskunta.fi/v", item_count: 3, items: [{ matter: "E 74/2026 vp" }], followed_members: ["Matti Meikäläinen"] },
      { body: "Lakivaliokunta", date: "2027-01-12", time: "10:00", url: null, item_count: 0, items: [], followed_members: [] },
    ] },
  });
  assert.match(meetings, /Valiokuntien kokoukset <span class="count">2 seuraavan 2 viikon aikana ★/);
  assert.match(meetings, /<li class="mine">.*12\.1\.2027 12\.00/);
  assert.match(meetings, /Seuraamasi: Matti Meikäläinen/);
  assert.match(meetings, /E 74\/2026 vp \+2 muuta asiaa/);

  const speakers = mod.speakersSection("fi", fiHass, {
    state: "2478",
    attributes: { speakers: [{ member_id: "1", name: "Maija Malli", group: "kok", count: 184, followed: true }, { member_id: "2", name: "Teppo Testaaja", group: "sd", count: 9, followed: false }] },
  });
  assert.match(speakers, /Aktiivisimmat puhujat <span class="count">2\s478 puheenvuoroa 30 päivässä/);
  assert.match(speakers, /<div class="strong">1\. <a [^>]*>Maija Malli<\/a> <span class="sub">kok/);
  assert.match(speakers, /<div class="">2\. /);
  assert.equal(mod.committeesSection("fi", fiHass, { state: "0", attributes: { meetings: [] } }).includes("Ei valiokuntien kokouksia"), true);
});

const LIVE_URL = "https://verkkolahetys.eduskunta.fi/fi/taysistunnot/taysistunto-135-2026";
const liveState = (state = "on") => ({
  state,
  attributes: state === "on"
    ? {
        title: "Täysistunto 17.12.2026 klo 10", channel: "plenary", start: "2026-12-17T08:00:00+00:00", url: LIVE_URL,
        live: [{ title: "Täysistunto", channel: "plenary", url: LIVE_URL }],
        next: { title: "Täysistunto 18.12.2026 klo 10", start: "2026-12-18T08:00:00+00:00", url: LIVE_URL.replace("135", "136") },
      }
    : { live: [], next: { title: "Täysistunto 18.12.2026 klo 10", start: "2026-12-18T08:00:00+00:00", url: LIVE_URL.replace("135", "136") } },
});
const hkiHass = loc({ language: "fi", date_format: "language", time_format: "language", time_zone: "server" });
hkiHass.config = { time_zone: "Europe/Helsinki" };

test("live banner shows a LIVE badge, the session and a Watch button", () => {
  const html = mod.liveBanner("fi", hkiHass, liveState(), "binary_sensor.live");
  assert.match(html, /class="live-badge"><span class="pulse"><\/span>SUORA/);
  assert.match(html, /Täysistunto 17\.12\.2026 klo 10/);
  assert.match(html, /class="sub">alkoi 10\.00</);
  assert.match(html, new RegExp(`href="${LIVE_URL}" target="_blank"[^>]*>▶ Katso`));
  assert.doesNotMatch(html, /muuta suoraa/);
});

test("live banner shows the next broadcast when off air", () => {
  const html = mod.liveBanner("fi", hkiHass, liveState("off"));
  assert.match(html, /Seuraava suora lähetys 18\.12\.2026 10\.00/);
  assert.match(html, /taysistunto-136-2026/);
  assert.equal(mod.liveBanner("fi", hkiHass, { state: "unavailable", attributes: {} }), "");
  assert.equal(mod.liveBanner("fi", hkiHass, { state: "off", attributes: { live: [], next: null } }), "");
});

test("member card gets a LIVE chip only while a plenary is on air", () => {
  assert.match(mod.liveChip("sv", liveState()), /DIREKT · Plenum ▶/);
  assert.equal(mod.liveChip("fi", liveState("off")), "");
  const hearing = { state: "on", attributes: { channel: "committee", url: LIVE_URL, live: [{ channel: "committee", url: LIVE_URL }] } };
  assert.equal(mod.liveChip("fi", hearing), "");
});

test("chamber card renders the live banner", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  hass.states["binary_sensor.ek_live"] = liveState();
  const card = document.createElement("eduskunta-chamber-card");
  card.setConfig({});
  card.hass = hass;
  assert.ok(card.shadowRoot.innerHTML.includes('class="live"'));
  card.setConfig({ show_live: false });
  card.hass = hass;
  assert.ok(!card.shadowRoot.innerHTML.includes('class="live"'));
});

test("countdown to the next broadcast", () => {
  const now = new Date("2026-12-17T20:00:00Z");
  assert.equal(mod.countdown("fi", "2026-12-17T20:03:00Z", now), "alkaa pian");
  assert.equal(mod.countdown("fi", "2026-12-17T20:40:00Z", now), "40 min kuluttua");
  assert.equal(mod.countdown("fi", "2026-12-18T08:00:00Z", now), "12 t 0 min kuluttua");
  assert.equal(mod.countdown("en", "2026-12-19T08:00:00Z", now), "in 2 days");
  assert.equal(mod.countdown("sv", "2026-12-18T20:00:00Z", now), "i morgon");
});

test("TV model: live, next and off air", () => {
  const live = mod.tvModel("fi", hkiHass, { state: "on", attributes: { ...liveState().attributes, stream_url: "https://x.videosync.fi/a/playlist.m3u8", image: "https://cdn.videosync.fi/i.jpg" } });
  assert.equal(live.mode, "live");
  assert.equal(live.stream, "https://x.videosync.fi/a/playlist.m3u8");
  assert.equal(live.sub, "alkoi 10.00");
  const next = mod.tvModel("fi", hkiHass, liveState("off"), new Date("2026-12-17T20:00:00Z"));
  assert.equal(next.mode, "next");
  assert.equal(next.when, "18.12.2026 10.00");
  assert.equal(next.sub, "12 t 0 min kuluttua");
  assert.match(next.poster, /^data:image\/svg\+xml/);
  const off = mod.tvModel("en", hkiHass, { state: "off", attributes: { next: null, latest_recording: { title: "Plenary", stream_url: "https://v/x.m3u8", url: "https://verkkolahetys.eduskunta.fi/fi/x" } } });
  assert.equal(off.mode, "off");
  assert.equal(off.title, "No live broadcast right now");
  assert.equal(off.recording.stream, "https://v/x.m3u8");
  assert.equal(mod.tvModel("fi", hkiHass, { state: "on", attributes: { url: "javascript:alert(1)" } }).mode, "off");
});

test("TV model: a session break shows its picture, dates and when sessions resume", () => {
  const brk = { state: "on", attributes: { break_type: "christmas", break_start: "2026-12-19", break_end: "2027-02-01", days_left: 43, next_session: "2027-02-02", next_session_estimated: true } };
  const m = mod.tvModel("fi", hkiHass, liveState("off"), new Date("2026-12-21T10:00:00Z"), brk);
  assert.equal(m.mode, "break");
  assert.equal(m.brk.kicker, "Joulutauko");
  assert.equal(m.brk.when, "19.12.2026–1.2.2027");
  assert.equal(m.brk.sub, "Täysistunnot jatkuvat 2.2.2027 (arvio) · vielä 43 pv");
  assert.equal(m.poster, mod.tvPoster("christmas"));
  assert.notEqual(m.poster, mod.tvPoster("summer"));
  assert.equal(mod.tvPoster("nonsense"), mod.tvPoster(undefined));
  const vote = { state: "on", attributes: { break_type: "election", break_start: "2027-03-12", break_end: null, election_day: "2027-04-18", next_session: null } };
  const e = mod.tvBreak("en", hkiHass, vote);
  assert.equal(e.kicker, "Election break");
  assert.equal(e.when, "from 12.3.2027");
  assert.equal(e.sub, "Parliamentary election 18.4.2027");
  assert.equal(mod.tvBreak("fi", hkiHass, { state: "off", attributes: {} }), null);
  // A live broadcast during a break (a committee hearing) still plays.
  const live = mod.tvModel("fi", hkiHass, { state: "on", attributes: { ...liveState().attributes } }, new Date(), brk);
  assert.equal(live.mode, "live");
});

test("TV card shows the break overlay, and show_break: false turns it off", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  hass.states["binary_sensor.ek_live"] = { state: "off", attributes: { next: null } };
  hass.entities["binary_sensor.ek_break"] = reg("binary_sensor.ek_break", "session_break", "ch");
  hass.states["binary_sensor.ek_break"] = { state: "on", attributes: { break_type: "summer", break_start: "2026-06-27", break_end: "2026-08-31", days_left: 10, next_session: "2026-09-01" } };
  const card = document.createElement("eduskunta-tv-card");
  card.setConfig({});
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /<div class="k">Kesätauko<\/div>/);
  const off = document.createElement("eduskunta-tv-card");
  off.setConfig({ show_break: false });
  off.hass = hass;
  assert.doesNotMatch(off.shadowRoot.innerHTML, /Kesätauko/);
});

test("TV card renders a play button for a live stream", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  hass.states["binary_sensor.ek_live"] = { state: "on", attributes: { ...liveState().attributes, stream_url: "https://x.videosync.fi/a/playlist.m3u8" } };
  const card = document.createElement("eduskunta-tv-card");
  card.setConfig({});
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /class="live-badge tv-badge"/);
  assert.match(html, /button class="play" data-stream="https:\/\/x\.videosync\.fi\/a\/playlist\.m3u8"/);
  assert.match(html, /Eduskunta TV/);
});

test("TV card: a live broadcast without a preview image shows the same picture as off air", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  const screen = (config, attrs = {}) => {
    hass.states["binary_sensor.ek_live"] = { state: "on", attributes: { ...liveState().attributes, ...attrs } };
    const card = document.createElement("eduskunta-tv-card");
    card.setConfig(config);
    card.hass = hass;
    return card.shadowRoot.querySelector(".screen").getAttribute("style");
  };
  assert.match(screen({}), /^background-image:url\("\/eduskunta\/pictures\/\w+\.webp/);
  assert.match(screen({ image: "/local/edk.webp" }), /^background-image:url\("\/local\/edk\.webp"/);
  // The broadcast's own preview image still comes first.
  assert.match(screen({}, { image: "https://cdn.videosync.fi/i.jpg" }), /^background-image:url\("https:\/\/cdn\.videosync\.fi\/i\.jpg"/);
});

test("TV card shows the current speaker and keeps the video when the speaker changes", () => {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  const attrs = (name, id) => ({
    ...liveState().attributes, stream_url: "https://x.videosync.fi/a/playlist.m3u8",
    current_speaker: { member_id: id, name, party: "kok", minister: null, started: "2026-12-17T19:39:52+00:00", photo_url: `https://www.eduskunta.fi/api/memberImages/${id}/jpg` },
    current_item: { id: "3.3", title: "Pääluokka 32", stage: "Ainoa käsittely" },
  });
  hass.states["binary_sensor.ek_live"] = { state: "on", attributes: attrs("Juha Hänninen", "1537") };
  hass.locale = { language: "fi", time_zone: "server" };
  hass.config = { time_zone: "Europe/Helsinki", country: "FI" };
  const card = document.createElement("eduskunta-tv-card");
  card.setConfig({});
  card.hass = hass;
  let html = card.shadowRoot.innerHTML;
  assert.match(html, /Puhuu nyt/);
  assert.match(html, /Juha Hänninen<\/a> <span class="party">kok<\/span>/);
  assert.match(html, /alkoi 21\.39/);
  assert.match(html, /Käsittelyssä:<\/span> Pääluokka 32 <span class="sub">· Ainoa käsittely/);
  const screen = card.shadowRoot.querySelector(".screen");
  hass.states = { ...hass.states, "binary_sensor.ek_live": { state: "on", attributes: attrs("Lauri Lyly", "1511") } };
  card.hass = { ...hass };
  html = card.shadowRoot.innerHTML;
  assert.match(html, /Lauri Lyly/);
  assert.equal(card.shadowRoot.querySelector(".screen"), screen, "the picture/video is not rebuilt");
  card.setConfig({ show_speaker: false });
  card.hass = { ...hass };
  assert.doesNotMatch(card.shadowRoot.innerHTML, /Puhuu nyt/);
});

test("earlier votes are a collapsible section", () => {
  const html = mod.recentSection("fi", fiHass, [
    { vote_id: "2026-140-3", title: "Talousarvio 2027", matter: "HE 175/2026 vp", matter_url: "https://www.eduskunta.fi/he", result: "145–36", start: "2026-12-18T11:40:00+02:00" },
    { vote_id: "2026-140-2", title: "", result: "159–22" },
  ]);
  assert.match(html, /<details class="more" data-key="recent">/);
  assert.match(html, /Aiemmat äänestykset <span class="count">2 äänestystä/);
  assert.match(html, /18\.12\.2026 [^<]* · HE 175\/2026 vp/);
  assert.match(html, /<a [^>]*>Talousarvio 2027<\/a><\/div><div class="r">145–36/);
  assert.match(html, /2026-140-2/);
  assert.match(mod.recentSection("fi", fiHass, [], true), /^$/);
  assert.match(mod.recentSection("fi", fiHass, [{ title: "x", result: "1–0" }], true), /data-key="recent" open/);
});

test("season of a date", () => {
  assert.equal(mod.seasonOf(new Date(2026, 11, 21)), "winter");
  assert.equal(mod.seasonOf(new Date(2027, 1, 28)), "winter");
  assert.equal(mod.seasonOf(new Date(2027, 2, 1)), "spring");
  assert.equal(mod.seasonOf(new Date(2027, 6, 1)), "summer");
  assert.equal(mod.seasonOf(new Date(2027, 9, 1)), "autumn");
});

test("chamber banner: picture, subtitle and status badge", () => {
  const winterDay = new Date(2027, 1, 10);
  const xmas = breakState({ break_type: "christmas", break_start: "2026-12-19", break_end: "2027-01-11" });
  const b = mod.chamberBanner("fi", xmas, null, {}, new Date(2026, 11, 21));
  assert.equal(b.art, "christmas");
  assert.equal(b.title, "Eduskunta");
  assert.equal(b.sub, "Joulutauko");
  assert.deepEqual(b.badge, { text: "Istuntotauko", cls: "break" });
  assert.ok(b.image.startsWith("/eduskunta/pictures/christmas.webp"));

  const sitting = { state: "off", attributes: { sitting_today: true } };
  const s = mod.chamberBanner("en", sitting, null, {}, winterDay);
  assert.equal(s.art, "winter");
  assert.equal(s.sub, "Spring session");
  assert.deepEqual(s.badge, { text: "Plenary", cls: "ok" });

  const autumn = mod.chamberBanner("sv", { state: "off", attributes: {} }, null, { title: "Riksdag" }, new Date(2026, 9, 1));
  assert.equal(autumn.art, "autumn");
  assert.equal(autumn.sub, "Höstsession");
  assert.equal(autumn.title, "Riksdag");
  assert.equal(autumn.badge.text, "Session pågår");

  const live = mod.chamberBanner("fi", sitting, liveState(), {}, winterDay);
  assert.deepEqual(live.badge, { text: "SUORA", cls: "live" });
  // Spring sitting uses the spring picture; a missing break sensor still gives a picture.
  assert.equal(mod.chamberBanner("fi", undefined, null, {}, new Date(2027, 3, 1)).art, "easter");
});

test("chamber banner accepts own pictures, one or per season", () => {
  const off = { state: "off", attributes: {} };
  const summer = new Date(2027, 6, 1);
  assert.equal(mod.chamberBanner("fi", off, null, { image: "/local/edk.webp" }, summer).image, "/local/edk.webp");
  assert.equal(mod.chamberBanner("fi", off, null, { image: { summer: "https://x.fi/k.webp" } }, summer).image, "https://x.fi/k.webp");
  const xmas = breakState({ break_type: "christmas" });
  assert.equal(mod.chamberBanner("fi", xmas, null, { image: { christmas: "/local/j.webp", winter: "/local/t.webp" } }, new Date(2026, 11, 21)).image, "/local/j.webp");
  assert.equal(mod.chamberBanner("fi", xmas, null, { image: { winter: "/local/t.webp" } }, new Date(2026, 11, 21)).image, "/local/t.webp");
  assert.ok(mod.chamberBanner("fi", off, null, { image: "javascript:alert(1)" }, summer).image.startsWith("/eduskunta/pictures/summer.webp"));
});

test("vote outcome only when Yes means approving", () => {
  assert.equal(mod.voteOutcome({ yes: 97, no: 84, title: "Lakiehdotuksen hyväksyminen JAA / hylkääminen EI" }), "passed");
  assert.equal(mod.voteOutcome({ yes: 60, no: 100, title: "Hyväksyminen" }), "rejected");
  assert.equal(mod.voteOutcome({ yes: 105, no: 80, title: "Luottamuslause valtioneuvostolle JAA / Joona Räsäsen ehdotus EI" }), "passed");
  assert.equal(mod.voteOutcome({ yes: 105, no: 80, title: "Lagförslagets godkännande" }), "passed");
  assert.equal(mod.voteOutcome({ yes: 105, no: 80, title: "Valiokunnan mietintö JAA / Li Anderssonin ehdotus EI" }), null);
  assert.equal(mod.voteOutcome({ yes: 90, no: 90, title: "Hyväksyminen" }), null);
  assert.equal(mod.voteOutcome({ title: "Hyväksyminen" }), null);
});

test("chamber card: banner, divider, latest vote header and outcome", () => {
  const hass = hassFixture();
  hass.states["sensor.ek_latest"].attributes.title = "Lakiehdotuksen hyväksyminen JAA / hylkääminen EI";
  hass.states["sensor.ek_latest"].attributes.start = "2026-12-18T12:03:00+02:00";
  hass.config = { country: "FI", time_zone: "Europe/Helsinki" };
  const card = document.createElement("eduskunta-chamber-card");
  card.setConfig({});
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.ok(html.includes('class="banner"'));
  assert.match(html, /class="banner-title">Eduskunta</);
  assert.match(html, /class="badge /);
  assert.ok(html.includes('class="divider"'));
  assert.match(html, /class="vote-head">Viimeisin äänestys · 18\.12\.2026/);
  assert.match(html, /class="outcome passed">Hyväksytty</);
  // The result has moved out of a header next to the title.
  assert.ok(!html.includes('class="header"'));

  card.setConfig({ show_banner: false, title: "Sali" });
  const plain = card.shadowRoot.innerHTML;
  assert.ok(!plain.includes('class="banner"'));
  assert.match(plain, /class="title">Sali</);
});

test("chamber card shows no outcome for rival proposals", () => {
  const hass = hassFixture();
  hass.states["sensor.ek_latest"].attributes.title = "Mietintö JAA / Ehdotus EI";
  const card = document.createElement("eduskunta-chamber-card");
  card.setConfig({});
  card.hass = hass;
  assert.ok(!card.shadowRoot.innerHTML.includes('class="outcome'));
});

function tvCard(config, { live = { state: "off", attributes: { next: null } }, brk = { state: "off", attributes: {} } } = {}) {
  const hass = hassFixture();
  hass.entities["binary_sensor.ek_live"] = reg("binary_sensor.ek_live", "live_broadcast", "ch");
  hass.states["binary_sensor.ek_live"] = live;
  hass.entities["binary_sensor.ek_break"] = reg("binary_sensor.ek_break", "session_break", "ch");
  hass.states["binary_sensor.ek_break"] = brk;
  const card = document.createElement("eduskunta-tv-card");
  card.setConfig(config);
  card.hass = hass;
  return card.shadowRoot.innerHTML;
}

const PHOTO = (key) => `/eduskunta/pictures/${key}.webp?v=`;

test("holidays: May Day, Independence Day and Midsummer", () => {
  const on = (y, m, d) => mod.holidayOf(new Date(y, m - 1, d, 12));
  assert.deepEqual([on(2027, 4, 29), on(2027, 4, 30), on(2027, 5, 1), on(2027, 5, 2)], [null, "mayday", "mayday", null]);
  assert.deepEqual([on(2026, 12, 5), on(2026, 12, 6), on(2026, 12, 7)], [null, "independence", null]);
  assert.deepEqual([on(2026, 12, 30), on(2026, 12, 31), on(2027, 1, 1), on(2027, 1, 2)], [null, "newyear", "newyear", null]);
  // Midsummer Day is the Saturday on 20-26 June, the eve the day before.
  assert.deepEqual([on(2027, 6, 24), on(2027, 6, 25), on(2027, 6, 26), on(2027, 6, 27)], [null, "midsummer", "midsummer", null]);
  assert.deepEqual([on(2026, 6, 18), on(2026, 6, 19), on(2026, 6, 20), on(2026, 6, 26), on(2026, 6, 27)], [null, "midsummer", "midsummer", null, null]);
  // One pair of days every year.
  for (let y = 2026; y < 2046; y++) {
    const days = Array.from({ length: 30 }, (_, k) => k + 1).filter((d) => on(y, 6, d));
    assert.equal(days.length, 2);
    assert.equal(new Date(y, 5, days[1]).getDay(), 6);
  }
});

test("built-in picture: the holiday's, then the break's, then the season's", () => {
  const pic = (type, ...ymd) => mod.cardPicture({}, type, new Date(...ymd));
  assert.ok(pic(null, 2027, 4, 1).image.startsWith(PHOTO("mayday")));
  assert.ok(pic("christmas", 2026, 11, 21).image.startsWith(PHOTO("christmas")));
  assert.ok(pic("christmas", 2027, 0, 1).image.startsWith(PHOTO("newyear")));
  assert.ok(pic("other", 2027, 6, 5).image.startsWith(PHOTO("summer")));
  assert.ok(pic("summer", 2027, 5, 26).image.startsWith(PHOTO("midsummer")));
  // The drawn picture stands behind it, for an integration version without the pictures.
  assert.ok(pic("christmas", 2026, 11, 21).fallback.startsWith("data:image/svg+xml"));
});

test("own pictures: holiday, break, season, the common one, then the built-in", () => {
  const april = new Date(2027, 3, 1);
  const image = { spring: "/local/kevat.webp", easter: "/local/paasiainen.webp" };
  const own = (img, type = null, now = april) => mod.cardPicture({ image: img }, type, now).image;
  assert.equal(own(image, "easter"), "/local/paasiainen.webp");
  // An ordinary spring day is not Easter.
  assert.equal(own(image), "/local/kevat.webp");
  assert.equal(own(image, "election"), "/local/kevat.webp");
  assert.equal(own({ ...image, mayday: "/local/vappu.webp" }, null, new Date(2027, 3, 30)), "/local/vappu.webp");
  // Without a spring picture the Easter one is used.
  assert.equal(own({ easter: "/local/p.webp" }), "/local/p.webp");
  assert.equal(own({ default: "/local/a.webp", summer: "/local/k.webp" }), "/local/a.webp");
  assert.equal(own("/local/one.webp", "easter"), "/local/one.webp");
  for (const none of [{ summer: "/local/k.webp" }, { spring: "javascript:alert(1)" }, "nope", undefined]) {
    assert.ok(own(none).startsWith(PHOTO("spring")));
  }
});

test("use_own_image: false returns to the built-in pictures without losing the own ones", () => {
  const config = { image: "/local/one.webp" };
  assert.equal(mod.cardPicture(config, null).image, "/local/one.webp");
  assert.equal(mod.cardPicture({ ...config, use_own_image: true }, null).image, "/local/one.webp");
  assert.ok(mod.cardPicture({ ...config, use_own_image: false }, null).image.startsWith("/eduskunta/pictures/"));
});

test("TV card shows the same pictures as the chamber card", () => {
  const xmas = { state: "on", attributes: { break_type: "christmas", break_start: "2026-12-19" } };
  const today = mod.cardPicture({}, null).image;
  assert.ok(tvCard({}).includes(today));
  assert.ok(tvCard({ image: "/local/edk.webp" }).includes("/local/edk.webp"));
  assert.ok(tvCard({ image: "https://x.fi/a.webp" }).includes("https://x.fi/a.webp"));
  assert.ok(tvCard({ image: { christmas: "/local/joulu.webp" } }, { brk: xmas }).includes("/local/joulu.webp"));
  assert.ok(tvCard({ image: { christmas: "/local/joulu.webp" }, show_break: false }, { brk: xmas }).includes(today));
  // A live broadcast keeps its own picture.
  const live = liveState();
  live.attributes.image = "https://cdn.videosync.fi/i.jpg";
  assert.ok(!tvCard({ image: "/local/edk.webp" }, { live }).includes("/local/"));
});

test("a picture address cannot break out of the style", () => {
  const html = tvCard({ image: `/local/a");color:red;x:url("b'.webp` });
  assert.ok(html.includes("/local/a%22);color:red;x:url(%22b"));
});

test("editors: Use own picture opens a field per season and holiday", () => {
  for (const tag of ["eduskunta-tv-card-editor", "eduskunta-chamber-card-editor"]) {
    const editor = document.createElement(tag);
    const saved = [];
    editor.addEventListener("config-changed", (ev) => saved.push(ev.detail.config));
    editor.setConfig({ type: "x" });
    editor.hass = hassFixture();
    const form = editor.querySelector("ha-form");
    const names = () => form.schema.map((s) => s.name);
    assert.equal(form.data.use_own_image, false);
    assert.ok(!names().includes("image"));
    assert.equal(form.computeLabel({ name: "use_own_image" }), "Käytä omaa kuvaa");

    editor.setConfig({ type: "x", image: "/local/a.webp" });
    assert.equal(form.data.use_own_image, true);
    assert.deepEqual(form.data.image, { default: "/local/a.webp" });
    const fields = form.schema.find((s) => s.name === "image").schema.map((s) => s.name);
    assert.deepEqual(fields, ["default", "winter", "spring", "summer", "autumn", "christmas", "easter", "election", "newyear", "mayday", "midsummer", "independence"]);

    const change = (value) => form.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
    change({ type: "x", use_own_image: true, image: { default: "/local/b.webp", winter: "" } });
    assert.equal(saved.at(-1).image, "/local/b.webp");
    change({ type: "x", use_own_image: true, image: { default: "", winter: "/local/t.webp" } });
    assert.deepEqual(saved.at(-1).image, { winter: "/local/t.webp" });
    change({ type: "x", use_own_image: true, image: { default: "" } });
    assert.ok(!("image" in saved.at(-1)));
  }
});
