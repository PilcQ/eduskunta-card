# Eduskunta Cards

[![Validate](https://github.com/PilcQ/eduskunta-card/actions/workflows/validate.yml/badge.svg)](https://github.com/PilcQ/eduskunta-card/actions/workflows/validate.yml)
[![Tests](https://github.com/PilcQ/eduskunta-card/actions/workflows/tests.yml/badge.svg)](https://github.com/PilcQ/eduskunta-card/actions/workflows/tests.yml)
[![Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=eduskunta-card&category=plugin)
[![Release](https://img.shields.io/github/v/release/PilcQ/eduskunta-card)](https://github.com/PilcQ/eduskunta-card/releases)
[![License](https://img.shields.io/github/license/PilcQ/eduskunta-card)](LICENSE)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2025.3%2B-41BDF5?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Installations (integration)](https://img.shields.io/badge/dynamic/json?color=41BDF5&logo=home-assistant&label=installations%20%28integration%29&query=%24.eduskunta.total&url=https%3A%2F%2Fanalytics.home-assistant.io%2Fcustom_integrations.json)](https://analytics.home-assistant.io/)
[![Last commit](https://img.shields.io/github/last-commit/PilcQ/eduskunta-card)](https://github.com/PilcQ/eduskunta-card/commits/main)
[![Issues](https://img.shields.io/github/issues/PilcQ/eduskunta-card)](https://github.com/PilcQ/eduskunta-card/issues)
[![Stars](https://img.shields.io/github/stars/PilcQ/eduskunta-card?style=flat)](https://github.com/PilcQ/eduskunta-card/stargazers)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-pilcq-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/pilcq)

Dashboard cards for the [Eduskunta](https://github.com/PilcQ/ha-eduskunta) integration, which follows members of the Parliament of Finland in Home Assistant.

<p align="center"><img src="https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/cards.png" alt="Eduskunta member card and chamber card" width="820"></p>
<p align="center"><sub>Member card (left) and chamber card (right), with example data.</sub></p>

> 🇫🇮 **Suomeksi:** Kortit Eduskunta-integraatiolle: kansanedustajan kortti (viimeisin äänestys, läsnäolo, ryhmäkuripoikkeamat, valiokunnat) ja koko salin kortti (viimeisin äänestys, tiukka äänestys, ryhmien kannat). Teksti suomeksi, ruotsiksi ja englanniksi.

## Cards

### Member of parliament: `custom:eduskunta-member-card`

- The MP's official portrait from eduskunta.fi next to the name (the integration's `photo_url` attribute; your browser loads it straight from eduskunta.fi). If an MP has no portrait, the space is left out. Turn it off with `show_photo: false`.
- The latest ballot as a coloured chip: green Yes, red No, yellow Blank, grey Absent.
- The MP's name links to their profile on eduskunta.fi, and the vote's topic to the matter's page there.
- The topic, matter and result of that vote, and a warning when the MP voted against their own group.
- Attendance over 12 months next to the chamber average, attendance over the electoral term and the party-line deviation rate.
- The term's Yes / No / Blank / Absent distribution as a bar.
- Current committees.
- An **Ask by email** button that opens your email app with the MP's address, the latest vote as the subject and a polite opening ("Hei, … Hyvä kansanedustaja Sukunimi, halusin kysyä sinulta…", in Swedish or English when Home Assistant uses those).

- Collapsible **Speeches** (count this term and in 12 months, the newest speeches with an excerpt) and **Initiatives and questions** (counts by kind, answered questions, newest items with status), turn them off with `show_speeches: false` and `show_initiatives: false`.
- Collapsible **Background** (age, birthplace, home municipality, profession, education, career, and links to the MP's website, social media and Wikipedia), turn it off with `show_background: false`.
- Collapsible **Declarations of interest** (positions, holdings, income, gifts and trips), **Campaign funding** (costs, sources and donors of €1,500 or more in the latest parliamentary election) and **Lobbying contacts** (reported contacts from the Transparency Register in the latest half-year period: count, most active organisations, topics, how they made contact and when it was reported). Turn them off with `show_interests: false`, `show_funding: false` and `show_lobbying: false`. An open section stays open while the card updates.
- A red **SUORA · Täysistunto ▶** chip that opens the stream while the plenary session is on air (`show_live: false` hides it).
- The latest roll call: present (green), arrived late with the time, or away with the reason (orange): parliamentary duty, personal reason or no reason given. Next to it, how many of the last 20 sessions the MP missed. Turn it off with `show_roll_call: false`.

```yaml
type: custom:eduskunta-member-card
device_id: <the MP's device>   # optional, defaults to the first followed MP
title: My MP                   # optional
show_distribution: true
show_committees: true
show_photo: true
show_roll_call: true
show_speeches: true
show_initiatives: true
show_background: true
show_interests: true
show_funding: true
show_lobbying: true
show_email: true
show_live: true
```

### Whole chamber: `custom:eduskunta-chamber-card`

<p align="center"><img src="https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/chamber-banner.png" alt="Chamber card banner at Christmas, New Year, Midsummer and Independence Day" width="820"></p>

- **Picture banner** at the top: Parliament House in the picture of the season, the current break or a Finnish holiday, the same [pictures](#pictures) as the TV card. Bottom left **EDUSKUNTA** and the session period or break (*Syysistuntokausi*, *Joulutauko*); bottom right a status badge: **SUORA** while on air, **Täysistunto** on a sitting day, **Istuntotauko** during a break, otherwise **Istuntokausi**. `show_banner: false` gives a plain title instead. You can also [use your own pictures](#your-own-pictures).
- **Live broadcast:** while Parliament is on air at verkkolahetys.eduskunta.fi, a red banner with a pulsing **SUORA** badge, what is on (plenary session, question time, a public committee hearing…), when it started and a **Katso** button that opens the stream. Otherwise one quiet line with the next scheduled broadcast. Turn it off with `show_live: false`.
- Session status pills under the banner: **In session** or **Plenary session today at 10.00** in green, or the break in orange with its dates and days left, for example *Joulutauko 18.12.2026–1.2.2027 · vielä 46 pv*, and the next plenary session (marked as an estimate until its agenda is published).
- A divider, then **LATEST VOTE · 18.12.2026 12.03** and the result in large type, for example `97 – 84`, with a green **Hyväksytty** or red **Hylätty** pill when the vote's own title says that Yes means approving (final approval of a bill, a confidence vote). When Yes and No are two rival proposals, only the numbers are shown. Below, a Yes / No / Blank / Absent bar.
- A Close vote badge when the margin is under the integration's threshold.
- Each parliamentary group's majority as a coloured tile.
- Collapsible **Earlier votes** (the five previous votes with date, matter and result), **Plenary agenda** (items of today's or the next session with their stage), **Committee meetings** (every meeting of the next two weeks, with the committees of your followed MPs marked in green) and **Most active speakers** (top 10 of the last 30 days, your followed MPs in bold).
- Every topic links straight to the matter's page on eduskunta.fi.

```yaml
type: custom:eduskunta-chamber-card
show_banner: true
show_session: true
show_groups: true
show_recent: true
show_agenda: true
show_meetings: true
show_speakers: true
show_live: true
```

### Eduskunta TV: `custom:eduskunta-tv-card`

<p align="center"><img src="https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/tv.png" alt="Eduskunta TV card: live and next broadcast" width="820"></p>
<p align="center"><sub>Live (left) and off air (right), with example data. In Home Assistant a live broadcast shows its own preview image when it has one.</sub></p>

- **Live:** the broadcast's picture (or the [picture](#pictures) of the season or holiday, if the broadcast has none) with a pulsing **SUORA** badge and a big play button. Press it and the plenary session (or question time, or a public committee hearing) plays right in the card, with sound.
- **Who is speaking now:** under the picture, the MP or minister at the rostrum with their photo, group and when they started, and the agenda item being handled (*Käsittelyssä: Pääluokka 32 … · Ainoa käsittely*). It changes with each speech without interrupting the video. Turn it off with `show_speaker: false`.
- **Off air:** the [picture](#pictures) of the season or holiday with **Seuraava suora lähetys**, the date and time and a countdown, for example *13 t 4 min kuluttua*, and a button to watch the latest plenary session as a recording.
- **Session breaks:** while Parliament is on a break the card shows the break's picture, and the break's name, dates and when plenary sessions resume are shown on it, for example *Joulutauko · 19.12.2026–1.2.2027 · Täysistunnot jatkuvat 2.2.2027 (arvio) · vielä 43 pv*. The election break also shows the election day. Turn the break text off with `show_break: false`. A live broadcast during a break (such as a public committee hearing) still plays as usual.

<p align="center"><img src="https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/tv-breaks.png" alt="Eduskunta TV card with the eleven pictures: seasons, breaks and holidays" width="820"></p>

- A link opens the broadcast on verkkolahetys.eduskunta.fi.
- The stream plays natively in Safari and the iOS app. Other browsers use [hls.js](https://github.com/video-dev/hls.js) (Apache-2.0), which the integration serves from your own Home Assistant, so no third-party CDN is contacted.

```yaml
type: custom:eduskunta-tv-card
title: Eduskunta TV      # optional
autoplay: false          # true starts a live broadcast automatically, muted
show_recording: true     # offer the latest plenary recording when nothing is live
show_speaker: true       # who is speaking now and the item being handled
show_break: true         # the break's picture and dates during a session break
use_own_image: false     # true uses the pictures in `image` instead of the built-in ones
```

### Pictures

The chamber card and the TV card share eleven pictures of Parliament House, which the integration serves from your own Home Assistant (version 0.10.0 or later). With an older integration the cards show simpler drawn pictures instead.

| Picture | Shown |
| --- | --- |
| `newyear` | 31 December–1 January |
| `mayday` | 30 April–1 May |
| `midsummer` | Midsummer Eve and Midsummer Day (the Saturday on 20–26 June and the Friday before it) |
| `independence` | 6 December |
| `christmas`, `easter`, `election` | during that session break |
| `winter` | December–February, and the winter break |
| `spring` | March–May |
| `summer` | June–August, and the summer break |
| `autumn` | September–November, and the autumn break |

A holiday comes before a break, and a break before the season. The TV card shows these when nothing is live; a live broadcast uses its own preview picture.

### Your own pictures

Both the chamber card and the TV card can show your own pictures instead of the built-in ones. The same picture works in both cards.

#### Picture requirements

| | Requirement |
| --- | --- |
| Size | **1600 × 900 px**, landscape, 16:9 |
| Smallest useful size | 1280 × 720 px |
| Format | WebP (recommended), JPG or PNG |
| File size | under 300 KB recommended, so that the dashboard opens quickly |
| File name | lower-case letters, digits and hyphens, for example `my-picture.webp`; no spaces or ä, ö, å |
| Address | starts with `/local/` (a file in your Home Assistant) or `https://` (a file on the web); `http://` does not work |

Other shapes work too, but the cards crop them: the picture always fills the whole area and is never stretched.

#### What is visible

- **TV card:** the whole picture when it is 16:9. The card's title is in the top right corner and the text at the bottom left.
- **Chamber card:** a strip 120 px high and as wide as the card, taken from a little above the middle. A wider card shows a lower strip of the picture:

| Card width | Visible part of a 1600 × 900 px picture, from the top |
| --- | --- |
| 340 px (phone) | 110–730 px |
| 440 px | 170–640 px |
| 500 px | 200–600 px |
| 800 px | 260–510 px |

Keep the main subject **260–450 px from the top** and the area below it calm. The cards darken the bottom of the picture so that the white text stands out, so do not darken it yourself or write text on the picture. You can draw on top of [this template](https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/own-picture-template.png):

<p align="center"><img src="https://raw.githubusercontent.com/PilcQ/eduskunta-card/main/images/own-picture-template.png" alt="Template 1600 × 900 px: background at the top, main subject at 260–450 px, calm area for text below" width="640"></p>

#### Step by step

1. Save the picture in the folder `/config/www/eduskunta/`, for example with the **File editor** or **Samba share** app. Create the folders if they do not exist.
2. If you had to create the `www` folder, restart Home Assistant once.
3. Check the address in a browser: `/config/www/eduskunta/my-picture.webp` opens at `http://<your Home Assistant>:8123/local/eduskunta/my-picture.webp`.
4. Edit the chamber card or the TV card and turn on **Use your own picture** (*Käytä omaa kuvaa*).
5. Write `/local/eduskunta/my-picture.webp` in **All other times** (*Kaikki muut ajat*) to use it all year. To use different pictures, fill in the seasons, breaks and holidays you want.
6. Save, and do the same in the other card.

Files in the `www` folder can be opened without signing in by anyone who can reach your Home Assistant and knows the address, so do not put private pictures there.

#### YAML

One picture for everything:

```yaml
type: custom:eduskunta-chamber-card   # or custom:eduskunta-tv-card
use_own_image: true
image: /local/eduskunta/my-picture.webp
```

Different pictures. Every line is optional:

```yaml
type: custom:eduskunta-chamber-card   # or custom:eduskunta-tv-card
use_own_image: true
image:
  default: /local/eduskunta/my-picture.webp         # when nothing below fits
  winter: /local/eduskunta/winter.webp              # December–February, and the winter break
  spring: /local/eduskunta/spring.webp              # March–May
  summer: /local/eduskunta/summer.webp              # June–August, and the summer break
  autumn: /local/eduskunta/autumn.webp              # September–November, and the autumn break
  christmas: /local/eduskunta/christmas.webp        # Christmas break
  easter: /local/eduskunta/easter.webp              # Easter break
  election: /local/eduskunta/election.webp          # election break
  newyear: /local/eduskunta/newyear.webp            # 31 December–1 January
  mayday: /local/eduskunta/mayday.webp              # 30 April–1 May
  midsummer: /local/eduskunta/midsummer.webp        # Midsummer Eve and Midsummer Day
  independence: /local/eduskunta/independence.webp  # 6 December
```

The card uses the first of your pictures that fits the day: holiday, session break, season, `default`. In spring, `easter` is used if there is no `spring` picture. If none fits, it shows the built-in picture. `use_own_image: false` returns to the built-in pictures and keeps your addresses.

#### If the picture does not show

- **A drawn Parliament House is shown:** the file was not found. Check the address as in step 3; upper and lower case matter.
- **A built-in photo is shown:** the option is off, no picture is set for today, or the address does not start with `/local/` or `https://`.
- **The old picture is shown after you replaced the file:** the browser remembers it. Reload the page, or give the new file a new name.
- **The TV card shows another picture:** a live broadcast always uses its own preview picture.

### In all cards

The cards find the integration's entities by themselves, have a visual editor, and open the entity's history when you click a value.

Dates, times and numbers follow your Home Assistant settings: the **Date format**, **Time format** and **Number format** in your user profile, and the home **Country** under Settings → System → General. With the default "use language setting", a Finnish home shows `15.12.2026 10.31` and `93,9 %`, also when the interface language is English.

## Installation

> **Already included:** the Eduskunta integration bundles these cards and registers them for you. Install this repository separately only if you want a newer card version before the next integration release.

### Marketplace

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=eduskunta-card&category=plugin)

1. Install the [Eduskunta integration](https://github.com/PilcQ/ha-eduskunta) first.
2. Click the button above, or open **Settings → Marketplace** and search for **Eduskunta Cards**.

### Manual

Copy `eduskunta-card.js` to `config/www/` and add `/local/eduskunta-card.js` as a JavaScript module under **Settings → Dashboards → Resources**.

## Development

```bash
npm ci
npm test
```

## Support

If these cards are useful to you, you can support their development:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-pilcq-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/pilcq)

- Questions and bugs: [GitHub issues](https://github.com/PilcQ/eduskunta-card/issues)
- Data: [Eduskunta open data API](https://api.eduskunta.fi/). Not affiliated with the Parliament of Finland.
