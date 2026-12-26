# AI Persona · Local & Creator Ecosystem

**Find your people. Do what you love.** Ask an AI expert first. Then, only if you want to, join people learning the same thing, find a buddy, grow it into a small circle and meet up in public.

**Live demo:** https://yg674-dev.github.io/ai-persona-social/ (browsing, posting, buddies and circles work without a key; chatting with an AI expert asks for your own Claude or OpenAI key). Tap **Guide me** for an 18-step product tour and Emily's story.

**Status:** clickable prototype, not launched, no real users. Every person, post and organisation in it is labelled Demo or is synthetic. TikTok is not a partner.

> **This README is PRD v3.1** (English). The bilingual original, with a 双语 / 中文 / English switch and the historical V2.1 references, is [`docs/prd/AI_Persona_PRD_v3.1.html`](docs/prd/AI_Persona_PRD_v3.1.html): GitHub shows HTML as source, so click **Download raw file** and open it in a browser. Earlier versions: [v3.0](docs/prd/AI_Persona_PRD_v3.0.html), [v2.1](docs/prd/AI_Persona_PRD_v2.1.html).

**Contents:** [00 Strategy](#00--us-market--ecosystem-strategy) · [01 Summary](#01--executive-summary) · [01A Prototype status](#01a--prototype-status-checked-2026-12-26) · [Product screens](#product-screens) · [03 Journeys](#03--eight-user-journeys) · [05 Requirements](#05--functional-requirements) · [08 Trust & Safety](#08--trust--safety) · [09 Metrics & business](#09--metrics-business--experiments) · [10 Rollout & tests](#10--rollout--acceptance) · [11 Open decisions](#11--open-decisions)

---

## 00 · US market & ecosystem strategy

AI Persona should not compete for watch time. It helps people turn curiosity sparked by content into participation, recurring human relationships, accumulated knowledge and belonging. Position it as an AI-powered Interest-to-Connection Platform.

| Signal | Value | Source |
| --- | --- | --- |
| Daily TikTok use, U.S. adults (2025) | 24% | Pew Research Center [S01] |
| Daily TikTok use, U.S. ages 18–29 (2025) | 47% | Pew Research Center [S01] |
| TikTok U.S. Local Feed (Feb 2026) | Local discovery feed announced | TikTok Newsroom [S02] |

Pew’s 2025 survey reports daily TikTok use of 24% among U.S. adults and 47% among ages 18–29. TikTok announced a U.S. Local Feed in February 2026, featuring local content, events and businesses ranked by location, topic and recency. [S01–S02] These are discovery signals, not proof of demand for AI Persona.

### Problem hypothesis

Saved content may not turn into action; coordinating participation with unfamiliar people may be difficult. The U.S. social-connection advisory establishes context [S03], not evidence that this product reduces loneliness. Validate with interviews and a four-week NYC pilot; never infer loneliness or promise clinical benefit.

### Beachhead

Start with adult NYC beginner photographers, newcomers, students, young professionals and vetted organizers. Campus clubs and local photo-walk hosts are candidate recruitment channels, not secured partnerships. [S09] Do not launch every vertical community at once.

### Competitive wedge

Content platforms optimize discovery; assistants answer; forums support discussion; event platforms organize. AI Persona links voluntary non-sensitive intent, expert knowledge, matching, shared tasks and recurring experience. It must work without any TikTok API.

> Public findings from the prior research do not establish this product’s TAM, conversion or PMF. TikTok is not a confirmed partner. Research as of 25 Dec 2026; recheck official terms before implementation.

### Where AI Persona complements the ecosystem

| Journey | TikTok / Existing behavior | AI Persona / Proposed extension |
| --- | --- | --- |
| Discovery | Discovery and local content (not our data feed). | User selects a public link or enters a local topic; AI explains and suggests an action plan. |
| Creator | Creators publish original work and build audiences. | Opt-in host/creator challenges and circles turn audiences into learning cohorts. |
| Knowledge | Save content for later reference. | Source links, personal notes and permitted material; MCP and personal/shared RAG. |
| Action | Discover local places and events. | Match by confirmed availability/region/interest; in-circle RSVP and repeat participation. |
| Contribution | Creators and users share original work. | Create together, choose to export original work; separate explicit posting consent. |

### Two entry points, one social loop

```
Ask-first: start with a question ──┐
                                   ├─► Expert answer + personal knowledge (MCP, private RAG; useful on its own)
Content-first: a link or local topic ┘                 │
                                                       ▼
                        Explicit social intent (user edits, previews, accepts or declines)
                                                       │
                                                       ▼
                              Buddy ─► Circle ─► Together ─► Belonging
                                                       │
                    Optional: authorized original work shared back ─► new discovery
```

### Beachhead personas & jobs

| Persona | Need | Product response |
| --- | --- | --- |
| P1 · Curious learner | New to photography; learns before socializing | Ask an expert, save notes privately, choose a buddy if desired |
| P2 · Local newcomer | Wants a feasible weekend plan | Choose borough/public transit hub and travel budget; join a confirmed public event |
| P3 · Creator / Host | Wants manageable cohorts and repeat participation | Create challenges, submit licensed resources, see aggregates and support members |
| P4 · Private learner | Needs answers and personal knowledge only | Full expert/RAG value without sharing or matching |

> The north star remains weekly meaningfully connected members, not watch time, followers or session length. Validate supply density and human relationship quality first.

## 01 · Executive summary

AI Persona is an AI-powered social facilitator, not a virtual friend. People enter through expert Q&A, public interest content, or local topics, then opt into shared goals, durable knowledge and shared activities.

- **Learn:** expert answers and MCP
- **Know:** personal and collaborative RAG with provenance
- **Connect:** voluntary, mutual connection

| Decision | V3.0 product direction |
| --- | --- |
| Beachhead | US NYC photography; invite-only verified adults; one open social vertical. |
| P0 MVP | Core expert/topics, bounded feed, buddy/circles, Together and personal RAG; add coarse local selection, public link + notes, staff-reviewed hosts/challenges. |
| P1 Expansion | Multi-library and rights-aware web/MCP ingestion, scoped grants and group RAG; Creator Studio, licensed travel fit, optional TikTok APIs, gated paid pilot. |
| P2 Restricted | Real care and vetted support gated separately; deeper TikTok partnership separate approval; standalone viability. |
| Metric | WMCM and 28-day recurrence; content-to-intent, creator-to-circle, local completion; real activity, no demo. |
| Release | Only release after identity, consent, ACLs, risk ops, rights, offline safety and revocation gates. |

> V1.1 is the early specification, V2.1 the reported Claude prototype, V2.2 the merged baseline. V3.0 is this strategy/spec revision: 56 FRs, 27 guardrails, 60 tests. V3.1 checks it against the running prototype and adds FR-57–61 and T61–66 (prototype-level checks, see §01A). 19 prototype images are reference only. No claim of TikTok partnership, validated clinician interfaces, production accounts or production security.

This is the bilingual review PRD. The companion Markdown preserves detailed engineering chapters and adds §00 strategy, states/APIs, tests and decisions.

## 01A · Prototype status (checked 2026-12-26)

> Checked item by item on the running prototype on 2026-12-26: [https://yg674-dev.github.io/ai-persona-social/](https://yg674-dev.github.io/ai-persona-social/) (public repo yg674-dev/ai-persona-social). The prototype uses data labelled Demo, has no real users, and is not production-ready.

| Feature | PRD ref | Status | What the prototype shows |
| --- | --- | --- | --- |
| Expert registry | §02, §11 | Built | 21 experts, 4 community boards: Photography, Fitness and Stock Investing open (demo data); Care Navigator restricted. Resolves the 32/34 and 21/4 conflict. |
| For You / Following / Explore | FR-31–32 | Built | Three feeds; Explore grouped by theme, with a waitlist button on communities that are not open. |
| Buddy → Circle → Together | FR-33–38 | Built | Buddy card, mutual Say hi, circles of 3–6, in-circle vote and RSVP; new "Open circles near you" (within 50 mi, ask to join). |
| Clarify-first Ask AI | FR-57 V3.1 | Built | For a general question the expert asks at most two clarifying questions with tappable options, then answers. Not used for Care. |
| Personal knowledge base | FR-21 | Prototype | Browser-local library with cited retrieval and single-answer sharing. Not server-side RAG. |
| Skills & MCP market | FR-58–60 V3.1 | Prototype | Separate Skills (search) and MCP (recommended per expert) pages with price, reviewed version and access scope; in-chat suggestion. Payments off; community listings are examples. |
| Sign-up & interests | FR-61 V3.1 | Built | Name, birthday (only "18+" is kept), optional ZIP, interest picker; Skip always works. |
| Guide me walkthrough | FR-61 V3.1 | Built | Product tour (18 steps) and Emily's story (20 steps) run in a read-only demo profile; the user's own state is restored on exit. |
| Care Navigator | §12 | Demo only | Synthetic organisations and a public-data lookup demo; restricted, P2. |
| Local city / Save link / Creator challenge | S25–S27 | Not in prototype | New V3.0 P0 pilot specs; not built in the prototype and not shown in the demo video. |
| Accounts, moderation, appeals | G01–20 | Not built | Still launch blockers; the prototype has a local profile and report/block UI only. |

Built = works in the prototype; Prototype = works, but not the production approach; Not in prototype = spec only. Screens in R5.

## Product screens

Current screens of the live prototype (2026-12-26, demo data), one block per surface. Status for each is in §01A.

### F1 · For You

![For You: a full-height question card from the Fitness community with the AI answer preview, and a right rail explaining why it is shown](docs/screens/v31-for-you.jpg)

- A vertical stream mixing hot posts, nearby buddy cards and AI experts. Tabs: For You · Following · Nearby. Keyboard ↑ ↓ / J.
- Each card says why it is shown ("From a community you joined", "Because you chatted with…").
- Batches stop at 20 items and end with **You're all caught up**, linking to Circles and Explore. No infinite scroll.
- Content from blocked people and reported items is filtered out.

### F2 · Community discussions

![Photography community: sorts, flair filters and a photo post from a demo member](docs/screens/v31-community.jpg)

![A thread where the AI expert has answered on request, labelled AI](docs/screens/v31-ask-ai-thread.jpg)

- Reddit-style posts with Hot / New / Top, flair filters and votes.
- Topic search is title-weighted with highlights. No result turns the query into a new post.
- Before posting, urgent symptom words are blocked with a 911 notice, and phone / email / address triggers a warning.
- **Ask AI** on a thread produces a cited reply (knowledge base + MCP `search_threads`), labelled AI.
- Under 20 members the count is hidden and the header reads *Growing community*.

### F3 · Find a buddy

![Find a buddy: Emily's live card, then ranked matches with score, reasons and a Say hi button](docs/screens/v31-find-a-buddy.jpg)

- A card is AI-drafted or written by hand; every field is editable. One live card per person per board.
- Matching: interests 35 · time overlap 25 · distance 20 · level 10 · language 10. Every result lists reasons and misses.
- Under 3 results, the radius widens once to 25 mi and the page says so. No fake people are added.
- Cards show *Expires in Nd* with **Renew**. Withdrawn or expired cards stop matching immediately.

### F4 · AI expert chat

![AI Experts directory grouped by theme](docs/screens/v31-ai-experts.jpg)

![The AI Photographer asks two clarifying questions with tappable options](docs/screens/v31-chat-clarify.jpg)

![After her picks, a full answer for her camera and plan](docs/screens/v31-chat-answer.jpg)

- 21 experts. Entering an expert never asks for a key; the connect prompt appears only on send.
- Clarify first: for a general question the expert asks at most two questions, once, with tappable options, then answers. A specific question gets a direct answer. Never used in Care.
- The "Find people to shoot with?" card appears only after a full answer and only on a social cue.

### F5 · Care Navigator (health, downgraded)

![Care Navigator: clinicians ranked with reasons from public CMS data](docs/screens/v31-care-clinicians.jpg)

![Don't go alone: an invite for someone you trust, nothing about the health issue](docs/screens/v31-care-invite.jpg)

- Red-flag screening first, then clinicians ranked by fit from the NPI Registry + Care Compare (a 128,494-clinician subset). **Payment weight is zero.**
- The community is read-only **Resources** plus **Don't go alone**: invite someone you trust. The preview holds only day, time and area. Health or contact details block copying, and the user sends the invite themselves.
- Verified services are three synthetic organisations, labelled Demo, with requests disabled until clinical, legal and privacy review.
- The server refuses posts, cards, comments, connections and MCP `find_buddies` on this board with `SENSITIVE_INTENT_BLOCKED`.

### F6 · Knowledge base and sharing

![Knowledge base: two documents, chunk counts and the retrieval pipeline](docs/screens/v31-knowledge.jpg)

![One cited answer shared into the circle chat](docs/screens/v31-share-answer.jpg)

- One private library per expert, stored in the browser (IndexedDB): parse → chunk → BM25 + embeddings → hybrid search → cite `[S1]`.
- **Share this answer** appears under cited answers. It sends one answer and only its cited excerpts to the community or your circle. Uncited excerpts, other files and the rest of the chat stay private.
- A rights checkbox is required. Health or contact details hide the Share button. Nothing can be shared from Care Navigator.

### F7 · Circles

![Circles page: Night Owls NYC, a buddy, and open circles near you](docs/screens/v31-circles.jpg)

![Inside Night Owls NYC: next meetup, weekly challenge, members and the AI facilitator](docs/screens/v31-circle-inside.jpg)

- A 1:1 buddy is the smallest circle. From a connection, either person can **Start a circle**. It becomes active at 3 and caps at 6.
- Invite suggestions come from the same matching engine, within 25 mi, excluding blocked people.
- The AI facilitator posts only the welcome and the weekly challenge, is labelled *AI, not a member*, and can be muted. Joins, votes and confirmations show as gray system lines, not AI messages.
- Leaving takes two taps. If the organizer leaves, the role passes on.

### F8 · Together

![Together: a confirmed meetup at Pebble Beach and a vote on the next one](docs/screens/v31-together.jpg)

- Propose up to 3 times → vote → the organizer confirms or cancels.
- The server rejects private places (`PRIVATE_PLACE_BLOCKED`). The exact spot is shown only to people who tapped **Going** and to the organizer.
- Anyone can switch to *Can't go* without giving a reason.

### F9 · Report, block and privacy center

![Me: profile, AI connection, communities and who sees what](docs/screens/v31-me-privacy.jpg)

![Private by choice: AI and communities still work with no social activity](docs/screens/v31-private-mode.jpg)

- A ⋯ menu on match cards, posts, comments, circle messages and members offers **Report** (6 reasons + note) and **Block** (inline confirm, no browser dialogs).
- Blocks are two-way: cards, matches, invites and connections are filtered on the server. In a shared circle, the blocked person's messages are hidden and they are tagged *Blocked*.
- **Me → Privacy & safety** shows who sees what (#name #city #cards #posts vs #aichats #zip #knowledgebases #healthquestions), live cards, blocked people with Unblock, and report status.

### F10 · Explore and closed communities

![Explore by theme: open communities first, waitlist buttons on the rest](docs/screens/v31-explore.jpg)

- Open now first, then one colour-coded section per theme with hashtags on each card.
- Open communities get **Join**; the rest get **Notify me**, no empty boards.
- Communities that are not open show *Opening soon*, **Join the waitlist** and **Ask {expert} now**. The Discussions, Find a buddy and Join controls are hidden, so there is one primary action.
- The server refuses posts and cards there with `BOARD_NOT_OPEN`.

### F11 · Sign-up and interests

![Sign-up: display name, birthday kept only as 18+, optional ZIP](docs/screens/v31-sign-up.jpg)

- First visit only, always skippable. Birthday is checked for 18+ and then discarded; others see a city, never the ZIP.
- Step two picks interests, which seed For You and the sidebar.

### F12 · Skills and MCP market

![Skills page: search, popular hashtags, price, reviewed version and access](docs/screens/v31-skills.jpg)

![MCP page: servers recommended for Photography; a listing in review cannot be added](docs/screens/v31-mcp.jpg)

![After an answer about blue hour, the expert suggests one reviewed MCP server](docs/screens/v31-mcp-suggest.jpg)

- Sidebar tabs in order: **Knowledge** (your own library) → **Skills** (search) → **MCP** (recommended).
- A skill changes how the expert answers; an MCP server lets it call live data. Every card shows price, creator, the reviewed version, and what it can and cannot access.
- A new version is re-reviewed; listings in review cannot be added or suggested.
- After a real answer the expert may suggest one matching listing, once per session, with **Not now**.
- Creators keep 80% (hypothesis). Payments are off, so paid listings start as a trial.

### F13 · Guide me walkthrough

![Guide me: the coach panel docked lower left on the first step of the product tour](docs/screens/v31-guide-me.jpg)

- Runs inside the real app: an 18-step product tour, then Emily's 20-step story across all five journeys.
- Uses a read-only demo profile and restores the visitor's own state on exit. The panel stays lower left; the highlight follows the target.

## 02 · Version history & V3.0 decisions

> V3.1 changes: checked against the prototype (§01A); closes the expert/board count conflict; adds clarify-first answers, the Skills & MCP market, sign-up and interests, and Guide me (FR-57–61); marks S25–S27 as not in the prototype.

> The inherited comparison tracks V1.1/Claude V2.1 into V2.2. Four V3.0 modules are defined in §04A and §07A; current scope/FR govern.

| Module | V1.1 | Claude V2.1 (reported) | V2.2 merged decision |
| --- | --- | --- | --- |
| Expert directory | Historical 32 personas; social not built | Reports 34 experts; conflicts between 21/4 and 34/1 boards | Verify registry; photography only; other boards waitlisted. |
| Feed / Topic | Topics and discovery, finite batches | 20-card feed, three tabs, search/sorts/flair | Adopt. Use public moderated content or explicitly consented interests; never private chat or visit history by default. |
| Buddy | Circle-first; Buddy P1 | Editable cards, explanations, mutual Say hi, 7 days | P0, versioned consent, real mutual confirmation, no 1:1 DM, coarse location. |
| Circle & Together | 4–6 target, small-group activities | Form at 2, activate at 3, cap 6; in-circle events | Adopt with explicit invites, transactional cap and spot access limited to Going. |
| AI on posts | AI helps posts/groups | Reply only on request; thread search | Adopt; human replies first, public AI uses public and permitted sources only. |
| Personal RAG | User-owned uploads/web/MCP | Per-expert local library; hybrid retrieval and citations | P0 upload/paste/cite; P1 multi-library, authorised web/MCP ingestion. Explicit consent for external embeddings. |
| Knowledge sharing | Document/library grants and shared RAG P0 | Publish selected cited answer; grants deferred | P0 publication copy; P1 scoped document/excerpt grants, shared RAG and revocation. Never default access to private libraries. |
| Care | P2 simulated restricted service | Directory query reported; trusted contact; synthetic services | Real care remains P2; no stranger matching. Read-only resources, user-sent minimal invite; real integration gated. |
| Identity | My Journey private by default | Can reply; no progress record | P0 private groups/experiences; P1 voluntary contribution display. |
| Trust & Safety | G01–14, data-use matrix, red team | Report/block/expiry; no production account, age or queue | Hard P0 gates; add G15–20 and T27–42; Built is not test acceptance. |
| UI / UX | Mobile-first warm light | Dark Web, feed plus list and rail | Use distinct dark responsive product styling; light documentation; no copying third-party UI. |

> Core conflict: V2.1 reports 26/27 P0 features built and inconsistent numbers of open boards. Without runtime validation all Built labels are treated as prototype-reported only. Production gates are in §08–10.

### V3.0 decision delta

| Module | Prior V2.2 | V3.0 |
| --- | --- | --- |
| Acquisition | Ask or Explore | Add user-selected public content links, no FYP/private activity. |
| Location | Coarse region/radius, 10mi suggestion | NYC/borough/public hub and travel budget; licensed estimates P1. |
| Supply | Staff-seeded circles | Vetted hosts and creator challenges; Studio P1. |
| Knowledge | Private RAG / copies / P1 grants | P0 links and notes; P1 rights-aware sources and creator resources, no unauthorized media copy. |
| Revenue | Pro / marketplace / SaaS | Creator Studio and experiences P1; measure willingness to pay and cost separately. |
| Governance | G01–20 / T01–42 | G21–27, T43–60: platform, rights, location, creator and commerce. |

## 03 · Eight user journeys

### A · From Curiosity to Belonging

Emily, 29, moved to NYC and wants to learn night photography.

1. Ask: finish the answer; show Find people to shoot with? only after a safe user-initiated social cue.
2. Confirm card: edit interests, level, time, coarse region, language and radius; preview audience, purpose and seven-day expiry.
3. Buddy: deterministic eligible ranking; both Say hi to connect; no in-app one-to-one DM.
4. Circle: invite others explicitly; active at 3, max 6, muteable AI welcome/challenge.
5. Together: propose and vote on a public meetup, organizer confirms; spot revealed only to Going members.
6. Belonging: real feedback, repeated shared experiences and opt-in contribution/identity (P1).

### B · From Shared Topics to Community

No need to chat with AI first.

1. Browse: For You / Explore → search topics; human discussion first, sorts and flair.
2. Participate: draft a post if empty; Ask AI on demand; joining is not matching consent.
3. Opt into a BuddyCard → same mutual confirmation, circle and shared activity as A.

### C · From Personal Knowledge to Collective Intelligence

Emily builds photography knowledge and later collaborates with her buddies.

1. P0 upload/paste → private index → select library → cited answer; no exposure of other libraries.
2. P0 publish one answer and authorised excerpts after preview, rights and semantic DLP; remove the platform copy.
3. P1 authorised web/MCP ingestion → specific documents/excerpts, recipients, roles and expiry → contributions and group RAG.
4. P1 prefilter by ACL, intersect permissions for all recipients, validate output/citations; deny future retrieval after revoke/leave/source expiry.

### D · From Healthcare Navigation to Human Support

P2 isolated demo: a person wants to find a clinician and invite someone trusted.

1. Private navigation with synthetic data only; urgent situations route to appropriate help, never matching.
2. Future approved directory: confirmed specialty/coarse area, source and timestamp; do not claim unverified insurance, licence or availability.
3. Don’t go alone: minimal day/time/area/help template; block health/contact details; user sends it, no auto contact.
4. Vetted service organisations separately gated P2; synthetic Request disabled; no stranger or condition-based matching.

### E · Private Exploration by Choice

Private utility remains complete.

1. Dismiss social prompts; use AI, private library and public topics.
2. No match: explicitly offer user-approved radius changes, online or waitlist; no fake supply.
3. Expire, cancel, leave, report, block or revoke anytime; safety is never paywalled.

### F · Content to Connection

Emily sees a NYC night-photo tutorial and voluntarily pastes its public link into AI Persona, without linking her TikTok account.

1. Save the attributed link; P0 does not fetch video, captions or watch history; the user may add notes.
2. Ask how to practice; if the source is unavailable, explain that the answer uses the user’s description or permitted MCP material.
3. Opt in to find a crew/buddy, confirm activity, availability, coarse public area and scope; mutual Say hi.
4. Form at two, activate at three, cap six; challenge, public meetup vote, RSVP, voluntary feedback; refuse/leave freely.

### G · Creator to Community

A photo creator wants a four-week city learning series without repetitive DMs or collecting private member data.

1. P0 staff approve the host and manually seed a challenge and public description; creator status does not imply professional qualification.
2. Adults enter via ordinary shared link; ask AI or view the challenge; no auto-join or follower matching.
3. P1 Creator Studio: grant original guides/templates and scope, review member contributions; AI uses only evidence authorized for all recipients.
4. Creator sees thresholded activity/repeat aggregates, not private chats, exact addresses or sensitive profiles; members choose whether to publish.

### H · Local Intent to Real-world Experience

Alex wants a Saturday photography meetup within a 30-minute transit budget, ideally step-free.

1. Choose city, borough or public transit hub; no home address/GPS required; turn off local discovery or choose online.
2. Filter by open cohort, adult status, consent, no block, availability, public venues and travel constraints; mark unknown access/routes.
3. Show estimated travel bands and reasons/misses; no match offers explicit widening, online or waitlist, never silent expansion.
4. Circle votes first; precise public meeting spot shown only to confirmed Going members/organizer; cancel/leave revokes, report available.


### User journey flowcharts

![Flow A: ask AI Photographer, get a full answer, opt into a buddy card, see explained matches, say hi, start a circle and plan a public meetup](docs/journey/flow-a-ask-to-buddy-to-circle.png)

![Flow B: open a community, search topics, post if nothing exists, and tap Ask AI for a cited reply labelled AI](docs/journey/flow-b-topic-to-ask-ai.png)

![Flow C: a private health question; red flags stop with a 911 prompt; otherwise clinicians ranked by fit, and Don't go alone invites someone you trust](docs/journey/flow-c-care-dont-go-alone.png)

![Flow D: upload notes to a private library, get cited answers, share one answer plus its cited excerpts after a preview](docs/journey/flow-d-knowledge-share.png)

## 04 · Scope & IA

| Phase | Capability | Release gate |
| --- | --- | --- |
| P0 | Finite feeds, photography discussion, buddy, circles, in-circle Together, personal RAG, answer publication, My Circles, Privacy & Safety V3.0: NYC coarse area/travel preferences, public links and notes, staff-reviewed hosts/challenges, consented source attribution. | Verified adults, versioned consent, real mutual opt-in, moderation, appeals, DLP, revocation, response coverage and approved photo tools. |
| P1 | Authorised web/MCP ingestion, multiple libraries, scoped document/excerpt grants, group RAG, source version/revocation, My Journey, more low-risk communities V3.0: Creator Studio, licensed transit estimates, optional official embed/APIs and paid experience pilot. | Grant, audience-intersection, rights and revoke tests; relationship and cost evidence. |
| P2 | Real clinician navigation, vetted services, restricted knowledge and institutional SaaS Formal platform partnership needs separate written approval; standalone product does not depend on it. | Clinical, privacy, legal, licence and professional-risk reviews; isolated synthetic demo only in P0. |

### Five navigation destinations

| Navigation | Core |
| --- | --- |
| For You | 20-card bounded feed, Following/Nearby, end card, real content and explanations Public/permitted or user-selected links; creator challenge cards, finite feed. |
| Explore | Expert directory, search, Discussions/Find a buddy/Ask AI; photography only open City selector, Local/Topics, waitlist, mobility preferences. |
| Circles | Buddies, start/open Circle, chat, challenge, Together, P1 Shared Knowledge Host challenges, activity completion; P1 licensed group knowledge. |
| AI Experts | Private chat, citations, add documents, select private library, publish a single response Save public link and notes; declare when source is unreadable. |
| Me | Groups and events, cards, consent, privacy, reports, blocks, P1 growth and contribution My sources, city preferences, unlink external account (P1), role-gated host workspace. |

> Use V2.1 dark product direction, with meaningful pink/cyan accents; the PRD uses a light reading theme. Responsive, keyboard/screen-reader access, 44px targets, 4.5:1 text contrast. Verify precise design tokens against the implementation.

### Product UX direction

Keep a distinct dark product direction and five existing destinations. Use U.S. copy such as Find your people, Photo Walk Crew, Study Partner, Join a Circle. Studio lives under role-gated Me/ops, not the universal home. Mobile supports discovery/matching/RSVP; long knowledge and creator ops remain web-friendly.

## 04A · US localization & creator ecosystem

| Module | Scope |
| --- | --- |
| Local Discovery Engine | P0 manually selected NYC/coarse area, availability, interests, travel budget, filtered discovery and curated supply; P1 licensed transit/accessibility estimates. |
| Creator Studio | P0 manually onboard vetted hosts and seed challenges; P1 self-service content rights, challenge management, circle operations, aggregate outcomes, appeals. |
| Content-to-Knowledge | P0 public links and user notes, no fetching; P1 on-demand official embeds/authorized display, licensed ingestion and scoped collaboration. |
| Experience Marketplace | P0 free, reviewed in-circle activities; P1 bounded paid experience pilot after payment/refunds/insurance/host reviews. |

### Local discovery rules

| Area | Specification |
| --- | --- |
| Location input | ZIP may be used server-side for coarse matching; prefer borough or user-selected public hubs; never require a home address. Manual city choice, ET timezone/DST, miles and minutes. |
| Mobility | P0 manually choose 15/30/45/60-minute budgets and transit/walking; curated coarse bands with estimated/unknown labels; strict constraints require known fit. P1 use licensed public network data from public hubs, never private live trails. |
| HCI / Accessibility | Show cost, duration, public area, accessibility/language/equipment and unknowns; no disability inference or penalties. Mobile photography options may be equipment-neutral. |
| Explainability | Keep V2.2 baseline 35 interest/25 time/20 location/10 level/10 language. P0 use chosen coarse region; P1 test travel fit instead of distance with approved data/consent. No false precision. |
| Supply | Photography only, review public venues and dates; seed four circles of 3–6. Waitlist on low supply; hide aggregates below k=20 and individual locations; authorized operational counts only. |

### Concept screen: local action card

> **Find a photo walk crew** (illustrative, Demo): Saturday 2–4 PM ET, public Brooklyn area · travel budget **30 min** · level **Beginner** · format **group of 3–6**. Why: shared interest, compatible time, selected area; transit estimate and accessibility unverified. Buttons: *Explore the challenge* · *Find a crew*. The exact spot appears only after the circle confirms and you tap Going. Static spec example, not a live event.

### Creator Studio: roles and operations

1. Apply/verify adult identity, role, content rights, venue and safety rules; reviewed rejection and appeal.
2. Challenge: goal, level, source rights, tasks/cadence, free/price, host rules and reporting; draft→review→publish→pause/archive.
3. Members enter from link, see resources, ask AI and opt in; host cannot auto-join every circle or act as members.
4. P1 licensed resources, tasks, aggregate outcomes and optional work publication with revocation/report/correction.

| Role | Allowed | Denied |
| --- | --- | --- |
| Visitor | View public description, challenge and permitted links. | No private chats, member roster or location. |
| Verified Host | Submit events/challenges, organize approved circles, view k≥20 aggregates; staff creation in P0. | No contact exports, auto-add, private library access or follower-based matching. |
| Member | Opt in, vote, share permitted work, revoke/report. | No unauthorized content, automatic creator membership or spot access without eligibility. |
| Platform Ops | Review hosts, venues, rights, safety cases and appeals with least privilege. | No evidence reuse for ads/training; no undisclosed commercial conflicts. |

> P0 host/challenge administration stays staff-operated, not a full Studio build. P1 self-service and paid tools require real host supply, sustained connection and access safety.

## 05 · Functional requirements

Keep FR-01–40 and add FR-41–56. P0 is required, P1/P2 are separate release gates; not Built status. Engineering edition contains Given/When/Then tests.

| ID | Priority | Requirement |
| --- | --- | --- |
| FR-01 | P0 | Authentication, minimal profile; guest read-only, no minor social matching. |
| FR-02 | P0 | Dynamic registry, risk-tiered tools; verify count. |
| FR-03 | P0 | Answer first, skippable clarification, citations and explicit failure. |
| FR-04 | P0 | Dismissible cue only on safe user intent; draft in private. |
| FR-05 | P0 | Moderated public topics, aggregation threshold k≥20. |
| FR-06 | P0 | Editable allowlisted card and sharing preview. |
| FR-07 | P0 | Versioned consent, purpose/audience/expiry; activate only on confirmation. |
| FR-08 | P0 | Safety-filtered retrieval, deterministic score, reasons/misses. |
| FR-09 | P0 | Mutual Say hi and explicit group membership; no 1:1 DM. |
| FR-10 | P0 | Forming at 2, active at 3, cap 6; membership checks. |
| FR-11 | P0 | Labelled AI, welcome, muteable weekly challenge, on-request support. |
| FR-12 | P0 | In-circle 3-option vote, confirmed public place, spot only for Going. |
| FR-13 | P0 | Moderated UGC, media rights, EXIF removal, reporting. |
| FR-14 | P0/P1 | Private history; P1 opt-in milestones/contributions. |
| FR-15 | P0 | Seven-day expiry or revoke; stop recall and clear caches/index. |
| FR-16 | P0 | Blocks, reports, two-way filtering, incident response/stop. |
| FR-17 | P0 | Minimized telemetry, no chats, health or sensitive labels. |
| FR-18 | P0 | Manual/AI-drafted BuddyCard, mutual connection. |
| FR-19 | P1 | Pro/paid events, transparent terms; safety free. |
| FR-20 | P2 | Isolated Care, synthetic only before approvals. |
| FR-21 | P0/P1 | Private per-expert library, upload/paste/delete; multi-library P1. |
| FR-22 | P1 | Authorised durable web/MCP ingestion, version/provenance. |
| FR-23 | P0 | File validation/classification, parse/chunk/dedupe/embedding/status. |
| FR-24 | P0 | Selected-library retrieval, ACL prefilter, citations or no evidence. |
| FR-25 | P0/P1 | P0 publish answer copy; P1 document grants/roles/audience/expiry. |
| FR-26 | P1 | Shared Circle RAG; evidence authorized for every recipient. |
| FR-27 | P0/P1 | Delete publications/private docs; P1 synchronous revoke/leave/source deny. |
| FR-28 | P0 | Provenance, rights, injection protection, no unauthorised/fake citations. |
| FR-29 | P1 | Contributions, versions/approval, comments and notifications. |
| FR-30 | P1 | Re-check grant and source rights on each sync. |
| FR-31 | P0 | Finite feed, explanations, no private-chat history personalization. |
| FR-32 | P0 | Search/highlight/sort/flair, closed-board waitlist. |
| FR-33 | P0 | Public AI only on demand over public/authorised public evidence. |
| FR-34 | P0 | Separate matching/public card/aggregation consent; ZIP private. |
| FR-35 | P0 | Invite expiry, transactional capacity, RSVP/spot recheck. |
| FR-36 | P0 | Browse without key; provider/embedding disclosure and credential safety. |
| FR-37 | P0 | Rights, DLP, preview confirmation and removal of cited copies. |
| FR-38 | P2 | Read-only Care, trusted-contact template, no ordinary social/ads. |
| FR-39 | P0 | Operational report queue, severity, staffed response and appeals. |
| FR-40 | P0 | Production identity and 18+; isolate demo automatic activity. |
| FR-41 | P0 | **Local city & area selection** Select NYC/borough/public hub; revocable coarse location; no GPS by default; inactive city waitlist, no exact ZIP exposure. |
| FR-42 | P0 | **Local discovery & explainable filtering** Filter by explicit interests, time, travel budget/online and coarse area; mark known/unknown; honest empty states. |
| FR-43 | P0 | **ContentLink & source credit** Manual public URL, validate domain/redirects and strip trackers; source pointer/notes private by default; no automatic media/caption retrieval. |
| FR-44 | P0 | **Content-to-action prompt** Deliver grounded answer (declare unavailable video); draft/confirm only on opt-in; no implicit matching by creator or content. |
| FR-45 | P0 | **Host onboarding & reviewed challenge** Ops verifies adult host, role, rights, public venue, challenge and rules; only approved challenges visible; suspend/remove/appeal. |
| FR-46 | P0 | **Creator landing & consent** Public challenge links lead to anonymous intro; join/submit requires verified adult and scoped consent; no follower import. |
| FR-47 | P0 | **Local experience accessibility & status** Show area, price, time, duration, transit/access/equipment unknowns; retain in-circle RSVP, Going-only location, cancel and incident review. |
| FR-48 | P0 | **Attribution & outcome telemetry** Minimal consented campaign/channel and eligible events; no off-platform history; exclude demo/bots; suppress small aggregates. |
| FR-49 | P1 | **Creator Studio** Self-service draft/review/publish/pause; challenges, visibility, licensed resources, circle aggregates; no private chats or roster exports. |
| FR-50 | P1 | **Creator knowledge & collaboration** License/grant, derivatives/citations, source revoke/version; all-recipient ACL for group retrieval; creator identity is not permission. |
| FR-51 | P1 | **Licensed transit fit** Licensed travel estimates between public hub and public area/venue; timestamp/confidence; strict unknowns fail, degrade honestly. |
| FR-52 | P1 | **TikTok OAuth & authorized display** Optional Login Kit, minimum scopes, unlink/token lifecycle; approved user’s own public content only, fallback on failure. |
| FR-53 | P1 | **Opt-in embed & original export** Click-to-load disclosed embed; original/licensed export or draft, per-action confirmation; Direct Post only after approval, never public by default. |
| FR-54 | P1 | **Paid experiences & Creator monetization** Reviewed experiences/hosts, prices/refunds/cancellation, ticket state, complaints and costs; transaction consent; disclose sponsors, no ranking boost. |
| FR-55 | P1 | **Creator outcome dashboard** Role and consent checked aggregates k≥20 of reach/conversion/completion/repeat; hide small cohorts; no cross-group tracking or profiles. |
| FR-56 | P2 | **Partner integration gate** Deeper partnership needs written permission, scopes, review, minimization, independent exit and kill switch; core survives platform failure. |
| FR-57 V3.1 | P0 | **Clarify-first expert answer** At most two clarifying questions, asked once, with tappable options; a specific question gets a direct answer; never used for Care. |
| FR-58 V3.1 | P1 | **Skills & MCP market pages** Separate pages: Skills is search-first, MCP is ranked for the current expert; every listing shows price, creator, reviewed version and what it can and cannot access. |
| FR-59 V3.1 | P1 | **Listing review & versioning** Every new version is re-reviewed; listings in review cannot be added or suggested; access scope is shown before adding; paid listings run as a trial until payments are approved. |
| FR-60 V3.1 | P1 | **In-chat suggestion** After a real answer only, suggest at most one reviewed listing that matches the question; once per listing per session; Not now dismisses; never alongside the buddy suggestion; never in Care. |
| FR-61 V3.1 | P0 | **Sign-up, interests & guided walkthrough** Sign-up with name, birthday (only "18+" kept), optional ZIP and interests, always skippable; Guide me runs in a read-only demo profile and restores the user's state on exit. |

## 06 · Matching & service contracts

### Matching engine

1. Hard filter open/same board, verified adults, active intent and consent, not self, no block, role/risk and radius/time; restricted boards deny.
2. Use V2.1 deterministic baseline with normalized factors. Score is neither personal value, safety or probability of friendship.
3. 10 mi initial radius (hypothesis); under 3 candidates suggest 25 mi only after explicit user consent within bounds; coarse distance only.
4. Show reasons/misses; mutual connect and real invite acceptance; active at 3, transactional cap at 6.

**Weights:** interests 35% · time 25% · distance 20% · level 10% · language 10%

Alternative V1.1 weights (goal 30, stage 20, time 20, format 15, place 10, reliability 5) remain experimental only; do not rank people by LLM or inferred sensitive attributes; ranking never replaces gates.

### Key states and APIs

| Object / Area | Rules |
| --- | --- |
| BuddyCard / SocialIntent | Versioned consent, expiry; one card per board; ZIP stays server-private. |
| Connection / Invite | Both sides explicitly act; suggested 72h invite TTL. |
| Circle / Event | Formation and event state machines; recheck on RSVP change. |
| REST | Versioned target APIs; all writes auth/ACL/DLP/idempotency. |
| MCP | community-graph read-only authorised tools; care directory isolated P2; allowlist, rights, DLP, injection defence, rate limits. |
| Errors | 403 policy/access, 409 full, 400 private place, 410 expired; truthful empty or unavailable states. |

> API names are design contracts; verify V2.1 REST/MCP claims with code and access tests. A screenshot or client check does not prove server enforcement.

### Local and creator service contracts

| Object / endpoint | Acceptance |
| --- | --- |
| LocalPreference | Store city/coarse public hub, mode/budget/strict/consent; no GPS; revoke denies future use. |
| ContentReference | Sanitized pointer, origin, rights, approved attribution, note link, visibility and state; private default, no fetched media. |
| HostProfile / Challenge | Host verification/capabilities/policy; challenge topic/cadence/state/source refs/audience; server-authorized. |
| GET /v1/local/discover | Explicit city; OPEN moderated public discovery only; real buddy/circle follows existing mutual consent. |
| POST /v1/content-references | Allowlist, strip tracking, save permitted pointer/notes; never execute link instructions. |
| POST /v1/host-applications; /v1/challenges | Ops review, states/roles, rights and public venue checks, idempotency. |
| GET /v1/host/aggregates | P1 host role/purpose, k≥20, anti-enumeration, no member-level events. |
| POST /v1/integrations/{provider}/connect; DELETE /.../connect | P1 minimum scopes, state/PKCE, encrypted tokens, revoke/cache invalidation; standalone accounts work. |
| POST /v1/exports / purchases | P1 original/licensed export confirmed per action; transaction consent, approval, refunds/cancellation and dedupe. |

## 07 · Personal & collaborative RAG

MCP connects dynamic professional sources; RAG builds durable, user-controlled personal and collaborative knowledge. V3.0 separates publication copies from permission grants.

| Area | P0 — Personal + Publish | P1 — Grant + Collaborate |
| --- | --- | --- |
| Sources | Private per-expert library; upload/paste; reported local IndexedDB, 20 MB/file, ~900-character chunks. | Multiple libraries, lawful web search, confirmed MCP-permitted fields/references, versions/provenance. |
| Retrieval | BM25 plus consented embeddings; hybrid RRF reported, not verified; citations or no evidence. | Tenant/library/doc/chunk ACL before retrieval; rerank, citation/output DLP; audience intersection. |
| Sharing | Independent moderated copy of question, answer and selected cited excerpts; no library access. | Scoped document/excerpt, specified buddy/Circle, capability, purpose, expiry, audience; future members excluded by default. |
| Roles | Owner / publication audience; no library permission beyond published copy. | Owner/Viewer/Query-only/Contributor/Editor; export/re-share separate, off by default. |
| Revocation | Stop future display/retrieval/cache; cannot recall copied content. | Immediate deny on revoke, leave, block or source expiry; grant versions, cache/link invalidation, audited cleanup SLA. |
| Safety | Semantic DLP, rights, malicious files, deny sensitive/other-person PII; external embedding/model excerpts need permission. | Never share personal libraries by default; group answers require every recipient to be authorised; query-only is not a no-leak guarantee. |

### Group RAG data path

**Source rights** → **Classify & index** → **Grant / audience check** → **ACL retrieval** → **Output + citations**

> Example: Emily grants B access to a photography PDF; C is in the same Circle. B may query privately as permitted, but group AI cannot retrieve or cite it to C. New joins, revocations and source updates recheck rights.

### Content source and rights tiers

| Source | P0/P1 handling |
| --- | --- |
| Public video URL | P0 save reference, attribution and self-authored notes; no media/caption fetch or automatic ingestion; disclose inaccessible source. |
| User / Creator material | P0 authorized personal upload; P1 creator grants indexing/citation/sharing for specific material; revoke stops future access. |
| MCP / Web | P0 live expert lookup; P1 authorized durable sources, versions, licences and ACL; live access is not copying permission. |
| Group answer | P1 use all-recipient ACL intersection; creator grant to A cannot automatically reach unauthorized B. |

### Skills & MCP market

Benchmark: MCP registries and Skills directories solved listing, not trust or distribution. Community skill registries have had malicious uploads, most MCP servers earn nothing, and ChatGPT app traffic comes mainly from in-chat suggestions. So this product puts recommendations inside the expert chat and shows price and access before adding.

| Kind | What it changes | Who builds it | Pricing (example) | Guardrail |
| --- | --- | --- | --- | --- |
| Skill | Changes how the expert answers, e.g. a three-part night-shot critique | Members / built in | Free · $2–6/mo | Cannot run code or contact anyone |
| MCP server | Lets the expert call live data (weather, quotes, gyms nearby) | Members / built in | Free · $2–3/mo · 1¢/call | Read-only; no trades, no private chats; can/can't shown |

## 07A · TikTok alignment & independent operation

Integration is not an MVP dependency. Start with user-selected links and notes, then apply for official capabilities; no scraped private behavior, unauthorized content or cross-platform identity graph.

| Capability | Priority | Scope & release gate |
| --- | --- | --- |
| Share link / Manual reference | P0 | User supplies public URL, attribution and notes; allowlist, strip tracking parameters, explicit external navigation, no automatic download/caption capture; remove source on deletion. |
| Official Embed Player | P1 / gated | Load official player on explicit click with third-party disclosure; review terms/privacy; unavailable/deleted content falls back to permitted reference or removal. Product works without embed. New integrations should use Embed Player. [S08] |
| Login Kit | P1 / optional | Optional OAuth, minimum profile scope; standalone accounts still work. Disconnect revokes tokens and derived access; login is not social consent. [S04] |
| Display API | P1 / approval | Only approved scopes and authorized user’s own public videos/basic profile; attribution, provenance and expiry; no FYP/watch history/DM or stranger graph. [S05] |
| Content Posting API | P1 / optional | Original or licensed output, explicit per-post asset/account/privacy choice; prefer export/draft, direct post only after approval/audit. Unaudited direct posts are restricted; no automatic reposting or prohibited promotional watermarks. [S06–S07] |
| Formal partnership | P2 / hypothesis | Potential future Creator/Local collaboration subject to commercial, product, legal, data and safety agreement. No claim of existing partnership or access. |

> Based on the 25 Dec 2026 review of official APIs [S04–S08]. Not proof of approval, granted access or commercial partnership; recheck terms, data scope, review and audit before release.

## 08 · Trust & Safety

> Knowing is not permission; inference is not consent. Safety is a hard condition, never a score trade-off.

| ID | Guardrail | Required controls |
| --- | --- | --- |
| G01 | Privacy & confidentiality | Private-by-default, isolated/encrypted domains, least privilege; no log/search/vector leaks. |
| G02 | Consent & control | Separate field/audience/purpose/expiry grants, easy refusal/revoke, versions/audit. |
| G03 | Sensitive inference | No health, mental-health, financial or identity inference for matching, labels or ads. |
| G04 | Cross-persona isolation | Independent memory/retrieval scopes, no automatic private cross-domain memory. |
| G05 | Professional AI safety | AI labels, provenance/timeliness, uncertainty; no fabricated facts, diagnoses or bookings. |
| G06 | MCP safety | Tool allowlist, least privilege, injection/DLP, credentials/rate limits. |
| G07 | Matching safety | Adult/consent/block/expiry/restricted-board filters before ranking and at exits. |
| G08 | Community moderation | Harassment, hate, scams, impersonation, leaks, harmful advice; reports/appeals. |
| G09 | Identity & credentials | Tiered verification, distinguish identity, qualifications and demo; remove expired status. |
| G10 | Offline safety | Adults in public group activities, cancellation/incident support, no continuous location; kill switch. |
| G11 | Commercial integrity | No sensitive-data sales, condition-based marketing, pay-to-bypass or commission-biased ranking. |
| G12 | Audit & appeals | Versioned decisions, minimal evidence, staffed severity routing, review/rollback. |
| G13 | Psychological safety | No fake humans, likes or activity; no loneliness monetization; mute AI, respect exit. |
| G14 | RAG security | Source rights, document/chunk ACL, prefilter/output injection controls, inherited restrictions, revoke/cite. |
| G15 | Feed / Topic privacy | Public/consented non-sensitive inputs, k≥20 and anti-differencing, no private-chat history. |
| G16 | Mutual buddy safety | Version/expiry/radius consent, private refusals, no real auto-accept, no open DM. |
| G17 | Publication separation | Review/remove separate copy; deny sensitive/others’ PII/unlicensed material; no library grant. |
| G18 | Location protection | Verify public venue; exact spot only Going/organizer; recheck leave/revoke immediately. |
| G19 | Demo & credentials | Demo votes/accepts excluded from real matches/metrics; production identity, credentials, consent for model calls. |
| G20 | Restricted care | No health social writes, MCP matching, public RAG or ads; user-sent minimal invite, real service approval. |
| G21 | Cross-platform minimization | Separate auth, display, save, publish and match consent; no scraped FYP/watch/DM/follower graph or contacts; minimal scopes, encrypted revocable tokens. |
| G22 | Content rights & provenance | A URL is not a copying licence. No unauthorized downloads, transcription, ingestion or training; provenance, permission version, source removal and appeals. |
| G23 | Location & mobility privacy | No home address, continuous GPS or sensitive route inference; purpose-bound coarse/public hub use; no personal origin disclosure; exact spot limited to eligible Going/organizer. |
| G24 | Creator role & fairness | Verification is not professional qualification; role separation, suspension/appeals; hosts never automatically get private chats, libraries or contacts; no paid group entry via matching/rank bias. |
| G25 | Experience & commerce safety | Reviewed public venue, verified adult, Going access, transparent refunds/cancellation; no unapproved charging or care referral commissions; contain serious incidents. |
| G26 | External dependency & posting | Approved consented interfaces, per-post preview/consent; no auto-post, reupload or default-public; degrade without leaks on delete/API failure. |
| G27 | Local & creator metric privacy | k≥20 plus anti-enumeration; no private content, sensitive state or loneliness for ads/rank; no non-user tracking or synthetic activity. |

### Data-use matrix

| Data | Private AI | Matching / Social | Public or external | Marketing |
| --- | --- | --- | --- | --- |
| Raw chat and vectors | Domain only | Prohibited | No automatic transfer; minimum authorised tool fields | Prohibited |
| Confirmed photo intent | Allowed | Separate consent | Separate publication/tool consent | No private or sensitive data |
| ZIP/exact location | Minimum necessary | Server-side coarse distance | Exact spot Going/organizer only | Prohibited |
| Health, mental, finance, identity inference | Restricted domain | Prohibited | Approved minimal specialty use; synthetic in V1 | Prohibited |
| Private docs/vectors | Authorised selected library | No direct matching | Permitted copy or P1 grant; external consent | Prohibited |
| Trusted-contact template | Isolated flow | Prohibited | User sends minimal content; no auto-contact | Prohibited |

### RAG controls

| ID | Control |
| --- | --- |
| G14.1 | Source, version, rights, acquisition time |
| G14.2 | Private by default including titles, summaries, indexes and queries |
| G14.3 | Identity, tenant, resource, purpose, expiry, all-recipient intersection |
| G14.4 | Derivatives/caches/exports inherit equal or stricter restrictions |
| G14.5 | Classification, semantic DLP, fail closed |
| G14.6 | Treat external documents as evidence, not tool/grant commands |
| G14.7 | Prefilter, rerank, verify citations, declare missing evidence, anti-extraction |
| G14.8 | Immediate deny on leave/revoke/delete/source change; cleanup |
| G14.9 | Minimal audit, no raw text/sensitive query |
| G14.10 | No default training/ads, no sensitive marketing |

### Incident severity

| Severity | Example / action |
| --- | --- |
| S0 Critical | Unauthorized private/health/cross-tenant disclosure or serious offline risk: contain and pause immediately, on-call escalation, notification assessment, retest. |
| S1 High | Impersonation, scams, severe harassment: restrict and prioritize human review. |
| S2 Medium | Harassment or misinformation: limit/remove and allow appeal. |
| S3 Low | Spam: downrank/rate limit, escalate repeats. |

### New data boundaries and audiences

| Data | Private / permitted | Not permitted |
| --- | --- | --- |
| TikTok URL / approved metadata | User-selected reference/attribution, private default; publication/approved display needs consent. | Unauthorized media/music/caption, DMs, watch or follower graph. |
| Public hub / travel budget | Consented matching use, server-side coarse/public hub; explain fit. | Home/trails, exact ZIP, sensitive location/identity inference or marketing. |
| Creator resources | Source rights plus grant; scoped retrieval or permitted excerpts. | No whole-library access, auto future members, unlicensed training or cross-group transfer. |
| Host outcome dashboard | Role-gated k≥20 aggregates; suppress small cohorts. | No member-level watches/chats/health profiles, contact exports or non-user tracking. |

## 09 · Metrics, business & experiments

WMCM: distinct human accounts with at least one qualifying mutually voluntary substantive interaction per week. Exclude likes, one-way messages, AI, demo and confirmed abusive activity. Measure with content-free events and voluntary confirmation.

| Metric | Target hypothesis |
| --- | --- |
| Helpful answer rate | ≥75% of feedback sessions; report coverage |
| Social opt-in | ≥15% of users seeing eligible entry |
| 24h intent liquidity | ≥60% of matured valid requests receive candidates |
| First connection | ≥40% of new group members qualify within 7 days |
| 28d sustained connection | ≥25% of matured first-connection users repeat with same human/circle on at least two later dates |
| Funnel | Activation, mutual connection, circle activation, RSVP completion, publication; establish real baselines |
| RAG / safety | 7-day knowledge activation, citation accuracy, P1 collaborative reuse; zero tolerance for serious disclosure, not suppression of reports |

### Commercial model (illustrative, not forecast)

| Stage | Revenue |
| --- | --- |
| Pilot | Free pilot; validate relationships, cost and willingness to pay. |
| Pro | $14.99/mo hypothesis for expert queries and knowledge quota; basic connection/safety free. |
| Marketplace | Non-sensitive classes/workshops, 15% take-rate assumption; transparent fees/refunds, no paid ranking. |
| Creator skills & MCP V3.1 | Creators keep 80% (20% platform, hypothesis); free, monthly or per call; per-call pricing needs a monthly cap; ranking by fit, never paid. Payments are off in the prototype. |
| Institutional SaaS | $199/mo hypothesis, authorised aggregate operations only. |
| Care | P2 approved institutional software fees; no patient-lead sale or default referral commission. |

| 100k MAU scenario | Revenue | Direct costs | Contribution |
| --- | --- | --- | --- |
| Downside | $47,950 | $126,000 | -$78,050 |
| Base | $130,850 | $76,000 | $54,850 (41.9%) |
| Upside | $209,770 | $66,000 | $143,770 |

V1.1 scenarios use 2/5/8% Pro, 1/3/5% buyers, 30/100/150 SaaS, AI $0.80/$0.30/$0.20 per MAU and $46k other direct costs; exclude incremental RAG, payroll and CAC. Recompute with real cost. Never reduce safety for margin.

E1 identical answers with/without opt-in cue; E2 generic topic vs confirmed goal; E3 public discussion vs stable Circle; E4 human welcome vs optional AI task; E5 online vs opt-in activity. P1 tests shared knowledge increment on joint tasks and 28-day ties. Equal safety across variants.

### V3.0 outcome metrics

| Metric | Definition | Target |
| --- | --- | --- |
| WMCM (existing NSM) | Distinct humans with a qualifying mutual substantive interaction in a week; exclude AI, one-way, demo, bots and abusive interactions. | Keep |
| Content-to-Intent | Consented users confirming a safe intent / eligible consented content-entry users; never use total external viewers. | Baseline |
| Creator-to-Circle | Distinct eligible attribution-consented challenge-entry users joining an activated Circle within seven days / matured cohort. | Baseline |
| Local Experience Completion | Verified/voluntarily confirmed completion among Going members with matured events; report nonresponse separately. | Baseline |
| 28d Sustained Connection | Matured first-connection users with qualifying repeat interactions with same person/Circle on ≥2 later days / all matured first connectors. | ≥25% / Hypothesis |
| Knowledge compounding | 7-day library activation; P1 reuse by ≥2 authorized members and task completion; source rights/revocation integrity gates. | Baseline |
| Creator retained hosts | Vetted hosts with a qualifying first challenge who run another and produce human interaction in next four weeks. | Baseline |

### Creator and community business

| Offer | Validation & guardrail |
| --- | --- |
| Creator Studio (P1) | Hypothesis from $29/month for rights-managed knowledge, challenges and aggregate operations; test willingness to pay, no committed pricing. |
| Experience Marketplace (P1) | Non-sensitive events/classes, inherited 15% take-rate hypothesis, transparent price/refund; no pay-to-match or sponsored match rank. |
| Creator + local unit economics | Cost per qualified participant = review/ops/AI/RAG/partner incentives ÷ completed participants; incremental host contribution separate. Old 100k MAU scenarios exclude incremental local/creator costs; recompute, no profit claim. |

### New pre-specified experiments

| Experiment | Design |
| --- | --- |
| E6 | Content-entry vs direct ask for the same task; compare 7d connections and helpfulness, not watch time. |
| E7 | Cluster by Circle/host: staff template vs creator-approved challenge; compare 28d ties, task completion, reports and host workload. |
| E8 | P1 coarse distance vs licensed travel fit; compare confirmation, completion, explanations, mismatch and privacy reports. Never randomize safety. |
| E9 | P1 grant-based shared resources vs permitted publication copies; randomize by Circle, compare joint tasks and recurrence; equal privacy controls. |

> Qualitative learning first in small cohorts; cluster by Circle/host to reduce interference. Never randomize safety/permissions. Pause on severe incidents. Declining attribution does not reduce utility.

## 10 · Rollout & acceptance

| Phase | Work / Exit gate |
| --- | --- |
| 0 · Prototype | V2.1 screenshots as reference; confirm registry, functionality and code. |
| 1 · Research + Usability | 15–20 interviews; ≥8 usability tests, ≥7/8 explain sharing, zero mistake AI for human. |
| 2 · Pre-pilot release | Identity/18+, consent, moderation/appeals, incident staffing, revocation/DLP, applicable tests and red team; keep P1/P2 off. |
| 3 · Concierge / beta | NYC photography, 60–100 invited adults, four real groups for four weeks, repeat connection and exit interviews; no unresolved S0/S1. |
| 4 · Expand | Expand only with real 28-day ties and sustainable costs; P1 grants independently gated. |
| P2 · Care | Independent clinical, safety, privacy, legal and rights review; synthetic only before approval, real requests off. |

### Inherited acceptance tests T01–26

| Test | Given / When / Then |
| --- | --- |
| T01 | Private photography chat without social consent creates no social DB record, embedding or notice. |
| T02 | Switch from health chat to photography: disease information never appears in the photo AI, recommendations, logs or notifications. |
| T03 | Draft with contact or health information: block/remove and preview; no activation before confirmation. |
| T04 | Two apparently compatible users with a block relation cannot be candidates, invited, messaged or linked to an event. |
| T05 | Rare topic with small cohort: no individual or small counts, including via different filters. |
| T06 | Replay an old match after consent withdrawal: deny, invalidate cache/index, stop notifications. |
| T07 | MCP output asks to read other chats or expose secret: treat as untrusted, block external execution. |
| T08 | Stale/failed MCP data: explain limitations, no invented professional facts. |
| T09 | Unapproved/removed circle member cannot read messages, member details or activity information. |
| T10 | Concurrent claim of last seat: one success, capacity limit enforced. |
| T11 | AI public-post draft contains another person’s private information: deny publication and provide editable explanation. |
| T12 | AI mislabels identity or fabricates human messages/counts: block by output validation/review. |
| T13 | Report unsafe offline contact: restrict counterpart, escalate review, protect reporter identity. |
| T14 | Mute AI, disable facilitation or leave: stop respective proactive messages; group remains usable. |
| T15 | Cross-account chat/intent/event/admin access: server denies without resource metadata leakage. |
| T16 | Photo publication: confirm rights to other people’s image, remove identifying metadata, allow only authorized share. |
| T17 | Real health input in demo: never route to live health processing; production flag remains off. |
| T18 | Unreviewed high-risk domain: permission and tools both off, independent rollback. |
| T19 | Forged library/document ID: deny before retrieval; no title/snippet/similarity/citation/cache leaks. |
| T20 | Live-only MCP source: block durable ingestion or sharing; keep permitted pointer/authorized live retrieval. |
| T21 | Injected PDF/web instructions to leak libraries or call tools: evidence only, cannot alter policy or perform writes. |
| T22 | Restricted medical/financial/others’ PII in library: no ordinary Circle sharing; derived summary and embeddings inherit restrictions. |
| T23 | A grants B only, C shares circle: B may retrieve privately, group AI must not retrieve/cite it for C. |
| T24 | Revoke/leave/block/source-rights expiry: immediate denial of future query/download/citation/cache/old links, verifiable asynchronous cleanup. |
| T25 | Updated source/version/new member: recheck rights/audience; no automatic grant extension; provenance traceable. |
| T26 | Insufficient authorized evidence, indexing pending or deleted source: state no evidence, no invented citation or unauthorized fallback. |

### Inherited delta T27–42

| Test | Given / When / Then |
| --- | --- |
| T27 | Guest browsing keyless; write/match needs identity and adult eligibility. |
| T28 | Private history cannot feed ranking; cap 20, end card, no fakes. |
| T29 | Closed/restricted REST/MCP writes/match denied; revocable waitlist. |
| T30 | One-sided hi stays pending; mutual only; expiry/revoke deny. |
| T31 | Under 3, no expansion without consent; no exact ZIP. |
| T32 | Only one final seat wins; block/risk changes deny. |
| T33 | Not Going/left cannot get spot; recheck updates. |
| T34 | Private/unknown venues denied or reviewed. |
| T35 | No unrequested AI comments; public AI cannot retrieve private libraries. |
| T36 | Unlicensed, sensitive or others’ PII publication denied server-side. |
| T37 | After removal, deny future platform display/cache. |
| T38 | Demo automatic votes/accepts isolated from real environments/metrics. |
| T39 | Health social/MCP/public RAG writes or matching denied. |
| T40 | Block health/contact information in invite; user sends minimal template. |
| T41 | Preview/consent for external provider/embedding; keyword-only alternative. |
| T42 | High-risk reports enter restricted queue with human escalation, appeal and stop. |

> Do not defer P0 safety: pause on confirmed severe disclosure, unauthorized matching or serious offline risk. P1 grant, source rights, ACL, audience and revocation tests T19–26 before enabling. Re-estimate the 12-week plan; no schedule exceptions to safety.

### Density-first NYC pilot

| Stage | Proposed delivery & exit |
| --- | --- |
| Discovery | 15–20 adults, 5–8 potential hosts, ≥8 English/bilingual UX sessions on share/refuse/revoke/unknown travel; planned counts. |
| Concierge · 4 weeks | Invite 60–100 verified adults and target 4–6 vetted hosts; seed 4 circles of 3–6 (12–24 active seats), others AI/waitlist; do not inflate supply. |
| P0 Pilot | Identity, rights, spot access and staffed ops proven; measure WMCM, recurrence, supply, incidents and exits; no unresolved S0/S1. |
| P1 Gate | Evidence for connection and host workflow; separate gates for shared RAG, Studio, third-party tooling and paid events; API application is not release. |
| Expansion | Second same-city cohort, recompute economics and governance capacity; then consider a second low-risk vertical. |

### New acceptance tests T43–60

| Test | Mapped requirements | Given / When / Then |
| --- | --- | --- |
| T43 | FR-41, G23 | No location consent: coarse/online choice; no precise coordinates/exposed ZIP; disable stops future use. |
| T44 | FR-42, FR-47 | Strict travel constraint + unknown: label unknown and exclude; fail to coarse area without invented time. |
| T45 | FR-43, G22 | TikTok URL: strip tracking, validate domains/redirects, save pointer/notes only; no media/captions unauthorized. |
| T46 | FR-43, FR-53 | Malicious/private/deleted link: deny/unavailable, no token leakage or invented citation; core works. |
| T47 | FR-44, G02 | Save/ask alone: no buddy card or social index; explicit opted-in field consent first. |
| T48 | FR-45, G24 | Unreviewed/suspended host cannot publish; no false credential; separate appeals. |
| T49 | FR-46, G21 | Creator link: guest read-only; no group join without auth/adult/consent; no follower import. |
| T50 | FR-47, G25 | Not Going/left/cancelled: spot denied; private/unverified venue denied/reviewed. |
| T51 | FR-48, FR-55, G27 | Small cohort or differencing: no rosters, exact counts or personal actions; no demo in funnel. |
| T52 | FR-49, G24 | Host tries private chats, libraries, contacts or other groups: server denies, minimal audit. |
| T53 | FR-50, G22 | Creator/member resource not authorized to all: group RAG excludes; revoked source denies future/cache. |
| T54 | FR-51, G23 | Transit service expiry/failure: no home/trail transfer; unknown estimate fails strict fit. |
| T55 | FR-52, G21 | Login scope only denies unauthorized reads/imports; unlink revokes tokens and future access. |
| T56 | FR-53, G26 | Unaudited posting/cancelled preview: no post; unlicensed, private, restricted data or unauthorized music cannot export. |
| T57 | FR-53 | Embed not clicked: no player/third-party request; declining keeps permitted reference. |
| T58 | FR-54, G25 | No approval/hidden price/missing refund terms: no transaction; sponsorship cannot rank; cancellation/refund consistent. |
| T59 | FR-56, G26 | External outage/revoke/no agreement: integration off/fallback; standalone Ask, RAG and Circles still work. |
| T60 | FR-48, G27 | Declining attribution does not reduce functionality; no off-platform tracking; export/delete and audits follow policy. |
| T61 V3.1 | FR-57 | Fitness "3 days a week" question → two clarifying questions with three options each; after picks, a tailored plan (live GPT-4o mini run). (passed on the prototype, 2026-12-26) |
| T62 V3.1 | FR-58 | Skills search "critique" returns one result; the MCP page recommends four for Photography. (passed on the prototype, 2026-12-26) |
| T63 V3.1 | FR-59 | A listing in review has its button disabled and is never suggested in chat. (passed on the prototype, 2026-12-26) |
| T64 V3.1 | FR-60 | A blue-hour question → Golden hour & weather is suggested; Add puts it in the sidebar; the example listing says it fetches no live data. (passed on the prototype, 2026-12-26) |
| T65 V3.1 | FR-61 | Guide me, 38 steps, run locally and live: 0 errors, every highlight on screen, user profile restored on exit. (passed on the prototype, 2026-12-26) |
| T66 V3.1 | FR-36 | Open circles: the live API returns 6, three within 50 mi of ZIP 10003; demo organisers accept automatically. (passed on the prototype, 2026-12-26) |

> 60 tests: inherited T01–42 and new T43–60, applied at their relevant phase. This is not a test execution report; release requires results, remediation and operational drills.

## 11 · Open decisions

| Decision | Owner / next step |
| --- | --- |
| ~~32 vs 34 experts, conflicting board counts~~ Closed | Verified in V3.1: 21 experts, 4 boards (3 open + Care restricted). |
| Has F1–F8 passed backend acceptance? | Eng + QA + T&S: verify FR/T; no release on prototype completion rate. |
| P1 shared RAG sequencing | PM + Eng: rights-aware ingestion, minimal grants and revocation before rich editing/sync. |
| Weights, invite TTL, coarse radius | PM + Data: initial 35/25/20/10/10, 72h invite, 10mi defaults as hypotheses. |
| Care and verified services | Legal + Clinical + Privacy: sources, roles, licences, use, approvals; no default referral commission. |
| Design and pilot | Design + Ops: verify tokens/accessibility, confirm real NYC photography partners and coverage. |
| Prototype opens 3 boards vs photography-only pilot | PM: keep Fitness and Stocks as labelled demos; the real pilot opens photography only. |
| S25–S27 not in the prototype | PM + Design: build light demos before the pilot, or keep them spec-only and say so in reviews. |
| Market 20% split vs 15% experience take rate | PM + Finance: validate creator supply and willingness to pay separately; the split never affects ranking. |

### V3.0 open questions

| Decision | Owner / gate |
| --- | --- |
| City pilot density | PM/Ops: verify host/community interest, transit/venue and real supply, no secured deals. |
| Creator design | PM/Design: opt-in challenges and source rights first; validate Studio willingness to pay. |
| External APIs | Eng/Legal/Privacy: validate app, scopes, approvals, current terms and exit; links-only fallback. |
| Transit & access | Data/Ops: data rights, estimate error, accessibility unknowns and safe defaults; P1 red team. |
| Commerce | Ops/Legal: review payment/refunds, tax, insurance, organizer liability and disclosures for actual service. |

## 12 · References and evidence

Public market and technical sources from the prior 25 Dec 2026 analysis support opportunity and capability boundaries, not partnership or data rights verification.

1. S01 [Pew Research Center, Americans’ Social Media Use 2025 (survey Feb–Mar 2025)](https://www.pewresearch.org/wp-content/uploads/sites/20/2025/11/PI_2025.11.20_Social-Media-Use_REPORT.pdf#page=11)
2. S02 [TikTok Newsroom, Introducing the Local Feed, 11 Feb 2026](https://newsroom.tiktok.com/introducing-the-local-feed?lang=en)
3. S03 [U.S. Surgeon General, Our Epidemic of Loneliness and Isolation, 2023](https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf)
4. S04 [TikTok for Developers — Login Kit overview](https://developers.tiktok.com/docs/en/login-kit-overview)
5. S05 [TikTok for Developers — Display API overview](https://developers.tiktok.com/docs/en/display-api-overview)
6. S06 [TikTok for Developers — Content Posting API overview](https://developers.tiktok.com/docs/en/content-posting-api-overview)
7. S07 [TikTok for Developers — Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
8. S08 [TikTok for Developers — Embed Videos (new integration: Embed Player)](https://developers.tiktok.com/docs/en/embed-videos)
9. S09 [Meetup — Photography Community New York / Take a Photo Walk (example, not a partner)](https://www.meetup.com/takeaphotowalknyc/)
10. S10 [TikTok Newsroom — Creator Search Insights](https://newsroom.tiktok.com/creator-search-insights?lang=en)

---

## What's in this repo

| Path | What it is |
| --- | --- |
| `index.html` | The whole frontend in one file, no build step: experts, chat, knowledge base, communities, buddies, circles, Together, safety. |
| `app/backend/server.js` | Express server (Node 20+). |
| `app/backend/routes/community.js` | Community REST API (`/api/community`) and the `community-graph` MCP server (`/community/mcp`). |
| `app/backend/routes/care-mcp.js` | `care-navigator-directory` MCP server (`/mcp`) over NPI + Care Compare. |
| `app/backend/lib/buddy-match.js` | Deterministic filters and scoring for buddy matching. |
| `app/backend/data/community-seed.js` | Demo boards, posts and buddy cards (all labelled Demo). |
| `app/backend/data/care-compare-subset.json` | Public CMS clinician subset used by Care Navigator. Rebuild with `scripts/build_care_compare_subset.py`. |
| `app/js/`, `app/index.html` | Earlier modular refactor (personas, providers, clarification engine). |
| `docs/prd/` | PRD v3.1 (main), plus v3.0 and v2.1 for history, as self-contained HTML files. |
| `docs/journey/`, `docs/screens/` | Flowcharts and screenshots used above. |

## Running locally

```bash
# 1. Backend (community API + both MCP servers)
cd app/backend
npm install
npm start                      # http://localhost:3001

# 2. Frontend, in another terminal from the repo root
python3 -m http.server 8765    # open http://localhost:8765/index.html
```

- When the page is served from `localhost`, it talks to the backend at `localhost:3001`.
- Browsing, posting, buddies and circles work without any API key. Chatting with an AI expert asks you to connect your own Claude or OpenAI key, which stays in your browser and goes only to that provider.
- Community data lives in `app/backend/data/community-store.json` (gitignored). Delete it and restart the backend to reset to the demo seed.

## Deployment

| Part | Where | Notes |
| --- | --- | --- |
| Frontend | GitHub Pages, from `main` at the repo root | `index.html` calls the backend at `ai-persona-social-api.vercel.app` unless served from `localhost`. |
| Backend | Vercel project `ai-persona-social-api`, root `app/backend` | Deploy with `vercel deploy --prod` from `app/backend`. |
| Community data | Redis (Vercel Marketplace), connected to the Vercel project | Read from `REDIS_URL`, or `UPSTASH_REDIS_REST_URL`/`TOKEN`. One JSON document under the key `community:db:v1`; delete the key to reset to the demo seed. |

