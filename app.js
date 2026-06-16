/* ============================================================
   The Murkland Times — Apple News-style reader
   Content sourced from the Swampers newspaper editions.
   ============================================================ */

const SECTIONS = {
  breaking:  { name: "Breaking",              color: "#e0312b" },
  politics:  { name: "Politics & Government", color: "#c0392b" },
  community: { name: "Community",             color: "#1f9d57" },
  business:  { name: "Business",              color: "#e08a2e" },
  memoriam:  { name: "In Memoriam",           color: "#6b6f8c" },
  newsroom:  { name: "From the Newsroom",     color: "#0a84ff" },
  notices:   { name: "Notices",               color: "#8a8a8e" },
};

/* ============================================================
   Inline SVG icon set (replaces all emoji — clean & professional)
   ============================================================ */
const ICONS = {
  search:   '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.7" y2="16.7"/>',
  moon:     '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  sun:      '<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  close:    '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  link:     '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  chevron:  '<polyline points="6 9 12 15 18 9"/>',
  back:     '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  expand:   '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
  check:    '<polyline points="20 6 9 17 4 12"/>',
  leaf:     '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
  doc:      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  newspaper:'<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2"/><line x1="7.5" y1="9" x2="13" y2="9"/><line x1="7.5" y1="12.5" x2="13" y2="12.5"/><line x1="7.5" y1="16" x2="10.5" y2="16"/>',
  megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h1l4.5 4V7L6 11H4a1 1 0 0 0-1 0z"/><path d="M9.5 7 18 4v16l-8.5-3"/><path d="M14 9a3 3 0 0 1 0 6"/>',
};
const icon = (name, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

/* Sponsors — every paper carries a sponsors spot */
const SPONSORS = [
  { name: "CMDBLOCK",          tag: "Minecraft command blocks, simplified", url: "https://cmdblock.org", img: "cmdblock.png", mono: "C", color: "#1f9d57" },
  { name: "Shrek-Fil-A",       tag: "The swamp's finest chicken",           url: "https://discord.gg/X8SGkiUW", mono: "S", color: "#e08a2e" },
  { name: "The Daily Emerald", tag: "Sister paper of the Swamp",            mono: "D", color: "#0a84ff" },
  { cta: true,                 tag: "2–4 iron ingots · bargaining welcome · DM Thankdapro" },
];

/* Articles, newest first within the feed logic. */
const ARTICLES = [
  /* ===== Edition #8 — Fri, Jun 14 (Exclusive / Shrek-Fil-A collab) ===== */
  {
    id: "porkys-funeral",
    section: "memoriam",
    title: "Porky's Funeral Draws the Whole Swamp to a Quiet Island",
    deck: "The community gathered near the stage to honor a short but sweet life — with one nearly-tragic interruption.",
    author: "The Murkland Times Staff",
    date: "June 14, 2026",
    iso: "2026-06-14",
    edition: "Edition #8 · Exclusive Paper",
    img: "ed8-funeral.jpg",
    read: "3 min read",
    lead: true,
    body: [
      "Yesterday, at 3pm GMT, the community — including Eric, 4thbob, dereqs, and Monarch — gathered around a small island near the stage to honor Porky's short but sweet life.",
      "In the middle of the funeral, pastators went up on stage at the request of Thankdapro to say a few words. The eulogy was beautiful and heartfelt, mentioning Porky's courage and his good looks — though Thankdapro, in his grief, forgot to bring Porky's wife, a cow named Steak, to the service.",
      "There was, however, one moment that nearly turned the memorial on its head. At the end, just before stepping off stage, pastators pulled out a porkchop. Thankdapro instantly drew his axe and tried to deal with him on the spot — cough, cut that part out — anyway, once things returned to normal, everyone came together to sign a book for Porky while the disc \"cat\" played quietly in the background.",
      "The full funeral and speech will be posted to YouTube for anyone in the community who couldn't make it in person.",
    ],
    quote: "In Porky we trust.",
  },
  {
    id: "shrek-fil-a-collab",
    section: "business",
    title: "Shrek-Fil-A & The Murkland Times Announce Official Partnership",
    deck: "Today's edition is a special collab issue — with a fresh look and more on the way.",
    author: "Thankdapro",
    date: "June 14, 2026",
    iso: "2026-06-14",
    edition: "Edition #8 · Exclusive Paper",
    img: "shreken-burger.jpg",
    read: "2 min read",
    body: [
      "As of yesterday, The Murkland Times has officially teamed up with the legendary Shrek-Fil-A.",
      "Because of this collaboration, today's paper is a special edition featuring an exclusive new design for our readers. While a fresh look is the headline feature of the collab right now, there may be even more exciting updates coming from this partnership soon.",
      "Stay tuned — the swamp's favorite chicken empire and its paper of record are just getting started.",
    ],
  },
  {
    id: "statue-marketplace",
    section: "community",
    title: "A Statue Marketplace Is Coming to Honor Porky",
    deck: "Thankdapro is feeling ambitious: a pop-up market by Porky's statue, with brands rumored to include Shrek-Fil-A.",
    author: "Thankdapro",
    date: "June 14, 2026",
    iso: "2026-06-14",
    edition: "Edition #8",
    img: "swamp-scroll.png",
    read: "2 min read",
    body: [
      "Thankdapro is feeling very ambitious today and has decided to build a marketplace near Porky's statue — both to honor him and to give the community a place to meet.",
      "The grand opening will feature a pop-up market with various brands, potentially including the one and only Shrek-Fil-A.",
      "There is no confirmed launch date yet, but get ready for what might be the most epic community event ever.",
    ],
  },

  /* ===== Edition #7 — Fri, Jun 12 ===== */
  {
    id: "porky-death",
    section: "memoriam",
    title: "Community Mourns the Death of Porky the Pig",
    deck: "Thankdapro's beloved pig, “Porkchop da pig :)”, has passed. A sticker drive aims to make him permanent.",
    author: "The Murkland Times Staff",
    date: "June 12, 2026",
    iso: "2026-06-12",
    edition: "Edition #7",
    img: "ed7-porky.jpg",
    read: "2 min read",
    lead: true,
    body: [
      "The community is in mourning following the sudden passing of Thankdapro's beloved pig, \"Porkchop da pig :)\" — affectionately known as Porky — announced on Friday.",
      "Temporary Monarch UI for Squid addressed the tragedy directly, issuing a firm warning to whoever was responsible for the pig's demise. Yesterday, a formal and somber goodbye message was posted in the news channel on behalf of The Murkland Times.",
      "To honor his memory, Thankdapro is encouraging all residents to equip the official Porky sticker so that he can be added to the server permanently.",
    ],
    quote: "In Porky we trust.",
  },
  {
    id: "aby-leaves",
    section: "newsroom",
    title: "Aby Departs The Murkland Times for Higher Office",
    deck: "Our beloved reporter steps down, citing a rule against serving in government and the press at once.",
    author: "The Murkland Times Staff",
    date: "June 12, 2026",
    iso: "2026-06-12",
    edition: "Edition #7",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "Our beloved reporter Aby has officially departed from The Murkland Times team. She leaves for a major career milestone, stating exactly: \"i cannot be monarch or parliament while being part of an organisation.\"",
      "While the newsroom will heavily miss her, the community wishes her the absolute best of luck in her upcoming leadership roles.",
      "W Aby for being with us.",
    ],
  },
  {
    id: "thankdapro-sad",
    section: "newsroom",
    title: "From the CEO: A Hard Week, and What Comes Next",
    deck: "Mourning Porky, processing Aby's departure, and still waiting on those website suggestions.",
    author: "Thankdapro, CEO",
    date: "June 12, 2026",
    iso: "2026-06-12",
    edition: "Edition #7",
    img: "swamp-foggy.jpg",
    read: "1 min read",
    body: [
      "Our CEO is sad — likely mourning Porky, processing Aby's departure, and facing a continued lack of website suggestions.",
      "Our reporters will take over coverage the week after next. Have a good day. Adios.",
      "— Thankdapro, CEO of The Murkland Times. In Porky we trust.",
    ],
  },

  /* ===== Edition #6 — Mon, Jun 7 ===== */
  {
    id: "terrorist-griefing",
    section: "breaking",
    title: "Terrorist Griefing Attack Decimates Squid's Server",
    deck: "Arson and looting hit the Monarch's personal map. Manhunts are underway as the motives stay unknown.",
    author: "The Murkland Times Staff",
    date: "June 7, 2026",
    iso: "2026-06-07",
    edition: "Edition #6",
    img: "ed6-griefing.jpg",
    read: "2 min read",
    lead: true,
    body: [
      "At 8:30 AM AEST, Temporary Monarch UI for Squid confirmed a targeted attack on his personal Minecraft server. A wave of arson and looting decimated the map, with key items like tridents and heavy loot from caves stolen. The culprits and their motives remain unknown.",
      "While government personnel investigate, an enraged collective of Swampers has launched localized manhunts to track down the attackers.",
      "Following recent terrorist recruitment ads in national channels, Royal Advisor Aby has agreed to an exclusive interview with The Murkland Times to discuss immediate response strategies and structural security updates.",
    ],
    credit: "Art made by Moony 5",
  },
  {
    id: "flag-release",
    section: "politics",
    title: "Swampers Flag Officially Released",
    deck: "The president unveils a national flag inspired by The Goose Lord's winning design — with Shrek watching from the banner.",
    author: "The Murkland Times Staff",
    date: "June 7, 2026",
    iso: "2026-06-07",
    edition: "Edition #6",
    img: "flag-flower.png",
    read: "1 min read",
    body: [
      "The president has officially designed a new flag for the nation, heavily inspired by The Goose Lord's winning election design — for which he had gotten permission.",
      "While Shrek has been replaced on the main flag, he hasn't disappeared entirely. He is still watching over the community from the server banner.",
    ],
  },
  {
    id: "thankdapro-mad",
    section: "newsroom",
    title: "Thankdapro Mad (Please Send Website Suggestions)",
    deck: "The CEO is, most probably, mad. The cause: an empty suggestions box.",
    author: "Thankdapro, CEO",
    date: "June 7, 2026",
    iso: "2026-06-07",
    edition: "Edition #6",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "Yeah, our CEO is mad — most probably because no one is putting in website suggestions. :(",
      "Please put website suggestions.",
    ],
  },

  /* ===== Edition #5 — Mon, Jun 1 ===== */
  {
    id: "plains-threat",
    section: "politics",
    title: "Is the Plains a Threat? “The Ravens” Flyer Raises Alarm",
    deck: "A recruitment ad promising “Conquerors” and “Powerful PvPers” has the community on edge.",
    author: "The Murkland Times Staff",
    date: "June 1, 2026",
    iso: "2026-06-01",
    edition: "Edition #5",
    img: "ed5-ravens.jpg",
    read: "2 min read",
    lead: true,
    body: [
      "A recruitment flyer for a group called \"The Ravens\" was spotted in The Daily Emerald propaganda channel on Sunday. Posted by a Plains member, the message invites players to join a democratic group — but quickly pivots to calling themselves \"Conquerors\" and \"Powerful PvPers\" on a mission to \"take the entire SMP over.\"",
      "While no one knows yet whether the group poses a real danger or is simply boasting, the aggressive text has left the community wondering: is the Plains faction a threat?",
    ],
  },
  {
    id: "family-tree",
    section: "community",
    title: "The Swampers Family Tree Becomes Official",
    deck: "A joke nickname from GhostTheEnby spiraled into a community-maintained relationship chart.",
    author: "The Murkland Times Staff",
    date: "June 1, 2026",
    iso: "2026-06-01",
    edition: "Edition #5",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "A joke nickname by GhostTheEnby — claiming to be Eric and Aby's son — sparked a community meme yesterday.",
      "Fueled by a minor error on the Swampers website, the joke took off so much that an official chart tracking the fictional relations was launched, hosted over on Family Echo for anyone who wants to trace the lineage.",
    ],
    links: [{ label: "Open the family tree", url: "https://www.familyecho.com" }],
  },
  {
    id: "new-meme",
    section: "community",
    title: "A New Meme Arises on the Official Website",
    deck: "The family-tree gag has graduated to the Swampers site sidebar as a fake advertisement.",
    author: "The Murkland Times Staff",
    date: "June 1, 2026",
    iso: "2026-06-01",
    edition: "Edition #5",
    img: "swamp-water.webp",
    read: "1 min read",
    body: [
      "The running family-tree joke has now made its way to the official Swampers website's sidebar.",
      "The community's favorite new meme is now prominently displayed as a fictional advertisement for all visitors to see.",
    ],
  },

  /* ===== Edition #4 — Fri, May 22 ===== */
  {
    id: "ceo-message",
    section: "newsroom",
    title: "A Message From the CEO: We're Going Weekly",
    deck: "An apology for the gap, and the reason behind the new schedule.",
    author: "Thankdapro, CEO",
    date: "May 22, 2026",
    iso: "2026-05-22T18",
    edition: "Edition #4",
    img: "ed4-ceo.jpg",
    read: "1 min read",
    body: [
      "Quick message from the CEO of The Murkland Times here. Sorry for not posting in a bit — and I'm sorry to anyone who read our updates daily.",
      "We are switching from daily to weekly, though, because our main reporter, Aby, became a cabinet member. So kudos to her — but it does make things a lot busier for her, which is a bit of a challenge for us.",
      "Anyways, I hope everyone has a good day.",
    ],
  },
  {
    id: "official-website",
    section: "newsroom",
    title: "The Swamp Goes Digital: Official Website Launches",
    deck: "Acting President UI for Squid announces a community site built by CEO Thankdapro.",
    author: "The Murkland Times Staff",
    date: "May 22, 2026",
    iso: "2026-05-22T17",
    edition: "Edition #4",
    img: "swamp-water.webp",
    read: "1 min read",
    body: [
      "The Swamp officially went digital yesterday. At 3:58 PM PST, Acting President UI for Squid announced the launch of a new community website developed by CEO Thankdapro.",
      "The site is already seeing steady traffic at thankdapro.github.io/swampers. While currently on a sub-domain, plans for a custom domain are already in the works as the platform grows.",
    ],
    links: [{ label: "Visit the Swampers website", url: "https://thankdapro.github.io/swampers/" }],
  },
  {
    id: "switching-weekly",
    section: "newsroom",
    title: "Why We're Switching to Weekly Papers",
    deck: "Balancing the paper with real-life commitments — and a reporter's move into the cabinet.",
    author: "The Murkland Times Staff",
    date: "May 22, 2026",
    iso: "2026-05-22T16",
    edition: "Edition #4",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "The Murkland Times is switching from a daily to a weekly schedule. Our lead reporter, Aby, has taken a cabinet position, and the rest of our staff must balance the paper with real-life commitments.",
      "We apologize for the change, but remain dedicated to quality coverage.",
    ],
  },

  /* ===== Edition #3 — Fri, May 22 (Interview / Flag Poll) ===== */
  {
    id: "president-interview",
    section: "politics",
    title: "Exclusive: A Candid Interview With President UI for Squid",
    deck: "On leadership, stress, the constitution, and why every biome's voice matters.",
    author: "Abyss Mirage",
    date: "May 22, 2026",
    iso: "2026-05-22T15",
    edition: "Edition #3",
    img: "propaganda.png",
    read: "4 min read",
    lead: true,
    body: [
      "As the official server opening approaches, acting president UI for Squid recently sat down with The Murkland Times to discuss the challenges of leadership and the future of the community.",
      "In a candid interview, the President admitted to feeling a mixture of tiredness and stress — largely due to external factors and the rise of new groups. Despite these pressures, the President remains dedicated to ensuring members are not oppressed, and finds genuine fulfillment in assisting the community with their questions.",
      "The administration's primary goal for the current term is to establish a solid foundation. UI for Squid emphasized that the government's role is strictly to protect the citizens, allowing them the freedom to shape the Swamp into whatever they desire. Current policy decisions are being held until the results of the constitution drafting are finalized — a process the President is watching closely.",
      "The administration has already faced significant hurdles, which were swiftly resolved but left challenges behind for the community.",
      "As a final message to the public, President UI for Squid urged everyone to participate in the democratic process.",
    ],
    quote: "Make sure you vote. Every individual's unique opinion deserves to be heard, regardless of their biome or affiliation.",
  },
  {
    id: "flag-poll",
    section: "politics",
    title: "After Weeks of Designs, the National Flag Poll Opens",
    deck: "A community-driven search for a banner reaches a milestone — with green and lily-pad motifs leading the way.",
    author: "Echo Husk",
    date: "May 22, 2026",
    iso: "2026-05-22T14",
    edition: "Edition #3",
    img: "flag.png",
    read: "3 min read",
    body: [
      "The search for a national symbol reached a major milestone today as the official flag poll opened at 3:22 PM CST. The initiative, originally sparked by user DoubleJ1123 on May 13th, aims to establish an official banner for government buildings, military branches, and general use across the nation.",
      "Following the initial proposal, a wave of creativity took over the community. Residents used tools like the Planet Minecraft Banner Editor to submit various designs. Contributors such as UI for Squid, A Quagmire to Work With, e9x6, Moony 5, and DoubleJ1123 even expanded beyond standard banners to draft unique flag concepts.",
      "On May 16th, the conversation shifted toward standardizing the flag's traits. User Luxurious suggested focusing on specific national symbols — heavy use of green and lily-pad motifs — rather than individual drafts. While President UI for Squid originally planned to wait until after the presidential elections, the overwhelming community output led to the poll's launch today.",
      "The current poll features a wide assortment of resident creations, alongside surprise bonus entries from UI for Squid and Burger Man. Early voting shows a design by user A (idk_6830) leading the pack, with other submissions trailing closely as runners-up.",
      "Beyond aesthetics, the final design is expected to serve as a symbol of unity — a common banner to represent the Swamp's strength and peace as it solidifies its place as a leading nation. Residents are encouraged to cast their votes in the flag poll channel immediately.",
    ],
    quote: "We are the only nation without a flag. I'd seen some really good designs that I thought everyone would really like having as our flag.",
  },

  /* ===== Edition #2 — Fri, May 22 ===== */
  {
    id: "cabinet-eric",
    section: "politics",
    title: "A New Face Emerges in the Cabinet",
    deck: "President UI for Squid promotes Eric after a community poll — who promptly founds a cult called “Squit.”",
    author: "The Murkland Times Staff",
    date: "May 22, 2026",
    iso: "2026-05-22T13",
    edition: "Edition #2",
    img: "ed2-cabinet.jpg",
    read: "1 min read",
    lead: true,
    body: [
      "President UI for Squid has promoted Eric to the Cabinet following a successful community poll. The vote came in at 32 thumbs up, 1 thumbs down, and 6 other.",
      "The appointment doubles the Cabinet staff alongside Burger Man.",
      "Immediately after his appointment, Eric founded a cult by the name of \"Squit,\" which is currently open to all members who want to join.",
    ],
  },
  {
    id: "dope-wizard",
    section: "community",
    title: "The Birth of the “Dope Ass Wizard”",
    deck: "A simple role request to the President ends with the only reasonable response: “lol, yeah.”",
    author: "The Murkland Times Staff",
    date: "May 22, 2026",
    iso: "2026-05-22T12",
    edition: "Edition #2",
    img: "swamp-water.webp",
    read: "1 min read",
    body: [
      "As of yesterday, a user by the name of \"Bdawg\" asked our president, UI for Squid, for the custom role of \"The Dope Ass Wizard.\"",
      "As UI for Squid shared the chat, Bdawg had asked him: \"When you have the time, are you allowed to give me a custom role? If so, I would like to be 'Dope Ass Wizard Man.'\"",
      "Squid responded: \"lol, yeah.\"",
    ],
  },
  {
    id: "job-board",
    section: "business",
    title: "Job Board: Who's Hiring in the Swamp",
    deck: "Shrek-Fil-A needs employees (paycheck: infinite food). The Times needs a designer.",
    author: "Thankdapro",
    date: "May 22, 2026",
    iso: "2026-05-22T11",
    edition: "Edition #3",
    img: "swamp-sunset.jpg",
    read: "1 min read",
    body: [
      "Shrek-Fil-A — In need of employees. No experience required. Paycheck is infinite food.",
      "The Murkland Times — In need of a graphic designer. At least 2 months of experience. No paycheck (at the moment).",
      "Please DM Thankdapro if you are hiring and would like to add your company to the job board.",
    ],
  },
  {
    id: "new-spawn-city",
    section: "community",
    title: "First Look: New Spawn City Reveal",
    deck: "The Daily Emerald's CEO drops close-up photos of the future capital ahead of the server opening.",
    author: "Thankdapro",
    date: "May 22, 2026",
    iso: "2026-05-22T10",
    edition: "Edition #3",
    img: "ed3-spawncity.jpg",
    read: "1 min read",
    body: [
      "The Daily Emerald's CEO released photos of New Spawn City yesterday. This close-up reveal gives residents their first look at the future capital, sparking massive excitement across the community as the server opening nears.",
      "The exclusive photos were released in the announcements channel in the Daily Emerald server.",
    ],
  },

  /* ===== Edition #1 — Thu, May 21 ===== */
  {
    id: "discord-invasion",
    section: "breaking",
    title: "Discord Server Invasion Prompts New Security Measures",
    deck: "After a “Dark Forest” member breached the server, leadership rolls out applications and possible background checks.",
    author: "The Murkland Times Staff",
    date: "May 21, 2026",
    iso: "2026-05-21T12",
    edition: "Edition #1",
    img: "ed1-discord.jpg",
    read: "1 min read",
    lead: true,
    body: [
      "Yesterday, a member of the \"Dark Forest\" group invaded the Discord server. In response, President UI for Squid launched a new application system to vet all future members.",
      "Leadership is also considering background checks for everyone currently in the server. All messages related to the incident have been removed to restore order.",
    ],
  },
  {
    id: "shrek-fil-a-rise",
    section: "business",
    title: "The Rise of “Shrek-Fil-A”",
    deck: "The swamp-themed chicken craze is dominating every channel. Will a rival challenge the food throne?",
    author: "The Murkland Times Staff",
    date: "May 21, 2026",
    iso: "2026-05-21T11",
    edition: "Edition #1",
    img: "swamp-water.webp",
    read: "1 min read",
    body: [
      "With Shrek-Fil-A currently dominating every channel, the community is buzzing with speculation.",
      "While the original founder of the swamp-themed chicken craze has been identified as \"Sheekeh Cathy / Taflum,\" the big question is whether a rival will emerge to challenge the food throne.",
    ],
    links: [{ label: "Join Shrek-Fil-A on Discord", url: "https://discord.gg/X8SGkiUW" }],
  },
  {
    id: "were-hiring",
    section: "newsroom",
    title: "We're Hiring — Join The Murkland Times",
    deck: "Officially launched and expanding coverage. Reporters, a designer, and an interviewer wanted.",
    author: "The Murkland Times Staff",
    date: "May 21, 2026",
    iso: "2026-05-21T10",
    edition: "Edition #1",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "Join the team. The Murkland Times officially launched today, and we are hiring to expand our coverage.",
      "We need: 2 Reporters (breaking news), 1 Designer (layout & visuals), and 1 Interviewer (get the scoops).",
      "Interested? Contact Thankdapro to apply.",
    ],
  },

  /* ===== Notices / mini-articles ===== */
  {
    id: "notice-funeral-details",
    section: "notices",
    title: "Notice: Details for Porky's Funeral",
    deck: "Dress code, gifts, and one firm rule about weapons.",
    author: "Thankdapro",
    date: "June 13, 2026",
    iso: "2026-06-13",
    edition: "Mini Article",
    img: "swamp-foggy.jpg",
    read: "1 min read",
    body: [
      "As announced yesterday, Porky the pig has died. I'll be hosting a funeral for him on June 14th at 12pm GMT, and the location will be right near spawn.",
      "Everyone is recommended to wear a suit or a dress, and please bring a gift or something for the memorial. Note that no weapons are allowed — but armor is allowed at the service if it is formal wear.",
      "We wish you all a great day, and please keep in mind that the date may change.",
    ],
  },
  {
    id: "notice-poll-event",
    section: "notices",
    title: "Poll Event: How Often Should We Publish?",
    deck: "Vote 🐸 for every 2–3 days, or ❌ to keep it the same.",
    author: "The Murkland Times Staff",
    date: "May 23, 2026",
    iso: "2026-05-23",
    edition: "Mini Article",
    img: "swamp-water.webp",
    read: "1 min read",
    body: [
      "Vote 🐸 if we should post the paper every 2–3 days, or ❌ for it to stay the same.",
      "Other ideas go in a thread.",
    ],
  },
  {
    id: "notice-job-board-dm",
    section: "notices",
    title: "Special Announcement: Hiring? Get on the Job Board",
    deck: "A quick word from the newsroom.",
    author: "The Murkland Times Staff",
    date: "May 22, 2026",
    iso: "2026-05-22T09",
    edition: "Mini Article",
    img: "swamp-forest.webp",
    read: "1 min read",
    body: [
      "Please DM Thankdapro if you are hiring people, so he can add it to the Job Board.",
    ],
  },

];

/* ============================================================
   Papers (editions). Each = one printed page; newest first.
   `png` = the original front-page image; `pdf` = a custom document
   that came with the paper; `cover` = card image when there's no png.
   ============================================================ */
const PAPERS = [
  { id: "ed8",  label: "Edition #8", tag: "Exclusive", date: "June 14, 2026", png: "ed8.png",
    stories: ["porkys-funeral", "statue-marketplace", "shrek-fil-a-collab"] },
  { id: "ed7",  label: "Edition #7", date: "June 12, 2026", png: "ed7.png",
    stories: ["porky-death", "aby-leaves", "thankdapro-sad"] },
  { id: "ed6",  label: "Edition #6", date: "June 7, 2026", png: "ed6.png",
    stories: ["terrorist-griefing", "flag-release", "thankdapro-mad"] },
  { id: "ed5",  label: "Edition #5", date: "June 1, 2026", png: "ed5.png",
    stories: ["plains-threat", "family-tree", "new-meme"] },
  { id: "ed4",  label: "Edition #4", date: "May 22, 2026", png: "ed4.png",
    stories: ["ceo-message", "official-website", "switching-weekly"] },
  { id: "ed3",  label: "Edition #3", date: "May 22, 2026", png: "ed3.png",
    stories: ["president-interview", "flag-poll", "job-board", "new-spawn-city"] },
  { id: "ed2",  label: "Edition #2", date: "May 22, 2026", png: "ed2.png",
    stories: ["cabinet-eric", "dope-wizard"] },
  { id: "ed1",  label: "Edition #1", tag: "Premiere", date: "May 21, 2026", png: "ed1.png",
    stories: ["discord-invasion", "shrek-fil-a-rise", "were-hiring"] },
];
const paperById = id => PAPERS.find(p => p.id === id);
const paperOfArticle = aid => PAPERS.find(p => p.stories.includes(aid));
const paperLead = p => byId(p.stories[0]);
const paperCover = p => p.cover || p.png || (paperLead(p) && paperLead(p).img);

/* ============================================================
   Rendering
   ============================================================ */

const byId = id => ARTICLES.find(a => a.id === id);
const $ = (sel, el = document) => el.querySelector(sel);

function cardImage(a) {
  return `<div class="thumb"><img loading="lazy" src="${a.img}" alt=""></div>`;
}

function kicker(a) {
  const s = SECTIONS[a.section];
  return `<span class="kicker" style="color:${s.color}">${s.name.toUpperCase()}</span>`;
}

function metaLine(a) {
  return `<span class="card-meta">${a.author} · ${a.read}</span>`;
}

/* Lead card (large, image-forward) */
function leadCard(a) {
  return `
  <a class="story lead reveal" href="#/a/${a.id}">
    <div class="thumb big"><img src="${a.img}" alt=""></div>
    <div class="story-text">
      ${kicker(a)}
      <h2>${a.title}</h2>
      <p class="deck">${a.deck}</p>
      ${metaLine(a)}
    </div>
  </a>`;
}

/* Standard card */
function card(a, variant = "") {
  return `
  <a class="story ${variant} reveal" href="#/a/${a.id}">
    ${cardImage(a)}
    <div class="story-text">
      ${kicker(a)}
      <h3>${a.title}</h3>
      <p class="deck">${a.deck}</p>
      ${metaLine(a)}
    </div>
  </a>`;
}

/* Compact list row (no big image) */
function listRow(a) {
  const s = SECTIONS[a.section];
  return `
  <a class="row reveal" href="#/a/${a.id}">
    <div class="row-text">
      <span class="kicker" style="color:${s.color}">${s.name.toUpperCase()}</span>
      <h4>${a.title}</h4>
      <span class="card-meta">${a.author} · ${a.read}</span>
    </div>
    <div class="row-thumb"><img loading="lazy" src="${a.img}" alt=""></div>
  </a>`;
}

function sectionHeader(title, color) {
  return `<div class="section-head"><span class="bar" style="background:${color}"></span><h2>${title}</h2></div>`;
}

function paperCard(p, featured) {
  const lead = paperLead(p);
  const cover = paperCover(p);
  const count = p.stories.length;
  const tag = p.tag ? `<span class="paper-tag">${p.tag}</span>` : "";
  const extra = p.pdf ? " · PDF" : "";
  return `
  <a class="paper-card reveal${featured ? " featured" : ""}" href="#/p/${p.id}" target="_blank" rel="noopener">
    <div class="paper-cover">
      <img loading="lazy" src="${cover}" alt="${p.label}">
      ${tag}
    </div>
    <div class="paper-meta">
      <span class="paper-label">${p.label} · ${p.date}</span>
      <h3 class="paper-head">${lead ? lead.title : p.label}</h3>
      <span class="paper-count">${count} ${count === 1 ? "story" : "stories"}${extra}</span>
    </div>
  </a>`;
}

function renderFeed() {
  const app = $("#app");
  document.documentElement.classList.remove("modal-open");
  window.scrollTo(0, 0);

  const newest = PAPERS.slice(0, 3);   // newest 3 papers
  const older  = PAPERS.slice(3);

  app.innerHTML = `
  ${breakingTicker()}
  ${channelHeader()}

  <main class="feed">
    <div class="today-label"><span>LATEST PAPERS</span><time>Monday, June 15</time></div>

    <section class="papers-grid lead-papers">
      ${newest.map(p => paperCard(p, true)).join("")}
    </section>

    <div class="older-wrap">
      <button class="older-btn" id="olderBtn" aria-expanded="false"><span>Older papers</span><span class="chev">${icon("chevron")}</span></button>
    </div>

    <section class="papers-grid older-papers" id="olderPapers" hidden>
      ${older.map(p => paperCard(p, false)).join("")}
    </section>
  </main>
  ${siteFooter()}`;
}

function breakingTicker() {
  // Only the latest 3 papers, looped for a seamless marquee.
  const one = PAPERS.slice(0, 3).map(p => {
    const lead = paperLead(p);
    return `<a class="ticker-item" href="#/p/${p.id}" target="_blank" rel="noopener"><b>${p.label}:</b> ${lead ? lead.title : p.label}</a>`;
  }).join("");
  const half = one + one;   // widen one loop-half so the marquee fills the bar
  return `
  <div class="ticker" aria-label="Latest papers ticker">
    <span class="ticker-label"><span class="dot"></span>BREAKING</span>
    <div class="ticker-viewport">
      <div class="ticker-track">${half}${half}</div>
    </div>
  </div>`;
}

function channelHeader() {
  return `
  <header class="channel">
    <div class="aurora" aria-hidden="true"></div>
    <div class="channel-inner">
      <div class="logo-badge"><img src="flag-flower.png" alt=""></div>
      <p class="channel-eyebrow">CHANNEL · THE SWAMP</p>
      <h1 class="masthead">The Murkland Times</h1>
      <p class="tagline">All the news fit to sink in the swamp.</p>
    </div>
  </header>`;
}

function siteFooter() {
  return `
  <footer class="site-footer">
    <div class="foot-inner">
      <p class="foot-mast">The Murkland Times</p>
      <p class="foot-credits">An independent community paper · Founded 2026 in The Swamp</p>
      <p class="foot-trust">In Porky we trust.</p>
    </div>
  </footer>`;
}

/* ===== One story inside a paper report ===== */
function storyBlock(a, isTop) {
  const s = SECTIONS[a.section];
  const quoteAt = a.quote ? Math.floor(a.body.length / 2) : -1;
  let paras = a.body.map((para, i) => {
    let html = `<p>${para}</p>`;
    if (i === quoteAt) html += `<blockquote class="pull">“${a.quote}”</blockquote>`;
    return html;
  }).join("");
  if (a.quote && a.body.length <= 2) paras += `<blockquote class="pull">“${a.quote}”</blockquote>`;

  const links = (a.links && a.links.length) ? `
    <div class="story-links">
      ${a.links.map(l => `<a class="story-link" href="${l.url}" target="_blank" rel="noopener">${icon("link")}<span>${l.label}</span></a>`).join("")}
    </div>` : "";

  // Only the TOP story of a paper keeps its image (if it has one).
  // Pressing the photo opens it in the lightbox ("that thing").
  const ext = a.img ? a.img.split(".").pop() : "png";
  const fig = (isTop && a.img) ? `
    <figure class="story-fig">
      <button class="photo-zoom" data-lightbox="${a.img}" data-dl="murkland-${a.id}.${ext}" aria-label="View photo full size">
        <img loading="lazy" src="${a.img}" alt="">
        <span class="zoom-hint">${icon("expand")}</span>
      </button>
      ${a.credit ? `<figcaption>${a.credit}</figcaption>` : ""}
    </figure>` : "";

  return `
  <section class="story-block reveal">
    <span class="kicker" style="color:${s.color}">${s.name.toUpperCase()}</span>
    <h2 class="story-title">${a.title}</h2>
    <p class="story-deck">${a.deck}</p>
    ${fig}
    <div class="art-body">${paras}${links}</div>
  </section>`;
}

/* ===== Sponsors spot (every paper carries one) ===== */
function sponsorsBlock() {
  const cards = SPONSORS.map(s => {
    if (s.cta) {
      return `
      <div class="sponsor sponsor-cta">
        <span class="sponsor-text"><b>Advertise here</b><small>${s.tag}</small></span>
      </div>`;
    }
    const tag = s.url ? "a" : "div";
    const attr = s.url ? ` href="${s.url}" target="_blank" rel="noopener"` : "";
    const badge = s.img
      ? `<img class="sponsor-logo" src="${s.img}" alt="${s.name}">`
      : `<span class="sponsor-mono" style="background:${s.color}">${s.mono}</span>`;
    return `
    <${tag} class="sponsor${s.img ? " has-logo" : ""}"${attr}>
      ${badge}
      <span class="sponsor-text"><b>${s.name}</b><small>${s.tag}</small></span>
    </${tag}>`;
  }).join("");
  return `
  <section class="sponsors">
    <div class="sponsors-head">${icon("megaphone")}<h3>Sponsors</h3></div>
    <div class="sponsors-grid">${cards}</div>
  </section>`;
}

/* ===== Paper report (full page — opens in its own tab) ===== */
function renderPaper(id) {
  const p = paperById(id);
  const app = $("#app");
  document.documentElement.classList.remove("modal-open");
  window.scrollTo(0, 0);
  if (!p) { location.hash = "#/"; return; }

  const stories = p.stories.map(byId).filter(Boolean);
  const dlName = `The-Murkland-Times-${p.id}.png`;
  const body = stories.map((a, i) => storyBlock(a, i === 0)).join(`<hr class="story-sep">`);

  // "View original page" opens the front-page scan in the lightbox (download + X).
  const original = p.png ? `
    <div class="paper-actions">
      <button class="paper-act" data-lightbox="${p.png}" data-dl="${dlName}">${icon("expand")}<span>View original page</span></button>
    </div>` : "";

  app.innerHTML = `
  <div class="reader-bar">
    <a class="back" href="#/">${icon("back")}<span>The Murkland Times</span></a>
  </div>

  <article class="reader paper-report">
    <p class="art-kicker">${p.label.toUpperCase()}${p.tag ? " · " + p.tag.toUpperCase() : ""} · ${p.date.toUpperCase()}</p>
    <h1 class="art-title">The Murkland Times</h1>
    ${original}
    ${body}
    ${sponsorsBlock()}
    <p class="art-end">The Murkland Times · ${p.label}</p>
  </article>

  ${siteFooter()}`;
}

/* ===== Photo / page lightbox ("that thing": view big, download, X out) ===== */
function openLightbox(src, dlName) {
  closeLightbox();
  const ov = document.createElement("div");
  ov.className = "lightbox";
  ov.setAttribute("role", "dialog");
  ov.setAttribute("aria-modal", "true");
  ov.innerHTML = `
    <div class="lightbox-scrim" data-lbclose></div>
    <div class="lightbox-inner">
      <div class="lightbox-bar">
        <a class="pv-btn pv-download" href="${src}" download="${dlName || "image.png"}">${icon("download")}<span>Download</span></a>
        <button class="pv-btn pv-x" data-lbclose aria-label="Close">${icon("close")}</button>
      </div>
      <img class="lightbox-img" src="${src}" alt="">
    </div>`;
  document.body.appendChild(ov);
  document.documentElement.classList.add("modal-open");
}
function closeLightbox() {
  const ov = document.querySelector(".lightbox");
  if (ov) ov.remove();
  document.documentElement.classList.remove("modal-open");
}

/* ===== Router ===== */
function route() {
  const hash = location.hash || "#/";
  let m;
  if ((m = hash.match(/^#\/p\/(.+)$/))) {
    renderPaper(decodeURIComponent(m[1]));
  } else if ((m = hash.match(/^#\/a\/(.+)$/))) {
    // legacy single-article links → redirect to the paper that contains it
    const p = paperOfArticle(decodeURIComponent(m[1]));
    if (p) { location.hash = "#/p/" + p.id; return; }
    renderFeed();
  } else {
    renderFeed();
  }
  enhance();
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

// "Older papers" toggle (delegated, survives re-renders)
document.addEventListener("click", e => {
  const b = e.target.closest("#olderBtn");
  if (!b) return;
  const panel = document.getElementById("olderPapers");
  if (!panel) return;
  const open = panel.hidden;
  panel.hidden = !open;
  b.setAttribute("aria-expanded", open ? "true" : "false");
  b.innerHTML = `<span>${open ? "Fewer papers" : "Older papers"}</span><span class="chev">${icon("chevron")}</span>`;
  // Reveal the newly-shown cards immediately (they start hidden for scroll-reveal).
  if (open) panel.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
});

// Photo / page lightbox: open on [data-lightbox], close on scrim/X/Esc
document.addEventListener("click", e => {
  const open = e.target.closest("[data-lightbox]");
  if (open) { e.preventDefault(); openLightbox(open.getAttribute("data-lightbox"), open.getAttribute("data-dl")); return; }
  if (e.target.closest("[data-lbclose]")) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});

/* ===== ReactBits "Count Up" — the followers number ticks up ===== */
function initRBCountUp() {
  const el = document.querySelector(".followers");
  if (!el || el.dataset.counted) return;
  const m = el.textContent.match(/([\d,]+)/);
  if (!m) return;
  const target = parseInt(m[1].replace(/,/g, ""), 10);
  if (!target) return;
  const rest = el.textContent.slice(m.index + m[1].length);
  const fmt = n => n.toLocaleString("en-US");
  el.dataset.counted = "1";
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof requestAnimationFrame !== "function") {
    el.textContent = fmt(target) + rest; return;
  }
  const dur = 1400; let start = null;
  function frame(t) {
    if (start === null) start = t;
    const k = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(target * eased)) + rest;
    if (k < 1) requestAnimationFrame(frame);
    else el.textContent = fmt(target) + rest;
  }
  requestAnimationFrame(frame);
}

/* ===== ReactBits "Pill Nav" — sliding highlight in the top-bar nav ===== */
function initRBPillNav() {
  const ul = document.querySelector(".nav-links");
  if (!ul || ul.dataset.pill) return;
  ul.dataset.pill = "1";
  const pill = document.createElement("span");
  pill.className = "nav-pill";
  ul.appendChild(pill);
  const links = Array.prototype.slice.call(ul.querySelectorAll("a"));
  const activeLink = () => ul.querySelector("a.active") || links[0];
  function moveTo(el) {
    if (!el) return;
    const ur = ul.getBoundingClientRect(), r = el.getBoundingClientRect();
    pill.style.width = (r.width + 18) + "px";
    pill.style.transform = "translateX(" + (r.left - ur.left - 9) + "px)";
    pill.style.opacity = "1";
  }
  links.forEach(a => a.addEventListener("mouseenter", () => moveTo(a)));
  ul.addEventListener("mouseleave", () => moveTo(activeLink()));
  window.addEventListener("resize", () => moveTo(activeLink()));
  setTimeout(() => moveTo(activeLink()), 30);
}

/* ===== Light / dark theme toggle ===== */
function effectiveTheme() {
  const explicit = document.documentElement.getAttribute("data-theme");
  if (explicit === "dark" || explicit === "light") return explicit;
  return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ? "dark" : "light";
}
function syncThemeIcon() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const dark = effectiveTheme() === "dark";
  btn.innerHTML = dark ? icon("sun") : icon("moon");   // icon shows the mode you'd switch TO
  btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
document.addEventListener("click", e => {
  if (!e.target.closest("#themeToggle")) return;
  const next = effectiveTheme() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("mt-theme", next); } catch (_) {}
  syncThemeIcon();
});
// If the user hasn't chosen explicitly, follow OS changes live.
if (window.matchMedia) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(syncThemeIcon);
}
window.addEventListener("DOMContentLoaded", syncThemeIcon);
syncThemeIcon();

/* ============================================================
   21st.dev-style interactions: spotlight + scroll reveal
   ============================================================ */

// Scroll-reveal without rAF/IntersectionObserver (robust everywhere).
function revealInView() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  const h = window.innerHeight || 800;
  els.forEach(el => {
    if (el.getBoundingClientRect().top < h * 0.94) el.classList.add("in");
  });
  return document.querySelectorAll(".reveal:not(.in)").length;
}
let _revealTimer = null;
function enhance() {
  document.documentElement.classList.add("js-reveal");
  initRBParticles();
  initRBPillNav();
  revealInView();
  if (_revealTimer) clearInterval(_revealTimer);
  _revealTimer = setInterval(() => {
    if (revealInView() === 0) { clearInterval(_revealTimer); _revealTimer = null; }
  }, 200);
  // safety net so nothing can ever stay hidden
  setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")), 2600);
  if (window.initRBPixel) initRBPixel();
}

// Global listeners (attached once).
window.addEventListener("scroll", () => revealInView(), { passive: true });

// Pointer-follow spotlight on cards.
document.addEventListener("pointermove", e => {
  const card = e.target.closest(".story, .row");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", (e.clientX - r.left) + "px");
  card.style.setProperty("--my", (e.clientY - r.top) + "px");
}, { passive: true });

/* ============================================================
   ReactBits "Particles" — floating-pixel field behind masthead
   Idempotent. Called from enhance() on every render + initial load.
   Layers WITH .channel .aurora (canvas z-index:0, below .channel-inner).
   ============================================================ */
let _rbpRAF = null;          // active rAF id (one loop at a time)
let _rbpCanvas = null;       // the canvas we currently animate
let _rbpResizeBound = false; // window-resize listener attached once

function initRBParticles() {
  const channel = document.querySelector(".channel");
  // No masthead on this route (e.g. article reader) -> tear the loop down.
  if (!channel) {
    if (_rbpRAF) { cancelAnimationFrame(_rbpRAF); _rbpRAF = null; }
    _rbpCanvas = null;
    return;
  }

  // If our canvas is still attached to THIS channel, nothing to do.
  let canvas = channel.querySelector("canvas.rb-particles");
  if (canvas && canvas === _rbpCanvas && canvas.isConnected) return;

  // Channel was re-rendered (or first run): kill any stale loop, (re)create.
  if (_rbpRAF) { cancelAnimationFrame(_rbpRAF); _rbpRAF = null; }

  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.className = "rb-particles";
    canvas.setAttribute("aria-hidden", "true");
    channel.insertBefore(canvas, channel.firstChild); // sit with the aurora
  }
  _rbpCanvas = canvas;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Brand palette: swamp green + lily pink (faithful to the site tokens).
  const COLORS = [
    [31, 157, 87],   // --swamp
    [216, 86, 196],  // lily pink
    [124, 200, 150], // light swamp
  ];
  const COUNT = 45;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, pixels = [];

  function rand(a, b) { return a + Math.random() * (b - a); }

  function makePixel(scatterY) {
    const c = COLORS[(Math.random() * COLORS.length) | 0];
    return {
      x: rand(0, W || 1),
      // initial frame: scatter across full height; later spawns enter at bottom
      y: scatterY ? rand(0, H || 1) : H + rand(0, 30),
      size: rand(2, 6),          // small Minecraft "pixels"
      vy: rand(6, 22),           // px/sec, slow rise
      drift: rand(-7, 7),        // gentle horizontal sway speed
      phase: rand(0, Math.PI * 2),
      twinkle: rand(0.6, 1.6),   // twinkle frequency
      base: rand(0.18, 0.5),     // base alpha
      color: c,
    };
  }

  function resize() {
    const r = channel.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    pixels = [];
    for (let i = 0; i < COUNT; i++) pixels.push(makePixel(true));
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pixels.length; i++) {
      const p = pixels[i];
      const a = p.base * (0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase));
      const [r, g, b] = p.color;
      ctx.fillStyle = "rgba(" + r + "," + g + "," + b + "," + a.toFixed(3) + ")";
      // round to whole px so squares stay crisp & blocky
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
  }

  resize();
  seed();
  draw(0); // GOOD STATIC FIRST FRAME (survives frozen-rAF screenshots)

  if (!_rbpResizeBound) {
    let rt = null;
    window.addEventListener("resize", () => {
      if (rt) return;
      rt = requestAnimationFrame(() => {
        rt = null;
        if (_rbpCanvas && _rbpCanvas.isConnected) {
          // re-measure against the live channel of the current canvas
          const ch = _rbpCanvas.parentElement;
          if (ch) {
            const r = ch.getBoundingClientRect();
            const w = Math.max(1, Math.round(r.width));
            const h = Math.max(1, Math.round(r.height));
            const d = Math.min(window.devicePixelRatio || 1, 2);
            _rbpCanvas.width = Math.round(w * d);
            _rbpCanvas.height = Math.round(h * d);
          }
        }
      });
    }, { passive: true });
    _rbpResizeBound = true;
  }

  if (reduce) return; // reduced motion: static frame only, no loop

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); // clamp big gaps
    last = now;
    const t = now / 1000;
    for (let i = 0; i < pixels.length; i++) {
      const p = pixels[i];
      p.y -= p.vy * dt;                              // rise
      p.x += p.drift * dt * Math.sin(t * 0.5 + p.phase); // sway
      if (p.y + p.size < 0) Object.assign(p, makePixel(false)); // recycle at bottom
    }
    draw(t);
    _rbpRAF = requestAnimationFrame(loop);
  }
  _rbpRAF = requestAnimationFrame(loop);
}

/* ============================================================
   ReactBits "Pixel Transition" — initRBPixel()
   Builds a square-pixel grid overlay inside each card image
   container (.thumb, .thumb.big, .row-thumb) and dissolves it
   in on card hover, out on leave, in a randomized/staggered
   order. Idempotent: per-element data-guard + one-time global
   listeners. Reduced-motion: skips building entirely.
   ============================================================ */
(function () {
  var _rbGlobalBound = false;          // global mouseover/out bound once
  var _rbReduce = null;                // cached matchMedia for reduced motion

  function rbPrefersReduce() {
    if (_rbReduce === null) {
      _rbReduce = (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)")) || { matches: false };
    }
    return !!_rbReduce.matches;
  }

  // columns by container type; rows derived from measured aspect ratio.
  function rbColsFor(el) {
    if (el.classList.contains("row-thumb")) return 5;
    if (el.classList.contains("big")) return 10;
    return 8; // standard .thumb
  }

  function rbBuild(el) {
    if (el.getAttribute("data-rbpixel") === "1") return; // already processed
    el.setAttribute("data-rbpixel", "1");

    var cols = rbColsFor(el);
    var r = el.getBoundingClientRect();
    var aspect = (r.width > 0 && r.height > 0) ? (r.height / r.width) : 0.625;
    // rows track the aspect so pixels stay roughly square; clamp for perf.
    var rows = Math.max(3, Math.min(10, Math.round(cols * aspect)));
    var total = cols * rows;
    if (total > 90) { // hard cap: keep total pixels modest
      rows = Math.max(3, Math.floor(90 / cols));
      total = cols * rows;
    }

    var grid = document.createElement("div");
    grid.className = "rb-pixel-grid";
    grid.setAttribute("aria-hidden", "true");
    grid.style.gridTemplateColumns = "repeat(" + cols + ", 1fr)";
    grid.style.gridTemplateRows = "repeat(" + rows + ", 1fr)";

    // Randomized stagger: shuffle an index list, map order -> delay.
    var order = [];
    for (var i = 0; i < total; i++) order.push(i);
    for (var j = order.length - 1; j > 0; j--) {
      var k = (Math.random() * (j + 1)) | 0;
      var t = order[j]; order[j] = order[k]; order[k] = t;
    }
    var span = 0.34; // total sweep length (s) across all pixels

    var frag = document.createDocumentFragment();
    for (var p = 0; p < total; p++) {
      var px = document.createElement("i");
      px.className = "rb-px";
      // ~1 in 6 news-red, ~1 in 12 lily-pink, rest brand green
      var roll = Math.random();
      if (roll < 0.085) px.className += " rb-pink";
      else if (roll < 0.25) px.className += " rb-red";
      var delay = (order[p] / total) * span;
      px.style.setProperty("--d", delay.toFixed(3) + "s");
      frag.appendChild(px);
    }
    grid.appendChild(frag);
    el.appendChild(grid);
  }

  function rbThumbsIn(root) {
    return (root || document).querySelectorAll(
      ".story .thumb, .story .thumb.big, .row .row-thumb"
    );
  }

  // Toggle helper: find the grid inside a card's image container.
  function rbToggleCard(card, on) {
    if (!card) return;
    var grid = card.querySelector(".rb-pixel-grid");
    if (grid) grid.classList.toggle("rb-on", on);
  }

  function rbBindGlobal() {
    if (_rbGlobalBound) return;
    _rbGlobalBound = true;

    // mouseover/mouseout bubble (unlike mouseenter/leave), so a single
    // delegated pair survives every re-render with zero per-element leaks.
    document.addEventListener("mouseover", function (e) {
      if (rbPrefersReduce()) return;
      var card = e.target.closest && e.target.closest(".story, .row");
      if (!card) return;
      // ignore moves that stay within the same card (no re-trigger)
      var from = e.relatedTarget;
      if (from && from.closest && from.closest(".story, .row") === card) return;
      rbToggleCard(card, true);
    }, { passive: true });

    document.addEventListener("mouseout", function (e) {
      var card = e.target.closest && e.target.closest(".story, .row");
      if (!card) return;
      var to = e.relatedTarget;
      // only fire when the pointer truly left the card
      if (to && to.closest && to.closest(".story, .row") === card) return;
      rbToggleCard(card, false);
    }, { passive: true });
  }

  // Public, idempotent init — call from enhance() on every render.
  window.initRBPixel = function initRBPixel() {
    if (rbPrefersReduce()) return; // skip building & animating
    rbBindGlobal();
    var thumbs = rbThumbsIn(document);
    for (var i = 0; i < thumbs.length; i++) rbBuild(thumbs[i]);
  };
})();
