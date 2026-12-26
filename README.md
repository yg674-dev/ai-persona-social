# AI Persona · Social Facilitator

Ask an AI expert first. Then, only if you want to, join people learning the same thing, find a buddy, grow it into a small circle and meet up in public.

**Live demo:** https://yg674-dev.github.io/ai-persona-social/ (browsing, posting, buddies and circles work without a key; chatting with an AI expert asks for your own Claude or OpenAI key)

**Status:** clickable prototype, not launched, no real users. Every person, post and organisation in it is labelled Demo or is synthetic.

> **📄 Full PRD (v3.1, Chinese + English):** [`docs/prd/AI_Persona_PRD_v3.1.html`](docs/prd/AI_Persona_PRD_v3.1.html), with US market strategy and a section that checks it against this prototype. Earlier versions: [v3.0](docs/prd/AI_Persona_PRD_v3.0.html), [v2.1](docs/prd/AI_Persona_PRD_v2.1.html).
>
> One self-contained file with every screenshot embedded and a 双语 / 中文 / English switch. GitHub shows HTML as source code, so click **Download raw file** on that page and open it in a browser. It covers: US market strategy and the TikTok fit, executive summary, **prototype status checked against this repo (§01A)**, eight user journeys, scope, 61 functional requirements, matching and service contracts, knowledge and grants, trust and safety, metrics and unit economics, rollout with 66 tests, open decisions, and annotated prototype screens.
>
> This README is a short English summary. Where they differ, the PRD is the source of truth.

---

## 1. Business goal

The goal is **weekly meaningful human connections**, not AI chat volume. AI answers are cheap to copy and easy to churn from. A relationship with a person nearby who is learning the same thing is what brings someone back next week. The bet is that an AI expert is the lowest-friction front door to that relationship: people already ask AI "how do I start street photography?", and right now the conversation ends there.

The first market is the US: a NYC photography pilot for adults. The product does not compete for watch time. It picks up where content discovery (for example TikTok's Local Feed) leaves off and turns curiosity into people, practice and repeat meetups. It works without any TikTok API (PRD §00).

What is **not** the point:
- Time spent with the AI. The AI is a facilitator, never a friend or companion, and is always labelled.
- Engagement for its own sake. There is no endless feed; For You ends with "You're all caught up".
- Monetising health. Care Navigator helps people find a clinician and bring someone they trust; it does not match strangers around medical visits.

## 2. Problem

- **AI answers end in isolation.** People ask how to start a hobby, get a good answer, and stop. No AI tool helps them find others learning the same thing.
- **Social products ask too much up front.** Find the group, build a profile, post, break in with strangers. Newcomers stall at step one.
- **Private chats must not become social signals.** Using chat content for matching leaks privacy. Health is the worst case: time + place + visit type can reveal a condition.
- **Buddy finding is posting and hoping.** Nobody explains why a person fits or where they do not.

## 3. Goals and key metrics

| | Metric | Target (pilot hypothesis) |
| --- | --- | --- |
| **North star** | Weekly Meaningfully Connected Members (WMCM): unique members with a two-way human connection that week. Likes, one-way messages and AI messages do not count. | Baseline set in pilot |
| Answer quality | Helpful rate on AI answers | ≥ 75%, with feedback coverage reported |
| Opt-in | Share of users who saw the social entry and chose it | ≥ 15% |
| Liquidity | Buddy cards that get a qualified match within 24 h | ≥ 60% |
| Activation | Qualified interaction within 7 days of opting in | ≥ 40% |
| **Guardrail** | Health data reaching the social layer | **0**, enforced server-side (4 write paths + 1 MCP tool refuse it) |
| **Guardrail** | Reports per 100 meetups, and blocks within 24 h of a new connection | Tracked from day one; a rise stops rollout |

Targets are hypotheses for the pilot, not benchmarks. No performance is claimed before real users.

## 4. Scope

**In the prototype**
- 21 AI experts, each with a private knowledge base (cited retrieval in the browser). For a general question the expert asks one or two tappable clarifying questions first.
- Four communities: Photography, Fitness and Stock Investing are open with demo data; Care Navigator is restricted. The other 17 show a waitlist on Explore, which is grouped by theme.
- Sign-up (name, birthday kept only as 18+, optional ZIP) and an interest picker, both skippable.
- Skills and MCP market: search community skills, get MCP servers recommended for the current expert, see price, review status and access before adding; the expert can suggest one in chat. Payments are off.
- **Guide me**: an 18-step product tour and Emily's 20-step story, run inside the real app in a read-only demo profile.
- Buddy cards, rule-based matching, double opt-in, 7-day expiry.
- Circles of 3–6 that grow out of a buddy connection, with a weekly challenge and an AI facilitator.
- Together: public-place meetups proposed, voted and confirmed inside a circle.
- Report and block everywhere, plus a privacy center.
- Care Navigator: real clinician search over public CMS data, and an invite for someone you trust.

**Non-goals and things deliberately removed**
- AI companion or virtual-friend positioning.
- AI auto-replying to every post. It replies only when someone taps **Ask AI**.
- Opening every community at once, showing "0 members", or faking activity.
- Open DMs and contacting people from member lists. Contact needs both sides to say hi.
- Public events boards and strangers meeting directly. Meetups only happen inside a circle, in public places.
- A public health board and stranger companion matching. Removed from the product and purged from storage.
- Letting an LLM score or rank people. Matching is deterministic and explainable.
- Sharing a whole knowledge base. You can share one cited answer, never the library.

## 5. User journey

The product has one main path and three supporting ones. **Flow A** is the core loop: answer first, social second, and every step toward other people is opt-in. **Flow B** is the read-and-ask path inside a community. **Flow C** is the health path, where the product deliberately does *less*. **Flow D** is how private knowledge can be shared without exposing the library.

![Flow A: the user asks AI Photographer, gets a full answer, opts into a buddy card, gets explained matches, says hi, and after both sides agree starts a circle that invites nearby people and plans a public meetup](docs/journey/flow-a-ask-to-buddy-to-circle.png)

The principle in Flow A: **safety is a filter, not a weight.** Hard filters (same board, live card, not blocked, within radius) run before ranking, so a high score can never bring back someone the filters removed.

![Flow B: open a community, search topics, post the search as a question if nothing exists, pass red-flag and contact checks, and tap Ask AI for a cited reply labelled as AI](docs/journey/flow-b-topic-to-ask-ai.png)

![Flow C: describe a health problem privately; a red flag stops booking with a 911 prompt; otherwise MCP ranks clinicians by fit with payment weight zero, and Don't go alone offers an invite for someone you trust](docs/journey/flow-c-care-dont-go-alone.png)

![Flow D: upload notes to an expert's private library, get cited answers, and share one answer plus only its cited excerpts after a preview, sensitivity check and rights confirmation](docs/journey/flow-d-knowledge-share.png)

### Step by step (Flow A)

1. Ask AI Photographer a question. Browsing is free; only chatting needs a connected Claude or OpenAI key.
2. The AI answers in full first, citing the knowledge base when it is on.
3. The "Find people to shoot with?" card appears only when the user talks about doing it with others. Dismissing it keeps the chat private.
4. The AI drafts a buddy card (interests, level, time, ZIP) without copying chat text. The user edits and publishes it. It expires in 7 days unless renewed.
5. The server filters, ranks and returns matches with reasons and misses.
6. Both sides tap **Say hi** to connect. The suggested first message proposes meeting in public.
7. **Start a circle** from the connection and invite 1–4 nearby people. At 3 members the circle becomes active and gets a weekly challenge.
8. In **Together**, propose a public meetup and vote. After the organizer confirms, tapping **Going** reveals the exact spot.

## F1 · For You

![For You feed: a full-height post card from the Photographer community with an AI answer preview, vote and comment actions, and a right rail explaining why items are shown](docs/screens/f1-for-you-feed.jpg)

- A vertical stream mixing hot posts, nearby buddy cards and AI experts. Tabs: For You · Following · Nearby. Keyboard ↑ ↓ / J.
- Each card says why it is shown ("From a community you joined", "Because you chatted with…").
- Batches stop at 20 items and end with **You're all caught up**, linking to Circles and Explore. No infinite scroll.
- Content from blocked people and reported items is filtered out.

## F2 · Community discussions

![Photographer community: sort tabs, flair filters, topic search and post list with votes, reply counts and AI-answered markers](docs/screens/f2-community-discussions.jpg)

- Reddit-style posts with Hot / New / Top, flair filters and votes.
- Topic search is title-weighted with highlights. No result turns the query into a new post.
- Before posting, urgent symptom words are blocked with a 911 notice, and phone / email / address triggers a warning.
- **Ask AI** on a thread produces a cited reply (knowledge base + MCP `search_threads`), labelled AI.
- Under 20 members the count is hidden and the header reads *Growing community*.

## F3 · Find a buddy

![Buddy matches: the user's live card with expiry, then ranked matches with a score ring, distance, schedule, shared hashtags, reasons and gaps, and a Say hi button](docs/screens/f3-buddy-matches.jpg)

- A card is AI-drafted or written by hand; every field is editable. One live card per person per board.
- Matching: interests 35 · time overlap 25 · distance 20 · level 10 · language 10. Every result lists reasons and misses.
- Under 3 results, the radius widens once to 25 mi and the page says so. No fake people are added.
- Cards show *Expires in Nd* with **Renew**. Withdrawn or expired cards stop matching immediately.

## F4 · AI expert chat

![AI expert chat: Photographer persona with a full answer, citations from the user's knowledge base, and a dismissible Want company card under the answer](docs/screens/f4-ai-expert-chat.jpg)

- 21 experts. Entering an expert never asks for a key; the connect prompt appears only on send.
- Clarify first: for a general question the expert asks at most two questions, once, with tappable options, then answers. A specific question gets a direct answer. Never used in Care.

![Clarify-first answer: the AI Photographer asks what Emily wants to shoot and whether she has a tripod, each with tappable options](docs/screens/v31-clarify.jpg)
- The "Find people to shoot with?" card appears only after a full answer and only on a social cue.

## F5 · Care Navigator (health, downgraded)

![Care Navigator resources: five read-only visit checklists, no public posts](docs/screens/f5-care-resources.jpg)

![Don't go alone invite: day, time window, neighborhood and the help needed, with a live preview that blocks copying when health or contact details are typed](docs/screens/f5-care-invite.jpg)

![Verified services tab: three synthetic organisation cards labelled Demo with the Request button disabled until P2](docs/screens/f5-care-services.jpg)

- Red-flag screening first, then clinicians ranked by fit from the NPI Registry + Care Compare (a 128,494-clinician subset). **Payment weight is zero.**
- The community is read-only **Resources** plus **Don't go alone**: invite someone you trust. The preview holds only day, time and area. Health or contact details block copying, and the user sends the invite themselves.
- Verified services are three synthetic organisations, labelled Demo, with requests disabled until clinical, legal and privacy review.
- The server refuses posts, cards, comments, connections and MCP `find_buddies` on this board with `SENSITIVE_INTENT_BLOCKED`.

## F6 · Knowledge base and sharing

![Knowledge base: upload and paste panels, pipeline steps from parse to cite, document list and a retrieval test box](docs/screens/f6-knowledge-base.jpg)

![Share this answer modal: preview of the question, the answer without citation markers, the two cited excerpts, what stays private, a choice between posting to the community or a circle, and a rights checkbox](docs/screens/f6-share-answer.jpg)

- One private library per expert, stored in the browser (IndexedDB): parse → chunk → BM25 + embeddings → hybrid search → cite `[S1]`.
- **Share this answer** appears under cited answers. It sends one answer and only its cited excerpts to the community or your circle. Uncited excerpts, other files and the rest of the chat stay private.
- A rights checkbox is required. Health or contact details hide the Share button. Nothing can be shared from Care Navigator.

## F7 · Circles

![Circles page: four progress steps all checked, an active Street and Portrait circle card with three members and the next meetup, and a buddy row with Open circle](docs/screens/f7-circles-list.jpg)

![Circle room: header with Active state and 3 of 6 members, a pinned vote, AI facilitator messages labelled AI not a member, a gray system line, members with a more menu, ranked invite suggestions, Mute AI and Leave circle](docs/screens/f7-circle-room.jpg)

- A 1:1 buddy is the smallest circle. From a connection, either person can **Start a circle**. It becomes active at 3 and caps at 6.
- Invite suggestions come from the same matching engine, within 25 mi, excluding blocked people.
- The AI facilitator posts only the welcome and the weekly challenge, is labelled *AI, not a member*, and can be muted. Joins, votes and confirmations show as gray system lines, not AI messages.
- Leaving takes two taps. If the organizer leaves, the role passes on.

## F8 · Together

![Together voting: a Golden hour photo walk with two time options and vote bars, a note that two demo votes were added, organizer confirm and cancel, and a folded propose form](docs/screens/f8-together-voting.jpg)

![Together confirmed: Sat 5pm with three going, the exact meeting spot visible, and Going, Can't go and Cancel meetup buttons](docs/screens/f8-together-confirmed.jpg)

- Propose up to 3 times → vote → the organizer confirms or cancels.
- The server rejects private places (`PRIVATE_PLACE_BLOCKED`). The exact spot is shown only to people who tapped **Going** and to the organizer.
- Anyone can switch to *Can't go* without giving a reason.

## F9 · Report, block and privacy center

![Me page, Privacy and safety: who sees what as hashtags, live cards with renew and withdraw, the blocked list and report statuses](docs/screens/f9-privacy-safety.jpg)

- A ⋯ menu on match cards, posts, comments, circle messages and members offers **Report** (6 reasons + note) and **Block** (inline confirm, no browser dialogs).
- Blocks are two-way: cards, matches, invites and connections are filtered on the server. In a shared circle, the blocked person's messages are hidden and they are tagged *Blocked*.
- **Me → Privacy & safety** shows who sees what (#name #city #cards #posts vs #aichats #zip #knowledgebases #healthquestions), live cards, blocked people with Unblock, and report status.

## F10 · Closed communities

![Software Engineer community: Opening soon, Join the waitlist and Ask Software Engineer now, with only the Ask AI tab visible](docs/screens/f10-waitlist.jpg)

- Communities that are not open show *Opening soon*, **Join the waitlist** and **Ask {expert} now**. The Discussions, Find a buddy and Join controls are hidden, so there is one primary action.
- The server refuses posts and cards there with `BOARD_NOT_OPEN`.

## F11 · Sign-up and interests

![Sign-up: display name, birthday with a note that only 18+ is kept, and an optional ZIP that others never see](docs/screens/v31-onboarding.jpg)

- First visit only, always skippable. Birthday is checked for 18+ and then discarded; others see a city, never the ZIP.
- Step two picks interests, which seed For You and the sidebar.

## F12 · Explore by theme

![Explore: open communities first, then sections for Fitness, Hobbies, Career and more, each with poster cards and a waitlist button](docs/screens/v31-explore.jpg)

- Open now first, then one colour-coded section per theme with hashtags on each card.
- Open communities get **Join**; the rest get **Notify me**, no empty boards.

## F13 · Skills and MCP market

![Skills page: a large search box, popular hashtags and skill cards with price, creator, reviewed version and what each can and cannot access](docs/screens/v31-skills.jpg)

![MCP page: servers recommended for Photography, with a listing still in review shown but not addable](docs/screens/v31-mcp.jpg)

![In-chat suggestion: after an answer about blue hour, a card offers the reviewed Golden hour and weather server for $2 a month](docs/screens/v31-suggest.jpg)

- Sidebar tabs in order: **Knowledge** (your own library) → **Skills** (search) → **MCP** (recommended).
- A skill changes how the expert answers; an MCP server lets it call live data. Every card shows price, creator, the reviewed version, and what it can and cannot access.
- A new version is re-reviewed; listings in review cannot be added or suggested.
- After a real answer the expert may suggest one matching listing, once per session, with **Not now**.
- Creators keep 80% (hypothesis). Payments are off, so paid listings start as a trial.

## F14 · Guide me walkthrough

![Guide me: the coach panel docked lower left with the product tour's first step, the highlight on the page behind it](docs/screens/v31-guide.jpg)

- Runs inside the real app: an 18-step product tour, then Emily's 20-step story across all five journeys.
- Uses a read-only demo profile and restores the visitor's own state on exit. The panel stays lower left; the highlight follows the target.

## Data contract

| Object | Key fields | Notes |
| --- | --- | --- |
| Board | id, about, flairs[], rules[], open, restricted | Restricted (health) boards add resources[] and services[]. |
| Post / Comment | id, board, author, title, body, flair, score, votes | Reddit hot ranking. |
| BuddyCard | id, board, owner, tags[], level, when[], zip, radius_miles, status, expires_at | One live card per person per board; coordinates never returned. |
| Connection | id, from, to, board, status (pending \| accepted) | Double opt-in; demo owners auto-accept. |
| Circle | id, board, name, goal, members[{id, role, status}], week, ai_enabled, messages[], events[] | Active at 3, max 6; non-members get 403. |
| Event | id, title, area, spot, options[≤3]{label, votes[]}, state, rsvp{} | `spot` only for Going members and the organizer. |
| Block / Report | block{by, target} · report{reporter, target_type, target_id, reason, note, status} | Blocks are two-way; reports start as RECEIVED. |
| KB doc / chunk | docId, personaId, title · chunk{id, text, embedding?} | Browser IndexedDB only; never uploaded to this server. |

## Status and error codes

| Code | Meaning | UX |
| --- | --- | --- |
| `SENSITIVE_INTENT_BLOCKED` (403) | Write or match on the health board | No such entry in the UI; MCP returns an error text |
| `BOARD_NOT_OPEN` (403) | Write on a closed community | Waitlist page |
| `BLOCKED` (403) | Connect or invite across a block | Person disappears from lists |
| `NOT_A_MEMBER` (403) | Read or write a circle you are not in | Error with a way back to Circles |
| `CIRCLE_FULL` (409) | Seventh member | "Circle is full" |
| `PRIVATE_PLACE_BLOCKED` (400) | Meetup spot looks private | Inline: public places only |
| `WIDENED` | Under 3 matches, radius widened to 25 mi | Stated above the results |
| `RED_FLAG` / `PII_WARN` | Urgent symptoms / phone, email, address | 911 notice / warning or copy blocked |
| `AI_NOT_CONNECTED` | No Claude or OpenAI key | Message kept; connect card shown |

## Permission model

| Role | Can | Cannot |
| --- | --- | --- |
| Visitor | Browse everything | Write anything (prompts Join) |
| Member (name + ZIP, 18+) | Post, comment, vote, publish/renew/withdraw a card, say hi, start a circle, report, block | Post or match on the health board; see anyone's coordinates or chats |
| Circle organizer | Invite, start the next week, confirm or cancel meetups | See members' ZIPs or AI chats; remove members (not in V1) |
| AI expert | Reply when asked, using public posts and the user's own library | Post unasked, read chats, contact anyone |
| MCP client | Call `find_buddies`, `search_threads`, `get_board` | Write, connect, or match on restricted boards |

## Rollout

| Phase | Scope | Exit criteria |
| --- | --- | --- |
| 0 · Prototype (now) | Everything above, deployed as a demo with demo data | Done |
| 1 · Usability | ≥ 8 sessions: ask → card → match → circle; Care invite | ≥ 7/8 can say what they shared; nobody mistakes AI for a person |
| 2 · Concierge pilot | NYC photo beginners, 4 hand-run circles, 4 weeks | Connections and repeat meetups logged; every unmatched person interviewed |
| 3 · Closed beta | 60–100 vetted adults; sign-in, 18+ verification, appeals and moderation queue | Metrics near targets; no open severe incidents; red team passed |
| 4 · Expand | Second NYC cohort; second community | 28-day retention and unit cost proven on real samples |
| P2 · Health | Verified companion services | Stays disabled until clinical, legal and privacy review pass |

## Open questions

1. Is a shared circle library needed (P1), or is share-by-publishing enough?
2. Invites to real people need acceptance. How long should an invite last (proposed 72 h), and how are reminders sent?
3. Who owns report handling and appeals: human review or automated rules?
4. Matching weights: the V1.1 spec had format 15 / reliability 5; the prototype uses language 10. Which is the experiment baseline?
5. Where do the first NYC users come from?
6. Who reviews the legal role of verified companion services (HIPAA, FTC Health Breach Notification Rule, state law)?
7. The prototype opens three demo communities, but the pilot plans photography only. Keep the other two as labelled demos?
8. Local city selection, saved links and creator challenges are P0 in the PRD but not in the prototype. Build light demos or keep them spec-only?
9. A 20% market split vs a 15% experience take rate: which gets validated first?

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

