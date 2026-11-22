/**
 * Content for the /research page — ongoing tracking of L03 market news,
 * sentiment, cross-market specs, and unconfirmed reports. Kept separate
 * from car.ts (which is the fixed spec sheet for this configuration).
 */

export interface SentimentPoint {
  label: string;
  value: string;
  note?: string;
}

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

export interface ElectronicsFact {
  label: string;
  value: string;
  note?: string;
}

export interface ReviewItem {
  date: string;
  outlet: string;
  author: string;
  kind: 'Hands-on test drive' | 'Ride-along' | 'Launch preview (no drive)';
  summary: string;
  url: string;
}

export const research = {
  updated: 'November 2026',
  heroImage: {
    src: '/images/xpeng-l03-research-hero-street.jpg',
    alt: 'Xpeng L03 low-angle front three-quarter view on a sunny street, purple colorway',
  },
  lead:
    "The XPeng MONA L03 AWD Performance Ultra is a high-performance, AI-driven mid-size coupe SUV. Designed under former Ferrari design chief JuanMa Lopez, the L03 blends a ultra-low aerodynamic fastback silhouette with XPeng's end-to-end neural network architecture.",
  intro:
    "Ongoing notes on how the L03 (marketed in China as the Mona L03) is landing in the real world — reception, rollout news, how specs shift by market, and what's still unconfirmed. Compiled from public reporting; not affiliated with Xpeng. Curb weight, drive modes and towing figures are now confirmed against the official English L03 user manual (vehicle system V6.3.2).",

  sentiment: {
    headline:
      'Reception has been strong on price and order volume, especially in Europe where the L03 undercuts the Tesla Model Y.',
    points: [
      {
        label: 'L03 monthly deliveries (Sep 2026)',
        value: '10,000+',
        note: 'First month above 10,000 — still China-only; overseas L03 deliveries only begin Q4 2026. The official MONA account put September L03 deliveries above 14,000 on 2 Oct — higher than the results-PR implication; China-only, single-source.',
      },
      {
        label: 'European orders (by 11 Oct 2026)',
        value: '12,136',
        note: 'Xpeng CEO He Xiaopeng, at a Paris media event — in under three months since the July launch. European customer deliveries had still not begun at that point.',
      },

      {
        label: 'China orders',
        value: '50,000+',
        note: 'Non-cancellable pre-orders reported by dealers within weeks of the July 16 launch',
      },
      {
        label: 'Germany launch-day orders',
        value: '46,000',
        note: 'Firm orders in the first hour at the Munich global-launch event',
      },
      {
        label: '2026/2027 delivery forecast',
        value: '~15k/mo → ~150k/yr',
        note: "Deutsche Bank estimate: ~15,000 monthly deliveries in 2026, ramping toward ~150,000 for full-year 2027",
      },
      {
        label: 'Price position vs. Model Y',
        value: 'Up to $10,000 cheaper',
        note: 'European pricing undercuts Tesla Model Y equivalents (Electrek)',
      },
    ] satisfies SentimentPoint[],
  },

  news: [
    {
      date: '21 Nov 2026',
      headline: 'Dutch registrations climb to eighteen L03s — six in the past week',
      summary:
        "RDW registration data (last checked 20 November) counts 18 L03s on Dutch plates since first registrations began on 30 October, six of them added in the preceding seven days — a clear step up from the six cars logged on 4 November. With NL customer deliveries still unannounced, the register reads as press, demonstrator and dealer stock arriving ahead of retail handover. Counts come from EVStats/Kentekenradar views of the RDW register and move daily.",
      source: 'EVStats.nl / Kentekenradar (RDW)',
      url: 'https://evstats.nl/brands/xpeng/models/l03',
    },
    {
      date: '19 Nov 2026',
      headline: '25 Nov AI Day — first public demo of a new VLA capability, media drives with no safety operator',
      summary:
        "XPeng has scheduled an AI Day for 25 November at which it says it will publicly demonstrate a new VLA capability, with media test drives run with no safety operator in the driver's seat, plus a live IRON interaction. Reported via xpev.net from Yu Tao's Weibo posts of 10-16 November. It concerns the same VLA 2.0 stack the L03 Ultra is specified to get, but it is an announcement of a future event rather than an L03 launch, delivery, price or approval milestone - and a manufacturer demonstration is not evidence of a production approval. European VLA 2.0 activation remains guided for Q1 2027.",
      source: 'xpev.net (Yu Tao, Weibo)',
      url: 'https://xpev.net/china/2026-11-19-cn-ai-day-live-iron-turing/',
    },
    {
      date: '18 Nov 2026',
      headline: 'Germany — Handelsblatt drives the L03 PowerX (EREV) in Cascais; >1,000 km combined claimed',
      summary:
        "Handelsblatt published a first drive of the L03 PowerX range-extender in Cascais on 18 Nov, framing it as XPeng's answer to range anxiety: a REEV with a claimed combined range above 1,000 km, sitting alongside the BEV line XPeng already sells in Germany from \u20ac35,600. The PowerX price is not stated in the freely readable part of the piece (the article is partly behind a paywall), so use the German PowerX figure already documented on this page rather than inferring one from it. A mainstream German business daily reviewing the car is the notable part; no new NL pricing or timing.",
      source: 'Handelsblatt (DE)',
      url: 'https://www.handelsblatt.com/mobilitaet/motor/l03-powerx-mit-diesem-elektroauto-will-xpeng-die-reichweitenangst-besiegen/100270439.html',
    },
    {
      date: '18 Nov 2026',
      headline: 'Egypt — L03 REEV "arriving within days" via exclusive distributor Raya Auto',
      summary:
        "Egyptian outlets reported on 18 Nov that the L03 REEV is due to arrive \"within days\" through exclusive local distributor Raya Auto, which would make it XPeng's tenth model in the market; pricing is to be announced at the reveal. Specs restated in the coverage (178 kW motor, 37.2 kWh pack, 215 km EV-only, 1,017 km combined, 6.8 s 0-100) match the PowerX figures tracked elsewhere. Regional/aggregator-tier reporting with no price yet - no read-through for European or Dutch pricing and timing.",
      source: 'Masrawy / InstaDrive EG',
      url: 'https://www.masrawy.com/autos/autos_news/details/2026/11/18/3080706/',
    },
    {
      date: '17 Nov 2026',
      headline: 'Investor call: 2027 overseas volume to at least double; L03 has booked "less than a full quarter" of deliveries',
      summary:
        "On the 17 Nov investor call XPeng guided 2027 overseas volume to at least double year-on-year and said NGP on VLA 2.0 would reach Europe next year — consistent with the Q1 2027 EU rollout already tracked. Brian Gu cautioned that the L03 has contributed \"less than a full quarter of deliveries this year\", a reminder that current overseas order noise is not yet a full-year run-rate. Same-day Q3 results (electrive): revenue above \u20ac3bn on 118,390 deliveries, with Q4 guidance of 169,000-174,000 units. Company-level guidance; no new NL pricing or timing.",
      source: 'EVConduit / electrive / xpeng.guru',
      url: 'https://evconduit.com/',
    },
    {
      date: '16 Nov 2026',
      headline: 'Brian Gu at UK launch: NGP used for "over half" of Chinese owners\' driving; Australia NGP targeted 2027',
      summary:
        "Speaking at the UK launch, Brian Gu said XPeng owners in China use the NGP driver-assistance system for over half of their driving distance — no measurement period or fleet scope was given, so treat it as a headline adoption claim rather than an audited metric. The same briefing put Australia's NGP rollout at 2027, tied to the L03 AWD Performance Ultra (A$53,900, in dealers from December), and restated VLA 2.0's 30-second context / 6-second prediction window. XPeng's Grimaldi was explicit that this is not autonomy: \"So it's not full autonomous driving.\" NGP on the L03 remains a Level 2+ system.",
      source: 'The Daily Car News',
      url: 'https://thedailycar.news/story/2026-11-16-xpeng-says-chinese-drivers-use-its-ngp-assistance-system-for-over-half-t--5c49ad7c',
    },
    {
      date: '16 Nov 2026',
      headline: 'Germany — XPeng expects only ~5% of L03 buyers to take the PowerX range-extender',
      summary:
        "24auto.de ran the Cascais first drive as a \"PowerX Fahrbericht\" on 16 Nov — the same SP-X syndicated copy already carried by other German titles, so not new reporting. The one new datapoint is a market expectation: XPeng reckons only about 5% of German L03 buyers will choose the PowerX EREV, leaving the BEV ladder (from \u20ac35,600 in Germany) as the volume proposition. Consistent with the PowerX being a mainstream-priced choice only in Belgium, and absent from the Dutch configurator.",
      source: '24auto.de (SP-X syndication)',
      url: 'https://www.24auto.de/',
    },
    {
      date: '13 Nov 2026',
      headline: 'Brian Gu: UK government talks, open to a local factory, "two or three years" to the premium UK goal',
      summary:
        "XPeng's vice-chairman and president Brian Gu told The Independent (13 Nov) that the company has held talks with the UK government and is open to building cars in the UK or Europe — \"we invest where customers need it\" — while putting a \"two or three years\" timescale on its goal of becoming the UK's No.1 premium EV brand. On the former UK distributor he said, \"I don't think they were doing enough.\" Intent and positioning rather than a commitment: no factory location, timeline or investment figure was given, and UK L03 deliveries remain an import proposition guided for 2027.",
      source: 'The Independent (via xpev.net)',
      url: 'https://xpev.net/global/2026-11-13-gb-gu-government-talks/',
    },
    {
      date: '13 Nov 2026',
      headline: 'Context — G9L lands in NL; Germany and Israel each top 1,000 October registrations',
      summary:
        "EVStats' launch watch shows the G9L — the L03's larger stablemate — newly registering in the Netherlands from 10 November, 17 cars in its first week. Separately, XPulse reports Germany and Israel each passed 1,000 XPeng registrations in October, the first month two markets did so at once. Brand- and sibling-level rollout context rather than an L03 datapoint, logged because the G9L shares the L03's showroom and European ramp.",
      source: 'EVStats.nl / XPulse (via xpev.net)',
      url: 'https://evstats.nl/brands/xpeng',
    },
    {
      date: '12 Nov 2026',
      headline: 'Czechia — L03 and G9L debut at e-Salon Prague; L03 orders open, deliveries mid-November',
      summary:
        "XPeng debuted the L03 and G9L at e-Salon in Prague and opened L03 orders in Czechia, with local customer deliveries due mid-November 2026. XPeng representative Petr Lechtý confirmed NGP on VLA 2.0 is set to reach Europe in Q1 2027. Reported by CarNewsChina (12 Nov) and recut by ANTARA (14 Nov) — a new EU market for the L03, with no read-through for Dutch pricing or timing.",
      source: 'CarNewsChina / ANTARA',
      url: 'https://carnewschina.com/',
    },
    {
      date: '12 Nov 2026',
      headline: 'Singapore launch — L03 on sale, 500+ sold since Car Expo debut',
      summary:
        "XPeng launched the L03 in Singapore on 11-12 November, reporting more than 500 units taken in the three weeks since its Car Expo 2026 debut. The RWD Plus Long Range is priced from S$202,999 with a Cat-A-friendly 99 kW / 280 Nm detune (market-specific — NL/EU cars stay at 180 kW), a 71.2 kWh LFP pack, 520 km WLTP, 10-80% in about 20 minutes, a 539 L boot and 102 L frunk. An AWD Ultra with the Turing chip (69 L frunk) is slated for 'later this year', price to be announced. A new right-hand-drive market for the L03 — no read-through for Dutch pricing or timing.",
      source: 'Motorist SG / Alvinology / Tech Edition',
      url: 'https://xpev.net/latest/',
    },
    {
      date: '11 Nov 2026',
      headline: 'New Zealand — first physical L03s reach dealers',
      summary:
        "The first physical L03s have arrived in New Zealand, seen in a Christchurch dealer yard on 10-11 November — the first physical cars in Australia or New Zealand. NZ pricing stands at NZ$49,990 (RWD Standard Range) / NZ$54,990 (Long Range) / NZ$64,990 (AWD Performance Ultra), with the PowerX range-extender at NZ$49,990. Updates the 23 Sep launch entry, which had first arrivals pencilled in for November pending ADR approval.",
      source: 'Auto Trader NZ',
      url: 'https://xpev.net/latest/',
    },
    {
      date: '11 Nov 2026',
      headline: 'China — MONA L03 line now building 1,200 cars a day',
      summary:
        "Jiang Wen, general manager of the MONA portfolio, said on 11 November that the L03 line is running at 1,200 cars per day — the concrete output figure behind the earlier double-shift ramp and the easing Chinese wait times. China production context; no EU/NL read-through.",
      source: 'xpev.net (Jiang Wen)',
      url: 'https://xpev.net/china/2026-11-11-cn-l03-1200-daily-output/',
    },
    {
      date: '11 Nov 2026',
      headline: 'Philippines — L03 BEV and REEV at Auto Focus test-drive festival, 11-15 Nov',
      summary:
        "XPeng is offering test drives of the X9, the L03 BEV and the L03 REEV at the Auto Focus Pre-Christmas Test Drive Festival at SM Mall of Asia, Manila, 11-15 November — a consumer-facing drive event now that the L03 has been on sale there since 25 September. No new pricing or spec.",
      source: 'AutoIndustriya',
      url: 'https://xpev.net/latest/',
    },
    {
      date: '11 Nov 2026',
      headline: 'Thailand — distributor targets 2,000+ Q4 L03 deliveries; G9L launched',
      summary:
        "MGC-ASIA, XPeng's Thai distributor, expects more than 2,000 L03 deliveries in Q4 2026. Separately the G9L launched in Thailand on 11 November at THB 2,399,000 (X Mobility), and Indonesia also received the G9L and the X9 AWD the same day. Distributor guidance for an existing market — no read-through for Europe.",
      source: 'xpev.net / Autolife Thailand / detikOto',
      url: 'https://xpev.net/latest/',
    },
    {
      date: '9 Nov 2026',
      headline: 'He Xiaopeng: aims to be first Chinese brand with European assisted driving; H1 2027 target',
      summary:
        "He Xiaopeng said on 9 November that XPeng aims to be the first Chinese brand to launch assisted driving in Europe, targeting regulatory approval in H1 2027 and claiming German-road adaptation needs 'only limited localised training data'. Vice-president Yu Tao echoed the near-zero extra-data line, while development chief Liu Xianming conceded not every European scenario is solved. All are manufacturer claims; no regulator has commented, and the German KBA route remains assumed, not a confirmed filing. Reaffirms the H1 2027 target already tracked, adding only the 'first Chinese brand' framing.",
      source: 'hexun / Ifeng / timesauto / DE coverage',
      url: 'https://xpev.net/latest/',
    },
    {
      date: '11 Nov 2026',
      headline: 'NL in-window: XPeng at Fleet Expo, Jaarbeurs Utrecht, 11-12 Nov - L03 on the stand',
      summary:
        "XPeng Benelux is exhibiting the L03 (alongside the G9L) at Fleet Expo in Utrecht's Jaarbeurs on 11-12 November 2026, per its LinkedIn announcement relayed by xpev.net. A fleet-channel appearance in the home market rather than a retail or delivery milestone - no new NL pricing or delivery-start news attached.",
      source: 'XPeng Benelux (LinkedIn) / xpev.net',
      url: 'https://xpev.net/upcoming/',
    },
    {
      date: '11 Nov 2026',
      headline: 'China retail data: 16,563 domestic L03 plus 4,074 exports in October',
      summary:
        "XPulse's 11 November retail read puts October at 16,563 L03 in China plus 4,074 exports - 20,637 in total, which reconciles with XPeng's own 'more than 20,000' global October L03 figure (the official line counted global volume, not domestic). It also reports China wait times easing to 14-19 weeks for the BEV and 10-15 for the REEV, down from the 16-21 / 11-16 weeks quoted in late October: a backlog-cooling signal after the double-shift ramp.",
      source: 'XPulse (CN retail data)',
      url: 'https://xpev.net/china/',
    },
    {
      date: '13 Nov 2026',
      headline: 'UK — full L03 price ladder published: from £34,990 (PowerX) / £35,990 (EV Long Range)',
      summary:
        "UK pricing is now published, superseding the 12 Nov entry's 'price still unconfirmed' note — the £33k–£40k trade figures it flagged as analyst guesses were in the right range but not the official ladder. Official figures: Long Range £35,990, AWD £39,990, Ultra £40,990, with the PowerX range-extender at £34,990. Battery/range splits are 58.2 kWh / 276 mi and 71.1 kWh / 323 mi, with DC charging at 193 kW and 236 kW respectively. Reported by AM-online and Fleet News (13 Nov) from the UK launch event, where deliveries were confirmed for 2027. A 14 Nov GlobalChinaEV recut, working from the same release, instead quotes a £32,990 starting figure and an SR trim; the official ladder above lists none, so treat the exact base UK price as contested.",
      source: 'AM-online (UK) / Fleet News (UK)',
      url: 'https://xpev.net/global/united-kingdom/',
    },
    {
      date: '9 Nov 2026',
      headline: 'Liu Xianming: ~50% of China mileage on VLA; EU approval hoped Q1-Q2 2027',
      summary:
        "In a 9 November podcast, XPeng's head of general intelligence Dr Xianming Liu put the share of China mileage driven by VLA-equipped cars at 50.4%, hoped for European VLA 2.0 approval around Q1-Q2 2027, and suggested the robotaxi beta is 'a couple of quarters' out. Transcript via machine transcription (ASR), so quote only loosely; the EU timing is a hope, not an approval, and is slightly later than the H1 2027 target already tracked.",
      source: 'Dr. Xianming Liu podcast (ASR transcript)',
      url: 'https://xpev.net/',
    },
    {
      date: '5 Nov 2026',
      headline: 'Spain: PowerX first, BEV and Ultra into 2027 - Graz capacity cited',
      summary:
        "Spanish coverage (testcoches / russpain, 22 Oct-5 Nov) adds detail to the Spanish order book: the L03 PowerX Long Range only, from EUR 37,500, arrives first with deliveries from December 2026, while the fully-electric and Ultra versions slip to 2027. The stated reason is Magna Steyr's Graz capacity, so L03 units continue to ship from Guangzhou. Explains the EU supply split rather than adding a new price - Spain's PowerX-first timing was already covered in the 15 Oct entry.",
      source: 'testcoches / russpain (ES)',
      url: 'https://russpain.com/news/xpeng-opens-spain-orders-for-l03-range-extender-suv-108118/',
    },
    {
      date: '5 Nov 2026',
      headline: 'Italy — official configurator lists five versions; PowerX deliveries reported first',
      summary:
        "Xpeng Italia's own site now lists the L03 in five versions — four BEV (RWD Standard Range, RWD Long Range, RWD Long Range Ultra, AWD Performance Ultra) plus one PowerX REEV, the Long Range — at \u20ac34,990 / \u20ac37,990 / \u20ac42,990 / \u20ac46,990, with the PowerX at \u20ac37,990. On 5 Nov motor1.it reported that PowerX deliveries are expected Nov\u2013Dec 2026, ahead of the BEVs, and that the REEV reuses the 37.2 kWh LFP pack, 215 km EV-only, ~1,000 km combined, 178 kW (242 hp) rear motor and 1.5 turbo petrol generator. PRICING IS CONTESTED: motor1 quotes \u20ac38,970 and \u20ac43,970 for two PowerX versions (contradicting the official site's single \u20ac37,990 PowerX and its own stated 'five versions'), and Quattroruote's 3 Aug ladder (from \u20ac35,970, PowerX \u20ac38,970) differs again from the official \u20ac34,990 start. Treat the exact Italian ladder as unresolved; the existence of the PowerX-first delivery order is the firm new element. Autotorino (2 Nov) separately says REEV by end-2026 and first BEV deliveries spring 2027.",
      source: 'xpengitalia.it / motor1.it (IT) / Quattroruote',
      url: 'https://it.motor1.com/news/814398/xpeng-l03-ibrido-2026-prezzi/',
    },
    {
      date: '4 Nov 2026',
      headline: 'Dutch registrations reach six, five of them first registrations since 30 October',
      summary:
        'EVStats (RDW data to 6 Nov 2026) and Kentekenradar now both count six L03s on Dutch plates: five first registrations in 2026 — two on 30 October, two on 3 November and one on 4 November — plus one earlier plate, catalogue prices €47,667–€48,867, none imported. EVStats ranks the model #296 all-time and #124 this month of 673 NL EV models. Five registrations in the last seven days points to press, demonstrator and early dealer cars rather than retail deliveries, but the RDW register confirms the L03 is now landing on Dutch plates at a steady pace. Supersedes the earlier 31 October count of six with only two 2026 first registrations. Refreshed 14 Nov: still six, latest registration 09/11/2026, unchanged; Kentekenradar also lists NDV-50-G with no date. Colour split 3 black / 2 purple / 1 white.',
      source: 'EVStats.nl / Kentekenradar (RDW)',
      url: 'https://evstats.nl/brands/xpeng/models/l03',
    },
    {
      date: '2 Nov 2026',
      headline: 'Official: L03 clears 20,000 October deliveries — about 40% of XPeng\'s record month',
      summary:
        "XPeng's official October figures put L03 deliveries above 20,000, roughly 40% of the record 50,237 brand total — the third consecutive monthly increase, and the L03-specific number the 1 November release left out, now published rather than forecast. Both figures are stated as minimums ('more than'), so the exact split awaits the CPCA per-model data in mid-November. It confirms He Xiaopeng's 29 October forecast of more than 20,000 rather than replacing it, and is firm evidence the L03, not the older G6/G9 line, is carrying the brand's growth.",
      source: 'eletric-vehicles.com / Autohome (XPeng Weibo)',
      url: 'https://eletric-vehicles.com/xpeng/xpengs-l03-delivers-over-20000-units-in-october-40-of-brand-sales/',
    },
    {
      date: '1 Nov 2026',
      headline: 'October deliveries hit a record 50,237 — XPeng\'s first month above 50,000',
      summary:
        "XPeng delivered 50,237 vehicles in October 2026, its highest monthly total ever and the first month above 50,000 — up 21.8% on September and 19.6% on October 2025, per CnEVPost's arithmetic on the official release. Overseas deliveries reached a record 13,326 (+166% year-on-year). The release gives no L03-specific figure; at the L05 launch on 29 October He Xiaopeng forecast more than 20,000 L03 deliveries in October globally and separately more than 15,000 in China alone. The CPCA per-model split follows in mid-November.",
      source: 'XPeng Inc. / CnEVPost',
      url: 'https://cnevpost.com/2026/11/01/xpeng-deliveries-oct-2026/',
    },
    {
      date: '30 Oct 2026',
      headline: 'L05 European premiere set for the Brussels Motor Show, 8–17 Jan 2027',
      summary:
        "XPeng will present the European L05 at the Brussels Motor Show from 8 to 17 January 2027, where it plans to give specifications, powertrains, driver-assistance features, prices and the start of sales, XPeng Germany and XPeng Denmark said on 30 October. The five-seat family SUV, sold in China as the MONA L05 from RMB139,800, went on sale there on 29 October and sits above the L03. A read-through for the L03's sibling and XPeng's 2027 European line-up, not a change to L03 pricing or timing.",
      source: 'XPulse / xpeng.guru / Handelsblatt (DE)',
      url: 'https://xpev.net/global/2026-10-30-l05-europe-brussels-premiere/',
    },
    {
      date: '30 Oct 2026',
      headline: 'Robotaxi rollout to Europe and Asia targeted for 2027',
      summary:
        "XPeng plans to bring its Robotaxi business to European and Asian markets in 2027, Economic Digest reported on 30 October, citing Alex Tang, head of XPeng's International Development and Service Center, speaking in Hong Kong. It builds on Brian Gu's 9 October statement to CNA that XPeng hoped to begin pilot testing in selected overseas cities in 2027, without naming them. Context for the same VLA 2.0 stack the L03 uses; no L03-specific change.",
      source: 'XPulse (Economic Digest)',
      url: 'https://xpev.net/global/2026-10-30-robotaxi-europe-asia-plan/',
    },
    {
      date: '29 Oct 2026',
      headline: 'EU driver-assist approval: Germany\'s KBA route, under UN R171 — nothing filed with Flanders',
      summary:
        "Answering the Flemish Parliament on 29 October, mobility minister Annick De Ridder said XPeng appears to have chosen certification through Germany's Kraftfahrt-Bundesamt, assumed to be under UN Regulation No. 171 (DCAS) — an application may already be lodged there. She confirmed no official application has reached Flanders' Homologation cell, and that no further contact has followed XPeng's pre-summer briefing under the CCAM Proving Region project. The clearest official signal yet on how XPeng plans to get NGP/VLA 2.0 approved in Europe; approval remains a target, not granted status.",
      source: 'Vlaams Parlement (BE)',
      url: 'https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/2083425/verslag/2087696',
    },
    {
      date: '28 Oct 2026',
      headline: 'L03 demand still outruns supply — 16–21 week wait for the BEV',
      summary:
        "Three months after the 16 July launch, daily new L03 orders still exceed daily deliveries, XPeng Group vice-president Yu Tao wrote on 28 October. The Chinese order page quoted 16–21 weeks for a battery-electric L03 through the second half of October (11–16 weeks for the range-extender), essentially unchanged all month — so a car locked at the end of October would be due in February or March 2027. Chip and production bottlenecks were the original cause; output has since moved to two shifts. Explains why the L03 is build-limited rather than demand-limited going into Q4.",
      source: 'XPulse (Yu Tao, Weibo)',
      url: 'https://xpev.net/china/2026-10-28-cn-l03-orders-outpace-deliveries/',
    },
    {
      date: '25 Oct 2026',
      headline: 'VLA 2.0 European approval targeted for H1 2027, under UN R171',
      summary:
        "XPeng is aiming for European approval of VLA 2.0 in the first half of 2027, sought under UN Regulation 171 on Driver Control Assistance Systems; the L03 Ultra lists NGP with VLA 2.0 as planned for Q1 2027, but a listed date is not an approval. XPeng says it has run local acceptance testing in Germany and plans further model training in the Netherlands, France and Australia. The 50.44% share of kilometres driven by VLA-equipped cars in China is XPeng's own unrepeated figure. Sets the timing behind the L03's headline AI feature.",
      source: 'xpeng.guru',
      url: 'https://xpeng.guru/article/vla/',
    },
    {
      date: '24 Oct 2026',
      headline: 'Dutch first-ride piece maps what the L03 offers NL buyers',
      summary:
        "MijnElektrischeAuto.nl ran a Dutch-language first-ride piece on 24 October covering the four trims, the 367-litre boot (89-litre frunk on RWD, 44 on AWD), LFP batteries and the 10–80% charge in about 20 minutes. It recommends the Long Range for Dutch buyers and flags the dealer/service network as the thing to check before ordering. A useful NL-market read rather than a new data point; it sources its specs from Electrive's 22 October drive.",
      source: 'MijnElektrischeAuto.nl (NL)',
      url: 'https://mijnelektrischeauto.nl/xpeng-l03-eerste-rit-uitvoeringen-bereik-nederland/',
    },
    {
      date: '20 Oct 2026',
      headline: 'UK: L03 to appear at NEC Birmingham on 11 November, still due 2027',
      summary:
        "XPeng will display the L03 alongside the G6 and X9 at Automotive Management Live at Birmingham's NEC on 11 November 2026, AM-online reported on 20 October — a dealer-facing trade show, with the car still described as due to reach the UK in 2027. That reconciles the separate coverage that read the November date as a UK showing: it is an exhibition, not a market launch. UK price and spec remain unconfirmed; deliveries 2027.",
      source: 'AM-online (UK)',
      url: 'https://www.am-online.com/news/xpeng-to-showcase-three-models-at-automotive-management-live',
    },
    {
      date: '29 Oct 2026',
      headline: 'Bulgaria launch — L03 debuts at XPENG’s first Sofia showroom, from €36,990',
      summary:
        'XPENG launched the L03 in Bulgaria on 29 Oct 2026 at its first Sofia showroom — its fifth model in the market alongside the G6, G9 and P7+. BEV ladder: RWD Standard Range Plus €36,990, Long Range Plus €39,990, Long Range Ultra €44,990, AWD Ultra €48,490; PowerX (REEV) Plus €39,490 / Ultra €42,990. NGP on VLA 2.0 is planned for Q1 2027, consistent with the wider European timeline. A new EU market with its own price ladder; single-source regional reporting, and no read-through for NL pricing or timing.',
      source: 'auto.dir.bg / fakti.bg (BG)',
      url: 'https://auto.dir.bg/novini/elektricheski-suv-coupe-debyutira-v-balgariya-na-tseni-ot-36-990-evro',
    },
    {
      date: '28 Oct 2026',
      headline: 'Colombia launch — L03 in both BEV and PowerX range-extender form',
      summary:
        "Xpeng launched the L03 in Colombia on 28 Oct 2026, offering both the fully-electric version and the PowerX range-extender, each listed at COP 115 million. It is the first Latin American market entry tracked for the L03 and adds another country to the rollout map alongside Thailand, the Philippines, Pakistan, Australia and New Zealand, but it carries no read-through for European or Dutch pricing and timing — single-source, regional reporting.",
      source: 'ZhongAuto',
      url: 'https://zhongauto.com/news/xpeng-l03-launches-in-colombia-with-ev-and-range-extender-options',
    },
    {
      date: '26 Oct 2026',
      headline: 'Australia/NZ — XPeng grows dealer and service network ahead of L03',
      summary:
        "XPeng is expanding its Australian dealer and service footprint to 66 sites by end-December 2026, plus 7 in New Zealand, ahead of the L03 (and G9L) arriving there. The L03 is listed from A$41,900 / NZ$49,990 with first customer deliveries due before the end of 2026 (CarSauce, 26 Oct; The Driven, 27 Oct). Outside the EU/NL focus - no read-through for European pricing or timing - but clear evidence the L03 rollout extends well beyond China and Europe.",
      source: 'The Driven / CarSauce',
      url: 'https://thedriven.io/2026/10/27/xpeng-expands-dealer-and-service-network-across-australia-and-new-zealand-ahead-of-new-electric-models/',
    },
    {
      date: '21 Oct 2026',
      headline: 'Denmark — Google Maps/Play "not planned at present" for pre-L03 models',
      summary:
        "XPENG Denmark indicates the native Google Maps / Google Play integration is 'not planned at present' for its pre-L03 models — i.e. the existing G6/G9/P7+ line — clarifying that the Google Play deal announced 15 Oct (see that entry) is a going-forward cockpit integration rather than a retrofit for cars already sold. The L03 itself is unaffected (it ships the XOS 6 + Google Maps cockpit), but it sets expectations for existing owners in Denmark.",
      source: 'xpeng.guru',
      url: 'https://xpeng.guru/news/xpeng-google-maps-existing-models/',
    },
    {
      date: '19 Oct 2026',
      headline: 'Context — an L05 among ~2,000 XPengs in a Guangzhou→Europe shipment',
      summary:
        "A shipment of roughly 2,000 XPeng vehicles left Guangzhou for Europe including an L05 — the L03's larger Mona-series sibling. Context only: it is an L05, not an L03, but it confirms the Mona family is expanding into European logistics ahead of the L03 delivery ramp.",
      source: 'xpev.net',
      url: 'https://xpev.net/global/updates/',
    },
    {
      date: '20 Oct 2026',
      headline: 'European L03 customer deliveries have begun — first car handed over in Paris',
      summary:
        "Xpeng CEO He Xiaopeng personally handed the first European-market L03 to a French customer in Paris on 13 Oct, announced 20 Oct — Europe moving past dealer stock into actual customer handover, and superseding the 11 Oct 'deliveries still not started' line. Corroborated across CnEVPost, XPulse and elbilradar.com; no new specs or pricing. Spain is the exception on timing (see the 15 Oct entry — REEV only from December, fully-electric and Ultra into 2027), and the NL market still has no delivery-start news.",
      source: 'CnEVPost / XPulse / elbilradar.com',
      url: 'https://cnevpost.com/2026/10/20/xpeng-starts-mona-l03-deliveries-europe/',
    },
    {
      date: '20 Oct 2026',
      headline: 'Portugal — L03 pre-reservations open, EREV from €32,700 +VAT',
      summary:
        "Portugal opened L03 pre-reservations (€250 deposit), with the EREV listed from €32,700 +VAT on Caetano's page and from €28,812 +VAT on a Grupo Filinto Mota campaign (14–31 Oct); the two dealer pages do not explain the gap and neither is independent. Only the EREV is confirmed for Portugal so far — the fully-electric version's timing is unconfirmed, with outlets split between late 2026 and early 2027 — and there is no official Xpeng Portugal order or delivery date.",
      source: 'eletrificados.pt (PT)',
      url: 'https://eletrificados.pt/noticias/o-xpeng-l03-ja-tem-pre-reserva-em-portugal-desde-32-700-euros-mais-iva-com-autonomia-combinada-ate-1-000-km',
    },
    {
      date: '20 Oct 2026',
      headline: 'MONA-series cumulative deliveries pass 350,000',
      summary:
        "Xpeng's MONA line — the L03 and its M03 sibling — has passed 350,000 cumulative deliveries since launch, with the M03 the best-selling BEV sedan in the 100,000–200,000 RMB band for 24 straight months. China-only, no direct EU/NL read-through.",
      source: 'Gasgoo / IT Home',
      url: 'https://autonews.gasgoo.com/articles/ev/xpeng-mona-series-cumulative-deliveries-top-350000-units-2111348975919054849',
    },
    {
      date: '18 Oct 2026',
      headline: "Stuff.tv takes a passenger-seat NGP ride through Paris — rates it a match for Tesla FSD",
      summary:
        "Rob Clymo rides in an L03 running NGP/VLA 2.0 through Paris traffic at the motor show, driven by an Xpeng engineer — he had previously tried NGP in China. Roughly half an hour of semi-anarchic Paris streets with no interventions or jolts; he calls the system's composure impressive and rates it at least a match for Tesla's FSD (Tesla Assisted Driving). Ride-along impressions, not an extended road test — no new specs.",
      source: 'Stuff.tv',
      url: 'https://www.stuff.tv/features/i-took-the-xpeng-l03-on-a-tour-of-paris-and-it-was-a-stress-free-first-drive-heres-why/',
    },
    {
      date: '16 Oct 2026',
      headline: "Turing AI chips hit the accelerator for the XPeng L03",
      summary:
        "Computer Weekly covers XPeng's in-house Turing AI chips shipping in the production L03, with the Ultra trim running three of them for 2,250 TOPS; it also restates the 0.228 drag coefficient, the WLTP figures (520 km BEV, 1,000+ km EREV) and the NGP/VLA 2.0 stack. A mainstream enterprise-tech outlet picking up the L03's in-house-silicon angle rather than a new spec.",
      source: 'Computer Weekly',
      url: 'https://www.computerweekly.com/news/366652292/Turing-AI-chips-hit-accelerator-for-XPENG-L03',
    },
    {
      date: '15 Oct 2026',
      headline: 'XPENG brings Google Play to its AI cockpits from early 2027',
      summary:
        "XPENG announced a native Google Play integration for its Android Automotive-based cockpits, going live in early 2027 — hundreds of car-optimised apps from 100+ countries alongside its multilingual voice assistant. It extends the existing Google Maps Auto SDK deal; XPENG has not named which models or markets get it (the Danish L03 configurator still lists its own 'XPENG App Store' as of 15 Oct). Not L03-specific, but directly relevant to the L03's XOS 6 + Google Maps infotainment.",
      source: 'XPENG Newsroom / zecar.com / xpeng.guru',
      url: 'https://www.xpeng.com/pressroom/news/01a1446eef56a12024aa8a02829e01ed',
    },
    {
      date: '15 Oct 2026',
      headline: 'Spain opens L03 PowerX (range-extender) orders — first deliveries December',
      summary:
        "XPENG's Spanish arm opened orders for the L03 PowerX Long Range on 15 Oct, with first deliveries due December 2026. REEV drivetrain: a 178 kW rear motor plus a 1.5 L petrol generator, 215 km WLTP EV-only range and 1,017 km combined; priced from €37,500 (reported with campaigns/subsidies, so possibly not undiscounted list) carrying the DGT 'CERO' label. Fully-electric and Ultra trims follow in 2027. Secondary/aggregator-tier sourcing derived from Spanish reports, not a primary XPENG release — treat the figures as provisional pending a primary cross-check.",
      source: 'russpain.com (ES)',
      url: 'https://russpain.com/news/xpeng-opens-spain-orders-for-l03-range-extender-suv-108118/',
    },
    {
      date: '15 Oct 2026',
      headline: 'XPeng says autonomous tech "ready", awaiting EU approval — reconfirms NL parts warehouse',
      summary:
        "At a Paris event, XPeng's Alex Tang (head of International Development & Services) said the autonomous-driving system is 'ready… the car is ready', with a hoped-for introduction early next year if regulators approve. The same report reconfirms 300+ dealerships across 30+ European markets and a parts warehouse in the Netherlands with a 48-hour delivery commitment. Largely a restatement of the known Q1-2027 EU activation plan; the fresh quote and the NL parts-warehouse detail are the new elements.",
      source: 'CGTN (EU)',
      url: 'https://newseu.cgtn.com/news/2026-10-15/Chinese-car-companies-building-networks-in-Europe-1RgtKc4v8uk/p.html',
    },
    {
      date: '12 Oct 2026',
      headline: 'Pakistan launch — L03 REEV and BEV Long Range, deliveries expected November',
      summary:
        "Xpeng launched the L03 in Pakistan on 12 Oct 2026 via local partner Tesla Industries, in two trims: the REEV at Rs 11.5M and the BEV Long Range at Rs 12.2M — both up from the July booking-stage prices (+Rs 800k REEV, +Rs 500k BEV). Deliveries are expected around November 2026, though the timeline may slip. Single-source, low-tier/aggregator reporting, so treat the figures as provisional.",
      source: 'propaknews.com (PK)',
      url: 'https://propaknews.com/news/xpeng-l03-launched-pakistan-price-range/',
    },
    {
      date: '11 Oct 2026',
      headline: 'L03 passes 12,000 European orders — deliveries had not yet started',
      summary:
        "At a Paris media event, Xpeng CEO He Xiaopeng said the L03 has drawn 12,136 orders in Europe in under three months since the July launch — and confirmed European customer deliveries have NOT yet begun (Xpeng's German arm had said on 2 Oct the car reaches dealers 'this month'; a 30 Sep Xpeng statement said it was 'preparing to begin its first deliveries'). Dealer stock arriving (see the 3 Oct France entry) was not yet customer handover. SUPERSEDED 20 Oct: customer deliveries have since begun (see the 20 Oct entry).",
      source: 'eletric-vehicles.com',
      url: 'https://eletric-vehicles.com/xpeng/xpeng-says-l03-suv-has-drawn-over-12000-orders-in-europe-since-july-launch/',
    },
    {
      date: '11 Oct 2026',
      headline: 'Paris event — new NGP/VLA 2.0 claims (30s memory, 6s look-ahead, 20x safety)',
      summary:
        "Same Paris event: Xpeng says its 'Physical World Foundation Model' gives NGP 30 seconds of memory and 6 seconds of look-ahead simulation, and that VLA v2 delivers a claimed 20x improvement in 'comprehensive safety'. Marketing claims, not independently verified; European activation of the NGP/VLA 2.0 capability remains guided for Q1 2027.",
      source: 'eletric-vehicles.com',
      url: 'https://eletric-vehicles.com/xpeng/xpeng-says-l03-suv-has-drawn-over-12000-orders-in-europe-since-july-launch/',
    },
    {
      date: '11 Oct 2026',
      headline: 'Per-country NGP re-tuning — ~2 weeks, ~1/10,000th the training data',
      summary:
        "Xpeng's head of general intelligence Liu Xianming says the NGP stack can be re-tuned country-by-country in roughly two weeks using only about 1/10,000th the training-data volume — ahead of the Paris Motor Show. A claim about rollout speed, not a change to the Q1 2027 EU activation timeline.",
      source: 'headliner.nl (Telegraaf/agency)',
      url: 'https://www.headliner.nl/artikelen/xpeng-past-rijassistentiesysteem-europa-fractie-trainingsdata-195300',
    },
    {
      date: '8 Oct 2026',
      headline: 'Germany — L03 AWD Performance (388hp) private-lease deal at €415/month',
      summary:
        "German leasing broker sparneuwagen.de lists the L03 AWD Performance (388hp) on private lease at €415/month over 48 months and 10,000 km/year (Hackerott) — a concrete German private-lease datapoint as the L03 enters the EU delivery phase.",
      source: 'sparneuwagen.de (DE)',
      url: 'https://www.sparneuwagen.de/xpeng-l03-awd-performance-leasing-178023/',
    },
    {
      date: '3 Oct 2026',
      headline: 'France — first L03 deliveries begin, the first concrete EU delivery-phase signal',
      summary:
        "French dealers started receiving L03 stock this week, moving the car from orders (opened 16 Jul) into the delivery phase Xpeng had guided for “early October.” Pricing restated across the range at €34,990 / €37,990 / €42,990 / €46,990. Single-source so far (Macarel), but consistent with Xpeng’s own “first deliveries to European customers” line tied to the Paris Motor Show. France is the first EU market to reach handover; the NL configurator is still unchanged.",
      source: 'Macarel (FR)',
      url: 'https://www.macarel.fr/xpeng-commence-a-livrer-son-l03-en-france-un-suv-electrique-a-partir-de-34-990-euros/',
    },
    {
      date: '2 Oct 2026',
      headline: 'Thailand — L03 priced ฿899,000–1,189,000, first deliveries by end-October',
      summary:
        "Thai pricing now confirmed across three variants at ฿899,000–1,189,000, with first deliveries by end-October 2026 — filling in the price ladder the August launch entry left out.",
      source: 'Lanta News (TH)',
      url: 'https://lanta.news/articles/new-xpeng-l03-899-000',
    },
    {
      date: '2 Oct 2026',
      headline: 'Official MONA account: L03 September deliveries exceeded 14,000',
      summary:
        "The official MONA social account put September L03 deliveries above 14,000 — higher than the 10,000+ implied by XPENG's 1 Oct results release. It also shared order-structure data: roughly 98% of buyers choose Max/Ultra SE trims (per He Xiaopeng), over 95% are VLA 2.0 trims, assisted-driving mileage has passed 700 million km, and one in five trade-ins comes from a BBA (BMW/Benz/Audi) owner. China-only, single-source (Weibo/Sina), with no direct EU/NL read-through.",
      source: 'MONA official (Weibo/Sina)',
      url: 'https://www.sina.cn/weibo/detail/5349579314955715.html',
    },
    {
      date: '2 Oct 2026',
      headline: 'German dealer promo — L03 RWD SR from €34,416 with 6% house discount',
      summary:
        "Dealer-level offer (Gröditzer Autohaus): a 6% house discount puts the L03 RWD Standard Range at €34,416 including transfer, with 0.99% financing (the 0% offer ended end-September), valid to 31 Oct 2026; quoted delivery 6–8 months. A single-dealer promotion, not Xpeng manufacturer pricing.",
      source: 'mydealz (dealer listing)',
      url: 'https://www.mydealz.de/deals/xpeng-l03-mit-6-rabatt-ab-34416-eur-inkl-uberfuhrung-099-finanzierung-forderfahig-2847115',
    },
    {
      date: '1 Oct 2026',
      headline: 'L03 monthly deliveries pass 10,000 for the first time',
      summary:
        "XPENG's September figures show Mona L03 deliveries topping 10,000 in a month for the first time, within total September deliveries of 41,256 (+5% MoM, −0.8% YoY — its best month of 2026) and Q3 deliveries of 118,390 (+15% QoQ). The company says overseas L03 deliveries start in Q4 2026 and guides overseas volumes above 40,000 per quarter.",
      source: 'XPENG / PRNewswire / CnEVPost / eletric-vehicles',
      url: 'https://www.prnewswire.com/news-releases/xpeng-announces-vehicle-delivery-results-for-september-and-third-quarter-2026-302895410.html',
    },
    {
      date: '1 Oct 2026',
      headline: 'Germany — Xpeng signs Emil Frey Deutschland as dealer partner',
      summary:
        "Xpeng signed Emil Frey Deutschland effective 1 Oct 2026, adding Hessengarage (Frankfurt) and Schwabengarage (Pforzheim) and targeting around 110 German sites by year-end, with the L03 arriving \"in a few weeks.\" Context: Xpeng's German registrations for Jan–Aug 2026 were 5,773 (+257.7% YoY) against a 2026 target of about 8,000.",
      source: 'Xpeng Newsroom DE / kfz-betrieb / eletric-vehicles',
      url: 'https://xpeng-newsroom.pr.co/de-DE/272689-xpeng-bildet-handelspartnerschaft-mit-emil-frey-deutschland/',
    },
    {
      date: '30 Sep 2026',
      headline: 'Paris Motor Show — public NGP test-rides, in the official Autonomous Lab alongside Tesla',
      summary:
        "At the Paris Motor Show (12–18 Oct), the L03 will offer public NGP test-rides, and Xpeng and Tesla are the only two automakers in the show's official Autonomous Lab — Xpeng's first large-scale overseas NGP ride experience (Tesla brings six Model 3 on FSD Supervised; Xpeng two L03 on NGP). The G9L global launch and European order book / pricing open on 12 Oct. A 1 Oct XPENG release tied to the same show adds that the L03 \"is preparing to begin its first deliveries to European customers,\" and that XPENG has now passed 60,000 cumulative deliveries in Europe.",
      source: 'XPENG official / Automotive World / eletric-vehicles',
      url: 'https://www.automotiveworld.com/news/xpeng-to-open-g9l-orders-in-europe-at-paris-motor-show/',
    },
    {
      date: '28 Sep 2026',
      headline: 'First back-to-back VLA 2.0 vs. Tesla FSD comparison — in Amsterdam',
      summary:
        "CleanTechnica's Larry Evans rode a Netherlands-spec L03 prototype running XNGP on VLA 2.0 through Amsterdam back-to-back against a Tesla Model 3 on FSD — reported as the first non-XPENG person to make that comparison (session 11 Sep, embargoed until 28 Sep). The Netherlands is the first European country to permit Tesla FSD; VLA 2.0's European public release remains slated for 2027. Part 1 of a series, Part 2 expected.",
      source: 'CleanTechnica',
      url: 'https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/',
    },
    {
      date: '25 Sep 2026',
      headline: 'Philippines launch — six variants across L03 and X9, L03 REEV aimed at the BYD Atto 3',
      summary:
        "Xpeng launched in the Philippines at the SM Mall of Asia Arena, Manila, on 25 Sep 2026, taking the wraps off six variants across the L03 and the X9. L03 pricing: EV Standard Range ₱1,548,000 (~US$24,700, 58.3 kWh / 445 km), L03 REEV ₱1,598,000 (37.2 kWh battery, 215 km EV / 1,017 km combined — positioned to match the BYD Atto 3), EV Long Range ₱1,698,000 (71.1 kWh / 520 km) and EV RWD Long Range Ultra ₱2,058,000 (three Turing AI chips, 2,250 TOPS). Cars run XOS 6.0, with deliveries slated for Q4 2026 from showrooms in Greenhills, Makati, North EDSA and Cebu. This launch supersedes the earlier Q3-2026 entry plan tracked below.",
      source: 'CleanTechnica / ASTIG / GizGuide',
      url: 'https://cleantechnica.com/2026/09/25/xpeng-launches-in-the-philippines-with-six-ev-variants/',
    },
    {
      date: '23 Sep 2026',
      headline: 'L03 launches in Australia & New Zealand — full pricing plus the PowerX range-extender',
      summary:
        "Xpeng revealed L03 pricing for Australia at a Gold Coast launch event: RWD Standard Range A$41,900, RWD Long Range A$46,900, AWD Performance Ultra A$53,900 — with a PowerX Long Range range-extender (EREV) at the same A$41,900 as the base EV. It's the first Xpeng model in Australia to use Kunpeng Range Extender technology, pairing a 37 kWh LFP battery with a 1.5-l petrol engine that acts purely as a generator — the wheels always driven by the electric motor. XNGP on VLA 2.0 (up to 2,250 TOPS across three Turing AI chips) is slated to roll out progressively from 2027. New Zealand mirrors the lineup at NZ$49,990 / NZ$54,990 / NZ$64,990, with the PowerX at NZ$49,990 — undercutting the Tesla Model Y RWD (NZ$67,900) while claiming more range (520 km WLTP vs 466 km). First arrivals expected in November, pending ADR approval.",
      source: 'Carsales / CarExpert / Auto Trader NZ / Paultan (via Drive)',
      url: 'https://www.carsales.com.au/editorial/details/xpeng-l03-launches-with-range-extender-option-153085/',
    },
    {
      date: '22 Sep 2026',
      headline: 'XOS 6.3.0 full rollout — with a distilled Lite VLA 2.0 for the Turing Max',
      summary:
        "Xpeng began fleet-wide rollout of XOS 6.3.0 on 22 Sep, centring on the physical-world foundation model now folding 'time' into its framework — shifting from static 3D spatial recognition to dynamic 4D space-time understanding. A Lite version of VLA 2.0 rolls out simultaneously to the single-Turing-Max model, distilled from the same high-end architecture via learned token compression so the foundation-model capability runs on lower-compute platforms. Chairman He Xiaopeng says the distilled Lite model is in mass production and, in real-world tests, sits in the top tier of domestic L2 systems. New features: nose-in/tail-out parking switching after a spot is chosen, voice-controlled parking exit, and cabin split-screen interaction plus CarPlay.",
      source: 'Gasgoo (Munich)',
      url: 'https://autonews.gasgoo.com/articles/news/xpeng-rolls-out-second-generation-vla-across-its-lineup-with-xos-630-lite-version-2102378269340286977',
    },
    {
      date: '2 Sep 2026',
      headline: 'Official NL pricing live — from €36,990',
      summary:
        "xpeng.com's Dutch site now has a \"Snel leverbaar\" (quick delivery) page live, with official NL retail pricing starting from €36,990 — the first Xpeng-published NL figure. This supersedes earlier unverified NL retail estimates and the Ayvens €578/month lease quote as the headline NL number. Per-trim NL pricing above the €36,990 starting figure isn't independently confirmed yet — see the NL pricing rumor entry below for an unresolved conflict with a secondary source's full trim ladder.",
      source: 'xpeng.com (NL)',
      url: 'https://www.xpeng.com/nl/quick-delivery',
    },
    {
      date: '2 Sep 2026',
      headline: 'Mona L03 moves to double-shift production, overseas deliveries targeted for Q4',
      summary:
        'Xpeng has shifted Mona L03 production to double shifts to accelerate capacity, working with suppliers to clear a chip-supply constraint. Overseas deliveries (including Europe) are set to begin in Q4 2026, expected to push quarterly overseas sales past 40,000 units. Production context, not NL-specific.',
      source: 'Gasgoo',
      url: 'https://autonews.gasgoo.com/articles/news/xpeng-overcomes-chip-shortage-adopts-double-shifts-to-accelerate-mona-l03-capacity-2086717743847194625',
    },
    {
      date: '18 Aug 2026',
      headline: 'Thailand launch',
      summary: 'L03 launches in Thailand in three trims: Standard Plus, Long Range Plus, and Long Range Ultra.',
      source: 'CleanTechnica / regional coverage',
      url: 'https://cleantechnica.com/2026/08/07/xpeng-set-to-enter-the-philippines-with-the-globalized-mona/',
    },
    {
      date: '7 Aug 2026',
      headline: 'Philippines entry announced',
      summary: "Xpeng confirms plans to enter the Philippines in Q3 2026, starting with two Smart EV models.",
      source: 'CleanTechnica',
      url: 'https://cleantechnica.com/2026/08/07/xpeng-set-to-enter-the-philippines-with-the-globalized-mona/',
    },
    {
      date: '22 Jul 2026',
      headline: 'First China deliveries begin',
      summary:
        'Xpeng starts handing over the first Mona L03 SUVs in China, with nationwide ramp-up through August; EREV deliveries follow later in the month.',
      source: 'CnEVPost',
      url: 'https://cnevpost.com/2026/07/22/xpeng-delivers-first-mona-l03-suvs-china/',
    },
    {
      date: '17 Jul 2026',
      headline: 'First outside ride-along in VLA 2.0 (Munich)',
      summary:
        "One day after the global launch, Xpeng gave outlets their first external ride in a car running VLA 2.0 — its 2nd-generation vision-language-action self-driving stack — on public Munich streets. It held back from cyclists, threaded gaps between cars and trams, and needed no disengagements over the route; the one miss was a traffic light mounted high above the car, outside the cameras' framing. CEO He Xiaopeng confirmed NGP powered by VLA 2.0 launches for European customers in early 2027 — the L03 is confirmed to get it, with other models (P7, X9, G9L) undecided pending compute headroom.",
      source: 'eletric-vehicles.com, corroborated by CleanTechnica / ArenaEV',
      url: 'https://eletric-vehicles.com/xpeng/inside-xpengs-first-ride-of-vla-2-0-on-european-roads-review/',
    },
    {
      date: '16–17 Jul 2026',
      headline: 'Simultaneous global launch — Munich + China',
      summary:
        'Xpeng launches the L03 in 65 countries/regions at once. China pre-sale pricing lands at RMB 143,800–165,800; Germany opens at €35,600 (RWD Standard) up to €46,600 (AWD Performance Ultra).',
      source: 'CnEVPost / paultan.org / CarNewsChina',
      url: 'https://cnevpost.com/2026/07/16/xpeng-launches-mona-l03/',
    },
    {
      date: '16 Jul 2026',
      headline: 'Belgium price ladder confirmed — five trims, including the PowerX EREV',
      summary:
        "XPeng's Belgian line-up prices at €34,990 (RWD Standard Range, 58.3 kWh), €37,990 (RWD Long Range, 71.2 kWh), €38,490 (PowerX Long Range — a 37.25 kWh battery paired with a 1.5 L petrol generator, ~215 km EV-only and over 1,000 km combined), €40,990 (AWD Performance) and €45,990 (AWD Performance Ultra). A detachable towbar is a €990 option on every trim. Belgium is the European market where the range-extender version is a mainstream-priced choice — only €500 above the BEV Long Range.",
      source: 'Infomotive.be / Moniteur Automobile / AutoGids / DirectLease',
      url: 'https://www.infomotive.be/xpeng-l03-belgie-prijs/',
    },
    {
      date: '2 Jul 2026',
      headline: 'China pre-sales open',
      summary: 'Chinese debut with pre-sales opened and the July 16 launch date confirmed.',
      source: 'CnEVPost',
      url: 'https://cnevpost.com/2026/07/02/xpeng-mona-l03-china-debut-launch-jul-16/',
    },
    {
      date: '9 Apr 2026',
      headline: 'MIIT filing surfaces the L03',
      summary: "Xpeng files the Mona L03 with China's Ministry of Industry and Information Technology, confirming the model ahead of an official reveal.",
      source: 'Wikipedia (XPeng Mona L03)',
      url: 'https://en.wikipedia.org/wiki/XPeng_Mona_L03',
    },
  ] satisfies NewsItem[],

  specsByMarket: [
    {
      variant: 'AWD Performance Ultra',
      market: 'Europe',
      power: '317 kW / 451 Nm',
      battery: '71.1 kWh',
      range: '440 km WLTP',
      zeroToHundred: '4.5 s',
      price: '€47,990 (NL) · €46,600 (Germany)',
    },
    {
      variant: 'RWD Long Range',
      market: 'Europe',
      power: '183 kW / 280 Nm',
      battery: '71.1 kWh',
      range: '520 km WLTP',
      zeroToHundred: '—',
      price: '€39,990 (NL)',
    },
    {
      variant: 'RWD Standard Range',
      market: 'Europe',
      power: '163 kW / 280 Nm',
      battery: '58.2 kWh LFP',
      range: '445 km WLTP',
      zeroToHundred: '—',
      price: '€36,990 (NL) · €35,600 (Germany)',
    },
    {
      variant: 'PowerX (EREV)',
      market: 'Europe',
      power: 'Electric motor + 1.5 L range extender',
      battery: 'Combined ~1,017 km range',
      range: 'Up to 520 km EV / 1,017 km combined',
      zeroToHundred: '—',
      price: 'From €38,600 (Germany)',
    },
    {
      variant: 'RWD Standard Range',
      market: 'Belgium',
      power: '180 kW / 245 hp',
      battery: '58.3 kWh',
      range: '445 km WLTP',
      zeroToHundred: '—',
      price: '€34,990',
    },
    {
      variant: 'RWD Long Range',
      market: 'Belgium',
      power: '183 kW / 249 hp',
      battery: '71.2 kWh',
      range: '520 km WLTP',
      zeroToHundred: '—',
      price: '€37,990',
    },
    {
      variant: 'PowerX Long Range (EREV)',
      market: 'Belgium',
      power: '180 kW / 245 hp + 1.5 L generator',
      battery: '37.25 kWh + 1.5 L petrol generator',
      range: '~215 km EV / 1,000+ km combined',
      zeroToHundred: '6.8 s',
      price: '€38,490',
    },
    {
      variant: 'AWD Performance',
      market: 'Belgium',
      power: '—',
      battery: '71.2 kWh',
      range: '440 km WLTP',
      zeroToHundred: '—',
      price: '€40,990',
    },
    {
      variant: 'AWD Performance Ultra',
      market: 'Belgium',
      power: '317 kW / 451 Nm',
      battery: '71.2 kWh',
      range: '440 km WLTP',
      zeroToHundred: '4.5 s',
      price: '€45,990',
    },
    {
      variant: 'AWD Performance Ultra',
      market: 'Australia',
      power: '285 kW / 388 hp, 431 Nm',
      battery: '71.2 kWh LFP',
      range: '440 km WLTP',
      zeroToHundred: '4.5 s',
      price: 'A$53,900',
    },
    {
      variant: 'RWD Long Range',
      market: 'Australia',
      power: '245 hp / 183 kW, 280 Nm',
      battery: '71.2 kWh LFP',
      range: '520 km WLTP',
      zeroToHundred: '—',
      price: 'A$46,900',
    },
    {
      variant: 'RWD Standard Range',
      market: 'Australia',
      power: '241 hp / 180 kW',
      battery: '58.3 kWh LFP',
      range: '445 km WLTP',
      zeroToHundred: '—',
      price: 'A$41,900',
    },
    {
      variant: 'PowerX Long Range (EREV)',
      market: 'Australia',
      power: 'Electric motor + 1.5 L range extender (generator)',
      battery: '37 kWh LFP + fuel tank',
      range: '215 km EV / ~1,017 km combined',
      zeroToHundred: '—',
      price: 'A$41,900',
    },
    {
      variant: 'AWD Performance Ultra',
      market: 'New Zealand',
      power: '285 kW / 388 hp, 431 Nm',
      battery: '71.2 kWh LFP',
      range: '440 km WLTP',
      zeroToHundred: '4.5 s',
      price: 'NZ$64,990',
    },
    {
      variant: 'RWD Long Range',
      market: 'New Zealand',
      power: '245 hp / 183 kW, 280 Nm',
      battery: '71.2 kWh LFP',
      range: '520 km WLTP',
      zeroToHundred: '—',
      price: 'NZ$54,990',
    },
    {
      variant: 'RWD Standard Range',
      market: 'New Zealand',
      power: '241 hp / 180 kW',
      battery: '58.3 kWh LFP',
      range: '445 km WLTP',
      zeroToHundred: '—',
      price: 'NZ$49,990',
    },
    {
      variant: 'PowerX Long Range (EREV)',
      market: 'New Zealand',
      power: 'Electric motor + 1.5 L range extender (generator)',
      battery: '37 kWh LFP + fuel tank',
      range: '215 km EV / ~1,017 km combined',
      zeroToHundred: '—',
      price: 'NZ$49,990',
    },
    {
      variant: 'BEV (standard)',
      market: 'China',
      power: '183 kW / 245 hp, single motor RWD',
      battery: '56 or 69 kWh LFP',
      range: 'Market-spec (CLTC)',
      zeroToHundred: '6.5 s',
      price: 'RMB 143,800–165,800',
    },
    {
      variant: 'EREV',
      market: 'China',
      power: 'Same drive motor + 70 kW (1.5 L) range extender',
      battery: 'Same base pack + fuel tank',
      range: 'Market-spec (CLTC)',
      zeroToHundred: '—',
      price: 'RMB 143,800–165,800 range',
    },
    {
      variant: 'RWD Long Range Ultra',
      market: 'Philippines',
      power: 'RWD, 3× Turing AI chips (2,250 TOPS)',
      battery: '71.1 kWh',
      range: '520 km',
      zeroToHundred: '—',
      price: '₱2,058,000',
    },
    {
      variant: 'RWD Long Range',
      market: 'Philippines',
      power: 'RWD',
      battery: '71.1 kWh',
      range: '520 km',
      zeroToHundred: '—',
      price: '₱1,698,000',
    },
    {
      variant: 'RWD Standard Range',
      market: 'Philippines',
      power: 'RWD',
      battery: '58.3 kWh',
      range: '445 km',
      zeroToHundred: '—',
      price: '₱1,548,000',
    },
    {
      variant: 'REEV (range extender)',
      market: 'Philippines',
      power: 'Electric motor + range extender',
      battery: '37.2 kWh + fuel tank',
      range: '215 km EV / 1,017 km combined',
      zeroToHundred: '—',
      price: '₱1,598,000',
    },
  ] satisfies SpecRow[],

  marketNote:
    "The AWD Performance Ultra is now a Europe-, Australia- and New Zealand-exclusive configuration — the China lineup ships single-motor RWD only (BEV or EREV), so it isn't available to Chinese buyers. Australia and New Zealand additionally get a PowerX range-extender (EREV) variant at parity pricing with the base EV (A$41,900 / NZ$49,990). The Philippines launch (25 Sep 2026) adds a further priced market, its lineup including the L03 REEV at ₱1,598,000.",

  design: {
    headline:
      "Xpeng's VP of Design Center, JuanMa Lopez — previously Ferrari's Head of Exterior Design, with credits including the LaFerrari, SF90 Stradale and Ferrari Monza SP — joined Xpeng in June 2024 and led the L03 as his first production vehicle in the role. It's pitched as a coupe-SUV: a low, aerodynamic fastback silhouette rather than a conventional crossover shape.",
    facts: [
      {
        label: 'Drag coefficient',
        value: '0.228 Cd',
        note: 'Includes an active grille shutter among its aero details',
      },
      {
        label: 'Dimensions (L×W×H)',
        value: '4,650 × 1,920 × 1,600 mm',
        note: 'Wheelbase 2,850 mm — 5 seats; maximum design gross mass 2,375 / 2,465 / 2,565 kg by trim, per the official manual.',
      },
      {
        label: 'Turning circle',
        value: '10.5 m',
      },
      {
        label: 'Curb weight',
        value: '2,060 kg (AWD Performance Ultra — Long-Range Ultra-4WD)',
        note:
          'Confirmed against the official English user manual (vehicle system V6.3.2): the trim mass table lists 2,060 kg curb weight (2,080 kg with support hook) for Long-Range Ultra-4WD, with a maximum gross mass of 2,565 kg. This resolves the earlier 2,115 kg / 1,940 kg conflict — the manual figure is authoritative, and the two database-derived numbers (2,115 kg from EV-spec databases, and the uncited 1,940 kg from a Gemini summary) are superseded.',
      },
      {
        label: 'Towing capacity',
        value: '1,500 kg braked / 750 kg unbraked',
        note: 'Official manual: maximum towing mass 1,500 kg (braked) / 750 kg (unbraked); maximum tongue load 75 kg; 13-pin connector (ISO 11446:2004) and ECE R55 A-class tow-ball head. Trailer Mode is mandatory (enabled in P gear) when towing.',
      },
      {
        label: 'Braking distance (100–0 km/h)',
        value: '35.6 m (reported)',
        note:
          'Single-source figure from the same ungrounded Gemini summary — no outlet has published an independent braking test yet, and the official manual publishes no 100–0 stopping figure, so treat as unverified.',
      },
      {
        label: 'Drive modes',
        value: 'Energy Saving, Comfort, Sport, Personalization',
        note: 'Confirmed against the official manual (vehicle system V6.3.2): the four drive modes are Energy Saving, Comfort, Sport and Personalization, plus two special-surface modes — Snow Mode (ice/snow, wet muddy roads, grassland) and Wetland Mode (waterlogged, wet slippery asphalt, underground garages). The earlier "ECO / Individual / Slippery" naming is incorrect — "Individual" is called "Personalization", there is no "Slippery" mode (Snow + Wetland cover those surfaces), and there is no "Escape Mode" in the manual (per-wheel traction/torque management is handled by dTCS distributed traction control). AWD is automatic Timely 4WD.',
      },
      {
        label: 'Audio system',
        value: '18+2 speaker spatial audio (20 total), 7.1.4, on Ultra',
        note: 'Secondary source (xpeng.guru) — consistent with the "20-speaker 1,000W+" figure already tracked in Electronics below. Lower trims (SR/LR/Performance) get 9 speakers.',
      },
      {
        label: 'Massage seats',
        value: '"Cloud-Comfort" 14-point massage, front seats',
        note: 'Branded name for the 14-point massage feature already tracked elsewhere on this page — Performance Ultra exclusive. Secondary source (xpeng.guru).',
      },
      {
        label: 'Heated windshield',
        value: 'ADAS camera area only, Performance Ultra exclusive',
        note: "Warms the glass ahead of the driver-assist camera cluster, not the full windscreen. Secondary source (xpeng.guru).",
      },
      {
        label: 'Warranty (Denmark)',
        value: '7 years / 160,000 km',
        note: 'Per the Danish market listing; 12 months of free connectivity is also included. Other markets not confirmed.',
      },
      {
        label: 'Optional wheels',
        value: '20" Black Edition (Performance Ultra only)',
        note: 'Adds black 20" wheels, black brake calipers and black exterior trim; standard wheels are 18"/20" depending on trim. Secondary source (xpeng.guru). Official manual confirms the rim/tire specs: 18-inch rim with 225/60 R18 (18×7J), optional 20-inch 245/45R20 (20×8J); snow chains fit the rear wheels only, in pairs, at ≤50 km/h.',
      },
      {
        label: 'Battery cells',
        value: 'CALB-supplied LFP',
        note: '71.2 kWh pack on the AWD Performance Ultra. Official manual confirms LFP cells (3.21 V rated voltage, 170.6 Ah rated capacity).',
      },
      {
        label: 'DC fast charging',
        value: 'Up to 236 kW peak',
        note: '10–80% in roughly 18–20 minutes per outlet reporting',
      },
      {
        label: 'Cargo & frunk volume',
        value: '367–539 L rear / 44 L frunk (AWD) or 89 L (RWD)',
        note:
          'Rear cargo still shows a wide spread across outlets (VDA box method vs. fill-to-window liquid volume), not fully reconciled. The frunk split is now sourced from the EU configurator / NL brochure: 44 L on the AWD, 89 L on the RWD.',
      },
      {
        label: 'Interior comfort',
        value: '14-point massage front seats, 20-speaker 1,000W+ audio, dual 50W wireless charging pads',
        note: 'Feature set independently confirmed',
      },
      {
        label: 'Panoramic roof',
        value: 'Dual-layer silver-coated glass, blocks ~99.9% of UV',
        note: 'Panel size reported at 1.31 m² in a single ungrounded source — the feature is confirmed independently, the exact area is not',
      },
    ] satisfies ElectronicsFact[],
    caveat:
      "Design and spec details above blend independently sourced reporting with a Gemini-generated summary that arrived without its own citations. Where the official English user manual (vehicle system V6.3.2) settles a figure — curb weight, drive modes, towing capacity/tongue load, dimensions/gross mass, wheel specs, LFP cells — that value now stands as authoritative and supersedes the conflicting secondary/database numbers. Where sources disagree and the manual is silent (cargo/frunk volume), the figure is still treated as unreconciled; single-source claims the manual does not address (braking distance, roof panel area) are flagged as such rather than stated as fact.",
  },

  rumors: [
    {
      title: 'Malaysia — L03 and L05 spotted camo testing; possible CKD',
      detail:
        "Paultan.org (12 Nov) reports an L03 and an L05 seen in camouflage testing together in Malaysia, with speculation about possible local CKD assembly. Speculative only: no confirmation from XPeng on a Malaysian launch, assembly plans or timing.",
      confidence: 'Speculative',
    },
    {
      title: 'Ultra trim chip count: two Turing chips vs three',
      detail:
        "A Chinese trim breakdown (11 Nov) describes the Ultra SE as two Turing chips (~1,500 TOPS) running full VLA 2.0 from the factory, and the Max as a single chip (~750 TOPS) getting distilled VLA by OTA, without destination-free roaming. That sits against the 3-chip / 2,250 TOPS Ultra figure tracked from Computer Weekly (16 Oct) and the Philippines listing. Unresolved: could be a market or model-year difference (Ultra vs Ultra SE), so the per-trim chip count should not be stated as settled.",
      confidence: 'Unresolved',
    },
    {
      title: 'UK launch targeted for 2027',
      detail:
        'Xpeng has confirmed the L03 is coming to the UK as part of the 65-market rollout, but UK-specific trim lineup and pricing have not been announced yet.',
      confidence: 'Reported, not yet delivered',
    },
    {
      title: 'Wider Mona-family platform sharing',
      detail:
        'A related model, the Mona L05, already exists alongside the M03 and L03 — suggests Xpeng is building out a full Mona sub-brand on shared underpinnings, though official platform-sharing details for future models are not public.',
      confidence: 'Speculative',
    },
    {
      title: 'NL lease pricing is inconsistent between providers',
      detail:
        "As of 2 Sep 2026, xpeng.com's NL site lists official retail pricing from €36,990 — this is now the headline NL figure. Ayvens' NL site separately lists the L03 as a private lease from €578/month excl. VAT on a 60-month/10,000 km term, which is lease-specific context rather than the retail headline. Athlon's public NL private-lease catalog still lists the G6, G9, and P7+ but not the L03, despite at least one confirmed L03 order having gone through Athlon directly — whether that gap is a listing lag, a fleet/private-order-only path, or something else hasn't been confirmed.",
      confidence: 'Unresolved',
    },
    {
      title: 'NL pricing ladder — settled in the official brochure, supersedes earlier claims',
      detail:
        'As of the NL brochure dated 29 Sep 2026 (corroborated by the Brand Day price slide), the official NL retail ladder is €36,990 / €39,990 / €42,990 / €47,990, with fiscal values of €35,677 / €38,677 / €41,677 / €46,677 — so the AWD Performance is €42,990 / €41,677 fiscal. This settles the earlier dispute: circulating claim (a) — €42,990 incl. VAT / €41,677 fiscal for AWD Performance — holds; circulating claim (b) — the €34,990 / €37,990 / €40,990 / €45,990 ladder — used the wrong numbers and is superseded. (The 2 Sep €36,990 "from" figure was correct as the starting rung.) Claim (3), that only the Performance Ultra gets multi-chip NGP, remains wrong — the EU tiering is Bosch ADAS on lower trims and Turing on the Performance Ultra only (see Electronics).',
      confidence: 'Reported, not yet delivered',
    },
    {
      title: 'European delivery timing and dealership count — conflicting reports',
      detail:
        'One medium-confidence source cites first European deliveries "end of September 2026" with ~100 dealerships now in the network — more specific than the earlier "Q4, maybe early October" estimate. A separate Dutch outlet (e-drivers.com), checked independently, instead cites delivery in "the fourth quarter" and only 4 NL sales locations. These two accounts do not agree on either the delivery date or the network size; neither has been corroborated by an official Xpeng statement yet.',
      confidence: 'Unresolved',
    },
    {
      title: 'Euro NCAP — self-declared "5-Star Ready," official results pending',
      detail:
        'Xpeng has self-declared the L03 "5-Star Ready" for Euro NCAP, per xpeng.guru (secondary/cross-check source). No official Euro NCAP test results have been published yet — this is a manufacturer readiness claim, not an independently verified rating.',
      confidence: 'Reported, not yet delivered',
    },
    {
      title: 'Denmark delivery timeline and pricing (secondary-source proxy data)',
      detail:
        'Per xpeng.guru (secondary/cross-check source): Danish showrooms opened mid-August 2026, with first customer deliveries expected October 2026, and the AWD Performance Ultra priced at 329,995 DKK (~€44,200) in Denmark — close to, and consistent with, the €46,600 German AWD Performance Ultra price already on file (some gap between markets is expected: VAT, local pricing). The October Denmark delivery estimate also doesn\'t conflict with the separate NL "end of September" estimate tracked above — different countries, both single/limited-source estimates.',
      confidence: 'Unresolved',
    },
  ] satisfies RumorItem[],

  electronics: {
    headline:
      "The Ultra trim's headline feature is its onboard compute — Xpeng is the first Chinese automaker shipping proprietary in-house AI driving silicon standard across an entire model, not bought in from Nvidia or Horizon Robotics.",
    facts: [
      {
        label: 'Compute platform',
        value: 'Xpeng Turing AI chip (self-developed)',
        note: 'Every L03 trim ships at least one Turing chip standard',
      },
      {
        label: 'Compute by trim',
        value: 'Max: 1 chip / 750 TOPS · Ultra SE: 2 chips / 1,500 TOPS · Ultra AWD: 3 chips / 2,250 TOPS',
        note:
          'Corrects an earlier "only Ultra gets multi-chip" simplification — compute scales with trim, not a simple base-vs-Ultra split. Ultra AWD (this car\'s configuration) is the 3-chip/2,250-TOPS tier: 2 chips (1,500 TOPS) dedicated to ADAS, 1 chip to the smart cabin — the cabin chip is the "third computer" referenced in the trim\'s marketing. This is also the spec fitted to the Munich VLA 2.0 test vehicle itself.',
      },
      {
        label: 'EU ADAS compute tiering',
        value: 'Bosch driver assistance on RWD SR/LR and AWD Performance; Turing only on the Performance Ultra',
        note:
          'The China ladder above does not carry over to Europe. Per the EU lineup page, lower EU trims use Bosch driver assistance, and the Turing chip with NGP/VLA 2.0 is Performance Ultra only — 3 chips / 2,250 TOPS, of which 1,500 go to ADAS. EU NGP/VLA 2.0 stays L2+ and is guided for Q1 2027.',
      },
      {
        label: 'ADAS software',
        value: 'NGP / XNGP on VLA 2.0',
        note: 'Xpeng\'s "vision-language-action" model, described by the company as a physical-world foundation model for driving decisions',
      },
      {
        label: 'VLA 2.0 architecture',
        value: '<80 ms response latency, camera-only',
        note:
          'Drops the intermediate "language" step used by 1st-gen VLA to cut response latency; trained on roughly 100M driving clips (mostly Chinese roads) plus a companion scene-reasoning model. Camera-only for driving decisions with radar/ultrasonic as backup — no lidar or HD maps — which Xpeng and outlets both frame as the direct comparison point to Tesla FSD.',
      },
      {
        label: 'VLA 2.0 Europe rollout',
        value: 'Q1 2027, Performance Ultra only at first',
        note:
          'Refines the earlier "early 2027" estimate — a secondary source (xpeng.guru) puts it at "planned Q1 2027," initially City + Highway NGP at Level 2+ capability, and limited to the Ultra trim first. Not yet decided for other models (P7, X9, G9L), pending compute headroom. First outside ride-along was 17 Jul 2026 in Munich — see Research news above.',
      },
      {
        label: 'VLA 2.0 external licensing',
        value: 'Volkswagen (first Western OEM)',
        note: 'VW is the first Western automaker to license VLA 2.0 together with the Turing chip.',
      },
      {
        label: 'VLA 2.0 software update — v6.3.0',
        value: 'Rolling out to Ultra / Max trims, September 2026',
        note:
          'Announced 30 Aug 2026. Adds "4D Perception" (Infini-VLA: unbounded historical timeline for decisions, ~30s practical working memory) and "X-Foresight" (predicts ~6s ahead, extendable to 21s for proactive reasoning), plus a conversational "Master Agent" voice control that drops the need for preset commands. Xpeng claims a 300% latency/response-speed improvement (via streaming inference) and a 20x safety improvement (via Flow-Matching path selection) — company-stated figures, not yet independently verified. Older dual-Orin cars get a reduced update later in 2026; L03 AWD Performance Ultra is covered by the Ultra/Max rollout. A 22 Sep 2026 follow-up (Gasgoo) adds a distilled "Lite" VLA 2.0 for the single-Turing-Max model — per chairman He Xiaopeng now in mass production and tested among the top tier of domestic L2 — plus nose-in/tail-out parking switching, voice-controlled parking exit, split-screen interaction and CarPlay. The upgrade marks the shift from static 3D spatial recognition to dynamic 4D space-time understanding by folding "time" into the foundation-model framework.',
      },
      {
        label: 'Sensor approach',
        value: 'Camera + radar, no lidar',
        note: '11 cameras (incl. 2 high-resolution front binocular cameras) + 12 ultrasonic sensors + radar',
      },
      {
        label: 'Parking assist (XPILOT)',
        value: 'Memory parking, auto-park in unmarked spaces, remote summon',
        note: 'Also includes reverse tracking and dead-end unparking assist',
      },
      {
        label: 'Infotainment SoC',
        value: 'MediaTek MT8676',
        note: 'Drives the 15.6" 2.5K central touchscreen (600 nits) and 26.8" full-color head-up display',
      },
      {
        label: 'Cockpit software',
        value: 'XOS 6 (Global Intelligent Cockpit)',
        note: 'Conversational AI voice assistant with contextual, multilingual understanding',
      },
      {
        label: 'OTA updates',
        value: 'Over Wi-Fi / 4G',
        note: 'Xpeng ships fleet-wide OTA releases regularly (XOS 5.x series through mid-2026); L03-specific update cadence not yet established this early in rollout',
      },
    ] satisfies ElectronicsFact[],
    caveat:
      "Earlier reporting on chip counts wasn't fully consistent across outlets, describing only a base/Ultra split. A closer per-trim breakdown (Max 1 chip, Ultra SE 2 chips, Ultra AWD 3 chips) resolves most of that ambiguity and matches the spec confirmed on the Munich VLA 2.0 test vehicle, so it's used above as the current best-available figure rather than the earlier binary split. VLA 2.0 latency and training-data figures still come from a single detailed source (CleanTechnica) rather than being independently corroborated elsewhere yet.",
  },

  reviews: {
    headline:
      "The L03 is weeks old in most markets, so most published pieces are launch previews rather than extended road tests. A handful of outlets have done actual test drives or ride-alongs — real-world range testing hasn't been published yet.",
    items: [
      {
        date: '29 Oct 2026',
        outlet: 'Handelsblatt (DE)',
        author: 'Rudolf Huber',
        kind: 'Hands-on test drive',
        summary:
          "German piece asking what the €35,600 L03 actually offers, from the Basel tri-border drive. Only the AWD Performance Ultra (285 kW/388 PS, 71.2 kWh, 440 km WLTP) was available, so the base car's road behaviour went untested. Frames the L03 as a direct challenge to the Model Y, BYD Sealion 7, Skoda Elroq, Renault Scénic and VW ID. Tiguan on price and standard equipment.",
        url: 'https://www.handelsblatt.com/mobilitaet/elektromobilitaet/xpeng-l03-was-das-mittelklasse-suv-fuer-35.600-euro-bietet/100265862.html',
      },
      {
        date: '29 Oct 2026',
        outlet: 'evmagazine.eu',
        author: 'Miriam',
        kind: 'Hands-on test drive',
        summary:
          "Charging-focused first drive built on Electrive's two-day Basel run. The useful arithmetic: both packs sit at the same ~3.3C and both do 10–80% in under 20 minutes, but the headline peak is not the useful number — the 71.2 kWh pack averages 149 kW across that window (49.8 kWh) and the 58.3 kWh pack 122 kW (40.8 kWh). 400 V, 11 kW AC, V2L standard. Notes no independent consumption or charging test has been published yet.",
        url: 'https://www.evmagazine.eu/xpeng-l03-first-drive-236-kw-dc-charging-eur35600',
      },
      {
        date: '27 Oct 2026',
        outlet: 'Golem.de (DE)',
        author: 'Dirk Kunde',
        kind: 'Hands-on test drive',
        summary:
          "German first drive of the L03 Performance Ultra around the Basel tri-border region. Kunde highlights the head-up display projecting the rear camera when reversing — enough to park without a shoulder check. Downsides: faulty speed-sign recognition (held at 70 km/h in a town, refusing to exceed 50 km/h on the motorway) with Xpeng's product manager admitting it is still beta software, and the curve/roundabout slowdown options not actually executing. Praise for the 'Xiaopi' voice assistant, which understood every command first time. Notes 'Ultra' adds compute (three Turing chips, 750 TOPS each) rather than power; 0–100 km/h in 4.5 s; 216 kW peak charge from a 30% start (max 236 kW), 10–80% in ~20 min; up to 440 km range. NGP Level 2++ approval hoped for early 2027.",
        url: 'https://www.golem.de/news/fahrbericht-xpeng-l03-rueckwaerts-nach-vorne-schauen-2610-214105.html',
      },
      {
        date: '22 Oct 2026',
        outlet: 'Electrive',
        author: 'Robin Engelhardt',
        kind: 'Hands-on test drive',
        summary:
          "\"Finally a Chinese EV that doesn't beep\" — two days through the Black Forest, Alsace and Swiss city traffic around Basel, before first customer deliveries. Verdict: the L03 handles motorways, country roads and cities well; high-speed body control could be firmer and it is noisier than German rivals, but never unstable. The Ultra's equipment exceeds the class and the options list is short (tow hitch €990, non-white paint €950, Black Edition €1,200). Confirms the full trim/power/battery/charging table, and is the source the charging analyses build on.",
        url: 'https://www.electrive.com/2026/10/22/first-drive-in-the-xpeng-l03-finally-a-chinese-ev-that-doesnt-beep/',
      },
      {
        date: '18 Oct 2026',
        outlet: 'Stuff.tv',
        author: 'Rob Clymo',
        kind: 'Ride-along',
        summary:
          "Passenger-seat NGP/VLA 2.0 ride through Paris traffic at the motor show, driven by an Xpeng engineer — about half an hour with no interventions or jolts. Clymo calls it at least a match for Tesla's FSD and says it left him in no doubt the system is ready for any city-driving challenge. A ride-along, not a full road test.",
        url: 'https://www.stuff.tv/features/i-took-the-xpeng-l03-on-a-tour-of-paris-and-it-was-a-stress-free-first-drive-heres-why/',
      },
      {
        date: '8 Oct 2026',
        outlet: 'AutoWeek (NL)',
        author: 'AutoWeek',
        kind: 'Hands-on test drive',
        summary:
          "Full Dutch test of the L03: \"more than complete\" and hard to fault, scoring 4/5. Positions it around €7,000 cheaper than the G6 and squarely in the Skoda Elroq / Kia EV3 segment.",
        url: 'https://www.autoweek.nl/autotests/artikel/de-meer-dan-complete-xpeng-l03-is-maar-moeilijk-op-fouten-te-betrappen/',
      },
      {
        date: '8 Oct 2026',
        outlet: 'De Telegraaf (NL)',
        author: 'De Telegraaf',
        kind: 'Hands-on test drive',
        summary:
          "Dutch review: \"offers a lot for €35,000, but don't take the €5,000 AI option yet.\" Criticizes the current Xpilot (poor sign reading and lane behaviour), notes EU self-driving approval is still missing, and finds the AI voice assistant underwhelming.",
        url: 'https://www.telegraaf.nl/lifestyle/onderweg/xpeng-l03-biedt-veel-voor-35.000-euro-maar-kies-deze-ai-optie-van-5.000-euro-nog-niet/162759724.html',
      },
      {
        date: '8 Oct 2026',
        outlet: 'Bright.nl (NL)',
        author: 'Bright.nl',
        kind: 'Hands-on test drive',
        summary:
          "Video review from a two-day, three-country drive in the 387hp AWD Performance: strong value that puts European EVs under pressure, though the full AI/self-driving feature set still needs Brussels approval.",
        url: 'https://www.bright.nl/videos/2144560/review-xpeng-l03-zet-europese-elektrische-auto-s-onder-druk-met-bizarre-prijs.html',
      },
      {
        date: '7 Oct 2026',
        outlet: 'Auto Express',
        author: 'Auto Express',
        kind: 'Hands-on test drive',
        summary:
          "UK first drive of the L03 at Xpeng's Basel press event: \"a capable but forgettable electric SUV.\" Adds a UK-market signal — order books open November, estimated from ~£33,000 — across a four-model UK line-up (RWD Standard, RWD Long Range, Long Range Ultra, AWD Performance), with the AWD Performance estimated around £40,000. Notes no Euro NCAP score yet.",
        url: 'https://www.autoexpress.co.uk/xpeng/370605/',
      },
      {
        date: '7 Oct 2026',
        outlet: 'What Car?',
        author: 'What Car?',
        kind: 'Hands-on test drive',
        summary:
          "UK review from the same Basel press drive. No confirmed UK prices or specs yet, no Euro NCAP rating, and the UK dealer network is still unclear — early coverage rather than a verdict, but another established UK outlet on the car ahead of a 2027 UK launch.",
        url: 'https://www.whatcar.com/xpeng/l03/suv/review',
      },
      {
        date: '9 Oct 2026',
        outlet: 'EVPowered (UK)',
        author: 'Matt Allan',
        kind: 'Hands-on test drive',
        summary:
          "UK review of the L03: \"competent but not compelling,\" scored 3/5. Praises the value and standard equipment but finds the driving experience and cabin don't stand out against the established competition.",
        url: 'https://evpowered.co.uk/electric-car-reviews/xpeng-l03/',
      },
      {
        date: '8 Oct 2026',
        outlet: 'AutoTrader (UK)',
        author: 'AutoTrader',
        kind: 'Hands-on test drive',
        summary:
          "UK review scoring the L03 3/5 — a solid, well-equipped and keenly priced electric SUV, but without the polish or driver appeal to top its class.",
        url: 'https://www.autotrader.co.uk/content/car-reviews/xpeng-l03-review-2026',
      },
      {
        date: '8 Oct 2026',
        outlet: 'CompleteCar.ie (IE)',
        author: 'Matt Robinson',
        kind: 'Hands-on test drive',
        summary:
          "Irish review of the L03 from the European press drive — another established outlet covering the car ahead of its EU rollout, alongside the UK and Dutch first drives published the same week.",
        url: 'https://www.completecar.ie/xpeng-l03-review.html',
      },
      {
        date: '8 Oct 2026',
        outlet: 'AutoTech Plus',
        author: 'AutoTech Plus',
        kind: 'Launch preview (no drive)',
        summary:
          "Expert-rating piece on the L03 ahead of a UK launch targeted for spring 2027 — early coverage rather than a road test.",
        url: 'https://autotech-plus.com/xpeng-l03-2027-onwards-expert-rating/',
      },
      {
        date: '7 Oct 2026',
        outlet: 'Autocar (UK)',
        author: 'Sam Sheehan',
        kind: 'Hands-on test drive',
        summary:
          "UK first drive from the Basel press event. Quotes UK pricing signals of roughly £33,000 entry rising to about £42,000 as-tested for the range-topper, consistent with the other UK outlets' 7 Oct coverage.",
        url: 'https://www.autocar.co.uk/car-review/xpeng/l03',
      },
      {
        date: '7 Oct 2026',
        outlet: 'ElectricDrives.tv',
        author: 'Theo Binns',
        kind: 'Hands-on test drive',
        summary:
          "Review framing the L03 as an electric SUV-coupe that \"punches above its price,\" citing a European price band of roughly €35,000–€45,000.",
        url: 'https://electricdrives.tv/xpeng-l03-review-electric-suv-coupe-punches-above-its-price/',
      },
      {
        date: '7 Oct 2026',
        outlet: 'Mobilsiden.dk (DK)',
        author: 'Mobilsiden.dk',
        kind: 'Hands-on test drive',
        summary:
          "Danish review calling the L03 \"næsten for god til at være sand\" (almost too good to be true), citing a Danish start price of 239,995 kr.",
        url: 'https://mobilsiden.dk/nyheder/opkoblede-biler/test-af-elbiler/xpeng-l03/',
      },
      {
        date: '1 Oct 2026',
        outlet: 'AutoRAI',
        author: 'AutoRAI (via headlines24)',
        kind: 'Hands-on test drive',
        summary:
          "First Dutch-language L03 first-drive impression (\"Eerste rij-indruk Xpeng L03 (2026)\") — a real drive review rather than launch-event coverage, though it adds no new price or launch-date facts. Headline verdict: \"belachelijk veel auto voor je geld\" (absurdly much car for your money).",
        url: 'https://www.headlines24.nl/nieuwsartikel/617979/202610/eerste-rij-indruk-xpeng-l03-(2026):-belachelijk-veel-auto-voor-je-geld!',
      },
      {
        date: '28 Sep 2026',
        outlet: 'CleanTechnica',
        author: 'Larry Evans',
        kind: 'Ride-along',
        summary:
          'Rode a Netherlands-spec L03 prototype on VLA 2.0 through Amsterdam, driven back-to-back against a Tesla Model 3 running FSD — reported as the first non-XPENG person to make that comparison. The Netherlands is the first European country to allow FSD; the European public release of VLA 2.0 is still slated for 2027. Part 1 of a CleanTechnica series.',
        url: 'https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/',
      },
      {
        date: '17 Aug 2026',
        outlet: 'Top Gear Philippines',
        author: 'Billy Caluag',
        kind: 'Hands-on test drive',
        summary:
          'Test-drove the L03 in Guangzhou with ~90% of seat time in autonomous mode. Praised the one-button destination handoff and smooth traffic weaving; braking felt "almost elegant." System needed manual guidance in heavy rain and a manual nudge past a parked truck during a parking maneuver — concluded it remains genuinely "driver-assisted," not hands-off.',
        url: 'https://www.topgear.com.ph/drives/car-reviews/xpeng-autonomous-driving-first-impressions-a6888-20260817-lfrm',
      },
      {
        date: '23 Jul 2026',
        outlet: 'CleanTechnica',
        author: 'Larry Evans',
        kind: 'Ride-along',
        summary:
          'Rode (didn\'t drive) a prototype Ultra AWD ahead of European delivery. Passenger-seat impressions: suspension had "good feel" without harshness, stiff chassis with little body roll, cabin "quiet, without rattles." Liked the seat build quality and soft-touch materials; noted the 26.8" HUD is good enough that the instrument cluster feels largely unnecessary.',
        url: 'https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-1/',
      },
      {
        date: '3 Jul 2026',
        outlet: 'The Driven',
        author: 'Riz Akhtar',
        kind: 'Launch preview (no drive)',
        summary:
          'Beijing launch preview, explicitly not a test drive — up-close look only. Called cabin quality above typical budget-segment norms, close to Xpeng\'s premium G6. Flagged strong practicality (500+ L cargo, 100+ L frunk) and positioned the L03 as Xpeng\'s likely best-seller on price.',
        url: 'https://thedriven.io/2026/07/03/xpeng-lo3-first-impressions-a-new-low-cost-electric-suv-that-could-take-brand-into-mainstream/',
      },
    ] satisfies ReviewItem[],
    rangeNote:
      "No outlet has yet published a real-world range test against the AWD Performance Ultra's 440 km WLTP claim, or a genuine long-term ownership report — European deliveries are estimated to start late September 2026 per one medium-confidence source (a separate source instead says Q4 2026 — see the delivery-timing rumor above), so independent range testing and real owner feedback haven't happened yet either way. Beyond the pieces linked above, The Driven, Gizmochina, and CarsGuide have each published broadly consistent early impressions: good steering feel, a stiffer EU-tuned chassis versus the China-market suspension tune, and a competitive pitch against the BYD Atto 3, Skoda Elroq, and VW ID.3/ID.5 — still launch-event impressions, not full production-spec road tests. Closest thing to owner sentiment so far is launch-event attendee reaction (e.g. the Munich debut crowd, with CEO He Xiaopeng present) rather than post-delivery experience. Worth revisiting this whole section once cars are in reviewers' — and owners' — hands longer-term.",
  },

  sources: [
    { label: 'XPENG press release — Paris Motor Show / first EU L03 deliveries (1 Oct)', url: 'https://www.xpeng.com/news/01a0f7644454a0e70a9e8a02823600e0' },
    { label: 'AutoRAI — first-drive impression (via headlines24)', url: 'https://www.headlines24.nl/nieuwsartikel/617979/202610/eerste-rij-indruk-xpeng-l03-(2026):-belachelijk-veel-auto-voor-je-geld!' },
    { label: 'MONA official — September delivery figure (Weibo/Sina)', url: 'https://www.sina.cn/weibo/detail/5349579314955715.html' },
    { label: 'PRNewswire — XPENG September & Q3 2026 deliveries', url: 'https://www.prnewswire.com/news-releases/xpeng-announces-vehicle-delivery-results-for-september-and-third-quarter-2026-302895410.html' },
    { label: 'Automotive World — G9L European orders at Paris Motor Show', url: 'https://www.automotiveworld.com/news/xpeng-to-open-g9l-orders-in-europe-at-paris-motor-show/' },
    { label: 'Xpeng Newsroom DE — Emil Frey Deutschland partnership', url: 'https://xpeng-newsroom.pr.co/de-DE/272689-xpeng-bildet-handelspartnerschaft-mit-emil-frey-deutschland/' },
    { label: 'CnEVPost', url: 'https://cnevpost.com/2026/07/16/xpeng-launches-mona-l03/' },
    { label: 'CarNewsChina', url: 'https://carnewschina.com/2026/07/16/xpeng-l03-launches-in-europe-at-40740-usd-to-fight-for-market-share/' },
    { label: 'paultan.org', url: 'https://paultan.org/2026/07/17/xpeng-l03-launched-in-europe/' },
    { label: 'Electrek', url: 'https://electrek.co/2026/07/16/xpeng-l03-pricing-tesla-model-y-europe/' },
    { label: 'CleanTechnica', url: 'https://cleantechnica.com/2026/08/07/xpeng-set-to-enter-the-philippines-with-the-globalized-mona/' },
    { label: 'InsideEVs', url: 'https://insideevs.com/news/802044/xpeng-mona-l03-europe-launch/' },
    { label: 'evpowered.co.uk', url: 'https://evpowered.co.uk/news/xpeng-l03-revealed-with-up-to-382bhp-ahead-of-2027-uk-launch/' },
    { label: 'EVKX', url: 'https://evkx.net/models/xpeng/l03/l03_71.2_kwh_awd_performance/' },
    { label: 'Wikipedia — XPeng Mona L03', url: 'https://en.wikipedia.org/wiki/XPeng_Mona_L03' },
    { label: 'TheNextWeb', url: 'https://thenextweb.com/news/xpeng-l03-turing-ai-chip-global-launch' },
    { label: 'ADAS & Autonomous Vehicle International', url: 'https://www.autonomousvehicleinternational.com/news/adas/xpeng-introduces-l03-with-next-generation-ai-cockpit-and-adas.html' },
    { label: 'Top Gear Philippines', url: 'https://www.topgear.com.ph/drives/car-reviews/xpeng-autonomous-driving-first-impressions-a6888-20260817-lfrm' },
    { label: 'CleanTechnica — Impresses In The Details', url: 'https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-1/' },
    { label: 'The Driven', url: 'https://thedriven.io/2026/07/03/xpeng-lo3-first-impressions-a-new-low-cost-electric-suv-that-could-take-brand-into-mainstream/' },
    { label: 'Xpeng newsroom — JuanMa Lopez appointment', url: 'https://www.xpeng.com/news/018fecf2a08d8fc2d8362c9e8d3a0126' },
    { label: 'CnEVPost — JuanMa Lopez appointment', url: 'https://cnevpost.com/2024/06/06/xpeng-appoints-juanma-lopez-as-vp-design/' },
    { label: 'Elbil RADAR — AWD Performance specs', url: 'https://elbilradar.com/ev_model/en/2550_xpeng_l03_awd_performance/' },
    { label: 'EV Database — AWD Performance specs', url: 'https://ev-database.org/car/3678/XPENG-L03-AWD-Performance' },
    { label: 'electrive.com — charging', url: 'https://www.electrive.com/2026/07/16/world-premiere-xpeng-l03-promises-rapid-charging-at-a-bargain-price/' },
    { label: 'Top Gear PH — drive modes', url: 'https://www.topgear.com.ph/news/car-news/xpeng-l03-2027-ph-teaser-a6888-20260717' },
    { label: 'CleanTechnica — interior details', url: 'https://cleantechnica.com/2026/07/23/xpeng-l03-impresses-in-the-details-part-2/' },
    { label: 'eletric-vehicles.com — first VLA 2.0 ride, Munich', url: 'https://eletric-vehicles.com/xpeng/inside-xpengs-first-ride-of-vla-2-0-on-european-roads-review/' },
    { label: 'CleanTechnica — VLA 2.0 in Munich', url: 'https://cleantechnica.com/2026/07/30/xpeng-vla-2-0-in-munich-taking-global-intelligent-driving-lead/' },
    { label: 'ArenaEV — VLA 2.0 testing in Germany', url: 'https://www.arenaev.com/xpeng_l03_testing_nextgen_autonomous_tech_in_germany_days_ahead_of_global_debut-news-6062.php' },
    { label: 'CleanTechnica — Volkswagen licenses VLA 2.0', url: 'https://cleantechnica.com/2026/03/03/volkswagen-becomes-xpengs-first-customer-for-vla-2-0-intelligent-driving-system/' },
    { label: 'CleanTechnica — VLA 2.0 v6.3.0 update (4D Perception, X-Foresight)', url: 'https://cleantechnica.com/2026/08/30/xpeng-drives-physical-ai-to-next-level/' },
    { label: 'YouTube — XPeng L03 Review & VLA 2.0 First Test', url: 'https://www.youtube.com/watch?v=SPrgE5bAMv8' },
    { label: 'Athlon NL — private lease catalog', url: 'https://www.athlon.com/nl' },
    { label: 'Ayvens NL — lease listings', url: 'https://www.ayvens.com/nl-nl/' },
    { label: 'xpeng.com NL — Snel leverbaar (quick delivery) pricing', url: 'https://www.xpeng.com/nl/quick-delivery' },
    { label: 'Gasgoo — Mona L03 double-shift production', url: 'https://autonews.gasgoo.com/articles/news/xpeng-overcomes-chip-shortage-adopts-double-shifts-to-accelerate-mona-l03-capacity-2086717743847194625' },
    { label: 'xpeng.guru — L03 lineup page (secondary/cross-check tier)', url: 'https://xpeng.guru/lineup/xpeng-l03/' },
    { label: 'CleanTechnica — XPeng launches in the Philippines', url: 'https://cleantechnica.com/2026/09/25/xpeng-launches-in-the-philippines-with-six-ev-variants/' },
    { label: 'ASTIG — L03 PH launch prices, REEV', url: 'https://astig.ph/xpeng-l03-philippines-launch-prices-reev-byd-atto-3-2026/' },
    { label: 'GizGuide — XPeng arrives in PH', url: 'https://www.gizguide.com/2026/09/xpeng-arrives-in-ph.html' },
    { label: 'CleanTechnica — VLA 2.0 vs Tesla FSD in Amsterdam', url: 'https://cleantechnica.com/2026/09/28/xpeng-vla-2-0-vs-tesla-fsd-in-amsterdam-part-1-xpeng-l03/' },
    { label: 'Macarel — Xpeng begins L03 deliveries in France, 3 Oct 2026', url: 'https://www.macarel.fr/xpeng-commence-a-livrer-son-l03-en-france-un-suv-electrique-a-partir-de-34-990-euros/' },
    { label: 'Lanta News — L03 Thailand pricing, 899,000–1,189,000 baht, 2 Oct 2026', url: 'https://lanta.news/articles/new-xpeng-l03-899-000' },
    { label: 'Auto Express (UK) — XPeng L03 review, 7 Oct 2026', url: 'https://www.autoexpress.co.uk/xpeng/370605/' },
    { label: 'What Car? (UK) — XPeng L03 review, 7 Oct 2026', url: 'https://www.whatcar.com/xpeng/l03/suv/review' },
    { label: 'AutoWeek (NL) — XPeng L03 full test, 8 Oct 2026', url: 'https://www.autoweek.nl/autotests/artikel/de-meer-dan-complete-xpeng-l03-is-maar-moeilijk-op-fouten-te-betrappen/' },
    { label: 'De Telegraaf (NL) — L03 review, 8 Oct 2026', url: 'https://www.telegraaf.nl/lifestyle/onderweg/xpeng-l03-biedt-veel-voor-35.000-euro-maar-kies-deze-ai-optie-van-5.000-euro-nog-niet/162759724.html' },
    { label: 'Bright.nl (NL) — L03 video review, 8 Oct 2026', url: 'https://www.bright.nl/videos/2144560/review-xpeng-l03-zet-europese-elektrische-auto-s-onder-druk-met-bizarre-prijs.html' },
    { label: 'sparneuwagen.de — L03 AWD Performance private lease, 8 Oct 2026', url: 'https://www.sparneuwagen.de/xpeng-l03-awd-performance-leasing-178023/' },
    { label: 'Autocar (UK) — XPeng L03 review, 7 Oct 2026', url: 'https://www.autocar.co.uk/car-review/xpeng/l03' },
    { label: 'AutoTrader (UK) — XPeng L03 review, 8 Oct 2026', url: 'https://www.autotrader.co.uk/content/car-reviews/xpeng-l03-review-2026' },
    { label: 'EVPowered (UK) — XPeng L03 review, 9 Oct 2026', url: 'https://evpowered.co.uk/electric-car-reviews/xpeng-l03/' },
    { label: 'CompleteCar.ie — XPeng L03 review, 8 Oct 2026', url: 'https://www.completecar.ie/xpeng-l03-review.html' },
    { label: 'ElectricDrives.tv — XPeng L03 review, 7 Oct 2026', url: 'https://electricdrives.tv/xpeng-l03-review-electric-suv-coupe-punches-above-its-price/' },
    { label: 'AutoTech Plus — XPeng L03 expert rating, 8 Oct 2026', url: 'https://autotech-plus.com/xpeng-l03-2027-onwards-expert-rating/' },
    { label: 'Mobilsiden.dk (DK) — XPeng L03 review, 7 Oct 2026', url: 'https://mobilsiden.dk/nyheder/opkoblede-biler/test-af-elbiler/xpeng-l03/' },
    { label: 'xpeng.com NL — official brochure / price ladder (29 Sep 2026)', url: 'https://www.xpeng.com/nl' },
    { label: 'xpeng.guru — EU lineup page (Bosch vs Turing ADAS tiering, revised EU figures)', url: 'https://xpeng.guru/lineup/xpeng-l03/' },
  ] satisfies Source[],
};

export type Research = typeof research;
