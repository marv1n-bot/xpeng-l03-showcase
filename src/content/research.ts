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
  "updated": "October 2026",
  "intro": "Ongoing notes on how the L03 (marketed in China as the Mona L03) is landing in the real world — reception, rollout news, how specs shift by market, and what's still unconfirmed. Compiled from public reporting; not affiliated with Xpeng. Curb weight, drive modes and towing figures are now confirmed against the official English L03 user manual (vehicle system V6.3.2).",
  "news": [
    {
      "date": "11 Oct 2026",
      "headline": "L03 passes 12,000 European orders — deliveries still not started",
      "summary": "At a Paris media event, Xpeng CEO He Xiaopeng said the L03 has drawn 12,136 orders in Europe in under three months since the July launch — and confirmed European customer deliveries have NOT yet begun (Xpeng's German arm had said on 2 Oct the car reaches dealers 'this month'; a 30 Sep Xpeng statement said it was 'preparing to begin its first deliveries'). Dealer stock arriving (see the 3 Oct France entry) is not yet customer handover.",
      "source": "eletric-vehicles.com",
      "url": "https://eletric-vehicles.com/xpeng/xpeng-says-l03-suv-has-drawn-over-12000-orders-in-europe-since-july-launch/"
    },
    {
      "date": "11 Oct 2026",
      "headline": "Paris event — new NGP/VLA 2.0 claims (30s memory, 6s look-ahead, 20x safety)",
      "summary": "Same Paris event: Xpeng says its 'Physical World Foundation Model' gives NGP 30 seconds of memory and 6 seconds of look-ahead simulation, and that VLA v2 delivers a claimed 20x improvement in 'comprehensive safety'. Marketing claims, not independently verified; European activation of the NGP/VLA 2.0 capability remains guided for Q1 2027.",
      "source": "eletric-vehicles.com",
      "url": "https://eletric-vehicles.com/xpeng/xpeng-says-l03-suv-has-drawn-over-12000-orders-in-europe-since-july-launch/"
    },
    {
      "date": "11 Oct 2026",
      "headline": "Per-country NGP re-tuning — ~2 weeks, ~1/10,000th the training data",
      "summary": "Xpeng's head of general intelligence Liu Xianming says the NGP stack can be re-tuned country-by-country in roughly two weeks using only about 1/10,000th the training-data volume — ahead of the Paris Motor Show. A claim about rollout speed, not a change to the Q1 2027 EU activation timeline.",
      "source": "headliner.nl (Telegraaf/agency)",
      "url": "https://www.headliner.nl/artikelen/xpeng-past-rijassistentiesysteem-europa-fractie-trainingsdata-195300"
    },
    {
      "date": "8 Oct 2026",
      "headline": "Germany — L03 AWD Performance (388hp) private-lease deal at €415/month",
      "summary": "German leasing broker sparneuwagen.de lists the L03 AWD Performance (388hp) on private lease at €415/month over 48 months and 10,000 km/year (Hackerott) — a concrete German private-lease datapoint as the L03 enters the EU delivery phase.",
      "source": "sparneuwagen.de (DE)",
      "url": "https://www.sparneuwagen.de/xpeng-l03-awd-performance-leasing-178023/"
    },
    {
      "date": "3 Oct 2026",
      "headline": "France — first L03 deliveries begin, the first concrete EU delivery-phase signal",
      "summary": "French dealers started receiving L03 stock this week, moving the car from orders (opened 16 Jul) into the delivery phase Xpeng had guided for “early October.” Pricing restated across the range at €34,990 / €37,990 / €42,990 / €46,990. Single-source so far (Macarel), but consistent with Xpeng’s own “first deliveries to European customers” line tied to the Paris Motor Show. France is the first EU market to reach handover; the NL configurator is still unchanged.",
      "source": "Macarel (FR)",
      "url": "https://www.macarel.fr/xpeng-commence-a-livrer-son-l03-en-france-un-suv-electrique-a-partir-de-34-990-euros/"
    },
    {
      "date": "2 Oct 2026",
      "headline": "Thailand — L03 priced ฿899,000–1,189,000, first deliveries by end-October",
      "summary": "Thai pricing now confirmed across three variants at ฿899,000–1,189,000, with first deliveries by end-October 2026 — filling in the price ladder the August launch entry left out.",
      "source": "Lanta News (TH)",
      "url": "https://lanta.news/articles/new-xpeng-l03-899-000"
    },
    {
      "date": "2 Oct 2026",
      "headline": "Official MONA account: L03 September deliveries exceeded 14,000",
      "summary": "The official MONA social account put September L03 deliveries above 14,000 — higher than the 10,000+ implied by XPENG's 1 Oct results release. It also shared order-structure data: roughly 98% of buyers choose Max/Ultra SE trims (per He Xiaopeng), over 95% are VLA 2.0 trims, assisted-driving mileage has passed 700 million km, and one in five trade-ins comes from a BBA (BMW/Benz/Audi) owner. China-only, single-source (Weibo/Sina), with no direct EU/NL read-through.",
      "source": "MONA official (Weibo/Sina)",
      "url": "https://www.sina.cn/weibo/detail/5349579314955715.html"
    },
    {
      "date": "2 Oct 2026",
      "headline": "German dealer promo — L03 RWD SR from €34,416 with 6% house discount",
      "summary": "Dealer-level offer (Gröditzer Autohaus): a 6% house discount puts the L03 RWD Standard Range at €34,416 including transfer, with 0.99% financing (the 0% offer ended end-September), valid to 31 Oct 2026; quoted delivery 6–8 months. A single-dealer promotion, not Xpeng manufacturer pricing.",
      "source": "mydealz (dealer listing)",
      "url": "https://www.mydealz.de/deals/xpeng-l03-mit-6-rabatt-ab-34416-eur-inkl-uberfuhrung-099-finanzierung-forderfahig-2847115"
    },
    {
      "date": "1 Oct 2026",
      "headline": "L03 monthly deliveries pass 10,000 for the first time",
      "summary": "XPENG's September figures show Mona L03 deliveries topping 10,000 in a month for the first time, within total September deliveries of 41,256 (+5% MoM, −0.8% YoY — its best month of 2026) and Q3 deliveries of 118,390 (+15% QoQ). The company says overseas L03 deliveries start in Q4 2026 and guides overseas volumes above 40,000 per quarter.",
      "source": "XPENG / PRNewswire / CnEVPost / eletric-vehicles",
      "url": "https://www.prnewswire.com/news-releases/xpeng-announces-vehicle-delivery-results-for-september-and-third-quarter-2026-302895410.html"
    },
    {
      "date": "1 Oct 2026",
      "headline": "Germany — Xpeng signs Emil Frey Deutschland as dealer partner",
      "summary": "Xpeng signed Emil Frey Deutschland effective 1 Oct 2026, adding Hessengarage (Frankfurt) and Schwabengarage (Pforzheim) and targeting around 110 German sites by year-end, with the L03 arriving \"in a few weeks.\" Context: Xpeng's German registrations for Jan–Aug 2026 were 5,773 (+257.7% YoY) against a 2026 target of about 8,000.",
      "source": "Xpeng Newsroom DE / kfz-betrieb / eletric-vehicles",
      "url": "https://xpeng-newsroom.pr.co/de-DE/272689-xpeng-bildet-handelspartnerschaft-mit-emil-frey-deutschland/"
    }
  ],
  "specsByMarket": [
    {
      "variant": "AWD Performance Ultra",
      "market": "Europe",
      "power": "285 kW / 388 hp, 431 Nm",
      "battery": "71.2 kWh",
      "range": "440 km WLTP",
      "zeroToHundred": "4.5 s",
      "price": "€46,600 (Germany)"
    },
    {
      "variant": "RWD Standard Range",
      "market": "Europe",
      "power": "180 kW / 241 hp",
      "battery": "58.3 kWh LFP",
      "range": "445 km WLTP",
      "zeroToHundred": "—",
      "price": "€35,600 (Germany)"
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
        "date": "9 Oct 2026",
        "dateIso": "2026-10-09",
        "outlet": "EVPowered (UK)",
        "author": "Matt Allan",
        "kind": "Hands-on test drive",
        "summary": "UK review of the L03: \"competent but not compelling,\" scored 3/5. Praises the value and standard equipment but finds the driving experience and cabin don't stand out against the established competition.",
        "url": "https://evpowered.co.uk/electric-car-reviews/xpeng-l03/"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "AutoWeek (NL)",
        "author": "AutoWeek",
        "kind": "Hands-on test drive",
        "summary": "Full Dutch test of the L03: \"more than complete\" and hard to fault, scoring 4/5. Positions it around €7,000 cheaper than the G6 and squarely in the Skoda Elroq / Kia EV3 segment.",
        "url": "https://www.autoweek.nl/autotests/artikel/de-meer-dan-complete-xpeng-l03-is-maar-moeilijk-op-fouten-te-betrappen/"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "De Telegraaf (NL)",
        "author": "De Telegraaf",
        "kind": "Hands-on test drive",
        "summary": "Dutch review: \"offers a lot for €35,000, but don't take the €5,000 AI option yet.\" Criticizes the current Xpilot (poor sign reading and lane behaviour), notes EU self-driving approval is still missing, and finds the AI voice assistant underwhelming.",
        "url": "https://www.telegraaf.nl/lifestyle/onderweg/xpeng-l03-biedt-veel-voor-35.000-euro-maar-kies-deze-ai-optie-van-5.000-euro-nog-niet/162759724.html"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "Bright.nl (NL)",
        "author": "Bright.nl",
        "kind": "Hands-on test drive",
        "summary": "Video review from a two-day, three-country drive in the 387hp AWD Performance: strong value that puts European EVs under pressure, though the full AI/self-driving feature set still needs Brussels approval.",
        "url": "https://www.bright.nl/videos/2144560/review-xpeng-l03-zet-europese-elektrische-auto-s-onder-druk-met-bizarre-prijs.html"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "AutoTrader (UK)",
        "author": "AutoTrader",
        "kind": "Hands-on test drive",
        "summary": "UK review scoring the L03 3/5 — a solid, well-equipped and keenly priced electric SUV, but without the polish or driver appeal to top its class.",
        "url": "https://www.autotrader.co.uk/content/car-reviews/xpeng-l03-review-2026"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "CompleteCar.ie (IE)",
        "author": "Matt Robinson",
        "kind": "Hands-on test drive",
        "summary": "Irish review of the L03 from the European press drive — another established outlet covering the car ahead of its EU rollout, alongside the UK and Dutch first drives published the same week.",
        "url": "https://www.completecar.ie/xpeng-l03-review.html"
      },
      {
        "date": "8 Oct 2026",
        "dateIso": "2026-10-08",
        "outlet": "AutoTech Plus",
        "author": "AutoTech Plus",
        "kind": "Launch preview (no drive)",
        "summary": "Expert-rating piece on the L03 ahead of a UK launch targeted for spring 2027 — early coverage rather than a road test.",
        "url": "https://autotech-plus.com/xpeng-l03-2027-onwards-expert-rating/"
      },
      {
        "date": "7 Oct 2026",
        "dateIso": "2026-10-07",
        "outlet": "Auto Express",
        "author": "Auto Express",
        "kind": "Hands-on test drive",
        "summary": "UK first drive of the L03 at Xpeng's Basel press event: \"a capable but forgettable electric SUV.\" Adds a UK-market signal — order books open November, estimated from ~£33,000 — across a four-model UK line-up (RWD Standard, RWD Long Range, Long Range Ultra, AWD Performance), with the AWD Performance estimated around £40,000. Notes no Euro NCAP score yet.",
        "url": "https://www.autoexpress.co.uk/xpeng/370605/"
      },
      {
        "date": "7 Oct 2026",
        "dateIso": "2026-10-07",
        "outlet": "What Car?",
        "author": "What Car?",
        "kind": "Hands-on test drive",
        "summary": "UK review from the same Basel press drive. No confirmed UK prices or specs yet, no Euro NCAP rating, and the UK dealer network is still unclear — early coverage rather than a verdict, but another established UK outlet on the car ahead of a 2027 UK launch.",
        "url": "https://www.whatcar.com/xpeng/l03/suv/review"
      },
      {
        "date": "7 Oct 2026",
        "dateIso": "2026-10-07",
        "outlet": "Autocar (UK)",
        "author": "Sam Sheehan",
        "kind": "Hands-on test drive",
        "summary": "UK first drive from the Basel press event. Quotes UK pricing signals of roughly £33,000 entry rising to about £42,000 as-tested for the range-topper, consistent with the other UK outlets' 7 Oct coverage.",
        "url": "https://www.autocar.co.uk/car-review/xpeng/l03"
      },
      {
        "date": "7 Oct 2026",
        "dateIso": "2026-10-07",
        "outlet": "ElectricDrives.tv",
        "author": "Theo Binns",
        "kind": "Hands-on test drive",
        "summary": "Review framing the L03 as an electric SUV-coupe that \"punches above its price,\" citing a European price band of roughly €35,000–€45,000.",
        "url": "https://electricdrives.tv/xpeng-l03-review-electric-suv-coupe-punches-above-its-price/"
      },
      {
        "date": "7 Oct 2026",
        "dateIso": "2026-10-07",
        "outlet": "Mobilsiden.dk (DK)",
        "author": "Mobilsiden.dk",
        "kind": "Hands-on test drive",
        "summary": "Danish review calling the L03 \"næsten for god til at være sand\" (almost too good to be true), citing a Danish start price of 239,995 kr.",
        "url": "https://mobilsiden.dk/nyheder/opkoblede-biler/test-af-elbiler/xpeng-l03/"
      },
      {
        "date": "1 Oct 2026",
        "dateIso": "2026-10-01",
        "outlet": "AutoRAI",
        "author": "AutoRAI (via headlines24)",
        "kind": "Hands-on test drive",
        "summary": "First Dutch-language L03 first-drive impression (\"Eerste rij-indruk Xpeng L03 (2026)\") — a real drive review rather than launch-event coverage, though it adds no new price or launch-date facts. Headline verdict: \"belachelijk veel auto voor je geld\" (absurdly much car for your money).",
        "url": "https://www.headlines24.nl/nieuwsartikel/617979/202610/eerste-rij-indruk-xpeng-l03-(2026):-belachelijk-veel-auto-voor-je-geld!"
      },
      {
        "date": "28 Sep 2026",
        "dateIso": "2026-09-28",
        "outlet": "CleanTechnica",
        "author": "Larry Evans",
        "kind": "Ride-along",
        "summary": "Rode a Netherlands-spec L03 prototype on VLA 2.0 through Amsterdam, driven back-to-back against a Tesla Model 3 running FSD — reported as the first non-XPENG person to make that comparison. The Netherlands is the first European country to allow FSD; the European public release of VLA 2.0 is still slated for 2027. Part 1 of a CleanTechnica series.",
        "url": "https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/"
      },
      {
        "date": "17 Aug 2026",
        "dateIso": "2026-08-17",
        "outlet": "Top Gear Philippines",
        "author": "Billy Caluag",
        "kind": "Hands-on test drive",
        "summary": "Test-drove the L03 in Guangzhou with ~90% of seat time in autonomous mode. Praised the one-button destination handoff and smooth traffic weaving; braking felt \"almost elegant.\" System needed manual guidance in heavy rain and a manual nudge past a parked truck during a parking maneuver — concluded it remains genuinely \"driver-assisted,\" not hands-off.",
        "url": "https://www.topgear.com.ph/drives/car-reviews/xpeng-autonomous-driving-first-impressions-a6888-20260817-lfrm"
      },
      {
        "date": "23 Jul 2026",
        "dateIso": "2026-07-23",
        "outlet": "CleanTechnica",
        "author": "Larry Evans",
        "kind": "Ride-along",
        "summary": "Rode (didn't drive) a prototype Ultra AWD ahead of European delivery. Passenger-seat impressions: suspension had \"good feel\" without harshness, stiff chassis with little body roll, cabin \"quiet, without rattles.\" Liked the seat build quality and soft-touch materials; noted the 26.8\" HUD is good enough that the instrument cluster feels largely unnecessary.",
        "url": "https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-1/"
      },
      {
        "date": "3 Jul 2026",
        "dateIso": "2026-07-03",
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
      "title": "Euro NCAP — self-declared \"5-Star Ready,\" official results pending",
      "detail": "Xpeng has self-declared the L03 \"5-Star Ready\" for Euro NCAP, per xpeng.guru (secondary/cross-check source). No official Euro NCAP test results have been published yet — this is a manufacturer readiness claim, not an independently verified rating.",
      "confidence": "Reported, not yet delivered"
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
    }
  ]
} as const;

export type Research = typeof research;
