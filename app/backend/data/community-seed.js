/**
 * Seed content for the community prototype.
 *
 * Every person here is a DEMO PROFILE (demo: true) and the UI labels them as
 * such. Timestamps are relative so the demo stays fresh.
 */

const H = 3600 * 1000;
const ago = h => new Date(Date.now() - h * H).toISOString();

const u = (id, name, hue) => ({ id, name, hue, demo: true });
const AI = persona => ({ id: `ai:${persona}`, name: persona === 'photographer' ? 'Photographer (AI)' : 'Care Navigator (AI)', ai: true });

const USERS = {
  maya: u('demo-maya', 'Maya R.', 340), kenji: u('demo-kenji', 'Kenji T.', 200), priya: u('demo-priya', 'Priya S.', 280),
  diego: u('demo-diego', 'Diego M.', 30), lena: u('demo-lena', 'Lena W.', 160), sam: u('demo-sam', 'Sam O.', 100),
  ava: u('demo-ava', 'Ava C.', 220), jordan: u('demo-jordan', 'Jordan P.', 260), chen: u('demo-chen', 'Chen L.', 10),
  rosa: u('demo-rosa', 'Rosa G.', 320), tom: u('demo-tom', 'Tom H.', 60),
  ruth: u('demo-ruth', 'Ruth K.', 190), marcus: u('demo-marcus', 'Marcus B.', 40), wei: u('demo-wei', 'Wei Z.', 120),
  andre: u('demo-andre', 'Andre J.', 250), hannah: u('demo-hannah', 'Hannah F.', 300), luis: u('demo-luis', 'Luis A.', 15),
  grace: u('demo-grace', 'Grace H.', 170), tony: u('demo-tony', 'Tony N.', 230),
};

let n = 0;
const card = (owner, board, f) => ({
  id: `card-${++n}`, board, owner, status: 'active', created_at: ago(f.h || 24), radius_miles: f.radius_miles || 10,
  languages: ['English'], when: [], tags: [], ...f, h: undefined,
});

const CARDS = [
  // ── Photographer: San Francisco Bay Area ──
  card(USERS.maya, 'photographer', { kind: 'activity', zip: '94110', title: 'Golden-hour street portraits around the Mission', tags: ['street', 'portrait', 'golden hour'], level: 'intermediate', gear: 'Fujifilm X-T5', when: ['sat', 'sun'], languages: ['English', 'Spanish'], note: 'I like Valencia and Dolores at 5pm. Happy to take turns being the model and swap files after.', h: 5 }),
  card(USERS.kenji, 'photographer', { kind: 'activity', zip: '94117', title: 'Black-and-white film walks in the Haight', tags: ['film', 'street', 'black and white'], level: 'advanced', gear: 'Leica M6', when: ['sat', 'weekday_evening'], languages: ['English', 'Japanese'], note: 'I develop at home and can show you how. Slow pace, lots of looking.', h: 30 }),
  card(USERS.priya, 'photographer', { kind: 'activity', zip: '94103', title: 'Learning night and cityscape shots', tags: ['night', 'cityscape', 'long exposure'], level: 'beginner', gear: 'Sony a6400', when: ['weekday_evening', 'sun'], note: 'Just bought a tripod. Would love someone to try the Bay Bridge lights with.', h: 9 }),
  card(USERS.diego, 'photographer', { kind: 'activity', zip: '94612', title: 'Portrait practice in Oakland, open to beginners', tags: ['portrait', 'lighting', 'street'], level: 'intermediate', gear: 'Canon R6', when: ['sat'], languages: ['English', 'Spanish'], note: 'I bring a reflector and one speedlight. Lake Merritt mostly.', h: 50 }),
  card(USERS.lena, 'photographer', { kind: 'activity', zip: '94301', title: 'Milky Way trips to the coast', tags: ['astro', 'landscape', 'night'], level: 'intermediate', gear: 'Nikon Z6 + 14mm', when: ['sat'], note: 'New-moon weekends, Pescadero or Big Basin. I can drive two people.', h: 70 }),
  card(USERS.sam, 'photographer', { kind: 'activity', zip: '94110', title: 'Beginner looking for a street photo buddy', tags: ['street', 'film', 'golden hour'], level: 'beginner', gear: 'Olympus 35mm point-and-shoot', when: ['sun', 'weekday_evening'], note: 'Shy about photographing strangers. Would be easier with someone else.', h: 3 }),
  card(USERS.ava, 'photographer', { kind: 'activity', zip: '94121', title: 'Sunrise seascapes at Lands End', tags: ['landscape', 'seascape', 'long exposure'], level: 'advanced', gear: 'Sony A7R IV, ND filters', when: ['weekday_morning', 'sun'], note: 'Early starts. I can teach filter stacking.', h: 100 }),
  // ── Photographer: New York ──
  card(USERS.jordan, 'photographer', { kind: 'activity', zip: '10016', title: 'Midtown architecture and street on weekends', tags: ['architecture', 'street', 'cityscape'], level: 'intermediate', gear: 'Ricoh GR III', when: ['sat', 'sun'], note: 'Murray Hill base. Grand Central, Chrysler Building, Bryant Park.', h: 12 }),
  card(USERS.chen, 'photographer', { kind: 'activity', zip: '10003', title: 'After-work portrait practice in the East Village', tags: ['portrait', 'street', 'golden hour'], level: 'beginner', gear: 'iPhone 15 Pro + Fuji X100V', when: ['weekday_evening'], languages: ['English', 'Mandarin'], note: 'Trying to build a portfolio. Will model for you too.', h: 20 }),
  card(USERS.rosa, 'photographer', { kind: 'activity', zip: '11211', title: 'Medium-format film portraits in Williamsburg', tags: ['film', 'portrait'], level: 'advanced', gear: 'Mamiya RB67', when: ['sun'], note: 'Looking for patient subjects and a second shooter.', h: 80 }),
  card(USERS.tom, 'photographer', { kind: 'activity', zip: '10027', title: 'Harlem street photography walks', tags: ['street', 'black and white'], level: 'intermediate', gear: 'Fuji X-Pro3', when: ['weekday_evening', 'sat'], note: '125th St to Marcus Garvey Park, about two hours.', h: 40 }),

  // ── Care Navigator: visit companions (New York) ──
  // ── Care Navigator: visit companions (San Francisco) ──
];

let pn = 0, cn = 0;
const post = (board, author, f, comments = []) => {
  const id = `post-${++pn}`;
  return {
    id, board, author, created_at: ago(f.h), title: f.title, body: f.body, flair: f.flair, score: f.score, votes: {},
    ...(f.image ? { image: f.image } : {}),
    comments: comments.map(c => ({ id: `c-${++cn}`, author: c[0], body: c[1], created_at: ago(Math.max(0.2, f.h - (c[2] || 1))), score: c[3] || 1 })),
  };
};

const POSTS = [
  // ── Photographer ──
  post('photographer', USERS.sam, { h: 4, flair: 'Locations', score: 42, image: { id: '1016', by: 'Philippe Wuyts' }, title: 'Best spots for golden-hour street portraits in the Mission?', body: 'New to the city. Where does the light actually look good around 5pm, and where is it OK to stop people for a portrait?' }, [
    [AI('photographer'), 'Look for streets that run east to west so low sun goes straight down them: 24th Street and 18th Street both work in the last hour. Clarion Alley gives you colour and open shade, which is kinder to faces than direct sun. For stopping people, Dolores Park on weekends is relaxed; ask, show them the frame on your screen, and offer to send the file.', 0.5, 12],
    [USERS.maya, 'Balmy Alley around 4:30 too. I am usually there on Saturdays if you want company.', 1.5, 9],
    [USERS.kenji, 'Shoot towards the light on Valencia for rim light. Expose for the face, let the background blow out.', 2, 5],
  ]),
  post('photographer', USERS.priya, { h: 20, flair: 'Gear', score: 87, image: { id: '91', by: 'Jennifer Trovato' }, title: 'Is a 35mm prime enough for a first lens?', body: 'I have the kit zoom. Thinking of a 35mm f/1.8. Will I miss the zoom?' }, [
    [AI('photographer'), 'For most people, yes. A 35mm on your crop sensor frames like about 50mm, which is close to how you see. A fixed focal length makes you walk and choose your framing, and that is the fastest way to improve composition. Keep the kit zoom for travel and landscapes.', 1, 20],
    [USERS.jordan, 'Did exactly this. Did not touch the zoom for a year.', 3, 11],
  ]),
  post('photographer', USERS.maya, { h: 30, flair: 'Meetups', score: 31, image: { id: '1047', by: 'sergee bee' }, title: 'Weekly photo walk: Saturday 5pm, Dolores Park to Valencia', body: 'Easy pace, all levels, any camera including phones. We finish with a quick look at each other\'s shots. Reply if you are coming.' }, [
    [USERS.sam, 'In! First one for me.', 2, 4],
    [USERS.diego, 'Will bring a reflector if anyone wants to try portraits.', 5, 3],
  ]),
  post('photographer', USERS.chen, { h: 50, flair: 'Technique', score: 120, image: { id: '57', by: 'Nicholas Swanson' }, title: 'How do you ask strangers for a portrait without being weird?', body: 'I freeze every time. Any scripts that work?' }, [
    [AI('photographer'), 'Keep it short and specific: "Hi, I\'m practising portraits and I love your jacket with this wall. Could I take one photo? I\'ll show you." Say what caught your eye, keep the camera lowered while you ask, and accept a no with a smile. Going out with a buddy helps a lot: one person chats, the other shoots.', 1, 35],
    [USERS.rosa, 'Compliment something they chose (hat, bike, dog), not their face. Works much better.', 4, 22],
    [USERS.tom, 'Do ten in one afternoon. By number six you stop caring.', 6, 14],
  ]),
  post('photographer', USERS.priya, { h: 70, flair: 'Critique', score: 18, image: { id: '84', by: 'Johnny Lam' }, title: 'Critique: my first night shots of the Bay Bridge', body: '30s at f/8, ISO 100, tripod. The lights look smeared and the sky is muddy brown. What went wrong?' }, [
    [AI('photographer'), 'Smeared lights at 30 seconds usually mean the tripod moved or image stabilisation was left on; turn IS off on a tripod and use a 2-second timer. The brown sky is light pollution plus auto white balance. Set white balance to around 3800K and try shooting at blue hour, 20 to 30 minutes after sunset, when the sky still has colour.', 2, 8],
  ]),
  post('photographer', USERS.jordan, { h: 26, flair: 'Locations', score: 24, image: { id: '1067', by: 'Kevin Young' }, title: 'Midtown at sunrise on a weekday: worth it?', body: 'Thinking Tudor City bridge for the 42nd Street view. Is it empty enough before work?' }, [
    [USERS.chen, 'Went last Tuesday. Empty until 7. Bring gloves.', 3, 6],
  ]),

  // ── Care Navigator ──
];

const BOARDS = {
  photographer: {
    id: 'photographer',
    name: 'Photographers',
    about: 'People learning and practising photography. Ask questions, share work for critique, and find someone to shoot with.',
    flairs: ['Technique', 'Gear', 'Locations', 'Critique', 'Meetups'],
    rules: ['Be kind in critique: one thing that works, one thing to try.', 'Ask before photographing people, and before posting their faces.', 'Meet in public places for photo walks.'],
    buddy_kind: 'activity',
    buddy_label: 'Photo buddy',
  },
  // Health is a restricted line (PRD §12, P2): no public posts, no stranger matching.
  // The board serves read-only resources and support options built on synthetic data.
  'care-navigator': {
    id: 'care-navigator',
    name: 'Care Navigator',
    about: 'Private help getting to the right clinician. No public posts and no matching with strangers: health visits stay private.',
    flairs: [],
    rules: ['Your symptoms and chats are never shared with other people.', 'No posting or matching on this board: health details can identify you even without a name.', 'If something feels urgent, call 911.'],
    buddy_kind: null,
    restricted: true,
    restricted_reason: 'SENSITIVE_INTENT_BLOCKED',
    phase: 'P2 · demo',
    resources: [
      { id: 'res-1', tag: 'prep', title: 'What to bring to a first specialist visit', items: ['Photo ID and insurance card', 'Every medicine and supplement, with doses', 'When it started, what makes it better or worse', 'Recent test results', 'Three questions, most important first'] },
      { id: 'res-2', tag: 'questions', title: 'Questions worth asking', items: ['What are the options besides this one?', 'What happens if we wait?', 'When should I call you instead of waiting for the follow-up?'] },
      { id: 'res-3', tag: 'insurance', title: 'Check a clinician is in network', items: ['Call the office with your plan\'s exact name', 'Call the number on your card with the clinician\'s NPI', 'Write down the date and who you spoke to'] },
      { id: 'res-4', tag: 'ridehome', title: 'If your clinic needs an escort after sedation', items: ['Ask exactly who they accept (friend, medical transport)', 'A rideshare on its own usually does not count', 'Book the escort when you book the visit'] },
      { id: 'res-5', tag: 'video', title: 'Video or in person?', items: ['Going over results: video often works', 'Exam, test or procedure that day: in person', 'Ask the office which the clinician prefers'] },
    ],
    // Synthetic organisations for the P2 demo. Not real services; requests are disabled.
    services: [
      { id: 'svc-1', name: 'Harbor Escort Partners', kind: ['escort', 'ridehome'], area: 'Manhattan', hours: 'Weekdays 7am–6pm', checks: ['Background-checked', 'Insured', 'Clinic-approved escort'] },
      { id: 'svc-2', name: 'Bridgeline Interpreters', kind: ['interpreter', 'forms'], area: 'NYC · video or in person', hours: 'Mon–Sat', checks: ['Certified medical interpreters', 'Mandarin · Cantonese · Spanish'] },
      { id: 'svc-3', name: 'Second Chair Volunteers', kind: ['waitingroom', 'notes'], area: 'Manhattan · Brooklyn', hours: 'Weekdays', checks: ['Background-checked', 'Trained by a partner hospital'] },
    ],
  },
};

module.exports = { BOARDS, CARDS, POSTS, USERS };
