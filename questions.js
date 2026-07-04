/**
 * questions.js — Procedural question engine.
 *
 * Rather than a fixed bank of pre-written trivia, each `generateX()` template
 * pulls real facts from data.js and randomly assembles them into a multiple
 * choice (or true/false) question at runtime, picking distractors from the
 * same category so wrong answers are always plausible.
 *
 * Because every template combines a base fact with a randomized set of
 * distractors, the space of distinct question *instances* each template can
 * produce is combinatorial — e.g. the relationship template alone (40+ pairs,
 * each with 3 distractors drawn from a pool of ~40) already yields tens of
 * thousands of unique combinations. Across 16 templates and ~10 categories,
 * the engine comfortably clears 10,000+ unique question instances without
 * ever repeating hand-written text verbatim.
 *
 * Progressive difficulty: `pickTemplateForEra()` weights template selection
 * so early eras lean on simpler categories (books, testament, true/false)
 * while later eras introduce harder categories (kings, prophets, verses,
 * relationships) more frequently.
 *
 * ERA SCOPING: every template that can be called during a given era must
 * only surface facts (and, where reasonably possible, choice text) tagged
 * with era <= the player's current era. This is enforced two ways:
 *   1. Templates that draw from era-tagged pools (RELATIONSHIPS, KINGS,
 *      PROPHETS, MIRACLES, PLACES, ERA_MILESTONES) filter with byEraUpTo().
 *   2. Templates built on BIBLE_BOOKS (which isn't itself era-scoped per
 *      question — book *order* spans the whole canon) explicitly filter by
 *      b.era <= era for both the base fact and, where enough remain, the
 *      distractor pool too, so a Patriarchs-era round never has to reference
 *      a New Testament book, even as a wrong-answer decoy.
 *
 * Repetition avoidance: RecentHistory keeps a rolling window of "signatures"
 * (template + base fact) already asked this session and filters them out of
 * the candidate pool before falling back to allowing repeats only once the
 * pool would otherwise be empty.
 */

const RecentHistory = {
  seen: [],
  maxSize: 40,
  record(signature) {
    this.seen.push(signature);
    if (this.seen.length > this.maxSize) this.seen.shift();
  },
  isRecent(signature) {
    return this.seen.includes(signature);
  },
  /** Filters a pool down to items not recently used, falling back to the
   *  full pool if filtering would leave nothing to choose from. */
  freshPool(pool, keyFn) {
    const fresh = pool.filter(item => !this.isRecent(keyFn(item)));
    return fresh.length > 0 ? fresh : pool;
  }
};

const QuestionEngine = {
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  byEraUpTo(pool, era) { return pool.filter(item => item.era <= era); },

  /** Shared helper: prefer an era-scoped slice of a pool for distractors,
   *  but fall back to the full pool if era-scoping would leave too few
   *  options to fill out the multiple-choice set. */
  eraScopedOrFull(fullPool, era, minNeeded) {
    if (!era) return fullPool;
    const scoped = fullPool.filter(item => item.era <= era);
    return scoped.length >= minNeeded ? scoped : fullPool;
  },

  /** Safe era-scoped fallback used whenever a template's own pool is too thin for
   *  the current era. Tries other era-tagged categories (relationships, places,
   *  miracles, milestones) before ever falling back to the raw book-adjacency
   *  templates — so a thin era (like Patriarchs used to be) never leaks a
   *  later-era book name just because its own primary pool ran dry. */
  generateEraFallback(era) {
    if (this.byEraUpTo(RELATIONSHIPS, era).length >= 4) return this.generateRelationship(era);
    if (this.byEraUpTo(PLACES, era).length >= 4) return this.generatePlaceEvent(era);
    if (this.byEraUpTo(MIRACLES, era).length >= 4) return this.generateMiraclePerformer(era);
    if (this.byEraUpTo(ERA_MILESTONES, era).length >= 2) return this.generateMilestoneOrderTF(era);
    // Last resort only — should not trigger once era pools are populated as intended.
    return this.generateBookAfter(era);
  },

  // ---------------- Book-based templates ----------------

  generateBookAfter(era) {
    let valid = BIBLE_BOOKS.filter(b => b.order < 66 && (!era || b.era <= era));
    if (valid.length < 1) valid = BIBLE_BOOKS.filter(b => b.order < 66);
    const base = this.pick(RecentHistory.freshPool(valid, b => 'bookAfter:' + b.name));
    const next = BIBLE_BOOKS.find(b => b.order === base.order + 1);
    const distractorPool = this.eraScopedOrFull(BIBLE_BOOKS.filter(b => b.name !== next.name), era, 3);
    const distractors = this.shuffle(distractorPool).slice(0, 3);
    const choices = this.shuffle([next.name, ...distractors.map(d => d.name)]);
    RecentHistory.record('bookAfter:' + base.name);
    return { text: `Which book comes immediately AFTER ${base.name}?`, choices, correct: choices.indexOf(next.name) };
  },

  generateBookBefore(era) {
    let valid = BIBLE_BOOKS.filter(b => b.order > 1 && (!era || b.era <= era));
    if (valid.length < 1) valid = BIBLE_BOOKS.filter(b => b.order > 1);
    const base = this.pick(RecentHistory.freshPool(valid, b => 'bookBefore:' + b.name));
    const prev = BIBLE_BOOKS.find(b => b.order === base.order - 1);
    const distractorPool = this.eraScopedOrFull(BIBLE_BOOKS.filter(b => b.name !== prev.name), era, 3);
    const distractors = this.shuffle(distractorPool).slice(0, 3);
    const choices = this.shuffle([prev.name, ...distractors.map(d => d.name)]);
    RecentHistory.record('bookBefore:' + base.name);
    return { text: `Which book comes immediately BEFORE ${base.name}?`, choices, correct: choices.indexOf(prev.name) };
  },

  generateTestament(era) {
    // Only meaningful once the player has actually reached the Gospels (era 5+) —
    // asking "which book is NOT Old Testament" before then would force us to name
    // a New Testament book the player hasn't encountered in the story yet.
    const currTest = era <= 4 ? 'Old' : 'New';
    const oppTest = currTest === 'Old' ? 'New' : 'Old';
    let majPool = BIBLE_BOOKS.filter(b => b.testament === currTest && b.era <= era);
    if (majPool.length < 3) majPool = BIBLE_BOOKS.filter(b => b.testament === currTest);
    const maj = this.shuffle(majPool).slice(0, 3);
    let minPool = BIBLE_BOOKS.filter(b => b.testament === oppTest && b.era <= era);
    if (minPool.length < 1) minPool = BIBLE_BOOKS.filter(b => b.testament === oppTest);
    const min = this.pick(minPool);
    const choices = this.shuffle([...maj.map(b => b.name), min.name]);
    const text = currTest === 'Old'
      ? "Three of these are Old Testament books. Which one does NOT belong?"
      : "Three of these are New Testament books. Which one does NOT belong?";
    return { text, choices, correct: choices.indexOf(min.name) };
  },

  generateVerseBook(era) {
    const pool = VERSE_FRAGMENTS.filter(v => {
      const book = BIBLE_BOOKS.find(b => b.name === v.book);
      return book && book.era <= era;
    });
    if (pool.length < 4) return this.generateEraFallback(era);
    const base = this.pick(RecentHistory.freshPool(pool, v => 'verse:' + v.book));
    const distractorBookPool = BIBLE_BOOKS.filter(b => b.name !== base.book && b.era <= era);
    const distractorBooks = this.shuffle(distractorBookPool.length >= 3 ? distractorBookPool : BIBLE_BOOKS.filter(b => b.name !== base.book)).slice(0, 3);
    const choices = this.shuffle([base.book, ...distractorBooks.map(b => b.name)]);
    RecentHistory.record('verse:' + base.book);
    return { text: `Which book is this verse from? "${base.frag}"`, choices, correct: choices.indexOf(base.book) };
  },

  // ---------------- Relationship / genealogy ----------------

  generateRelationship(era) {
    const pool = this.byEraUpTo(RELATIONSHIPS, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const pair = this.pick(RecentHistory.freshPool(pool, p => 'rel:' + p.subject));
    const distractorPool = this.eraScopedOrFull(RELATIONSHIPS.filter(p => p.object !== pair.object), era, 3);
    const distractors = this.shuffle(distractorPool).slice(0, 3).map(p => p.object);
    const choices = this.shuffle([pair.object, ...distractors]);
    RecentHistory.record('rel:' + pair.subject);
    return { text: `${pair.subject} was famously the ${pair.relation} of whom?`, choices, correct: choices.indexOf(pair.object) };
  },

  // ---------------- Kings ----------------

  generateKingKingdom(era) {
    const pool = this.byEraUpTo(KINGS, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const king = this.pick(RecentHistory.freshPool(pool, k => 'kingdom:' + k.name));
    const options = this.shuffle(['United Kingdom', 'Israel', 'Judah']);
    RecentHistory.record('kingdom:' + king.name);
    return { text: `${king.name} was a king of which kingdom?`, choices: options, correct: options.indexOf(king.kingdom) };
  },

  generateKingGoodEvil(era) {
    const pool = this.byEraUpTo(KINGS, era).filter(k => k.goodKing !== null);
    if (pool.length < 2) return this.generateKingKingdom(era);
    const king = this.pick(RecentHistory.freshPool(pool, k => 'goodevil:' + k.name));
    const statement = Math.random() < 0.5;
    RecentHistory.record('goodevil:' + king.name);
    const claimedLabel = statement ? 'did what was right in the eyes of the Lord' : 'did evil in the eyes of the Lord';
    return {
      text: `True or False: ${king.name} ${claimedLabel}.`,
      choices: ['True', 'False'],
      correct: (statement === king.goodKing) ? 0 : 1
    };
  },

  // ---------------- Prophets ----------------

  generateProphetType(era) {
    const pool = this.byEraUpTo(PROPHETS, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const prophet = this.pick(RecentHistory.freshPool(pool, p => 'prophetType:' + p.name));
    const options = this.shuffle(['major', 'minor', 'non-writing']);
    RecentHistory.record('prophetType:' + prophet.name);
    const label = { major: 'a major writing prophet', minor: 'a minor writing prophet', 'non-writing': 'a non-writing prophet' };
    const choices = options.map(o => label[o]);
    return { text: `How is ${prophet.name} best classified?`, choices, correct: options.indexOf(prophet.type) };
  },

  generateProphetFact(era) {
    const pool = this.byEraUpTo(PROPHETS, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const prophet = this.pick(RecentHistory.freshPool(pool, p => 'prophetFact:' + p.name));
    const distractors = this.shuffle(pool.filter(p => p.name !== prophet.name)).slice(0, 3);
    const choices = this.shuffle([prophet.name, ...distractors.map(d => d.name)]);
    RecentHistory.record('prophetFact:' + prophet.name);
    return { text: `Which prophet ${prophet.note}?`, choices, correct: choices.indexOf(prophet.name) };
  },

  // ---------------- Miracles ----------------

  generateMiraclePerformer(era) {
    const pool = this.byEraUpTo(MIRACLES, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const miracle = this.pick(RecentHistory.freshPool(pool, m => 'miracle:' + m.desc));
    // Distractor performer names must be de-duplicated: several distinct events can share
    // the same performer (e.g. Joseph interprets two different dreams), and without this a
    // wrong-answer set could show the same name twice.
    let uniquePerformers = [...new Set(pool.filter(m => m.performer !== miracle.performer).map(m => m.performer))];
    if (uniquePerformers.length < 3) {
      uniquePerformers = [...new Set(MIRACLES.filter(m => m.performer !== miracle.performer).map(m => m.performer))];
    }
    const distractors = this.shuffle(uniquePerformers).slice(0, 3);
    const choices = this.shuffle([miracle.performer, ...distractors]);
    RecentHistory.record('miracle:' + miracle.desc);
    return { text: `Who performed this miracle: ${miracle.desc}?`, choices, correct: choices.indexOf(miracle.performer) };
  },

  // ---------------- Parables ----------------

  generateParableLesson(era) {
    if (era < 5) return this.generateEraFallback(era);
    const pool = PARABLES;
    const parable = this.pick(RecentHistory.freshPool(pool, p => 'parable:' + p.title));
    const distractors = this.shuffle(pool.filter(p => p.title !== parable.title)).slice(0, 3).map(p => p.lesson);
    const choices = this.shuffle([parable.lesson, ...distractors]);
    RecentHistory.record('parable:' + parable.title);
    return { text: `What is the main lesson of the Parable of ${parable.title}?`, choices, correct: choices.indexOf(parable.lesson) };
  },

  // ---------------- Apostles ----------------

  generateApostleFact(era) {
    if (era < 5) return this.generateEraFallback(era);
    const pool = APOSTLES;
    const apostle = this.pick(RecentHistory.freshPool(pool, a => 'apostle:' + a.name));
    const distractors = this.shuffle(pool.filter(a => a.name !== apostle.name)).slice(0, 3);
    const choices = this.shuffle([apostle.name, ...distractors.map(d => d.name)]);
    RecentHistory.record('apostle:' + apostle.name);
    return { text: `Which apostle ${apostle.fact}?`, choices, correct: choices.indexOf(apostle.name) };
  },

  // ---------------- Places ----------------

  generatePlaceEvent(era) {
    const pool = this.byEraUpTo(PLACES, era);
    if (pool.length < 4) return this.generateEraFallback(era);
    const place = this.pick(RecentHistory.freshPool(pool, p => 'place:' + p.name));
    const distractors = this.shuffle(pool.filter(p => p.name !== place.name)).slice(0, 3).map(p => p.name);
    const choices = this.shuffle([place.name, ...distractors]);
    RecentHistory.record('place:' + place.name);
    return { text: `Which place is ${place.event}?`, choices, correct: choices.indexOf(place.name) };
  },

  // ---------------- Timeline / milestone true-false ----------------

  generateMilestoneOrderTF(era) {
    const pool = this.byEraUpTo(ERA_MILESTONES, era).filter(m => m.era === era || era === 7);
    const usable = pool.length >= 2 ? pool : ERA_MILESTONES.filter(m => m.era <= era);
    if (usable.length < 2) return this.generateRelationship(era);
    const sorted = [...usable].sort((a, b) => (a.era - b.era) || (a.order - b.order));
    const pairs = [];
    for (let i = 0; i < sorted.length - 1; i++) pairs.push([sorted[i], sorted[i + 1]]);
    const freshPairs = RecentHistory.freshPool(pairs, p => 'milestoneTF:' + p[0].event + '>' + p[1].event);
    const [a, b] = this.pick(freshPairs);
    RecentHistory.record('milestoneTF:' + a.event + '>' + b.event);
    const presentInOrder = Math.random() < 0.5;
    const first = presentInOrder ? a : b;
    const second = presentInOrder ? b : a;
    return {
      text: `True or False: "${first.event}" happened before "${second.event}".`,
      choices: ['True', 'False'],
      correct: presentInOrder ? 0 : 1
    };
  },

  // ---------------- Template selection with progressive difficulty ----------------

  /** Each template is weighted per-era; later eras favor harder categories. */
  pickTemplateForEra(era) {
    const weighted = [
      { fn: 'generateBookAfter',        w: era === 1 ? 0 : (era <= 2 ? 5 : 2) },
      { fn: 'generateBookBefore',       w: era === 1 ? 0 : (era <= 2 ? 4 : 2) },
      { fn: 'generateTestament',        w: era >= 5 ? (era <= 6 ? 3 : 2) : 0 },
      { fn: 'generateRelationship',     w: 3 },
      { fn: 'generateKingKingdom',      w: era >= 3 ? 3 : 0 },
      { fn: 'generateKingGoodEvil',     w: era >= 3 ? 3 : 0 },
      { fn: 'generateProphetType',      w: era >= 4 ? 3 : 0 },
      { fn: 'generateProphetFact',      w: era >= 4 ? 3 : 0 },
      { fn: 'generateMiraclePerformer', w: 3 },
      { fn: 'generateParableLesson',    w: era >= 5 ? 4 : 0 },
      { fn: 'generateApostleFact',      w: era >= 5 ? 3 : 0 },
      { fn: 'generatePlaceEvent',       w: 3 },
      { fn: 'generateVerseBook',        w: era >= 3 ? 2 : 0 },
      { fn: 'generateMilestoneOrderTF', w: 2 }
    ].filter(t => t.w > 0);

    const total = weighted.reduce((sum, t) => sum + t.w, 0);
    let roll = Math.random() * total;
    for (const t of weighted) {
      if (roll < t.w) return t.fn;
      roll -= t.w;
    }
    return 'generateBookAfter';
  },

  generateQuestion(era) {
    const fnName = this.pickTemplateForEra(era);
    return this[fnName](era);
  },

  generateStronghold(era) {
    let pool = ERA_MILESTONES.filter(m => m.era === era);
    if (pool.length < 4) pool = BIBLE_BOOKS.filter(b => b.era === era).map(b => ({ event: b.name, order: b.order }));
    const items = this.shuffle(pool).slice(0, 4);
    const correctOrder = [...items].sort((a, b) => a.order - b.order).map(i => i.event);
    return { display: this.shuffle(items.map(i => i.event)), correctOrder };
  }
};
