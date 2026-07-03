/**
 * data.js — Static biblical reference data.
 *
 * This is the ONLY file that should contain raw biblical facts. Every other
 * module (questions.js, narrative.js, etc.) reads from these tables rather
 * than hardcoding trivia inline. That keeps the data auditable in one place
 * and makes it easy to correct or extend later.
 *
 * All entries are tagged with `era` (1-7) matching ERA_NAMES below, so the
 * question engine can filter by the player's current chapter of the story.
 *
 * Verse fragments are short, well-known King James Version phrasings.
 * The KJV text itself is in the public domain, and fragments here are kept
 * intentionally brief (well under a full verse) for quick-read gameplay.
 */

const ERA_NAMES = [
  "Era 1: The Patriarchs",
  "Era 2: Exodus & Law",
  "Era 3: The Kingdom",
  "Era 4: Prophets & Exile",
  "Era 5: The Gospels",
  "Era 6: Acts & Epistles",
  "Era 7: Revelation"
];

const ERA_THEMES = [
  { sky: ['#2c1e16', '#4a3520'], mid: 'tent',    near: 'rock'   },
  { sky: ['#3a2e1e', '#6b5230'], mid: 'pyramid', near: 'palm'   },
  { sky: ['#2e2e36', '#4a4a5a'], mid: 'tower',   near: 'pillar' },
  { sky: ['#1a1a22', '#33333d'], mid: 'ruin',    near: 'cloud'  },
  { sky: ['#2b2e1e', '#4a5030'], mid: 'tree',    near: 'stone'  },
  { sky: ['#1e2a33', '#304550'], mid: 'sail',    near: 'wave'   },
  { sky: ['#1c1c2e', '#2e2e55'], mid: 'ring',    near: 'spire'  }
];

/**
 * Per-era atmosphere / weather particle config, used by game.js to give each
 * era a distinct ambient "feel" beyond just the sky gradient and silhouettes.
 *   type   - label only (for readability / future branching)
 *   color  - "r,g,b" string, alpha applied separately at draw time
 *   density- number of particles maintained on screen
 *   speedMin/speedMax - per-particle drift speed range
 *   sizeMin/sizeMax   - per-particle radius range (px)
 *   drift  - 'up' | 'down' | 'side' | 'twinkle' movement pattern
 */
const ERA_ATMOSPHERE = [
  { type: 'dust',   color: '214,178,120', density: 14, speedMin: 0.15, speedMax: 0.40, sizeMin: 1.5, sizeMax: 3.5, drift: 'up'       }, // Patriarchs: warm desert dust drifting upward in the dusk heat
  { type: 'sand',   color: '224,186,110', density: 24, speedMin: 0.60, speedMax: 1.40, sizeMin: 1.0, sizeMax: 2.5, drift: 'side'     }, // Exodus & Law: windswept sand streaking sideways across the wilderness
  { type: 'ember',  color: '255,180,90',  density: 10, speedMin: 0.30, speedMax: 0.70, sizeMin: 1.5, sizeMax: 3.0, drift: 'up'       }, // Kingdom: torchlight embers rising over the city at dusk
  { type: 'ash',    color: '180,170,170', density: 16, speedMin: 0.40, speedMax: 0.90, sizeMin: 1.5, sizeMax: 3.5, drift: 'down'     }, // Prophets & Exile: grey ash falling over a fractured, exiled kingdom
  { type: 'pollen', color: '255,240,180', density: 12, speedMin: 0.10, speedMax: 0.30, sizeMin: 1.5, sizeMax: 3.0, drift: 'up'       }, // Gospels: soft golden light-motes drifting through green hillsides
  { type: 'mist',   color: '210,230,240', density: 10, speedMin: 0.20, speedMax: 0.50, sizeMin: 3.0, sizeMax: 6.0, drift: 'side'     }, // Acts & Epistles: sea mist drifting over Mediterranean harbor towns
  { type: 'stars',  color: '230,220,255', density: 22, speedMin: 0.05, speedMax: 0.15, sizeMin: 1.0, sizeMax: 2.5, drift: 'twinkle'  }  // Revelation: a cosmic field of slowly twinkling stars
];

/** All 66 books in canonical order, tagged with testament/era. */
const BIBLE_BOOKS = [
  { name:"Genesis",testament:"Old",era:1,order:1 },{ name:"Exodus",testament:"Old",era:2,order:2 },
  { name:"Leviticus",testament:"Old",era:2,order:3 },{ name:"Numbers",testament:"Old",era:2,order:4 },
  { name:"Deuteronomy",testament:"Old",era:2,order:5 },{ name:"Joshua",testament:"Old",era:3,order:6 },
  { name:"Judges",testament:"Old",era:3,order:7 },{ name:"Ruth",testament:"Old",era:3,order:8 },
  { name:"1 Samuel",testament:"Old",era:3,order:9 },{ name:"2 Samuel",testament:"Old",era:3,order:10 },
  { name:"1 Kings",testament:"Old",era:3,order:11 },{ name:"2 Kings",testament:"Old",era:3,order:12 },
  { name:"1 Chronicles",testament:"Old",era:3,order:13 },{ name:"2 Chronicles",testament:"Old",era:3,order:14 },
  { name:"Ezra",testament:"Old",era:3,order:15 },{ name:"Nehemiah",testament:"Old",era:3,order:16 },
  { name:"Esther",testament:"Old",era:3,order:17 },{ name:"Job",testament:"Old",era:3,order:18 },
  { name:"Psalms",testament:"Old",era:3,order:19 },{ name:"Proverbs",testament:"Old",era:3,order:20 },
  { name:"Ecclesiastes",testament:"Old",era:3,order:21 },{ name:"Song of Solomon",testament:"Old",era:3,order:22 },
  { name:"Isaiah",testament:"Old",era:4,order:23 },{ name:"Jeremiah",testament:"Old",era:4,order:24 },
  { name:"Lamentations",testament:"Old",era:4,order:25 },{ name:"Ezekiel",testament:"Old",era:4,order:26 },
  { name:"Daniel",testament:"Old",era:4,order:27 },{ name:"Hosea",testament:"Old",era:4,order:28 },
  { name:"Joel",testament:"Old",era:4,order:29 },{ name:"Amos",testament:"Old",era:4,order:30 },
  { name:"Obadiah",testament:"Old",era:4,order:31 },{ name:"Jonah",testament:"Old",era:4,order:32 },
  { name:"Micah",testament:"Old",era:4,order:33 },{ name:"Nahum",testament:"Old",era:4,order:34 },
  { name:"Habakkuk",testament:"Old",era:4,order:35 },{ name:"Zephaniah",testament:"Old",era:4,order:36 },
  { name:"Haggai",testament:"Old",era:4,order:37 },{ name:"Zechariah",testament:"Old",era:4,order:38 },
  { name:"Malachi",testament:"Old",era:4,order:39 },{ name:"Matthew",testament:"New",era:5,order:40 },
  { name:"Mark",testament:"New",era:5,order:41 },{ name:"Luke",testament:"New",era:5,order:42 },
  { name:"John",testament:"New",era:5,order:43 },{ name:"Acts",testament:"New",era:6,order:44 },
  { name:"Romans",testament:"New",era:6,order:45 },{ name:"1 Corinthians",testament:"New",era:6,order:46 },
  { name:"2 Corinthians",testament:"New",era:6,order:47 },{ name:"Galatians",testament:"New",era:6,order:48 },
  { name:"Ephesians",testament:"New",era:6,order:49 },{ name:"Philippians",testament:"New",era:6,order:50 },
  { name:"Colossians",testament:"New",era:6,order:51 },{ name:"1 Thessalonians",testament:"New",era:6,order:52 },
  { name:"2 Thessalonians",testament:"New",era:6,order:53 },{ name:"1 Timothy",testament:"New",era:6,order:54 },
  { name:"2 Timothy",testament:"New",era:6,order:55 },{ name:"Titus",testament:"New",era:6,order:56 },
  { name:"Philemon",testament:"New",era:6,order:57 },{ name:"Hebrews",testament:"New",era:6,order:58 },
  { name:"James",testament:"New",era:6,order:59 },{ name:"1 Peter",testament:"New",era:6,order:60 },
  { name:"2 Peter",testament:"New",era:6,order:61 },{ name:"1 John",testament:"New",era:6,order:62 },
  { name:"2 John",testament:"New",era:6,order:63 },{ name:"3 John",testament:"New",era:6,order:64 },
  { name:"Jude",testament:"New",era:6,order:65 },{ name:"Revelation",testament:"New",era:7,order:66 }
];

/** Relationship pairs — used for "X was the ___ of whom?" style questions. */
const RELATIONSHIPS = [
  { subject:"Isaac", relation:"son", object:"Abraham", era:1 },
  { subject:"Jacob", relation:"son", object:"Isaac", era:1 },
  { subject:"Esau", relation:"twin brother", object:"Jacob", era:1 },
  { subject:"Joseph", relation:"son", object:"Jacob", era:1 },
  { subject:"Benjamin", relation:"youngest son", object:"Jacob", era:1 },
  { subject:"Sarah", relation:"wife", object:"Abraham", era:1 },
  { subject:"Rebekah", relation:"wife", object:"Isaac", era:1 },
  { subject:"Rachel", relation:"favored wife", object:"Jacob", era:1 },
  { subject:"Lot", relation:"nephew", object:"Abraham", era:1 },
  { subject:"Aaron", relation:"brother", object:"Moses", era:2 },
  { subject:"Miriam", relation:"sister", object:"Moses", era:2 },
  { subject:"Joshua", relation:"successor", object:"Moses", era:2 },
  { subject:"Eleazar", relation:"son", object:"Aaron", era:2 },
  { subject:"Jethro", relation:"father-in-law", object:"Moses", era:2 },
  { subject:"Caleb", relation:"fellow faithful spy alongside", object:"Joshua", era:2 },
  { subject:"Jonathan", relation:"loyal friend", object:"David", era:3 },
  { subject:"Solomon", relation:"son", object:"David", era:3 },
  { subject:"Absalom", relation:"rebellious son", object:"David", era:3 },
  { subject:"Bathsheba", relation:"wife", object:"David", era:3 },
  { subject:"Michal", relation:"first wife", object:"David", era:3 },
  { subject:"Rehoboam", relation:"son and successor", object:"Solomon", era:3 },
  { subject:"Joash", relation:"son", object:"Ahaziah", era:3 },
  { subject:"Naomi", relation:"mother-in-law", object:"Ruth", era:3 },
  { subject:"Boaz", relation:"kinsman-redeemer", object:"Ruth", era:3 },
  { subject:"Elisha", relation:"successor", object:"Elijah", era:4 },
  { subject:"Baruch", relation:"scribe", object:"Jeremiah", era:4 },
  { subject:"Gehazi", relation:"servant", object:"Elisha", era:4 },
  { subject:"Shadrach, Meshach, and Abednego", relation:"faithful companions", object:"Daniel", era:4 },
  { subject:"Mordecai", relation:"cousin and guardian", object:"Esther", era:3 },
  { subject:"John the Baptist", relation:"forerunner", object:"Jesus", era:5 },
  { subject:"Elizabeth", relation:"mother", object:"John the Baptist", era:5 },
  { subject:"Mary", relation:"mother", object:"Jesus", era:5 },
  { subject:"Joseph", relation:"earthly father", object:"Jesus", era:5 },
  { subject:"Peter", relation:"leading disciple", object:"Jesus", era:5 },
  { subject:"Andrew", relation:"brother", object:"Peter", era:5 },
  { subject:"James", relation:"brother", object:"John", era:5 },
  { subject:"Martha", relation:"sister", object:"Mary of Bethany", era:5 },
  { subject:"Lazarus", relation:"brother", object:"Mary of Bethany", era:5 },
  { subject:"Timothy", relation:"disciple", object:"Paul", era:6 },
  { subject:"Titus", relation:"companion", object:"Paul", era:6 },
  { subject:"Silas", relation:"companion", object:"Paul", era:6 },
  { subject:"Barnabas", relation:"missionary partner", object:"Paul", era:6 },
  { subject:"Luke", relation:"physician and traveling companion", object:"Paul", era:6 },
  { subject:"Priscilla and Aquila", relation:"tentmaking friends", object:"Paul", era:6 },
  { subject:"John Mark", relation:"cousin", object:"Barnabas", era:6 }
];

/** Kings of the united and divided kingdoms. */
const KINGS = [
  { name:"Saul", kingdom:"United Kingdom", order:1, era:3, goodKing:false },
  { name:"David", kingdom:"United Kingdom", order:2, era:3, goodKing:true },
  { name:"Solomon", kingdom:"United Kingdom", order:3, era:3, goodKing:true },
  { name:"Rehoboam", kingdom:"Judah", order:1, era:3, goodKing:false },
  { name:"Abijah", kingdom:"Judah", order:2, era:3, goodKing:null },
  { name:"Asa", kingdom:"Judah", order:3, era:3, goodKing:true },
  { name:"Jehoshaphat", kingdom:"Judah", order:4, era:3, goodKing:true },
  { name:"Jehoram", kingdom:"Judah", order:5, era:4, goodKing:false },
  { name:"Ahaziah of Judah", kingdom:"Judah", order:6, era:4, goodKing:false },
  { name:"Joash of Judah", kingdom:"Judah", order:7, era:4, goodKing:true },
  { name:"Amaziah", kingdom:"Judah", order:8, era:4, goodKing:null },
  { name:"Uzziah", kingdom:"Judah", order:9, era:4, goodKing:true },
  { name:"Jotham", kingdom:"Judah", order:10, era:4, goodKing:true },
  { name:"Ahaz", kingdom:"Judah", order:11, era:4, goodKing:false },
  { name:"Hezekiah", kingdom:"Judah", order:12, era:4, goodKing:true },
  { name:"Manasseh", kingdom:"Judah", order:13, era:4, goodKing:false },
  { name:"Josiah", kingdom:"Judah", order:14, era:4, goodKing:true },
  { name:"Jehoiakim", kingdom:"Judah", order:15, era:4, goodKing:false },
  { name:"Zedekiah", kingdom:"Judah", order:16, era:4, goodKing:false },
  { name:"Jeroboam I", kingdom:"Israel", order:1, era:3, goodKing:false },
  { name:"Nadab", kingdom:"Israel", order:2, era:3, goodKing:false },
  { name:"Baasha", kingdom:"Israel", order:3, era:3, goodKing:false },
  { name:"Omri", kingdom:"Israel", order:4, era:4, goodKing:false },
  { name:"Ahab", kingdom:"Israel", order:5, era:4, goodKing:false },
  { name:"Jehu", kingdom:"Israel", order:6, era:4, goodKing:null },
  { name:"Jeroboam II", kingdom:"Israel", order:7, era:4, goodKing:false },
  { name:"Hoshea", kingdom:"Israel", order:8, era:4, goodKing:false }
];

/** Prophets across both testaments. */
const PROPHETS = [
  { name:"Samuel", era:3, type:"non-writing", note:"anointed both Saul and David as king" },
  { name:"Nathan", era:3, type:"non-writing", note:"confronted David after his sin with Bathsheba" },
  { name:"Elijah", era:4, type:"non-writing", note:"challenged the prophets of Baal on Mount Carmel" },
  { name:"Elisha", era:4, type:"non-writing", note:"received a double portion of Elijah's spirit" },
  { name:"Isaiah", era:4, type:"major", note:"prophesied the coming of a child called Immanuel" },
  { name:"Jeremiah", era:4, type:"major", note:"known as 'the weeping prophet'" },
  { name:"Ezekiel", era:4, type:"major", note:"saw a vision of a valley of dry bones" },
  { name:"Daniel", era:4, type:"major", note:"survived a night in a den of lions" },
  { name:"Hosea", era:4, type:"minor", note:"married an unfaithful woman as a living parable" },
  { name:"Joel", era:4, type:"minor", note:"prophesied the outpouring of God's Spirit on all people" },
  { name:"Amos", era:4, type:"minor", note:"was a shepherd who preached against social injustice" },
  { name:"Obadiah", era:4, type:"minor", note:"wrote the shortest book in the Old Testament" },
  { name:"Jonah", era:4, type:"minor", note:"was swallowed by a great fish before reaching Nineveh" },
  { name:"Micah", era:4, type:"minor", note:"foretold that the Messiah would be born in Bethlehem" },
  { name:"Nahum", era:4, type:"minor", note:"prophesied the fall of Nineveh" },
  { name:"Habakkuk", era:4, type:"minor", note:"questioned God about the presence of injustice" },
  { name:"Zephaniah", era:4, type:"minor", note:"warned of the coming 'day of the Lord'" },
  { name:"Haggai", era:4, type:"minor", note:"urged the exiles to rebuild the temple" },
  { name:"Zechariah", era:4, type:"minor", note:"saw a series of visions about Jerusalem's future" },
  { name:"Malachi", era:4, type:"minor", note:"is the final book of the Old Testament" },
  { name:"John the Baptist", era:5, type:"non-writing", note:"prepared the way for Jesus in the wilderness" },
  { name:"Agabus", era:6, type:"non-writing", note:"predicted a famine and Paul's arrest in Jerusalem" }
];

/** Miracles — descriptor, performer, and source book. */
const MIRACLES = [
  { desc:"Parting the Red Sea", performer:"Moses", era:2, book:"Exodus" },
  { desc:"Bringing water from a rock at Horeb", performer:"Moses", era:2, book:"Exodus" },
  { desc:"Manna appearing each morning in the wilderness", performer:"God, through Moses", era:2, book:"Exodus" },
  { desc:"The sun standing still over Gibeon", performer:"Joshua", era:3, book:"Joshua" },
  { desc:"The walls of Jericho collapsing", performer:"Joshua", era:3, book:"Joshua" },
  { desc:"Fire from heaven consuming a water-soaked altar", performer:"Elijah", era:4, book:"1 Kings" },
  { desc:"Being fed by ravens beside the brook Cherith", performer:"Elijah", era:4, book:"1 Kings" },
  { desc:"Raising the widow's son at Zarephath", performer:"Elijah", era:4, book:"1 Kings" },
  { desc:"Multiplying a widow's jar of oil", performer:"Elisha", era:4, book:"2 Kings" },
  { desc:"Raising the Shunammite woman's son", performer:"Elisha", era:4, book:"2 Kings" },
  { desc:"Healing Naaman's leprosy in the Jordan", performer:"Elisha", era:4, book:"2 Kings" },
  { desc:"Surviving unharmed in a den of lions", performer:"Daniel", era:4, book:"Daniel" },
  { desc:"Walking unburned through a fiery furnace", performer:"Shadrach, Meshach, and Abednego", era:4, book:"Daniel" },
  { desc:"Turning water into wine at a wedding in Cana", performer:"Jesus", era:5, book:"John" },
  { desc:"Feeding five thousand with five loaves and two fish", performer:"Jesus", era:5, book:"Matthew" },
  { desc:"Walking on the surface of the Sea of Galilee", performer:"Jesus", era:5, book:"Matthew" },
  { desc:"Calming a storm with a word", performer:"Jesus", era:5, book:"Mark" },
  { desc:"Raising Lazarus after four days in the tomb", performer:"Jesus", era:5, book:"John" },
  { desc:"Healing a man who had been blind from birth", performer:"Jesus", era:5, book:"John" },
  { desc:"Cleansing ten men of leprosy", performer:"Jesus", era:5, book:"Luke" },
  { desc:"Healing a paralyzed man lowered through a roof", performer:"Jesus", era:5, book:"Mark" },
  { desc:"Rising from the dead on the third day", performer:"Jesus", era:5, book:"Matthew" },
  { desc:"Healing a lame beggar at the temple gate", performer:"Peter", era:6, book:"Acts" },
  { desc:"Being freed from prison by an angel at night", performer:"Peter", era:6, book:"Acts" },
  { desc:"Surviving a venomous viper bite unharmed on Malta", performer:"Paul", era:6, book:"Acts" },
  { desc:"Raising Eutychus after he fell from a window", performer:"Paul", era:6, book:"Acts" }
];

/** Parables — teacher, book, and the main lesson each one illustrates. */
const PARABLES = [
  { title:"The Sower", lesson:"how people receive God's word differently", book:"Matthew" },
  { title:"The Mustard Seed", lesson:"the surprising growth of God's kingdom from small beginnings", book:"Matthew" },
  { title:"The Wheat and the Tares", lesson:"good and evil coexisting until the final judgment", book:"Matthew" },
  { title:"The Lost Sheep", lesson:"God's pursuit of the one who strays", book:"Luke" },
  { title:"The Prodigal Son", lesson:"a father's forgiveness and joy over a repentant child", book:"Luke" },
  { title:"The Good Samaritan", lesson:"loving your neighbor, even an unexpected one", book:"Luke" },
  { title:"The Talents", lesson:"faithfully using what God entrusts to us", book:"Matthew" },
  { title:"The Wise and Foolish Builders", lesson:"building a life on obedience, not just hearing", book:"Matthew" },
  { title:"The Pharisee and the Tax Collector", lesson:"humility in prayer over self-righteousness", book:"Luke" },
  { title:"The Unforgiving Servant", lesson:"forgiving others as we ourselves have been forgiven", book:"Matthew" },
  { title:"The Ten Virgins", lesson:"staying spiritually ready for Christ's return", book:"Matthew" },
  { title:"The Rich Fool", lesson:"the folly of hoarding wealth instead of being rich toward God", book:"Luke" },
  { title:"The Workers in the Vineyard", lesson:"God's generosity, which is not bound by human fairness", book:"Matthew" },
  { title:"The Persistent Widow", lesson:"persevering in prayer without giving up", book:"Luke" },
  { title:"The Rich Man and Lazarus", lesson:"the reversal of fortunes between this life and the next", book:"Luke" }
];

/** The Twelve, plus Matthias and Paul — a short defining fact for each. */
const APOSTLES = [
  { name:"Peter", fact:"denied knowing Jesus three times before the rooster crowed" },
  { name:"Andrew", fact:"was Peter's brother and one of the first disciples called" },
  { name:"James, son of Zebedee", fact:"was the first of the Twelve to be martyred" },
  { name:"John", fact:"is traditionally called 'the disciple whom Jesus loved'" },
  { name:"Philip", fact:"brought Nathanael to come and see Jesus" },
  { name:"Bartholomew", fact:"is widely identified with Nathanael" },
  { name:"Thomas", fact:"doubted the resurrection until he touched Jesus' wounds" },
  { name:"Matthew", fact:"was a tax collector before Jesus called him" },
  { name:"James, son of Alphaeus", fact:"is sometimes called 'James the Less'" },
  { name:"Thaddaeus", fact:"is also known as Judas, son of James" },
  { name:"Simon the Zealot", fact:"belonged to a movement opposed to Roman rule" },
  { name:"Judas Iscariot", fact:"betrayed Jesus for thirty pieces of silver" },
  { name:"Matthias", fact:"was chosen by lot to replace Judas Iscariot" },
  { name:"Paul", fact:"was formerly a persecutor of the church named Saul" }
];

/** Notable places tied to a defining event. */
const PLACES = [
  { name:"Eden", event:"where the first humans lived before the Fall", era:1 },
  { name:"Ararat", event:"where the ark came to rest after the Flood", era:1 },
  { name:"Babel", event:"where a tower was built and languages were confused", era:1 },
  { name:"Ur", event:"Abraham's original hometown before he set out in faith", era:1 },
  { name:"Goshen", event:"where the Israelites settled during their time in Egypt", era:2 },
  { name:"Mount Sinai", event:"where Moses received the Ten Commandments", era:2 },
  { name:"Jericho", event:"the first city conquered after entering the promised land", era:3 },
  { name:"Shiloh", event:"where the tabernacle rested for generations", era:3 },
  { name:"Jerusalem", event:"the city David made his capital", era:3 },
  { name:"Bethlehem", event:"the birthplace of both David and Jesus", era:3 },
  { name:"Samaria", event:"the capital of the northern kingdom of Israel", era:4 },
  { name:"Babylon", event:"where the southern kingdom was carried into exile", era:4 },
  { name:"Nineveh", event:"the city Jonah was sent to warn", era:4 },
  { name:"Nazareth", event:"the town where Jesus grew up", era:5 },
  { name:"Capernaum", event:"Jesus' home base for much of His ministry", era:5 },
  { name:"Golgotha", event:"the place where Jesus was crucified", era:5 },
  { name:"Antioch", event:"where believers were first called Christians", era:6 },
  { name:"Damascus", event:"where Saul encountered Jesus and was converted", era:6 },
  { name:"Corinth", event:"a city Paul wrote two New Testament letters to", era:6 },
  { name:"Ephesus", event:"a major city Paul ministered in for over two years", era:6 },
  { name:"Patmos", event:"the island where John received the vision of Revelation", era:7 }
];

/** Short, well-known KJV verse fragments (public domain) tagged by book. */
const VERSE_FRAGMENTS = [
  { frag:"In the beginning God created the heaven and the earth.", book:"Genesis" },
  { frag:"Thou shalt have no other gods before me.", book:"Exodus" },
  { frag:"The Lord is my shepherd; I shall not want.", book:"Psalms" },
  { frag:"Trust in the Lord with all thine heart.", book:"Proverbs" },
  { frag:"For unto us a child is born, unto us a son is given.", book:"Isaiah" },
  { frag:"They that wait upon the Lord shall renew their strength.", book:"Isaiah" },
  { frag:"For I know the thoughts that I think toward you, saith the Lord.", book:"Jeremiah" },
  { frag:"I will pour out my spirit upon all flesh.", book:"Joel" },
  { frag:"Ye are the light of the world.", book:"Matthew" },
  { frag:"Go ye therefore, and teach all nations.", book:"Matthew" },
  { frag:"Thou shalt love the Lord thy God with all thy heart.", book:"Mark" },
  { frag:"For unto you is born this day a Saviour.", book:"Luke" },
  { frag:"In the beginning was the Word.", book:"John" },
  { frag:"For God so loved the world.", book:"John" },
  { frag:"Ye shall receive power, after the Holy Ghost is come upon you.", book:"Acts" },
  { frag:"All things work together for good to them that love God.", book:"Romans" },
  { frag:"Charity suffereth long, and is kind.", book:"1 Corinthians" },
  { frag:"The fruit of the Spirit is love, joy, peace.", book:"Galatians" },
  { frag:"Put on the whole armour of God.", book:"Ephesians" },
  { frag:"I can do all things through Christ which strengtheneth me.", book:"Philippians" },
  { frag:"Now faith is the substance of things hoped for.", book:"Hebrews" },
  { frag:"Count it all joy when ye fall into divers temptations.", book:"James" },
  { frag:"God shall wipe away all tears from their eyes.", book:"Revelation" }
];

/** Key milestone events per era, used both for Stronghold ordering puzzles
 *  and for the narrative chapter-transition lines. */
const ERA_MILESTONES = [
  { event:"Creation", era:1, order:1 },{ event:"The Fall", era:1, order:2 },
  { event:"The Flood", era:1, order:3 },{ event:"Tower of Babel", era:1, order:4 },
  { event:"Call of Abraham", era:1, order:5 },
  { event:"Plagues of Egypt", era:2, order:1 },{ event:"Crossing the Red Sea", era:2, order:2 },
  { event:"Mount Sinai & the Law", era:2, order:3 },{ event:"Golden Calf", era:2, order:4 },
  { event:"Forty Years of Wandering", era:2, order:5 },
  { event:"Fall of Jericho", era:3, order:1 },{ event:"Era of the Judges", era:3, order:2 },
  { event:"Saul Crowned King", era:3, order:3 },{ event:"Davidic Kingdom Established", era:3, order:4 },
  { event:"Solomon's Temple Built", era:3, order:5 },{ event:"Kingdom Divides", era:3, order:6 },
  { event:"Elijah on Mount Carmel", era:4, order:1 },{ event:"Assyrian Exile of Israel", era:4, order:2 },
  { event:"Josiah's Reforms", era:4, order:3 },{ event:"Babylonian Exile of Judah", era:4, order:4 },
  { event:"Daniel in the Lions' Den", era:4, order:5 },{ event:"Return and Rebuilding of the Walls", era:4, order:6 },
  { event:"Birth of Jesus", era:5, order:1 },{ event:"John Baptizes Jesus", era:5, order:2 },
  { event:"Ministry in Galilee", era:5, order:3 },{ event:"The Crucifixion", era:5, order:4 },
  { event:"The Resurrection", era:5, order:5 },
  { event:"Pentecost", era:6, order:1 },{ event:"Stephen Martyred", era:6, order:2 },
  { event:"Saul's Conversion", era:6, order:3 },{ event:"Paul's Missionary Journeys", era:6, order:4 },
  { event:"Jerusalem Council", era:6, order:5 },{ event:"Paul Sent to Rome", era:6, order:6 },
  { event:"Letters to the Seven Churches", era:7, order:1 },{ event:"Visions of Heaven", era:7, order:2 },
  { event:"The Beast Defeated", era:7, order:3 },{ event:"New Heaven and New Earth", era:7, order:4 }
];

/** Short narrative vignettes shown as a "chapter transition" before each era. */
const ERA_NARRATIVE = [
  [ "In the beginning, God formed a world and called it good.",
    "But sin entered, and with it, distance from the One who made us.",
    "One family — Abraham's — is chosen to carry hope forward." ],
  [ "Centuries have passed...",
    "Israel cries out beneath Pharaoh's oppression in Egypt.",
    "God raises up Moses to lead His people toward freedom." ],
  [ "Free from bondage, Israel enters a promised land.",
    "Judges rise and fall, then kings — Saul, David, Solomon.",
    "A kingdom is built, and a temple raised to the Lord." ],
  [ "The kingdom divides, and hearts drift from God.",
    "Prophets thunder warnings that few are willing to hear.",
    "Exile comes — yet even in Babylon, hope is not extinguished." ],
  [ "In the fullness of time, a child is born in Bethlehem.",
    "He teaches, heals, and calls the lost to follow Him.",
    "The Light of the World has come to renew every mind." ],
  [ "The tomb is empty, and a promised Spirit falls like fire.",
    "The good news spreads from Jerusalem to the ends of the earth.",
    "Ordinary believers carry an unstoppable message forward." ],
  [ "John, exiled on Patmos, is given a vision beyond time.",
    "Darkness makes its final stand against the Light.",
    "And in the end, every tear is wiped away." ]
];