/**
 * Seed content for the community prototype.
 *
 * Every person here is a DEMO PROFILE (demo: true) and the UI labels them as
 * such. Timestamps are relative so the demo stays fresh.
 */

const H = 3600 * 1000;
const ago = h => new Date(Date.now() - h * H).toISOString();

const u = (id, name, hue) => ({ id, name, hue, demo: true });
const AI_NAMES = { photographer: 'Photographer (AI)', 'care-navigator': 'Care Navigator (AI)', fitness: 'Fitness (AI)', 'stock-investing': 'Stock Investing (AI)' };
const AI = persona => ({ id: `ai:${persona}`, name: AI_NAMES[persona] || 'AI expert', ai: true });

const USERS = {
  maya: u('demo-maya', 'Maya R.', 340), kenji: u('demo-kenji', 'Kenji T.', 200), priya: u('demo-priya', 'Priya S.', 280),
  diego: u('demo-diego', 'Diego M.', 30), lena: u('demo-lena', 'Lena W.', 160), sam: u('demo-sam', 'Sam O.', 100),
  ava: u('demo-ava', 'Ava C.', 220), jordan: u('demo-jordan', 'Jordan P.', 260), chen: u('demo-chen', 'Chen L.', 10),
  rosa: u('demo-rosa', 'Rosa G.', 320), tom: u('demo-tom', 'Tom H.', 60),
  ruth: u('demo-ruth', 'Ruth K.', 190), marcus: u('demo-marcus', 'Marcus B.', 40), wei: u('demo-wei', 'Wei Z.', 120),
  andre: u('demo-andre', 'Andrea J.', 250), hannah: u('demo-hannah', 'Hannah F.', 300), luis: u('demo-luis', 'Luis A.', 15),
  grace: u('demo-grace', 'Grace H.', 170), tony: u('demo-tony', 'Tony N.', 230),
  // Emily: the storyline persona from the PRD (29, moved to New York, learning photography). A demo profile like everyone else.
  emily: { ...u('demo-emily', 'Emily W.', 350), badge: 'beginner helper' },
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
  card(USERS.emily, 'photographer', { kind: 'activity', id: 'card-emily', h: 6 * 24, zip: '10009', title: 'Learning night and skyline shots, looking for people to shoot with', tags: ['night', 'cityscape', 'long exposure'], level: 'beginner', gear: 'Sony a6400 + travel tripod', when: ['weekday_evening', 'sat'], note: 'Moved to New York this fall. Happy to carry the tripod.' }),
  card(USERS.tom, 'photographer', { kind: 'activity', zip: '10027', title: 'Harlem street photography walks', tags: ['street', 'black and white'], level: 'intermediate', gear: 'Fuji X-Pro3', when: ['weekday_evening', 'sat'], note: '125th St to Marcus Garvey Park, about two hours.', h: 40 }),

  // ── Care Navigator: visit companions (New York) ──
  // ── Care Navigator: visit companions (San Francisco) ──

  // ── Fitness ──
  card(USERS.marcus, 'fitness', { kind: 'activity', zip: '94110', title: 'Early-morning lifting partner, Mission gym', tags: ['strength', 'powerlifting', 'morning'], level: 'intermediate', gear: 'Squat 140kg, bench 95kg', when: ['weekday_morning'], note: '6:30am Mon/Wed/Fri. Happy to spot and film form checks.', h: 6 }),
  card(USERS.hannah, 'fitness', { kind: 'activity', zip: '94103', title: 'New to lifting, want someone to learn the big three with', tags: ['strength', 'beginner', 'evening'], level: 'beginner', when: ['weekday_evening'], note: 'Just started a 3-day full-body program. A bit nervous in the free-weight area.', h: 12 }),
  card(USERS.andre, 'fitness', { kind: 'activity', zip: '10003', title: 'After-work push/pull/legs, East Village', tags: ['strength', 'hypertrophy', 'evening'], level: 'intermediate', when: ['weekday_evening', 'sat'], note: 'Usually 6:30pm. Looking for someone consistent, 4 days a week.', h: 18 }),
  card(USERS.grace, 'fitness', { kind: 'activity', zip: '10016', title: 'Weekend stair and bodyweight workouts outdoors', tags: ['bodyweight', 'outdoor', 'morning'], level: 'beginner', when: ['sat', 'sun'], note: 'Stairs at the 34th St steps, then a park circuit. 45 minutes.', h: 30 }),
  // ── Stock Investing ──
  card(USERS.wei, 'stock-investing', { kind: 'activity', zip: '94107', title: 'Weekly earnings-report reading group', tags: ['earnings', 'fundamentals', 'study group'], level: 'intermediate', when: ['weekday_evening'], note: 'We pick one company a week and read the 10-Q together at a café. Learning only, no tips.', h: 9 }),
  card(USERS.luis, 'stock-investing', { kind: 'activity', zip: '94110', title: 'Beginner learning index funds and retirement accounts', tags: ['index funds', 'beginner', 'study group'], level: 'beginner', when: ['sun'], note: 'Just opened my first IRA. Want to learn the basics with someone at the same stage.', h: 20 }),
  card(USERS.ruth, 'stock-investing', { kind: 'activity', zip: '10011', title: 'Saturday morning investing book club, Chelsea', tags: ['books', 'fundamentals', 'study group'], level: 'intermediate', when: ['sat'], note: 'Currently reading The Little Book of Common Sense Investing. Coffee at 10.', h: 40 }),
];

let pn = 0, cn = 0;
const post = (board, author, f, comments = []) => {
  const id = `post-${++pn}`;
  return {
    id, board, author, created_at: ago(f.h), title: f.title, body: f.body, flair: f.flair, score: f.score, votes: {},
    ...(f.exploring ? { exploring: f.exploring } : {}), ...(f.image ? { image: f.image } : {}), ...(f.place ? { place: f.place } : {}), ...(f.exif ? { exif: f.exif } : {}),
    comments: comments.map(c => ({ id: `c-${++cn}`, author: c[0], body: c[1], created_at: ago(Math.max(0.2, f.h - (c[2] || 1))), score: c[3] || 1 })),
  };
};

const POSTS = [
  // ── Photographer: Emily's storyline (New York) ──
  post('photographer', USERS.chen, { h: 30, flair: 'Night', score: 37, exploring: 14, image: { id: '274', by: 'Wojtek Witkowski' }, place: 'East Village, NYC', title: 'My night shots of the city keep coming out blurry. What am I doing wrong?', body: 'Handheld, auto mode, around 9pm on 2nd Ave. Everything looks soft and grainy. Do I really need a tripod to shoot New York at night?' }, [
    [AI('photographer'), 'Blur at night is almost always shutter speed: in auto the camera picks 1/15s or slower and your hands move. Two fixes. Handheld: shutter priority at 1/125s, aperture wide open (f/1.8 to f/2.8), auto ISO capped at 6400, and brace against a wall. Tripod: ISO 100, f/8, 2 to 10 seconds, 2-second timer so pressing the button does not shake it. Lit storefronts and wet streets after rain give you the most light for free.', 0.5, 21],
    [USERS.jordan, 'Brace your elbows on a railing on the Williamsburg Bridge walkway. 1/30s handheld becomes easy.', 2, 8],
    [USERS.tom, 'Tripods are fine in most parks. Rockefeller Center plaza will ask you to put it away.', 3, 6],
  ]),
  post('photographer', USERS.tony, { h: 3, flair: 'Night', score: 9, exploring: 4, title: 'Just moved here. Where can I set up a tripod for the skyline at night?', body: 'First week in New York. I would love a skyline shot but I do not want to get told off for blocking a walkway. Any spots that are relaxed about tripods after dark?' }, [
    [USERS.emily, 'I was asking the same thing seven weeks ago. Pebble Beach in Brooklyn Bridge Park is the easiest: flat, open late, nobody minds a tripod. Go 20 minutes after sunset for blue hour, ISO 100, f/8, about 4 seconds. Our circle shoots there most Saturdays, the AI facilitator posts the plan, and you are welcome to come along.', 1, 7],
    [AI('photographer'), 'Good public options: Pebble Beach and Pier 1 in Brooklyn Bridge Park, Gantry Plaza State Park in Long Island City, and the Hoboken waterfront for the Midtown skyline. Keep the tripod legs out of the walking path, and use a 2-second timer.', 1.5, 5],
  ]),
  // ── Photographer ──
  post('photographer', USERS.sam, { h: 4, flair: 'Locations', score: 42, image: { id: '57', by: 'Nicholas Swanson' }, place: 'Mission District, SF', title: 'Best spots for golden-hour street portraits in the Mission?', body: 'New to the city. Where does the light actually look good around 5pm, and where is it OK to stop people for a portrait?' }, [
    [AI('photographer'), 'Look for streets that run east to west so low sun goes straight down them: 24th Street and 18th Street both work in the last hour. Clarion Alley gives you colour and open shade, which is kinder to faces than direct sun. For stopping people, Dolores Park on weekends is relaxed; ask, show them the frame on your screen, and offer to send the file.', 0.5, 12],
    [USERS.maya, 'Balmy Alley around 4:30 too. I am usually there on Saturdays if you want company.', 1.5, 9],
    [USERS.kenji, 'Shoot towards the light on Valencia for rim light. Expose for the face, let the background blow out.', 2, 5],
  ]),
  post('photographer', USERS.priya, { h: 20, flair: 'Gear', score: 87, image: { id: '91', by: 'Jennifer Trovato' }, exif: 'Sony a6400 + 35mm f/1.8', title: 'Is a 35mm prime enough for a first lens?', body: 'I have the kit zoom. Thinking of a 35mm f/1.8. Will I miss the zoom?' }, [
    [AI('photographer'), 'For most people, yes. A 35mm on your crop sensor frames like about 50mm, which is close to how you see. A fixed focal length makes you walk and choose your framing, and that is the fastest way to improve composition. Keep the kit zoom for travel and landscapes.', 1, 20],
    [USERS.jordan, 'Did exactly this. Did not touch the zoom for a year.', 3, 11],
  ]),
  post('photographer', USERS.maya, { h: 30, flair: 'Meetups', score: 31, image: { id: '1047', by: 'sergee bee' }, place: 'Dolores Park, SF', title: 'Weekly photo walk: Saturday 5pm, Dolores Park to Valencia', body: 'Easy pace, all levels, any camera including phones. We finish with a quick look at each other\'s shots. Reply if you are coming.' }, [
    [USERS.sam, 'In! First one for me.', 2, 4],
    [USERS.diego, 'Will bring a reflector if anyone wants to try portraits.', 5, 3],
  ]),
  post('photographer', USERS.chen, { h: 50, flair: 'Technique', score: 120, image: { id: '1033', by: 'Erez Attias' }, place: 'East Village, NYC', title: 'How do you ask strangers for a portrait without being weird?', body: 'I freeze every time. Any scripts that work?' }, [
    [AI('photographer'), 'Keep it short and specific: "Hi, I\'m practising portraits and I love your jacket with this wall. Could I take one photo? I\'ll show you." Say what caught your eye, keep the camera lowered while you ask, and accept a no with a smile. Going out with a buddy helps a lot: one person chats, the other shoots.', 1, 35],
    [USERS.rosa, 'Compliment something they chose (hat, bike, dog), not their face. Works much better.', 4, 22],
    [USERS.tom, 'Do ten in one afternoon. By number six you stop caring.', 6, 14],
  ]),
  post('photographer', USERS.priya, { h: 70, flair: 'Critique', score: 18, image: { id: '84', by: 'Johnny Lam' }, place: 'Embarcadero, SF', exif: '30s  f/8  ISO 100', title: 'Critique: my first night shots of the Bay Bridge', body: '30s at f/8, ISO 100, tripod. The lights look smeared and the sky is muddy brown. What went wrong?' }, [
    [AI('photographer'), 'Smeared lights at 30 seconds usually mean the tripod moved or image stabilisation was left on; turn IS off on a tripod and use a 2-second timer. The brown sky is light pollution plus auto white balance. Set white balance to around 3800K and try shooting at blue hour, 20 to 30 minutes after sunset, when the sky still has colour.', 2, 8],
  ]),
  post('photographer', USERS.jordan, { h: 26, flair: 'Locations', score: 24, image: { id: '1067', by: 'Kevin Young' }, place: 'Tudor City Bridge, NYC', title: 'Midtown at sunrise on a weekday: worth it?', body: 'Thinking Tudor City bridge for the 42nd Street view. Is it empty enough before work?' }, [
    [USERS.chen, 'Went last Tuesday. Empty until 7. Bring gloves.', 3, 6],
  ]),


  post('photographer', USERS.ava, { h: 8, flair: 'Showcase', score: 64, image: { id: '1041', by: 'Tim Marshall' }, place: 'Lands End, SF', exif: '1/1000s  f/5.6  ISO 200', title: 'Waves at Lands End, 6:40am', body: 'Low tide, west swell. Fast shutter to freeze the spray instead of my usual 2s blur. Which do you prefer for this spot?' }, [
    [USERS.lena, 'Frozen spray all day. The texture on the crest is the whole photo.', 1, 6],
    [USERS.sam, 'How early do you have to get there for parking?', 2, 2],
    [USERS.ava, 'Before 6:15 on weekends. The Merrie Way lot fills fast.', 2.5, 3],
  ]),
  post('photographer', USERS.lena, { h: 15, flair: 'Showcase', score: 98, image: { id: '1042', by: 'Jeremy Thomas' }, place: 'Big Basin, CA', exif: '45 x 30s stacked  f/2.8  ISO 1600', title: 'First star-trail stack, Big Basin on the new moon', body: 'Forty-five 30-second frames stacked. Two people asked to come next month, so I am planning a carpool. New moon is the 18th.' }, [
    [AI('photographer'), 'Nice even arcs. For the next one, shoot a single 20s frame at ISO 3200 for the foreground before you start the stack, then blend it in: the trees will keep detail instead of going black.', 1, 8],
    [USERS.priya, 'Count me in for the carpool. I just got a tripod.', 3, 5],
  ]),
  post('photographer', USERS.jordan, { h: 34, flair: 'Showcase', score: 52, image: { id: '1029', by: 'freddie marriage' }, place: 'Top of the Rock, NYC', exif: 'Ricoh GR III  1/500s  f/8', title: 'Central Park from 70 floors up, 4pm in December', body: 'The low winter sun lights the buildings on the west side while the park goes blue. Worth the ticket once.' }, [
    [USERS.tom, 'Go 30 minutes later next time and you get the lights coming on.', 2, 4],
  ]),
  post('photographer', USERS.tom, { h: 44, flair: 'Technique', score: 37, image: { id: '1048', by: 'Anthony DELANOIX' }, place: '125th St, Harlem', exif: 'Fuji X-Pro3  23mm  1/250s', title: 'Looking straight up: how do you keep the lines from leaning?', body: 'I love this angle but half my frames look crooked. Do you fix it in the edit or in camera?' }, [
    [AI('photographer'), 'Pointing straight up, the lines will converge to the centre, which is fine if the frame is centred exactly. Turn on the grid, line the vanishing point up with the middle cross, and level the camera on one axis. Small tilts are easy to fix with the Transform tool afterwards.', 1, 9],
    [USERS.jordan, 'Centre it perfectly or tilt it a lot. Halfway reads as a mistake.', 3, 7],
  ]),
  post('photographer', USERS.rosa, { h: 60, flair: 'Showcase', score: 45, image: { id: '43', by: 'Oleg Chursin' }, place: 'Brooklyn Bridge Park', exif: '2 min  f/11  ISO 50', title: 'Brooklyn Bridge in black and white, two-minute exposure', body: 'ND filter, two minutes, converted to black and white. The river goes completely flat.' }, [
    [USERS.kenji, 'The smooth water against the cables is lovely. Film or digital?', 2, 3],
    [USERS.rosa, 'Digital for this one. Film for portraits only.', 3, 2],
  ]),


  // ── Fitness ──
  post('fitness', USERS.hannah, { h: 5, flair: 'Form', score: 76, image: { id: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Woman_doing_squat_workout_in_gym_with_barbell%2C_back_view.jpg/1280px-Woman_doing_squat_workout_in_gym_with_barbell%2C_back_view.jpg', by: 'Nenad Stojkovic / Wikimedia Commons, CC BY 2.0' }, place: 'SoMa, SF', title: 'How do I know if my squat is deep enough?', body: 'Filming from the side, my hips stop around knee height. Is that enough, or should I go lower? Bar is 40kg.' }, [
    [AI('fitness'), 'A good target is the crease of your hip just below the top of your knee, with your heels down and back neutral. If you can only reach knee height without your lower back rounding, keep the weight there and add 5 minutes of hip and ankle mobility before squats. Film every session; depth usually improves within a few weeks.', 0.8, 14],
    [USERS.marcus, 'Box squat to a bench at the right height. Takes the guessing out.', 1.5, 9],
  ]),
  post('fitness', USERS.andre, { h: 14, flair: 'Programs', score: 58, image: { id: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Strength_training_%28Unsplash%29.jpg/1280px-Strength_training_%28Unsplash%29.jpg', by: 'Scott Webb / Wikimedia Commons, CC0' }, title: 'Only 3 days a week: full body or upper/lower?', body: 'Work got busy. I can do Mon/Wed/Fri, about an hour each. What gives the best results?' }, [
    [AI('fitness'), 'With three days, full body each session usually wins: you train each muscle three times a week. Keep it to one squat or hinge, one push, one pull and one accessory, 3 sets each, and add a little weight when you hit the top of your rep range.', 1, 11],
    [USERS.grace, 'Full body 3x got me further than any split I tried.', 2, 6],
  ]),
  post('fitness', USERS.marcus, { h: 26, flair: 'Meetups', score: 33, image: { id: '316', by: 'Philipp Reiner' }, place: 'Embarcadero, SF', title: 'Saturday 8am outdoor circuit along the Embarcadero', body: 'Sprints, push-ups and lunges, 40 minutes, all levels. Meet at the Ferry Building clock tower.' }, [
    [USERS.hannah, 'Coming! First group workout for me.', 2, 4],
  ]),
  post('fitness', USERS.grace, { h: 40, flair: 'Recovery', score: 41, image: { id: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Deadlift_Barbell.JPG', by: 'stu_spivack / Wikimedia Commons, CC BY-SA 2.0' }, title: 'How sore is too sore to train?', body: 'Two days after leg day I can barely walk downstairs. Train through it or rest?' }, [
    [AI('fitness'), 'Normal soreness peaks 24 to 72 hours after a hard session and fades with light movement. Training the same muscles lightly is fine; a different muscle group is better. Sharp pain, swelling, or soreness that lasts more than a week is a reason to stop and see a clinician.', 1, 10],
  ]),
  // ── Stock Investing ──
  post('stock-investing', USERS.luis, { h: 7, flair: 'Basics', score: 91, image: { id: '370', by: 'Aleksi Tappura' }, title: 'ETF vs index fund: what is actually different?', body: 'Both seem to track the S&P 500. Why would I pick one over the other?' }, [
    [AI('stock-investing'), 'Many track the same index; the differences are mostly mechanics. ETFs trade during the day like a stock and often have no minimum. Index mutual funds trade once a day at the closing price and some have minimums. Compare the expense ratio, any trading costs, and how each fits your account. This is general education, not a recommendation for your situation.', 1, 18],
    [USERS.ruth, 'Expense ratio is the number to compare first. The rest is convenience.', 2, 9],
  ]),
  post('stock-investing', USERS.wei, { h: 18, flair: 'Earnings', score: 64, image: { id: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Market_centre_in_Tokyo_stock_exchange.jpg', by: 'ehnmark / Wikimedia Commons, CC BY 2.0' }, title: 'Which three numbers do you check first in an earnings report?', body: 'Our reading group is doing its first 10-Q next week. Where should beginners start?' }, [
    [AI('stock-investing'), 'A simple start: revenue growth compared with the same quarter last year, operating margin (is the business getting more or less profitable), and free cash flow (cash left after running and investing in the business). Then read the outlook section in management\'s own words.', 1, 15],
    [USERS.luis, 'Saving this for the group.', 3, 3],
  ]),
  post('stock-investing', USERS.ruth, { h: 30, flair: 'Meetups', score: 27, image: { id: '366', by: 'Rayi Christian Wicaksono' }, place: 'Chelsea, NYC', title: 'Book club: Saturday 10am, Common Sense Investing chapters 1 to 4', body: 'Coffee at the café on 9th Ave. Learning only, no stock tips please.' }, [
    [USERS.wei, 'Wish this was in SF. Starting one here.', 4, 2],
  ]),
  post('stock-investing', USERS.luis, { h: 52, flair: 'Basics', score: 48, image: { id: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Qtstalker_candlestick_chart.png/1280px-Qtstalker_candlestick_chart.png', by: 'yndesai / Wikimedia Commons, CC0' }, title: 'Is dollar-cost averaging better than investing a lump sum?', body: 'I have some savings and keep waiting for a dip. How do people decide?' }, [
    [AI('stock-investing'), 'Historically a lump sum has often come out ahead because markets rise more often than they fall, but dollar-cost averaging lowers the regret of investing right before a drop. The bigger risk for most people is waiting indefinitely. For a decision about your own savings, a licensed financial adviser can look at your full picture.', 1, 12],
  ]),
  // ── Care Navigator ──
];

const BOARDS = {
  fitness: {
    id: 'fitness', name: 'Fitness',
    about: 'Strength training and gym basics. Ask about form and programs, share progress, and find a training buddy nearby.',
    flairs: ['Form', 'Programs', 'Recovery', 'Progress', 'Meetups'],
    rules: ['Be encouraging: everyone started somewhere.', 'No medical advice; sharp pain means see a clinician.', 'Meet in public gyms or parks.'],
    buddy_kind: 'activity', buddy_label: 'Training buddy',
  },
  'stock-investing': {
    id: 'stock-investing', name: 'Stock Investing',
    about: 'Learn how investing works. Read earnings together, discuss concepts, and find a study group. Education only, no stock tips.',
    flairs: ['Basics', 'Earnings', 'Books', 'Accounts', 'Meetups'],
    rules: ['No buy or sell tips, price predictions or promotions.', 'Personal decisions belong with a licensed adviser.', 'Meet in public places.'],
    buddy_kind: 'activity', buddy_label: 'Study buddy',
  },

  photographer: {
    id: 'photographer',
    name: 'Photographers',
    about: 'People learning and practising photography. Ask questions, share work for critique, and find someone to shoot with.',
    flairs: ['Showcase', 'Technique', 'Gear', 'Locations', 'Critique', 'Meetups'],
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

// ── Emily's storyline: a buddy connection that grew into a circle (seven weeks in) ──
const CONNECTIONS = [
  { id: 'conn-emily-chen', from: 'card-emily', to: 'card-9', board: 'photographer', created_at: ago(40 * 24), status: 'accepted', auto_accepted: true },
];
const AIF = { id: 'ai:facilitator', name: 'AI Facilitator', ai: true };
const SYS = { id: 'system', name: 'Circle', system: true };
let mn = 0;
const msg = (author, h, body, extra) => ({ id: `m-seed-${++mn}`, author, body, created_at: ago(h), ...(extra || {}) });
const D = 24;
const CIRCLES = [{
  id: 'circle-night-owls', board: 'photographer', from_connection: 'conn-emily-chen', name: 'Night Owls NYC', goal: 'Learn night and skyline photography together',
  created_at: ago(46 * D), week: 7, ai_enabled: true,
  members: [
    { ...USERS.emily, role: 'organizer', status: 'active' }, { ...USERS.chen, role: 'member', status: 'active' },
    { ...USERS.jordan, role: 'member', status: 'active' }, { ...USERS.tom, role: 'member', status: 'active' },
  ],
  messages: [
    msg(AIF, 40 * D, "Welcome, Emily and Chen. I'm the AI facilitator, not a member. Invite 1 to 4 more people; the circle starts at 3. I'll post the weekly challenge then. Mute me any time."),
    msg(SYS, 39 * D, 'Jordan joined · demo profile, accepted automatically'),
    msg(AIF, 39 * D, 'You are 3 now, so the circle is active. Week 1 challenge: Shoot one ordinary moment in golden hour. Share one frame and one thing you would change.'),
    msg(SYS, 33 * D, 'Tom joined · demo profile, accepted automatically'),
    msg(USERS.chen, 26 * D, 'Tried the 1/125s handheld trick on 2nd Ave. Sharp for the first time!'),
    msg(USERS.emily, 12 * D, 'Sharing the answer that fixed my blue-hour exposures, with the pages it came from.', { shared: { title: 'How long should a blue-hour exposure be?', sources: ['Night photography field notes.pdf, p.4', 'Exposure cheat sheet.md'] } }),
    msg(AIF, 2 * D, 'Week 7 challenge: One long exposure at night, tripod or a steady wall. Share your settings.'),
    msg(USERS.jordan, 30, 'Got light trails on the FDR from the Williamsburg Bridge. 15s, f/11, ISO 100.'),
    msg(USERS.tom, 20, 'Saturday at Pebble Beach works for me. I will bring the spare tripod for whoever needs it.'),
    msg(USERS.emily, 18, 'Same here. Tony from the board just moved here, I told him he can join us.'),
  ],
  events: [
    { id: 'ev-seed-pebble', title: 'Blue hour at Pebble Beach', area: 'DUMBO, Brooklyn', spot: "Pebble Beach lawn, next to Jane's Carousel", organizer: 'demo-emily', state: 'CONFIRMED', created_at: ago(3 * D), chosen: 'Sat 4:15pm',
      options: [{ id: 'o1', label: 'Sat 4:15pm', votes: ['demo-emily', 'demo-chen', 'demo-tom'] }, { id: 'o2', label: 'Sun 4:15pm', votes: ['demo-jordan'] }],
      rsvp: { 'demo-emily': true, 'demo-chen': true, 'demo-tom': true, 'demo-jordan': true }, demo_votes: 3 },
    { id: 'ev-seed-rock', title: 'Sunset from Top of the Rock', area: 'Midtown, Manhattan', spot: 'Top of the Rock entrance, 30 Rockefeller Plaza on 50th St', organizer: 'demo-jordan', state: 'VOTING', created_at: ago(20),
      options: [{ id: 'o1', label: 'Fri 3:45pm', votes: ['demo-jordan', 'demo-tom'] }, { id: 'o2', label: 'Sun 3:30pm', votes: ['demo-chen'] }], rsvp: {}, demo_votes: 3 },
  ],
}];

// ── Open circles other people run: what a newcomer can ask to join (all demo profiles) ──
const openCircle = (id, board, name, goal, zip, week, members, next) => ({
  id, board, name, goal, zip, open: true, created_at: ago(week * 7 * D), week, ai_enabled: true, from_connection: null,
  members: members.map((m, k) => ({ ...m, role: k ? 'member' : 'organizer', status: 'active' })),
  messages: [msg(AIF, week * 7 * D, `Welcome to ${name}. I'm the AI facilitator, not a member.`)],
  events: next ? [{ id: `ev-${id}`, title: next[0], area: next[1], spot: next[2], organizer: members[0].id, state: 'CONFIRMED', created_at: ago(2 * D), chosen: next[3],
    options: [{ id: 'o1', label: next[3], votes: members.map(m => m.id) }], rsvp: Object.fromEntries(members.map(m => [m.id, true])), demo_votes: members.length }] : [],
});
CIRCLES.push(
  openCircle('circle-mission-golden', 'photographer', 'Mission Golden Hour', 'Street portraits in the last hour of light', '94110', 4, [USERS.maya, USERS.sam, USERS.kenji], ['Golden hour on 24th Street', 'Mission, SF', '24th St BART plaza', 'Sat 4:30pm']),
  openCircle('circle-brooklyn-film', 'photographer', 'Brooklyn Film Walks', 'Shoot a roll a week, compare prints', '11211', 2, [USERS.rosa, USERS.tom], ['Film walk along Bedford Ave', 'Williamsburg, Brooklyn', 'Bedford Ave L station, street exit', 'Sun 10am']),
  openCircle('circle-630-lifters', 'fitness', '6:30am Lifters', 'Squat, bench, deadlift before work', '94110', 5, [USERS.marcus, USERS.hannah], ['Lower-body session', 'Mission, SF', 'Front desk of the gym on Valencia St', 'Tue 6:30am']),
  openCircle('circle-ev-lifts', 'fitness', 'East Village Evening Lifts', 'Push, pull, legs after work', '10003', 3, [USERS.andre, USERS.grace], ['Pull day', 'East Village, NYC', 'Tompkins Square Park, Avenue A entrance', 'Thu 6:30pm']),
  openCircle('circle-earnings-night', 'stock-investing', 'Earnings Night', 'Read one earnings report a week, no tips', '94107', 6, [USERS.wei, USERS.luis], ['Reading one quarterly report', 'SoMa, SF', 'Public library, Mission Bay branch', 'Wed 7pm']),
  openCircle('circle-chelsea-books', 'stock-investing', 'Chelsea Investing Book Club', 'One investing book a month', '10011', 4, [USERS.ruth], ['Chapters 5 to 8', 'Chelsea, NYC', 'Muhlenberg Library, 23rd St', 'Sat 10am']),
);

module.exports = { BOARDS, CARDS, POSTS, USERS, CONNECTIONS, CIRCLES };
