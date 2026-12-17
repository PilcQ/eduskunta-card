/**
 * Eduskunta Cards
 * Dashboard cards for the Eduskunta integration:
 * https://github.com/PilcQ/ha-eduskunta
 *
 * - custom:eduskunta-member-card   one member of parliament
 * - custom:eduskunta-chamber-card  the latest plenary vote of the whole chamber, live broadcasts
 * - custom:eduskunta-tv-card       Eduskunta TV: the live broadcast, or when the next one starts
 */

const CARD_VERSION = "0.7.1";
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
      ? `<div class="chips session" data-entity="${esc(ents.roll_call)}">${onAir}${rc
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
      ? `<div class="chips session" data-entity="${esc(ents.session_break)}">${status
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
      this._config.show_agenda !== false ? agendaSection(l, this._hass, this._state(ents.plenary_agenda), this._open.has("agenda")) : "",
      this._config.show_meetings !== false ? committeesSection(l, this._hass, this._state(ents.committee_meetings), this._open.has("committees")) : "",
      this._config.show_speakers !== false ? speakersSection(l, this._hass, this._state(ents.top_speakers), this._open.has("speakers")) : "",
    ].join("");
    const recent =
      this._config.show_recent !== false && (a.recent || []).length
        ? `<div class="section"><div class="label">${esc(t(l, "recent"))}</div><div class="recent">${a.recent
            .map((r) => `<div>${link(r.title || r.vote_id, matterUrl(r))}</div><div class="r">${esc(r.result)}</div>`)
            .join("")}</div></div>`
        : "";

    this._paint(`
      <div class="header">
        <div><div class="title">${esc(this._config.title ?? t(l, "chamber"))}</div>
        <div class="sub">${esc(t(l, "latest"))}${a.start ? ` · ${esc(formatDateTime(this._hass, a.start))}` : ""}</div></div>
        <span class="result" data-entity="${esc(ents.latest_vote)}">${esc(vote?.state ?? "–")}</span>
      </div>
      ${live}
      ${session}
      <div class="vote" data-entity="${esc(ents.latest_vote)}">
        <div class="item">${link(a.item || "", matterUrl(a))}</div>
        <div class="what">${esc(a.title || "")}</div>
        <div class="chips">${chips.join("")}</div>
      </div>
      <div class="bar">${bar}</div><div class="legend">${legend}</div>
      ${groups}
      ${recent}
      ${chamberSections}
    `);
  }
}


const TV_SITE = "https://verkkolahetys.eduskunta.fi/fi";
const HLS_SCRIPT = "/eduskunta/hls.light.min.js";
// Stylized Parliament House at dusk, shown when nothing is live (drawn for this card).
const TV_IDLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a33"/><stop offset=".55" stop-color="#16406d"/><stop offset=".78" stop-color="#3d6f9f"/><stop offset="1" stop-color="#0b1d33"/></linearGradient><radialGradient id="g" cx=".5" cy=".55" r=".45"><stop offset="0" stop-color="#9cc3ea" stop-opacity=".35"/><stop offset="1" stop-color="#9cc3ea" stop-opacity="0"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d6"/><stop offset="1" stop-color="#b8ad9c"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><rect width="1600" height="900" fill="url(#g)"/><g fill="url(#b)"><rect x="440" y="214" width="720" height="16" opacity=".9"/><rect x="456" y="230" width="688" height="70"/><rect x="446" y="300" width="708" height="18"/><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/><rect x="430" y="532" width="740" height="16"/><rect x="400" y="548" width="800" height="16" opacity=".9"/><rect x="368" y="564" width="864" height="16" opacity=".8"/></g><rect x="486" y="318" width="644" height="214" fill="#0b2a4a" opacity=".55"/><g fill="url(#b)"><rect x="486" y="318" width="20" height="214" rx="2"/><rect x="534" y="318" width="20" height="214" rx="2"/><rect x="582" y="318" width="20" height="214" rx="2"/><rect x="630" y="318" width="20" height="214" rx="2"/><rect x="678" y="318" width="20" height="214" rx="2"/><rect x="726" y="318" width="20" height="214" rx="2"/><rect x="774" y="318" width="20" height="214" rx="2"/><rect x="822" y="318" width="20" height="214" rx="2"/><rect x="870" y="318" width="20" height="214" rx="2"/><rect x="918" y="318" width="20" height="214" rx="2"/><rect x="966" y="318" width="20" height="214" rx="2"/><rect x="1014" y="318" width="20" height="214" rx="2"/><rect x="1062" y="318" width="20" height="214" rx="2"/><rect x="1110" y="318" width="20" height="214" rx="2"/></g><rect y="580" width="1600" height="320" fill="#0b1d33" opacity=".85"/></svg>`;
const TV_IDLE_IMAGE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(TV_IDLE_SVG)}`;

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
export function tvModel(l, hass, state, now = new Date()) {
  const a = state?.attributes || {};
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
      poster: httpsOrNull(a.image) || TV_IDLE_IMAGE,
      stream: httpsOrNull(a.stream_url),
      url: httpsOrNull(a.url),
      recording: null,
      speaker: a.current_speaker || null,
      item: a.current_item || null,
    };
  }
  const next = a.next;
  if (next?.start) {
    return {
      mode: "next",
      title: next.title || "",
      when: formatDateTime(hass, next.start),
      sub: countdown(l, next.start, now),
      poster: TV_IDLE_IMAGE,
      stream: null,
      url: httpsOrNull(next.url),
      recording,
    };
  }
  return { mode: "off", title: t(l, "tv_off"), sub: "", poster: TV_IDLE_IMAGE, stream: null, url: TV_SITE, recording };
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
  const infoTitle = m.mode === "off" ? title : m.title;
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
    const entity = deviceId ? discover(this._hass, deviceId).live_broadcast : undefined;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (!entity) {
      this._screenKey = undefined;
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="empty">${esc(t(l, "no_chamber"))}</div></ha-card>`;
      return;
    }
    const m = tvModel(l, this._hass, this._state(entity));
    if (m.mode !== "live" && httpsOrNull(this._config.image)) m.poster = this._config.image;
    // A stream that is playing keeps playing until the broadcast changes.
    if (this._playing && this._playing !== m.stream && this._playing !== m.recording?.stream) this._stop();
    const title = this._config.title ?? t(l, "tv");
    const screenKey = JSON.stringify([m.mode, m.poster, m.stream, m.when, m.sub, m.title, title, l]);
    if (screenKey !== this._screenKey && !this._playing) {
      this._screenKey = screenKey;
      this._infoKey = undefined;
      const badge = m.mode === "live" ? `<span class="live-badge tv-badge"><span class="pulse"></span>${esc(t(l, "live"))}</span>` : "";
      const overlay = m.mode === "next"
        ? `<div class="shade"></div><div class="overlay"><div class="k">${esc(t(l, "tv_next"))}</div><div class="when">${esc(m.when)}</div><div class="in">${esc(m.sub)}</div></div>`
        : m.mode === "off" ? `<div class="shade"></div><div class="overlay"><div class="when">${esc(m.title)}</div></div>` : "";
      const play = m.stream ? `<button class="play" data-stream="${esc(m.stream)}" aria-label="${esc(t(l, "tv_play"))}">▶</button>` : "";
      this.shadowRoot.innerHTML = `<style>${STYLE}${TV_STYLE}</style><ha-card>
        <div class="screen" style="background-image:url('${esc(m.poster)}')">${overlay}${badge}<span class="brand">${esc(title)}</span>${play}</div>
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
    show_recent: "Show earlier votes",
    show_session: "Show session status (sitting or on a break)",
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
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => cls.labels[s.name] || s.name;
      this._form.addEventListener("value-changed", (ev) => {
        this.dispatchEvent(
          new CustomEvent("config-changed", { detail: { config: ev.detail.value }, bubbles: true, composed: true }),
        );
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = cls.schema;
    this._form.data = { ...cls.defaults, ...this._config };
  }
}

class EduskuntaChamberEditor extends EduskuntaEditor {
  static schema = [
    { name: "title", selector: { text: {} } },
    { name: "show_session", selector: { boolean: {} } },
    { name: "show_groups", selector: { boolean: {} } },
    { name: "show_recent", selector: { boolean: {} } },
    { name: "show_agenda", selector: { boolean: {} } },
    { name: "show_meetings", selector: { boolean: {} } },
    { name: "show_speakers", selector: { boolean: {} } },
    { name: "show_live", selector: { boolean: {} } },
  ];

  static labels = {
    ...EduskuntaEditor.labels,
    show_agenda: "Show the next plenary agenda (collapsible)",
    show_meetings: "Show upcoming committee meetings (collapsible)",
    show_speakers: "Show the most active speakers (collapsible)",
    show_live: "Show live broadcasts from verkkolahetys.eduskunta.fi",
  };

  static defaults = { show_session: true, show_groups: true, show_recent: true, show_agenda: true, show_meetings: true, show_speakers: true, show_live: true };
}

class EduskuntaTvEditor extends EduskuntaEditor {
  static schema = [
    { name: "title", selector: { text: {} } },
    { name: "autoplay", selector: { boolean: {} } },
    { name: "show_recording", selector: { boolean: {} } },
    { name: "show_speaker", selector: { boolean: {} } },
    { name: "image", selector: { text: {} } },
  ];

  static labels = {
    ...EduskuntaEditor.labels,
    autoplay: "Start a live broadcast automatically (muted)",
    show_recording: "Offer the latest plenary recording when nothing is live",
    show_speaker: "Show who is speaking now and the item being handled",
    image: "Own picture for when nothing is live (https address, optional)",
  };

  static defaults = { autoplay: false, show_recording: true, show_speaker: true };
}

if (!customElements.get("eduskunta-member-card")) {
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
}
