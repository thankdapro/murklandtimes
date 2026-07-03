/* ============================================================
   The Murkland Times — Apple News-style reader
   Content sourced from the Swampers newspaper editions.
   ============================================================ */

const SECTIONS = {
  breaking:  { name: "Breaking",              color: "#0e7a42" },
  politics:  { name: "Politics & Government", color: "#1f9d57" },
  community: { name: "Community",             color: "#2aa765" },
  business:  { name: "Business",              color: "#178a52" },
  memoriam:  { name: "In Memoriam",           color: "#6b7a70" },
  newsroom:  { name: "From the Newsroom",     color: "#149068" },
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
  navleft:  '<polyline points="15 18 9 12 15 6"/>',
  navright: '<polyline points="9 18 15 12 9 6"/>',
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
  { name: "CMDBLOCK",          tag: "Minecraft command blocks, simplified", url: "https://cmdblock.org", img: "assets/sponsors/cmdblock.png", mono: "C", color: "#1f9d57" },
  { name: "Shrek-Fil-A",       tag: "The swamp's finest chicken",           url: "https://discord.gg/X8SGkiUW", mono: "S", color: "#e08a2e" },
  { name: "The Daily Emerald", tag: "Sister paper of the Swamp",            mono: "D", color: "#0a84ff" },
  { name: "Windows 3.14",      tag: "The next step forwads.",               url: "https://squidingtin.github.io/W314/", mono: "W", color: "#00a2ed" },
  { cta: true,                 tag: "2–4 iron ingots · bargaining welcome · DM Thankdapro" },
];

/* Articles, newest first within the feed logic. */
const ARTICLES = [
  /* ===== Edition #12 — Thu, Jul 2 (redesigned front page) ===== */
  {
    id: "ed12-leak",
    section: "breaking",
    kick: "Exclusive · The Daily Emerald",
    title: "Leak Rocks the Nations",
    deck: "A leaked internal message reignites the fight over control of the nation Discords.",
    date: "July 2, 2026",
    iso: "2026-07-02",
    edition: "Edition #12",
    img: "assets/ed12-leak.jpg",
    read: "2 min read",
    body: [
      "A leaked internal message from The Daily Emerald has reignited the fight over control of the nation Discords — first appearing to confirm the community's fears, then drawing a swift rebuttal from inside TDE's own event team.",
      "Attributed to staffer Airborne Icehawk, it concedes the takeover \"might not even be necessary,\" yet admits it looks \"more and more\" likely — and casts the aim not as moderation, but the power to \"nudge and manipulate the geopolitics … for the purposes of content creation.\"",
    ],
  },
  {
    id: "ed12-fox",
    section: "politics",
    kick: "The Desert",
    title: "Fox Breaks Away",
    deck: "Citing the leak, Fox cuts the Desert Discord loose from the Daily Emerald project.",
    date: "July 2, 2026",
    iso: "2026-07-02",
    edition: "Edition #12",
    img: "assets/swamp-sunset.jpg",
    read: "1 min read",
    body: [
      "Citing the leak, Fox cut the Desert Discord loose from the Daily Emerald project, honoring his resignation-day sovereignty warnings.",
      "A \"protest server\" invite was reportedly deleted soon after.",
    ],
  },
  {
    id: "ed12-rebuttal",
    section: "politics",
    kick: "The Rebuttal",
    title: "'Not Set in Stone'",
    deck: "Queen Aby, on TDE's event team, says the line was never policy.",
    date: "July 2, 2026",
    iso: "2026-07-02",
    edition: "Edition #12",
    img: "assets/swamp-water.webp",
    read: "1 min read",
    body: [
      "Queen Aby, on TDE's event team, says the line was never policy — an idea floated two days earlier, \"for content only.\"",
      "Any takeover, she says, would be for moderation.",
    ],
  },
  {
    id: "ed12-grain",
    section: "community",
    kick: "The Messenger",
    title: "A Grain of Salt",
    deck: "A Swamp voice urges caution on Fox himself.",
    date: "July 2, 2026",
    iso: "2026-07-02",
    edition: "Edition #12",
    img: "assets/swamp-foggy.jpg",
    read: "1 min read",
    body: [
      "A Swamp voice urged caution on Fox himself — friction between nations, unrest over the \"Ouroboros incident,\" staff purged from his server.",
      "Weigh his claims carefully.",
    ],
  },

  /* ===== Edition #11 — Tue, Jun 30 (masthead misprinted as "Edition #9. Page 2/3 — June 17") ===== */
  {
    id: "ed11-josbot",
    section: "breaking",
    title: "The JosBot Situation...",
    deck: "A leaked departure, a “fake news” blunder, and flopping polls — The Daily Emerald faces a full-blown community crisis.",
    date: "June 30, 2026",
    iso: "2026-06-30",
    edition: "Edition #11",
    img: "assets/ed11-josbot.jpg",
    read: "3 min read",
    body: [
      "A whirlwind of controversy has struck The Daily Emerald (TDE) following the sudden and leaked departure of JosBot, a key figure in the organization. The situation has quickly escalated from a minor rumor into a full-blown community crisis, leaving TDE leadership scrambling and the public questioning the future of the network.",
      "The Leak and the \"Fake News\" Blunder — the drama began when TechmanJ27 managed to obtain an early leak regarding JosBot's exit before TDE had any intention of going public with the news. Upon hearing the rumors, Thankdapro initially dismissed the leak entirely, publicly labeling it as \"fake news.\" However, the denial quickly fell apart. A short while later, the rumor was officially confirmed to be true, rendering Thankdapro's accusations false. Thankdapro has since clarified that the information was originally uncovered and leaked by the Plains nation.",
      "Community Backlash and the Flopping Polls — the sudden confirmation of JosBot leaving sparked massive conversations across the community, completely flooding the #general chat of the Swampers nation Discord server, and heavily impacting TDE's own server. Capitalizing on the chaos, TechmanJ27 and Thankdapro coordinated community polls across the different nation servers to gauge public opinion on the matter. The primary poll asked a blunt question: \"Did TDE flop because they lost Jos?\" Unsurprisingly, the overwhelming majority of voters answered Yes. (Screenshots of these exact poll results have already been archived and can be viewed publicly on the official website.)",
      "Declining Hype for the TDE SMP — the fallout from JosBot's departure, combined with mounting frustration over ongoing server delays, has clearly taken a toll on community morale. A second poll hosted by TechmanJ27 — specifically in the Swampers nation Discord — asked players if they would still play the upcoming TDE SMP when it finally launches. The results show a massive shift toward apathy and fatigue, with the top three answers being: \"Somewhat excited\" (38 votes), \"I don't really care\" (18 votes), and \"Very!\" (17 votes).",
      "With \"I don't really care\" beating out maximum excitement, TDE is facing a steep uphill battle to win back the confidence of its player base as community frustration reaches an all-time high.",
    ],
    links: [{ label: "View the archived poll results", url: "https://thankdapro.github.io/murklandtimes/" }],
  },
  {
    id: "ed11-new-heads",
    section: "politics",
    title: "New Heads!",
    deck: "The votes are in: Monarch announces the Swamp's new Parliament — and almost every department is hiring.",
    date: "June 30, 2026",
    iso: "2026-06-30",
    edition: "Edition #11",
    img: "assets/swamp-forest.webp",
    read: "2 min read",
    body: [
      "The votes are in, and Monarch has officially announced the Swamp's new Parliament! The roster: Thankdapro (Logistics), Loading… (Military), AstralDiana (Intelligence), Delious_Dasher (Legal), BillNyeTheRussianSpy (Construction), Ryanman (Agriculture), LordKhalton (Redstone), A Quagmire to Work With (Infrastructure), and Laika (Potion Brewing).",
      "Monarch is also reopening Royal Advisor (RA) and Mod applications in DMs.",
      "Now Hiring! Almost every department has immediately opened applications for new staff. Redstone & Agriculture: LordKhalton needs automation tinkerers, while Ryanman is hiring manual and automatic farmers to secure the food supply. Logistics & Legal: Thankdapro is looking for 2 experienced team members, and Delious_Dasher is recruiting Judges, Lawyers, and Deputy Heads. Intelligence (IG): AstralDiana has opened slots for both External and Internal Security branches.",
      "Check your local department channels to apply and do your part for the Swamp!",
    ],
  },

  /* ===== Edition #10 — Tue, Jun 23 ===== */
  {
    id: "ed10-intel-debates",
    section: "politics",
    title: "Head of Intel Debates",
    deck: "Princess announces the Head of Intelligence Debates — four candidates step up for the June 24 showdown.",
    date: "June 23, 2026",
    iso: "2026-06-23",
    edition: "Edition #10",
    img: "assets/ed10-debates.jpg",
    read: "1 min read",
    body: [
      "Today, Princess (also known as Monarch) announced the Head of Intelligence Debates, scheduled for Wednesday, June 24, 2026, at 5:30 AM INR.",
      "The candidates stepping up to debate are: AstralDiana, rowena95, clouddyyy and RebelLuke. Best of luck to all the candidates!",
    ],
  },
  {
    id: "ed10-hiring",
    section: "newsroom",
    title: "We're Hiring (Once Again)",
    deck: "The Times is low on staff and looking for 2–3 volunteer writers to help cover the news.",
    date: "June 23, 2026",
    iso: "2026-06-23",
    edition: "Edition #10",
    img: "assets/swamp-forest.webp",
    read: "1 min read",
    body: [
      "As The Murkland Times is low on staff, we are hiring once again! We are looking for 2–3 writers who are 14 or older with at least 1–2 months of experience.",
      "Please note that these are volunteer positions, so there will be no paychecks at the moment. If you want to help us cover the news, we'd love to have you on board!",
    ],
  },
  {
    id: "ed10-discord-release",
    section: "newsroom",
    title: "The Murklands Discord Release!",
    deck: "The official Murkland Times Discord is live — but you'll need to DM Thankdapro for an invite.",
    date: "June 23, 2026",
    iso: "2026-06-23",
    edition: "Edition #10",
    img: "assets/swamp-water.webp",
    read: "1 min read",
    body: [
      "A few days ago, with the help of Awesomebee11, the official Murkland Times Discord server was made! However, because an advertising rule was accidentally broken, the invite link message was deleted from the main channel.",
      "Instead of using a public link, you now just need to DM Thankdapro to get an invite and join the community. This extra step helps us stay compliant with the current server regulations. Anyways, have a great day!",
    ],
  },
  {
    id: "ed10-murkmac",
    section: "business",
    title: "The MurkMac",
    deck: "Thankdapro teases a custom OS for the swamp — pending government permission, and going international soon.",
    date: "June 23, 2026",
    iso: "2026-06-23",
    edition: "Edition #10",
    img: "assets/swamp-sunset.jpg",
    read: "1 min read",
    body: [
      "In the past week, Thankdapro teased a custom OS for the swamp (swamp-only for now, but going international soon). It is planned to release in a week or so, but they first need government permission and approval to ensure it follows all rules and doesn't complicate things for administration.",
      "The OS will soon become an app and a web browser experience. It was inspired by W314 — so go check them out!",
    ],
    links: [{ label: "Check out W314", url: "https://squidingtin.github.io/W314/" }],
  },

  /* ===== Edition #9 — Wed, Jun 17 (Triple Edition) ===== */
  {
    id: "ed9-marketplace",
    section: "community",
    title: "Marketplace Rumored to Drop in 3 Days",
    deck: "The community hub by Porky's statue may open sooner than anyone expected — with just three vendor spots.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/ed9-marketplace.jpg",
    read: "2 min read",
    body: [
      "Word on the street is that the highly anticipated new marketplace near Porky's statue is rumored to release in just three days. This brand-new area is shaping up to be the ultimate community hub, and the grand opening might be happening much sooner than anyone expected.",
      "If you're planning to visit, you're in luck — admission is completely free for everyone. However, if you're looking to secure a permanent place for your business, it will cost a one-time fee of 3 iron ingots (on the DE Server) to become a vendor forever.",
      "You'll need to act fast if you want to sell your goods, because space is extremely limited — there are only 3 vendor spots available in total. Keep your eyes peeled for the official launch.",
    ],
  },
  {
    id: "ed9-website",
    section: "newsroom",
    title: "The Murkland Times Website Is Live",
    deck: "Thankdapro opens the floor: the new site is up, and the team wants your feedback.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/swamp-water.webp",
    read: "1 min read",
    body: [
      "Yesterday, Thankdapro officially announced the launch of the brand-new Murkland Times website. While the site is still under active development and getting its finishing touches, the team is officially opening up the floor to the community.",
      "We are incredibly eager to hear your thoughts — please feel free to drop any comments, feedback, or creative suggestions you have to help make it the best it can be.",
    ],
    links: [{ label: "Visit the new website", url: "https://thankdapro.github.io/swampers/" }],
  },
  {
    id: "ed9-newspapers-shutdown",
    section: "newsroom",
    title: "Newspapers Shut Down",
    deck: "The Mesa Times and The International have closed — leaving the Murkland Times the last paper standing.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/swamp-foggy.jpg",
    read: "1 min read",
    body: [
      "As of yesterday, The Mesa Times and The International have sadly shut down, as announced by TechmanJ27. While the reason remains unknown, we hope they come back one day.",
      "It's sad being the last active paper left in the swamp — it feels incredibly quiet around here now without our fellow journalists sharing the daily scoop.",
      "We will continue to keep the printing presses running for everyone, but it won't be the same without them.",
    ],
  },
  {
    id: "ed9-aby-ras",
    section: "politics",
    title: "Aby Is Looking for Royal Advisors",
    deck: "The newly elected queen — and former Times employee — wants two fresh advisors. Deadline June 18.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/swamp-forest.webp",
    read: "1 min read",
    body: [
      "On June 6th at 5:29 PM GMT, our newly elected queen, Aby — who happens to be a proud former Murkland Times employee — announced that she is officially looking to expand her council.",
      "She confirmed that current RAs Eric and Princess will keep their roles during her reign, but she wants to add two brand-new advisors to bring fresh perspectives to the team. Keep in mind that RAs cannot apply for any Head Positions, though a fifth spot might open up later.",
      "If you want to join the ranks and work with the Queen and staff, just DM her explaining exactly why she should pick you — before the deadline on June 18th at 6:00 PM GMT.",
    ],
  },
  {
    id: "ed9-games",
    section: "newsroom",
    title: "The Murkland Times Games?",
    deck: "Thankdapro floats daily puzzles — Connections, Wordle, or a classic crossword — for the new site.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/swamp-sunset.jpg",
    read: "1 min read",
    body: [
      "Following the announcement of the official Murkland Times website, Thankdapro is already thinking up big ideas to make it interactive. He has proposed adding popular daily mini-games like Connections, Wordle, or other puzzles to the platform.",
      "Since these beloved games were originally created by the real-world New York Times, full credit goes to them for the inspiration. The games might eventually be fully hosted right on the website for everyone to play online.",
      "If they end up featured in the print edition instead, it would likely be a classic format like a daily crossword. We're excited to see how this develops — be sure to leave your suggestions.",
    ],
  },
  {
    id: "ed9-poll-longer",
    section: "newsroom",
    title: "Poll: Should We Do Longer Papers?",
    deck: "Our first triple-page edition — tell us whether you want more of them.",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/swamp-scroll.png",
    read: "1 min read",
    body: [
      "Because this is officially the first triple-paged newspaper we have published, the team is highly curious to know your thoughts on our format.",
      "We're wondering whether you truly enjoy diving into these longer, more detailed editions, or if you prefer the short ones for a quick summary of the week.",
      "React with the frog if we should regularly do longer papers, the cross if you prefer short papers, or the thumbs-up if you'd rather we just drop the occasional double-page paper whenever big news breaks.",
    ],
  },
  {
    id: "ed9-aby-drama",
    section: "politics",
    title: "Aby Addresses Server Drama",
    deck: "Queen Aby lays down new expectations after arguments erupt — and reprimands two officials. (Details may be incomplete.)",
    date: "June 17, 2026",
    iso: "2026-06-17",
    edition: "Edition #9",
    img: "assets/propaganda.png",
    read: "3 min read",
    body: [
      "Following the intense arguments that broke out in chat earlier today, Queen Aby issued an official statement from work to address the situation, restore order, and lay down new expectations for the swamp.",
      "First and foremost, the Queen addressed the friction surrounding server lead Squid. While acknowledging the community's frustration and the poor approach taken with recent announcements, Her Majesty made it clear that out-of-game hostility will not be tolerated. She firmly condemned extreme behaviors like death threats and doxxing over what is ultimately a sandbox video game.",
      "Turning to the drama in the channels, Queen Aby publicly called out Fox (Desert President) and Jupiter for disrupting the peace, labeling their behavior unacceptable for national representatives and expressing disappointment that her first major interaction with them had to be a public reprimand.",
      "Moving forward, she established key boundaries: while Squid remains the server owner and an Admin, Aby is the official leader of the nation and will form parliament over the weekend; citizens should contact Royal Advisors first rather than pinging Official Staff; and the investigation is ongoing.",
      "\"I will not have the safe haven of the swampers disrupted because of actions an individual has done,\" Queen Aby stated, reminding the community to watch, report misconduct immediately, and stay safe.",
    ],
    quote: "I will not have the safe haven of the swampers disrupted because of actions an individual has done.",
  },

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
    img: "assets/ed8-funeral.jpg",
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
    img: "assets/shreken-burger.jpg",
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
    img: "assets/swamp-scroll.png",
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
    img: "assets/ed7-porky.jpg",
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
    img: "assets/swamp-forest.webp",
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
    img: "assets/swamp-foggy.jpg",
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
    img: "assets/ed6-griefing.jpg",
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
    img: "assets/flag-flower.png",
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
    img: "assets/swamp-forest.webp",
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
    img: "assets/ed5-ravens.jpg",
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
    img: "assets/swamp-forest.webp",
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
    img: "assets/swamp-water.webp",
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
    img: "assets/ed4-ceo.jpg",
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
    img: "assets/swamp-water.webp",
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
    img: "assets/swamp-forest.webp",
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
    img: "assets/propaganda.png",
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
    img: "assets/flag.png",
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
    img: "assets/ed2-cabinet.jpg",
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
    img: "assets/swamp-water.webp",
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
    img: "assets/swamp-sunset.jpg",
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
    img: "assets/ed3-spawncity.jpg",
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
    img: "assets/ed1-discord.jpg",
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
    img: "assets/swamp-water.webp",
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
    img: "assets/swamp-forest.webp",
    read: "1 min read",
    body: [
      "Join the team. The Murkland Times officially launched today, and we are hiring to expand our coverage.",
      "We need: 2 Reporters (breaking news), 1 Designer (layout & visuals), and 1 Interviewer (get the scoops).",
      "Interested? Contact Thankdapro to apply.",
    ],
  },

  /* ===== Notices / mini-articles ===== */
  {
    id: "notice-one-month",
    section: "notices",
    title: "1 Month of The Times!",
    deck: "Our one-month anniversary — thank you all for supporting us.",
    author: "The Murkland Times Staff",
    date: "June 21, 2026",
    iso: "2026-06-21",
    edition: "Mini Article",
    img: "assets/swamp-sunset.jpg",
    read: "1 min read",
    body: [
      "It's officially the Murkland Times' 1 month anniversary!",
      "Anyways, thank you all for supporting us, and Happy Father's Day to everyone celebrating!",
    ],
  },
  {
    id: "notice-discord-here",
    section: "notices",
    title: "It's Here: The Murkland Times Discord",
    deck: "The paper's own server is live — join today.",
    author: "The Murkland Times Staff",
    date: "June 19, 2026",
    iso: "2026-06-19",
    edition: "Mini Article",
    img: "assets/swamp-water.webp",
    read: "1 min read",
    body: [
      "ITS HERE!!! The Murkland Times Discord is here! Join today.",
    ],
    links: [{ label: "Join the Murkland Times Discord", url: "https://discord.gg/RsQS6mdNMJ" }],
  },
  {
    id: "notice-short-break",
    section: "notices",
    title: "Special Announcement: A Short Break",
    deck: "Because burnout exists. Suggestions for the website are welcome in the meantime.",
    author: "Thankdapro",
    date: "June 17, 2026",
    iso: "2026-06-17T20",
    edition: "Mini Article",
    img: "assets/swamp-foggy.jpg",
    read: "1 min read",
    body: [
      "We're taking a short break, cuz burnout exists.",
      "While we take the break please give suggestions to the website. — TT",
    ],
  },
  {
    id: "notice-funeral-details",
    section: "notices",
    title: "Notice: Details for Porky's Funeral",
    deck: "Dress code, gifts, and one firm rule about weapons.",
    author: "Thankdapro",
    date: "June 13, 2026",
    iso: "2026-06-13",
    edition: "Mini Article",
    img: "assets/swamp-foggy.jpg",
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
    img: "assets/swamp-water.webp",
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
    img: "assets/swamp-forest.webp",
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
  /* Edition #11 (Jul 2) is a 2-page paper: page 1 = the redesigned "Leak Rocks the
     Nations" front (Frame 17); page 2 = the JosBot/New Heads page (Frame 16.5), which
     was drafted earlier but always intended to run WITH this July 2 edition. */
  { id: "ed12", label: "Edition #11", tag: "Redesign", date: "July 2, 2026", png: "assets/papers/ed12.png",
    pages: ["assets/papers/ed12.png", "assets/papers/ed12-p2.png"],
    stories: ["ed12-leak", "ed12-fox", "ed12-rebuttal", "ed12-grain", "ed11-josbot", "ed11-new-heads"] },
  { id: "ed10", label: "Edition #10", date: "June 23, 2026", png: "assets/papers/ed10.png",
    stories: ["ed10-intel-debates", "ed10-hiring", "ed10-discord-release", "ed10-murkmac"] },
  { id: "ed9",  label: "Edition #9", tag: "Triple Edition", date: "June 17, 2026", png: "assets/papers/ed9-1.png",
    pages: ["assets/papers/ed9-1.png", "assets/papers/ed9-2.png", "assets/papers/ed9-3.png"],
    stories: ["ed9-marketplace", "ed9-website", "ed9-newspapers-shutdown", "ed9-aby-ras", "ed9-games", "ed9-poll-longer", "ed9-aby-drama"] },
  { id: "ed8",  label: "Edition #8", tag: "Exclusive", date: "June 14, 2026", png: "assets/papers/ed8.png",
    stories: ["porkys-funeral", "statue-marketplace", "shrek-fil-a-collab"] },
  { id: "ed7",  label: "Edition #7", date: "June 12, 2026", png: "assets/papers/ed7.png",
    stories: ["porky-death", "aby-leaves", "thankdapro-sad"] },
  { id: "ed6",  label: "Edition #6", date: "June 7, 2026", png: "assets/papers/ed6.png",
    stories: ["terrorist-griefing", "flag-release", "thankdapro-mad"] },
  { id: "ed5",  label: "Edition #5", date: "June 1, 2026", png: "assets/papers/ed5.png",
    stories: ["plains-threat", "family-tree", "new-meme"] },
  { id: "ed4",  label: "Edition #4", date: "May 22, 2026", png: "assets/papers/ed4.png",
    stories: ["ceo-message", "official-website", "switching-weekly"] },
  { id: "ed3",  label: "Edition #3", date: "May 22, 2026", png: "assets/papers/ed3.png",
    stories: ["president-interview", "flag-poll", "job-board", "new-spawn-city"] },
  { id: "ed2",  label: "Edition #2", date: "May 22, 2026", png: "assets/papers/ed2.png",
    stories: ["cabinet-eric", "dope-wizard"] },
  { id: "ed1",  label: "Edition #1", tag: "Premiere", date: "May 21, 2026", png: "assets/papers/ed1.png",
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
    <div class="today-label"><span>LATEST PAPERS</span><time>Tuesday, June 30</time></div>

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
    <span class="ticker-label"><span class="dot"></span>LATEST</span>
    <div class="ticker-viewport">
      <div class="ticker-track">${half}${half}</div>
    </div>
  </div>`;
}

function channelHeader() {
  return `
  <header class="channel">
    <div class="channel-inner">
      <div class="dateline">
        <span>The Swamp · Est. 2026</span>
        <span>Price · 3 Iron Ingots</span>
      </div>
      <h1 class="masthead">The Murkland Times</h1>
      <p class="tagline">The Murkiest News Company in the world™</p>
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
  <section class="story-block reveal${isTop ? " lead" : ""}">
    <span class="kicker" style="color:${s.color}">${(a.kick || s.name).toUpperCase()}</span>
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
  const body = stories.map((a, i) => storyBlock(a, i === 0)).join(
    `<div class="story-sep"><i></i><i></i><i></i></div>`
  );

  // "View original" opens a navigable gallery of the scanned page(s) in the lightbox.
  const pages = p.pages || (p.png ? [p.png] : []);
  const original = pages.length ? `
    <button class="paper-act" data-pages="${pages.join("|")}" data-dl="The-Murkland-Times-${p.id}">
      ${icon("expand")}<span>${pages.length > 1 ? `View original (${pages.length} pages)` : "View original page"}</span>
    </button>` : "";

  const count = stories.length + (stories.length === 1 ? " story" : " stories");
  const meta = [p.date, count].concat(pages.length > 1 ? [pages.length + " pages"] : []).join(" · ");

  app.innerHTML = `
  <div class="reader-bar">
    <a class="back" href="#/">${icon("back")}<span>The Murkland Times</span></a>
  </div>

  <article class="reader paper-report">
    <header class="report-head">
      <p class="art-kicker">${p.label.toUpperCase()}${p.tag ? " · " + p.tag.toUpperCase() : ""}</p>
      <h1 class="report-mast">The Murkland Times</h1>
      <p class="report-meta">${meta}</p>
      ${original}
    </header>
    ${body}
    ${sponsorsBlock()}
    <p class="art-end">The Murkland Times · ${p.label}</p>
  </article>

  ${siteFooter()}`;
}

/* ===== Photo / page lightbox — a navigable gallery (view, page, download, X) ===== */
let _lb = null;   // { srcs:[], i, base }
function openLightbox(srcs, i, base) {
  if (typeof srcs === "string") srcs = [srcs];
  if (!srcs || !srcs.length) return;
  closeLightbox();
  _lb = { srcs, i: i || 0, base: base || "image" };
  const multi = srcs.length > 1;
  const ov = document.createElement("div");
  ov.className = "lightbox";
  ov.setAttribute("role", "dialog");
  ov.setAttribute("aria-modal", "true");
  ov.innerHTML = `
    <div class="lightbox-scrim" data-lbclose></div>
    <div class="lightbox-inner">
      <div class="lightbox-bar">
        ${multi ? `<span class="lb-count"></span>` : ""}
        <a class="pv-btn pv-download lb-dl" href="#" download>${icon("download")}<span>Download</span></a>
        <button class="pv-btn pv-x" data-lbclose aria-label="Close">${icon("close")}</button>
      </div>
      <div class="lightbox-stage">
        ${multi ? `<button class="lb-nav lb-prev" data-lbnav="-1" aria-label="Previous page">${icon("navleft")}</button>` : ""}
        <img class="lightbox-img" src="" alt="">
        ${multi ? `<button class="lb-nav lb-next" data-lbnav="1" aria-label="Next page">${icon("navright")}</button>` : ""}
      </div>
    </div>`;
  document.body.appendChild(ov);
  document.documentElement.classList.add("modal-open");
  lbShow();
}
function lbShow() {
  const ov = document.querySelector(".lightbox");
  if (!_lb || !ov) return;
  const { srcs, i, base } = _lb;
  ov.querySelector(".lightbox-img").src = srcs[i];
  const dl = ov.querySelector(".lb-dl");
  dl.setAttribute("href", srcs[i]);
  dl.setAttribute("download", srcs.length > 1 ? `${base}-p${i + 1}.png` : base);
  const count = ov.querySelector(".lb-count");
  if (count) count.textContent = `${i + 1} / ${srcs.length}`;
  const prev = ov.querySelector(".lb-prev"), next = ov.querySelector(".lb-next");
  if (prev) prev.disabled = i === 0;
  if (next) next.disabled = i === srcs.length - 1;
}
function lbNav(delta) {
  if (!_lb) return;
  _lb.i = Math.max(0, Math.min(_lb.srcs.length - 1, _lb.i + delta));
  lbShow();
}
function closeLightbox() {
  const ov = document.querySelector(".lightbox");
  if (ov) ov.remove();
  _lb = null;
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

// Photo / page lightbox: open galleries / single photos, navigate, close
document.addEventListener("click", e => {
  const gal = e.target.closest("[data-pages]");
  if (gal) { e.preventDefault(); openLightbox(gal.getAttribute("data-pages").split("|"), 0, gal.getAttribute("data-dl")); return; }
  const one = e.target.closest("[data-lightbox]");
  if (one) { e.preventDefault(); openLightbox([one.getAttribute("data-lightbox")], 0, one.getAttribute("data-dl")); return; }
  const nav = e.target.closest("[data-lbnav]");
  if (nav) { lbNav(parseInt(nav.getAttribute("data-lbnav"), 10)); return; }
  if (e.target.closest("[data-lbclose]")) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (!document.querySelector(".lightbox")) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") lbNav(-1);
  else if (e.key === "ArrowRight") lbNav(1);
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
  revealInView();
  if (_revealTimer) clearInterval(_revealTimer);
  _revealTimer = setInterval(() => {
    if (revealInView() === 0) { clearInterval(_revealTimer); _revealTimer = null; }
  }, 200);
  // safety net so nothing can ever stay hidden
  setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")), 2600);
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
