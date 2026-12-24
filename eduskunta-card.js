/**
 * Eduskunta Cards
 * Dashboard cards for the Eduskunta integration:
 * https://github.com/PilcQ/ha-eduskunta
 *
 * - custom:eduskunta-member-card   one member of parliament
 * - custom:eduskunta-chamber-card  the latest plenary vote of the whole chamber, live broadcasts
 * - custom:eduskunta-tv-card       Eduskunta TV: the live broadcast, or when the next one starts
 */

const CARD_VERSION = "0.10.3";
const DOMAIN = "eduskunta";

export const BALLOT_COLORS = {
  yes: "#2e7d32",
  no: "#c62828",
  blank: "#f9a825",
  absent: "#9e9e9e",
};

const STRINGS = {
  en: {
    member: "Member of parliament",
    chamber: "Eduskunta",
    latest: "Latest vote",
    yes: "Yes",
    no: "No",
    blank: "Blank",
    absent: "Absent",
    present: "Present",
    with_group: "With group",
    against_group: "Against own group",
    attendance_12m: "Attendance 12 mo",
    attendance_term: "Attendance, term",
    deviation: "Against group",
    chamber_avg: "avg {v} %",
    term_votes: "Votes this term",
    committees: "Committees",
    close: "Close vote",
    margin: "margin {m}",
    groups: "Groups",
    recent: "Earlier votes",
    loading: "History is still loading…",
    no_device: "No Eduskunta member found. Add members in the integration options.",
    email: "Ask by email",
    email_greeting: "Hello,",
    email_opening: "Dear Member of Parliament {name}, I wanted to ask you",
    rc_present: "Present at roll call {d}",
    rc_late: "Arrived {d} at {time}",
    rc_absent_duty: "Away {d} · parliamentary duty",
    rc_absent_personal: "Away {d} · personal reason",
    rc_absent: "Away {d} · no reason given",
    rc_count: "Away {n}/{total} sessions",
    background: "Background",
    age: "{n} years",
    born: "Born",
    home: "Home municipality",
    profession: "Profession",
    education: "Education",
    career: "Career",
    links: "Links",
    website: "Website",
    interests: "Declared interests",
    gifts: "Gifts and trips",
    income: "Income outside the mandate",
    funding_title: "Campaign funding {year}",
    costs: "Costs",
    funding_total: "Funding",
    own_funds: "Own funds",
    loans: "Loans",
    private_persons: "Private persons",
    companies: "Companies",
    party: "Party",
    party_associations: "Party associations",
    other: "Others",
    mediated: "Mediated support",
    donors: "Donors of €1,500 or more",
    agenda: "Plenary agenda",
    committees_title: "Committee meetings",
    meetings_count: "{n} in the next 2 weeks",
    votes_count: "{n} votes",
    no_meetings: "No committee meetings in the next 2 weeks",
    followed: "Followed: {names}",
    top_speakers: "Most active speakers",
    speeches_30d: "{n} speeches in 30 days",
    more_items: "+{n} more items",
    speeches: "Speeches",
    speeches_year: "{n} in 12 months",
    initiatives: "Initiatives and questions",
    written_questions: "Written questions",
    law_initiatives: "Legislative initiatives",
    action_initiatives: "Action initiatives",
    budget_initiatives: "Budget initiatives",
    debate_initiatives: "Debate initiatives",
    other_initiatives: "Other",
    answered: "{n} answered",
    cosigners: "+{n} co-signers",
    latest_items: "Latest",
    nothing_yet: "None this term",
    lobbying: "Lobbying contacts",
    lobbying_orgs: "{n} organisations",
    lobbying_top: "Most active",
    lobbying_recent: "Reported contacts",
    lobbying_none: "No lobbying contacts naming this member in {term}",
    lobbying_more: "+{n} more",
    lobbying_reported: "reported {d}",
    lobbying_previous: "Previous period {term}: {n}",
    m_mail: "email",
    m_meeting: "meeting",
    m_online: "online",
    m_phone: "phone",
    m_social_media: "social media",
    m_other: "other",
    no_funding: "No campaign funding disclosure for the {year} election",
    nothing_declared: "Nothing to declare",
    source: "Source",
    in_session: "In session",
    session_today: "Plenary session today",
    at_time: "at {time}",
    next_session: "Next plenary {d}",
    days_left: "{n} days left",
    estimate: "estimate",
    break_christmas: "Christmas break",
    break_summer: "Summer break",
    break_autumn: "Autumn break",
    break_easter: "Easter break",
    break_winter: "Winter break",
    break_election: "Election break",
    break_other: "Session break",
    live: "LIVE",
    watch: "Watch",
    live_since: "since {time}",
    next_broadcast: "Next live broadcast {when}",
    more_live: "+{n} more live",
    ch_plenary: "Plenary session",
    ch_committee: "Public committee hearing",
    ch_seminar: "Seminar",
    ch_press: "Press conference",
    ch_video: "Video",
    ch_group: "Parliamentary group",
    tv: "Eduskunta TV",
    tv_next: "Next live broadcast",
    tv_off: "No live broadcast right now",
    tv_resume: "Plenary sessions resume {d}",
    tv_since: "from {d}",
    tv_election: "Parliamentary election {d}",
    tv_soon: "starting soon",
    tv_in_min: "in {m} min",
    tv_in_hours: "in {h} h {m} min",
    tv_in_days: "in {d} days",
    tv_tomorrow: "tomorrow",
    tv_recording: "Watch the latest session",
    tv_play: "Play",
    tv_site: "Open verkkolahetys.eduskunta.fi",
    tv_unsupported: "This browser can't play the stream here. Open it on verkkolahetys.eduskunta.fi.",
    tv_speaking: "Speaking now",
    tv_item: "Now:",
    no_chamber: "Eduskunta integration not found. Add it first.",
    spring_session: "Spring session",
    autumn_session: "Autumn session",
    badge_plenary: "Plenary",
    passed: "Passed",
    rejected: "Rejected",
  },
  fi: {
    member: "Kansanedustaja",
    chamber: "Eduskunta",
    latest: "Viimeisin äänestys",
    yes: "Jaa",
    no: "Ei",
    blank: "Tyhjää",
    absent: "Poissa",
    present: "Paikalla",
    with_group: "Ryhmän mukana",
    against_group: "Omaa ryhmää vastaan",
    attendance_12m: "Läsnäolo 12 kk",
    attendance_term: "Läsnäolo, kausi",
    deviation: "Ryhmää vastaan",
    chamber_avg: "ka. {v} %",
    term_votes: "Äänestykset tällä kaudella",
    committees: "Valiokunnat",
    close: "Tiukka äänestys",
    margin: "ero {m}",
    groups: "Ryhmät",
    recent: "Aiemmat äänestykset",
    loading: "Historiaa ladataan vielä…",
    no_device: "Kansanedustajaa ei löytynyt. Lisää edustajia integraation asetuksista.",
    email: "Kysy sähköpostilla",
    email_greeting: "Hei,",
    email_opening: "Hyvä kansanedustaja {name}, halusin kysyä sinulta",
    rc_present: "Paikalla nimenhuudossa {d}",
    rc_late: "Saapui {d} klo {time}",
    rc_absent_duty: "Poissa {d} · eduskuntatehtävä",
    rc_absent_personal: "Poissa {d} · henkilökohtainen syy",
    rc_absent: "Poissa {d} · syytä ei merkitty",
    rc_count: "Poissa {n}/{total} istunnosta",
    background: "Tausta",
    age: "{n} v",
    born: "Syntynyt",
    home: "Kotikunta",
    profession: "Ammatti",
    education: "Koulutus",
    career: "Työura",
    links: "Linkit",
    website: "Kotisivu",
    interests: "Sidonnaisuudet",
    gifts: "Lahjat ja matkat",
    income: "Edustajantoimen ulkopuoliset tulot",
    funding_title: "Vaalirahoitus {year}",
    costs: "Kulut",
    funding_total: "Rahoitus",
    own_funds: "Omat varat",
    loans: "Lainat",
    private_persons: "Yksityishenkilöt",
    companies: "Yritykset",
    party: "Puolue",
    party_associations: "Puolueyhdistykset",
    other: "Muut tahot",
    mediated: "Välitetty tuki",
    donors: "Vähintään 1 500 euron tukijat",
    agenda: "Täysistunnon esityslista",
    committees_title: "Valiokuntien kokoukset",
    meetings_count: "{n} seuraavan 2 viikon aikana",
    votes_count: "{n} äänestystä",
    no_meetings: "Ei valiokuntien kokouksia seuraavan 2 viikon aikana",
    followed: "Seuraamasi: {names}",
    top_speakers: "Aktiivisimmat puhujat",
    speeches_30d: "{n} puheenvuoroa 30 päivässä",
    more_items: "+{n} muuta asiaa",
    speeches: "Puheenvuorot",
    speeches_year: "12 kk: {n}",
    initiatives: "Aloitteet ja kysymykset",
    written_questions: "Kirjalliset kysymykset",
    law_initiatives: "Lakialoitteet",
    action_initiatives: "Toimenpidealoitteet",
    budget_initiatives: "Talousarvioaloitteet",
    debate_initiatives: "Keskustelualoitteet",
    other_initiatives: "Muut",
    answered: "{n} vastattu",
    cosigners: "+{n} allekirjoittajaa",
    latest_items: "Uusimmat",
    nothing_yet: "Ei yhtään tällä vaalikaudella",
    lobbying: "Lobbausyhteydenotot",
    lobbying_orgs: "{n} tahoa",
    lobbying_top: "Aktiivisimmat",
    lobbying_recent: "Ilmoitetut yhteydenotot",
    lobbying_none: "Ei edustajaan kohdistuneita ilmoitettuja yhteydenottoja kaudella {term}",
    lobbying_more: "+{n} muuta",
    lobbying_reported: "ilmoitettu {d}",
    lobbying_previous: "Edellinen kausi {term}: {n}",
    m_mail: "sähköposti",
    m_meeting: "tapaaminen",
    m_online: "etätapaaminen",
    m_phone: "puhelin",
    m_social_media: "some",
    m_other: "muu",
    no_funding: "Ei vaalirahoitusilmoitusta vuoden {year} vaaleista",
    nothing_declared: "Ei ilmoitettavaa",
    source: "Lähde",
    in_session: "Istuntokausi",
    session_today: "Täysistunto tänään",
    at_time: "klo {time}",
    next_session: "Seuraava täysistunto {d}",
    days_left: "vielä {n} pv",
    estimate: "arvio",
    break_christmas: "Joulutauko",
    break_summer: "Kesätauko",
    break_autumn: "Syystauko",
    break_easter: "Pääsiäistauko",
    break_winter: "Talvitauko",
    break_election: "Vaalitauko",
    break_other: "Istuntotauko",
    live: "SUORA",
    watch: "Katso",
    live_since: "alkoi {time}",
    next_broadcast: "Seuraava suora lähetys {when}",
    more_live: "+{n} muuta suoraa",
    ch_plenary: "Täysistunto",
    ch_committee: "Valiokunnan julkinen kuuleminen",
    ch_seminar: "Seminaari",
    ch_press: "Tiedotustilaisuus",
    ch_video: "Video",
    ch_group: "Eduskuntaryhmä",
    tv: "Eduskunta TV",
    tv_next: "Seuraava suora lähetys",
    tv_off: "Ei suoraa lähetystä juuri nyt",
    tv_resume: "Täysistunnot jatkuvat {d}",
    tv_since: "{d} alkaen",
    tv_election: "Eduskuntavaalit {d}",
    tv_soon: "alkaa pian",
    tv_in_min: "{m} min kuluttua",
    tv_in_hours: "{h} t {m} min kuluttua",
    tv_in_days: "{d} päivän kuluttua",
    tv_tomorrow: "huomenna",
    tv_recording: "Katso edellinen istunto",
    tv_play: "Toista",
    tv_site: "Avaa verkkolahetys.eduskunta.fi",
    tv_unsupported: "Tämä selain ei pysty toistamaan lähetystä tässä. Avaa se verkkolahetys.eduskunta.fi:ssä.",
    tv_speaking: "Puhuu nyt",
    tv_item: "Käsittelyssä:",
    no_chamber: "Eduskunta-integraatiota ei löytynyt. Lisää se ensin.",
    spring_session: "Kevätistuntokausi",
    autumn_session: "Syysistuntokausi",
    badge_plenary: "Täysistunto",
    passed: "Hyväksytty",
    rejected: "Hylätty",
  },
  sv: {
    member: "Riksdagsledamot",
    chamber: "Riksdagen",
    latest: "Senaste omröstning",
    yes: "Ja",
    no: "Nej",
    blank: "Blankt",
    absent: "Frånvarande",
    present: "Närvarande",
    with_group: "Med gruppen",
    against_group: "Mot sin grupp",
    attendance_12m: "Närvaro 12 mån",
    attendance_term: "Närvaro, valperiod",
    deviation: "Mot gruppen",
    chamber_avg: "snitt {v} %",
    term_votes: "Omröstningar under perioden",
    committees: "Utskott",
    close: "Jämn omröstning",
    margin: "skillnad {m}",
    groups: "Grupper",
    recent: "Tidigare omröstningar",
    loading: "Historiken laddas fortfarande…",
    no_device: "Ingen ledamot hittades. Lägg till ledamöter i integrationens inställningar.",
    email: "Fråga per e-post",
    email_greeting: "Hej,",
    email_opening: "Bästa riksdagsledamot {name}, jag ville fråga dig",
    rc_present: "Närvarande vid namnupprop {d}",
    rc_late: "Anlände {d} kl. {time}",
    rc_absent_duty: "Frånvarande {d} · riksdagsuppdrag",
    rc_absent_personal: "Frånvarande {d} · personliga skäl",
    rc_absent: "Frånvarande {d} · inget skäl angivet",
    rc_count: "Frånvarande {n}/{total} plenum",
    background: "Bakgrund",
    age: "{n} år",
    born: "Född",
    home: "Hemkommun",
    profession: "Yrke",
    education: "Utbildning",
    career: "Karriär",
    links: "Länkar",
    website: "Webbplats",
    interests: "Bindningar",
    gifts: "Gåvor och resor",
    income: "Inkomster utanför uppdraget",
    funding_title: "Valfinansiering {year}",
    costs: "Kostnader",
    funding_total: "Finansiering",
    own_funds: "Egna medel",
    loans: "Lån",
    private_persons: "Privatpersoner",
    companies: "Företag",
    party: "Parti",
    party_associations: "Partiföreningar",
    other: "Övriga",
    mediated: "Förmedlat stöd",
    donors: "Bidragsgivare på minst 1 500 euro",
    agenda: "Plenums föredragningslista",
    committees_title: "Utskottsmöten",
    meetings_count: "{n} de närmaste 2 veckorna",
    votes_count: "{n} omröstningar",
    no_meetings: "Inga utskottsmöten de närmaste 2 veckorna",
    followed: "Följda: {names}",
    top_speakers: "Mest aktiva talare",
    speeches_30d: "{n} anföranden på 30 dagar",
    more_items: "+{n} ärenden till",
    speeches: "Anföranden",
    speeches_year: "{n} på 12 mån",
    initiatives: "Motioner och frågor",
    written_questions: "Skriftliga spörsmål",
    law_initiatives: "Lagmotioner",
    action_initiatives: "Åtgärdsmotioner",
    budget_initiatives: "Budgetmotioner",
    debate_initiatives: "Debattmotioner",
    other_initiatives: "Övriga",
    answered: "{n} besvarade",
    cosigners: "+{n} undertecknare",
    latest_items: "Senaste",
    nothing_yet: "Inga under valperioden",
    lobbying: "Lobbningskontakter",
    lobbying_orgs: "{n} aktörer",
    lobbying_top: "Mest aktiva",
    lobbying_recent: "Anmälda kontakter",
    lobbying_none: "Inga anmälda lobbningskontakter till ledamoten under {term}",
    lobbying_more: "+{n} till",
    lobbying_reported: "anmäld {d}",
    lobbying_previous: "Föregående period {term}: {n}",
    m_mail: "e-post",
    m_meeting: "möte",
    m_online: "distansmöte",
    m_phone: "telefon",
    m_social_media: "sociala medier",
    m_other: "annat",
    no_funding: "Ingen valfinansieringsanmälan för valet {year}",
    nothing_declared: "Inget att anmäla",
    source: "Källa",
    in_session: "Session pågår",
    session_today: "Plenum i dag",
    at_time: "kl. {time}",
    next_session: "Nästa plenum {d}",
    days_left: "{n} dagar kvar",
    estimate: "uppskattning",
    break_christmas: "Jöluppehåll",
    break_summer: "Sommaruppehåll",
    break_autumn: "Höstuppehåll",
    break_easter: "Påskuppehåll",
    break_winter: "Vinteruppehåll",
    break_election: "Valuppehåll",
    break_other: "Sessionsuppehåll",
    live: "DIREKT",
    watch: "Titta",
    live_since: "sedan {time}",
    next_broadcast: "Nästa direktsändning {when}",
    more_live: "+{n} till direkt",
    ch_plenary: "Plenum",
    ch_committee: "Offentlig utfrågning i utskott",
    ch_seminar: "Seminarium",
    ch_press: "Presskonferens",
    ch_video: "Video",
    ch_group: "Riksdagsgrupp",
    tv: "Riksdags-TV",
    tv_next: "Nästa direktsändning",
    tv_off: "Ingen direktsändning just nu",
    tv_resume: "Plenum återupptas {d}",
    tv_since: "från {d}",
    tv_election: "Riksdagsval {d}",
    tv_soon: "börjar snart",
    tv_in_min: "om {m} min",
    tv_in_hours: "om {h} h {m} min",
    tv_in_days: "om {d} dagar",
    tv_tomorrow: "i morgon",
    tv_recording: "Se senaste plenum",
    tv_play: "Spela upp",
    tv_site: "Öppna verkkolahetys.eduskunta.fi",
    tv_unsupported: "Den här webbläsaren kan inte spela upp sändningen här. Öppna den på verkkolahetys.eduskunta.fi.",
    tv_speaking: "Talar nu",
    tv_item: "Behandlas:",
    no_chamber: "Integrationen Eduskunta hittades inte. Lägg till den först.",
    spring_session: "Vårsession",
    autumn_session: "Höstsession",
    badge_plenary: "Plenum",
    passed: "Godkänd",
    rejected: "Förkastad",
  },
};

export function lang(hass) {
  const l = (hass?.locale?.language || hass?.language || "en").slice(0, 2);
  return STRINGS[l] ? l : "en";
}

export function t(l, key, vars = {}) {
  const s = STRINGS[l]?.[key] ?? STRINGS.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

/** Eduskunta devices: { chamber: id, members: [id] }, found by the entities' translation keys. */
export function findDevices(hass) {
  const result = { chamber: undefined, members: [] };
  for (const entry of Object.values(hass?.entities || {})) {
    if (entry.platform !== DOMAIN || !entry.device_id) continue;
    if (entry.translation_key === "latest_vote") result.chamber = entry.device_id;
    if (entry.translation_key === "latest_ballot" && !result.members.includes(entry.device_id))
      result.members.push(entry.device_id);
  }
  return result;
}

/** A device's entities by translation key: { latest_ballot: "sensor.x", ... }. */
export function discover(hass, deviceId) {
  const found = {};
  for (const entry of Object.values(hass?.entities || {})) {
    if (entry.platform !== DOMAIN || entry.device_id !== deviceId) continue;
    if (entry.translation_key) found[entry.translation_key] = entry.entity_id;
  }
  return found;
}

const MATTER_URL = "https://www.eduskunta.fi/asiat-ja-aanestykset/valtiopaivaasiat/";
const MEMBER_URL = "https://www.eduskunta.fi/kansanedustajat-ja-toimielimet/kansanedustajat/";

/** Link to a matter's page on eduskunta.fi, from the integration's attribute or the Finnish id. */
export function matterUrl(attrs) {
  if (attrs?.matter_url) return attrs.matter_url;
  const matter = attrs?.matter;
  return matter && / vp$/.test(matter) ? MATTER_URL + encodeURIComponent(matter) : null;
}

export function memberUrl(attrs) {
  if (attrs?.profile_url) return attrs.profile_url;
  return attrs?.member_id ? MEMBER_URL + encodeURIComponent(attrs.member_id) : null;
}

/** Escaped text, wrapped in a link that opens in a new tab when a URL is known. */
export function link(text, url) {
  const body = esc(text);
  if (!url || !/^https:\/\//.test(url)) return body;
  return `<a class="link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${body}</a>`;
}

/**
 * mailto: link to the MP with the latest vote as subject and the start of a polite message.
 * Returns null when the MP's email address isn't known.
 */
export function mailto(l, profile, vote) {
  const to = profile?.email;
  if (!to || !/^[^\s@:?]+@[^\s@:?]+$/.test(to)) return null;
  const topic = vote?.item || vote?.title || "";
  const subject = [topic, vote?.matter ? `(${vote.matter})` : ""].filter(Boolean).join(" ");
  const body = `${t(l, "email_greeting")}\r\n\r\n\r\n${t(l, "email_opening", { name: profile.last_name || "" }).replace("  ", " ")}...`;
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${encodeURIComponent(to).replace("%40", "@")}?${params.join("&")}`;
}

function num(state) {
  const n = Number(state?.state);
  return state && state.state !== "unknown" && state.state !== "unavailable" && !Number.isNaN(n)
    ? n
    : null;
}

// Default locale per home country (Settings > System > General > Country).
const COUNTRY_LOCALES = {
  FI: "fi-FI", AX: "sv-AX", SE: "sv-SE", NO: "nb-NO", DK: "da-DK", IS: "is-IS",
  EE: "et-EE", DE: "de-DE", AT: "de-AT", CH: "de-CH", NL: "nl-NL", BE: "nl-BE",
  FR: "fr-FR", ES: "es-ES", IT: "it-IT", PL: "pl-PL", GB: "en-GB", IE: "en-IE",
  US: "en-US", CA: "en-CA", AU: "en-AU",
};

function supported(locale) {
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([locale]).length > 0;
  } catch (_e) {
    return false;
  }
}

/**
 * Locale used for "Use language setting" formats. Combines the user's
 * language with the Home Assistant home country so that e.g. an English UI
 * in Finland shows 15.12.2026 like Finns expect, not 12/15/2026.
 */
export function regionLocale(hass) {
  const language = hass?.locale?.language || hass?.language || "en";
  const country = String(hass?.config?.country || "").toUpperCase();
  if (!country) return language;
  const base = language.split("-")[0];
  const native = COUNTRY_LOCALES[country];
  // Use the country's own conventions when the language is spoken there
  // or is English (used as a lingua franca), otherwise language-COUNTRY.
  if (native && (base === "en" || native.startsWith(`${base}-`))) return native;
  if (native && base === "sv" && country === "FI") return "sv-FI";
  const combined = `${base}-${country}`;
  return supported(combined) ? combined : language;
}

/** Locale for dates honoring the profile's Date format setting. */
function dateLocale(hass) {
  const f = hass?.locale?.date_format;
  if (f === "system") return undefined;
  return regionLocale(hass);
}

/** Locale for numbers honoring the profile's Number format setting. */
function numberLocale(hass) {
  switch (hass?.locale?.number_format) {
    case "comma_decimal": return "en-US";
    case "decimal_comma": return "de-DE";
    case "space_comma": return "fr-FR";
    case "system": return undefined;
    case "none": return "en-US";
    default: return regionLocale(hass);
  }
}

export function formatNumber(hass, n, digits = 1) {
  if (n == null || Number.isNaN(Number(n))) return "–";
  return Number(n).toLocaleString(numberLocale(hass), {
    maximumFractionDigits: digits,
    useGrouping: hass?.locale?.number_format !== "none",
  });
}

export function pct(hass, n) {
  return n == null ? "–" : `${formatNumber(hass, n)} %`;
}

export function formatDateTime(hass, iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const loc = dateLocale(hass);
  const tf = hass?.locale?.time_format;
  const hour12 = tf === "12" ? true : tf === "24" ? false : undefined;
  const timeZone = hass?.locale?.time_zone === "server" && hass?.config?.time_zone ? hass.config.time_zone : undefined;
  const opts = { timeZone };
  const time = new Intl.DateTimeFormat(loc, { ...opts, hour: "2-digit", minute: "2-digit", hour12 }).format(d);
  return `${dateText(hass, d, timeZone)} ${time}`;
}

function dateText(hass, d, timeZone) {
  const loc = dateLocale(hass);
  const parts = new Intl.DateTimeFormat(loc, { timeZone, day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d);
  const order = { DMY: ["day", "month", "year"], MDY: ["month", "day", "year"], YMD: ["year", "month", "day"] }[hass?.locale?.date_format];
  if (!order) return parts.map((p) => p.value).join("");
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  const sep = (parts.find((p) => p.type === "literal")?.value ?? ".").trim() || " ";
  return order.map(get).join(sep);
}

/** A calendar day ("2026-12-18"), formatted like other dates. */
export function formatDay(hass, ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(ymd || "");
  if (!m) return "";
  return dateText(hass, new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
}

/** A wall-clock time in Helsinki ("10:00"), formatted for the user. */
export function formatTime(hass, hhmm) {
  const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || "");
  if (!m) return "";
  const tf = hass?.locale?.time_format;
  const hour12 = tf === "12" ? true : tf === "24" ? false : undefined;
  return new Date(2000, 0, 1, Number(m[1]), Number(m[2])).toLocaleTimeString(dateLocale(hass), { hour: "2-digit", minute: "2-digit", hour12 });
}

/** Roll call chips: present, arrived late or away with the reason. */
export function rollCallChips(l, hass, state) {
  if (!state || !["present", "late", "absent_duty", "absent_personal", "absent"].includes(state.state)) return [];
  const a = state.attributes || {};
  const d = formatDay(hass, a.date);
  const time = a.arrived ? formatTime(hass, a.arrived.replace(".", ":")) : "";
  const chips = [{ cls: state.state === "present" ? "ok" : "break", text: t(l, `rc_${state.state}`, { d, time }) }];
  const away = (a.count_absent_duty || 0) + (a.count_absent_personal || 0) + (a.count_absent || 0);
  if (a.roll_calls) chips.push({ cls: "", text: t(l, "rc_count", { n: away, total: a.roll_calls }) });
  return chips;
}

function euros(hass, n) {
  return n == null ? "–" : `${formatNumber(hass, n, 0)} €`;
}

function details(key, open, summary, body) {
  return `<details class="more" data-key="${esc(key)}"${open ? " open" : ""}><summary>${summary}</summary><div class="more-body">${body}</div></details>`;
}

function agendaItems(l, hass, items, total) {
  const list = (items || [])
    .map((i) => {
      const title = i.title ? link(i.title, i.matter_url) : esc(i.matter || "");
      const meta = [i.matter, i.stage].filter(Boolean).join(" · ");
      return `<li><div>${i.number ? `${esc(i.number)}. ` : ""}${title}</div>${meta ? `<div class="sub">${esc(meta)}</div>` : ""}</li>`;
    })
    .join("");
  const more = (total || 0) - (items || []).length;
  return `${list ? `<ul class="items">${list}</ul>` : ""}${more > 0 ? `<div class="sub">${esc(t(l, "more_items", { n: formatNumber(hass, more, 0) }))}</div>` : ""}`;
}

function meetingWhen(hass, m) {
  return [formatDay(hass, m.date), m.time ? formatTime(hass, m.time) : ""].filter(Boolean).join(" ");
}

/** Collapsible agenda of the next plenary session. */
export function agendaSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  const when = meetingWhen(hass, a);
  const items = a.items || [];
  const body = `${agendaItems(l, hass, items, Number(state.state) || items.length)}${a.url ? `<div class="sub">${esc(t(l, "source"))}: ${link(a.agenda || "eduskunta.fi", a.url)}</div>` : ""}`;
  const summary = `${esc(t(l, "agenda"))} <span class="count">${esc(when)} · ${esc(formatNumber(hass, Number(state.state) || 0, 0))}</span>`;
  return details("agenda", open, summary, body);
}

/** Collapsible list of upcoming committee meetings, with the followed members' committees marked. */
export function committeesSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const meetings = state.attributes?.meetings || [];
  const count = Number(state.state) || 0;
  const followedFirst = meetings.some((m) => (m.followed_members || []).length);
  const body = meetings.length
    ? `<ul class="items">${meetings
        .map((m) => {
          const fm = m.followed_members || [];
          const items = (m.items || []).map((i) => i.matter || i.title).filter(Boolean);
          const extra = (m.item_count || 0) - (m.items || []).length;
          return `<li${fm.length ? ' class="mine"' : ""}><div class="sub">${esc(meetingWhen(hass, m))}</div><div>${link(m.body, m.url)}</div>${fm.length ? `<div class="chips"><span class="chip ok">${esc(t(l, "followed", { names: fm.join(", ") }))}</span></div>` : ""}${items.length ? `<div class="sub">${esc(items.join(", "))}${extra > 0 ? ` ${esc(t(l, "more_items", { n: extra }))}` : ""}</div>` : ""}</li>`;
        })
        .join("")}</ul>`
    : `<div class="sub">${esc(t(l, "no_meetings"))}</div>`;
  const summary = `${esc(t(l, "committees_title"))} <span class="count">${esc(t(l, "meetings_count", { n: formatNumber(hass, count, 0) }))}${followedFirst ? " ★" : ""}</span>`;
  return details("committees", open, summary, body);
}

/** Collapsible list of the previous plenary votes with their results. */
export function recentSection(l, hass, recent, open = false) {
  const votes = recent || [];
  if (!votes.length) return "";
  const rows = votes
    .map((r) => {
      const meta = [r.start ? formatDateTime(hass, r.start) : "", r.matter].filter(Boolean).join(" · ");
      return `<div>${meta ? `<div class="sub">${esc(meta)}</div>` : ""}${link(r.title || r.vote_id, matterUrl(r))}</div><div class="r">${esc(r.result)}</div>`;
    })
    .join("");
  const summary = `${esc(t(l, "recent"))} <span class="count">${esc(t(l, "votes_count", { n: formatNumber(hass, votes.length, 0) }))}</span>`;
  return details("recent", open, summary, `<div class="recent">${rows}</div>`);
}

/** Collapsible top 10 speakers of the last 30 days; followed members in bold. */
export function speakersSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const speakers = state.attributes?.speakers || [];
  if (!speakers.length) return "";
  const rows = speakers
    .map((s, i) => `<div class="${s.followed ? "strong" : ""}">${i + 1}. ${link(s.name, s.member_id ? `${MEMBER_URL}${encodeURIComponent(s.member_id)}` : null)}${s.group ? ` <span class="sub">${esc(s.group)}</span>` : ""}</div><div class="r">${esc(formatNumber(hass, s.count, 0))}</div>`)
    .join("");
  const summary = `${esc(t(l, "top_speakers"))} <span class="count">${esc(t(l, "speeches_30d", { n: formatNumber(hass, Number(state.state) || 0, 0) }))}</span>`;
  return details("speakers", open, summary, `<div class="table">${rows}</div>`);
}

/** Collapsible list of the member's newest plenary speeches. */
export function speechesSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  const items = a.speeches || [];
  const body = items.length
    ? `<ul class="items">${items
        .map((s) => {
          const title = s.title ? link(s.title, s.matter_url) : esc(s.matter || "");
          const meta = [formatDateTime(hass, s.start), s.type].filter(Boolean).join(" · ");
          return `<li><div class="sub">${esc(meta)}</div><div>${title}</div>${s.excerpt ? `<div class="quote">${esc(s.excerpt)}</div>` : ""}</li>`;
        })
        .join("")}</ul>`
    : `<div class="sub">${esc(t(l, "nothing_yet"))}</div>`;
  const year = a.last_12_months != null ? ` · ${esc(t(l, "speeches_year", { n: formatNumber(hass, a.last_12_months, 0) }))}` : "";
  const summary = `${esc(t(l, "speeches"))} <span class="count">${esc(formatNumber(hass, Number(state.state) || 0, 0))}${year}</span>`;
  return details("speeches", open, summary, body);
}

const INITIATIVE_KINDS = ["written_questions", "law_initiatives", "action_initiatives", "budget_initiatives", "debate_initiatives", "other"];

/** Collapsible initiatives and written questions where the member signed first. */
export function initiativesSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  const total = Number(state.state) || 0;
  const rows = INITIATIVE_KINDS.filter((k) => a[k])
    .map((k) => {
      const label = t(l, k === "other" ? "other_initiatives" : k);
      const extra = k === "written_questions" && a.answered_questions ? ` <span class="sub">${esc(t(l, "answered", { n: formatNumber(hass, a.answered_questions, 0) }))}</span>` : "";
      return `<div>${esc(label)}${extra}</div><div class="r">${esc(formatNumber(hass, a[k], 0))}</div>`;
    })
    .join("");
  const parts = [];
  if (rows) parts.push(`<div class="table">${rows}</div>`);
  const latest = a.latest || [];
  if (latest.length) {
    parts.push(`<div class="sub-label">${esc(t(l, "latest_items"))}</div><ul class="items">${latest
      .slice(0, 6)
      .map((i) => {
        const meta = [formatDay(hass, i.date), i.decision || i.status, i.cosigners ? t(l, "cosigners", { n: i.cosigners }) : ""].filter(Boolean).join(" · ");
        return `<li><div>${link(i.id, i.url)} ${esc(i.title || "")}</div><div class="sub">${esc(meta)}</div></li>`;
      })
      .join("")}</ul>`);
  }
  if (!parts.length) parts.push(`<div class="sub">${esc(t(l, "nothing_yet"))}</div>`);
  const summary = `${esc(t(l, "initiatives"))} <span class="count">${esc(formatNumber(hass, total, 0))}</span>`;
  return details("initiatives", open, summary, parts.join(""));
}

const PLATFORMS = { x: "X", instagram: "Instagram", facebook: "Facebook", threads: "Threads", bluesky: "Bluesky", tiktok: "TikTok", youtube: "YouTube", linkedin: "LinkedIn", mastodon: "Mastodon" };

/** Collapsible background: born, home, profession, education, career and links. */
export function backgroundSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable") return "";
  const a = state.attributes || {};
  if (!a.profile_url) return "";
  const age = Number(state.state);
  const born = [a.birth_date ? formatDay(hass, a.birth_date) : a.birth_year, a.birthplace].filter(Boolean).join(", ");
  const rows = [["born", born], ["home", a.home_municipality], ["profession", a.profession]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<div class="strong">${esc(t(l, k))}</div><div>${esc(v)}</div>`)
    .join("");
  const parts = rows ? [`<div class="table kv">${rows}</div>`] : [];
  const edu = a.education || [];
  if (edu.length) {
    parts.push(`<div class="sub-label">${esc(t(l, "education"))}</div><ul>${edu
      .map((e) => `<li>${esc([e.name, e.institution, e.year].filter(Boolean).join(", "))}</li>`)
      .join("")}</ul>`);
  }
  const career = a.career || [];
  if (career.length) {
    parts.push(`<div class="sub-label">${esc(t(l, "career"))}</div><ul>${career
      .slice(0, 8)
      .map((c) => `<li>${esc(c.position)}${c.period ? ` <span class="sub">${esc(c.period)}</span>` : ""}</li>`)
      .join("")}</ul>`);
  }
  const links = [
    a.website ? [t(l, "website"), a.website] : null,
    a.wikipedia_url ? ["Wikipedia", a.wikipedia_url] : null,
    ...(a.social || []).map((x) => [PLATFORMS[x.platform] || x.platform, x.url]),
  ].filter(Boolean);
  if (links.length) {
    parts.push(`<div class="sub-label">${esc(t(l, "links"))}</div><div class="chips links">${links
      .map(([name, url]) => `<span class="chip">${link(name, url)}</span>`)
      .join("")}</div>`);
  }
  const sources = [link("eduskunta.fi", a.profile_url), a.wikidata_url ? link("Wikidata", a.wikidata_url) : ""].filter(Boolean).join(", ");
  parts.push(`<div class="sub">${esc(t(l, "source"))}: ${sources}</div>`);
  const summary = `${esc(t(l, "background"))} <span class="count">${[Number.isFinite(age) && state.state !== "unknown" ? esc(t(l, "age", { n: formatNumber(hass, age, 0) })) : "", esc(a.birthplace || "")].filter(Boolean).join(" · ")}</span>`;
  return details("background", open, summary, parts.join(""));
}

/** Collapsible declarations of interest: positions, holdings, income and gifts. */
export function interestsSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  const groups = [...(a.interests || []), ...(a.income || [])];
  const gifts = a.gifts || [];
  const parts = groups.map(
    (g) => `<div class="sub-label">${esc(g.heading)}</div><ul>${(g.items || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`,
  );
  if (gifts.length) {
    parts.push(
      `<div class="sub-label">${esc(t(l, "gifts"))} (${gifts.length})</div><ul>${gifts
        .map((g) => `<li>${esc([g.giver, g.description].filter(Boolean).join(" – "))}${g.value != null ? ` · ${esc(euros(hass, g.value))}` : ""}${g.year ? ` · ${esc(g.year)}` : ""}</li>`)
        .join("")}</ul>`,
    );
  }
  if (!parts.length) parts.push(`<div class="sub">${esc(t(l, "nothing_declared"))}</div>`);
  if (a.source_url) parts.push(`<div class="sub">${esc(t(l, "source"))}: ${link("eduskunta.fi", a.source_url)}</div>`);
  const count = Number(state.state) || 0;
  const summary = `${esc(t(l, "interests"))}${a.year ? ` ${esc(a.year)}` : ""} <span class="count">${count}${gifts.length ? ` · ${esc(t(l, "gifts").toLowerCase())} ${gifts.length}` : ""}</span>`;
  return details("interests", open, summary, parts.join(""));
}

const FUNDING_ROWS = ["own_funds", "private_persons", "companies", "party", "party_associations", "other", "mediated", "loans"];

/** Collapsible campaign funding disclosure of the latest election. */
export function fundingSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable") return "";
  const a = state.attributes || {};
  if (!a.election) return "";
  const title = esc(t(l, "funding_title", { year: a.election }));
  if (!a.declared) {
    return details("funding", open, title, `<div class="sub">${esc(t(l, "no_funding", { year: a.election }))}</div>`);
  }
  const rows = [
    ["costs", a.total_costs],
    ["funding_total", a.total_funding],
    ...FUNDING_ROWS.filter((k) => a[k]).map((k) => [k, a[k]]),
  ]
    .map(([k, v], i) => `<div class="${i < 2 ? "strong" : ""}">${esc(t(l, k))}</div><div class="r">${esc(euros(hass, v))}</div>`)
    .join("");
  const donors = (a.donors || []).length
    ? `<div class="sub-label">${esc(t(l, "donors"))}</div><div class="table">${a.donors
        .map((d) => `<div>${esc(d.name)} <span class="sub">${esc(t(l, d.source))}</span></div><div class="r">${esc(euros(hass, d.amount))}</div>`)
        .join("")}</div>`
    : "";
  const source = a.source_url ? `<div class="sub">${esc(t(l, "source"))}: ${link("vaalirahoitusvalvonta.fi", a.source_url)}</div>` : "";
  const summary = `${title} <span class="count">${esc(t(l, "costs").toLowerCase())} ${esc(euros(hass, a.total_costs))}</span>`;
  return details("funding", open, summary, `<div class="table">${rows}</div>${donors}${source}`);
}

const LOBBY_SHOWN = 10;

/** A half-year reporting period ("1.1.2026–30.6.2026"). */
function termText(hass, start, end) {
  return [formatDay(hass, start), formatDay(hass, end)].filter(Boolean).join("–");
}

/** Collapsible lobbying contacts reported to the Transparency Register. */
export function lobbyingSection(l, hass, state, open = false) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  const term = termText(hass, a.term_start, a.term_end);
  const count = Number(state.state) || 0;
  const title = esc(t(l, "lobbying"));
  const parts = [];
  if (!count) parts.push(`<div class="sub">${esc(t(l, "lobbying_none", { term }))}</div>`);
  const orgs = (a.organisations || []).slice(0, 5);
  if (orgs.length > 1) {
    parts.push(
      `<div class="sub-label">${esc(t(l, "lobbying_top"))}</div><div class="table">${orgs
        .map((o) => `<div>${esc(o.name)}</div><div class="r">${esc(formatNumber(hass, o.count, 0))}</div>`)
        .join("")}</div>`,
    );
  }
  const contacts = a.contacts || [];
  if (contacts.length) {
    const shown = contacts.slice(0, LOBBY_SHOWN);
    const more = count - shown.length;
    parts.push(
      `<div class="sub-label">${esc(t(l, "lobbying_recent"))} · ${esc(term)}</div><ul>${shown
        .map((c) => {
          const org = c.url ? link(c.organisation, c.url) : esc(c.organisation);
          const methods = (c.methods || []).map((m) => t(l, `m_${m}`)).join(", ");
          const topic = [c.project, c.topic].filter(Boolean).join(" ");
          return `<li>${org}${topic ? ` – ${esc(topic)}` : ""}<div class="sub">${esc([methods, c.reported ? t(l, "lobbying_reported", { d: formatDay(hass, c.reported) }) : ""].filter(Boolean).join(" · "))}</div></li>`;
        })
        .join("")}</ul>${more > 0 ? `<div class="sub">${esc(t(l, "lobbying_more", { n: formatNumber(hass, more, 0) }))}</div>` : ""}`,
    );
  }
  for (const p of a.previous_terms || []) {
    parts.push(`<div class="sub">${esc(t(l, "lobbying_previous", { term: termText(hass, p.term_start, p.term_end), n: formatNumber(hass, p.count, 0) }))}</div>`);
  }
  if (a.source_url) parts.push(`<div class="sub">${esc(t(l, "source"))}: ${link("avoimuusrekisteri.fi", a.source_url)}</div>`);
  const orgCount = a.organisation_count || 0;
  const summary = `${title} <span class="count">${esc(formatNumber(hass, count, 0))}${orgCount ? ` · ${esc(t(l, "lobbying_orgs", { n: formatNumber(hass, orgCount, 0) }))}` : ""}${term ? ` · ${esc(term)}` : ""}</span>`;
  return details("lobbying", open, summary, parts.join(""));
}

/** Clock time of an ISO timestamp, in the user's time format and zone. */
function isoTime(hass, iso) {
  const d = new Date(iso || "");
  if (Number.isNaN(d.getTime())) return "";
  const tf = hass?.locale?.time_format;
  const hour12 = tf === "12" ? true : tf === "24" ? false : undefined;
  const timeZone = hass?.locale?.time_zone === "server" && hass?.config?.time_zone ? hass.config.time_zone : undefined;
  return new Intl.DateTimeFormat(dateLocale(hass), { timeZone, hour: "2-digit", minute: "2-digit", hour12 }).format(d);
}

function watchLink(l, url, cls = "watch") {
  if (!url || !/^https:\/\//.test(url)) return "";
  return `<a class="link ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(t(l, "watch"))}</a>`;
}

/**
 * Live broadcast banner (verkkolahetys.eduskunta.fi): a pulsing LIVE badge, what is on and a
 * Watch button; when nothing is live, one quiet line with the next scheduled broadcast.
 */
export function liveBanner(l, hass, state, entityId = "") {
  if (!state || state.state === "unavailable" || state.state === "unknown") return "";
  const a = state.attributes || {};
  if (state.state === "on" && a.url) {
    const channel = t(l, `ch_${a.channel}`);
    // "Täysistunto 17.12.2026 klo 10" already says what it is; other titles get the channel.
    const named = (a.title || "").toLowerCase().startsWith(channel.toLowerCase());
    const meta = [named ? "" : channel, a.start ? t(l, "live_since", { time: isoTime(hass, a.start) }) : ""];
    const more = (a.live || []).length - 1;
    if (more > 0) meta.push(t(l, "more_live", { n: more }));
    return `<div class="live" data-entity="${esc(entityId)}"><span class="live-badge"><span class="pulse"></span>${esc(t(l, "live"))}</span><div class="live-text"><div class="live-title">${esc(a.title || "")}</div><div class="sub">${esc(meta.filter(Boolean).join(" · "))}</div></div>${watchLink(l, a.url)}</div>`;
  }
  const next = a.next;
  if (!next?.start) return "";
  const when = formatDateTime(hass, next.start);
  return `<div class="sub next-cast" data-entity="${esc(entityId)}">${link(t(l, "next_broadcast", { when }), next.url)}</div>`;
}

/** Small LIVE chip for the member card while a plenary session is on air. */
export function liveChip(l, state) {
  const a = state?.attributes || {};
  if (state?.state !== "on") return "";
  const plenary = a.channel === "plenary" ? a : (a.live || []).find((e) => e.channel === "plenary");
  if (!plenary?.url) return "";
  return `<a class="link chip live-chip" href="${esc(plenary.url)}" target="_blank" rel="noopener noreferrer"><span class="pulse"></span>${esc(t(l, "live"))} · ${esc(t(l, "ch_plenary"))} ▶</a>`;
}

/** Status chips: in session, plenary today, or which break and until when. */
export function sessionChips(l, hass, state) {
  if (!state || state.state === "unavailable" || state.state === "unknown") return [];
  const a = state.attributes || {};
  const est = a.next_session_estimated ? ` (${t(l, "estimate")})` : "";
  const time = a.next_session_time ? ` ${t(l, "at_time", { time: formatTime(hass, a.next_session_time) })}` : "";
  const next = a.next_session
    ? t(l, "next_session", { d: formatDay(hass, a.next_session) }) + (a.next_session_estimated ? est : time)
    : "";
  if (state.state === "on") {
    const range = a.break_start
      ? ` ${formatDay(hass, a.break_start)}–${a.break_end ? formatDay(hass, a.break_end) : ""}`
      : "";
    const left = a.days_left != null ? ` · ${t(l, "days_left", { n: a.days_left })}` : "";
    const chips = [{ cls: "break", text: `${t(l, `break_${a.break_type || "other"}`)}${range}${left}` }];
    if (next) chips.push({ cls: "", text: next });
    return chips;
  }
  if (a.sitting_today) return [{ cls: "ok", text: t(l, "session_today") + time }];
  return [{ cls: "ok", text: t(l, "in_session") }, ...(next ? [{ cls: "", text: next }] : [])];
}

/** Calendar season of a date: winter (Dec–Feb), spring, summer, autumn. */
export function seasonOf(now = new Date()) {
  const m = now.getMonth() + 1;
  return m === 12 || m <= 2 ? "winter" : m <= 5 ? "spring" : m <= 8 ? "summer" : "autumn";
}

/** Finnish holiday with a picture of its own: newyear, mayday, midsummer or independence, else null. */
export function holidayOf(now = new Date()) {
  const m = now.getMonth() + 1;
  const d = now.getDate();
  if ((m === 12 && d === 31) || (m === 1 && d === 1)) return "newyear";
  if ((m === 4 && d === 30) || (m === 5 && d === 1)) return "mayday";
  if (m === 12 && d === 6) return "independence";
  // Midsummer Day is the Saturday between 20 and 26 June; the eve is the Friday before it.
  const midsummerDay = d + 6 - now.getDay();
  if (m === 6 && now.getDay() >= 5 && midsummerDay >= 20 && midsummerDay <= 26) return "midsummer";
  return null;
}

/** Pictures served by the integration, one per season, break and holiday (also the keys of `image`). */
const PICTURES = ["winter", "spring", "summer", "autumn", "christmas", "easter", "election", "newyear", "mayday", "midsummer", "independence"];
const pictureUrl = (key) => `/eduskunta/pictures/${key}.webp?v=${CARD_VERSION}`;

/** The drawn picture for each season (spring uses the Easter one), shown if the photo is missing. */
const SEASON_ART = { winter: "winter", spring: "easter", summer: "summer", autumn: "autumn" };

function ownImage(url) {
  return typeof url === "string" && /^(https:\/\/|\/local\/)/.test(url) ? url : "";
}

/** Own pictures are used when `use_own_image` says so, or when it is not set and `image` is. */
function usesOwnImage(config) {
  return config.use_own_image ?? Boolean(config.image);
}

/**
 * The picture for today, shared by the chamber and TV cards: { image, art, fallback }.
 * The holiday's picture comes first, then the break's, then the season's. `image` in the config
 * is one address, or a map with the same keys and `default` for all the others.
 */
export function cardPicture(config, breakType, now = new Date()) {
  const season = seasonOf(now);
  const keys = [holidayOf(now), breakType, season];
  const art = TV_BREAK_SVG[breakType] ? breakType : SEASON_ART[season];
  let own = "";
  if (usesOwnImage(config)) {
    const image = config.image;
    own = image && typeof image === "object"
      ? [...keys, SEASON_ART[season], "default"].map((k) => ownImage(image[k])).find(Boolean)
      : ownImage(image);
  }
  return {
    image: own || pictureUrl(keys.find((k) => PICTURES.includes(k))),
    art,
    fallback: TV_BREAK_IMAGES[art],
  };
}

/** Style for a picture with another one behind it, seen only if the first cannot be loaded. */
function pictureStyle(...urls) {
  const css = urls.filter(Boolean).map((u) => `url("${u.replace(/["\\\n]/g, encodeURIComponent)}")`).join(", ");
  return esc(`background-image:${css}`);
}

/**
 * What the chamber card's picture banner shows:
 * { image, fallback, art, title, sub, badge: {text, cls} }.
 */
export function chamberBanner(l, breakState, liveState, config = {}, now = new Date()) {
  const a = breakState?.attributes || {};
  const onBreak = breakState?.state === "on";
  const type = a.break_type || "other";
  const sub = onBreak ? t(l, `break_${type}`) : t(l, now.getMonth() < 6 ? "spring_session" : "autumn_session");
  const lv = liveState?.attributes || {};
  let badge;
  if (liveState?.state === "on" && (lv.url || (lv.live || []).length)) badge = { text: t(l, "live"), cls: "live" };
  else if (onBreak) badge = { text: t(l, "break_other"), cls: "break" };
  else if (a.sitting_today) badge = { text: t(l, "badge_plenary"), cls: "ok" };
  else badge = { text: t(l, "in_session"), cls: "ok" };
  return { ...cardPicture(config, onBreak ? type : null, now), title: config.title ?? t(l, "chamber"), sub, badge };
}

/**
 * "passed" or "rejected" when the vote's own title says that Yes means approving the proposal
 * (final approval of a bill, a confidence vote); null when Yes and No are two rival proposals,
 * on a tie, or when the numbers are missing.
 */
export function voteOutcome(a) {
  const yes = Number(a?.yes);
  const no = Number(a?.no);
  if (!Number.isFinite(yes) || !Number.isFinite(no) || yes === no) return null;
  const title = String(a?.title || "").trim();
  const approval =
    /^((lakiehdotuksen|lakiehdotusten|lopullinen)\s+)?hyväksyminen\b/i.test(title) ||
    /^((lagförslagets|lagförslagens|slutligt)\s+)?(godkännande|antagande)\b/i.test(title) ||
    /^(luottamuslause|förtroende)/i.test(title);
  if (!approval) return null;
  return (typeof a.passed === "boolean" ? a.passed : yes > no) ? "passed" : "rejected";
}

const STYLE = `
  ha-card { padding: 16px; }
  .header { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
  .title { font-size: 1.2em; font-weight: 500; }
  .sub { font-size: 0.82em; color: var(--secondary-text-color); }
  .who { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .photo { width: 56px; height: 56px; flex: none; border-radius: 50%; object-fit: cover;
           object-position: 50% 15%; background: var(--secondary-background-color); }
  .ballot { font-size: 1em; font-weight: 600; padding: 6px 12px; border-radius: 14px; color: #fff;
            white-space: nowrap; cursor: pointer; }
  .vote { margin: 12px 0; cursor: pointer; }
  .vote .item { font-size: 0.95em; }
  .vote .what { font-size: 0.82em; color: var(--secondary-text-color); margin-top: 2px; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
  .chip { font-size: 0.78em; padding: 3px 9px; border-radius: 10px;
          background: var(--secondary-background-color); white-space: nowrap; }
  .chip.warn { background: rgba(198,40,40,.15); color: #c62828; font-weight: 500; }
  .chip.ok { background: rgba(46,125,50,.15); color: #2e7d32; }
  .chip.break { background: rgba(245,124,0,.16); color: #e65100; font-weight: 500; }
  .session .chip.ok::before, .session .chip.break::before { content: "●"; margin-right: 5px; }
  .session { margin-top: 8px; cursor: pointer; }
  .live { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 8px 10px;
          border-radius: 10px; background: rgba(198,40,40,.08); border-left: 3px solid #d32f2f; cursor: pointer; }
  .live-badge { display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 3px 8px;
                border-radius: 6px; background: #d32f2f; color: #fff; font-size: 0.72em;
                font-weight: 700; letter-spacing: .08em; }
  .pulse { width: 7px; height: 7px; border-radius: 50%; background: currentColor; flex: none;
           animation: edk-pulse 1.6s ease-in-out infinite; }
  @keyframes edk-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.7); } }
  @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }
  .live-text { flex: 1; min-width: 0; }
  .live-title { font-size: 0.9em; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  a.watch { flex: none; padding: 6px 12px; border-radius: 16px; background: #d32f2f; color: #fff !important;
            font-size: 0.82em; font-weight: 600; text-decoration: none !important; white-space: nowrap; }
  a.watch:hover { background: #b71c1c; }
  .next-cast { margin-top: 6px; }
  .next-cast::before { content: "▷ "; }
  a.live-chip { display: inline-flex; align-items: center; gap: 5px; background: rgba(211,47,47,.14);
                color: #c62828 !important; font-weight: 600; text-decoration: none !important; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
  .stat { cursor: pointer; }
  .stat .v { font-size: 1.25em; font-weight: 600; }
  .stat .l { font-size: 0.75em; color: var(--secondary-text-color); }
  .bar { display: flex; height: 10px; border-radius: 5px; overflow: hidden;
         background: var(--divider-color, #e0e0e0); }
  .bar div { height: 100%; }
  .legend { display: flex; gap: 10px; flex-wrap: wrap; font-size: 0.75em;
            color: var(--secondary-text-color); margin-top: 4px; }
  .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; }
  .section { margin-top: 12px; }
  details.more { margin-top: 12px; border-top: 1px solid var(--divider-color, rgba(0,0,0,.12)); padding-top: 8px; }
  details.more summary { cursor: pointer; font-size: 0.85em; color: var(--secondary-text-color); }
  details.more .count { margin-left: 6px; color: var(--primary-text-color); }
  .more-body { font-size: 0.85em; margin-top: 6px; }
  .more-body ul { margin: 2px 0 8px; padding-left: 18px; }
  .sub-label { font-weight: 500; margin-top: 6px; }
  .table { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; margin: 4px 0 8px; }
  ul.items { list-style: none; padding: 0; margin: 4px 0 8px; }
  ul.items li { padding: 4px 0; border-bottom: 1px solid var(--divider-color, #eee); }
  ul.items li:last-child { border-bottom: none; }
  .quote { color: var(--secondary-text-color); font-size: 0.9em; font-style: italic; margin-top: 2px; }
  ul.items li.mine { border-left: 3px solid var(--success-color, #2e7d32); padding-left: 8px; }
  .table.kv { grid-template-columns: auto 1fr; gap: 2px 16px; }
  .table .r { text-align: right; white-space: nowrap; }
  .table .strong { font-weight: 500; }
  .section .label { font-size: 0.78em; color: var(--secondary-text-color); margin-bottom: 4px; }
  .result { font-size: 2em; font-weight: 600; cursor: pointer; }
  .groups { display: grid; grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)); gap: 4px; }
  .group { font-size: 0.8em; padding: 3px 8px; border-radius: 8px; color: #fff; text-align: center; }
  .recent { font-size: 0.85em; display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; }
  .recent .r { font-weight: 600; text-align: right; }
  .empty { color: var(--secondary-text-color); }
  a.link { color: var(--primary-color, #03a9f4); text-decoration: none; }
  a.link:hover { text-decoration: underline; }
  .title a.link { color: inherit; }
  .chip a.link { color: inherit; }
  .chips.links .chip a.link { color: var(--primary-color, #03a9f4); }
  .actions { margin-top: 12px; }
  a.mail { display: inline-flex; align-items: center; gap: 6px; font-size: 0.9em; font-weight: 500;
           padding: 6px 14px; border-radius: 16px; text-decoration: none;
           color: var(--text-primary-color, #fff); background: var(--primary-color, #03a9f4); }
  a.mail:hover { filter: brightness(1.08); }
  .banner { position: relative; height: 120px; border-radius: 12px; overflow: hidden;
            background: var(--secondary-background-color); }
  .banner[data-entity] { cursor: pointer; }
  .banner-image { position: absolute; inset: 0; background: 50% 40% / cover no-repeat; }
  .banner::after { content: ""; position: absolute; inset: 0; pointer-events: none;
                   background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, transparent 100%); }
  .banner-row { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; padding: 10px 14px;
                display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
                gap: 4px 10px; color: #fff; }
  .banner-text { flex: 1 1 auto; min-width: 0; text-shadow: 0 1px 3px rgba(0,0,0,.45); }
  .banner-title { font-size: 1.3em; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
                  line-height: 1.15; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .banner-sub { font-size: 0.85em; opacity: .92; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .badge { flex: none; display: inline-flex; align-items: center; gap: 6px; max-width: 100%;
           padding: 4px 10px; border-radius: 999px; background: rgba(0,0,0,0.55);
           -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
           border: 1px solid rgba(255,255,255,.35); color: #fff; font-size: 0.72em; font-weight: 700;
           letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  .badge .bdot { width: 7px; height: 7px; border-radius: 50%; background: #fff; flex: none; }
  .badge.live .bdot { background: #ff5252; animation: edk-pulse 1.6s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .badge.live .bdot { animation: none; } }
  .chips.status { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .chips.status .chip { font-size: 0.8em; padding: 4px 10px; border-radius: 12px; white-space: normal; }
  .divider { border-top: 1px solid var(--divider-color, rgba(0,0,0,.12)); margin: 14px -16px 12px; }
  .vote-head { font-size: 0.75em; color: var(--secondary-text-color); text-transform: uppercase;
               letter-spacing: .05em; }
  .result-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 10px; margin: 2px 0 6px; }
  .result-row .result { font-size: 1.6em; font-weight: 700; line-height: 1.2; color: var(--primary-text-color); }
  .outcome { font-size: 0.8em; font-weight: 600; padding: 3px 10px; border-radius: 12px; white-space: nowrap; }
  .outcome.passed { background: rgba(46,125,50,.15); color: var(--success-color, #2e7d32);
                    border: 1px solid rgba(46,125,50,.35); }
  .outcome.rejected { background: rgba(198,40,40,.12); color: var(--error-color, #c62828);
                      border: 1px solid rgba(198,40,40,.35); }
  .chamber .vote { margin-top: 4px; }
`;

class EduskuntaBase extends HTMLElement {
  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  setConfig(config) {
    this._config = { ...config };
    if (this._hass) this._render();
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  _state(entityId) {
    return entityId ? this._hass.states[entityId] : undefined;
  }

  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
    );
  }

  _paint(html) {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card>${html}</ha-card>`;
    this.shadowRoot.querySelectorAll("[data-entity]").forEach((el) => {
      el.addEventListener("click", () => this._moreInfo(el.dataset.entity));
    });
    // Remember which collapsible sections are open across re-renders.
    this.shadowRoot.querySelectorAll("details[data-key]").forEach((el) => {
      el.addEventListener("toggle", () => {
        this._open = this._open || new Set();
        if (el.open) this._open.add(el.dataset.key);
        else this._open.delete(el.dataset.key);
      });
    });
    // A portrait that is missing hides itself instead of showing a broken image.
    this.shadowRoot.querySelectorAll("img.photo").forEach((img) => {
      img.addEventListener("error", () => img.remove());
    });
    // A link opens the page on eduskunta.fi, not the entity dialog underneath it.
    this.shadowRoot.querySelectorAll("a.link, a.mail").forEach((el) => {
      el.addEventListener("click", (ev) => ev.stopPropagation());
    });
  }
}

/** Official portrait of the member on eduskunta.fi. */
export function photoUrl(attrs) {
  const url = attrs?.photo_url || (attrs?.member_id ? `https://www.eduskunta.fi/api/memberImages/${encodeURIComponent(attrs.member_id)}/jpg` : "");
  return /^(https:\/\/|data:image\/)/.test(url) ? url : "";
}

export function distributionBar(l, attrs, hass) {
  const parts = ["yes", "no", "blank", "absent"]
    .map((b) => ({ b, v: Number(attrs?.[`${b}_share`]) || 0 }))
    .filter((p) => p.v > 0);
  if (!parts.length) return "";
  const bar = parts
    .map((p) => `<div style="width:${p.v}%;background:${BALLOT_COLORS[p.b]}"></div>`)
    .join("");
  const legend = parts
    .map((p) => `<span><span class="dot" style="background:${BALLOT_COLORS[p.b]}"></span>${esc(t(l, p.b))} ${pct(hass, p.v)}</span>`)
    .join("");
  return `<div class="bar">${bar}</div><div class="legend">${legend}</div>`;
}

class EduskuntaMemberCard extends EduskuntaBase {
  static getConfigElement() {
    return document.createElement("eduskunta-card-editor");
  }

  static getStubConfig(hass) {
    const [device] = findDevices(hass).members;
    return device ? { device_id: device } : {};
  }

  getCardSize() {
    return 6;
  }

  _render() {
    if (!this._config || !this._hass) return;
    const l = lang(this._hass);
    const deviceId = this._config.device_id || findDevices(this._hass).members[0];
    const ents = deviceId ? discover(this._hass, deviceId) : {};
    if (!ents.latest_ballot) {
      this._paint(`<div class="empty">${esc(t(l, "no_device"))}</div>`);
      return;
    }
    const device = this._hass.devices?.[deviceId];
    const name = this._config.title ?? device?.name_by_user ?? device?.name ?? t(l, "member");
    const ballot = this._state(ents.latest_ballot);
    const b = ballot?.state;
    const a = ballot?.attributes || {};
    const group = this._state(ents.parliamentary_group);
    const ga = group?.attributes || {};
    const photo = this._config.show_photo !== false ? photoUrl(ga) : "";
    const att = this._state(ents.attendance_12m);
    const term = this._state(ents.attendance_term);
    const dev = this._state(ents.party_line_deviation);

    const sub = [group?.state, ga.electoral_district].filter((x) => x && x !== "unknown").join(" · ");
    const color = BALLOT_COLORS[b] || BALLOT_COLORS.absent;
    const chips = [];
    if (a.deviated === true) chips.push(`<span class="chip warn">${esc(t(l, "against_group"))}</span>`);
    else if (a.deviated === false) chips.push(`<span class="chip ok">${esc(t(l, "with_group"))}</span>`);
    if (a.result) chips.push(`<span class="chip">${esc(a.result)}</span>`);
    if (a.matter) chips.push(`<span class="chip">${link(a.matter, matterUrl(a))}</span>`);

    const avg = att?.attributes?.chamber_average;
    const stats = [
      [ents.attendance_12m, pct(this._hass, num(att)), t(l, "attendance_12m") + (avg != null ? ` (${t(l, "chamber_avg", { v: formatNumber(this._hass, avg) })})` : "")],
      [ents.attendance_term, pct(this._hass, num(term)), t(l, "attendance_term")],
      [ents.party_line_deviation, pct(this._hass, num(dev)), t(l, "deviation")],
    ]
      .map(([e, v, lbl]) => `<div class="stat" data-entity="${esc(e)}"><div class="v">${esc(v)}</div><div class="l">${esc(lbl)}</div></div>`)
      .join("");

    const committees =
      this._config.show_committees !== false && (ga.committees || []).length
        ? `<div class="section"><div class="label">${esc(t(l, "committees"))}</div><div class="chips">${ga.committees
            .map((c) => `<span class="chip">${esc(c.name)}${c.role ? ` · ${esc(c.role)}` : ""}</span>`)
            .join("")}</div></div>`
        : "";
    this._open = this._open || new Set();
    const backgroundHtml = this._config.show_background !== false
      ? backgroundSection(l, this._hass, this._state(ents.background), this._open.has("background"))
      : "";
    const speeches = this._config.show_speeches !== false
      ? speechesSection(l, this._hass, this._state(ents.speeches), this._open.has("speeches"))
      : "";
    const initiatives = this._config.show_initiatives !== false
      ? initiativesSection(l, this._hass, this._state(ents.initiatives), this._open.has("initiatives"))
      : "";
    const interests = this._config.show_interests !== false
      ? interestsSection(l, this._hass, this._state(ents.declared_interests), this._open.has("interests"))
      : "";
    const funding = this._config.show_funding !== false
      ? fundingSection(l, this._hass, this._state(ents.campaign_funding), this._open.has("funding"))
      : "";
    const lobbying = this._config.show_lobbying !== false
      ? lobbyingSection(l, this._hass, this._state(ents.lobbying_contacts), this._open.has("lobbying"))
      : "";
    const mail = this._config.show_email !== false ? mailto(l, ga, a) : null;
    const actions = mail
      ? `<div class="actions"><a class="mail" href="${esc(mail)}">✉ ${esc(t(l, "email"))}</a></div>`
      : "";
    const rc = this._config.show_roll_call !== false ? rollCallChips(l, this._hass, this._state(ents.roll_call)) : [];
    const chamberId = this._config.show_live !== false ? findDevices(this._hass).chamber : undefined;
    const onAir = chamberId ? liveChip(l, this._state(discover(this._hass, chamberId).live_broadcast)) : "";
    const rollCall = rc.length || onAir
      ? `<div class="chips session status" data-entity="${esc(ents.roll_call)}">${onAir}${rc
          .map((c) => `<span class="chip ${c.cls}">${esc(c.text)}</span>`)
          .join("")}</div>`
      : "";
    const history = att?.attributes?.history_complete === false
      ? `<div class="sub">${esc(t(l, "loading"))}</div>`
      : "";

    this._paint(`
      <div class="header">
        <div class="who">${photo ? `<img class="photo" src="${esc(photo)}" alt="${esc(name)}" loading="lazy">` : ""}<div><div class="title">${link(name, memberUrl(ga))}</div><div class="sub">${esc(sub)}</div></div></div>
        <span class="ballot" style="background:${color}" data-entity="${esc(ents.latest_ballot)}">${esc(b && STRINGS.en[b] ? t(l, b) : "–")}</span>
      </div>
      ${rollCall}
      <div class="vote" data-entity="${esc(ents.latest_ballot)}">
        <div class="item">${link(a.item || a.title || "", matterUrl(a))}</div>
        <div class="what">${esc(a.title || "")}${a.start ? ` · ${esc(formatDateTime(this._hass, a.start))}` : ""}</div>
        <div class="chips">${chips.join("")}</div>
      </div>
      <div class="stats">${stats}</div>
      ${this._config.show_distribution !== false ? `<div class="section" data-entity="${esc(ents.attendance_term)}"><div class="label">${esc(t(l, "term_votes"))}</div>${distributionBar(l, term?.attributes, this._hass)}</div>` : ""}
      ${committees}
      ${speeches}
      ${initiatives}
      ${backgroundHtml}
      ${interests}
      ${funding}
      ${lobbying}
      ${actions}
      ${history}
    `);
  }
}

class EduskuntaChamberCard extends EduskuntaBase {
  static getConfigElement() {
    return document.createElement("eduskunta-chamber-card-editor");
  }

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 6;
  }

  _render() {
    if (!this._config || !this._hass) return;
    const l = lang(this._hass);
    const deviceId = findDevices(this._hass).chamber;
    const ents = deviceId ? discover(this._hass, deviceId) : {};
    if (!ents.latest_vote) {
      this._paint(`<div class="empty">${esc(t(l, "no_chamber"))}</div>`);
      return;
    }
    const vote = this._state(ents.latest_vote);
    const a = vote?.attributes || {};
    const close = this._state(ents.close_vote);
    const total = (a.yes || 0) + (a.no || 0) + (a.blank || 0) + (a.absent || 0) || 1;
    const bar = ["yes", "no", "blank", "absent"]
      .filter((b) => a[b])
      .map((b) => `<div style="width:${(100 * a[b]) / total}%;background:${BALLOT_COLORS[b]}"></div>`)
      .join("");
    const legend = ["yes", "no", "blank", "absent"]
      .map((b) => `<span><span class="dot" style="background:${BALLOT_COLORS[b]}"></span>${esc(t(l, b))} ${a[b] ?? 0}</span>`)
      .join("");
    const chips = [];
    if (close?.state === "on") chips.push(`<span class="chip warn" data-entity="${esc(ents.close_vote)}">${esc(t(l, "close"))} · ${esc(t(l, "margin", { m: a.margin }))}</span>`);
    if (a.matter) chips.push(`<span class="chip">${link(a.matter, matterUrl(a))}</span>`);
    if (a.stage) chips.push(`<span class="chip">${esc(a.stage)}</span>`);

    const status = this._config.show_session !== false ? sessionChips(l, this._hass, this._state(ents.session_break)) : [];
    const session = status.length
      ? `<div class="chips session status" data-entity="${esc(ents.session_break)}">${status
          .map((c) => `<span class="chip ${c.cls}">${esc(c.text)}</span>`)
          .join("")}</div>`
      : "";

    const groups =
      this._config.show_groups !== false && a.groups
        ? `<div class="section"><div class="label">${esc(t(l, "groups"))}</div><div class="groups">${Object.entries(a.groups)
            .map(([abbr, g]) => `<div class="group" title="${esc(g.name)}" style="background:${BALLOT_COLORS[g.majority] || "#757575"}">${esc(abbr)}</div>`)
            .join("")}</div></div>`
        : "";
    const live = this._config.show_live !== false ? liveBanner(l, this._hass, this._state(ents.live_broadcast), ents.live_broadcast) : "";
    this._open = this._open || new Set();
    const chamberSections = [
      this._config.show_recent !== false ? recentSection(l, this._hass, a.recent, this._open.has("recent")) : "",
      this._config.show_agenda !== false ? agendaSection(l, this._hass, this._state(ents.plenary_agenda), this._open.has("agenda")) : "",
      this._config.show_meetings !== false ? committeesSection(l, this._hass, this._state(ents.committee_meetings), this._open.has("committees")) : "",
      this._config.show_speakers !== false ? speakersSection(l, this._hass, this._state(ents.top_speakers), this._open.has("speakers")) : "",
    ].join("");

    const breakState = this._state(ents.session_break);
    const banner = chamberBanner(l, breakState, this._config.show_live !== false ? this._state(ents.live_broadcast) : null, this._config);
    const top =
      this._config.show_banner === false
        ? `<div class="title">${esc(banner.title)}</div>`
        : `<div class="banner"${ents.session_break ? ` data-entity="${esc(ents.session_break)}"` : ""}>
            <div class="banner-image" style="${pictureStyle(banner.image, banner.fallback)}"></div>
            <div class="banner-row">
              <div class="banner-text"><div class="banner-title">${esc(banner.title)}</div><div class="banner-sub">${esc(banner.sub)}</div></div>
              <span class="badge ${banner.badge.cls}"><span class="bdot"></span>${esc(banner.badge.text)}</span>
            </div>
          </div>`;
    const outcome = voteOutcome(a);
    const score = Number.isFinite(a.yes) && Number.isFinite(a.no) ? `${a.yes} – ${a.no}` : vote?.state ?? "–";

    this._paint(`
      <div class="chamber">
      ${top}
      ${session}
      ${live}
      <div class="divider"></div>
      <div class="vote-head">${esc(t(l, "latest"))}${a.start ? ` · ${esc(formatDateTime(this._hass, a.start))}` : ""}</div>
      <div class="result-row">
        <span class="result" data-entity="${esc(ents.latest_vote)}">${esc(score)}</span>
        ${outcome ? `<span class="outcome ${outcome}">${esc(t(l, outcome))}</span>` : ""}
      </div>
      <div class="vote" data-entity="${esc(ents.latest_vote)}">
        <div class="item">${link(a.item || "", matterUrl(a))}</div>
        <div class="what">${esc(a.title || "")}</div>
        <div class="chips">${chips.join("")}</div>
      </div>
      <div class="bar">${bar}</div><div class="legend">${legend}</div>
      ${groups}
      ${chamberSections}
      </div>
    `);
  }
}


const TV_SITE = "https://verkkolahetys.eduskunta.fi/fi";
const HLS_SCRIPT = "/eduskunta/hls.light.min.js";
// Stylized Parliament House at dusk, shown when nothing is live (drawn for this card).
const TV_IDLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a33"/><stop offset=".55" stop-color="#16406d"/><stop offset=".78" stop-color="#3d6f9f"/><stop offset="1" stop-color="#0b1d33"/></linearGradient><radialGradient id="g" cx=".5" cy=".55" r=".45"><stop offset="0" stop-color="#9cc3ea" stop-opacity=".35"/><stop offset="1" stop-color="#9cc3ea" stop-opacity="0"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#b8ad9c"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><rect width="1600" height="900" fill="url(#g)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".9"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".9"/><rect x="368" y="564" width="864" height="16" opacity=".8"/></g><rect x="486" y="318" width="644" height="214" fill="#0b2a4a" opacity=".55"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><rect y="580" width="1600" height="320" fill="#0b1d33" opacity=".85"/></svg>`;
const TV_IDLE_IMAGE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(TV_IDLE_SVG)}`;

/** Pictures for each session break, drawn for the card (no download). */
const TV_BREAK_SVG = {
  christmas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030b1c"/><stop offset="0.5" stop-color="#0c2547"/><stop offset="0.8" stop-color="#1f4470"/><stop offset="1" stop-color="#0b1d33"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9f5"/><stop offset="1" stop-color="#8ea6c4"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e6cf"/><stop offset="1" stop-color="#c9b38f"/></linearGradient><radialGradient id="w" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffc870" stop-opacity=".55"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient><filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="663" cy="154" r="1.6" fill="#fff" opacity="0.42"/><circle cx="1097" cy="96" r="1.6" fill="#fff" opacity="0.43"/><circle cx="1039" cy="219" r="1.2" fill="#fff" opacity="0.62"/><circle cx="143" cy="246" r="1.3" fill="#fff" opacity="0.61"/><circle cx="1158" cy="126" r="2.1" fill="#fff" opacity="0.72"/><circle cx="1193" cy="63" r="1.8" fill="#fff" opacity="0.60"/><circle cx="452" cy="47" r="1.8" fill="#fff" opacity="0.47"/><circle cx="858" cy="147" r="1.7" fill="#fff" opacity="0.69"/><circle cx="1147" cy="185" r="1.3" fill="#fff" opacity="0.69"/><circle cx="384" cy="381" r="1.3" fill="#fff" opacity="0.76"/><circle cx="1155" cy="61" r="1.8" fill="#fff" opacity="0.65"/><circle cx="1088" cy="437" r="2.0" fill="#fff" opacity="0.63"/><circle cx="928" cy="370" r="1.5" fill="#fff" opacity="0.80"/><circle cx="1431" cy="249" r="1.3" fill="#fff" opacity="0.55"/><circle cx="1013" cy="351" r="1.9" fill="#fff" opacity="0.54"/><circle cx="149" cy="120" r="1.7" fill="#fff" opacity="0.48"/><circle cx="700" cy="155" r="2.1" fill="#fff" opacity="0.61"/><circle cx="1368" cy="79" r="2.0" fill="#fff" opacity="0.69"/><circle cx="642" cy="348" r="1.9" fill="#fff" opacity="0.70"/><circle cx="1187" cy="467" r="1.3" fill="#fff" opacity="0.45"/><circle cx="552" cy="485" r="1.9" fill="#fff" opacity="0.43"/><circle cx="1497" cy="317" r="1.8" fill="#fff" opacity="0.90"/><circle cx="912" cy="291" r="1.9" fill="#fff" opacity="0.84"/><circle cx="710" cy="23" r="2.1" fill="#fff" opacity="0.58"/><circle cx="1251" cy="119" r="1.7" fill="#fff" opacity="0.51"/><circle cx="588" cy="132" r="1.9" fill="#fff" opacity="0.60"/><circle cx="1016" cy="82" r="1.4" fill="#fff" opacity="0.60"/><circle cx="569" cy="140" r="2.0" fill="#fff" opacity="0.83"/><circle cx="570" cy="425" r="2.2" fill="#fff" opacity="0.74"/><circle cx="779" cy="236" r="1.4" fill="#fff" opacity="0.49"/><circle cx="475" cy="238" r="1.2" fill="#fff" opacity="0.82"/><circle cx="373" cy="269" r="1.5" fill="#fff" opacity="0.47"/><circle cx="1094" cy="378" r="1.8" fill="#fff" opacity="0.56"/><circle cx="257" cy="55" r="1.7" fill="#fff" opacity="0.84"/><circle cx="1393" cy="401" r="1.6" fill="#fff" opacity="0.60"/><circle cx="986" cy="410" r="1.3" fill="#fff" opacity="0.43"/><circle cx="427" cy="451" r="1.4" fill="#fff" opacity="0.57"/><circle cx="107" cy="104" r="1.2" fill="#fff" opacity="0.48"/><circle cx="207" cy="372" r="1.8" fill="#fff" opacity="0.44"/><circle cx="425" cy="385" r="1.3" fill="#fff" opacity="0.53"/><circle cx="711" cy="372" r="1.7" fill="#fff" opacity="0.46"/><circle cx="999" cy="477" r="1.7" fill="#fff" opacity="0.56"/><circle cx="295" cy="104" r="1.9" fill="#fff" opacity="0.77"/><circle cx="980" cy="165" r="1.7" fill="#fff" opacity="0.50"/><circle cx="1081" cy="370" r="1.3" fill="#fff" opacity="0.67"/><circle cx="55" cy="305" r="2.2" fill="#fff" opacity="0.83"/><circle cx="1425" cy="267" r="1.7" fill="#fff" opacity="0.85"/><circle cx="728" cy="228" r="1.7" fill="#fff" opacity="0.79"/><circle cx="675" cy="228" r="1.8" fill="#fff" opacity="0.79"/><circle cx="1553" cy="199" r="2.0" fill="#fff" opacity="0.81"/><circle cx="1515" cy="232" r="1.4" fill="#fff" opacity="0.65"/><circle cx="1497" cy="29" r="2.2" fill="#fff" opacity="0.80"/><circle cx="967" cy="265" r="1.4" fill="#fff" opacity="0.70"/><circle cx="705" cy="457" r="2.0" fill="#fff" opacity="0.76"/><circle cx="715" cy="373" r="1.3" fill="#fff" opacity="0.45"/><circle cx="962" cy="201" r="1.5" fill="#fff" opacity="0.64"/><circle cx="1249" cy="1" r="1.7" fill="#fff" opacity="0.73"/><circle cx="1317" cy="86" r="2.0" fill="#fff" opacity="0.46"/><circle cx="795" cy="204" r="1.7" fill="#fff" opacity="0.49"/><circle cx="1302" cy="340" r="1.3" fill="#fff" opacity="0.87"/><circle cx="1478" cy="405" r="1.7" fill="#fff" opacity="0.77"/><circle cx="173" cy="162" r="1.4" fill="#fff" opacity="0.46"/><circle cx="309" cy="476" r="2.0" fill="#fff" opacity="0.47"/><circle cx="1220" cy="485" r="1.9" fill="#fff" opacity="0.58"/><circle cx="1123" cy="134" r="1.2" fill="#fff" opacity="0.80"/><circle cx="1487" cy="105" r="1.7" fill="#fff" opacity="0.87"/><circle cx="888" cy="199" r="2.0" fill="#fff" opacity="0.51"/><circle cx="515" cy="217" r="1.5" fill="#fff" opacity="0.52"/><circle cx="1201" cy="333" r="1.5" fill="#fff" opacity="0.61"/><circle cx="268" cy="62" r="2.1" fill="#fff" opacity="0.58"/><ellipse cx="800" cy="420" rx="560" ry="260" fill="url(#w)"/><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#3a2208" opacity="0.55"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><g fill="#f4f8ff"><rect x="434" y="205" width="732" height="13" rx="6"/><rect x="442" y="295" width="716" height="8" rx="4"/><rect x="426" y="528" width="748" height="7" rx="3"/><rect x="396" y="544" width="808" height="7" rx="3"/><rect x="364" y="560" width="872" height="7" rx="3"/></g><path d="M440 226 Q470.0 248 500 226 Q530.0 248 560 226 Q590.0 248 620 226 Q650.0 248 680 226 Q710.0 248 740 226 Q770.0 248 800 226 Q830.0 248 860 226 Q890.0 248 920 226 Q950.0 248 980 226 Q1010.0 248 1040 226 Q1070.0 248 1100 226 Q1130.0 248 1160 226" fill="none" stroke="#2b2b2b" stroke-width="2" opacity=".6"/><circle cx="452" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="470" cy="241" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="488" cy="237" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="512" cy="237" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="530" cy="241" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="548" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="572" cy="237" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="590" cy="241" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="608" cy="237" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="632" cy="237" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="650" cy="241" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="668" cy="237" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="692" cy="237" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="710" cy="241" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="728" cy="237" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="752" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="770" cy="241" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="788" cy="237" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="812" cy="237" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="830" cy="241" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="848" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="872" cy="237" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="890" cy="241" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="908" cy="237" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="932" cy="237" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="950" cy="241" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="968" cy="237" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="992" cy="237" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="1010" cy="241" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="1028" cy="237" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="1052" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><circle cx="1070" cy="241" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="1088" cy="237" r="5" fill="#59e05f" filter="url(#glow)"/><circle cx="1112" cy="237" r="5" fill="#5ab0ff" filter="url(#glow)"/><circle cx="1130" cy="241" r="5" fill="#ff8ad8" filter="url(#glow)"/><circle cx="1148" cy="237" r="5" fill="#ff4d4d" filter="url(#glow)"/><path d="M446 314 Q470.0 328 494 314 Q518.0 328 542 314 Q566.0 328 590 314 Q614.0 328 638 314 Q662.0 328 686 314 Q710.0 328 734 314 Q758.0 328 782 314 Q806.0 328 830 314 Q854.0 328 878 314 Q902.0 328 926 314 Q950.0 328 974 314 Q998.0 328 1022 314 Q1046.0 328 1070 314 Q1094.0 328 1118 314" fill="none" stroke="#2b2b2b" stroke-width="2" opacity=".6"/><circle cx="456" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="470" cy="325" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="484" cy="322" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="504" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="518" cy="325" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="532" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="552" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="566" cy="325" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="580" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="600" cy="322" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="614" cy="325" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="628" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="648" cy="322" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="662" cy="325" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="676" cy="322" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="696" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="710" cy="325" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="724" cy="322" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="744" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="758" cy="325" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="772" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="792" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="806" cy="325" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="820" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="840" cy="322" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="854" cy="325" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="868" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="888" cy="322" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="902" cy="325" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="916" cy="322" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="936" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="950" cy="325" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="964" cy="322" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="984" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="998" cy="325" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="1012" cy="322" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="1032" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><circle cx="1046" cy="325" r="4" fill="#59e05f" filter="url(#glow)"/><circle cx="1060" cy="322" r="4" fill="#ffd54a" filter="url(#glow)"/><circle cx="1080" cy="322" r="4" fill="#ff4d4d" filter="url(#glow)"/><circle cx="1094" cy="325" r="4" fill="#ff8ad8" filter="url(#glow)"/><circle cx="1108" cy="322" r="4" fill="#5ab0ff" filter="url(#glow)"/><rect x="489" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="585" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="681" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="777" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="873" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="969" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="1065" y="322" width="14" height="204" fill="none" stroke="#ffd98a" stroke-width="2" stroke-dasharray="3 9" filter="url(#glow)" opacity=".9"/><rect x="242" y="628" width="16" height="22" fill="#4a2f1d"/><path d="M250 380 L294.33 489.2 L205.67000000000002 489.2Z" fill="#1f5a3a"/><path d="M250 380 L274.3815 440.06 Q250 429.14 225.61849999999998 440.06Z" fill="#f4f8ff"/><path d="M250 437.2 L314.48 562.0 L185.51999999999998 562.0Z" fill="#1f5a3a"/><path d="M250 437.2 L285.464 505.84000000000003 Q250 493.36 214.536 505.84000000000003Z" fill="#f4f8ff"/><path d="M250 497.0 L330.6 640 L169.4 640Z" fill="#1f5a3a"/><path d="M250 497.0 L294.33 575.65 Q250 561.35 205.67000000000002 575.65Z" fill="#f4f8ff"/><circle cx="257" cy="514" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="239" cy="607" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="250" cy="610" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="252" cy="530" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="248" cy="423" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="226" cy="457" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="208" cy="585" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="269" cy="517" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="233" cy="535" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="255" cy="527" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="201" cy="582" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="226" cy="536" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="266" cy="477" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="256" cy="525" r="5" fill="#ffd54a" filter="url(#glow)"/><polygon points="250.0,354.0 255.3,366.7 269.0,367.8 258.6,376.8 261.8,390.2 250.0,383.0 238.2,390.2 241.4,376.8 231.0,367.8 244.7,366.7" fill="#ffd54a" filter="url(#glow)"/><rect x="1342" y="628" width="16" height="22" fill="#4a2f1d"/><path d="M1350 380 L1394.33 489.2 L1305.67 489.2Z" fill="#1f5a3a"/><path d="M1350 380 L1374.3815 440.06 Q1350 429.14 1325.6185 440.06Z" fill="#f4f8ff"/><path d="M1350 437.2 L1414.48 562.0 L1285.52 562.0Z" fill="#1f5a3a"/><path d="M1350 437.2 L1385.464 505.84000000000003 Q1350 493.36 1314.536 505.84000000000003Z" fill="#f4f8ff"/><path d="M1350 497.0 L1430.6 640 L1269.4 640Z" fill="#1f5a3a"/><path d="M1350 497.0 L1394.33 575.65 Q1350 561.35 1305.67 575.65Z" fill="#f4f8ff"/><circle cx="1400" cy="577" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="1359" cy="511" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="1351" cy="524" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="1345" cy="563" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="1348" cy="530" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="1379" cy="615" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="1411" cy="601" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="1353" cy="473" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="1400" cy="615" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="1334" cy="448" r="5" fill="#ffd54a" filter="url(#glow)"/><circle cx="1315" cy="511" r="5" fill="#6fe36f" filter="url(#glow)"/><circle cx="1326" cy="469" r="5" fill="#6ab8ff" filter="url(#glow)"/><circle cx="1381" cy="558" r="5" fill="#ff5a5a" filter="url(#glow)"/><circle cx="1302" cy="606" r="5" fill="#ffd54a" filter="url(#glow)"/><polygon points="1350.0,354.0 1355.3,366.7 1369.0,367.8 1358.6,376.8 1361.8,390.2 1350.0,383.0 1338.2,390.2 1341.4,376.8 1331.0,367.8 1344.7,366.7" fill="#ffd54a" filter="url(#glow)"/><polygon points="800.0,168.0 805.8,182.0 820.9,183.2 809.4,193.1 812.9,207.8 800.0,199.9 787.1,207.8 790.6,193.1 779.1,183.2 794.2,182.0" fill="#ffe27a" filter="url(#glow)"/><circle cx="1466" cy="658" r="3.4" fill="#fff" opacity="0.48"/><circle cx="281" cy="478" r="1.9" fill="#fff" opacity="0.92"/><circle cx="815" cy="498" r="1.7" fill="#fff" opacity="0.77"/><circle cx="458" cy="165" r="3.5" fill="#fff" opacity="0.95"/><circle cx="827" cy="347" r="2.6" fill="#fff" opacity="0.60"/><circle cx="188" cy="739" r="2.4" fill="#fff" opacity="0.59"/><circle cx="939" cy="451" r="3.5" fill="#fff" opacity="0.61"/><circle cx="1059" cy="638" r="2.2" fill="#fff" opacity="0.93"/><circle cx="231" cy="807" r="2.0" fill="#fff" opacity="0.88"/><circle cx="172" cy="271" r="2.1" fill="#fff" opacity="0.90"/><circle cx="371" cy="276" r="3.7" fill="#fff" opacity="0.85"/><circle cx="1384" cy="838" r="4.3" fill="#fff" opacity="0.62"/><circle cx="1098" cy="527" r="3.1" fill="#fff" opacity="0.79"/><circle cx="183" cy="285" r="1.4" fill="#fff" opacity="0.78"/><circle cx="871" cy="74" r="2.1" fill="#fff" opacity="0.41"/><circle cx="181" cy="820" r="2.1" fill="#fff" opacity="0.73"/><circle cx="455" cy="68" r="2.1" fill="#fff" opacity="0.47"/><circle cx="23" cy="347" r="4.5" fill="#fff" opacity="0.63"/><circle cx="548" cy="636" r="1.6" fill="#fff" opacity="0.69"/><circle cx="488" cy="112" r="4.4" fill="#fff" opacity="0.54"/><circle cx="370" cy="206" r="4.3" fill="#fff" opacity="0.75"/><circle cx="1087" cy="777" r="1.9" fill="#fff" opacity="0.65"/><circle cx="1376" cy="182" r="2.1" fill="#fff" opacity="0.84"/><circle cx="512" cy="37" r="1.3" fill="#fff" opacity="0.80"/><circle cx="1128" cy="194" r="2.9" fill="#fff" opacity="0.54"/><circle cx="915" cy="108" r="3.4" fill="#fff" opacity="0.76"/><circle cx="1344" cy="506" r="3.0" fill="#fff" opacity="0.89"/><circle cx="1037" cy="315" r="3.5" fill="#fff" opacity="0.94"/><circle cx="701" cy="203" r="3.9" fill="#fff" opacity="0.79"/><circle cx="1302" cy="143" r="2.5" fill="#fff" opacity="0.59"/><circle cx="111" cy="857" r="1.6" fill="#fff" opacity="0.44"/><circle cx="1517" cy="900" r="2.0" fill="#fff" opacity="0.49"/><circle cx="173" cy="681" r="4.0" fill="#fff" opacity="0.88"/><circle cx="1373" cy="288" r="3.2" fill="#fff" opacity="0.78"/><circle cx="92" cy="470" r="1.8" fill="#fff" opacity="0.55"/><circle cx="7" cy="269" r="2.4" fill="#fff" opacity="0.58"/><circle cx="1120" cy="331" r="2.0" fill="#fff" opacity="0.93"/><circle cx="633" cy="223" r="2.4" fill="#fff" opacity="0.40"/><circle cx="781" cy="85" r="2.8" fill="#fff" opacity="0.68"/><circle cx="411" cy="254" r="2.9" fill="#fff" opacity="0.40"/><circle cx="541" cy="836" r="1.5" fill="#fff" opacity="0.62"/><circle cx="85" cy="403" r="1.3" fill="#fff" opacity="0.57"/><circle cx="476" cy="86" r="3.1" fill="#fff" opacity="0.69"/><circle cx="1537" cy="158" r="3.4" fill="#fff" opacity="0.79"/><circle cx="1221" cy="398" r="3.7" fill="#fff" opacity="0.80"/><circle cx="1012" cy="153" r="2.1" fill="#fff" opacity="0.74"/><circle cx="296" cy="44" r="3.9" fill="#fff" opacity="0.79"/><circle cx="1050" cy="642" r="2.6" fill="#fff" opacity="0.79"/><circle cx="1035" cy="142" r="4.2" fill="#fff" opacity="0.81"/><circle cx="1164" cy="854" r="3.9" fill="#fff" opacity="0.41"/><circle cx="1405" cy="598" r="3.8" fill="#fff" opacity="0.79"/><circle cx="1419" cy="658" r="2.0" fill="#fff" opacity="0.42"/><circle cx="272" cy="652" r="2.4" fill="#fff" opacity="0.46"/><circle cx="924" cy="571" r="1.4" fill="#fff" opacity="0.41"/><circle cx="1088" cy="697" r="2.0" fill="#fff" opacity="0.55"/><circle cx="935" cy="816" r="1.4" fill="#fff" opacity="0.91"/><circle cx="1096" cy="94" r="3.4" fill="#fff" opacity="0.44"/><circle cx="1508" cy="485" r="2.0" fill="#fff" opacity="0.44"/><circle cx="543" cy="240" r="3.6" fill="#fff" opacity="0.51"/><circle cx="1515" cy="665" r="4.4" fill="#fff" opacity="0.67"/><circle cx="783" cy="78" r="2.8" fill="#fff" opacity="0.78"/><circle cx="1570" cy="47" r="3.2" fill="#fff" opacity="0.75"/><circle cx="158" cy="614" r="1.7" fill="#fff" opacity="0.54"/><circle cx="1522" cy="709" r="2.2" fill="#fff" opacity="0.71"/><circle cx="25" cy="493" r="1.4" fill="#fff" opacity="0.55"/><circle cx="1376" cy="101" r="3.5" fill="#fff" opacity="0.77"/><circle cx="595" cy="725" r="2.9" fill="#fff" opacity="0.66"/><circle cx="955" cy="785" r="1.6" fill="#fff" opacity="0.89"/><circle cx="408" cy="319" r="4.4" fill="#fff" opacity="0.91"/><circle cx="35" cy="296" r="2.7" fill="#fff" opacity="0.85"/><circle cx="920" cy="275" r="2.5" fill="#fff" opacity="0.90"/><circle cx="431" cy="76" r="3.1" fill="#fff" opacity="0.48"/><circle cx="1073" cy="268" r="4.3" fill="#fff" opacity="0.47"/><circle cx="1293" cy="520" r="2.1" fill="#fff" opacity="0.46"/><circle cx="747" cy="236" r="2.8" fill="#fff" opacity="0.88"/><circle cx="807" cy="25" r="1.7" fill="#fff" opacity="0.92"/><circle cx="1395" cy="461" r="2.5" fill="#fff" opacity="0.80"/><circle cx="852" cy="352" r="2.4" fill="#fff" opacity="0.47"/><circle cx="678" cy="1" r="2.3" fill="#fff" opacity="0.59"/><circle cx="815" cy="122" r="4.3" fill="#fff" opacity="0.51"/><circle cx="24" cy="757" r="2.2" fill="#fff" opacity="0.60"/><circle cx="804" cy="399" r="4.5" fill="#fff" opacity="0.72"/><circle cx="738" cy="438" r="3.7" fill="#fff" opacity="0.87"/><circle cx="574" cy="104" r="1.4" fill="#fff" opacity="0.76"/><circle cx="1300" cy="152" r="2.0" fill="#fff" opacity="0.55"/><circle cx="1046" cy="323" r="1.8" fill="#fff" opacity="0.61"/><circle cx="876" cy="29" r="3.9" fill="#fff" opacity="0.75"/><circle cx="1134" cy="562" r="1.9" fill="#fff" opacity="0.44"/><circle cx="1499" cy="420" r="2.7" fill="#fff" opacity="0.81"/><circle cx="1319" cy="890" r="2.1" fill="#fff" opacity="0.43"/></svg>`,
  winter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9fd6"/><stop offset="0.55" stop-color="#b9dcf5"/><stop offset="0.85" stop-color="#f9d9c8"/><stop offset="1" stop-color="#dfe9f5"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#a9bfd9"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2eee8"/><stop offset="1" stop-color="#c8c0b4"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="230" cy="470" r="60" fill="#ffe1c2" opacity=".95"/><circle cx="230" cy="470" r="130" fill="#ffe1c2" opacity=".25"/><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#5c7fa6" opacity="0.5"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><g fill="#f4f8ff"><rect x="434" y="205" width="732" height="13" rx="6"/><rect x="442" y="295" width="716" height="8" rx="4"/><rect x="426" y="528" width="748" height="7" rx="3"/><rect x="396" y="544" width="808" height="7" rx="3"/><rect x="364" y="560" width="872" height="7" rx="3"/></g><rect x="1322" y="638" width="16" height="22" fill="#4a2f1d"/><path d="M1330 420 L1369.215 516.6 L1290.785 516.6Z" fill="#1f5a3a"/><path d="M1330 420 L1351.56825 473.13 Q1330 463.47 1308.43175 473.13Z" fill="#f4f8ff"/><path d="M1330 470.6 L1387.04 581.0 L1272.96 581.0Z" fill="#1f5a3a"/><path d="M1330 470.6 L1361.372 531.3199999999999 Q1330 520.28 1298.628 531.3199999999999Z" fill="#f4f8ff"/><path d="M1330 523.5 L1401.3 650 L1258.7 650Z" fill="#1f5a3a"/><path d="M1330 523.5 L1369.215 593.075 Q1330 580.425 1290.785 593.075Z" fill="#f4f8ff"/><rect x="1452" y="648" width="16" height="22" fill="#4a2f1d"/><path d="M1460 370 L1509.445 491.8 L1410.555 491.8Z" fill="#1f5a3a"/><path d="M1460 370 L1487.19475 436.99 Q1460 424.81 1432.80525 436.99Z" fill="#f4f8ff"/><path d="M1460 433.8 L1531.92 573.0 L1388.08 573.0Z" fill="#1f5a3a"/><path d="M1460 433.8 L1499.556 510.36 Q1460 496.44 1420.444 510.36Z" fill="#f4f8ff"/><path d="M1460 500.5 L1549.9 660 L1370.1 660Z" fill="#1f5a3a"/><path d="M1460 500.5 L1509.445 588.225 Q1460 572.275 1410.555 588.225Z" fill="#f4f8ff"/><rect x="142" y="648" width="16" height="22" fill="#4a2f1d"/><path d="M150 410 L192.625 515.0 L107.375 515.0Z" fill="#1f5a3a"/><path d="M150 410 L173.44375 467.75 Q150 457.25 126.55625 467.75Z" fill="#f4f8ff"/><path d="M150 465.0 L212.0 585.0 L88.0 585.0Z" fill="#1f5a3a"/><path d="M150 465.0 L184.1 531.0 Q150 519.0 115.9 531.0Z" fill="#f4f8ff"/><path d="M150 522.5 L227.5 660 L72.5 660Z" fill="#1f5a3a"/><path d="M150 522.5 L192.625 598.125 Q150 584.375 107.375 598.125Z" fill="#f4f8ff"/><g transform="translate(300 660) scale(1.0)"><circle cx="0" cy="0" r="48" fill="#f7fbff"/><circle cx="0" cy="-70" r="34" fill="#f7fbff"/><circle cx="0" cy="-124" r="24" fill="#f7fbff"/><path d="M0 -122 l26 5 l-26 4z" fill="#ff8a2a"/><circle cx="-8" cy="-130" r="3" fill="#222"/><circle cx="8" cy="-130" r="3" fill="#222"/><rect x="-30" y="-104" width="60" height="10" rx="5" fill="#d33"/><rect x="12" y="-104" width="10" height="34" fill="#d33"/><rect x="-20" y="-170" width="40" height="26" fill="#1f2a44"/><rect x="-30" y="-148" width="60" height="6" fill="#1f2a44"/><path d="M-30 -76 L-80 -104" stroke="#5a3a24" stroke-width="5"/><path d="M30 -76 L80 -100" stroke="#5a3a24" stroke-width="5"/></g><g transform="translate(1210 640) rotate(-8)"><rect x="-14" y="-190" width="10" height="200" rx="5" fill="#e53935"/><rect x="2" y="-190" width="10" height="200" rx="5" fill="#1e88e5"/><path d="M-24 -170 L-30 10" stroke="#555" stroke-width="4"/><path d="M24 -170 L30 10" stroke="#555" stroke-width="4"/><circle cx="-30" cy="0" r="7" fill="none" stroke="#555" stroke-width="3"/><circle cx="30" cy="0" r="7" fill="none" stroke="#555" stroke-width="3"/></g><circle cx="523" cy="756" r="2.5" fill="#fff" opacity="0.66"/><circle cx="831" cy="671" r="1.6" fill="#fff" opacity="0.59"/><circle cx="1369" cy="403" r="1.4" fill="#fff" opacity="0.66"/><circle cx="153" cy="212" r="2.1" fill="#fff" opacity="0.72"/><circle cx="1127" cy="225" r="2.0" fill="#fff" opacity="0.53"/><circle cx="1554" cy="460" r="2.0" fill="#fff" opacity="0.62"/><circle cx="499" cy="92" r="1.5" fill="#fff" opacity="0.62"/><circle cx="653" cy="244" r="1.9" fill="#fff" opacity="0.72"/><circle cx="413" cy="20" r="2.5" fill="#fff" opacity="0.57"/><circle cx="847" cy="763" r="2.1" fill="#fff" opacity="0.55"/><circle cx="692" cy="770" r="1.3" fill="#fff" opacity="0.51"/><circle cx="737" cy="128" r="2.4" fill="#fff" opacity="0.61"/><circle cx="442" cy="94" r="1.7" fill="#fff" opacity="0.50"/><circle cx="818" cy="661" r="2.0" fill="#fff" opacity="0.78"/><circle cx="44" cy="130" r="1.3" fill="#fff" opacity="0.68"/><circle cx="969" cy="601" r="2.1" fill="#fff" opacity="0.43"/><circle cx="1081" cy="875" r="2.0" fill="#fff" opacity="0.58"/><circle cx="223" cy="229" r="1.5" fill="#fff" opacity="0.61"/><circle cx="1396" cy="111" r="2.9" fill="#fff" opacity="0.69"/><circle cx="1325" cy="866" r="2.6" fill="#fff" opacity="0.58"/><circle cx="1129" cy="795" r="1.3" fill="#fff" opacity="0.71"/><circle cx="476" cy="583" r="2.9" fill="#fff" opacity="0.66"/><circle cx="622" cy="131" r="2.3" fill="#fff" opacity="0.61"/><circle cx="895" cy="715" r="2.6" fill="#fff" opacity="0.44"/><circle cx="615" cy="537" r="2.9" fill="#fff" opacity="0.48"/><circle cx="534" cy="228" r="2.6" fill="#fff" opacity="0.40"/><circle cx="1100" cy="308" r="3.0" fill="#fff" opacity="0.51"/><circle cx="647" cy="660" r="2.7" fill="#fff" opacity="0.50"/><circle cx="1077" cy="240" r="2.2" fill="#fff" opacity="0.41"/><circle cx="843" cy="721" r="2.4" fill="#fff" opacity="0.42"/><circle cx="397" cy="510" r="2.8" fill="#fff" opacity="0.66"/><circle cx="166" cy="263" r="1.6" fill="#fff" opacity="0.57"/><circle cx="758" cy="232" r="2.1" fill="#fff" opacity="0.68"/><circle cx="1471" cy="430" r="1.9" fill="#fff" opacity="0.56"/><circle cx="13" cy="816" r="1.7" fill="#fff" opacity="0.74"/><circle cx="138" cy="210" r="2.1" fill="#fff" opacity="0.48"/><circle cx="1568" cy="839" r="1.5" fill="#fff" opacity="0.59"/><circle cx="542" cy="778" r="2.8" fill="#fff" opacity="0.44"/><circle cx="1277" cy="507" r="2.3" fill="#fff" opacity="0.76"/><circle cx="993" cy="427" r="2.8" fill="#fff" opacity="0.42"/><circle cx="1218" cy="149" r="2.9" fill="#fff" opacity="0.42"/><circle cx="48" cy="610" r="1.5" fill="#fff" opacity="0.42"/><circle cx="123" cy="188" r="1.9" fill="#fff" opacity="0.76"/><circle cx="643" cy="750" r="1.4" fill="#fff" opacity="0.43"/><circle cx="339" cy="337" r="1.5" fill="#fff" opacity="0.66"/><circle cx="1074" cy="764" r="2.0" fill="#fff" opacity="0.52"/><circle cx="1485" cy="387" r="2.7" fill="#fff" opacity="0.79"/><circle cx="906" cy="173" r="1.4" fill="#fff" opacity="0.43"/><circle cx="165" cy="359" r="2.0" fill="#fff" opacity="0.75"/><circle cx="1149" cy="777" r="1.6" fill="#fff" opacity="0.54"/><circle cx="632" cy="841" r="2.6" fill="#fff" opacity="0.44"/><circle cx="1444" cy="484" r="1.6" fill="#fff" opacity="0.62"/><circle cx="914" cy="197" r="1.8" fill="#fff" opacity="0.69"/><circle cx="971" cy="31" r="2.3" fill="#fff" opacity="0.50"/><circle cx="1280" cy="785" r="1.9" fill="#fff" opacity="0.55"/><circle cx="950" cy="64" r="2.6" fill="#fff" opacity="0.42"/><circle cx="399" cy="765" r="1.3" fill="#fff" opacity="0.64"/><circle cx="743" cy="278" r="1.8" fill="#fff" opacity="0.78"/><circle cx="89" cy="268" r="2.5" fill="#fff" opacity="0.68"/><circle cx="564" cy="304" r="1.2" fill="#fff" opacity="0.70"/></svg>`,
  election: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2f6b"/><stop offset="0.55" stop-color="#2f6fb8"/><stop offset="0.85" stop-color="#a7c8ec"/><stop offset="1" stop-color="#0b1d33"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4a73"/><stop offset="1" stop-color="#0e2240"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#b8ad9c"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="800" cy="420" r="420" fill="#cfe3ff" opacity=".12"/><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#0b2a4a" opacity="0.5"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><path d="M440 218 Q470.0 244 500 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M446 228 L464 228 L455 248Z" fill="#003580"/><path d="M461 231 L479 231 L470 251Z" fill="#ffffff"/><path d="M476 228 L494 228 L485 248Z" fill="#003580"/><path d="M500 218 Q530.0 244 560 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M506 228 L524 228 L515 248Z" fill="#003580"/><path d="M521 231 L539 231 L530 251Z" fill="#ffffff"/><path d="M536 228 L554 228 L545 248Z" fill="#003580"/><path d="M560 218 Q590.0 244 620 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M566 228 L584 228 L575 248Z" fill="#003580"/><path d="M581 231 L599 231 L590 251Z" fill="#ffffff"/><path d="M596 228 L614 228 L605 248Z" fill="#003580"/><path d="M620 218 Q650.0 244 680 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M626 228 L644 228 L635 248Z" fill="#003580"/><path d="M641 231 L659 231 L650 251Z" fill="#ffffff"/><path d="M656 228 L674 228 L665 248Z" fill="#003580"/><path d="M680 218 Q710.0 244 740 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M686 228 L704 228 L695 248Z" fill="#003580"/><path d="M701 231 L719 231 L710 251Z" fill="#ffffff"/><path d="M716 228 L734 228 L725 248Z" fill="#003580"/><path d="M740 218 Q770.0 244 800 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M746 228 L764 228 L755 248Z" fill="#003580"/><path d="M761 231 L779 231 L770 251Z" fill="#ffffff"/><path d="M776 228 L794 228 L785 248Z" fill="#003580"/><path d="M800 218 Q830.0 244 860 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M806 228 L824 228 L815 248Z" fill="#003580"/><path d="M821 231 L839 231 L830 251Z" fill="#ffffff"/><path d="M836 228 L854 228 L845 248Z" fill="#003580"/><path d="M860 218 Q890.0 244 920 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M866 228 L884 228 L875 248Z" fill="#003580"/><path d="M881 231 L899 231 L890 251Z" fill="#ffffff"/><path d="M896 228 L914 228 L905 248Z" fill="#003580"/><path d="M920 218 Q950.0 244 980 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M926 228 L944 228 L935 248Z" fill="#003580"/><path d="M941 231 L959 231 L950 251Z" fill="#ffffff"/><path d="M956 228 L974 228 L965 248Z" fill="#003580"/><path d="M980 218 Q1010.0 244 1040 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M986 228 L1004 228 L995 248Z" fill="#003580"/><path d="M1001 231 L1019 231 L1010 251Z" fill="#ffffff"/><path d="M1016 228 L1034 228 L1025 248Z" fill="#003580"/><path d="M1040 218 Q1070.0 244 1100 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M1046 228 L1064 228 L1055 248Z" fill="#003580"/><path d="M1061 231 L1079 231 L1070 251Z" fill="#ffffff"/><path d="M1076 228 L1094 228 L1085 248Z" fill="#003580"/><path d="M1100 218 Q1130.0 244 1160 218" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M1106 228 L1124 228 L1115 248Z" fill="#003580"/><path d="M1121 231 L1139 231 L1130 251Z" fill="#ffffff"/><path d="M1136 228 L1154 228 L1145 248Z" fill="#003580"/><path d="M446 306 Q476.0 324 506 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M452 313 L470 313 L461 333Z" fill="#003580"/><path d="M467 315 L485 315 L476 335Z" fill="#ffffff"/><path d="M482 313 L500 313 L491 333Z" fill="#003580"/><path d="M506 306 Q536.0 324 566 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M512 313 L530 313 L521 333Z" fill="#003580"/><path d="M527 315 L545 315 L536 335Z" fill="#ffffff"/><path d="M542 313 L560 313 L551 333Z" fill="#003580"/><path d="M566 306 Q596.0 324 626 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M572 313 L590 313 L581 333Z" fill="#003580"/><path d="M587 315 L605 315 L596 335Z" fill="#ffffff"/><path d="M602 313 L620 313 L611 333Z" fill="#003580"/><path d="M626 306 Q656.0 324 686 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M632 313 L650 313 L641 333Z" fill="#003580"/><path d="M647 315 L665 315 L656 335Z" fill="#ffffff"/><path d="M662 313 L680 313 L671 333Z" fill="#003580"/><path d="M686 306 Q716.0 324 746 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M692 313 L710 313 L701 333Z" fill="#003580"/><path d="M707 315 L725 315 L716 335Z" fill="#ffffff"/><path d="M722 313 L740 313 L731 333Z" fill="#003580"/><path d="M746 306 Q776.0 324 806 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M752 313 L770 313 L761 333Z" fill="#003580"/><path d="M767 315 L785 315 L776 335Z" fill="#ffffff"/><path d="M782 313 L800 313 L791 333Z" fill="#003580"/><path d="M806 306 Q836.0 324 866 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M812 313 L830 313 L821 333Z" fill="#003580"/><path d="M827 315 L845 315 L836 335Z" fill="#ffffff"/><path d="M842 313 L860 313 L851 333Z" fill="#003580"/><path d="M866 306 Q896.0 324 926 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M872 313 L890 313 L881 333Z" fill="#003580"/><path d="M887 315 L905 315 L896 335Z" fill="#ffffff"/><path d="M902 313 L920 313 L911 333Z" fill="#003580"/><path d="M926 306 Q956.0 324 986 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M932 313 L950 313 L941 333Z" fill="#003580"/><path d="M947 315 L965 315 L956 335Z" fill="#ffffff"/><path d="M962 313 L980 313 L971 333Z" fill="#003580"/><path d="M986 306 Q1016.0 324 1046 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M992 313 L1010 313 L1001 333Z" fill="#003580"/><path d="M1007 315 L1025 315 L1016 335Z" fill="#ffffff"/><path d="M1022 313 L1040 313 L1031 333Z" fill="#003580"/><path d="M1046 306 Q1076.0 324 1106 306" stroke="#e9eef6" stroke-width="2" fill="none"/><path d="M1052 313 L1070 313 L1061 333Z" fill="#003580"/><path d="M1067 315 L1085 315 L1076 335Z" fill="#ffffff"/><path d="M1082 313 L1100 313 L1091 333Z" fill="#003580"/><rect x="247" y="250" width="6" height="293" fill="#e9e9e9"/><circle cx="250" cy="246" r="6" fill="#ffd54a"/><g transform="translate(253 254)"><path d="M0 0 Q37.5 -10 75.0 0 T150 0 V91.66666666666667 Q112.5 101.66666666666667 75.0 91.66666666666667 T0 91.66666666666667Z" fill="#fff"/><path d="M42 -4 V95.66666666666667" stroke="#003580" stroke-width="25"/><path d="M0 46 Q37.5 38 75.0 46 T150 46" stroke="#003580" stroke-width="25" fill="none"/></g><rect x="1317" y="250" width="6" height="293" fill="#e9e9e9"/><circle cx="1320" cy="246" r="6" fill="#ffd54a"/><g transform="translate(1323 254)"><path d="M0 0 Q37.5 -10 75.0 0 T150 0 V91.66666666666667 Q112.5 101.66666666666667 75.0 91.66666666666667 T0 91.66666666666667Z" fill="#fff"/><path d="M42 -4 V95.66666666666667" stroke="#003580" stroke-width="25"/><path d="M0 46 Q37.5 38 75.0 46 T150 46" stroke="#003580" stroke-width="25" fill="none"/></g><g transform="translate(1250 760)"><path d="M-90 -110 L90 -110 L110 -90 L-70 -90Z" fill="#dfe6ef"/><rect x="-90" y="-90" width="180" height="150" fill="#f7f9fc"/><path d="M90 -110 L110 -90 L110 60 L90 60Z" fill="#c9d3df"/><rect x="-40" y="-104" width="80" height="8" rx="3" fill="#2b3a4f"/><rect x="-60" y="-50" width="120" height="40" rx="6" fill="#003580"/><text x="0" y="-22" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">VAALIT</text><g transform="translate(0 -150) rotate(-8)"><rect x="-34" y="-50" width="68" height="90" rx="3" fill="#fff" stroke="#9aa9bd" stroke-width="2"/><circle cx="0" cy="-10" r="24" fill="none" stroke="#c62828" stroke-width="3"/><text x="0" y="-1" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#1a1a1a">123</text></g></g><g transform="translate(63 71) rotate(-30)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(1372 391) rotate(22)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(1306 80) rotate(-6)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(1533 347) rotate(-20)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(162 201) rotate(-7)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(1426 125) rotate(-21)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(279 225) rotate(11)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g><g transform="translate(375 362) rotate(21)" opacity=".8"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#fff"/><path d="M-6 0 l4 5 l9 -11" stroke="#003580" stroke-width="3" fill="none"/></g></svg>`,
  easter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcdf6"/><stop offset="0.6" stop-color="#d8efff"/><stop offset="1" stop-color="#fff6d6"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd16f"/><stop offset="1" stop-color="#4d9a3e"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#b8ad9c"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="230" cy="130" r="70" fill="#fff3b0" opacity=".9"/><circle cx="230" cy="130" r="120" fill="#fff3b0" opacity=".25"/><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#6f93b8" opacity="0.45"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><path d="M330 640 Q312 565.0 301.2 490" stroke="#5a3a24" stroke-width="4" fill="none"/><ellipse cx="327" cy="595" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="322" cy="565" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="316" cy="535" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="310" cy="505" rx="5" ry="8" fill="#efe8dc"/><path d="M345 640 Q355 565.0 361.0 490" stroke="#5a3a24" stroke-width="4" fill="none"/><ellipse cx="356" cy="595" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="359" cy="565" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="362" cy="535" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="365" cy="505" rx="5" ry="8" fill="#efe8dc"/><path d="M1260 640 Q1276 565.0 1285.6 490" stroke="#5a3a24" stroke-width="4" fill="none"/><ellipse cx="1274" cy="595" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1279" cy="565" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1284" cy="535" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1289" cy="505" rx="5" ry="8" fill="#efe8dc"/><path d="M1250 640 Q1238 565.0 1230.8 490" stroke="#5a3a24" stroke-width="4" fill="none"/><ellipse cx="1250" cy="595" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1246" cy="565" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1243" cy="535" rx="5" ry="8" fill="#efe8dc"/><ellipse cx="1239" cy="505" rx="5" ry="8" fill="#efe8dc"/><path d="M316 545 q10 -18 4 -30 q-14 8 -4 30z" fill="#ff7bb0"/><path d="M352 520 q10 -18 4 -30 q-14 8 -4 30z" fill="#ffd23f"/><path d="M1278 520 q10 -18 4 -30 q-14 8 -4 30z" fill="#7bd3ff"/><path d="M1240 548 q10 -18 4 -30 q-14 8 -4 30z" fill="#b38cff"/><g transform="translate(250 600) scale(1.05 1.05)"><ellipse cx="0" cy="0" rx="46" ry="38" fill="#d8c3a5"/><circle cx="-44" cy="-6" r="13" fill="#fff"/><ellipse cx="34" cy="-42" rx="26" ry="24" fill="#d8c3a5"/><ellipse cx="26" cy="-92" rx="9" ry="34" fill="#d8c3a5" transform="rotate(-12 26 -92)"/><ellipse cx="26" cy="-92" rx="4.5" ry="26" fill="#f4b6c2" transform="rotate(-12 26 -92)"/><ellipse cx="44" cy="-90" rx="9" ry="32" fill="#d8c3a5" transform="rotate(14 44 -90)"/><ellipse cx="44" cy="-90" rx="4.5" ry="24" fill="#f4b6c2" transform="rotate(14 44 -90)"/><circle cx="44" cy="-46" r="4" fill="#2a1d14"/><circle cx="59" cy="-38" r="4" fill="#e58aa0"/><ellipse cx="20" cy="34" rx="18" ry="8" fill="#d8c3a5"/></g><g transform="translate(1330 620) scale(-1.15 1.15)"><ellipse cx="0" cy="0" rx="46" ry="38" fill="#cfcac4"/><circle cx="-44" cy="-6" r="13" fill="#fff"/><ellipse cx="34" cy="-42" rx="26" ry="24" fill="#cfcac4"/><ellipse cx="26" cy="-92" rx="9" ry="34" fill="#cfcac4" transform="rotate(-12 26 -92)"/><ellipse cx="26" cy="-92" rx="4.5" ry="26" fill="#f4b6c2" transform="rotate(-12 26 -92)"/><ellipse cx="44" cy="-90" rx="9" ry="32" fill="#cfcac4" transform="rotate(14 44 -90)"/><ellipse cx="44" cy="-90" rx="4.5" ry="24" fill="#f4b6c2" transform="rotate(14 44 -90)"/><circle cx="44" cy="-46" r="4" fill="#2a1d14"/><circle cx="59" cy="-38" r="4" fill="#e58aa0"/><ellipse cx="20" cy="34" rx="18" ry="8" fill="#cfcac4"/></g><g transform="translate(1180 640) rotate(15) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#ff7bb0"/><path d="M-19 -2 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#fff" stroke-width="3"/></g><g transform="translate(1225 655) rotate(-12) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#ffd23f"/><circle cx="-7" cy="-8" r="3" fill="#fff"/><circle cx="7" cy="-3" r="3" fill="#fff"/><circle cx="-4" cy="8" r="3" fill="#fff"/><circle cx="8" cy="12" r="2.5" fill="#fff"/></g><g transform="translate(1440 650) rotate(-10) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#7bd3ff"/><rect x="-20" y="-6" width="40" height="5" fill="#fff" opacity=".9"/><rect x="-19" y="6" width="38" height="4" fill="#fff" opacity=".7"/></g><g transform="translate(1490 640) rotate(10) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#b38cff"/><path d="M-19 -2 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#fff" stroke-width="3"/></g><g transform="translate(400 625) rotate(6) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#ff9f5a"/><circle cx="-7" cy="-8" r="3" fill="#fff"/><circle cx="7" cy="-3" r="3" fill="#fff"/><circle cx="-4" cy="8" r="3" fill="#fff"/><circle cx="8" cy="12" r="2.5" fill="#fff"/></g><g transform="translate(1540 670) rotate(1) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#5fd38d"/><rect x="-20" y="-6" width="40" height="5" fill="#fff" opacity=".9"/><rect x="-19" y="6" width="38" height="4" fill="#fff" opacity=".7"/></g><g transform="translate(120 620) rotate(-2) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#ff7bb0"/><circle cx="-7" cy="-8" r="3" fill="#fff"/><circle cx="7" cy="-3" r="3" fill="#fff"/><circle cx="-4" cy="8" r="3" fill="#fff"/><circle cx="8" cy="12" r="2.5" fill="#fff"/></g><g transform="translate(1100 630) rotate(-1) scale(1.3)"><ellipse cx="0" cy="0" rx="20" ry="26" fill="#7bd3ff"/><path d="M-19 -2 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" fill="none" stroke="#fff" stroke-width="3"/></g><g transform="translate(60 610) scale(1)"><path d="M0 0 V-60" stroke="#3f8a3a" stroke-width="4"/><path d="M0 0 Q-14 -30 -6 -50" stroke="#4f9a46" stroke-width="5" fill="none"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(0 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(60 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(120 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(180 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(240 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(300 0 -64)"/><circle cx="0" cy="-64" r="8" fill="#ff9f1c"/></g><g transform="translate(1390 610) scale(0.85)"><path d="M0 0 V-60" stroke="#3f8a3a" stroke-width="4"/><path d="M0 0 Q-14 -30 -6 -50" stroke="#4f9a46" stroke-width="5" fill="none"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(0 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(60 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(120 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(180 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(240 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(300 0 -64)"/><circle cx="0" cy="-64" r="8" fill="#ff9f1c"/></g><g transform="translate(1560 615) scale(1)"><path d="M0 0 V-60" stroke="#3f8a3a" stroke-width="4"/><path d="M0 0 Q-14 -30 -6 -50" stroke="#4f9a46" stroke-width="5" fill="none"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(0 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(60 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(120 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(180 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(240 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(300 0 -64)"/><circle cx="0" cy="-64" r="8" fill="#ff9f1c"/></g><g transform="translate(1240 612) scale(0.8)"><path d="M0 0 V-60" stroke="#3f8a3a" stroke-width="4"/><path d="M0 0 Q-14 -30 -6 -50" stroke="#4f9a46" stroke-width="5" fill="none"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(0 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(60 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(120 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(180 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(240 0 -64)"/><ellipse cx="0" cy="-78" rx="7" ry="15" fill="#ffe14d" transform="rotate(300 0 -64)"/><circle cx="0" cy="-64" r="8" fill="#ff9f1c"/></g></svg>`,
  summer: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8fe0"/><stop offset="0.6" stop-color="#8fcdf6"/><stop offset="1" stop-color="#d8f0ff"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcf5a"/><stop offset="1" stop-color="#3f8f36"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#b8ad9c"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="180" cy="140" r="70" fill="#ffe14d"/><path d="M275 140 L310 140" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M262 188 L293 205" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M228 222 L245 253" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M180 235 L180 270" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M133 222 L115 253" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M98 188 L67 205" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M85 140 L50 140" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M98 93 L67 75" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M132 58 L115 27" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M180 45 L180 10" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M228 58 L245 27" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><path d="M262 92 L293 75" stroke="#ffe14d" stroke-width="8" stroke-linecap="round"/><g transform="translate(1130 200) scale(1.1)" fill="#fff" opacity=".95"><circle cx="0" cy="0" r="34"/><circle cx="36" cy="-14" r="42"/><circle cx="78" cy="0" r="32"/><rect x="0" y="0" width="80" height="32"/></g><g transform="translate(560 90) scale(0.8)" fill="#fff" opacity=".95"><circle cx="0" cy="0" r="34"/><circle cx="36" cy="-14" r="42"/><circle cx="78" cy="0" r="32"/><rect x="0" y="0" width="80" height="32"/></g><g transform="translate(1420 300) scale(0.7)" fill="#fff" opacity=".95"><circle cx="0" cy="0" r="34"/><circle cx="36" cy="-14" r="42"/><circle cx="78" cy="0" r="32"/><rect x="0" y="0" width="80" height="32"/></g><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#5d86b0" opacity="0.45"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><rect x="797" y="70" width="6" height="235" fill="#e9e9e9"/><circle cx="800" cy="66" r="6" fill="#ffd54a"/><g transform="translate(803 74)"><path d="M0 0 Q30.0 -10 60.0 0 T120 0 V73.33333333333333 Q90.0 83.33333333333333 60.0 73.33333333333333 T0 73.33333333333333Z" fill="#fff"/><path d="M33 -4 V77.33333333333333" stroke="#003580" stroke-width="20"/><path d="M0 37 Q30.0 29 60.0 37 T120 37" stroke="#003580" stroke-width="20" fill="none"/></g><rect x="231" y="360" width="18" height="300" fill="#f4f1ea"/><rect x="236" y="380" width="7" height="4" fill="#2b2b2b"/><rect x="234" y="423" width="10" height="4" fill="#2b2b2b"/><rect x="237" y="466" width="6" height="4" fill="#2b2b2b"/><rect x="236" y="509" width="10" height="4" fill="#2b2b2b"/><rect x="233" y="551" width="11" height="4" fill="#2b2b2b"/><rect x="231" y="594" width="8" height="4" fill="#2b2b2b"/><rect x="233" y="637" width="9" height="4" fill="#2b2b2b"/><circle cx="232" cy="265" r="28" fill="#7cc84a" opacity=".92"/><circle cx="237" cy="357" r="48" fill="#94d65c" opacity=".92"/><circle cx="302" cy="340" r="46" fill="#5fb23a" opacity=".92"/><circle cx="157" cy="307" r="37" fill="#94d65c" opacity=".92"/><circle cx="232" cy="384" r="35" fill="#5fb23a" opacity=".92"/><circle cx="248" cy="304" r="33" fill="#7cc84a" opacity=".92"/><circle cx="328" cy="267" r="48" fill="#7cc84a" opacity=".92"/><circle cx="250" cy="414" r="45" fill="#94d65c" opacity=".92"/><circle cx="187" cy="287" r="39" fill="#94d65c" opacity=".92"/><circle cx="293" cy="355" r="42" fill="#5fb23a" opacity=".92"/><circle cx="324" cy="390" r="48" fill="#7cc84a" opacity=".92"/><circle cx="329" cy="370" r="39" fill="#7cc84a" opacity=".92"/><circle cx="198" cy="430" r="40" fill="#94d65c" opacity=".92"/><circle cx="194" cy="359" r="33" fill="#5fb23a" opacity=".92"/><circle cx="130" cy="321" r="39" fill="#7cc84a" opacity=".92"/><circle cx="297" cy="327" r="38" fill="#5fb23a" opacity=".92"/><circle cx="254" cy="359" r="47" fill="#94d65c" opacity=".92"/><circle cx="151" cy="418" r="39" fill="#7cc84a" opacity=".92"/><circle cx="207" cy="348" r="29" fill="#7cc84a" opacity=".92"/><circle cx="341" cy="394" r="38" fill="#7cc84a" opacity=".92"/><circle cx="265" cy="338" r="48" fill="#94d65c" opacity=".92"/><circle cx="133" cy="418" r="28" fill="#7cc84a" opacity=".92"/><rect x="1351" y="360" width="18" height="300" fill="#f4f1ea"/><rect x="1351" y="380" width="11" height="4" fill="#2b2b2b"/><rect x="1353" y="423" width="8" height="4" fill="#2b2b2b"/><rect x="1355" y="466" width="6" height="4" fill="#2b2b2b"/><rect x="1355" y="509" width="7" height="4" fill="#2b2b2b"/><rect x="1357" y="551" width="7" height="4" fill="#2b2b2b"/><rect x="1352" y="594" width="12" height="4" fill="#2b2b2b"/><rect x="1354" y="637" width="8" height="4" fill="#2b2b2b"/><circle cx="1450" cy="289" r="34" fill="#5fb23a" opacity=".92"/><circle cx="1452" cy="386" r="33" fill="#94d65c" opacity=".92"/><circle cx="1426" cy="405" r="30" fill="#94d65c" opacity=".92"/><circle cx="1390" cy="412" r="37" fill="#7cc84a" opacity=".92"/><circle cx="1376" cy="427" r="34" fill="#94d65c" opacity=".92"/><circle cx="1270" cy="362" r="31" fill="#94d65c" opacity=".92"/><circle cx="1280" cy="317" r="41" fill="#7cc84a" opacity=".92"/><circle cx="1461" cy="285" r="43" fill="#5fb23a" opacity=".92"/><circle cx="1392" cy="264" r="43" fill="#5fb23a" opacity=".92"/><circle cx="1286" cy="429" r="43" fill="#7cc84a" opacity=".92"/><circle cx="1377" cy="292" r="45" fill="#94d65c" opacity=".92"/><circle cx="1470" cy="251" r="33" fill="#5fb23a" opacity=".92"/><circle cx="1369" cy="428" r="46" fill="#5fb23a" opacity=".92"/><circle cx="1420" cy="325" r="42" fill="#5fb23a" opacity=".92"/><circle cx="1359" cy="357" r="30" fill="#7cc84a" opacity=".92"/><circle cx="1413" cy="342" r="48" fill="#94d65c" opacity=".92"/><circle cx="1257" cy="255" r="47" fill="#7cc84a" opacity=".92"/><circle cx="1424" cy="334" r="31" fill="#94d65c" opacity=".92"/><circle cx="1373" cy="374" r="32" fill="#7cc84a" opacity=".92"/><circle cx="1304" cy="356" r="48" fill="#7cc84a" opacity=".92"/><circle cx="1336" cy="274" r="39" fill="#5fb23a" opacity=".92"/><circle cx="1371" cy="384" r="45" fill="#7cc84a" opacity=".92"/><g transform="translate(1442 744) scale(0.9006287829697955)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1368 735) scale(1.1310936286858626)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1390 754) scale(0.9379240810125934)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1555 791) scale(0.8471712897148618)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1382 706) scale(1.0345804660700253)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(365 741) scale(1.0890706138440789)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(247 741) scale(0.9201625588789597)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(43 795) scale(1.1685725017638597)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(351 790) scale(1.0003371176416342)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1533 768) scale(0.8588206578100153)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(345 717) scale(0.8157896747201746)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(364 702) scale(1.0654478614965026)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(58 773) scale(0.8053705852296034)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1378 800) scale(0.9208161508583317)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1237 692) scale(0.9722700255105873)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(368 753) scale(1.0270029530589402)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1280 763) scale(1.0782848564345529)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(247 691) scale(1.071985105833837)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(344 750) scale(1.107954658306888)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(320 772) scale(0.9888770079978613)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(117 744) scale(0.8019133121053204)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(102 705) scale(0.8515873952875488)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(49 747) scale(1.0934229694134217)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1245 789) scale(1.0988967261122227)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1263 770) scale(1.0229955694354629)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g><g transform="translate(1455 696) scale(1.086884042715933)"><path d="M0 0 V-40" stroke="#3f8a3a" stroke-width="3"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(0 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(36 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(72 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(108 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(144 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(180 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(216 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(252 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(288 0 -48)"/><ellipse cx="0" cy="-58" rx="4" ry="11" fill="#fff" transform="rotate(324 0 -48)"/><circle cx="0" cy="-48" r="6" fill="#ffc928"/></g></svg>`,
  autumn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24193a"/><stop offset="0.45" stop-color="#6b2f4a"/><stop offset="0.75" stop-color="#d0663a"/><stop offset="1" stop-color="#f0a04b"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3420"/><stop offset="1" stop-color="#2a170e"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0dcc0"/><stop offset="1" stop-color="#b99a78"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="1300" cy="520" r="90" fill="#ffb15c" opacity=".55"/><path d="M0 590 Q800 570 1600 590 V900 H0Z" fill="url(#gr)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".95"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".95"/><rect x="368" y="564" width="864" height="16" opacity=".9"/></g><rect x="506" y="318" width="604" height="214" fill="#3a1d14" opacity="0.5"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><path d="M210 640 L204 440 L218 440 L224 640Z" fill="#3b2416"/><circle cx="103" cy="316" r="45" fill="#e8541e" opacity=".9"/><circle cx="313" cy="493" r="52" fill="#f7c548" opacity=".9"/><circle cx="198" cy="420" r="53" fill="#f2a31b" opacity=".9"/><circle cx="324" cy="356" r="38" fill="#c62f2f" opacity=".9"/><circle cx="147" cy="465" r="45" fill="#c62f2f" opacity=".9"/><circle cx="233" cy="427" r="49" fill="#a8431c" opacity=".9"/><circle cx="110" cy="441" r="44" fill="#f7c548" opacity=".9"/><circle cx="151" cy="373" r="51" fill="#e8541e" opacity=".9"/><circle cx="87" cy="433" r="55" fill="#a8431c" opacity=".9"/><circle cx="236" cy="351" r="51" fill="#e8541e" opacity=".9"/><circle cx="106" cy="377" r="57" fill="#e8541e" opacity=".9"/><circle cx="176" cy="334" r="51" fill="#f7c548" opacity=".9"/><circle cx="298" cy="354" r="45" fill="#f2a31b" opacity=".9"/><circle cx="283" cy="427" r="57" fill="#f2a31b" opacity=".9"/><circle cx="345" cy="480" r="62" fill="#e8541e" opacity=".9"/><circle cx="220" cy="385" r="46" fill="#a8431c" opacity=".9"/><circle cx="207" cy="405" r="46" fill="#c62f2f" opacity=".9"/><circle cx="171" cy="422" r="45" fill="#f2a31b" opacity=".9"/><circle cx="195" cy="370" r="42" fill="#c62f2f" opacity=".9"/><circle cx="166" cy="393" r="40" fill="#f7c548" opacity=".9"/><circle cx="198" cy="372" r="54" fill="#a8431c" opacity=".9"/><circle cx="188" cy="476" r="41" fill="#f7c548" opacity=".9"/><circle cx="88" cy="336" r="38" fill="#f7c548" opacity=".9"/><circle cx="188" cy="424" r="49" fill="#e8541e" opacity=".9"/><circle cx="220" cy="369" r="41" fill="#e8541e" opacity=".9"/><circle cx="167" cy="463" r="56" fill="#f2a31b" opacity=".9"/><path d="M1390 640 L1384 440 L1398 440 L1404 640Z" fill="#3b2416"/><circle cx="1288" cy="405" r="54" fill="#f2a31b" opacity=".9"/><circle cx="1479" cy="464" r="46" fill="#e8541e" opacity=".9"/><circle cx="1304" cy="473" r="57" fill="#a8431c" opacity=".9"/><circle cx="1429" cy="365" r="39" fill="#c62f2f" opacity=".9"/><circle cx="1424" cy="346" r="39" fill="#f2a31b" opacity=".9"/><circle cx="1380" cy="319" r="57" fill="#f2a31b" opacity=".9"/><circle cx="1255" cy="393" r="51" fill="#c62f2f" opacity=".9"/><circle cx="1344" cy="468" r="47" fill="#e8541e" opacity=".9"/><circle cx="1354" cy="318" r="53" fill="#a8431c" opacity=".9"/><circle cx="1497" cy="326" r="51" fill="#e8541e" opacity=".9"/><circle cx="1452" cy="479" r="55" fill="#f2a31b" opacity=".9"/><circle cx="1523" cy="333" r="58" fill="#f2a31b" opacity=".9"/><circle cx="1453" cy="488" r="46" fill="#f7c548" opacity=".9"/><circle cx="1395" cy="480" r="47" fill="#f7c548" opacity=".9"/><circle cx="1276" cy="389" r="61" fill="#a8431c" opacity=".9"/><circle cx="1432" cy="416" r="51" fill="#e8541e" opacity=".9"/><circle cx="1436" cy="474" r="44" fill="#f7c548" opacity=".9"/><circle cx="1457" cy="362" r="38" fill="#f7c548" opacity=".9"/><circle cx="1330" cy="418" r="41" fill="#e8541e" opacity=".9"/><circle cx="1457" cy="457" r="49" fill="#f7c548" opacity=".9"/><circle cx="1333" cy="343" r="38" fill="#e8541e" opacity=".9"/><circle cx="1322" cy="474" r="50" fill="#e8541e" opacity=".9"/><circle cx="1439" cy="498" r="54" fill="#f2a31b" opacity=".9"/><circle cx="1324" cy="399" r="47" fill="#f2a31b" opacity=".9"/><circle cx="1516" cy="353" r="40" fill="#e8541e" opacity=".9"/><circle cx="1446" cy="435" r="62" fill="#f2a31b" opacity=".9"/><g transform="translate(259 857) rotate(247) scale(1.7487681384321123)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1244 651) rotate(317) scale(1.2491056641762328)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1271 414) rotate(100) scale(1.4532561947533207)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f7c548"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1157 223) rotate(265) scale(0.9375413198752032)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(735 126) rotate(98) scale(1.0345204280492142)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1367 858) rotate(199) scale(1.1917825192656957)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#a8431c"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1126 869) rotate(156) scale(1.4643381766995605)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1193 255) rotate(337) scale(1.2831658583156083)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1031 448) rotate(1) scale(1.0608875268775058)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(952 240) rotate(316) scale(1.3021369843722035)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(969 409) rotate(65) scale(0.9963684645325586)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(748 93) rotate(258) scale(1.6220538012517274)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(83 651) rotate(160) scale(1.017243869409091)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#a8431c"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(111 770) rotate(193) scale(1.353531657199418)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(135 628) rotate(56) scale(1.5588759520895377)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1007 294) rotate(84) scale(1.7609753596029836)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(718 625) rotate(81) scale(1.580561790071418)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(934 147) rotate(245) scale(1.1287452589869211)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1261 518) rotate(190) scale(1.1136592603263986)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(372 413) rotate(142) scale(1.0451064122685387)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(345 811) rotate(58) scale(1.6063823836885898)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1303 878) rotate(231) scale(1.2238012140209928)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#a8431c"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(516 548) rotate(201) scale(1.4667985943774837)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(769 377) rotate(184) scale(1.4196244607238167)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(905 235) rotate(24) scale(1.059080452873083)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(635 654) rotate(299) scale(1.769361515236271)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1530 34) rotate(148) scale(1.0994737597884856)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#a8431c"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(855 524) rotate(24) scale(1.227689095631154)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(465 627) rotate(11) scale(1.4877975832002264)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1161 363) rotate(267) scale(1.1733649030009388)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#c62f2f"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(846 597) rotate(68) scale(1.1710394846661571)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1277 848) rotate(68) scale(1.3274116303232393)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1448 152) rotate(32) scale(1.305767792360665)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(823 831) rotate(5) scale(1.1378158559681615)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1217 661) rotate(308) scale(1.4206252485467403)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(508 169) rotate(22) scale(1.7131531231132122)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(831 190) rotate(29) scale(1.1139019254095477)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#e8541e"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1254 564) rotate(100) scale(1.4911199208112698)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(408 530) rotate(259) scale(1.4472746728243255)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1041 316) rotate(320) scale(0.9573904705810513)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#e8541e"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1465 551) rotate(223) scale(0.9057144622329091)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1519 671) rotate(115) scale(1.3072385151524286)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#e8541e"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(475 659) rotate(171) scale(0.9349358067731549)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(544 651) rotate(223) scale(1.3984089822419836)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#a8431c"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(605 657) rotate(111) scale(1.7357135986434424)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(347 266) rotate(103) scale(1.7142322712577758)"><path d="M0 -16 C10 -12 14 0 0 16 C-14 0 -10 -12 0 -16Z" fill="#f2a31b"/><path d="M0 -14 V20" stroke="#5a3215" stroke-width="1.5"/></g><g transform="translate(1318 641) rotate(194) scale(1.2006154605715265)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(300 674) rotate(119) scale(0.913258384306781)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1328 659) rotate(289) scale(1.1926661486841825)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(134 627) rotate(82) scale(0.9533391893728418)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(132 622) rotate(329) scale(0.9692010957472965)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(94 674) rotate(186) scale(1.195236400372418)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(333 676) rotate(196) scale(1.3338961346289984)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(186 627) rotate(324) scale(0.9169303120465085)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(207 628) rotate(330) scale(0.9489309087096426)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1383 647) rotate(179) scale(1.030579806942189)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1244 678) rotate(308) scale(1.0604140951083507)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(303 670) rotate(223) scale(1.1064604685874593)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1397 665) rotate(289) scale(0.9240585488747081)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1514 630) rotate(268) scale(1.1180287428248639)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(207 642) rotate(251) scale(1.1454114969659186)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1523 673) rotate(295) scale(1.1575701335838997)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(205 651) rotate(325) scale(0.9828955140334488)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(311 660) rotate(48) scale(1.0633221073285382)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1264 676) rotate(190) scale(1.2229313419206962)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1354 677) rotate(87) scale(1.1724684830799332)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(179 654) rotate(352) scale(1.1970441719683844)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1398 653) rotate(230) scale(0.9776633727103405)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1306 648) rotate(131) scale(1.2445306821667967)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1284 649) rotate(356) scale(1.2213504660320487)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1318 639) rotate(316) scale(1.277367495384686)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1346 658) rotate(82) scale(1.1610893784039917)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1316 666) rotate(84) scale(1.3974626679040736)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(160 629) rotate(152) scale(1.2974438991476047)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f7c548"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(200 660) rotate(143) scale(1.355701250981054)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(258 620) rotate(223) scale(1.0995105626222774)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1543 649) rotate(131) scale(0.9110586477138568)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(267 678) rotate(358) scale(1.3264456608520014)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1551 674) rotate(334) scale(1.0142823087718178)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(177 649) rotate(133) scale(1.116264424149)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1344 665) rotate(80) scale(1.2563177497298073)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#c62f2f"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1467 621) rotate(209) scale(1.21078438780657)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1555 669) rotate(250) scale(0.9053160540338919)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#e8541e"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(79 630) rotate(102) scale(1.2581080391324746)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1271 654) rotate(243) scale(1.0024909604985122)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#a8431c"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g><g transform="translate(1547 653) rotate(233) scale(1.0714259103326076)"><polygon points="0,-22 6,-10 16,-14 12,-2 22,2 10,8 12,18 0,12 -12,18 -10,8 -22,2 -12,-2 -16,-14 -6,-10" fill="#f2a31b"/><path d="M0 12 V26" stroke="#5a3215" stroke-width="2"/></g></svg>`,
};
const TV_BREAK_IMAGES = Object.fromEntries(
  Object.entries(TV_BREAK_SVG).map(([k, svg]) => [k, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`]),
);

/** The picture for a break type, or the ordinary idle picture. */
export function tvPoster(breakType) {
  return TV_BREAK_IMAGES[breakType] || TV_IDLE_IMAGE;
}

/** What to say about a break under the TV picture: { kicker, when, sub }, or null when sitting. */
export function tvBreak(l, hass, state) {
  if (state?.state !== "on") return null;
  const a = state.attributes || {};
  const type = a.break_type || "other";
  const start = formatDay(hass, a.break_start);
  const when = !start ? "" : a.break_end ? `${start}–${formatDay(hass, a.break_end)}` : t(l, "tv_since", { d: start });
  const days = a.days_left != null ? t(l, "days_left", { n: a.days_left }) : "";
  const resume = a.next_session
    ? t(l, "tv_resume", { d: formatDay(hass, a.next_session) }) + (a.next_session_estimated ? ` (${t(l, "estimate")})` : "")
    : "";
  const lead = type === "election" && a.election_day ? t(l, "tv_election", { d: formatDay(hass, a.election_day) }) : resume;
  return { type, kicker: t(l, `break_${type}`), when, sub: [lead, days].filter(Boolean).join(" · ") };
}

function httpsOrNull(url) {
  return typeof url === "string" && /^https:\/\//.test(url) ? url : null;
}

/** "in 3 h 20 min", "starting soon", "tomorrow"… until an ISO time. */
export function countdown(l, iso, now = new Date()) {
  const ms = new Date(iso || "").getTime() - now.getTime();
  if (Number.isNaN(ms)) return "";
  const mins = Math.round(ms / 60000);
  if (mins <= 5) return t(l, "tv_soon");
  if (mins < 60) return t(l, "tv_in_min", { m: mins });
  if (mins < 24 * 60) return t(l, "tv_in_hours", { h: Math.floor(mins / 60), m: mins % 60 });
  const days = Math.round(mins / (24 * 60));
  return days <= 1 ? t(l, "tv_tomorrow") : t(l, "tv_in_days", { d: days });
}

/**
 * What the TV card shows: { mode: "live" | "next" | "off", title, sub, poster, stream, url,
 * recording: {title, stream, url} | null }.
 */
export function tvModel(l, hass, state, now = new Date(), breakState = null) {
  const a = state?.attributes || {};
  const brk = tvBreak(l, hass, breakState);
  const idle = tvPoster(brk?.type);
  const rec = a.latest_recording;
  const recording = rec && httpsOrNull(rec.stream_url)
    ? { title: rec.title, stream: rec.stream_url, url: httpsOrNull(rec.url), poster: httpsOrNull(rec.image) }
    : null;
  if (state?.state === "on" && httpsOrNull(a.url)) {
    return {
      mode: "live",
      title: a.title || "",
      sub: [
        (a.title || "").toLowerCase().startsWith(t(l, `ch_${a.channel}`).toLowerCase()) ? "" : t(l, `ch_${a.channel}`),
        a.start ? t(l, "live_since", { time: isoTime(hass, a.start) }) : "",
      ].filter(Boolean).join(" · "),
      poster: httpsOrNull(a.image),
      stream: httpsOrNull(a.stream_url),
      url: httpsOrNull(a.url),
      recording: null,
      speaker: a.current_speaker || null,
      item: a.current_item || null,
    };
  }
  if (brk) {
    return { mode: "break", title: t(l, "tv_off"), brk, poster: idle, stream: null, url: httpsOrNull(a.next?.url) || TV_SITE, recording };
  }
  const next = a.next;
  if (next?.start) {
    return {
      mode: "next",
      title: next.title || "",
      when: formatDateTime(hass, next.start),
      sub: countdown(l, next.start, now),
      poster: idle,
      stream: null,
      url: httpsOrNull(next.url),
      recording,
    };
  }
  return { mode: "off", title: t(l, "tv_off"), sub: "", poster: idle, stream: null, url: TV_SITE, recording };
}

/** The text under the TV picture: what is on, who is speaking now and the item. */
export function tvInfo(l, hass, m, title, entity, config = {}) {
  const links = [
    m.recording && config.show_recording !== false
      ? `<button class="rec" data-stream="${esc(m.recording.stream)}" title="${esc(m.recording.title || "")}">▶ ${esc(t(l, "tv_recording"))}</button>` : "",
    m.url ? `<a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(t(l, "tv_site"))} ↗</a>` : "",
  ].filter(Boolean).join("");
  const sp = m.speaker;
  const speaker = sp?.name && config.show_speaker !== false
    ? `<div class="speaker">${httpsOrNull(sp.photo_url) ? `<img class="face" src="${esc(sp.photo_url)}" alt="" loading="lazy">` : ""}<div class="who-now"><div class="k">${esc(t(l, "tv_speaking"))}</div><div class="name">${link(sp.name, memberUrl({ member_id: sp.member_id }))}${sp.party ? ` <span class="party">${esc(sp.party)}</span>` : ""}</div>${sp.minister || sp.started ? `<div class="sub">${esc([sp.minister, sp.started ? t(l, "live_since", { time: isoTime(hass, sp.started) }) : ""].filter(Boolean).join(" · "))}</div>` : ""}</div></div>`
    : "";
  const item = m.item?.title && config.show_speaker !== false
    ? `<div class="now-item"><span class="k">${esc(t(l, "tv_item"))}</span> ${esc(m.item.title)}${m.item.stage ? ` <span class="sub">· ${esc(m.item.stage)}</span>` : ""}</div>`
    : "";
  const infoTitle = m.mode === "off" || m.mode === "break" ? title : m.title;
  const infoSub = m.mode === "live" ? m.sub : "";
  return `<div class="title" data-entity="${esc(entity)}">${esc(infoTitle)}</div>${infoSub ? `<div class="sub">${esc(infoSub)}</div>` : ""}${speaker}${item}${links ? `<div class="links">${links}</div>` : ""}<div class="note" hidden></div>`;
}

let hlsLoading;
function loadHls() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (!hlsLoading) {
    hlsLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = HLS_SCRIPT;
      script.onload = () => (window.Hls ? resolve(window.Hls) : reject(new Error("hls.js missing")));
      script.onerror = () => { hlsLoading = undefined; reject(new Error("hls.js not served")); };
      document.head.appendChild(script);
    });
  }
  return hlsLoading;
}

const TV_STYLE = `
  ha-card { padding: 0; overflow: hidden; }
  .screen { position: relative; aspect-ratio: 16 / 9; background: #0b1d33 center / cover no-repeat; }
  .screen video { position: absolute; inset: 0; width: 100%; height: 100%; background: #000; }
  .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.05) 35%, rgba(0,0,0,.78)); }
  .overlay { position: absolute; left: 16px; right: 16px; bottom: 14px; color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.6); }
  .overlay .k { font-size: .78em; text-transform: uppercase; letter-spacing: .08em; opacity: .85; }
  .overlay .when { font-size: 1.45em; font-weight: 600; margin-top: 2px; }
  .overlay .in { font-size: .9em; opacity: .9; }
  .brand { position: absolute; top: 12px; right: 14px; color: #fff; font-weight: 700; font-size: .8em;
           letter-spacing: .06em; text-shadow: 0 1px 3px rgba(0,0,0,.6); opacity: .9; }
  .tv-badge { position: absolute; top: 12px; left: 12px; }
  .live-badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border-radius: 6px;
                background: #d32f2f; color: #fff; font-size: .72em; font-weight: 700; letter-spacing: .08em; }
  .pulse { width: 7px; height: 7px; border-radius: 50%; background: currentColor;
           animation: edk-pulse 1.6s ease-in-out infinite; }
  @keyframes edk-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.7); } }
  @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }
  button.play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 68px; height: 68px;
                border-radius: 50%; border: none; background: rgba(211,47,47,.92); color: #fff; font-size: 28px;
                cursor: pointer; box-shadow: 0 4px 18px rgba(0,0,0,.4); padding-left: 6px; }
  button.play:hover { background: #b71c1c; }
  .info { padding: 10px 16px 14px; }
  .speaker { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 8px 10px;
             border-radius: 10px; background: var(--secondary-background-color, rgba(0,0,0,.04)); }
  .speaker .face { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; object-position: 50% 15%; flex: none; }
  .speaker .k, .now-item .k { font-size: .7em; text-transform: uppercase; letter-spacing: .08em;
                               color: #d32f2f; font-weight: 600; }
  .speaker .name { font-weight: 500; }
  .speaker .party { font-size: .8em; color: var(--secondary-text-color); }
  .now-item { font-size: .85em; margin-top: 8px; }
  .info .title { font-size: 1em; font-weight: 500; }
  .info .sub { font-size: .82em; color: var(--secondary-text-color); margin-top: 2px; }
  .links { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 8px; font-size: .85em; }
  .links a, .links button { color: var(--primary-color); text-decoration: none; background: none; border: none;
                            padding: 0; font: inherit; cursor: pointer; text-align: left; }
  .note { font-size: .8em; color: var(--secondary-text-color); margin-top: 6px; }
`;

class EduskuntaTvCard extends EduskuntaBase {
  static getConfigElement() {
    return document.createElement("eduskunta-tv-card-editor");
  }

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 5;
  }

  disconnectedCallback() {
    this._stop();
  }

  _stop() {
    if (this._hls) { this._hls.destroy(); this._hls = undefined; }
    this._playing = undefined;
  }

  _render() {
    if (!this._config || !this._hass) return;
    const l = lang(this._hass);
    const deviceId = findDevices(this._hass).chamber;
    const ents = deviceId ? discover(this._hass, deviceId) : {};
    const entity = ents.live_broadcast;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (!entity) {
      this._screenKey = undefined;
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="empty">${esc(t(l, "no_chamber"))}</div></ha-card>`;
      return;
    }
    const breakEntity = this._config.show_break !== false ? ents.session_break : undefined;
    const breakState = breakEntity ? this._state(breakEntity) : null;
    const m = tvModel(l, this._hass, this._state(entity), new Date(), breakState);
    // A live broadcast shows its own preview image, if it has one.
    const picture = cardPicture(this._config, tvBreak(l, this._hass, breakState)?.type);
    m.poster = (m.mode === "live" && m.poster) || picture.image;
    m.fallback = picture.fallback;
    // A stream that is playing keeps playing until the broadcast changes.
    if (this._playing && this._playing !== m.stream && this._playing !== m.recording?.stream) this._stop();
    const title = this._config.title ?? t(l, "tv");
    const screenKey = JSON.stringify([m.mode, m.poster, m.stream, m.when, m.sub, m.title, m.brk, title, l]);
    if (screenKey !== this._screenKey && !this._playing) {
      this._screenKey = screenKey;
      this._infoKey = undefined;
      const badge = m.mode === "live" ? `<span class="live-badge tv-badge"><span class="pulse"></span>${esc(t(l, "live"))}</span>` : "";
      const overlay = m.mode === "next"
        ? `<div class="shade"></div><div class="overlay"><div class="k">${esc(t(l, "tv_next"))}</div><div class="when">${esc(m.when)}</div><div class="in">${esc(m.sub)}</div></div>`
        : m.mode === "break"
          ? `<div class="shade"></div><div class="overlay"><div class="k">${esc(m.brk.kicker)}</div>${m.brk.when ? `<div class="when">${esc(m.brk.when)}</div>` : ""}${m.brk.sub ? `<div class="in">${esc(m.brk.sub)}</div>` : ""}</div>`
        : m.mode === "off" ? `<div class="shade"></div><div class="overlay"><div class="when">${esc(m.title)}</div></div>` : "";
      const play = m.stream ? `<button class="play" data-stream="${esc(m.stream)}" aria-label="${esc(t(l, "tv_play"))}">▶</button>` : "";
      this.shadowRoot.innerHTML = `<style>${STYLE}${TV_STYLE}</style><ha-card>
        <div class="screen" style="${pictureStyle(m.poster, m.fallback)}">${overlay}${badge}<span class="brand">${esc(title)}</span>${play}</div>
        <div class="info"></div>
      </ha-card>`;
      this.shadowRoot.querySelector("button.play")?.addEventListener("click", () => this._play(m.stream, m.url, l));
      if (m.mode === "live" && m.stream && this._config.autoplay) this._play(m.stream, m.url, l, true);
    }
    // The text under the picture (current speaker, item) updates without touching the video.
    const infoKey = JSON.stringify([m, this._config, l]);
    if (infoKey === this._infoKey) return;
    this._infoKey = infoKey;
    const info = this.shadowRoot.querySelector(".info");
    if (!info) return;
    info.innerHTML = tvInfo(l, this._hass, m, title, entity, this._config);
    info.querySelector("[data-entity]")?.addEventListener("click", () => this._moreInfo(entity));
    info.querySelectorAll("button[data-stream]").forEach((el) => {
      el.addEventListener("click", () => this._play(el.dataset.stream, m.url, l));
    });
    info.querySelectorAll("img.face").forEach((img) => img.addEventListener("error", () => img.remove()));
  }

  async _play(stream, url, l, muted = false) {
    const screen = this.shadowRoot.querySelector(".screen");
    if (!screen || !stream) return;
    this._stop();
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.muted = muted;
    video.autoplay = true;
    screen.querySelector("button.play")?.remove();
    screen.querySelectorAll(".shade, .overlay").forEach((el) => el.remove());
    screen.appendChild(video);
    this._playing = stream;
    try {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = stream;
      } else {
        const Hls = await loadHls();
        if (!Hls.isSupported()) throw new Error("no MSE");
        this._hls = new Hls({ lowLatencyMode: false });
        this._hls.loadSource(stream);
        this._hls.attachMedia(video);
      }
      await video.play().catch(() => undefined);
    } catch (err) {
      video.remove();
      this._playing = undefined;
      const note = this.shadowRoot.querySelector(".note");
      if (note) { note.hidden = false; note.textContent = t(l, "tv_unsupported"); }
    }
  }
}

const IMAGE_KEYS = ["default", ...PICTURES];
const IMAGE_FIELDS = {
  name: "image",
  type: "expandable",
  expanded: true,
  schema: IMAGE_KEYS.map((name) => ({ name, selector: { text: {} } })),
};

/** The editor always edits a map of own pictures; one address for everything is its `default`. */
function imageToForm(image) {
  if (image && typeof image === "object") return image;
  return image ? { default: image } : {};
}

function imageFromForm(map) {
  const set = Object.entries(map || {}).filter(([, url]) => url);
  if (!set.length) return undefined;
  return set.length === 1 && set[0][0] === "default" ? set[0][1] : Object.fromEntries(set);
}

class EduskuntaEditor extends HTMLElement {
  static schema = [
    { name: "device_id", selector: { device: { integration: DOMAIN } } },
    { name: "title", selector: { text: {} } },
    { name: "show_distribution", selector: { boolean: {} } },
    { name: "show_committees", selector: { boolean: {} } },
    { name: "show_photo", selector: { boolean: {} } },
    { name: "show_roll_call", selector: { boolean: {} } },
    { name: "show_speeches", selector: { boolean: {} } },
    { name: "show_initiatives", selector: { boolean: {} } },
    { name: "show_background", selector: { boolean: {} } },
    { name: "show_interests", selector: { boolean: {} } },
    { name: "show_funding", selector: { boolean: {} } },
    { name: "show_lobbying", selector: { boolean: {} } },
    { name: "show_email", selector: { boolean: {} } },
    { name: "show_live", selector: { boolean: {} } },
  ];

  static labels = {
    en: {
      device_id: "Member of parliament (device)",
      title: "Title",
      show_distribution: "Show vote distribution",
      show_committees: "Show committees",
      show_email: "Show the Ask by email button",
      show_live: "Show a LIVE chip while the plenary session is on air",
      show_speeches: "Show the newest speeches (collapsible)",
      show_initiatives: "Show initiatives and written questions (collapsible)",
      show_background: "Show background: education, career and links (collapsible)",
      show_interests: "Show declared interests (collapsible)",
      show_funding: "Show campaign funding (collapsible)",
      show_lobbying: "Show lobbying contacts (collapsible)",
      show_photo: "Show the member's photo",
      show_roll_call: "Show the latest roll call (present or away and why)",
      show_groups: "Show group majorities",
      show_recent: "Show earlier votes (collapsible)",
      show_session: "Show session status (sitting or on a break)",
      use_own_image: "Use your own picture",
      image: "Own pictures (https:// or /local/ address)",
      default: "All other times",
      winter: "Winter",
      spring: "Spring",
      summer: "Summer",
      autumn: "Autumn",
      christmas: "Christmas break",
      easter: "Easter break",
      election: "Election break",
      newyear: "New Year (31 December–1 January)",
      mayday: "May Day (30 April–1 May)",
      midsummer: "Midsummer Eve and Day",
      independence: "Independence Day (6 December)",
    },
    fi: {
      device_id: "Kansanedustaja (laite)",
      title: "Otsikko",
      show_distribution: "Näytä äänestysjakauma",
      show_committees: "Näytä valiokunnat",
      show_email: "Näytä Kysy sähköpostilla -painike",
      show_live: "Näytä SUORA-merkki, kun täysistunto on lähetyksessä",
      show_speeches: "Näytä uusimmat puheenvuorot (avattava)",
      show_initiatives: "Näytä aloitteet ja kirjalliset kysymykset (avattava)",
      show_background: "Näytä tausta: koulutus, ura ja linkit (avattava)",
      show_interests: "Näytä sidonnaisuudet (avattava)",
      show_funding: "Näytä vaalirahoitus (avattava)",
      show_lobbying: "Näytä lobbaustapaamiset (avattava)",
      show_photo: "Näytä edustajan kuva",
      show_roll_call: "Näytä viimeisin nimenhuuto (paikalla tai poissa ja syy)",
      show_groups: "Näytä ryhmien enemmistöt",
      show_recent: "Näytä aiemmat äänestykset (avattava)",
      show_session: "Näytä istuntotilanne (istuntokausi tai tauko)",
      use_own_image: "Käytä omaa kuvaa",
      image: "Omat kuvat (https://- tai /local/-osoite)",
      default: "Kaikki muut ajat",
      winter: "Talvi",
      spring: "Kevät",
      summer: "Kesä",
      autumn: "Syksy",
      christmas: "Joulutauko",
      easter: "Pääsiäistauko",
      election: "Vaalitauko",
      newyear: "Uusivuosi (31.12.–1.1.)",
      mayday: "Vappu (30.4.–1.5.)",
      midsummer: "Juhannusaatto ja juhannuspäivä",
      independence: "Itsenäisyyspäivä (6.12.)",
    },
    sv: {
      device_id: "Riksdagsledamot (enhet)",
      title: "Rubrik",
      show_distribution: "Visa röstfördelning",
      show_committees: "Visa utskott",
      show_email: "Visa knappen Fråga per e-post",
      show_live: "Visa en DIREKT-märkning när plenum sänds",
      show_speeches: "Visa de senaste anförandena (hopfällbar)",
      show_initiatives: "Visa motioner och skriftliga spörsmål (hopfällbar)",
      show_background: "Visa bakgrund: utbildning, karriär och länkar (hopfällbar)",
      show_interests: "Visa bindningar (hopfällbar)",
      show_funding: "Visa valfinansiering (hopfällbar)",
      show_lobbying: "Visa lobbningskontakter (hopfällbar)",
      show_photo: "Visa ledamotens foto",
      show_roll_call: "Visa det senaste namnuppropet (närvarande eller frånvarande och varför)",
      show_groups: "Visa gruppernas majoriteter",
      show_recent: "Visa tidigare omröstningar (hopfällbar)",
      show_session: "Visa sessionsläge (session eller uppehåll)",
      use_own_image: "Använd egen bild",
      image: "Egna bilder (https://- eller /local/-adress)",
      default: "Alla andra tider",
      winter: "Vinter",
      spring: "Vår",
      summer: "Sommar",
      autumn: "Höst",
      christmas: "Juluppehåll",
      easter: "Påskuppehåll",
      election: "Valuppehåll",
      newyear: "Nyår (31.12–1.1)",
      mayday: "Första maj (30.4–1.5)",
      midsummer: "Midsommarafton och midsommardagen",
      independence: "Självständighetsdagen (6.12)",
    },
  };

  static defaults = { show_photo: true, show_distribution: true, show_committees: true, show_roll_call: true, show_speeches: true, show_initiatives: true, show_background: true, show_interests: true, show_funding: true, show_lobbying: true, show_email: true, show_live: true };

  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._hass || !this._config) return;
    const cls = this.constructor;
    const hasImage = cls.schema.includes(IMAGE_FIELDS);
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => cls.labels[lang(this._hass)]?.[s.name] || cls.labels.en[s.name] || s.name;
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        if (hasImage) {
          config.image = imageFromForm(config.image);
          if (!config.image) delete config.image;
        }
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    const own = usesOwnImage(this._config);
    this._form.schema = hasImage && !own ? (cls.builtInSchema ??= cls.schema.filter((f) => f !== IMAGE_FIELDS)) : cls.schema;
    this._form.data = {
      ...cls.defaults,
      ...this._config,
      ...(hasImage ? { use_own_image: own, image: imageToForm(this._config.image) } : {}),
    };
  }
}

class EduskuntaChamberEditor extends EduskuntaEditor {
  static schema = [
    { name: "title", selector: { text: {} } },
    { name: "show_banner", selector: { boolean: {} } },
    { name: "use_own_image", selector: { boolean: {} } },
    IMAGE_FIELDS,
    { name: "show_session", selector: { boolean: {} } },
    { name: "show_groups", selector: { boolean: {} } },
    { name: "show_recent", selector: { boolean: {} } },
    { name: "show_agenda", selector: { boolean: {} } },
    { name: "show_meetings", selector: { boolean: {} } },
    { name: "show_speakers", selector: { boolean: {} } },
    { name: "show_live", selector: { boolean: {} } },
  ];

  static labels = {
    en: {
      ...EduskuntaEditor.labels.en,
      show_agenda: "Show the next plenary agenda (collapsible)",
      show_meetings: "Show upcoming committee meetings (collapsible)",
      show_speakers: "Show the most active speakers (collapsible)",
      show_live: "Show live broadcasts from verkkolahetys.eduskunta.fi",
      show_banner: "Show the seasonal picture of Parliament House at the top",
    },
    fi: {
      ...EduskuntaEditor.labels.fi,
      show_agenda: "Näytä seuraavan täysistunnon esityslista (avattava)",
      show_meetings: "Näytä tulevat valiokuntien kokoukset (avattava)",
      show_speakers: "Näytä aktiivisimmat puhujat (avattava)",
      show_live: "Näytä suorat lähetykset (verkkolahetys.eduskunta.fi)",
      show_banner: "Näytä kauden kuva Eduskuntatalosta ylhäällä",
    },
    sv: {
      ...EduskuntaEditor.labels.sv,
      show_agenda: "Visa nästa plenums dagordning (hopfällbar)",
      show_meetings: "Visa kommande utskottsmöten (hopfällbar)",
      show_speakers: "Visa de mest aktiva talarna (hopfällbar)",
      show_live: "Visa direktsändningar från verkkolahetys.eduskunta.fi",
      show_banner: "Visa årstidens bild av Riksdagshuset högst upp",
    },
  };

  static defaults = { show_banner: true, show_session: true, show_groups: true, show_recent: true, show_agenda: true, show_meetings: true, show_speakers: true, show_live: true };
}

class EduskuntaTvEditor extends EduskuntaEditor {
  static schema = [
    { name: "title", selector: { text: {} } },
    { name: "autoplay", selector: { boolean: {} } },
    { name: "show_recording", selector: { boolean: {} } },
    { name: "show_speaker", selector: { boolean: {} } },
    { name: "show_break", selector: { boolean: {} } },
    { name: "use_own_image", selector: { boolean: {} } },
    IMAGE_FIELDS,
  ];

  static labels = {
    en: {
      ...EduskuntaEditor.labels.en,
      autoplay: "Start a live broadcast automatically (muted)",
      show_recording: "Offer the latest plenary recording when nothing is live",
      show_speaker: "Show who is speaking now and the item being handled",
      show_break: "During a session break, show the break's picture and dates",
    },
    fi: {
      ...EduskuntaEditor.labels.fi,
      autoplay: "Käynnistä suora lähetys automaattisesti (mykistettynä)",
      show_recording: "Tarjoa viimeisintä täysistuntotallennetta, kun suoraa lähetystä ei ole",
      show_speaker: "Näytä, kuka puhuu nyt ja mitä käsitellään",
      show_break: "Näytä istuntotauolla tauon kuva ja päivämäärät",
    },
    sv: {
      ...EduskuntaEditor.labels.sv,
      autoplay: "Starta direktsändningen automatiskt (utan ljud)",
      show_recording: "Erbjud den senaste plenuminspelningen när inget sänds",
      show_speaker: "Visa vem som talar nu och vilket ärende som behandlas",
      show_break: "Visa uppehållets bild och datum under sessionsuppehåll",
    },
  };

  static defaults = { autoplay: false, show_recording: true, show_speaker: true, show_break: true };
}

const registerCard = () => {
  if (customElements.get("eduskunta-member-card")) return;
  customElements.define("eduskunta-member-card", EduskuntaMemberCard);
  customElements.define("eduskunta-chamber-card", EduskuntaChamberCard);
  customElements.define("eduskunta-card-editor", EduskuntaEditor);
  customElements.define("eduskunta-chamber-card-editor", EduskuntaChamberEditor);
  customElements.define("eduskunta-tv-card", EduskuntaTvCard);
  customElements.define("eduskunta-tv-card-editor", EduskuntaTvEditor);
  window.customCards = window.customCards || [];
  window.customCards.push(
    {
      type: "eduskunta-member-card",
      name: "Eduskunta: member of parliament",
      description: "Latest vote, attendance, party-line deviations and committees of one MP.",
      preview: true,
      documentationURL: "https://github.com/PilcQ/eduskunta-card",
    },
    {
      type: "eduskunta-chamber-card",
      name: "Eduskunta: plenary",
      description: "Latest plenary vote, live broadcast, agenda, committee meetings and active speakers.",
      preview: true,
      documentationURL: "https://github.com/PilcQ/eduskunta-card",
    },
    {
      type: "eduskunta-tv-card",
      name: "Eduskunta TV",
      description: "Watch Parliament live in the card, or see when the next live broadcast starts.",
      preview: true,
      documentationURL: "https://github.com/PilcQ/eduskunta-card",
    },
  );
  console.info(
    `%c EDUSKUNTA-CARD %c ${CARD_VERSION} `,
    "color:#fff;background:#003580;font-weight:700",
    "color:#003580;background:#fff",
  );
};

// Home Assistant swaps window.customElements for its own registry while it starts, and a
// card defined before that is lost ("Custom element doesn't exist"). So wait for the app.
if (document.querySelector("home-assistant") && !customElements.get("home-assistant")) {
  customElements.whenDefined("home-assistant").then(registerCard);
} else {
  registerCard();
}
