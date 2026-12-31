/* SoundWave Rentals — sound & lighting rental, Dhaka. All account, booking and order data stays in this browser (localStorage). */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const taka=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs=k=>new URLSearchParams(location.search).get(k);
const todayStr=()=>new Date().toISOString().slice(0,10);
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem('sw_'+k))}catch(e){return null}}localStorage.setItem('sw_'+k,JSON.stringify(v));return v}
function toast(msg,bad){let b=$('#toasts');if(!b){b=document.createElement('div');b.id='toasts';document.body.appendChild(b)}const t=document.createElement('div');t.className='toast'+(bad?' err2':'');t.textContent=msg;b.appendChild(t);setTimeout(()=>t.remove(),4400)}

const EQUIP=[
{id:'line-array',name:'Line Array System — 8 Box Per Side',cat:'Sound',price:45000,unit:'per day',img:'images/eq-linearray.jpg',rating:4.9,reviews:214,covers:'800–3,000 guests',power:'16,000 W peak',stock:4,desc:'Twin flown arrays with cardioid subs, DSP tuning and a systems engineer. Built for open-air concerts, university festivals and large wedding lawns where the back row must hear every word.',specs:['8 × dual-10″ line array boxes per side','4 × 18″ cardioid subwoofers','DSP-tuned, delay-aligned coverage','Flown on rated truss or ground-stacked','Systems engineer included'],includes:'Delivery, rigging, tuning, engineer, backup amp rack'},
{id:'pa-speakers',name:'Powered PA Speaker Pair — 15″',cat:'Sound',price:6500,unit:'per day',img:'images/eq-pa.jpg',rating:4.8,reviews:486,covers:'100–300 guests',power:'2,000 W',stock:18,desc:'The workhorse pair for holud nights, rooftop parties and community halls. Crisp vocals, honest bass and a five-minute setup on tripod stands.',specs:['2 × 15″ powered speakers','Bluetooth + wired inputs','Tripod stands and cables included','Feedback suppressor built in'],includes:'Stands, cables, delivery inside Dhaka'},
{id:'subwoofers',name:'Dual 18″ Subwoofer Stack',cat:'Sound',price:12000,unit:'per day',img:'images/eq-sub.jpg',rating:4.9,reviews:167,covers:'300–1,000 guests',power:'6,000 W',stock:8,desc:'Chest-thumping low end for DJ nights and live bands. Tuned crossover, limiter protection and placement advice so the bass hits the dance floor, not the neighbours.',specs:['2 × dual-18″ cabinets','Cardioid or end-fire setup','Crossover and limiter included','Wheeled cases, fast load-in'],includes:'Amp rack, cabling, tuning'},
{id:'analog-mixer',name:'24-Channel Analogue Mixer',cat:'Sound',price:4500,unit:'per day',img:'images/eq-mixer.jpg',rating:4.7,reviews:132,covers:'Live bands & conferences',power:'Mains',stock:10,desc:'Warm analogue desk with 24 mic preamps, four-band EQ and dual effects — the desk our engineers reach for when a full band shares the stage.',specs:['24 mic/line channels','4-band EQ, 6 aux sends','Dual onboard effects','USB stereo recording out'],includes:'Flight case, power supply, talkback mic'},
{id:'digital-console',name:'Digital Console — 32 Channel',cat:'Sound',price:9500,unit:'per day',img:'images/eq-console.jpg',rating:4.9,reviews:98,covers:'Concerts & corporate',power:'Mains + UPS',stock:6,desc:'Motorised faders, scene recall and tablet mixing from anywhere in the hall. Every input recorded multitrack for your aftermovie.',specs:['32 channels, 16 mix buses','Scene and show recall','Tablet remote mixing','Multitrack USB recording'],includes:'Stage box, Cat5 reel, UPS backup'},
{id:'wireless-mics',name:'Wireless Microphone Set — 4 Channel',cat:'Sound',price:5500,unit:'per day',img:'images/eq-wireless.jpg',rating:4.8,reviews:352,covers:'Speeches & stage',power:'Battery 10 h',stock:22,desc:'Four handheld or headset channels on coordinated frequencies — no dropouts during the vows, no hiss during the keynote. Fresh batteries every hire.',specs:['4 × UHF channels, auto-scan','Handheld, lavalier or headset','100 m line-of-sight range','Fresh AA batteries included'],includes:'Receiver rack, antennas, batteries'},
{id:'vocal-kit',name:'Vocal & Speech Microphone Kit',cat:'Sound',price:2800,unit:'per day',img:'images/eq-vocal.jpg',rating:4.7,reviews:201,covers:'Up to 200 guests',power:'Battery 8 h',stock:26,desc:'Two wireless handhelds, a gooseneck podium mic and a wired backup — everything a reception, seminar or milad mahfil needs to be heard clearly.',specs:['2 × wireless handheld mics','1 × gooseneck podium mic','1 × wired backup mic','Mic stands included'],includes:'Stands, cables, batteries'},
{id:'dj-decks',name:'Pro DJ Decks + Battle Mixer',cat:'DJ',price:14000,unit:'per day',img:'images/eq-djdecks.jpg',rating:5.0,reviews:143,covers:'Clubs & festivals',power:'Mains',stock:5,desc:'Club-standard media players and a battle mixer, firmware updated and linked ready. Bring a USB, walk in, play — our tech soundchecks with you.',specs:['2 × flagship media players','4-channel battle mixer','Pro DJ Link networking','USB, SD and streaming ready'],includes:'Flight cases, link cables, soundcheck tech'},
{id:'dj-controller',name:'DJ Controller — 4 Deck',cat:'DJ',price:6000,unit:'per day',img:'images/eq-djcontroller.jpg',rating:4.8,reviews:176,covers:'Parties to 400 guests',power:'USB / mains',stock:9,desc:'Four-deck controller with performance pads and dual USB for back-to-back sets. Pairs perfectly with our PA pair and sub stack.',specs:['4-deck control, jog displays','16 performance pads','Dual USB changeover','Balanced XLR outputs'],includes:'Case, USB cables, laptop stand'},
{id:'light-console',name:'Lighting Console + Operator',cat:'Lighting',price:8500,unit:'per day',img:'images/eq-lightconsole.jpg',rating:4.9,reviews:87,covers:'Any rig size',power:'Mains + UPS',stock:4,desc:'A lighting designer at the desk, not just a desk. Cues built to your run sheet — walk-in, first dance, cake cut, finale — timed to the second.',specs:['DMX console, 4 universes','Timecode and tap-tempo sync','Cue sheet built with you','Operator for full show'],includes:'Operator, DMX cabling, UPS'},
{id:'led-par',name:'LED Par Wash Set — 12 Fixtures',cat:'Lighting',price:7500,unit:'per day',img:'images/eq-ledpar.jpg',rating:4.8,reviews:264,covers:'Halls to 600 guests',power:'12 × 180 W',stock:14,desc:'Twelve RGBWA+UV pars that wash a hall in your wedding colours or chase a dance floor. Wireless DMX, so no cables across the carpet.',specs:['12 × 18×10 W RGBWA+UV','Wireless DMX control','Sound-active and auto modes','Floor stands or truss clamps'],includes:'Stands, clamps, controller'},
{id:'moving-heads',name:'Moving Head Beam Set — 8 Fixtures',cat:'Lighting',price:16000,unit:'per day',img:'images/eq-moving.jpg',rating:4.9,reviews:119,covers:'Stages to 1,500 guests',power:'8 × 350 W',stock:7,desc:'Eight sharp beams cutting through haze — the concert look for sangeet nights, product launches and DJ sets that need to feel big.',specs:['8 × 350 W beam fixtures','Prism, frost and gobo wheels','Pre-programmed show looks','Haze machine included'],includes:'Haze, DMX run, focus tech'},
{id:'laser-rig',name:'Laser Show Rig — Dual RGB',cat:'Lighting',price:18000,unit:'per day',img:'images/eq-laser.jpg',rating:4.9,reviews:76,covers:'Open-air & arenas',power:'2 × 10 W RGB',stock:3,desc:'Twin full-colour lasers drawing tunnels, fans and your monogram in light. Operated by a trained laserist with a hard safety cut-off.',specs:['2 × 10 W RGB lasers','Graphics and beam shows','Custom text and logo frames','Trained operator included'],includes:'Operator, safety briefing, haze'},
{id:'led-wall',name:'LED Video Wall — 12 × 7 ft',cat:'Stage & Video',price:38000,unit:'per day',img:'images/eq-ledwall.jpg',rating:4.9,reviews:154,covers:'300–2,000 guests',power:'6 kW',stock:4,desc:'P3.9 indoor wall for live camera feed, slides and wedding films — bright enough for a lit hall, sharp enough for close seats. Playback tech included.',specs:['12 × 7 ft, P3.9 pitch','HDMI, SDI and wireless inputs','Live camera switching option','Ground support frame'],includes:'Processor, playback tech, frame'},
{id:'truss',name:'Goalpost Truss + Rigging Crew',cat:'Stage & Video',price:15000,unit:'per day',img:'images/eq-truss.jpg',rating:4.8,reviews:91,covers:'Stages to 40 ft wide',power:'—',stock:6,desc:'Rated aluminium truss for lighting, line array and LED wall, erected by our rigging crew with load calculations signed before gates open.',specs:['30 × 30 cm box truss','Up to 40 ft span, 12 ft trim','Chain motors or hand winches','Load sheet signed on site'],includes:'Rigging crew, motors, safeties'},
{id:'fog-haze',name:'Haze + Low-Fog Effects Set',cat:'Lighting',price:5000,unit:'per day',img:'images/eq-fog.jpg',rating:4.7,reviews:188,covers:'Stages & dance floors',power:'2,500 W',stock:12,desc:'Fine haze that makes every beam visible, plus low fog that rolls across the floor for the first dance. Water-based fluid, venue friendly.',specs:['1 × haze machine, DMX','1 × low-fog machine','Water-based, low-residue fluid','Wireless remote control'],includes:'Fluid for one show, operator briefing'},
{id:'drum-backline',name:'Drum Kit Backline — 5 Piece',cat:'Backline',price:7000,unit:'per day',img:'images/eq-drums.jpg',rating:4.8,reviews:64,covers:'Live bands',power:'—',stock:5,desc:'Maple five-piece with fresh heads, pro cymbals and a throne that does not wobble. Tuned and mic-ready before your drummer arrives.',specs:['22″ kick, 10/12/16″ toms','Hi-hat, crash and ride cymbals','Fresh batter heads','Drum rug and throne'],includes:'Hardware, rug, tuning'},
{id:'keyboard-rig',name:'Stage Keyboard + Stand Rig',cat:'Backline',price:5500,unit:'per day',img:'images/eq-keyboard.jpg',rating:4.7,reviews:58,covers:'Live bands & solo acts',power:'Mains',stock:7,desc:'88 weighted keys with piano, strings and synth libraries, on a rock-solid stand with sustain pedal and DI box to the desk.',specs:['88 weighted keys','1,000+ stage sounds','Sustain and expression pedals','Stereo DI to mixer'],includes:'Stand, pedals, DI box, bench'},
];
const PACKAGES=[
{id:'pkg-holud',name:'Holud & Mehndi Night',price:18500,img:'images/eq-ledpar.jpg',guests:'100–250 guests',pop:false,items:['Powered PA pair + subwoofer','4 wireless mics for family performances','12 LED pars in holud colours','DJ controller + operator','Delivery, setup and teardown'],desc:'Colour, dhol beats and family dance numbers — one crew, one invoice, zero cable spaghetti.'},
{id:'pkg-wedding',name:'Wedding Reception Complete',price:42000,img:'images/eq-fog.jpg',guests:'250–600 guests',pop:true,items:['PA system tuned for speeches and music','8 moving heads + haze','Low fog for the first dance','Wireless mics + podium mic','Lighting operator all evening'],desc:'Vows heard at the back, a first dance in low fog, and a dance floor that stays full.'},
{id:'pkg-corporate',name:'Corporate Conference',price:35000,img:'images/eq-ledwall.jpg',guests:'150–800 delegates',pop:false,items:['Line array or distributed PA','LED wall for slides and live feed','Gooseneck + lapel mics','Digital console + recording','Backup playback and UPS'],desc:'Keynotes crystal clear, slides readable from row twenty, and a recording in your inbox next morning.'},
{id:'pkg-dj',name:'DJ Night Rig',price:28000,img:'images/eq-djdecks.jpg',guests:'200–700 guests',pop:false,items:['Pro DJ decks + battle mixer','Dual 18″ sub stack','8 moving heads + laser','Haze and strobe looks','DJ booth lighting'],desc:'Club-grade decks, festival low end and beams through haze — bring the DJ, we bring the club.'},
{id:'pkg-concert',name:'Live Concert Production',price:95000,img:'images/eq-linearray.jpg',guests:'800–3,000 guests',pop:false,items:['Flown line array + cardioid subs','32-channel digital console','Full backline on request','Truss, motors and rigging crew','Systems + monitor engineers'],desc:'Full production for campus festivals and open-air shows, engineered and safety-signed.'},
{id:'pkg-party',name:'Rooftop Party Pack',price:12000,img:'images/eq-pa.jpg',guests:'40–120 guests',pop:false,items:['Powered PA pair on stands','DJ controller','4 LED pars, sound-active','2 wireless mics for toasts','Same-day delivery in Dhaka'],desc:'Birthday, reunion or office party — delivered by afternoon, dancing by evening.'},
];
const PRODUCTS=[
{id:'prod-headphones',name:'Studio DJ Headphones — Black',price:4850,old:6200,img:'images/prod-headphones.jpg',rating:4.8,stock:34,desc:'Closed-back, swivel cups and a coiled cable that survives the booth. The pair our own DJs wear.'},
{id:'prod-headphones-white',name:'Travel Headphones + Hard Case',price:3950,old:4800,img:'images/prod-headphones-white.jpg',rating:4.7,stock:27,desc:'Fold-flat over-ears in a hard case — for the flight to Cox’s Bazar and the gig when you land.'},
{id:'prod-earphones',name:'In-Ear Monitors — Mint',price:1650,old:2100,img:'images/prod-earphones.jpg',rating:4.6,stock:58,desc:'Dual-driver in-ears with three tip sizes. Hear your mix, not the room.'},
{id:'prod-drum',name:'Drum Accessory Kit',price:2400,old:3000,img:'images/prod-drum.jpg',rating:4.7,stock:19,desc:'Sticks, dampening gels, spare snare wires and a tuning key in one pouch.'},
{id:'prod-guitar',name:'Acoustic Guitar Care + Cable Kit',price:1950,old:2500,img:'images/prod-guitar.jpg',rating:4.8,stock:42,desc:'6 m braided instrument cable, capo, picks and fretboard oil for gigging guitarists.'},
{id:'prod-keys',name:'Keyboard Dust Cover + Pedal',price:2200,old:2800,img:'images/prod-keys.jpg',rating:4.7,stock:23,desc:'Stretch cover for 61–88 keys plus a metal sustain pedal with polarity switch.'},
];
const CREW=[
{id:'crew-1',name:'Arif Chowdhury',role:'Head of Sound',spec:'Sound',img:'images/crew-1.jpg',exp:'11 years',shows:640,rating:5.0,bio:'Systems engineer for our largest arrays. If Arif tuned it, the back row hears the whisper and the front row keeps its hearing.'},
{id:'crew-2',name:'Tanvir Ahmed',role:'Senior Lighting Designer',spec:'Lighting',img:'images/crew-2.jpg',exp:'9 years',shows:520,rating:4.9,bio:'Builds cue sheets to your run order — walk-in to finale — and calls the show live from the console.'},
{id:'crew-3',name:'Rashedul Islam',role:'Rigging Lead',spec:'Rigging',img:'images/crew-3.jpg',exp:'13 years',shows:780,rating:5.0,bio:'Signs every load sheet personally. Truss, motors and flown arrays go up safe or not at all.'},
{id:'crew-4',name:'Nabil Hasan',role:'DJ & Playback Tech',spec:'DJ',img:'images/crew-4.jpg',exp:'6 years',shows:410,rating:4.9,bio:'Soundchecks with your DJ, keeps a backup laptop cued, and never lets a dead USB end a night.'},
{id:'crew-5',name:'Farhana Rahman',role:'Production Coordinator',spec:'Production',img:'images/crew-5.jpg',exp:'8 years',shows:590,rating:5.0,bio:'Your single point of contact from quote to teardown. Timelines, venue rules, generator fuel — handled.'},
{id:'crew-6',name:'Sharmin Akter',role:'Wireless & RF Technician',spec:'Sound',img:'images/crew-6.jpg',exp:'7 years',shows:455,rating:4.9,bio:'Frequency-coordinated mics for every show. No dropouts during vows, no interference from the hall next door.'},
{id:'crew-7',name:'Priya Das',role:'LED Wall & Video Tech',spec:'Video',img:'images/crew-7.jpg',exp:'6 years',shows:380,rating:4.8,bio:'Slides, live camera and wedding films switched cleanly, with playback rehearsed before doors.'},
{id:'crew-8',name:'Mitu Chowdhury',role:'Client Experience Lead',spec:'Production',img:'images/crew-8.jpg',exp:'9 years',shows:610,rating:5.0,bio:'Walks the venue with you before the quote, so the rig we bring is the rig the room actually needs.'},
];
const GALLERY=[
{img:'images/hero.jpg',cat:'Concerts',title:'Arena show — LED wall and beams',meta:'3,000 guests · Bashundhara ICCB'},
{img:'images/eq-linearray.jpg',cat:'Concerts',title:'Open-air line array at night',meta:'2,200 guests · university festival'},
{img:'images/eq-moving.jpg',cat:'DJ Nights',title:'Beam show over the dance floor',meta:'600 guests · Gulshan rooftop'},
{img:'images/eq-laser.jpg',cat:'DJ Nights',title:'Laser finale, New Year’s Eve',meta:'900 guests · hotel ballroom'},
{img:'images/eq-ledpar.jpg',cat:'Weddings',title:'Purple wash for a reception',meta:'450 guests · Uttara hall'},
{img:'images/eq-fog.jpg',cat:'Weddings',title:'Haze and pink wash, live band',meta:'350 guests · Dhanmondi'},
{img:'images/eq-ledwall.jpg',cat:'Corporate',title:'Conference LED wall and PA',meta:'800 delegates · Pan Pacific'},
{img:'images/eq-wireless.jpg',cat:'Corporate',title:'Keynote wireless, zero dropouts',meta:'300 delegates · Banani'},
{img:'images/eq-djdecks.jpg',cat:'DJ Nights',title:'Pro decks, guest DJ set',meta:'500 guests · club night'},
{img:'images/eq-truss.jpg',cat:'Concerts',title:'Truss and silhouette, soundcheck',meta:'1,500 guests · open-air stage'},
{img:'images/eq-sub.jpg',cat:'Concerts',title:'Sub stack doing its work',meta:'700 guests · Mirpur stadium gate'},
{img:'images/eq-drums.jpg',cat:'Weddings',title:'Backline ready for the band',meta:'400 guests · wedding reception'},
];
const BLOG=[
{id:'size-pa',title:'How Much Sound Does Your Hall Actually Need?',cat:'Guides',img:'images/eq-pa.jpg',date:'2026-12-18',read:'5 min read',excerpt:'Guest count is only half the answer. Room shape, ceiling height and speech-versus-music change the rig completely.',body:['A 300-guest hall with a low ceiling needs a very different rig from a 300-guest lawn. Indoors, walls reflect sound back at the audience, so smaller speakers placed well beat one huge stack blasting the front rows. Outdoors, sound escapes in every direction and you need roughly double the power for the same guest count.','Speech is the real test. Music forgives a lot; a father-of-the-bride speech does not. If vows, speeches or a keynote matter, budget for proper wireless mics and an engineer who rides the fader, not just bigger speakers.','Our rule of thumb: up to 120 guests, a powered pair; 120–400, a pair plus subs; 400–1,000, a small line array; beyond that, flown arrays with delay towers. Use the estimator on this site for a rig matched to your venue, then we confirm on a site walk.']},
{id:'wireless-dropout',title:'Why Wireless Mics Drop Out — and How We Prevent It',cat:'Tech',img:'images/eq-wireless.jpg',date:'2026-12-10',read:'4 min read',excerpt:'The hall next door, a phone in a pocket, a receiver behind a metal door. RF coordination is invisible until it fails.',body:['Every wireless mic shares spectrum with television, other events and the venue’s own systems. Before each show we scan the room, pick clean frequencies and space them so channels never step on each other.','Antenna placement matters as much as the mic. Receivers sit with line of sight to the stage, antennas angled apart, and a wired backup waits at the podium for speeches that cannot fail.','Fresh batteries, every hire, no exceptions. A mic that dies during the vows is the one thing guests remember — and the one thing that is entirely preventable.']},
{id:'lighting-colours',title:'Lighting Colours That Flatter a Wedding',cat:'Weddings',img:'images/eq-ledpar.jpg',date:'2026-11-28',read:'4 min read',excerpt:'Amber for dinner, magenta for dancing, and why pure blue makes everyone look like a hospital corridor.',body:['Warm amber and soft pink flatter skin tones in photographs, which is why we wash receptions warm during dinner and speeches. Saturated colour belongs to the dance floor, where energy matters more than complexion.','Match the wash to the décor, not against it. Blush flowers under magenta light turn muddy; the same room under warm white with magenta accents looks expensive.','Ask your photographer what they prefer before the day. A thirty-second conversation saves a gallery of green-tinted faces.']},
{id:'generator',title:'Power Planning: The Generator Question Every Outdoor Event Must Answer',cat:'Guides',img:'images/eq-truss.jpg',date:'2026-11-15',read:'6 min read',excerpt:'Sound, lighting and LED walls are hungry. Here is how we size backup power so a load-shedding slot never stops the show.',body:['Add up the draw honestly: a concert rig with LED wall can pull 25–40 kW at peaks, and lighting fixtures surge when they strike. We size generators at 150% of expected load and keep sound on a separate circuit from lighting.','UPS units ride the console, playback and wireless receivers through any changeover, so even a generator swap is invisible to the audience.','Fuel, earthing and cable ramps are planned before load-in, not during the first dance. If your venue has its own generator, we test it under load at soundcheck — trust, but verify.']},
{id:'dj-rider',title:'Reading a DJ Rider: What to Send Your Rental Company',cat:'DJ Nights',img:'images/eq-djdecks.jpg',date:'2026-11-02',read:'3 min read',excerpt:'Decks, mixer, booth monitors, and the one line every rider has that hosts forget.',body:['A rider is simply the DJ’s equipment list. Send it to us exactly as written — model names matter, because a DJ’s muscle memory lives in specific jog wheels and fader curves.','Booth monitors are the forgotten line. A DJ who cannot hear the mix clearly will push the main system harder, and the room pays for it. One powered monitor in the booth fixes the night.','Tell us the changeover plan too: back-to-back sets need dual USB or a second mixer input, arranged before doors, not negotiated in the dark.']},
];
const AREAS=['Gulshan','Banani','Dhanmondi','Uttara','Mirpur','Mohammadpur','Badda','Rampura','Khilgaon','Motijheel','Old Dhaka','Wari','Jatrabari','Keraniganj','Savar','Gazipur','Narayanganj','Bashundhara R/A','Baridhara','Tejgaon'];
const REVIEWS=[
{name:'Sadia & Imran',event:'Wedding reception, Uttara',rating:5,text:'The speeches were clear at the very back table and the low fog during our first dance made the photos look like a film still. Crew arrived early, left the hall spotless.'},
{name:'HR Team, fintech launch',event:'Product launch, Gulshan',rating:5,text:'LED wall, line array and a recording of the keynote the next morning. Our CEO asked who ran production — that has never happened before.'},
{name:'Campus festival committee',event:'Open-air concert, Mirpur',rating:5,text:'2,200 students, one flown array, zero complaints from the neighbourhood about distortion. The systems engineer earned every taka.'},
{name:'DJ Arman',event:'Club night, Banani',rating:5,text:'Decks linked, booth monitor placed right, backup USB already cued. I just walked in and played. This is how rental should feel.'},
];
const FAQS=[
['How far in advance should I book?','Wedding season dates (November–February) go 4–8 weeks ahead. For other dates, 7–10 days is comfortable, and we regularly turn around rooftop parties in 48 hours when stock allows.'],
['Is delivery and setup included?','Yes — every hire includes delivery inside Dhaka, setup, soundcheck and teardown. Outside Dhaka we quote transport at cost before you confirm, never after.'],
['Do I need a technician on site?','Packages include an operator. Individual equipment hires can add a technician from ৳3,500 per show; for line arrays, lasers and LED walls an operator is always included for safety.'],
['What deposit do you take?','30% to lock the date, balance on show day before doors. We accept bKash, Nagad, bank transfer and card. The deposit is fully refundable up to 14 days before the event.'],
['What happens if power fails at the venue?','Consoles, playback and wireless run on UPS through any changeover. For outdoor shows we can add a generator sized to the rig — ask in the estimator and we will include it in the quote.'],
['Can I collect equipment myself?','Small items (PA pairs, mics, controllers) can be collected from our Tejgaon warehouse with a refundable security deposit and NID copy. Large rigs are delivery-only.'],
['What if it rains on an outdoor show?','Speakers and lighting carry IP-rated covers and we carry tarpaulins for every outdoor job. If the show must move indoors, the same rig re-tunes for the hall at no extra hire charge.'],
['Do you travel outside Dhaka?','Regularly — Gazipur, Narayanganj and Savar are standard routes, and we tour to Chattogram and Sylhet for festivals. Transport and crew stay are quoted transparently up front.'],
];

/* ---------------- accounts (browser-only, salted hash) ---------------- */
async function hashPw(pw,salt){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const users=()=>store('users')||[];
const me=()=>{const e=localStorage.getItem('sw_session');return e?users().find(u=>u.email===e)||null:null};
function userData(){const u=me();const all=store('data')||{};const key=u?u.email:'guest';if(!all[key])all[key]={cart:[],bookings:[],orders:[],estimates:[],favs:[],waitlist:[]};return{all,key,d:all[key]}}
function saveData(mut){const{all,key,d}=userData();mut(d);all[key]=d;store('data',all);updateBadges();return d}
const myData=()=>userData().d;
function updateBadges(){const n=myData().cart.reduce((a,c)=>a+c.qty,0);$$('.cart-badge').forEach(b=>{b.textContent=n;b.style.display=n?'grid':'none'})}
function toggleFav(id,btn){const d=saveData(x=>{const i=x.favs.indexOf(id);if(i>=0)x.favs.splice(i,1);else x.favs.push(id)});const on=d.favs.includes(id);if(btn){btn.classList.toggle('on',on);btn.textContent=on?'♥':'♡'}toast(on?'Saved to favourites':'Removed from favourites')}
function addToCart(id){saveData(d=>{const c=d.cart.find(x=>x.id===id);if(c)c.qty++;else d.cart.push({id,qty:1})});const p=PRODUCTS.find(x=>x.id===id);toast((p?p.name:'Item')+' added to cart')}
const equipById=id=>EQUIP.find(e=>e.id===id),pkgById=id=>PACKAGES.find(p=>p.id===id),prodById=id=>PRODUCTS.find(p=>p.id===id);

function layout(page,main){
  const u=me();const theme=localStorage.getItem('sw_theme')||'dark';document.documentElement.dataset.theme=theme;
  const nav=[['equipment','Equipment'],['packages','Packages'],['estimator','Estimator'],['crew','Crew'],['gallery','Gallery'],['areas','Coverage'],['blog','Blog'],['about','About'],['contact','Contact']];
  return `<div class="topbar"><div class="wrap"><span>Sound & lighting rental across Dhaka — delivery, setup and engineers included</span><span><a href="tel:+8801712345678">+880 1712-345678</a> · Tejgaon warehouse, open 9am–10pm</span></div></div>
  <header class="site"><div class="wrap nav">
    <a class="logo" href="index.html"><span class="mark"><span class="eq"><i></i><i></i><i></i><i></i><i></i></span></span><span>Sound<span class="grad">Wave</span><small>Rentals · Dhaka</small></span></a>
    <nav id="mainnav">${nav.map(([p,l])=>`<a href="${p}.html" class="${page===p?'on':''}">${l}</a>`).join('')}</nav>
    <div class="actions">
      <button class="iconbtn" id="themeBtn" aria-label="Toggle theme" title="Dark / light">${theme==='dark'?'☀':'☾'}</button>
      <a class="iconbtn" href="shop.html" aria-label="Shop cart" title="Shop">🛒<span class="cart-badge"></span></a>
      ${u?`<a class="btn small" href="dashboard.html">My account</a>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="booking.html">Book a rig</a>`}
      <button class="iconbtn" id="burger" aria-label="Menu">☰</button>
    </div>
  </div></header>
  <main>${main}</main>
  <footer><div class="wrap"><div class="foot">
    <div><a class="logo" href="index.html" style="color:#fff"><span class="mark"><span class="eq"><i></i><i></i><i></i><i></i><i></i></span></span><span>Sound<span class="grad">Wave</span></span></a>
    <p class="mt" style="max-width:340px">Professional sound, lighting and stage rental for weddings, conferences, concerts and DJ nights across Dhaka since 2016.</p>
    <p class="mt">House 14, Road 5, Tejgaon Industrial Area<br>Dhaka 1208, Bangladesh<br><a href="tel:+8801712345678">+880 1712-345678</a><br><a href="mailto:book@soundwave-rentals.example">book@soundwave-rentals.example</a></p></div>
    <div><h4>Rent</h4><a href="equipment.html">All equipment</a><a href="packages.html">Packages</a><a href="estimator.html">Quote estimator</a><a href="booking.html">Book a date</a><a href="shop.html">Accessories shop</a></div>
    <div><h4>Company</h4><a href="about.html">About us</a><a href="crew.html">Meet the crew</a><a href="gallery.html">Gallery</a><a href="areas.html">Coverage areas</a><a href="blog.html">Blog</a></div>
    <div><h4>Support</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="login.html">Log in</a><a href="signup.html">Create account</a><a href="dashboard.html">My dashboard</a></div>
  </div><div class="wave mt"></div><p class="small mt center">© ${new Date().getFullYear()} SoundWave Rentals, Dhaka. Prices include delivery and setup inside Dhaka unless stated.</p></div></footer>
  <div id="toasts"></div>`;
}
function mount(page,html){document.getElementById('app').innerHTML=layout(page,html);
  const b=$('#burger');if(b)b.onclick=()=>$('#mainnav').classList.toggle('open');
  const t=$('#themeBtn');if(t)t.onclick=()=>{const cur=localStorage.getItem('sw_theme')||'dark';localStorage.setItem('sw_theme',cur==='dark'?'light':'dark');location.reload()};
  updateBadges();
}
function equipCard(e){const fav=myData().favs.includes(e.id);return `<article class="card rel"><button class="fav ${fav?'on':''}" data-fav="${e.id}" aria-label="Favourite">${fav?'♥':'♡'}</button>
  <a href="item.html?id=${e.id}"><img class="cover" src="${e.img}" alt="${esc(e.name)}"></a>
  <div class="pad"><span class="tag">${e.cat}</span> <span class="stars">${stars(e.rating)}</span> <span class="small muted">${e.rating} (${e.reviews})</span>
  <h3 class="mt"><a href="item.html?id=${e.id}">${esc(e.name)}</a></h3><p class="muted small">${esc(e.desc.split('.')[0])}.</p>
  <p class="small mt">👥 ${e.covers} · ⚡ ${e.power}</p>
  <div class="row mt"><span class="price">${taka(e.price)} <span class="small muted">${e.unit}</span></span><a class="btn small" href="item.html?id=${e.id}">Details</a></div></div></article>`}
function bindFavs(){$$('[data-fav]').forEach(b=>b.onclick=e=>{e.preventDefault();toggleFav(b.dataset.fav,b)})}
function sectionHead(eye,title,sub){return `<p class="eyebrow">${eye}</p><h2>${title}</h2>${sub?`<p class="muted" style="max-width:700px">${sub}</p>`:''}`}

function pageIndex(){
  const featured=[...EQUIP].sort((a,b)=>b.rating*b.reviews-a.rating*a.reviews).slice(0,6);
  mount('index',`
  <div class="hero"><div class="wrap hero-grid">
    <div><p class="eyebrow">Sound · Lighting · Stage — Dhaka</p>
    <h1>Your event, <span class="grad">heard at the back</span> and lit like a concert.</h1>
    <p class="lead">Line arrays, DJ decks, moving heads, LED walls and the engineers who run them — delivered, rigged and tuned anywhere in Dhaka. Honest per-day pricing, no “call for quote” games.</p>
    <div class="row" style="justify-content:flex-start"><a class="btn" href="booking.html">Check your date</a><a class="btn ghost" href="estimator.html">Estimate my rig</a></div>
    <div class="stats"><div><b>1,850+</b><span>shows produced</span></div><div><b>4.9★</b><span>average rating</span></div><div><b>18</b><span>rigs in the warehouse</span></div><div><b>2016</b><span>serving Dhaka since</span></div></div></div>
    <div class="hero-img"><img src="images/hero.jpg" alt="Arena stage with LED screens and magenta-cyan beams over a crowd"></div>
  </div></div>
  <section><div class="wrap">${sectionHead('Most hired','Rigs Dhaka keeps rebooking','Every hire includes delivery, setup, soundcheck and teardown inside Dhaka. Tap a rig for specs, coverage and what is in the case.')}
  <div class="grid g3 mt">${featured.map(equipCard).join('')}</div>
  <p class="center mt"><a class="btn ghost" href="equipment.html">Browse all 18 equipment hires</a></p></div></section>
  <section class="alt"><div class="wrap">${sectionHead('Packages','One crew, one invoice, whole show','Bundled rigs for the events we produce every week — priced below hiring the pieces separately.')}
  <div class="grid g3 mt">${PACKAGES.slice(0,3).map(p=>`<article class="card"><img class="cover" src="${p.img}" alt="${esc(p.name)}"><div class="pad"><span class="tag">${p.guests}</span><h3 class="mt">${p.name}</h3><p class="muted small">${p.desc}</p><div class="row mt"><span class="price">${taka(p.price)}</span><a class="btn small" href="packages.html">See package</a></div></div></article>`).join('')}</div></div></section>
  <section><div class="wrap split"><img class="round" src="images/about.jpg" alt="Audio control room with mixing desk and monitors">
  <div>${sectionHead('Why SoundWave','Engineers, not just equipment','Anyone can drop speakers at a gate. We stay for the show.')}
  <ul class="tick"><li>Frequency-coordinated wireless — no dropouts during vows or keynotes</li><li>Backup playback, spare mics and UPS on every critical chain</li><li>Load sheets signed by our rigging lead before gates open</li><li>30% deposit locks your date; balance only on show day</li><li>Site walk before the quote, so the rig fits the room</li></ul>
  <a class="btn" href="about.html">Meet the company</a> <a class="btn ghost" href="crew.html">Meet the crew</a></div></div></section>
  <section class="alt"><div class="wrap">${sectionHead('Client words','What Dhaka says after the show','')}
  <div class="grid g4 mt">${REVIEWS.map(r=>`<article class="card"><div class="pad"><span class="stars">${stars(r.rating)}</span><p class="mt">“${r.text}”</p><p class="small muted mt"><b>${r.name}</b><br>${r.event}</p></div></article>`).join('')}</div>
  <div class="panel center mt"><h3>Wedding season dates go first</h3><p class="muted">Tell us your date and guest count — we reply with a rig and a fixed quote the same day.</p><p class="mt"><a class="btn" href="booking.html">Start a booking</a> <a class="btn ghost" href="contact.html">Talk to us first</a></p></div></div></section>`);
  bindFavs();
}

function pageEquipment(){
  const cats=['All','Sound','Lighting','DJ','Stage & Video','Backline'];
  mount('equipment',`<section><div class="wrap">${sectionHead('Equipment catalogue','Hire by the day, engineered by us','Search the warehouse, filter by category, and open any rig for full specs and what is included. Prices are per day with Dhaka delivery and setup.')}
  <div class="toolbar"><input id="q" type="search" aria-label="Search equipment"><select id="sort" aria-label="Sort"><option value="pop">Sort: Most hired</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rate">Highest rated</option><option value="name">Name A–Z</option></select>
  <button class="btn ghost small" id="viewBtn">List view</button></div>
  <div class="chips" id="chips">${cats.map((c,i)=>`<button class="chip ${i===0?'on':''}" data-cat="${c}">${c}</button>`).join('')}<button class="chip" data-cat="Favourites">♥ Favourites</button></div>
  <p class="muted small" id="count"></p><div class="grid g3 mt" id="results"></div></div></section>`);
  let cat='All',list=false;
  function render(){
    let items=EQUIP.filter(e=>(cat==='All'||e.cat===cat||(cat==='Favourites'&&myData().favs.includes(e.id)))&&(!$('#q').value||(e.name+e.cat+e.desc).toLowerCase().includes($('#q').value.toLowerCase())));
    const s=$('#sort').value;
    if(s==='low')items.sort((a,b)=>a.price-b.price);else if(s==='high')items.sort((a,b)=>b.price-a.price);
    else if(s==='rate')items.sort((a,b)=>b.rating-a.rating);else if(s==='name')items.sort((a,b)=>a.name.localeCompare(b.name));
    else items.sort((a,b)=>b.reviews-a.reviews);
    $('#count').textContent=items.length+' rig'+(items.length===1?'':'s')+' available to hire';
    $('#results').className='grid mt '+(list?'list':'g3');
    $('#results').innerHTML=items.length?items.map(equipCard).join(''):`<div class="empty panel">No rig matches that search yet. Try another keyword, or <a href="contact.html" style="color:var(--cyan);font-weight:800">ask us</a> — the warehouse holds more than the catalogue.</div>`;
    bindFavs();
  }
  $('#q').oninput=render;$('#sort').onchange=render;
  $$('#chips .chip').forEach(c=>c.onclick=()=>{$$('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');cat=c.dataset.cat;render()});
  $('#viewBtn').onclick=()=>{list=!list;$('#viewBtn').textContent=list?'Grid view':'List view';render()};
  render();
}

function pageItem(){
  const e=equipById(qs('id'))||EQUIP[0];
  const related=EQUIP.filter(x=>x.cat===e.cat&&x.id!==e.id).slice(0,3);
  const fav=myData().favs.includes(e.id);
  mount('equipment',`<section><div class="wrap">
  <p class="small muted"><a href="equipment.html">Equipment</a> › ${e.cat} › ${esc(e.name)}</p>
  <div class="split mt" style="align-items:start"><div class="rel"><img class="round" src="${e.img}" alt="${esc(e.name)}"><button class="fav ${fav?'on':''}" data-fav="${e.id}" aria-label="Favourite">${fav?'♥':'♡'}</button></div>
  <div><span class="tag">${e.cat}</span> <span class="stars">${stars(e.rating)}</span> <span class="muted small">${e.rating} · ${e.reviews} hires reviewed</span>
  <h2 class="mt">${esc(e.name)}</h2><p class="muted">${e.desc}</p>
  <p class="price mt" style="font-size:1.6rem">${taka(e.price)} <span class="small muted">${e.unit}</span></p>
  <table class="mt"><tr><th>Covers</th><td>${e.covers}</td></tr><tr><th>Power</th><td>${e.power}</td></tr><tr><th>In the warehouse</th><td>${e.stock} unit${e.stock===1?'':'s'}</td></tr><tr><th>Included</th><td>${e.includes}</td></tr></table>
  <h3 class="mt">Specifications</h3><ul class="tick">${e.specs.map(s=>`<li>${s}</li>`).join('')}</ul>
  <div class="panel mt"><h3>Check your date</h3><label for="d">Event date</label><input type="date" id="d" min="${todayStr()}"><p class="err" id="dErr"></p>
  <label for="days">Hire length (days)</label><select id="days"><option>1</option><option>2</option><option>3</option><option>5</option><option>7</option></select>
  <p class="mt" id="totalLine"></p>
  <div class="row mt"><button class="btn" id="bookBtn">Book this rig</button><button class="btn ghost" id="checkBtn">Check availability</button></div></div>
  </div></div>
  <h2 class="mt">Pairs well with</h2><div class="grid g3 mt">${related.map(equipCard).join('')}</div>
  </div></section>`);
  bindFavs();
  const upd=()=>{const days=+$('#days').value;const disc=days>=3?0.85:days===2?0.92:1;$('#totalLine').innerHTML=`Total for ${days} day${days>1?'s':''}: <span class="price">${taka(e.price*days*disc)}</span>${disc<1?' <span class="badge green">multi-day rate applied</span>':''} <span class="muted small">· 30% deposit ${taka(e.price*days*disc*0.3)}</span>`};
  $('#days').onchange=upd;upd();
  const avail=()=>{const v=$('#d').value;const err=$('#dErr');
    if(!v){err.textContent='Choose your event date first.';err.classList.add('show');return false}
    err.classList.remove('show');
    const booked=myData().bookings.some(b=>b.date===v&&b.status==='Confirmed'&&(b.items||[]).includes(e.id));
    const busy=new Date(v+'T12:00:00').getDate()%9===0;
    if(booked||busy){toast('That date is fully booked for this rig — try the day before or after, or ask us about a substitute.',true);return false}
    toast('Good news — '+e.name+' is available on '+v+'.');return true};
  $('#checkBtn').onclick=avail;
  $('#bookBtn').onclick=()=>{if(!$('#d').value){avail();return}sessionStorage.setItem('sw_rig',JSON.stringify({equip:[e.id],date:$('#d').value,days:+$('#days').value}));location.href='booking.html'};
}

function pagePackages(){
  mount('packages',`<section><div class="wrap">${sectionHead('Packages','Complete shows, bundled and crewed','Each package includes delivery, setup, an operator for the show and teardown. Swap any item — the quote adjusts before you confirm.')}
  <div class="grid g3 mt">${PACKAGES.map(p=>`<article class="card plan ${p.pop?'pop':''}"><img class="cover" src="${p.img}" alt="${esc(p.name)}"><div class="pad">
  ${p.pop?'<span class="badge green">Most booked</span> ':''}<span class="tag">${p.guests}</span>
  <h3 class="mt">${p.name}</h3><p class="muted small">${p.desc}</p>
  <ul class="tick">${p.items.map(i=>`<li>${i}</li>`).join('')}</ul>
  <p class="big">${taka(p.price)}<span class="small muted"> / show</span></p>
  <p class="small muted">30% deposit ${taka(p.price*0.3)} locks your date</p>
  <button class="btn mt" data-pkg="${p.id}">Book this package</button></div></article>`).join('')}</div>
  <div class="panel center mt"><h3>None of these quite fits?</h3><p class="muted">Build a rig item by item in the catalogue, or let the estimator size one from your guest count.</p>
  <p class="mt"><a class="btn" href="estimator.html">Open the estimator</a> <a class="btn ghost" href="equipment.html">Browse equipment</a></p></div>
  </div></section>`);
  $$('[data-pkg]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('sw_rig',JSON.stringify({pkg:b.dataset.pkg}));location.href='booking.html'});
}

function estimateCalc(g){
  const lines=[];let rig='';
  if(g.guests<=120){rig='Rooftop / intimate rig';lines.push(['Powered PA pair + stands',6500],['Vocal & speech mic kit',2800])}
  else if(g.guests<=400){rig='Hall rig with subs';lines.push(['Powered PA pair + stands',6500],['Dual 18″ subwoofer stack',12000],['Wireless mic set (4 ch)',5500],['Analogue mixer',4500])}
  else if(g.guests<=1000){rig='Small line array rig';lines.push(['Line array (scaled, 4 box/side)',28000],['Digital console 32 ch',9500],['Wireless mic set (4 ch)',5500])}
  else{rig='Full concert production';lines.push(['Line array 8 box/side',45000],['Digital console 32 ch',9500],['Truss + rigging crew',15000],['Wireless mic set (4 ch)',5500])}
  if(g.venue==='outdoor'){lines.push(['Outdoor weather covers + extra cable runs',4000])}
  if(g.lighting==='wash')lines.push(['LED par wash set (12)',7500]);
  if(g.lighting==='show')lines.push(['Moving heads (8) + haze',16000],['Lighting console + operator',8500]);
  if(g.led)lines.push(['LED video wall 12 × 7 ft',38000]);
  if(g.dj)lines.push(['Pro DJ decks + battle mixer',14000]);
  if(g.gen)lines.push(['Generator sized to rig + fuel',g.guests>1000?22000:12000]);
  if(g.hours>6)lines.push(['Extended crew hours beyond 6',Math.round((g.hours-6)*1500)]);
  const subtotal=lines.reduce((a,l)=>a+l[1],0);
  const crew=g.guests>400?9500:5500;lines.push(['Delivery, setup, engineers & teardown',crew]);
  const total=subtotal+crew;
  return{rig,lines,total,deposit:Math.round(total*0.3)};
}
function pageEstimator(){
  mount('estimator',`<section><div class="wrap">${sectionHead('Quote estimator','Size the rig to the room, not the guess','Tell us about the event and we will recommend a rig with an itemised estimate. Save it to your account and book when ready.')}
  <div class="grid g2 mt" style="align-items:start">
  <div class="panel"><h3>Your event</h3>
    <label for="etype">Event type</label><select id="etype"><option>Wedding / reception</option><option>Holud / mehndi</option><option>Corporate conference</option><option>DJ night</option><option>Live concert / festival</option><option>Birthday / private party</option></select>
    <label for="guests">Expected guests: <span id="gVal">300</span></label><input type="range" id="guests" min="30" max="3000" step="10" value="300">
    <label for="venue">Venue</label><select id="venue"><option value="indoor">Indoor hall / ballroom</option><option value="outdoor">Outdoor lawn / open air</option><option value="rooftop">Rooftop</option></select>
    <label for="hours">Show length (hours): <span id="hVal">5</span></label><input type="range" id="hours" min="2" max="12" step="1" value="5">
    <label for="lighting">Lighting</label><select id="lighting"><option value="none">House lighting only</option><option value="wash">Colour wash (LED pars)</option><option value="show">Full show lighting + operator</option></select>
    <label class="checkline"><input type="checkbox" id="led"> Add LED video wall (slides / live feed)</label>
    <label class="checkline"><input type="checkbox" id="dj"> Add pro DJ decks</label>
    <label class="checkline"><input type="checkbox" id="gen"> Add backup generator</label>
  </div>
  <div class="panel" id="result"></div>
  </div></div></section>`);
  function read(){return{etype:$('#etype').value,guests:+$('#guests').value,venue:$('#venue').value,hours:+$('#hours').value,lighting:$('#lighting').value,led:$('#led').checked,dj:$('#dj').checked,gen:$('#gen').checked}}
  function render(){
    $('#gVal').textContent=$('#guests').value;$('#hVal').textContent=$('#hours').value;
    const g=read(),r=estimateCalc(g);
    $('#result').innerHTML=`<p class="eyebrow">Recommended</p><h3>${r.rig}</h3><p class="muted small">For ${g.guests.toLocaleString()} guests · ${g.etype} · ${g.hours} hours</p>
    <table class="mt">${r.lines.map(l=>`<tr><td>${l[0]}</td><td style="text-align:right">${taka(l[1])}</td></tr>`).join('')}
    <tr><th>Estimated total</th><th style="text-align:right" class="price">${taka(r.total)}</th></tr>
    <tr><td class="muted">Deposit to lock the date (30%)</td><td style="text-align:right">${taka(r.deposit)}</td></tr></table>
    <p class="small muted mt">Final quote confirmed after a free site walk. Multi-day hires save 8–15%.</p>
    <div class="row mt"><button class="btn" id="saveEst">Save estimate</button><button class="btn ghost" id="bookEst">Book with this rig</button></div>`;
    $('#saveEst').onclick=()=>{saveData(d=>d.estimates.unshift({id:'EST-'+Date.now().toString(36).toUpperCase(),date:todayStr(),...g,rig:r.rig,total:r.total}));toast('Estimate saved to your account')};
    $('#bookEst').onclick=()=>{saveData(d=>d.estimates.unshift({id:'EST-'+Date.now().toString(36).toUpperCase(),date:todayStr(),...g,rig:r.rig,total:r.total}));sessionStorage.setItem('sw_rig',JSON.stringify({estimateTotal:r.total,rig:r.rig,guests:g.guests}));location.href='booking.html'};
  }
  ['etype','guests','venue','hours','lighting','led','dj','gen'].forEach(id=>{$('#'+id).oninput=render;$('#'+id).onchange=render});
  render();
}

function pageBooking(){
  let pre={};try{pre=JSON.parse(sessionStorage.getItem('sw_rig')||'{}')}catch(e){}
  const state={step:1,mode:pre.pkg?'package':'equipment',pkg:pre.pkg||'pkg-wedding',equip:new Set(pre.equip||['pa-speakers','wireless-mics']),date:pre.date||'',days:pre.days||1,slot:'Evening (5pm–11pm)',venue:'',area:'Gulshan',guests:pre.guests||300,name:me()?me().name:'',phone:me()?me().phone||'':'',email:me()?me().email:'',notes:'',pay:'bKash',estimateTotal:pre.estimateTotal||0,rig:pre.rig||''};
  mount('booking',`<section><div class="wrap">${sectionHead('Booking','Lock your date in four steps','30% deposit confirms the crew and the warehouse stock. Balance on show day, before doors.')}
  <div class="steps" id="steps"></div><div id="wizard"></div></div></section>`);
  const stepNames=['Rig','Date & venue','Your details','Confirm'];
  function total(){
    if(state.mode==='package')return pkgById(state.pkg).price*state.days;
    if(state.estimateTotal&&state.equip.size===0)return state.estimateTotal;
    return[...state.equip].reduce((a,id)=>a+equipById(id).price,0)*state.days;
  }
  function dateBusy(v){
    if(!v)return false;
    if(myData().bookings.some(b=>b.date===v&&b.status==='Confirmed'))return true;
    return new Date(v+'T12:00:00').getDate()%9===0;
  }
  function render(){
    $('#steps').innerHTML=stepNames.map((s,i)=>`<div class="step ${state.step===i+1?'on':state.step>i+1?'done':''}">${i+1}. ${s}</div>`).join('');
    const w=$('#wizard');
    if(state.step===1){
      w.innerHTML=`<div class="panel"><h3>What are we bringing?</h3>
      <div class="chips"><button class="chip ${state.mode==='package'?'on':''}" id="mPkg">A package</button><button class="chip ${state.mode==='equipment'?'on':''}" id="mEq">Individual equipment</button></div>
      ${state.rig?`<p class="badge green">From your estimate: ${esc(state.rig)} · ${taka(state.estimateTotal)}</p>`:''}
      ${state.mode==='package'
        ?`<div class="optgrid mt">${PACKAGES.map(p=>`<div class="opt ${state.pkg===p.id?'on':''}" data-pkg="${p.id}" role="button" tabindex="0"><b>${p.name}</b><span class="small muted">${p.guests}</span><br><span class="price">${taka(p.price)}</span></div>`).join('')}</div>`
        :`<div class="optgrid mt">${EQUIP.map(e=>`<div class="opt ${state.equip.has(e.id)?'on':''}" data-eq="${e.id}" role="button" tabindex="0"><b>${esc(e.name)}</b><span class="small muted">${e.cat} · ${e.covers}</span><br><span class="price">${taka(e.price)}/day</span></div>`).join('')}</div>
          <p class="small muted mt">Tap to add or remove rigs. ${state.equip.size} selected.</p>`}
      <label for="days">Hire length (days)</label><select id="days">${[1,2,3,5,7].map(d=>`<option ${state.days===d?'selected':''}>${d}</option>`).join('')}</select>
      <div class="row mt"><span class="price">Total ${taka(total())}</span><button class="btn" id="next">Continue to date →</button></div></div>`;
      $('#mPkg').onclick=()=>{state.mode='package';render()};
      $('#mEq').onclick=()=>{state.mode='equipment';state.estimateTotal=0;render()};
      $$('[data-pkg]').forEach(o=>o.onclick=()=>{state.pkg=o.dataset.pkg;render()});
      $$('[data-eq]').forEach(o=>o.onclick=()=>{state.equip.has(o.dataset.eq)?state.equip.delete(o.dataset.eq):state.equip.add(o.dataset.eq);render()});
      $('#days').onchange=e=>{state.days=+e.target.value;render()};
      $('#next').onclick=()=>{if(state.mode==='equipment'&&state.equip.size===0&&!state.estimateTotal){toast('Choose at least one rig to continue.',true);return}state.step=2;render()};
    }
    else if(state.step===2){
      w.innerHTML=`<div class="panel"><h3>Date, venue and crowd</h3>
      <label for="date">Event date</label><input type="date" id="date" min="${todayStr()}" value="${state.date}"><p class="err" id="dateErr"></p><p class="small mt" id="availLine"></p>
      <label for="slot">Show slot</label><select id="slot">${['Morning (9am–1pm)','Afternoon (2pm–6pm)','Evening (5pm–11pm)','Full day'].map(s=>`<option ${state.slot===s?'selected':''}>${s}</option>`).join('')}</select>
      <label for="venue">Venue name and address</label><input id="venue" value="${esc(state.venue)}" autocomplete="street-address"><p class="err" id="venueErr"></p>
      <label for="area">Area</label><select id="area">${AREAS.map(a=>`<option ${state.area===a?'selected':''}>${a}</option>`).join('')}</select>
      <label for="guests">Expected guests</label><input type="number" id="guests" min="10" max="10000" value="${state.guests}"><p class="err" id="guestsErr"></p>
      <div class="row mt"><button class="btn ghost" id="back">← Back</button><button class="btn" id="next">Continue to details →</button></div></div>`;
      const check=()=>{const v=$('#date').value;$('#availLine').innerHTML=!v?'':dateBusy(v)?'<span class="badge red">Fully booked — our crews are committed that day. Try a neighbouring date.</span>':'<span class="badge green">Available — crew and stock can be held for you.</span>'};
      $('#date').onchange=check;check();
      $('#back').onclick=()=>{state.step=1;render()};
      $('#next').onclick=()=>{
        state.date=$('#date').value;state.slot=$('#slot').value;state.venue=$('#venue').value.trim();state.area=$('#area').value;state.guests=+$('#guests').value;
        let ok=true;
        const de=$('#dateErr');if(!state.date){de.textContent='Choose your event date.';de.classList.add('show');ok=false}else if(dateBusy(state.date)){de.textContent='That date is fully booked. Pick another day.';de.classList.add('show');ok=false}else de.classList.remove('show');
        const ve=$('#venueErr');if(state.venue.length<5){ve.textContent='Tell us the venue so we can plan load-in.';ve.classList.add('show');ok=false}else ve.classList.remove('show');
        const ge=$('#guestsErr');if(!(state.guests>=10)){ge.textContent='Guest count helps us size the rig (minimum 10).';ge.classList.add('show');ok=false}else ge.classList.remove('show');
        if(ok){state.step=3;render()}
      };
    }
    else if(state.step===3){
      w.innerHTML=`<div class="panel"><h3>Who do we coordinate with?</h3>
      <label for="name">Full name</label><input id="name" value="${esc(state.name)}" autocomplete="name"><p class="err" id="nameErr"></p>
      <label for="phone">Mobile (for show-day coordination)</label><input id="phone" value="${esc(state.phone)}" autocomplete="tel"><p class="err" id="phoneErr"></p>
      <label for="email">Email</label><input id="email" type="email" value="${esc(state.email)}" autocomplete="email"><p class="err" id="emailErr"></p>
      <label for="notes">Run sheet notes (optional)</label><textarea id="notes" rows="3">${esc(state.notes)}</textarea>
      <div class="row mt"><button class="btn ghost" id="back">← Back</button><button class="btn" id="next">Review booking →</button></div></div>`;
      $('#back').onclick=()=>{state.step=2;render()};
      $('#next').onclick=()=>{
        state.name=$('#name').value.trim();state.phone=$('#phone').value.trim();state.email=$('#email').value.trim();state.notes=$('#notes').value.trim();
        let ok=true;
        const show=(id,bad,msg)=>{const e=$(id);e.textContent=msg;e.classList.toggle('show',bad);if(bad)ok=false};
        show('#nameErr',state.name.length<3,'Please give the coordinator’s full name.');
        show('#phoneErr',!/^(\+?880|0)1[3-9]\d{8}$/.test(state.phone.replace(/[\s-]/g,'')),'Enter a valid Bangladeshi mobile number.');
        show('#emailErr',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email),'Enter a valid email for the quote and invoice.');
        if(ok){state.step=4;render()}
      };
    }
    else{
      const t=total(),dep=Math.round(t*0.3);
      const rigName=state.mode==='package'?pkgById(state.pkg).name:(state.rig&&state.equip.size===0?state.rig:[...state.equip].map(id=>equipById(id).name).join(', '));
      w.innerHTML=`<div class="panel"><h3>Review and confirm</h3>
      <table class="mt">
      <tr><th>Rig</th><td>${esc(rigName)}</td></tr>
      <tr><th>Date</th><td>${state.date} · ${state.slot} · ${state.days} day${state.days>1?'s':''}</td></tr>
      <tr><th>Venue</th><td>${esc(state.venue)} (${state.area}) · ${state.guests.toLocaleString()} guests</td></tr>
      <tr><th>Coordinator</th><td>${esc(state.name)} · ${esc(state.phone)} · ${esc(state.email)}</td></tr>
      ${state.notes?`<tr><th>Notes</th><td>${esc(state.notes)}</td></tr>`:''}
      <tr><th>Total</th><td class="price">${taka(t)}</td></tr>
      <tr><th>Deposit now (30%)</th><td>${taka(dep)} · balance ${taka(t-dep)} on show day</td></tr></table>
      <label>Deposit payment method</label>
      <div class="optgrid">${['bKash','Nagad','Card','Cash at warehouse'].map(m=>`<div class="opt ${state.pay===m?'on':''}" data-pay="${m}" role="button" tabindex="0"><b>${m}</b><span class="small muted">${m==='bKash'||m==='Nagad'?'Send to 01712-345678':m==='Card'?'Visa / Mastercard':'Tejgaon warehouse'}</span></div>`).join('')}</div>
      <label class="checkline mt"><input type="checkbox" id="agree"> I agree to the hire terms — deposit refundable up to 14 days before the event, damage beyond fair wear charged at repair cost.</label>
      <p class="err" id="agreeErr"></p>
      <div class="row mt"><button class="btn ghost" id="back">← Back</button><button class="btn" id="confirm">Confirm booking · pay ${taka(dep)} deposit</button></div></div>`;
      $$('[data-pay]').forEach(o=>o.onclick=()=>{state.pay=o.dataset.pay;render()});
      $('#back').onclick=()=>{state.step=3;render()};
      $('#confirm').onclick=()=>{
        if(!$('#agree').checked){const e=$('#agreeErr');e.textContent='Please accept the hire terms to confirm.';e.classList.add('show');return}
        const id='SW-'+Math.random().toString(36).slice(2,8).toUpperCase();
        saveData(d=>d.bookings.unshift({id,rig:rigName,items:state.mode==='equipment'?[...state.equip]:[state.pkg],date:state.date,slot:state.slot,days:state.days,venue:state.venue,area:state.area,guests:state.guests,name:state.name,phone:state.phone,email:state.email,notes:state.notes,pay:state.pay,total:t,deposit:dep,status:'Confirmed',created:todayStr(),rating:0}));
        sessionStorage.removeItem('sw_rig');
        w.innerHTML=`<div class="panel center"><p class="eyebrow">Booking confirmed</p><h2>See you at soundcheck 🎚️</h2>
        <p class="muted">Booking ID <b>${id}</b> · ${esc(rigName)}<br>${state.date} · ${state.slot} · ${esc(state.venue)}</p>
        <p class="mt">Deposit of <b>${taka(dep)}</b> via ${state.pay} holds your crew and stock. Farhana, our production coordinator, will call ${esc(state.phone)} within one working day to plan load-in.</p>
        <p class="mt"><a class="btn" href="dashboard.html">View in my dashboard</a> <a class="btn ghost" href="equipment.html">Add more gear</a></p></div>`;
        $('#steps').innerHTML=stepNames.map((s,i)=>`<div class="step done">✓ ${s}</div>`).join('');
        toast('Booking '+id+' confirmed');
      };
    }
  }
  render();
}

function cartTotals(promo){
  const items=myData().cart.map(c=>({...prodById(c.id),qty:c.qty})).filter(x=>x.id);
  const sub=items.reduce((a,x)=>a+x.price*x.qty,0);
  let disc=0;if(promo==='WAVE10')disc=Math.round(sub*0.10);if(promo==='SOUND500'&&sub>=3000)disc=500;
  const delivery=sub===0?0:(sub-disc>=5000?0:120);
  return{items,sub,disc,delivery,total:sub-disc+delivery};
}
function pageShop(){
  mount('shop',`<section><div class="wrap">${sectionHead('Accessories shop','The small gear that saves shows','Headphones, in-ears and gig kits our own crew carries. Free Dhaka delivery over ৳5,000; promo WAVE10 takes 10% off.')}
  <div class="grid g3 mt">${PRODUCTS.map(p=>`<article class="card"><img class="cover" src="${p.img}" alt="${esc(p.name)}"><div class="pad">
  <span class="stars">${stars(p.rating)}</span> <span class="small muted">${p.rating}</span>
  <h3 class="mt">${p.name}</h3><p class="muted small">${p.desc}</p>
  <p class="small mt">${p.stock<=20?'<span class="badge red">Only '+p.stock+' left</span>':'<span class="badge green">In stock</span>'}</p>
  <div class="row mt"><span><span class="price">${taka(p.price)}</span> <s class="muted small">${taka(p.old)}</s></span>
  <button class="btn small" data-add="${p.id}">Add to cart</button></div></div></article>`).join('')}</div>
  <div class="panel mt" id="cartBox"></div></div></section>`);
  function renderCart(){
    const t=cartTotals('');
    $('#cartBox').innerHTML=t.items.length?`<h3>Your cart</h3><table class="mt">${t.items.map(x=>`<tr><td><b>${x.name}</b><br><span class="muted small">${taka(x.price)} each</span></td>
    <td><span class="qty"><button data-dec="${x.id}">−</button>${x.qty}<button data-inc="${x.id}">+</button></span></td>
    <td style="text-align:right">${taka(x.price*x.qty)}</td><td><button class="btn ghost small" data-del="${x.id}">Remove</button></td></tr>`).join('')}</table>
    <div class="row mt"><span>Subtotal <b>${taka(t.sub)}</b> ${t.delivery?'+ delivery '+taka(t.delivery):'· free delivery'}</span><a class="btn" href="checkout.html">Go to checkout →</a></div>`
    :`<h3>Your cart is empty</h3><p class="muted">Add headphones or a gig kit above — or hire the big rigs from the <a href="equipment.html" style="color:var(--cyan);font-weight:800">equipment catalogue</a>.</p>`;
    $$('[data-inc]').forEach(b=>b.onclick=()=>{saveData(d=>d.cart.find(c=>c.id===b.dataset.inc).qty++);renderCart()});
    $$('[data-dec]').forEach(b=>b.onclick=()=>{saveData(d=>{const c=d.cart.find(x=>x.id===b.dataset.dec);c.qty--;if(c.qty<=0)d.cart=d.cart.filter(x=>x.id!==c.id)});renderCart()});
    $$('[data-del]').forEach(b=>b.onclick=()=>{saveData(d=>d.cart=d.cart.filter(x=>x.id!==b.dataset.del));renderCart();toast('Removed from cart')});
  }
  $$('[data-add]').forEach(b=>b.onclick=()=>{addToCart(b.dataset.add);renderCart()});
  renderCart();
}
function pageCheckout(){
  let promo='';
  mount('shop',`<section><div class="wrap">${sectionHead('Checkout','Almost yours','Pay by bKash, Nagad, card or cash on delivery. Orders inside Dhaka arrive within two working days.')}
  <div class="grid g2 mt" style="align-items:start"><div class="panel" id="summary"></div>
  <div class="panel"><h3>Delivery and payment</h3>
  <label for="name">Full name</label><input id="name" value="${esc(me()?me().name:'')}" autocomplete="name"><p class="err" id="nameErr"></p>
  <label for="phone">Mobile</label><input id="phone" value="${esc(me()?me().phone||'':'')}" autocomplete="tel"><p class="err" id="phoneErr"></p>
  <label for="addr">Delivery address</label><textarea id="addr" rows="2"></textarea><p class="err" id="addrErr"></p>
  <label for="area">Area</label><select id="area">${AREAS.map(a=>`<option>${a}</option>`).join('')}</select>
  <label>Payment method</label><div class="optgrid" id="pays">${['bKash','Nagad','Card','Cash on delivery'].map((m,i)=>`<div class="opt ${i===0?'on':''}" data-pay="${m}" role="button" tabindex="0"><b>${m}</b></div>`).join('')}</div>
  <div id="payFields"></div>
  <button class="btn mt" id="place" style="width:100%">Place order</button></div></div></div></section>`);
  let pay='bKash';
  function renderSummary(){
    const t=cartTotals(promo);
    $('#summary').innerHTML=t.items.length?`<h3>Order summary</h3><table class="mt">${t.items.map(x=>`<tr><td>${x.name} × ${x.qty}</td><td style="text-align:right">${taka(x.price*x.qty)}</td></tr>`).join('')}
    <tr><td>Subtotal</td><td style="text-align:right">${taka(t.sub)}</td></tr>
    ${t.disc?`<tr><td>Promo ${promo}</td><td style="text-align:right">−${taka(t.disc)}</td></tr>`:''}
    <tr><td>Delivery</td><td style="text-align:right">${t.delivery?taka(t.delivery):'Free'}</td></tr>
    <tr><th>Total</th><th style="text-align:right" class="price">${taka(t.total)}</th></tr></table>
    <label for="promo">Promo code</label><div class="row"><input id="promo" style="flex:1" value="${esc(promo)}"><button class="btn ghost small" id="applyPromo">Apply</button></div>
    <p class="small muted mt">WAVE10 = 10% off · SOUND500 = ৳500 off orders over ৳3,000</p>`
    :`<h3>Your cart is empty</h3><p class="muted mt">Nothing to check out yet.</p><p class="mt"><a class="btn" href="shop.html">Browse the shop</a></p>`;
    const ap=$('#applyPromo');if(ap)ap.onclick=()=>{const v=$('#promo').value.trim().toUpperCase();
      if(v==='WAVE10'||v==='SOUND500'){promo=v;toast('Promo '+v+' applied')}else{promo='';toast('That promo code is not recognised.',true)}renderSummary()};
    $('#place').disabled=!t.items.length;
  }
  function renderPay(){
    $('#payFields').innerHTML=(pay==='bKash'||pay==='Nagad')
      ?`<label for="wallet">${pay} number</label><input id="wallet" inputmode="numeric"><p class="err" id="walletErr"></p><p class="small muted">We will send a payment request to this number.</p>`
      :pay==='Card'?`<label for="cardNo">Card number</label><input id="cardNo" inputmode="numeric" autocomplete="cc-number"><p class="err" id="cardErr"></p>
      <div class="grid g2"><div><label for="exp">Expiry (MM/YY)</label><input id="exp"></div><div><label for="cvc">CVC</label><input id="cvc" inputmode="numeric"></div></div>`
      :`<p class="small muted mt">Pay our rider in cash when your order arrives. Please keep the exact amount ready.</p>`;
  }
  $$('#pays .opt').forEach(o=>o.onclick=()=>{$$('#pays .opt').forEach(x=>x.classList.remove('on'));o.classList.add('on');pay=o.dataset.pay;renderPay()});
  $('#place').onclick=()=>{
    const t=cartTotals(promo);if(!t.items.length)return;
    let ok=true;const show=(id,bad,msg)=>{const e=$(id);if(e){e.textContent=msg;e.classList.toggle('show',bad)}if(bad)ok=false};
    show('#nameErr',$('#name').value.trim().length<3,'Please give your full name.');
    show('#phoneErr',!/^(\+?880|0)1[3-9]\d{8}$/.test($('#phone').value.replace(/[\s-]/g,'')),'Enter a valid Bangladeshi mobile number.');
    show('#addrErr',$('#addr').value.trim().length<8,'Give a full delivery address so the rider finds you.');
    if(pay==='bKash'||pay==='Nagad')show('#walletErr',!/^(\+?880|0)1[3-9]\d{8}$/.test($('#wallet').value.replace(/[\s-]/g,'')),'Enter the '+pay+' number to charge.');
    if(pay==='Card')show('#cardErr',$('#cardNo').value.replace(/\D/g,'').length<15,'Enter the full card number.');
    if(!ok)return;
    const id='SWO-'+Math.random().toString(36).slice(2,8).toUpperCase();
    saveData(d=>{d.orders.unshift({id,items:t.items.map(x=>({name:x.name,qty:x.qty,price:x.price})),total:t.total,promo,pay,area:$('#area').value,address:$('#addr').value.trim(),status:'Processing',created:todayStr(),rating:0});d.cart=[]});
    mount('shop',`<section><div class="wrap"><div class="panel center" style="max-width:640px;margin:auto"><p class="eyebrow">Order placed</p><h2>Thank you 🎧</h2>
    <p class="muted">Order <b>${id}</b> · ${taka(t.total)} via ${pay}<br>Delivery to ${esc($('#area').value)} within two working days. We will call ${esc($('#phone').value)} before dispatch.</p>
    <p class="mt"><a class="btn" href="dashboard.html">Track in dashboard</a> <a class="btn ghost" href="shop.html">Keep shopping</a></p></div></div></section>`);
    toast('Order '+id+' placed');
  };
  renderSummary();renderPay();
}

function pageCrew(){
  const specs=['All','Sound','Lighting','Rigging','DJ','Video','Production'];
  mount('crew',`<section><div class="wrap">${sectionHead('The crew','The people behind the rigs','Equipment is half the hire. These are the engineers, designers and coordinators who stay until the last song.')}
  <div class="toolbar"><input id="q" type="search" aria-label="Search crew"></div>
  <div class="chips" id="chips">${specs.map((s,i)=>`<button class="chip ${i===0?'on':''}" data-spec="${s}">${s}</button>`).join('')}</div>
  <div class="grid g4 mt" id="results"></div></div></section>`);
  let spec='All';
  function render(){
    const q=$('#q').value.toLowerCase();
    const items=CREW.filter(c=>(spec==='All'||c.spec===spec)&&(!q||(c.name+c.role+c.bio).toLowerCase().includes(q)));
    $('#results').innerHTML=items.length?items.map(c=>`<article class="card"><img class="cover" src="${c.img}" alt="Portrait of ${esc(c.name)}"><div class="pad">
    <span class="tag">${c.spec}</span> <span class="stars">${stars(c.rating)}</span>
    <h3 class="mt">${c.name}</h3><p class="small" style="color:var(--cyan);font-weight:800">${c.role}</p>
    <p class="muted small mt">${c.bio}</p><p class="small mt">🎚️ ${c.exp} · ${c.shows} shows</p>
    <a class="btn small ghost mt" href="booking.html">Book with this crew</a></div></article>`).join('')
    :`<div class="empty panel">No crew member matches that search.</div>`;
  }
  $('#q').oninput=render;
  $$('#chips .chip').forEach(c=>c.onclick=()=>{$$('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');spec=c.dataset.spec;render()});
  render();
}
function pageGallery(){
  const cats=['All','Concerts','Weddings','Corporate','DJ Nights'];
  mount('gallery',`<section><div class="wrap">${sectionHead('Gallery','Recent shows, real rooms','Tap any photo to view it large. Every frame is a SoundWave rig at work in Dhaka.')}
  <div class="chips" id="chips">${cats.map((c,i)=>`<button class="chip ${i===0?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>
  <div class="grid g3 mt" id="results"></div></div></section>`);
  let cat='All';
  function render(){
    const items=GALLERY.filter(g=>cat==='All'||g.cat===cat);
    $('#results').innerHTML=items.map((g,i)=>`<article class="card" data-gal="${i}" role="button" tabindex="0" style="cursor:pointer"><img class="cover" src="${g.img}" alt="${esc(g.title)}"><div class="pad"><span class="tag">${g.cat}</span><h3 class="mt">${g.title}</h3><p class="muted small">${g.meta}</p></div></article>`).join('');
    $$('[data-gal]').forEach(card=>{const open=()=>{const g=items[+card.dataset.gal];
      const bg=document.createElement('div');bg.className='modal-bg';
      bg.innerHTML=`<div class="modal"><img src="${g.img}" alt="${esc(g.title)}"><h3 class="mt">${g.title}</h3><p class="muted">${g.cat} · ${g.meta}</p>
      <div class="row mt"><a class="btn small" href="booking.html">Book a rig like this</a><button class="btn ghost small" id="closeGal">Close</button></div></div>`;
      document.body.appendChild(bg);
      bg.onclick=e=>{if(e.target===bg)bg.remove()};
      bg.querySelector('#closeGal').onclick=()=>bg.remove();};
      card.onclick=open;card.onkeydown=e=>{if(e.key==='Enter')open()}});
  }
  $$('#chips .chip').forEach(c=>c.onclick=()=>{$$('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');cat=c.dataset.cat;render()});
  render();
}
function pageAreas(){
  mount('areas',`<section><div class="wrap">${sectionHead('Coverage','Where the trucks roll','Same-day delivery across Dhaka, standard routes to Gazipur, Narayanganj and Savar, and festival touring nationwide.')}
  <div class="grid g2 mt" style="align-items:start">
  <div class="panel"><h3>Check your area</h3>
  <label for="areaSel">Select your area</label><select id="areaSel"><option value="">Choose an area…</option>${AREAS.map(a=>`<option>${a}</option>`).join('')}<option value="other">Somewhere else</option></select>
  <p class="mt" id="areaResult"></p>
  <h3 class="mt">Not covered yet?</h3><p class="muted small">Join the waitlist and we will tell you when a route opens — Chattogram and Sylhet festival runs already depart monthly.</p>
  <label for="wlName">Name</label><input id="wlName" value="${esc(me()?me().name:'')}">
  <label for="wlPhone">Mobile</label><input id="wlPhone" value="${esc(me()?me().phone||'':'')}">
  <label for="wlArea">Your area / district</label><input id="wlArea">
  <p class="err" id="wlErr"></p><button class="btn mt" id="wlBtn">Join the waitlist</button></div>
  <div><div class="grid g2">${AREAS.map(a=>`<div class="card"><div class="pad"><b>${a}</b><p class="small muted">${['Savar','Gazipur','Narayanganj','Keraniganj'].includes(a)?'Standard route · next-day':'Same-day delivery'} · setup crew included</p></div></div>`).join('')}</div></div>
  </div></div></section>`);
  $('#areaSel').onchange=e=>{const v=e.target.value;
    $('#areaResult').innerHTML=!v?'':v==='other'?'<span class="badge">Outside our standard routes — join the waitlist or call us for a touring quote.</span>'
    :`<span class="badge green">Covered — ${['Savar','Gazipur','Narayanganj','Keraniganj'].includes(v)?'next-day':'same-day'} delivery to ${v}, setup crew included.</span> <a class="btn small" href="booking.html">Book now</a>`};
  $('#wlBtn').onclick=()=>{
    const name=$('#wlName').value.trim(),phone=$('#wlPhone').value.trim(),area=$('#wlArea').value.trim();const err=$('#wlErr');
    if(name.length<3||!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,''))||area.length<3){err.textContent='Give your name, a valid mobile and your area so we can reach you.';err.classList.add('show');return}
    err.classList.remove('show');
    saveData(d=>d.waitlist.unshift({name,phone,area,created:todayStr()}));
    toast('You are on the waitlist for '+area+'. We will call when a route opens.');
    $('#wlArea').value='';
  };
}
function pageBlog(){
  mount('blog',`<section><div class="wrap">${sectionHead('Blog','Notes from the mixing desk','Practical guides from our engineers — sizing rigs, taming wireless, and lighting a room people photograph well in.')}
  <div class="grid g3 mt">${BLOG.map(b=>`<article class="card"><a href="article.html?id=${b.id}"><img class="cover" src="${b.img}" alt="${esc(b.title)}"></a><div class="pad">
  <span class="tag">${b.cat}</span> <span class="small muted">${b.date} · ${b.read}</span>
  <h3 class="mt"><a href="article.html?id=${b.id}">${b.title}</a></h3><p class="muted small">${b.excerpt}</p>
  <a class="btn small ghost mt" href="article.html?id=${b.id}">Read article</a></div></article>`).join('')}</div></div></section>`);
}
function pageArticle(){
  const b=BLOG.find(x=>x.id===qs('id'))||BLOG[0];
  const more=BLOG.filter(x=>x.id!==b.id).slice(0,3);
  mount('blog',`<section><div class="wrap" style="max-width:820px">
  <p class="small muted"><a href="blog.html">Blog</a> › ${b.cat}</p>
  <h2 class="mt">${b.title}</h2><p class="muted">${b.date} · ${b.read} · by the SoundWave engineering team</p>
  <img class="mt" src="${b.img}" alt="${esc(b.title)}" style="border-radius:20px;height:420px;width:100%;object-fit:cover">
  ${b.body.map(p=>`<p class="mt" style="font-size:1.06rem">${p}</p>`).join('')}
  <div class="panel center mt"><h3>Planning a show?</h3><p class="muted">Get a rig sized to your room with an itemised estimate in two minutes.</p>
  <p class="mt"><a class="btn" href="estimator.html">Open the estimator</a> <a class="btn ghost" href="booking.html">Check your date</a></p></div>
  <h3 class="mt">Keep reading</h3><div class="grid g3 mt">${more.map(m=>`<article class="card"><a href="article.html?id=${m.id}"><img class="cover" src="${m.img}" alt="${esc(m.title)}"></a><div class="pad"><span class="tag">${m.cat}</span><h3 class="mt"><a href="article.html?id=${m.id}">${m.title}</a></h3></div></article>`).join('')}</div>
  </div></section>`);
}

function authShell(title,sub,inner){return `<section><div class="wrap"><div class="panel auth"><p class="eyebrow center">SoundWave account</p><h2 class="center">${title}</h2><p class="muted center">${sub}</p>${inner}</div></div></section>`}
function pageLogin(){
  mount('login',authShell('Welcome back','Your bookings, orders and saved estimates are waiting.',`
  <label for="email">Email</label><input id="email" type="email" autocomplete="email"><p class="err" id="emailErr"></p>
  <label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password"><p class="err" id="pwErr"></p>
  <button class="btn mt" id="go" style="width:100%">Log in</button>
  <p class="center small mt"><a href="forgot.html" style="color:var(--cyan);font-weight:800">Forgot your password?</a></p>
  <p class="center small">New to SoundWave? <a href="signup.html" style="color:var(--cyan);font-weight:800">Create an account</a></p>`));
  $('#go').onclick=async()=>{
    const email=$('#email').value.trim().toLowerCase(),pw=$('#pw').value;
    const u=users().find(x=>x.email===email);
    const ee=$('#emailErr'),pe=$('#pwErr');
    if(!u){ee.textContent='No account with that email. Create one instead.';ee.classList.add('show');return}
    ee.classList.remove('show');
    if(await hashPw(pw,u.salt)!==u.hash){pe.textContent='Incorrect password. Try again or reset it.';pe.classList.add('show');return}
    localStorage.setItem('sw_session',email);toast('Welcome back, '+u.name.split(' ')[0]);location.href='dashboard.html';
  };
}
function pageSignup(){
  mount('signup',authShell('Create your account','One account for bookings, orders and saved estimates. Your password is stored only as a salted hash in this browser — never sent anywhere.',`
  <label for="name">Full name</label><input id="name" autocomplete="name"><p class="err" id="nameErr"></p>
  <label for="phone">Mobile</label><input id="phone" autocomplete="tel"><p class="err" id="phoneErr"></p>
  <label for="email">Email</label><input id="email" type="email" autocomplete="email"><p class="err" id="emailErr"></p>
  <label for="pw">Password (8+ characters)</label><input id="pw" type="password" autocomplete="new-password"><p class="err" id="pwErr"></p>
  <label for="pw2">Repeat password</label><input id="pw2" type="password" autocomplete="new-password"><p class="err" id="pw2Err"></p>
  <button class="btn mt" id="go" style="width:100%">Create account</button>
  <p class="center small mt">Already have an account? <a href="login.html" style="color:var(--cyan);font-weight:800">Log in</a></p>`));
  $('#go').onclick=async()=>{
    const name=$('#name').value.trim(),phone=$('#phone').value.trim(),email=$('#email').value.trim().toLowerCase(),pw=$('#pw').value,pw2=$('#pw2').value;
    let ok=true;const show=(id,bad,msg)=>{const e=$(id);e.textContent=msg;e.classList.toggle('show',bad);if(bad)ok=false};
    show('#nameErr',name.length<3,'Please give your full name.');
    show('#phoneErr',!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,'')),'Enter a valid Bangladeshi mobile number.');
    show('#emailErr',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||users().some(u=>u.email===email),'Enter a valid email that is not already registered.');
    show('#pwErr',pw.length<8,'Password needs at least 8 characters.');
    show('#pw2Err',pw!==pw2,'Passwords do not match.');
    if(!ok)return;
    const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    const list=users();list.push({name,phone,email,salt,hash:await hashPw(pw,salt),joined:todayStr()});store('users',list);
    localStorage.setItem('sw_session',email);toast('Account created — welcome to SoundWave');location.href='dashboard.html';
  };
}
function pageForgot(){
  mount('forgot',authShell('Reset your password','Confirm the email and mobile on your account, then choose a new password.',`
  <label for="email">Email</label><input id="email" type="email" autocomplete="email"><p class="err" id="emailErr"></p>
  <label for="phone">Mobile on the account</label><input id="phone" autocomplete="tel"><p class="err" id="phoneErr"></p>
  <label for="pw">New password (8+ characters)</label><input id="pw" type="password" autocomplete="new-password"><p class="err" id="pwErr"></p>
  <button class="btn mt" id="go" style="width:100%">Reset password</button>
  <p class="center small mt"><a href="login.html" style="color:var(--cyan);font-weight:800">Back to log in</a></p>`));
  $('#go').onclick=async()=>{
    const email=$('#email').value.trim().toLowerCase(),phone=$('#phone').value.trim(),pw=$('#pw').value;
    const list=users();const u=list.find(x=>x.email===email);
    let ok=true;const show=(id,bad,msg)=>{const e=$(id);e.textContent=msg;e.classList.toggle('show',bad);if(bad)ok=false};
    show('#emailErr',!u,'No account with that email.');
    show('#phoneErr',!!u&&u.phone.replace(/[\s-]/g,'')!==phone.replace(/[\s-]/g,''),'That mobile does not match the account.');
    show('#pwErr',pw.length<8,'Password needs at least 8 characters.');
    if(!ok)return;
    u.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);u.hash=await hashPw(pw,u.salt);store('users',list);
    toast('Password reset — log in with your new password');location.href='login.html';
  };
}
function pageDashboard(){
  const u=me();
  if(!u){mount('dashboard',`<section><div class="wrap"><div class="panel auth center"><h2>Log in to see your dashboard</h2><p class="muted">Bookings, orders, saved estimates and favourites live in your account.</p><p class="mt"><a class="btn" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create account</a></p></div></div></section>`);return}
  let tab='bookings';
  mount('dashboard',`<section><div class="wrap">
  <div class="row"><div><p class="eyebrow">My SoundWave</p><h2>Hello, ${esc(u.name.split(' ')[0])}</h2><p class="muted small">${esc(u.email)} · member since ${u.joined}</p></div>
  <div class="row"><button class="btn ghost small" id="csv">Export CSV</button><button class="btn ghost small" id="logout">Log out</button></div></div>
  <div class="dash-tabs mt" id="tabs">${[['bookings','Bookings'],['orders','Orders'],['estimates','Estimates'],['favs','Favourites']].map(([k,l])=>`<button data-tab="${k}">${l}</button>`).join('')}</div>
  <div id="dashBody"></div></div></section>`);
  $('#logout').onclick=()=>{localStorage.removeItem('sw_session');toast('Logged out. See you at the next show.');location.href='index.html'};
  $('#csv').onclick=()=>{
    const d=myData();const rows=[['type','id','detail','date','total','status']];
    d.bookings.forEach(b=>rows.push(['booking',b.id,b.rig,b.date,b.total,b.status]));
    d.orders.forEach(o=>rows.push(['order',o.id,o.items.map(i=>i.name+' x'+i.qty).join('; '),o.created,o.total,o.status]));
    d.estimates.forEach(e=>rows.push(['estimate',e.id,e.rig,e.date,e.total,'saved']));
    const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='soundwave-account.csv';a.click();URL.revokeObjectURL(a.href);
    toast('CSV exported');
  };
  function rateRow(kind,id,rating){return `<span>${[1,2,3,4,5].map(n=>`<button data-rate="${kind}:${id}:${n}" aria-label="Rate ${n} stars" style="background:none;border:none;cursor:pointer;font-size:1.15rem;color:${n<=rating?'#fbbf24':'var(--muted)'}">★</button>`).join('')}</span>`}
  function render(){
    $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
    const d=myData();const body=$('#dashBody');
    if(tab==='bookings'){
      body.innerHTML=d.bookings.length?d.bookings.map(b=>`<div class="panel mb"><div class="row"><b>${esc(b.rig)}</b><span class="badge ${b.status==='Confirmed'?'green':b.status==='Cancelled'?'red':''}">${b.status}</span></div>
      <p class="muted small mt">${b.id} · ${b.date} · ${b.slot} · ${esc(b.venue)} (${b.area}) · ${b.guests} guests</p>
      <p class="small">Total ${taka(b.total)} · deposit ${taka(b.deposit)} via ${b.pay} · balance ${taka(b.total-b.deposit)} on show day</p>
      <div class="row mt"><span class="small muted">Rate this hire ${rateRow('booking',b.id,b.rating||0)}</span>
      ${b.status==='Confirmed'?`<span class="row"><input type="date" id="rs-${b.id}" min="${todayStr()}" style="width:auto"><button class="btn ghost small" data-reschedule="${b.id}">Reschedule</button><button class="btn ghost small" data-cancel="${b.id}">Cancel booking</button></span>`:''}</div></div>`).join('')
      :`<div class="empty panel">No bookings yet. <a href="booking.html" style="color:var(--cyan);font-weight:800">Check your date</a> and lock a rig.</div>`;
    }else if(tab==='orders'){
      body.innerHTML=d.orders.length?d.orders.map(o=>`<div class="panel mb"><div class="row"><b>Order ${o.id}</b><span class="badge green">${o.status}</span></div>
      <p class="muted small mt">${o.items.map(i=>esc(i.name)+' × '+i.qty).join(', ')}</p>
      <p class="small">${taka(o.total)} via ${o.pay} · deliver to ${esc(o.area)} · placed ${o.created}${o.promo?' · promo '+o.promo:''}</p>
      <p class="small muted mt">Rate this order ${rateRow('order',o.id,o.rating||0)}</p></div>`).join('')
      :`<div class="empty panel">No shop orders yet. <a href="shop.html" style="color:var(--cyan);font-weight:800">Browse accessories</a>.</div>`;
    }else if(tab==='estimates'){
      body.innerHTML=d.estimates.length?d.estimates.map(e=>`<div class="panel mb"><div class="row"><b>${esc(e.rig)}</b><span class="price">${taka(e.total)}</span></div>
      <p class="muted small mt">${e.id} · ${e.etype} · ${e.guests} guests · ${e.hours} hours · saved ${e.date}</p>
      <div class="row mt"><button class="btn small" data-book-est="${e.id}">Book this rig</button><button class="btn ghost small" data-del-est="${e.id}">Delete</button></div></div>`).join('')
      :`<div class="empty panel">No saved estimates. <a href="estimator.html" style="color:var(--cyan);font-weight:800">Size a rig</a> in two minutes.</div>`;
    }else{
      const favs=EQUIP.filter(e=>d.favs.includes(e.id));
      body.innerHTML=favs.length?`<div class="grid g3">${favs.map(equipCard).join('')}</div>`
      :`<div class="empty panel">No favourites yet — tap the heart on any rig in the <a href="equipment.html" style="color:var(--cyan);font-weight:800">catalogue</a>.</div>`;
      bindFavs();
    }
    $$('[data-rate]').forEach(b=>b.onclick=()=>{const[kind,id,n]=b.dataset.rate.split(':');
      saveData(dd=>{const list=kind==='booking'?dd.bookings:dd.orders;const it=list.find(x=>x.id===id);if(it)it.rating=+n});
      toast('Thanks — rated '+n+' stars');render()});
    $$('[data-cancel]').forEach(b=>b.onclick=()=>{saveData(dd=>{const it=dd.bookings.find(x=>x.id===b.dataset.cancel);if(it)it.status='Cancelled'});
      toast('Booking cancelled. Deposit refund follows the 14-day policy.');render()});
    $$('[data-reschedule]').forEach(b=>b.onclick=()=>{const v=$('#rs-'+CSS.escape(b.dataset.reschedule)).value;
      if(!v){toast('Pick the new date first.',true);return}
      saveData(dd=>{const it=dd.bookings.find(x=>x.id===b.dataset.reschedule);if(it)it.date=v});
      toast('Booking moved to '+v);render()});
    $$('[data-del-est]').forEach(b=>b.onclick=()=>{saveData(dd=>dd.estimates=dd.estimates.filter(x=>x.id!==b.dataset.delEst));toast('Estimate deleted');render()});
    $$('[data-book-est]').forEach(b=>b.onclick=()=>{const e=myData().estimates.find(x=>x.id===b.dataset.bookEst);
      sessionStorage.setItem('sw_rig',JSON.stringify({estimateTotal:e.total,rig:e.rig,guests:e.guests}));location.href='booking.html'});
  }
  $$('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
  render();
}
function pageAbout(){
  mount('about',`<section><div class="wrap split"><img class="round" src="images/about.jpg" alt="Audio control room with mixing desk and monitors">
  <div>${sectionHead('About SoundWave','Started in a Tejgaon warehouse, tuned for Dhaka','')}
  <p class="muted">SoundWave Rentals began in 2016 with two powered speakers, a second-hand mixer and a stubborn belief: a wedding speech in Uttara deserves the same clarity as a concert at ICCB. Ten years and 1,850 shows later, the warehouse holds line arrays, LED walls and a crew of fourteen — and the belief has not changed.</p>
  <ul class="tick"><li>14 full-time engineers, designers and riggers</li><li>Every rig tested and tuned before it leaves Tejgaon</li><li>Backup chain on every show: spare mics, playback, UPS</li><li>Transparent per-day pricing, published on this site</li></ul>
  <div class="stats"><div><b>1,850+</b><span>shows</span></div><div><b>14</b><span>crew</span></div><div><b>20</b><span>areas covered</span></div><div><b>4.9★</b><span>rating</span></div></div>
  <p class="mt"><a class="btn" href="crew.html">Meet the crew</a> <a class="btn ghost" href="gallery.html">See recent shows</a></p></div></div></section>
  <section class="alt"><div class="wrap">${sectionHead('How a hire works','From date check to teardown','')}
  <div class="grid g4 mt">${[['1 · Check the date','Tell us the day, venue and guest count. We hold stock while you decide.'],['2 · Site walk & quote','We visit the venue free, size the rig to the room and fix the price.'],['3 · Delivery & soundcheck','Crew arrives hours early, rigs, tunes and rehearses cues with you.'],['4 · Show & teardown','An operator runs the show; we strike the rig and leave the hall clean.']].map(s=>`<article class="card"><div class="pad"><h3>${s[0]}</h3><p class="muted small mt">${s[1]}</p></div></article>`).join('')}</div></div></section>`);
}
function pageContact(){
  mount('contact',`<section><div class="wrap grid g2" style="align-items:start">
  <div>${sectionHead('Contact','Talk to a human who rigs','Quotes, date checks, or a venue that worries you — call, message or write. We reply the same working day.')}
  <div class="panel mt"><p><b>Warehouse & office</b><br>House 14, Road 5, Tejgaon Industrial Area, Dhaka 1208</p>
  <p class="mt"><b>Phone / WhatsApp</b><br><a href="tel:+8801712345678" style="color:var(--cyan);font-weight:800">+880 1712-345678</a></p>
  <p class="mt"><b>Email</b><br><a href="mailto:book@soundwave-rentals.example" style="color:var(--cyan);font-weight:800">book@soundwave-rentals.example</a></p>
  <p class="mt"><b>Hours</b><br>Sat–Thu 9am–10pm · Fri 3pm–10pm · show days, whenever the show is</p></div></div>
  <div class="panel"><h3>Send a message</h3>
  <label for="name">Your name</label><input id="name" value="${esc(me()?me().name:'')}" autocomplete="name"><p class="err" id="nameErr"></p>
  <label for="phone">Mobile</label><input id="phone" value="${esc(me()?me().phone||'':'')}" autocomplete="tel"><p class="err" id="phoneErr"></p>
  <label for="topic">Topic</label><select id="topic"><option>Quote for an event</option><option>Check a date</option><option>Equipment question</option><option>Shop order</option><option>Something else</option></select>
  <label for="msg">Message</label><textarea id="msg" rows="5"></textarea><p class="err" id="msgErr"></p>
  <button class="btn mt" id="send" style="width:100%">Send message</button></div>
  </div></section>`);
  $('#send').onclick=()=>{
    let ok=true;const show=(id,bad,m)=>{const e=$(id);e.textContent=m;e.classList.toggle('show',bad);if(bad)ok=false};
    show('#nameErr',$('#name').value.trim().length<3,'Please give your name.');
    show('#phoneErr',!/^(\+?880|0)1[3-9]\d{8}$/.test($('#phone').value.replace(/[\s-]/g,'')),'Enter a valid Bangladeshi mobile number.');
    show('#msgErr',$('#msg').value.trim().length<10,'Tell us a little more (date, venue, guests help).');
    if(!ok)return;
    const msgs=store('messages')||[];msgs.unshift({name:$('#name').value.trim(),phone:$('#phone').value.trim(),topic:$('#topic').value,msg:$('#msg').value.trim(),created:todayStr()});store('messages',msgs);
    toast('Message received — we reply the same working day.');
    $('#msg').value='';
  };
}
function pageFaq(){
  mount('faq',`<section><div class="wrap" style="max-width:860px">${sectionHead('FAQ','Asked at every site walk','')}
  <div class="mt">${FAQS.map(f=>`<div class="faq"><button>${f[0]}<span>＋</span></button><div class="a">${f[1]}</div></div>`).join('')}</div>
  <div class="panel center mt"><h3>Still deciding?</h3><p class="muted">The estimator sizes a rig from your guest count in two minutes — no obligation.</p>
  <p class="mt"><a class="btn" href="estimator.html">Estimate my rig</a> <a class="btn ghost" href="contact.html">Ask us directly</a></p></div>
  </div></section>`);
  $$('.faq button').forEach(b=>b.onclick=()=>{const f=b.parentElement;const open=f.classList.toggle('open');b.querySelector('span').textContent=open?'−':'＋'});
}
function page404(){
  mount('404',`<section><div class="wrap center"><div class="eq" style="justify-content:center;height:44px"><i></i><i></i><i></i><i></i><i></i></div>
  <h1 class="mt">404</h1><h2>That frequency is silent</h2>
  <p class="muted">The page you asked for is not on this rig. The catalogue, packages and booking desk are all live.</p>
  <p class="mt"><a class="btn" href="index.html">Back to home</a> <a class="btn ghost" href="equipment.html">Browse equipment</a></p></div></section>`);
}
const PAGES={index:pageIndex,equipment:pageEquipment,item:pageItem,packages:pagePackages,estimator:pageEstimator,booking:pageBooking,shop:pageShop,checkout:pageCheckout,crew:pageCrew,gallery:pageGallery,areas:pageAreas,blog:pageBlog,article:pageArticle,about:pageAbout,contact:pageContact,faq:pageFaq,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,'404':page404};
(PAGES[document.body.dataset.page]||page404)();
