/**
 * Research content for the consolidated L03 page: recent news, cross-market
 * specs, launch reviews, unconfirmed reports and sources. Kept separate from
 * car.ts, which is the fixed spec sheet for this configuration.
 */

export interface NewsItem {
  date: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
}

export interface SpecRow {
  variant: string;
  market: string;
  power: string;
  battery: string;
  range: string;
  zeroToHundred: string;
  price: string;
}

export interface RumorItem {
  title: string;
  detail: string;
  confidence: 'Reported, not yet delivered' | 'Speculative' | 'Unresolved' | 'Debunked';
}

export interface Source {
  label: string;
  url: string;
}

export interface ReviewItem {
  date: string;
  dateIso: string;
  outlet: string;
  author: string;
  kind: 'Hands-on test drive' | 'Ride-along' | 'Launch preview (no drive)';
  summary: string;
  url: string;
}

export const research = {
  "updated": "January 2027",
  "intro": "Ongoing notes on how the L03 (marketed in China as the Mona L03) is landing in the real world — reception, rollout news, how specs shift by market, and what's still unconfirmed. Compiled from public reporting; not affiliated with Xpeng. Curb weight, drive modes and towing figures are now confirmed against the official English L03 user manual (vehicle system V6.3.2).",
  "news": [
    {
      "date": "2 Jan 2027",
      "headline": "Norway — bil24.no tests the L03 AWD Performance Ultra; towbar pushes entry price to 309,800 kr",
      "summary": "bil24.no's Hans Vidar Levinsen (nybiltester.no) published a test of the L03 AWD Performance Ultra on 2 Jan, from the Swiss launch drive. Norwegian pricing in the piece: the range opens at 299,900 kr, but every L03 coming to Norway is ordered with the 9,900 kr towbar, so the effective start is 309,800 kr; AWD Performance is 392,275 kr and Ultra 442,275 kr with towbar (417,275 kr on a campaign). Praise for the active noise cancellation, sound system and large head-up display; criticism for limited seat adjustment, small screen fonts and a 367 L boot with a high floor.",
      "source": "bil24.no (NO)",
      "url": "https://bil24.no/xpeng-l03-awd-performance-ultra-leverer-solid-i-forhold-til-prisen"
    },
    {
      "date": "2 Jan 2027",
      "headline": "Indonesia — L03 launch expected 20–29 January; price indicated under Rp599 million",
      "summary": "telisik.id reports the Indonesian L03 launch is expected in the window 20–29 January 2027, after a pre-launch event in Nusa Dua, Bali on 7 December 2026. The date is a company estimate rather than a locked schedule; the price is projected at Rp500 jutaan and confirmed below Rp599 million, with the final figure to be announced at launch. The same coverage notes a planned local CKD assembly (Handal). Indonesian-market reporting, with no read-through for European or Dutch pricing and timing.",
      "source": "telisik.id (ID) / otobisnis.id",
      "url": "https://telisik.id/article/xpeng-l03-meluncur-20-29-januari-harga-di-bawah-rp600-juta-5Dppp"
    },
    {
      "date": "31 Dec 2026",
      "headline": "L03 passes 34,000 overseas orders in four months; France €34,990 vs 123,800 yuan in China",
      "summary": "eletric-vehicles.com reports XPENG saying its average selling price abroad tops $42,300 and reaches $47,600 in Europe, with the L03 cited as a drag on that average: it starts at €34,990 in France while selling in China as the Mona L03 from 123,800 yuan (~$18,500), and has drawn 34,000+ orders outside China in four months. A single-outlet report of company-level pricing commentary rather than a new L03 spec or Dutch figure.",
      "source": "eletric-vehicles.com",
      "url": "https://eletric-vehicles.com/xpeng/xpeng-says-average-price-abroad-tops-42300-reaching-47600-in-europe/"
    },
    {
      "date": "30 Dec 2026",
      "headline": "Norway — XPeng sets December registration record; more than half were L03s",
      "summary": "EV Powered reports XPENG registered 1,562 cars in Norway in the first 28 days of December — a company record, including 300 in a single day — as buyers raced a January EV tax change. More than half were L03 coupe SUVs, which the piece says are heading to the UK in 2027; its UK boss restates a target of becoming the UK's No.1 premium EV brand by 2028 with the L03 and G9L. A Norway sales datapoint; the UK timing line repeats what the page already tracks.",
      "source": "EV Powered (UK)",
      "url": "https://evpowered.co.uk/news/xpeng-norway-record-december-ev-tax-change/"
    },
    {
      "date": "30 Dec 2026",
      "headline": "NGP free for existing European L03 Ultra owners; paid subscription from Q2 2027",
      "summary": "EV Actueel (NL) reports XPENG will activate NGP at no cost for existing European Ultra cars and early Ultra orders. It requires the two-Turing-chip hardware (750 TOPS each), leaving the G6, G9 and P7+ excluded for now because of their different hardware; a paid subscription is planned from Q2 2027. A Dutch-language recut of xpeng.guru's 24 Dec report — new for Dutch readers, not a separate announcement.",
      "source": "EV Actueel (NL) / xpeng.guru",
      "url": "https://www.evactueel.nl/articles/xpeng-ngp-ultra-kopers-krijgen-assistentie-gratis"
    },
    {
      "date": "24 Dec 2026",
      "headline": "L03 Ultra now built with two Turing chips instead of three",
      "summary": "xpeng.guru reports, citing an XPENG Denmark customer email, that L03 Ultras built up to 30 Nov 2026 carry three Turing chips while cars built from 1 Dec carry two, with driver-assistance compute still quoted at 1,500 TOPS. The two-chip / 1,500 TOPS line matches the Chinese trim breakdown of the Ultra SE tracked below (see Rumors), but there is no official XPENG statement yet — check the build date before assuming a particular car's chip count.",
      "source": "xpeng.guru (secondary/cross-check)",
      "url": "https://xpeng.guru/news/l03-ultra-two-turing-chips/"
    },
    {
      "date": "21 Nov 2026",
      "headline": "Dutch registrations climb to eighteen L03s — six in the past week",
      "summary": "RDW registration data (last checked 20 November) counts 18 L03s on Dutch plates since first registrations began on 30 October, six of them added in the preceding seven days — a clear step up from the six cars logged on 4 November. With NL customer deliveries still unannounced, the register reads as press, demonstrator and dealer stock arriving ahead of retail handover. Counts come from EVStats/Kentekenradar views of the RDW register and move daily.",
      "source": "EVStats.nl / Kentekenradar (RDW)",
      "url": "https://evstats.nl/brands/xpeng/models/l03"
    },
    {
      "date": "19 Nov 2026",
      "headline": "25 Nov AI Day — first public demo of a new VLA capability, media drives with no safety operator",
      "summary": "XPeng has scheduled an AI Day for 25 November at which it says it will publicly demonstrate a new VLA capability, with media test drives run with no safety operator in the driver's seat, plus a live IRON interaction. Reported via xpev.net from Yu Tao's Weibo posts of 10-16 November. It concerns the same VLA 2.0 stack the L03 Ultra is specified to get, but it is an announcement of a future event rather than an L03 launch, delivery, price or approval milestone - and a manufacturer demonstration is not evidence of a production approval. European VLA 2.0 activation remains guided for Q1 2027.",
      "source": "xpev.net (Yu Tao, Weibo)",
      "url": "https://xpev.net/china/2026-11-19-cn-ai-day-live-iron-turing/"
    },
    {
      "date": "18 Nov 2026",
      "headline": "Germany — Handelsblatt drives the L03 PowerX (EREV) in Cascais; >1,000 km combined claimed",
      "summary": "Handelsblatt published a first drive of the L03 PowerX range-extender in Cascais on 18 Nov, framing it as XPeng's answer to range anxiety: a REEV with a claimed combined range above 1,000 km, sitting alongside the BEV line XPeng already sells in Germany from €35,600. The PowerX price is not stated in the freely readable part of the piece (the article is partly behind a paywall), so use the German PowerX figure already documented on this page rather than inferring one from it. A mainstream German business daily reviewing the car is the notable part; no new NL pricing or timing.",
      "source": "Handelsblatt (DE)",
      "url": "https://www.handelsblatt.com/mobilitaet/motor/l03-powerx-mit-diesem-elektroauto-will-xpeng-die-reichweitenangst-besiegen/100270439.html"
    },
    {
      "date": "18 Nov 2026",
      "headline": "Egypt — L03 REEV \"arriving within days\" via exclusive distributor Raya Auto",
      "summary": "Egyptian outlets reported on 18 Nov that the L03 REEV is due to arrive \"within days\" through exclusive local distributor Raya Auto, which would make it XPeng's tenth model in the market; pricing is to be announced at the reveal. Specs restated in the coverage (178 kW motor, 37.2 kWh pack, 215 km EV-only, 1,017 km combined, 6.8 s 0-100) match the PowerX figures tracked elsewhere. Regional/aggregator-tier reporting with no price yet - no read-through for European or Dutch pricing and timing.",
      "source": "Masrawy / InstaDrive EG",
      "url": "https://www.masrawy.com/autos/autos_news/details/2026/11/18/3080706/"
    }
  ],
  "specsByMarket": [
    {
      "variant": "AWD Performance Ultra",
      "market": "Europe",
      "power": "317 kW / 451 Nm",
      "battery": "71.1 kWh",
      "range": "440 km WLTP",
      "zeroToHundred": "4.5 s",
      "price": "€47,990 (NL) · €46,600 (Germany)"
    },
    {
      "variant": "RWD Long Range",
      "market": "Europe",
      "power": "183 kW / 280 Nm",
      "battery": "71.1 kWh",
      "range": "520 km WLTP",
      "zeroToHundred": "—",
      "price": "€39,990 (NL)"
    },
    {
      "variant": "RWD Standard Range",
      "market": "Europe",
      "power": "163 kW / 280 Nm",
      "battery": "58.2 kWh LFP",
      "range": "445 km WLTP",
      "zeroToHundred": "—",
      "price": "€36,990 (NL) · €35,600 (Germany)"
    },
    {
      "variant": "PowerX (EREV)",
      "market": "Europe",
      "power": "Electric motor + 1.5 L range extender",
      "battery": "Combined ~1,017 km range",
      "range": "Up to 520 km EV / 1,017 km combined",
      "zeroToHundred": "—",
      "price": "From €38,600 (Germany)"
    },
    {
      "variant": "RWD Standard Range",
      "market": "Belgium",
      "power": "180 kW / 245 hp",
      "battery": "58.3 kWh",
      "range": "445 km WLTP",
      "zeroToHundred": "—",
      "price": "€34,990"
    },
    {
      "variant": "RWD Long Range",
      "market": "Belgium",
      "power": "183 kW / 249 hp",
      "battery": "71.2 kWh",
      "range": "520 km WLTP",
      "zeroToHundred": "—",
      "price": "€37,990"
    },
    {
      "variant": "PowerX Long Range (EREV)",
      "market": "Belgium",
      "power": "180 kW / 245 hp + 1.5 L generator",
      "battery": "37.25 kWh + 1.5 L petrol generator",
      "range": "~215 km EV / 1,000+ km combined",
      "zeroToHundred": "6.8 s",
      "price": "€38,490"
    },
    {
      "variant": "AWD Performance",
      "market": "Belgium",
      "power": "—",
      "battery": "71.2 kWh",
      "range": "440 km WLTP",
      "zeroToHundred": "—",
      "price": "€40,990"
    },
    {
      "variant": "AWD Performance Ultra",
      "market": "Belgium",
      "power": "317 kW / 451 Nm",
      "battery": "71.2 kWh",
      "range": "440 km WLTP",
      "zeroToHundred": "4.5 s",
      "price": "€45,990"
    },
    {
      "variant": "AWD Performance Ultra",
      "market": "Australia",
      "power": "285 kW / 388 hp, 431 Nm",
      "battery": "71.2 kWh LFP",
      "range": "440 km WLTP",
      "zeroToHundred": "4.5 s",
      "price": "A$53,900"
    },
    {
      "variant": "RWD Long Range",
      "market": "Australia",
      "power": "245 hp / 183 kW, 280 Nm",
      "battery": "71.2 kWh LFP",
      "range": "520 km WLTP",
      "zeroToHundred": "—",
      "price": "A$46,900"
    },
    {
      "variant": "RWD Standard Range",
      "market": "Australia",
      "power": "241 hp / 180 kW",
      "battery": "58.3 kWh LFP",
      "range": "445 km WLTP",
      "zeroToHundred": "—",
      "price": "A$41,900"
    },
    {
      "variant": "PowerX Long Range (EREV)",
      "market": "Australia",
      "power": "Electric motor + 1.5 L range extender (generator)",
      "battery": "37 kWh LFP + fuel tank",
      "range": "215 km EV / ~1,017 km combined",
      "zeroToHundred": "—",
      "price": "A$41,900"
    },
    {
      "variant": "AWD Performance Ultra",
      "market": "New Zealand",
      "power": "285 kW / 388 hp, 431 Nm",
      "battery": "71.2 kWh LFP",
      "range": "440 km WLTP",
      "zeroToHundred": "4.5 s",
      "price": "NZ$64,990"
    },
    {
      "variant": "RWD Long Range",
      "market": "New Zealand",
      "power": "245 hp / 183 kW, 280 Nm",
      "battery": "71.2 kWh LFP",
      "range": "520 km WLTP",
      "zeroToHundred": "—",
      "price": "NZ$54,990"
    },
    {
      "variant": "RWD Standard Range",
      "market": "New Zealand",
      "power": "241 hp / 180 kW",
      "battery": "58.3 kWh LFP",
      "range": "445 km WLTP",
      "zeroToHundred": "—",
      "price": "NZ$49,990"
    },
    {
      "variant": "PowerX Long Range (EREV)",
      "market": "New Zealand",
      "power": "Electric motor + 1.5 L range extender (generator)",
      "battery": "37 kWh LFP + fuel tank",
      "range": "215 km EV / ~1,017 km combined",
      "zeroToHundred": "—",
      "price": "NZ$49,990"
    },
    {
      "variant": "BEV (standard)",
      "market": "China",
      "power": "183 kW / 245 hp, single motor RWD",
      "battery": "56 or 69 kWh LFP",
      "range": "Market-spec (CLTC)",
      "zeroToHundred": "6.5 s",
      "price": "RMB 143,800–165,800"
    },
    {
      "variant": "EREV",
      "market": "China",
      "power": "Same drive motor + 70 kW (1.5 L) range extender",
      "battery": "Same base pack + fuel tank",
      "range": "Market-spec (CLTC)",
      "zeroToHundred": "—",
      "price": "RMB 143,800–165,800 range"
    },
    {
      "variant": "RWD Long Range Ultra",
      "market": "Philippines",
      "power": "RWD, 3× Turing AI chips (2,250 TOPS)",
      "battery": "71.1 kWh",
      "range": "520 km",
      "zeroToHundred": "—",
      "price": "₱2,058,000"
    },
    {
      "variant": "RWD Long Range",
      "market": "Philippines",
      "power": "RWD",
      "battery": "71.1 kWh",
      "range": "520 km",
      "zeroToHundred": "—",
      "price": "₱1,698,000"
    },
    {
      "variant": "RWD Standard Range",
      "market": "Philippines",
      "power": "RWD",
      "battery": "58.3 kWh",
      "range": "445 km",
      "zeroToHundred": "—",
      "price": "₱1,548,000"
    },
    {
      "variant": "REEV (range extender)",
      "market": "Philippines",
      "power": "Electric motor + range extender",
      "battery": "37.2 kWh + fuel tank",
      "range": "215 km EV / 1,017 km combined",
      "zeroToHundred": "—",
      "price": "₱1,598,000"
    }
  ],
  "marketNote": "The AWD Performance Ultra is now a Europe-, Australia- and New Zealand-exclusive configuration — the China lineup ships single-motor RWD only (BEV or EREV), so it isn't available to Chinese buyers. Australia and New Zealand additionally get a PowerX range-extender (EREV) variant at parity pricing with the base EV (A$41,900 / NZ$49,990). The Philippines launch (25 Sep 2026) adds a further priced market, its lineup including the L03 REEV at ₱1,598,000.",
  "reviews": {
    "headline": "Published drives and ride-alongs so far — mostly first impressions rather than extended road tests.",
    "items": [
      {
        "date": "2 Jan 2027",
        "dateIso": "2027-01-02",
        "outlet": "bil24.no (NO)",
        "author": "Hans Vidar Levinsen",
        "kind": "Hands-on test drive",
        "summary": "Norwegian test of the L03 AWD Performance Ultra, driven at the Swiss launch event; the entry RWD was not available to drive. Notes Norway pricing with the towbar that every Norwegian L03 is ordered with (9,900 kr): 309,800 kr entry, 392,275 kr AWD Performance, 442,275 kr Ultra (417,275 kr on campaign). Likes the active noise cancellation, sound system and large head-up display; dislikes limited seat adjustment, small screen fonts and the 367-litre boot's high floor. Verdict: delivers a lot for the price.",
        "url": "https://bil24.no/xpeng-l03-awd-performance-ultra-leverer-solid-i-forhold-til-prisen"
      },
      {
        "date": "31 Dec 2026",
        "dateIso": "2026-12-31",
        "outlet": "AutoGids (BE)",
        "author": "AutoGids",
        "kind": "Hands-on test drive",
        "summary": "Belgian detailed test of the L03 AWD Performance, scored 17.15/20 and framed as XPENG's rational European entry model: 4.65 m long on a 2.85 m wheelbase, designed for Europe from the start and prioritising AI, smart tech and comfort over an 800 V architecture, air suspension or matrix lights.",
        "url": "https://www.autogids.be/autotests/gedetailleerde-test/xpeng-l03-awd-performance-slimme-aanpak.html"
      },
      {
        "date": "29 Oct 2026",
        "outlet": "Handelsblatt (DE)",
        "author": "Rudolf Huber",
        "kind": "Hands-on test drive",
        "summary": "German piece asking what the €35,600 L03 actually offers, from the Basel tri-border drive. Only the AWD Performance Ultra (285 kW/388 PS, 71.2 kWh, 440 km WLTP) was available, so the base car's road behaviour went untested. Frames the L03 as a direct challenge to the Model Y, BYD Sealion 7, Skoda Elroq, Renault Scénic and VW ID. Tiguan on price and standard equipment.",
        "url": "https://www.handelsblatt.com/mobilitaet/elektromobilitaet/xpeng-l03-was-das-mittelklasse-suv-fuer-35.600-euro-bietet/100265862.html"
      },
      {
        "date": "29 Oct 2026",
        "outlet": "evmagazine.eu",
        "author": "Miriam",
        "kind": "Hands-on test drive",
        "summary": "Charging-focused first drive built on Electrive's two-day Basel run. The useful arithmetic: both packs sit at the same ~3.3C and both do 10–80% in under 20 minutes, but the headline peak is not the useful number — the 71.2 kWh pack averages 149 kW across that window (49.8 kWh) and the 58.3 kWh pack 122 kW (40.8 kWh). 400 V, 11 kW AC, V2L standard. Notes no independent consumption or charging test has been published yet.",
        "url": "https://www.evmagazine.eu/xpeng-l03-first-drive-236-kw-dc-charging-eur35600"
      },
      {
        "date": "27 Oct 2026",
        "outlet": "Golem.de (DE)",
        "author": "Dirk Kunde",
        "kind": "Hands-on test drive",
        "summary": "German first drive of the L03 Performance Ultra around the Basel tri-border region. Kunde highlights the head-up display projecting the rear camera when reversing — enough to park without a shoulder check. Downsides: faulty speed-sign recognition (held at 70 km/h in a town, refusing to exceed 50 km/h on the motorway) with Xpeng's product manager admitting it is still beta software, and the curve/roundabout slowdown options not actually executing. Praise for the 'Xiaopi' voice assistant, which understood every command first time. Notes 'Ultra' adds compute (three Turing chips, 750 TOPS each) rather than power; 0–100 km/h in 4.5 s; 216 kW peak charge from a 30% start (max 236 kW), 10–80% in ~20 min; up to 440 km range. NGP Level 2++ approval hoped for early 2027.",
        "url": "https://www.golem.de/news/fahrbericht-xpeng-l03-rueckwaerts-nach-vorne-schauen-2610-214105.html"
      },
      {
        "date": "22 Oct 2026",
        "outlet": "Electrive",
        "author": "Robin Engelhardt",
        "kind": "Hands-on test drive",
        "summary": "\"Finally a Chinese EV that doesn't beep\" — two days through the Black Forest, Alsace and Swiss city traffic around Basel, before first customer deliveries. Verdict: the L03 handles motorways, country roads and cities well; high-speed body control could be firmer and it is noisier than German rivals, but never unstable. The Ultra's equipment exceeds the class and the options list is short (tow hitch €990, non-white paint €950, Black Edition €1,200). Confirms the full trim/power/battery/charging table, and is the source the charging analyses build on.",
        "url": "https://www.electrive.com/2026/10/22/first-drive-in-the-xpeng-l03-finally-a-chinese-ev-that-doesnt-beep/"
      },
      {
        "date": "18 Oct 2026",
        "outlet": "Stuff.tv",
        "author": "Rob Clymo",
        "kind": "Ride-along",
        "summary": "Passenger-seat NGP/VLA 2.0 ride through Paris traffic at the motor show, driven by an Xpeng engineer — about half an hour with no interventions or jolts. Clymo calls it at least a match for Tesla's FSD and says it left him in no doubt the system is ready for any city-driving challenge. A ride-along, not a full road test.",
        "url": "https://www.stuff.tv/features/i-took-the-xpeng-l03-on-a-tour-of-paris-and-it-was-a-stress-free-first-drive-heres-why/"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "AutoWeek (NL)",
        "author": "AutoWeek",
        "kind": "Hands-on test drive",
        "summary": "Full Dutch test of the L03: \"more than complete\" and hard to fault, scoring 4/5. Positions it around €7,000 cheaper than the G6 and squarely in the Skoda Elroq / Kia EV3 segment.",
        "url": "https://www.autoweek.nl/autotests/artikel/de-meer-dan-complete-xpeng-l03-is-maar-moeilijk-op-fouten-te-betrappen/"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "De Telegraaf (NL)",
        "author": "De Telegraaf",
        "kind": "Hands-on test drive",
        "summary": "Dutch review: \"offers a lot for €35,000, but don't take the €5,000 AI option yet.\" Criticizes the current Xpilot (poor sign reading and lane behaviour), notes EU self-driving approval is still missing, and finds the AI voice assistant underwhelming.",
        "url": "https://www.telegraaf.nl/lifestyle/onderweg/xpeng-l03-biedt-veel-voor-35.000-euro-maar-kies-deze-ai-optie-van-5.000-euro-nog-niet/162759724.html"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "Bright.nl (NL)",
        "author": "Bright.nl",
        "kind": "Hands-on test drive",
        "summary": "Video review from a two-day, three-country drive in the 387hp AWD Performance: strong value that puts European EVs under pressure, though the full AI/self-driving feature set still needs Brussels approval.",
        "url": "https://www.bright.nl/videos/2144560/review-xpeng-l03-zet-europese-elektrische-auto-s-onder-druk-met-bizarre-prijs.html"
      },
      {
        "date": "7 Oct 2026",
        "outlet": "Auto Express",
        "author": "Auto Express",
        "kind": "Hands-on test drive",
        "summary": "UK first drive of the L03 at Xpeng's Basel press event: \"a capable but forgettable electric SUV.\" Adds a UK-market signal — order books open November, estimated from ~£33,000 — across a four-model UK line-up (RWD Standard, RWD Long Range, Long Range Ultra, AWD Performance), with the AWD Performance estimated around £40,000. Notes no Euro NCAP score yet.",
        "url": "https://www.autoexpress.co.uk/xpeng/370605/"
      },
      {
        "date": "7 Oct 2026",
        "outlet": "What Car?",
        "author": "What Car?",
        "kind": "Hands-on test drive",
        "summary": "UK review from the same Basel press drive. No confirmed UK prices or specs yet, no Euro NCAP rating, and the UK dealer network is still unclear — early coverage rather than a verdict, but another established UK outlet on the car ahead of a 2027 UK launch.",
        "url": "https://www.whatcar.com/xpeng/l03/suv/review"
      },
      {
        "date": "9 Oct 2026",
        "outlet": "EVPowered (UK)",
        "author": "Matt Allan",
        "kind": "Hands-on test drive",
        "summary": "UK review of the L03: \"competent but not compelling,\" scored 3/5. Praises the value and standard equipment but finds the driving experience and cabin don't stand out against the established competition.",
        "url": "https://evpowered.co.uk/electric-car-reviews/xpeng-l03/"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "AutoTrader (UK)",
        "author": "AutoTrader",
        "kind": "Hands-on test drive",
        "summary": "UK review scoring the L03 3/5 — a solid, well-equipped and keenly priced electric SUV, but without the polish or driver appeal to top its class.",
        "url": "https://www.autotrader.co.uk/content/car-reviews/xpeng-l03-review-2026"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "CompleteCar.ie (IE)",
        "author": "Matt Robinson",
        "kind": "Hands-on test drive",
        "summary": "Irish review of the L03 from the European press drive — another established outlet covering the car ahead of its EU rollout, alongside the UK and Dutch first drives published the same week.",
        "url": "https://www.completecar.ie/xpeng-l03-review.html"
      },
      {
        "date": "8 Oct 2026",
        "outlet": "AutoTech Plus",
        "author": "AutoTech Plus",
        "kind": "Launch preview (no drive)",
        "summary": "Expert-rating piece on the L03 ahead of a UK launch targeted for spring 2027 — early coverage rather than a road test.",
        "url": "https://autotech-plus.com/xpeng-l03-2027-onwards-expert-rating/"
      },
      {
        "date": "7 Oct 2026",
        "outlet": "Autocar (UK)",
        "author": "Sam Sheehan",
        "kind": "Hands-on test drive",
        "summary": "UK first drive from the Basel press event. Quotes UK pricing signals of roughly £33,000 entry rising to about £42,000 as-tested for the range-topper, consistent with the other UK outlets' 7 Oct coverage.",
        "url": "https://www.autocar.co.uk/car-review/xpeng/l03"
      },
      {
        "date": "7 Oct 2026",
        "outlet": "ElectricDrives.tv",
        "author": "Theo Binns",
        "kind": "Hands-on test drive",
        "summary": "Review framing the L03 as an electric SUV-coupe that \"punches above its price,\" citing a European price band of roughly €35,000–€45,000.",
        "url": "https://electricdrives.tv/xpeng-l03-review-electric-suv-coupe-punches-above-its-price/"
      },
      {
        "date": "7 Oct 2026",
        "outlet": "Mobilsiden.dk (DK)",
        "author": "Mobilsiden.dk",
        "kind": "Hands-on test drive",
        "summary": "Danish review calling the L03 \"næsten for god til at være sand\" (almost too good to be true), citing a Danish start price of 239,995 kr.",
        "url": "https://mobilsiden.dk/nyheder/opkoblede-biler/test-af-elbiler/xpeng-l03/"
      },
      {
        "date": "1 Oct 2026",
        "outlet": "AutoRAI",
        "author": "AutoRAI (via headlines24)",
        "kind": "Hands-on test drive",
        "summary": "First Dutch-language L03 first-drive impression (\"Eerste rij-indruk Xpeng L03 (2026)\") — a real drive review rather than launch-event coverage, though it adds no new price or launch-date facts. Headline verdict: \"belachelijk veel auto voor je geld\" (absurdly much car for your money).",
        "url": "https://www.headlines24.nl/nieuwsartikel/617979/202610/eerste-rij-indruk-xpeng-l03-(2026):-belachelijk-veel-auto-voor-je-geld!"
      },
      {
        "date": "28 Sep 2026",
        "outlet": "CleanTechnica",
        "author": "Larry Evans",
        "kind": "Ride-along",
        "summary": "Rode a Netherlands-spec L03 prototype on VLA 2.0 through Amsterdam, driven back-to-back against a Tesla Model 3 running FSD — reported as the first non-XPENG person to make that comparison. The Netherlands is the first European country to allow FSD; the European public release of VLA 2.0 is still slated for 2027. Part 1 of a CleanTechnica series.",
        "url": "https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/"
      },
      {
        "date": "17 Aug 2026",
        "outlet": "Top Gear Philippines",
        "author": "Billy Caluag",
        "kind": "Hands-on test drive",
        "summary": "Test-drove the L03 in Guangzhou with ~90% of seat time in autonomous mode. Praised the one-button destination handoff and smooth traffic weaving; braking felt \"almost elegant.\" System needed manual guidance in heavy rain and a manual nudge past a parked truck during a parking maneuver — concluded it remains genuinely \"driver-assisted,\" not hands-off.",
        "url": "https://www.topgear.com.ph/drives/car-reviews/xpeng-autonomous-driving-first-impressions-a6888-20260817-lfrm"
      },
      {
        "date": "23 Jul 2026",
        "outlet": "CleanTechnica",
        "author": "Larry Evans",
        "kind": "Ride-along",
        "summary": "Rode (didn't drive) a prototype Ultra AWD ahead of European delivery. Passenger-seat impressions: suspension had \"good feel\" without harshness, stiff chassis with little body roll, cabin \"quiet, without rattles.\" Liked the seat build quality and soft-touch materials; noted the 26.8\" HUD is good enough that the instrument cluster feels largely unnecessary.",
        "url": "https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-1/"
      },
      {
        "date": "3 Jul 2026",
        "outlet": "The Driven",
        "author": "Riz Akhtar",
        "kind": "Launch preview (no drive)",
        "summary": "Beijing launch preview, explicitly not a test drive — up-close look only. Called cabin quality above typical budget-segment norms, close to Xpeng's premium G6. Flagged strong practicality (500+ L cargo, 100+ L frunk) and positioned the L03 as Xpeng's likely best-seller on price.",
        "url": "https://thedriven.io/2026/07/03/xpeng-lo3-first-impressions-a-new-low-cost-electric-suv-that-could-take-brand-into-mainstream/"
      }
    ],
    "rangeNote": "No outlet has yet published a real-world range test against the AWD Performance Ultra's 440 km WLTP claim, or a long-term ownership report — the cars are only just reaching reviewers. Worth revisiting once owners have lived with the car for a few months."
  },
  "rumors": [
    {
      "title": "Malaysia — L03 and L05 spotted camo testing; possible CKD",
      "detail": "Paultan.org (12 Nov) reports an L03 and an L05 seen in camouflage testing together in Malaysia, with speculation about possible local CKD assembly. Speculative only: no confirmation from XPeng on a Malaysian launch, assembly plans or timing.",
      "confidence": "Speculative"
    },
    {
      "title": "Ultra trim chip count: two Turing chips vs three",
      "detail": "A Chinese trim breakdown (11 Nov) describes the Ultra SE as two Turing chips (~1,500 TOPS) running full VLA 2.0 from the factory, and the Max as a single chip (~750 TOPS) getting distilled VLA by OTA, without destination-free roaming. That sits against the 3-chip / 2,250 TOPS Ultra figure tracked from Computer Weekly (16 Oct) and the Philippines listing. xpeng.guru reported on 24 Dec, citing an XPENG Denmark customer email, that L03 Ultras built from 1 Dec 2026 carry two Turing chips instead of three (driver aid still quoted at 1,500 TOPS) — consistent with the two-chip description, but still without an official XPENG statement, so the chip count per build should not be stated as settled.",
      "confidence": "Unresolved"
    },
    {
      "title": "UK launch targeted for 2027",
      "detail": "Xpeng has confirmed the L03 is coming to the UK as part of the 65-market rollout, but UK-specific trim lineup and pricing have not been announced yet.",
      "confidence": "Reported, not yet delivered"
    },
    {
      "title": "Wider Mona-family platform sharing",
      "detail": "A related model, the Mona L05, already exists alongside the M03 and L03 — suggests Xpeng is building out a full Mona sub-brand on shared underpinnings, though official platform-sharing details for future models are not public.",
      "confidence": "Speculative"
    },
    {
      "title": "NL lease pricing is inconsistent between providers",
      "detail": "As of 2 Sep 2026, xpeng.com's NL site lists official retail pricing from €36,990 — this is now the headline NL figure. Ayvens' NL site separately lists the L03 as a private lease from €578/month excl. VAT on a 60-month/10,000 km term, which is lease-specific context rather than the retail headline. Athlon's public NL private-lease catalog still lists the G6, G9, and P7+ but not the L03, despite at least one confirmed L03 order having gone through Athlon directly — whether that gap is a listing lag, a fleet/private-order-only path, or something else hasn't been confirmed.",
      "confidence": "Unresolved"
    },
    {
      "title": "NL pricing ladder — settled in the official brochure, supersedes earlier claims",
      "detail": "As of the NL brochure dated 29 Sep 2026 (corroborated by the Brand Day price slide), the official NL retail ladder is €36,990 / €39,990 / €42,990 / €47,990, with fiscal values of €35,677 / €38,677 / €41,677 / €46,677 — so the AWD Performance is €42,990 / €41,677 fiscal. This settles the earlier dispute: circulating claim (a) — €42,990 incl. VAT / €41,677 fiscal for AWD Performance — holds; circulating claim (b) — the €34,990 / €37,990 / €40,990 / €45,990 ladder — used the wrong numbers and is superseded. (The 2 Sep €36,990 \"from\" figure was correct as the starting rung.) Claim (3), that only the Performance Ultra gets multi-chip NGP, remains wrong — the EU tiering is Bosch ADAS on lower trims and Turing on the Performance Ultra only (see Electronics).",
      "confidence": "Reported, not yet delivered"
    },
    {
      "title": "European delivery timing and dealership count — conflicting reports",
      "detail": "One medium-confidence source cites first European deliveries \"end of September 2026\" with ~100 dealerships now in the network — more specific than the earlier \"Q4, maybe early October\" estimate. A separate Dutch outlet (e-drivers.com), checked independently, instead cites delivery in \"the fourth quarter\" and only 4 NL sales locations. These two accounts do not agree on either the delivery date or the network size; neither has been corroborated by an official Xpeng statement yet.",
      "confidence": "Unresolved"
    },
    {
      "title": "Euro NCAP — self-declared \"5-Star Ready,\" official results pending",
      "detail": "Xpeng has self-declared the L03 \"5-Star Ready\" for Euro NCAP, per xpeng.guru (secondary/cross-check source). No official Euro NCAP test results have been published yet — this is a manufacturer readiness claim, not an independently verified rating.",
      "confidence": "Reported, not yet delivered"
    },
    {
      "title": "Denmark delivery timeline and pricing (secondary-source proxy data)",
      "detail": "Per xpeng.guru (secondary/cross-check source): Danish showrooms opened mid-August 2026, with first customer deliveries expected October 2026, and the AWD Performance Ultra priced at 329,995 DKK (~€44,200) in Denmark — close to, and consistent with, the €46,600 German AWD Performance Ultra price already on file (some gap between markets is expected: VAT, local pricing). The October Denmark delivery estimate also doesn't conflict with the separate NL \"end of September\" estimate tracked above — different countries, both single/limited-source estimates.",
      "confidence": "Unresolved"
    }
  ],
  "sources": [
    {
      "label": "XPENG press release — Paris Motor Show / first EU L03 deliveries (1 Oct)",
      "url": "https://www.xpeng.com/news/01a0f7644454a0e70a9e8a02823600e0"
    },
    {
      "label": "AutoRAI — first-drive impression (via headlines24)",
      "url": "https://www.headlines24.nl/nieuwsartikel/617979/202610/eerste-rij-indruk-xpeng-l03-(2026):-belachelijk-veel-auto-voor-je-geld!"
    },
    {
      "label": "MONA official — September delivery figure (Weibo/Sina)",
      "url": "https://www.sina.cn/weibo/detail/5349579314955715.html"
    },
    {
      "label": "PRNewswire — XPENG September & Q3 2026 deliveries",
      "url": "https://www.prnewswire.com/news-releases/xpeng-announces-vehicle-delivery-results-for-september-and-third-quarter-2026-302895410.html"
    },
    {
      "label": "Automotive World — G9L European orders at Paris Motor Show",
      "url": "https://www.automotiveworld.com/news/xpeng-to-open-g9l-orders-in-europe-at-paris-motor-show/"
    },
    {
      "label": "Xpeng Newsroom DE — Emil Frey Deutschland partnership",
      "url": "https://xpeng-newsroom.pr.co/de-DE/272689-xpeng-bildet-handelspartnerschaft-mit-emil-frey-deutschland/"
    },
    {
      "label": "CnEVPost",
      "url": "https://cnevpost.com/2026/07/16/xpeng-launches-mona-l03/"
    },
    {
      "label": "CarNewsChina",
      "url": "https://carnewschina.com/2026/07/16/xpeng-l03-launches-in-europe-at-40740-usd-to-fight-for-market-share/"
    },
    {
      "label": "paultan.org",
      "url": "https://paultan.org/2026/07/17/xpeng-l03-launched-in-europe/"
    },
    {
      "label": "Electrek",
      "url": "https://electrek.co/2026/07/16/xpeng-l03-pricing-tesla-model-y-europe/"
    },
    {
      "label": "CleanTechnica",
      "url": "https://cleantechnica.com/2026/08/07/xpeng-set-to-enter-the-philippines-with-the-globalized-mona/"
    },
    {
      "label": "InsideEVs",
      "url": "https://insideevs.com/news/802044/xpeng-mona-l03-europe-launch/"
    },
    {
      "label": "evpowered.co.uk",
      "url": "https://evpowered.co.uk/news/xpeng-l03-revealed-with-up-to-382bhp-ahead-of-2027-uk-launch/"
    },
    {
      "label": "EVKX",
      "url": "https://evkx.net/models/xpeng/l03/l03_71.2_kwh_awd_performance/"
    },
    {
      "label": "Wikipedia — XPeng Mona L03",
      "url": "https://en.wikipedia.org/wiki/XPeng_Mona_L03"
    },
    {
      "label": "TheNextWeb",
      "url": "https://thenextweb.com/news/xpeng-l03-turing-ai-chip-global-launch"
    },
    {
      "label": "ADAS & Autonomous Vehicle International",
      "url": "https://www.autonomousvehicleinternational.com/news/adas/xpeng-introduces-l03-with-next-generation-ai-cockpit-and-adas.html"
    },
    {
      "label": "Top Gear Philippines",
      "url": "https://www.topgear.com.ph/drives/car-reviews/xpeng-autonomous-driving-first-impressions-a6888-20260817-lfrm"
    },
    {
      "label": "CleanTechnica — Impresses In The Details",
      "url": "https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-1/"
    },
    {
      "label": "The Driven",
      "url": "https://thedriven.io/2026/07/03/xpeng-lo3-first-impressions-a-new-low-cost-electric-suv-that-could-take-brand-into-mainstream/"
    },
    {
      "label": "Xpeng newsroom — JuanMa Lopez appointment",
      "url": "https://www.xpeng.com/news/018fecf2a08d8fc2d8362c9e8d3a0126"
    },
    {
      "label": "CnEVPost — JuanMa Lopez appointment",
      "url": "https://cnevpost.com/2024/06/06/xpeng-appoints-juanma-lopez-as-vp-design/"
    },
    {
      "label": "Elbil RADAR — AWD Performance specs",
      "url": "https://elbilradar.com/ev_model/en/2550_xpeng_l03_awd_performance/"
    },
    {
      "label": "EV Database — AWD Performance specs",
      "url": "https://ev-database.org/car/3678/XPENG-L03-AWD-Performance"
    },
    {
      "label": "electrive.com — charging",
      "url": "https://www.electrive.com/2026/07/16/world-premiere-xpeng-l03-promises-rapid-charging-at-a-bargain-price/"
    },
    {
      "label": "Top Gear PH — drive modes",
      "url": "https://www.topgear.com.ph/news/car-news/xpeng-l03-2027-ph-teaser-a6888-20260717"
    },
    {
      "label": "CleanTechnica — interior details",
      "url": "https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-2/"
    },
    {
      "label": "eletric-vehicles.com — first VLA 2.0 ride, Munich",
      "url": "https://eletric-vehicles.com/xpeng/inside-xpengs-first-ride-of-vla-2-0-on-european-roads-review/"
    },
    {
      "label": "CleanTechnica — VLA 2.0 in Munich",
      "url": "https://cleantechnica.com/2026/07/30/xpeng-vla-2-0-in-munich-taking-global-intelligent-driving-lead/"
    },
    {
      "label": "ArenaEV — VLA 2.0 testing in Germany",
      "url": "https://www.arenaev.com/xpeng_l03_testing_nextgen_autonomous_tech_in_germany_days_ahead_of_global_debut-news-6062.php"
    },
    {
      "label": "CleanTechnica — Volkswagen licenses VLA 2.0",
      "url": "https://cleantechnica.com/2026/03/03/volkswagen-becomes-xpengs-first-customer-for-vla-2-0-intelligent-driving-system/"
    },
    {
      "label": "CleanTechnica — VLA 2.0 v6.3.0 update (4D Perception, X-Foresight)",
      "url": "https://cleantechnica.com/2026/08/30/xpeng-drives-physical-ai-to-next-level/"
    },
    {
      "label": "YouTube — XPeng L03 Review & VLA 2.0 First Test",
      "url": "https://www.youtube.com/watch?v=SPrgE5bAMv8"
    },
    {
      "label": "Athlon NL — private lease catalog",
      "url": "https://www.athlon.com/nl"
    },
    {
      "label": "Ayvens NL — lease listings",
      "url": "https://www.ayvens.com/nl-nl/"
    },
    {
      "label": "xpeng.com NL — Snel leverbaar (quick delivery) pricing",
      "url": "https://www.xpeng.com/nl/quick-delivery"
    },
    {
      "label": "Gasgoo — Mona L03 double-shift production",
      "url": "https://autonews.gasgoo.com/articles/news/xpeng-overcomes-chip-shortage-adopts-double-shifts-to-accelerate-mona-l03-capacity-2086717743847194625"
    },
    {
      "label": "xpeng.guru — L03 lineup page (secondary/cross-check tier)",
      "url": "https://xpeng.guru/lineup/xpeng-l03/"
    },
    {
      "label": "CleanTechnica — XPeng launches in the Philippines",
      "url": "https://cleantechnica.com/2026/09/25/xpeng-launches-in-the-philippines-with-six-ev-variants/"
    },
    {
      "label": "ASTIG — L03 PH launch prices, REEV",
      "url": "https://astig.ph/xpeng-l03-philippines-launch-prices-reev-byd-atto-3-2026/"
    },
    {
      "label": "GizGuide — XPeng arrives in PH",
      "url": "https://www.gizguide.com/2026/09/xpeng-arrives-in-ph.html"
    },
    {
      "label": "CleanTechnica — VLA 2.0 vs Tesla FSD in Amsterdam",
      "url": "https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/"
    },
    {
      "label": "Macarel — Xpeng begins L03 deliveries in France, 3 Oct 2026",
      "url": "https://www.macarel.fr/xpeng-commence-a-livrer-son-l03-en-france-un-suv-electrique-a-partir-de-34-990-euros/"
    },
    {
      "label": "Lanta News — L03 Thailand pricing, 899,000–1,189,000 baht, 2 Oct 2026",
      "url": "https://lanta.news/articles/new-xpeng-l03-899-000"
    },
    {
      "label": "Auto Express (UK) — XPeng L03 review, 7 Oct 2026",
      "url": "https://www.autoexpress.co.uk/xpeng/370605/"
    },
    {
      "label": "What Car? (UK) — XPeng L03 review, 7 Oct 2026",
      "url": "https://www.whatcar.com/xpeng/l03/suv/review"
    },
    {
      "label": "AutoWeek (NL) — XPeng L03 full test, 8 Oct 2026",
      "url": "https://www.autoweek.nl/autotests/artikel/de-meer-dan-complete-xpeng-l03-is-maar-moeilijk-op-fouten-te-betrappen/"
    },
    {
      "label": "De Telegraaf (NL) — L03 review, 8 Oct 2026",
      "url": "https://www.telegraaf.nl/lifestyle/onderweg/xpeng-l03-biedt-veel-voor-35.000-euro-maar-kies-deze-ai-optie-van-5.000-euro-nog-niet/162759724.html"
    },
    {
      "label": "Bright.nl (NL) — L03 video review, 8 Oct 2026",
      "url": "https://www.bright.nl/videos/2144560/review-xpeng-l03-zet-europese-elektrische-auto-s-onder-druk-met-bizarre-prijs.html"
    },
    {
      "label": "sparneuwagen.de — L03 AWD Performance private lease, 8 Oct 2026",
      "url": "https://www.sparneuwagen.de/xpeng-l03-awd-performance-leasing-178023/"
    },
    {
      "label": "Autocar (UK) — XPeng L03 review, 7 Oct 2026",
      "url": "https://www.autocar.co.uk/car-review/xpeng/l03"
    },
    {
      "label": "AutoTrader (UK) — XPeng L03 review, 8 Oct 2026",
      "url": "https://www.autotrader.co.uk/content/car-reviews/xpeng-l03-review-2026"
    },
    {
      "label": "EVPowered (UK) — XPeng L03 review, 9 Oct 2026",
      "url": "https://evpowered.co.uk/electric-car-reviews/xpeng-l03/"
    },
    {
      "label": "CompleteCar.ie — XPeng L03 review, 8 Oct 2026",
      "url": "https://www.completecar.ie/xpeng-l03-review.html"
    },
    {
      "label": "ElectricDrives.tv — XPeng L03 review, 7 Oct 2026",
      "url": "https://electricdrives.tv/xpeng-l03-review-electric-suv-coupe-punches-above-its-price/"
    },
    {
      "label": "AutoTech Plus — XPeng L03 expert rating, 8 Oct 2026",
      "url": "https://autotech-plus.com/xpeng-l03-2027-onwards-expert-rating/"
    },
    {
      "label": "Mobilsiden.dk (DK) — XPeng L03 review, 7 Oct 2026",
      "url": "https://mobilsiden.dk/nyheder/opkoblede-biler/test-af-elbiler/xpeng-l03/"
    },
    {
      "label": "xpeng.com NL — official brochure / price ladder (29 Sep 2026)",
      "url": "https://www.xpeng.com/nl"
    },
    {
      "label": "xpeng.guru — EU lineup page (Bosch vs Turing ADAS tiering, revised EU figures)",
      "url": "https://xpeng.guru/lineup/xpeng-l03/"
    },
    {
      "label": "xpeng.guru — L03 Ultra built with two Turing chips, 24 Dec 2026",
      "url": "https://xpeng.guru/news/l03-ultra-two-turing-chips/"
    },
    {
      "label": "EV Powered (UK) — XPeng Norway registration record, 30 Dec 2026",
      "url": "https://evpowered.co.uk/news/xpeng-norway-record-december-ev-tax-change/"
    },
    {
      "label": "EV Actueel (NL) — NGP free for Ultra buyers, 30 Dec 2026",
      "url": "https://www.evactueel.nl/articles/xpeng-ngp-ultra-kopers-krijgen-assistentie-gratis"
    },
    {
      "label": "eletric-vehicles.com — XPENG overseas average pricing, 31 Dec 2026",
      "url": "https://eletric-vehicles.com/xpeng/xpeng-says-average-price-abroad-tops-42300-reaching-47600-in-europe/"
    },
    {
      "label": "AutoGids (BE) — XPeng L03 AWD Performance detailed test, 31 Dec 2026",
      "url": "https://www.autogids.be/autotests/gedetailleerde-test/xpeng-l03-awd-performance-slimme-aanpak.html"
    },
    {
      "label": "bil24.no (NO) — XPeng L03 AWD Performance Ultra test, 2 Jan 2027",
      "url": "https://bil24.no/xpeng-l03-awd-performance-ultra-leverer-solid-i-forhold-til-prisen"
    },
    {
      "label": "telisik.id (ID) — XPeng L03 Indonesia launch window, 2 Jan 2027",
      "url": "https://telisik.id/article/xpeng-l03-meluncur-20-29-januari-harga-di-bawah-rp600-juta-5Dppp"
    }
  ]
} as const;

export type Research = typeof research;
