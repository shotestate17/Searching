/* ═══════════════════════════════════════════════════════════════
   SUMMIT & SAGE — destination dataset
   Compiled July 2026 from primary research. Sources cited per
   destination and on the Research page. Drive times from
   Louisville, CO. Cost key: $ ≈ under $15 · $$ ≈ $15–50 ·
   $$$ ≈ $50–150 · $$$$ ≈ $150+ per person.
   ═══════════════════════════════════════════════════════════════ */

const HOME = { name: "Louisville, CO", lat: 39.9778, lng: -105.1319 };

const DATA = { destinations: [

/* ─────────────────────────── #1 SALIDA ─────────────────────────── */
{
  id: "salida", rank: 1, name: "Salida", region: "Arkansas River Valley",
  tagline: "The best small downtown in Colorado — with a river running through it",
  drive: "2 hr 50 min", miles: 150, driveMin: 170, lat: 38.5347, lng: -105.9989,
  season: "May – October (mildest 'banana belt' climate in the Rockies — the best shoulder-season bet on this list)",
  heroImg: "photo-1472214103451-9374bd1c798e",
  costLevel: 2,
  vibe: "An artsy, sun-soaked river town whose 100-plus-year-old brick downtown — Colorado's largest National Historic District — sits directly on the Arkansas River. Galleries, breweries and coffeehouses spill onto F Street, and the kids can swim at a whitewater park two blocks from dinner.",
  whyRanked: "Salida is the highest-scoring all-rounder for this family, and the research kept confirming it: Travel + Leisure named it a top-10 US small town for a weekend getaway in 2025, describing it as Telluride 'with a more off-the-beaten-path feel,' and TripAdvisor forum consensus picks it over Buena Vista on restaurants, walkability and the Creative District. It nails the brief with the least compromise — a real walkable downtown, the Arkansas River in town, Browns Canyon rafting, a tram to the Continental Divide, hot springs in town and 30 minutes away, and a 2:50 drive that never touches I-70.",
  unique: "Colorado's largest historic downtown and a certified Creative District, with a whitewater park as the town's living room and the sunniest microclimate of any mountain town on this list.",
  scores: { family: 8, relax: 9, adventure: 9, scenic: 8, walk: 9, food: 8 },
  tags: ["Hot Springs", "River", "Rafting", "Walkable Downtown", "Breweries", "Arts & Culture", "Under 3h Drive", "Festival Town"],
  pros: [
    "Best walkable downtown + food/arts scene per mile driven of any Colorado mountain town",
    "River park, hot-springs pool, trails, galleries and dinner all within a few blocks",
    "Sunniest, mildest microclimate in the Rockies — reliable in May and October when others are muddy",
    "Adventure menu rivals anywhere: Browns Canyon rafting, via ferrata, Monarch tram, singletrack",
    "No I-70 — the US-285 drive over Kenosha Pass is scenic and rarely jams"
  ],
  cons: [
    "No single marquee attraction (no national park, train or gondola village)",
    "In-town hot springs is an indoor municipal pool — outdoor soaking means a 30-minute drive to Mt. Princeton",
    "Peaks are a beautiful backdrop rather than looming overhead like Buena Vista or Ouray",
    "Increasingly discovered — summer weekends are no longer a secret"
  ],
  ideal: "Families — and parents who care about coffee, art and a great dinner — who want adventure mornings and a genuinely walkable, characterful town for the rest of the day.",
  lodgingAreas: [
    { name: "Historic downtown (F St / E St grid)", desc: "Victorian homes and lofts; walk to the river, restaurants and galleries. The best Airbnb zone in town." },
    { name: "Riverside / E Sackett Ave", desc: "Directly on the whitewater park — premium river-view rentals where kids can wade before breakfast." },
    { name: "Spiral Drive / CR 107 mesa", desc: "Homes with big Sawatch Range views, five minutes from downtown." },
    { name: "Poncha Springs (10 min)", desc: "Budget lodging and family homes at the Monarch Pass junction." },
    { name: "Methodist Mountain south side", desc: "Quiet piñon-hill houses with hot-tub sunset views over town." }
  ],
  lodging: [
    { name: "Amigo Motor Lodge", type: "Boutique", desc: "Michelin-Guide-listed renovated 1950s motor lodge with vintage Airstreams, a hot tub and firepits.", url: "https://amigomotorlodge.com" },
    { name: "The Palace Hotel", type: "Historic Boutique", desc: "1909 boutique hotel with family suites right on the F Street downtown core.", url: "https://salidapalacehotel.com" },
    { name: "Tudor Rose B&B", type: "B&B / Value", desc: "Hilltop bed & breakfast on 37 acres with mountain views, minutes from town.", url: "https://www.thetudorrose.com" },
    { name: "Mountain Goat Lodge", type: "Family / Farm Stay", desc: "Farm-stay B&B with resident goats — kids can help with morning chores.", url: "https://www.mountaingoatlodge.com" }
  ],
  activities: [
    { n: "Salida Whitewater Park & Riverside Park", cat: "River", d: "Surf waves, calm wading eddies, boulders and a riverside playground in the middle of downtown — the town's living room on hot afternoons.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.cityofsalida.com" },
    { n: "Browns Canyon National Monument Rafting", cat: "Rafting", d: "The classic Colorado family whitewater run — Class III wilderness canyon (ages ~6+); outfitters include River Runners and Independent Whitewater.", drive: "15–25 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://whitewater.net" },
    { n: "Monarch Crest Scenic Tramway", cat: "Gondola", d: "Rebuilt scenic tram to 12,012 ft on the Continental Divide at Monarch Pass (~$22 adult), with a gift shop and mining sluice for kids.", drive: "25 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.monarchatthecrest.com/scenic-tramway/" },
    { n: "Salida Hot Springs Aquatic Center", cat: "Hot Springs", d: "One of the largest indoor hot-springs pools in the country — 97–100°F leisure pool, lap lanes and private soaking baths. Cheap and weatherproof.", drive: "3 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$", url: "https://www.cityofsalida.com/aquaticcenter" },
    { n: "Mt. Princeton Hot Springs", cat: "Hot Springs", d: "The region's outdoor-soak flagship: natural 100°F+ pools in Chalk Creek itself, resort pools and a 400-ft waterslide. Day passes now ~$65 — reserve ahead.", drive: "30 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://mtprinceton.com" },
    { n: "Captain Zipline Adventure Park", cat: "Zipline", d: "Colorado's largest aerial park — 7 challenge courses, 6 canyon ziplines and guided via ferrata routes over Lost Canyon.", drive: "15 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://captainzipline.com" },
    { n: "Tenderfoot 'S' Mountain & Spiral Drive", cat: "Picnic/Sunset", d: "Drive or hike the spiral road to the overlook above town — the best sunset over downtown and the Sawatch Range.", drive: "5 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.colorfulcolorado.com/outdoors/hiking-backpacking/behind-tenderfoot-s-mountain/" },
    { n: "Little Rainbow Trail", cat: "Hike", d: "Gentle purpose-built singletrack loops in the Arkansas Hills right above town — classic first-mountain-bike-ride or easy-walk terrain.", drive: "5 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://salidamountaintrails.org" },
    { n: "Waterdog Lakes Trail", cat: "Lake", d: "3.3 miles round trip to twin alpine lakes tucked under the Continental Divide near Monarch Pass.", drive: "30 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/waterdog-lakes" },
    { n: "Browns Creek Falls", cat: "Waterfall", d: "4.4-mile round-trip forest hike to a lovely cascade below Mt. Antero. (The old Agnes Vaille Falls trail nearby is permanently closed.)", drive: "25 min", diff: "Moderate", fam: "yes", time: "3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/browns-creek-falls-trail" },
    { n: "F Street Galleries & First Friday Art Walk", cat: "Arts", d: "Colorado's largest historic downtown: 15+ galleries, a mural walk, and lively First Friday evenings each month.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://visitsalida.co" },
    { n: "Salida SteamPlant Event Center", cat: "Show/Theater", d: "Restored 1887 riverside steam plant hosting concerts, theater and family events year-round.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "$$", url: "https://www.salidasteamplant.com" },
    { n: "Bighorn Sheep Canyon Drive (US-50 east)", cat: "Wildlife", d: "Riverside canyon drive toward Cotopaxi where bighorn herds graze near the road; Sands Lake SWA in town adds a beaver-and-waterfowl walk.", drive: "20–30 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://cpw.state.co.us" },
    { n: "Fly Fishing with ArkAnglers", cat: "Fishing", d: "102 miles of Gold Medal trout water on the Arkansas — guided wade trips or easy DIY access from the town stretch.", drive: "In town", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://www.arkanglers.com" },
    { n: "Flatwater SUP at Frantz Lake", cat: "Paddling", d: "Calm state-wildlife-area flatwater five minutes from town; lessons and rentals via Rocky Mountain Outdoor Center.", drive: "5 min", diff: "Easy", fam: "yes", time: "2 hr", cost: "$$", url: "https://rmoc.com" },
    { n: "Soulcraft, Moonlight & Wood's Distillery", cat: "Brewery", d: "Soulcraft Brewing (green-chile beer and burgers), Moonlight Pizza & Brewpub, and Wood's High Mountain Distillery tasting room for the parents.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://soulcraftbeer.com" },
    { n: "The Fritz, Amícas & The Boathouse", cat: "Restaurant", d: "The Fritz for riverside small plates, Amícas Pizza & Microbrewery as the wood-fired family staple, and The Boathouse right over the river.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "$$", url: "https://dinesalida.com" },
    { n: "Howl Mercantile, Cafe Dawn & The Biker and the Baker", cat: "Coffee", d: "Howl for coffee, ice cream and a funky browse; Cafe Dawn for espresso; The Biker & the Baker for desserts and brunch.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://dinesalida.com" },
    { n: "FIBArk Festival (June 18–21, 2026)", cat: "Festival/Market", d: "America's oldest whitewater festival — raft and kayak races, the ridiculous Hooligan Race, and free concerts in Riverside Park.", drive: "In town", diff: "N-A", fam: "yes", time: "Full day", cost: "Free", url: "https://www.fibark.com" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & the river", items: ["Scenic US-285 drive down over Kenosha and Trout Creek passes (2:50)", "Check in, then let the kids wade at the whitewater park beach", "Gallery stroll on F Street", "Wood-fired pizza at Amícas; ice cream at Howl Mercantile"] },
    { t: "Day 2 — Browns Canyon & a soak", items: ["Breakfast at The Biker & the Baker", "Morning Browns Canyon rafting trip (book River Runners or Independent Whitewater)", "Riverside lunch at The Boathouse", "Recovery soak at Salida Hot Springs Aquatic Center", "Dinner at The Fritz on the river"] },
    { t: "Day 3 — Continental Divide day", items: ["Drive Monarch Pass; ride the Monarch Crest Tram to 12,012 ft", "Waterdog Lakes hike — or Captain Zipline aerial park for teens", "Late-afternoon outdoor soak at Mt. Princeton Hot Springs", "Moonlight Pizza & Brewpub dinner", "Sunset at the Spiral Drive overlook"] },
    { t: "Day 4 — Slow morning & home", items: ["Easy Little Rainbow Trail walk or ride", "Coffee at Cafe Dawn, wildlife loop at Sands Lake", "Home via US-285 with a Kenosha Pass photo stop"] }
  ],
  sources: [
    "https://www.aol.com/news/why-colorado-towns-among-best-110155766.html",
    "https://visitsalida.co/guides/salida-vs-buena-vista",
    "https://www.tripadvisor.com/ShowTopic-g28927-i252-k11493973-Opinions_Buena_Vista_or_Salida-Colorado.html",
    "https://www.monarchatthecrest.com/scenic-tramway/",
    "https://www.fibark.com",
    "https://amigomotorlodge.com",
    "https://www.uncovercolorado.com/best-mountain-towns-in-colorado/"
  ]
},

/* ─────────────────────────── #2 OURAY ─────────────────────────── */
{
  id: "ouray", rank: 2, name: "Ouray", region: "San Juan Mountains",
  tagline: "The Switzerland of America — a Victorian town inside a box canyon",
  drive: "6 hr 5 min", miles: 313, driveMin: 365, lat: 38.0228, lng: -107.6714,
  season: "June – September (Yankee Boy wildflowers peak mid-July; golden aspens late Sept – early Oct)",
  heroImg: "photo-1454496522488-7a8e488e8606",
  costLevel: 2,
  alert: "Heads-up (July 2026): the Gold Mountain Fire is burning northeast of town. Ouray itself is open, but some forest lands east of US-550, the Bachelor Syracuse Mine tour and parts of the Perimeter Trail are temporarily closed, and US-550 north of town has seen intermittent closures. Check cityofouray.com and COtrip.org before booking this summer.",
  vibe: "A one-street Victorian mining town of about 900 people wedged into a box canyon, with 13,000-foot peaks rising almost vertically on three sides. Everything is walkable in ten minutes, every street ends in a waterfall or a jeep road, and the town literally runs on geothermal hot springs.",
  whyRanked: "On pure experience, Ouray is #1 — nothing in Colorado feels less like Denver. It nails every single item on the family's wish list at once: a hot-springs pool with waterslides and a climbing wall, a 285-ft waterfall in a slot canyon three minutes from Main Street, the state's most spectacular scenic drive (the Million Dollar Highway), jeep tours into wildflower basins, and a tiny, safe, park-once town. It sits at #2 only because it costs a full travel day each way on a 3-night trip — and because summer 2026 requires checking fire conditions first.",
  unique: "The only town on this list where waterfalls, 13ers, hot springs, a via ferrata and 4x4 alpine passes all start within walking distance of your breakfast.",
  scores: { family: 9, relax: 8, adventure: 10, scenic: 10, walk: 8, food: 6 },
  tags: ["Hot Springs", "Waterfalls", "Jeep Roads", "Walkable Downtown", "Wildlife", "Hidden Gem"],
  pros: [
    "Postcard box-canyon setting — waterfalls and trailheads literally at the end of Main Street",
    "Hot springs everywhere: a giant family pool with slides, lodge tubs, and a natural vapor cave",
    "True adventure menu — via ferrata, 4x4 passes, mine tour — with legit family-friendly operators",
    "Tiny, safe, walkable Victorian town: park once and forget the car",
    "Ridgway State Park, Telluride and Black Canyon of the Gunnison all within ~90 minutes"
  ],
  cons: [
    "~6 hours each way from Louisville — it eats most of your travel days",
    "2026 Gold Mountain Fire closures east of US-550; verify conditions before booking this summer",
    "Limited dining scene — top spots book out and much closes early",
    "The Million Dollar Highway is white-knuckle for drivers uneasy with guardrail-free exposure"
  ],
  ideal: "An active family (kids ~6+) that wants big-mountain adventure — jeep roads, waterfalls, a via ferrata for teens — balanced with hot-springs soaks and an old-timey town, and doesn't mind a long, scenic drive.",
  lodgingAreas: [
    { name: "In-town Ouray (Main St core)", desc: "VRBO/Airbnb cottages steps from restaurants, Box Cañon and the Perimeter Trail. Book 3–6 months ahead for summer." },
    { name: "North end by the Hot Springs Pool", desc: "Motels and condos with river and amphitheater views, a 5-minute walk to the pool." },
    { name: "Ridgway (15 min north)", desc: "Lower prices, big-sky valley light, True Grit movie history, farmers market; good cabin stock." },
    { name: "Log Hill Mesa (20 min)", desc: "Secluded cabins in the ponderosas with huge Sneffels-range views. Car required." }
  ],
  lodging: [
    { name: "Box Canyon Lodge & Hot Springs", type: "Family Lodge", desc: "Family lodge with four terraced wooden hot-spring tubs on the hillside, guests only.", url: "https://www.boxcanyonouray.com" },
    { name: "Wiesbaden Hot Springs Spa & Lodgings", type: "Boutique / Historic", desc: "Quirky historic inn over a natural 108°F vapor cave with an outdoor mineral pool.", url: "https://www.wiesbadenhotsprings.com" },
    { name: "Twin Peaks Lodge & Hot Springs", type: "Family Resort", desc: "Full-service family hotel with its own hot-spring pools at the quiet south end of town.", url: "https://twinpeakslodging.com" },
    { name: "Beaumont Hotel & Spa", type: "Luxury (adults)", desc: "Restored 1886 grand dame on Main Street — a couples' splurge; kids 16+.", url: "https://beaumonthotel.com" },
    { name: "Ouray Chalet Inn", type: "Value", desc: "Clean, well-run family motel mid-Main-Street at a fair price.", url: "https://www.ouraychaletinn.com" }
  ],
  activities: [
    { n: "Million Dollar Highway to Silverton", cat: "Scenic Drive", d: "25 jaw-dropping miles over 11,018-ft Red Mountain Pass — cliff edges, mining ruins and no guardrails. Continue to Silverton for lunch.", drive: "Starts in town", diff: "Moderate", fam: "yes", time: "2–4 hr", cost: "Free", url: "https://www.colorado.com/colo-road-trips/adventure-history-million-dollar-highway" },
    { n: "Box Cañon Falls Park", cat: "Waterfall", d: "A 285-ft waterfall thundering inside a slot-like quartzite canyon, reached by catwalks; add the High Bridge trail for the tunnel and town overlook.", drive: "3 min", diff: "Easy", fam: "yes", time: "1–1.5 hr", cost: "$", url: "https://www.cityofouray.com" },
    { n: "Ouray Hot Springs Pool", cat: "Hot Springs", d: "Huge historic (1927) outdoor complex: five sections from 75–106°F, two waterslides, an over-the-water climbing wall and lap lanes — the town's family HQ.", drive: "In town", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://ourayhotsprings.com" },
    { n: "Lower Cascade Falls Trail", cat: "Waterfall", d: "A half-mile round trip from the end of 8th Avenue to a waterfall you can scramble behind — the classic first-evening Ouray hike.", drive: "2 min", diff: "Easy", fam: "yes", time: "30–60 min", cost: "Free", url: "https://ouraytrails.org" },
    { n: "Ouray Perimeter Trail", cat: "Hike", d: "A ~6-mile loop circling town past Box Cañon bridge, Cascade Falls and the Baby Bathtubs, with constant balcony views. Do it in short sections with kids. Check 2026 fire closures on east segments.", drive: "Trailheads in town", diff: "Moderate", fam: "yes", time: "1–4 hr", cost: "Free", url: "https://ouraytrails.org/city-ouray-trails/perimeter-trail" },
    { n: "Baby Bathtubs Trail", cat: "Hidden Gem", d: "A 0.6-mile round trip to glacier-polished granite chutes and pothole 'bathtubs' kids love to climb through.", drive: "3 min", diff: "Easy", fam: "yes", time: "45 min", cost: "Free", url: "https://ouraytrails.org" },
    { n: "Yankee Boy Basin Jeep Tour", cat: "Jeep/OHV", d: "Open-air 4x4 to waterfalls and mid-July wildflower fields with San Juan Scenic Jeep Tours (running since 1946) — or the hair-raising Imogene Pass to Telluride for the brave.", drive: "Departs Main St", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://sanjuanscenicjeeptours.com" },
    { n: "Wiesbaden Vapor Cave", cat: "Hot Springs", d: "Day passes let non-guests soak in the outdoor pool and descend into the 108°F natural underground vapor cave — one of only two commercial vapor caves in the US.", drive: "In town", diff: "Easy", fam: "teens", time: "1–2 hr", cost: "$$", url: "https://www.wiesbadenhotsprings.com" },
    { n: "Ouray Via Ferrata", cat: "Adventure", d: "An iron-rung protected climbing route along the Uncompahgre Gorge walls. Free with your own kit; guided trips (Basecamp Ouray, San Juan Mountain Guides) take ages ~10–12+.", drive: "5 min", diff: "Hard", fam: "teens", time: "3–5 hr", cost: "$$$$", url: "https://ourayviaferrata.org" },
    { n: "Ridgway State Park & Reservoir", cat: "Lake", d: "A five-mile-long reservoir with a swim beach, playgrounds and bald eagles below the Sneffels skyline; self-serve SUP and kayak rental kiosks at Dutch Charlie.", drive: "20 min", diff: "Easy", fam: "yes", time: "2–5 hr", cost: "$", url: "https://cpw.state.co.us/state-parks/ridgway-state-park" },
    { n: "RIGS Adventure Co — Rafting & Fly Fishing", cat: "Rafting", d: "Class II–III family floats and inflatable-kayak trips on the Uncompahgre (kids 5+/50 lbs), plus Gold-Medal-quality tailwater fly fishing below Ridgway dam.", drive: "15 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://fishrigs.com" },
    { n: "Bachelor Syracuse Mine Tour", cat: "Historic", d: "Ride 1,500 ft into an authentic 1880s silver mine with ex-miner guides, then pan for gold. Temporarily closed during the 2026 fire — call ahead.", drive: "10 min", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "$$", url: "https://bachelorsyracusemine.com" },
    { n: "Ouray County Historical Museum", cat: "Museum", d: "A former 1887 miners' hospital packed with three floors of mining, ranching and medical exhibits — repeatedly called one of Colorado's best small-town museums.", drive: "In town", diff: "Easy", fam: "yes", time: "1 hr", cost: "$", url: "https://ouraycountyhistoricalsociety.org" },
    { n: "Black Canyon of the Gunnison NP", cat: "National Park", d: "2,000-ft near-vertical black walls, narrower and deeper-feeling than the Grand Canyon. Drive the South Rim and walk Cedar Point Nature Trail with kids.", drive: "1 hr 15 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.nps.gov/blca" },
    { n: "Owl Creek Pass & Chimney Rock", cat: "Scenic Drive", d: "A graded gravel backroad past Chimney Rock and Courthouse Mountain — John Wayne's True Grit country, aspen heaven in fall, almost no crowds.", drive: "25 min to turnoff", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://ridgwaycolorado.com" },
    { n: "Bighorn Sheep on the US-550 Corridor", cat: "Wildlife", d: "Bighorns frequent the cliffs between Ouray and Ridgway; elk, mule deer and bald eagles gather around Ridgway State Park at dawn and dusk.", drive: "0–20 min", diff: "Easy", fam: "yes", time: "Opportunistic", cost: "Free", url: "https://cpw.state.co.us/state-parks/ridgway-state-park" },
    { n: "Ouray Brewery Rooftop", cat: "Brewery", d: "Rooftop deck with chairlift bar-seats and San Juan views, burgers and house beers. (Ourayle House is the funky one-man alternative; Red Mountain Brewing closed in 2023.)", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://ouraybrewery.com" },
    { n: "Mouse's Chocolates & Coffee", cat: "Bakery & Sweets", d: "Beloved Main Street shop hand-making truffles and 'scrap cookies,' roasting its own coffee, and scooping ice cream — the daily family ritual.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://mouseschocolates.com" },
    { n: "Bon Ton & Brickhouse 737", cat: "Restaurant", d: "Bon Ton does old-school rustic Italian in the 1898 St. Elmo Hotel cellar; Brickhouse 737 is the farm-to-table contemporary spot (elk bolognese). Reserve in summer.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "$$$", url: "https://www.brickhouse737.com" },
    { n: "Dallas Divide at Golden Hour", cat: "Picnic/Sunset", d: "Roadside pullouts on CO-62 with the most-photographed ranch-and-Sneffels panorama in Colorado. Bring Mouse's chocolates and watch the alpenglow.", drive: "25 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://ridgwaycolorado.com" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & first soak", items: ["Full-day scenic drive out (US-285 → US-50 → US-550)", "Stretch legs on the Lower Cascade Falls Trail (30 min)", "Stroll Main Street; early dinner on the Ouray Brewery rooftop", "Sunset soak at Ouray Hot Springs Pool; Mouse's scrap cookie after"] },
    { t: "Day 2 — Jeep day", items: ["Half-day Yankee Boy Basin jeep tour (book ahead; wildflowers peak mid-July)", "Box Cañon Falls + High Bridge loop", "Bachelor Syracuse Mine tour if reopened — or the Ouray County Museum", "Dinner at Brickhouse 737; parents split an hour at the Wiesbaden vapor cave"] },
    { t: "Day 3 — Million Dollar Highway & lake", items: ["Drive the Million Dollar Highway to Silverton early, before traffic", "Afternoon at Ridgway State Park — swim beach and SUP rentals (or a RIGS family float)", "Golden hour at Dallas Divide", "Dinner at Bon Ton, or True Grit Cafe in Ridgway"] },
    { t: "Day 4 — One last waterfall", items: ["Breakfast and coffee at Mouse's", "Quick Baby Bathtubs walk or a Perimeter Trail section", "Depart ~10am; optional Black Canyon South Rim detour on the way home"] }
  ],
  sources: [
    "https://www.cityofouray.com/community/community_topics_vs2/gold_mountain_fire.php",
    "https://letsjetkids.com/things-to-do-in-ouray-with-kids/",
    "https://www.uncovercolorado.com/things-to-do-in-ouray-co/",
    "https://ouraytrails.org/city-ouray-trails/perimeter-trail",
    "https://sanjuanscenicjeeptours.com",
    "https://ourayviaferrata.org",
    "https://www.yahoo.com/lifestyle/articles/lesser-known-colorado-mountain-town-133000381.html"
  ]
},

/* ─────────────────────── #3 STEAMBOAT SPRINGS ─────────────────────── */
{
  id: "steamboat", rank: 3, name: "Steamboat Springs", region: "Yampa Valley",
  tagline: "A real ranching town with a tubeable river and two kinds of hot springs",
  drive: "3 hr 5 min", miles: 157, driveMin: 185, lat: 40.4850, lng: -106.8317,
  season: "Mid-June – September (tubing starts when Yampa flows drop, usually late June; rodeo runs June–August; gold aspens late Sept)",
  heroImg: "photo-1500534623283-312aade485b7",
  costLevel: 3,
  vibe: "The rare Colorado destination that's a genuine working ranching town first and a ski resort second. Lincoln Avenue still feels like a real western main street, a century-old pro rodeo runs every summer weekend, and the town sits on the tubeable, fishable Yampa River — named for the 150+ mineral springs bubbling through the valley.",
  whyRanked: "Steamboat packs the most complete family menu of any sub-3.5-hour drive: tube a river through downtown, watch bull riding on Saturday night, soak at rustic Strawberry Park one day and ride waterslides at Old Town Hot Springs the next — all without touching I-70. Forum sentiment groups it with Salida as a town for 'visitors more interested in natural attractions than man-made adventure parks.' It loses points only for being the biggest, most commercial town in the top three.",
  unique: "The only town on the list with a weekly summer pro rodeo, downtown river tubing, and two completely different hot springs experiences.",
  scores: { family: 9, relax: 8, adventure: 8, scenic: 9, walk: 7, food: 7 },
  tags: ["Hot Springs", "River", "Lake", "Walkable Downtown", "Breweries", "Under 3h Drive", "Festival Town", "Wildlife"],
  pros: [
    "Two very different hot springs — rustic, aspen-ringed Strawberry Park and the kid-paradise Old Town pools with waterslides",
    "The Yampa runs right through downtown: tubing, fishing, a paved riverside trail, riverfront dining",
    "Authentic western character — weekly pro rodeo, Saturday farmers market, working ranches",
    "Two lake state parks (Steamboat Lake and quiet Pearl Lake) within 40 minutes",
    "No I-70: the Rabbit Ears Pass approach is part of the fun"
  ],
  cons: [
    "Longest common Front Range drive (~3 hours, no interstate most of the way)",
    "Strawberry Park requires reservations that open 30 days out and sell out; kids barred after dark; rough access road",
    "Tubing season is short and flow-dependent (sometimes only late June–early August)",
    "The old Outlaw Mountain Coaster is gone (removed in the base-area redevelopment) — ignore older blog posts"
  ],
  ideal: "A family with kids roughly 6–14 who want to tube a river, ride horses, soak in hot springs and watch a rodeo in a town that still feels like the real West.",
  lodgingAreas: [
    { name: "Old Town / Downtown (Lincoln & Yampa St)", desc: "Walk to restaurants, the farmers market, Old Town Hot Springs and tubing put-ins. Best 'town' feel." },
    { name: "Mountain Village / resort base", desc: "Condo-heavy ski-village zone with the summer gondola and free concerts; 10 minutes from downtown." },
    { name: "Between town and mountain (Pine Grove area)", desc: "Best-value condos on the free bus route." },
    { name: "Clark / Steamboat Lake (30 min north)", desc: "Cabins and ranch stays for a remote lakes-and-horses version of the trip." }
  ],
  lodging: [
    { name: "The Steamboat Grand", type: "Family Resort", desc: "Full-service resort hotel at the gondola base with pool, hot tubs and family suites.", url: "https://steamboatgrand.com" },
    { name: "Sheraton Steamboat Resort Villas", type: "Family / Ski-in", desc: "Marriott villas with full kitchens at the mountain base.", url: "https://www.marriott.com/en-us/hotels/hdnvs-sheraton-steamboat-resort-villas/overview/" },
    { name: "Gravity Haus Steamboat", type: "Boutique", desc: "Hip social-club hotel at the base of the mountain with a pool deck.", url: "https://gravityhaus.com/locations/gravity-haus-steamboat" },
    { name: "Rabbit Ears Motel", type: "Value / Iconic", desc: "The pink-neon-bunny budget motel directly across from Old Town Hot Springs, with discounted passes for guests.", url: "https://www.rabbitearsmotel.com" }
  ],
  activities: [
    { n: "Yampa River Tubing", cat: "River", d: "The classic float from 5th Street through the downtown whitewater park; Backdoor Sports and Bucking Rainbow rent tubes with shuttle. Season typically late June onward, when flows drop below ~700 cfs.", drive: "In town", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.backdoorsports.com/tubing" },
    { n: "Strawberry Park Hot Springs", cat: "Hot Springs", d: "Famous stone-terraced 104°F pools in an aspen forest. Reservations required (they open 30 days out, ~$20 for a 2-hour slot); adults-only after dark, so go in the daytime with kids.", drive: "20 min", diff: "Easy", fam: "yes", time: "2 hr", cost: "$$", url: "https://strawberryhotsprings.com" },
    { n: "Old Town Hot Springs", cat: "Hot Springs", d: "Downtown hot-springs rec center with eight spring-fed pools, two 230-ft waterslides and a climbing wall. Walk-in, no reservation.", drive: "In town", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://oldtownhotsprings.org" },
    { n: "Fish Creek Falls", cat: "Waterfall", d: "A 283-ft waterfall just outside town with a paved quarter-mile accessible overlook trail and a short walk down to the historic bridge at the base ($5/vehicle).", drive: "10 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$", url: "https://www.fs.usda.gov/r02/mbrtb/recreation/fish-creek-falls-picnic-site" },
    { n: "Steamboat Pro Rodeo Series", cat: "Festival/Market", d: "Every Friday and Saturday night, June 19 – Aug 29, 2026: bull riding, barrel racing, and a calf scramble the kids can join — a century-old town tradition.", drive: "In town (Howelsen Hill)", diff: "N-A", fam: "yes", time: "3 hr", cost: "$$", url: "https://steamboatprorodeo.com" },
    { n: "Steamboat Resort Scenic Gondola", cat: "Gondola", d: "Ride to Thunderhead at 9,080 ft for hiking and summer events; the Wild Blue Gondola (North America's longest 10-passenger gondola) runs its lower section in summer.", drive: "10 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://www.steamboat.com/things-to-do/activities/summer-scenic-rides" },
    { n: "Rabbit Ears Pass", cat: "Scenic Drive", d: "The signature 9,426-ft pass you arrive over — pull-offs, wildflower meadows and the namesake rock formation, with a short Rabbit Ears Peak trail option.", drive: "25 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.fs.usda.gov/r02/mbrtb" },
    { n: "Buffalo Pass & Summit Lake", cat: "Viewpoint", d: "A gravel forest road climbing to 10,300 ft with huge Yampa Valley views and little Summit Lake; passable for most SUVs in mid-summer.", drive: "45 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.fs.usda.gov/r02/mbrtb" },
    { n: "Steamboat Lake State Park", cat: "Lake", d: "A 1,000-acre mountain lake below Hahn's Peak with a swim beach, marina rentals (pontoon, kayak, SUP), fishing and cabins.", drive: "35–40 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$", url: "https://cpw.state.co.us/state-parks/steamboat-lake-state-park" },
    { n: "Pearl Lake State Park", cat: "Hidden Gem", d: "The glassy, quiet little sister to Steamboat Lake — perfect SUP water, yurts, no-wake boats and far fewer people.", drive: "35 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$", url: "https://cpw.state.co.us/state-parks/pearl-lake-state-park" },
    { n: "Del's Triangle 3 Ranch Horseback Rides", cat: "Horseback", d: "Family-run since 1962 in Clark: 1-hour to half-day trail rides where kids (8+) ride their own horse.", drive: "30 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://steamboathorses.com" },
    { n: "Mad Creek Trail to the Historic Barn", cat: "Hike", d: "A Routt National Forest classic: ~3.8 miles round trip to the restored early-1900s Mad Creek Barn — one steady climb, then easy rolling meadow.", drive: "15 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/mad-creek-trail" },
    { n: "Yampa River Core Trail", cat: "Biking", d: "A 7.5-mile paved riverfront path linking the resort to downtown — rent cruisers, walk sections, and watch tubers at the whitewater park.", drive: "In town", diff: "Easy", fam: "yes", time: "1–3 hr", cost: "Free", url: "https://steamboatsprings.net" },
    { n: "Tread of Pioneers Museum & Springs Walk", cat: "Museum", d: "An excellent small museum of ranching and ski-jumping history, plus the free self-guided walking tour of the town's bubbling namesake mineral springs.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$", url: "https://treadofpioneers.org" },
    { n: "Main Street Farmers Market", cat: "Festival/Market", d: "A 150-vendor Saturday market on Yampa Street (June 6 – Sept 26, 2026) with local bison, trout, crafts and live music.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.mainstreetsteamboat.com/farmers-market" },
    { n: "Guided Fly Fishing on the Yampa", cat: "Fishing", d: "Wade or float trips via Bucking Rainbow or Steamboat Flyfisher; kids can fish free stretches along the Core Trail.", drive: "In town", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$", url: "https://www.buckingrainbow.com" },
    { n: "Mountain Tap Brewery", cat: "Brewery", d: "Wood-fired pizza and house beers on Yampa Street — the family-dinner-plus-craft-beer sweet spot.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://mountaintapbrewery.com" },
    { n: "Winona's & Off the Beaten Path", cat: "Bakery & Sweets", d: "Winona's for famous cinnamon rolls; Off the Beaten Path bookstore-coffeehouse for the morning browse; Johnny B's diner for milkshakes.", drive: "In town", diff: "N-A", fam: "yes", time: "30–60 min", cost: "$", url: "https://www.mainstreetsteamboat.com" },
    { n: "Aurum Food & Wine", cat: "Restaurant", d: "Upscale New American with a riverfront deck — the parents' date-night pick; Creekside Café covers family brunch, Salt & Lime the taco night.", drive: "In town", diff: "N-A", fam: "teens", time: "Evening", cost: "$$$", url: "https://aurumsteamboat.com" },
    { n: "Yampa River Botanic Park", cat: "Picnic/Sunset", d: "A free dawn-to-dusk botanic garden by the river (May–Oct) — the mellow picnic spot; Rabbit Ears Pass pull-offs for sunset.", drive: "5 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://yampariverbotanicpark.org" }
  ],
  itinerary: [
    { t: "Day 1 — Over Rabbit Ears", items: ["Drive up with a photo stop on Rabbit Ears Pass", "Check in downtown; stroll Yampa Street and the mineral-springs walk", "Dinner at Mountain Tap Brewery", "Friday or Saturday? Pro rodeo at 7:30pm"] },
    { t: "Day 2 — River & soak", items: ["Winona's cinnamon rolls", "Morning Yampa River tubing (Backdoor Sports)", "Lunch at Salt & Lime; afternoon scenic gondola to Thunderhead", "Pre-booked daytime slot at Strawberry Park Hot Springs (reserve 30 days out!)", "Casual dinner at Creekside or Johnny B's"] },
    { t: "Day 3 — North valley", items: ["Drive CR-129 to Clark for a 2-hour trail ride at Del's Triangle 3 Ranch", "Picnic and paddle at Steamboat Lake or quieter Pearl Lake", "Back to town for the Old Town Hot Springs waterslides", "Dinner at Aurum on the deck"] },
    { t: "Day 4 — Falls & farewell", items: ["Saturday? Graze the farmers market for breakfast", "Fish Creek Falls overlook and bridge walk", "Optional Tread of Pioneers Museum stop, then home over Rabbit Ears"] }
  ],
  sources: [
    "https://strawberryhotsprings.com/pool-reservation/",
    "https://oldtownhotsprings.org/",
    "https://steamboatprorodeo.com/rodeo-guide/general-info/",
    "https://www.steamboatpilot.com/news/mountain-coaster-appears-to-have-reached-end-of-the-line/",
    "https://cpw.state.co.us/state-parks/steamboat-lake-state-park",
    "https://www.mainstreetsteamboat.com/farmers-market/",
    "https://www.steamboatchamber.com/activities/hiking/top-hikes-for-the-family/"
  ]
},

/* ─────────────────────── #4 CRESTED BUTTE ─────────────────────── */
{
  id: "crestedbutte", rank: 4, name: "Crested Butte", region: "Gunnison Valley",
  tagline: "The Wildflower Capital of Colorado — the last great ski town",
  drive: "4 hr 45 min", miles: 240, driveMin: 285, lat: 38.8697, lng: -106.9878,
  season: "Late June – September (wildflowers peak mid-July; Kebler Pass gold late Sept; the dirt passes close Oct–June)",
  heroImg: "photo-1465146344425-f00d5f5c8f07",
  costLevel: 3,
  vibe: "A remote, funky former coal-mining town with a brightly painted false-front Victorian main street, no chain stores, no stoplights, and a genuine locals-first culture. It's the official Wildflower Capital of Colorado and the birthplace of mountain biking, ringed by 12,000-ft peaks with trailheads starting basically in town.",
  whyRanked: "Travel + Leisure just named Crested Butte the #2 small town in America for a weekend getaway, and in July it's arguably the most beautiful place in Colorado — Elk Avenue's painted storefronts against wildflower meadows and the huge lone pyramid of Mt. Crested Butte. It lands at #4 because the reward requires commitment: a 4:45 drive, expensive July lodging, and no hot springs. If your dates hit the Wildflower Festival, move it up your own list.",
  unique: "One of the largest aspen groves in North America over Kebler Pass, an 1880s ghost town turned biological research station, and a downtown regularly called Colorado's most colorful.",
  scores: { family: 8, relax: 8, adventure: 9, scenic: 10, walk: 8, food: 7 },
  tags: ["Wildflowers", "Walkable Downtown", "Rafting", "Lake", "Hidden Gem", "Arts & Culture", "Breweries"],
  pros: [
    "Colorado's best summer wildflower and alpine scenery, with easy family trailheads minutes from town",
    "Authentic, non-corporate ski-town character — colorful walkable Elk Avenue, free shuttle, zero chains",
    "Huge basecamp range: rafting, horseback, lift rides, alpine lakes, a ghost town, and a national park day trip",
    "Kid infrastructure done right: base-area Adventure Park, family raft floats, family-style restaurants",
    "No I-70 and far fewer crowds than any Summit County resort"
  ],
  cons: [
    "Long drive (~4:45) over mountain passes",
    "Remote and pricey — restaurants book up, some close seasonally, and peak-July lodging is expensive",
    "No true hot springs nearby (Waunita's public access is hit-or-miss)",
    "Best scenic roads (Kebler, Cottonwood) are dirt and only open late June – early October"
  ],
  ideal: "Active families and outdoorsy couples who'd trade resort polish and a short drive for wildflower-covered trails and a genuine historic mountain town with adventure out the front door.",
  lodgingAreas: [
    { name: "Downtown Crested Butte", desc: "Historic homes and cabins walkable to Elk Avenue — the most charm, books earliest." },
    { name: "Mt. Crested Butte", desc: "Best-value condos at the resort base, three miles up; free town shuttle, steps from the lifts and Adventure Park." },
    { name: "Crested Butte South", desc: "Larger cabins at lower prices ~7 miles south, with its own Camp 4 Coffee outpost." },
    { name: "Almont (25 min)", desc: "Riverside cabins at the Taylor–East–Gunnison confluence — ideal for fishing-and-rafting-first families." }
  ],
  lodging: [
    { name: "The Grand Lodge Crested Butte", type: "Family Resort", desc: "228-room family workhorse 200 yards from the lifts, with indoor/outdoor pool and spa.", url: "https://www.grandlodgecrestedbutte.com" },
    { name: "Elevation Hotel & Spa", type: "Luxury", desc: "Contemporary slopeside hotel with a full spa, heated pool and hot tubs.", url: "https://www.elevationresort.com" },
    { name: "The Nordic Inn", type: "Boutique", desc: "Beloved family-run ski-lodge B&B in Mt. Crested Butte — one of CB's oldest lodges.", url: "https://www.nordicinncb.com" },
    { name: "Three Rivers Resort (Almont)", type: "Cabins", desc: "Riverside cabins with rafting and fly-fishing outfitting on site.", url: "https://3riversresort.com" }
  ],
  activities: [
    { n: "Kebler Pass Scenic Drive", cat: "Scenic Drive", d: "A well-graded 30-mile gravel road (fine for a regular car when dry) through one of the largest aspen groves in North America — wildflowers in July, world-famous gold in fall.", drive: "30 min to summit", diff: "Easy", fam: "yes", time: "1.5–3 hr", cost: "Free", url: "https://gunnisoncrestedbutte.com/visit/trip-planning/things-to-do/scenic-drives/" },
    { n: "Gothic Townsite & RMBL Tour", cat: "Historic", d: "The 1880s mining ghost town of Gothic is now the Rocky Mountain Biological Laboratory — daily walking tours, a visitor center, and very confident resident marmots.", drive: "20 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.rmbl.org/visitors-center/" },
    { n: "Judd Falls Trail", cat: "Waterfall", d: "The classic first-day hike: ~2.9 miles round trip with gentle grade to an overlook bench above a 40-ft waterfall in a rock gorge.", drive: "25 min", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "Free", url: "https://travelcrestedbutte.com/crested-butte-hikes-judd-falls/" },
    { n: "Oh Be Joyful Falls", cat: "Hidden Gem", d: "A short walk up the Oh-Be-Joyful valley reaches a series of cascades within the first half mile; continue through wildflower meadows as far as you like.", drive: "15 min (park before the creek ford)", diff: "Easy", fam: "yes", time: "1–3 hr", cost: "Free", url: "https://www.cmc.org/education-adventure/trips/routes-places/oh-be-joyful" },
    { n: "Lake Irwin", cat: "Lake", d: "A gorgeous alpine lake below the Ruby Range off Kebler Pass Road — stocked trout, kayak/SUP (Float Shack delivers rentals), and shoreline picnic spots.", drive: "30 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://float-shack.com/lake-irwin/" },
    { n: "Lower Loop Trail & Peanut Lake", cat: "Hike", d: "The in-town classic along the Slate River past Peanut Lake, with postcard views of Paradise Divide. Mostly flat; go 3–6 miles. Peanut Lake at golden hour is the local sunset ritual.", drive: "5 min", diff: "Easy", fam: "yes", time: "1.5–3 hr", cost: "Free", url: "https://www.alltrails.com/us/colorado/crested-butte" },
    { n: "Snodgrass Trail", cat: "Hike", d: "Aspen-grove and meadow singletrack between town and Gothic — peak July wildflower viewing with big views of the Gothic valley. Turn around anytime.", drive: "10 min", diff: "Moderate", fam: "yes", time: "2–4 hr", cost: "Free", url: "https://www.alltrails.com/us/colorado/crested-butte" },
    { n: "CBMR: Silver Queen Lift & Adventure Park", cat: "Gondola", d: "Ride the Silver Queen Express to 11,400 ft for huge views, then hit the base-area Adventure Park: bungee trampolines, climbing wall, gem panning and a lift-served bike park for teens.", drive: "10 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.skicb.com/explore/experience-crestedbutte-summer.aspx" },
    { n: "Fantasy Ranch Horseback Adventures", cat: "Horseback", d: "Trail rides on Snodgrass Mountain through wildflower fields, aspen groves and stream crossings — 1.5-hour to 5-hour options. Book ahead in July.", drive: "10 min", diff: "Easy", fam: "yes", time: "2–5 hr", cost: "$$$", url: "http://www.fantasyranchoutfitters.com/" },
    { n: "Taylor River Rafting (Three Rivers Resort)", cat: "Rafting", d: "Dam-controlled flows mean reliable May–September rafting: mellow family floats for young kids or splashy Class II–III paddle trips, from the Almont outfitter.", drive: "25 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://3riversresort.com/rafting/" },
    { n: "Dragonfly Anglers Fly Fishing", cat: "Fishing", d: "Gold-medal water on the Taylor, East and Gunnison rivers — the downtown guide shop runs beginner-friendly wade trips.", drive: "In town (trips 20–45 min)", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://dragonflyanglers.com/" },
    { n: "JJ's Jeeps Guided 4x4 Tour", cat: "Jeep/OHV", d: "The only outfitter permitted for guided 4x4 tours in Gunnison National Forest — private Jeep trips to high passes, ghost towns and wildflower basins.", drive: "Meet ~30 min", diff: "Easy", fam: "yes", time: "3–8 hr", cost: "$$$$", url: "https://www.tripadvisor.com/Attraction_Review-g60740-d21325473-Reviews-JJ_s_Jeeps-Gunnison_Colorado.html" },
    { n: "Crested Butte Mountain Heritage Museum", cat: "Museum", d: "A charming 1883 hardware store covering coal-mining history and the town's claim as the birthplace of mountain biking.", drive: "In town", diff: "N-A", fam: "yes", time: "1 hr", cost: "$", url: "https://crestedbuttemuseum.com/" },
    { n: "Black Canyon of the Gunnison NP + Blue Mesa", cat: "National Park", d: "Pair Colorado's largest lake (Curecanti/Blue Mesa — beach, boat tours, Dillon Pinnacles hike) with the sheer 2,000-ft granite gorge of the South Rim for a big day trip.", drive: "1 hr – 1 hr 50 min", diff: "Easy", fam: "yes", time: "Full day", cost: "$$", url: "https://www.nps.gov/blca/" },
    { n: "Crested Butte Wildflower Festival", cat: "Festival/Market", d: "July 10–19, 2026: 200+ guided wildflower walks, kids' programs and photo workshops in the Wildflower Capital of Colorado. Popular sessions sell out early.", drive: "In town", diff: "Easy", fam: "yes", time: "Varies", cost: "$$", url: "https://crestedbuttewildflowerfestival.org/" },
    { n: "The Secret Stash", cat: "Restaurant", d: "A funky, kid-perfect pizzeria in a purple Victorian — its 'Notorious F.I.G.' won the World Pizza Championship. Expect summer waits.", drive: "In town", diff: "N-A", fam: "yes", time: "1–1.5 hr", cost: "$$", url: "https://www.secretstash.com/" },
    { n: "The Slogar", cat: "Restaurant", d: "All-you-can-eat skillet-fried chicken (a 1915 recipe) with biscuits and creamed corn, served family-style in an 1880s tavern — made for hungry kids.", drive: "In town", diff: "N-A", fam: "yes", time: "1.5 hr", cost: "$$", url: "https://www.slogarcrestedbutte.com/" },
    { n: "Public House / Irwin Brewing", cat: "Brewery", d: "Irwin Brewing's taproom at 2nd & Elk with live music in a historic building — family-friendly before evening shows.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://publichousecb.com/" },
    { n: "Camp 4 Coffee & Third Bowl Ice Cream", cat: "Coffee", d: "The iconic shingle-covered Camp 4 shack is the morning ritual; Third Bowl's small-batch Cowboy Coffee ice cream is the post-dinner stroll stop.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://camp4coffee.com/" },
    { n: "Woods Walk", cat: "Picnic/Sunset", d: "A gentle stroll from the edge of town through aspens and wildflower meadows facing Mt. Crested Butte — the go-to easy-evening walk and picnic spot.", drive: "5 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.wanderingstus.com/hiking-in-crested-butte" }
  ],
  itinerary: [
    { t: "Day 1 — Monarch Pass in", items: ["Drive via US-285 and Monarch Pass (stop at the summit overlook)", "Stretch legs on the Woods Walk", "Dinner at The Secret Stash; Third Bowl ice cream", "Sunset stroll toward Peanut Lake"] },
    { t: "Day 2 — Gothic & the mountain", items: ["Camp 4 Coffee, then the Judd Falls hike", "11am Gothic townsite tour with marmot spotting", "Afternoon at CBMR — Silver Queen lift ride and Adventure Park", "Family-style fried chicken at The Slogar"] },
    { t: "Day 3 — Water & wildflowers", items: ["Half-day Taylor River family raft trip (or Fantasy Ranch horseback ride)", "Picnic and paddleboard at Lake Irwin", "Continue the Kebler Pass scenic drive", "Dinner and live music at Public House"] },
    { t: "Day 4 — One more coffee", items: ["Camp 4 Coffee to go; Heritage Museum or Sunday farmers market on Elk Ave", "Depart via Cottonwood Pass for new scenery on the way home (summer only)"] }
  ],
  sources: [
    "https://www.aol.com/news/why-colorado-towns-among-best-110155766.html",
    "https://gunnisoncrestedbutte.com/",
    "https://crestedbuttewildflowerfestival.org/",
    "https://www.rmbl.org/visitors-center/",
    "https://www.skicb.com/explore/experience-crestedbutte-summer.aspx",
    "https://3riversresort.com/rafting/",
    "https://coloradosun.com/2023/08/03/crested-butte-restaurants-closed-grocery-store/"
  ]
},

/* ─────────────────────── #5 BUENA VISTA ─────────────────────── */
{
  id: "buenavista", rank: 5, name: "Buena Vista", region: "Arkansas River Valley",
  tagline: "River-town basecamp under a wall of 14,000-foot peaks",
  drive: "2 hr 25 min", miles: 125, driveMin: 145, lat: 38.8422, lng: -106.1311,
  season: "June – September (rafting peaks June–July; Cottonwood Pass open roughly June–October)",
  heroImg: "photo-1469474968028-56623f02e42e",
  costLevel: 2,
  vibe: "A laid-back ranch-and-river town sitting directly under the Collegiate Peaks, with the Arkansas River running through the walkable South Main river district. It feels like Colorado twenty years ago — no resort infrastructure, just rivers, hot springs, ghost towns and dirt roads into the alpine.",
  whyRanked: "The closest town on this list that still feels genuinely different from home — 2:25 down US-285 with zero I-70. It's the best pure family-adventure basecamp in the state: Browns Canyon rafting for ages 6+, the 'Milk Run' float for ages 4+, Mt. Princeton's creek-side hot pools and waterslide, the chipmunks of St. Elmo ghost town, and a paved road to 12,126 ft on the Continental Divide. It sits below Salida only because its downtown and dining are a size smaller — which is exactly why many families pair the two.",
  unique: "The best in-town view of 14ers in Colorado, a whitewater park with a sandy beach, and a preserved ghost town where chipmunks eat from kids' hands.",
  scores: { family: 9, relax: 8, adventure: 9, scenic: 9, walk: 6, food: 7 },
  tags: ["Hot Springs", "River", "Rafting", "Under 3h Drive", "Jeep Roads", "Wildlife"],
  pros: [
    "Browns Canyon — the best family rafting river in America — ten minutes away",
    "Hot springs, a ghost town, and a paved Continental Divide drive all within 40 minutes",
    "Closest 'truly different' town to Louisville (~2:25, no I-70)",
    "Jaw-dropping in-town 14er views — the Collegiate wall looms over everything",
    "South Main river park is a made-for-kids playground of waves, beach and boulders"
  ],
  cons: [
    "Smallest dining scene in the top 5; kitchens close early",
    "Downtown and South Main are a 15-minute walk apart",
    "Very seasonal — Cottonwood Pass and rafting wind down by mid-fall",
    "Peak-summer lodging books out and prices spike"
  ],
  ideal: "Active families who want river adventure and alpine scenery by day and a low-key, unpolished small town by night.",
  lodgingAreas: [
    { name: "South Main", desc: "The new-urbanist riverfront district — whitewater park, restaurants, and the best walk-to-everything Airbnbs." },
    { name: "Historic downtown (East Main St)", desc: "Victorian homes and casitas, walkable to shops and K's Dairy Delite." },
    { name: "Nathrop / Chalk Creek Canyon", desc: "Creekside cabins near Mt. Princeton Hot Springs and the St. Elmo road." },
    { name: "Cottonwood Pass corridor (CR 306)", desc: "Mountain cabins 5–15 minutes west of town toward the pass." }
  ],
  lodging: [
    { name: "Surf Hotel & Chateau", type: "Boutique", desc: "Riverfront boutique trio on South Main with the Wesley & Rose bar-restaurant and live music.", url: "https://surfhotel.com" },
    { name: "Mt. Princeton Hot Springs Resort", type: "Family Resort", desc: "Full resort with creekside hot springs, pools and a 400-ft waterslide, 20 minutes south.", url: "https://mtprinceton.com" },
    { name: "Vista Court Cabins & Lodge", type: "Family Cabins", desc: "Top-rated family log cabins and cottages walkable to Main Street.", url: "https://www.vistacourtcabins.com" },
    { name: "Cabins at Chalk Creek", type: "Value Cabins", desc: "Historic kitchens-included cabins on a trout stream near the hot springs.", url: "https://chalkcreek-campground.com" }
  ],
  activities: [
    { n: "Browns Canyon National Monument Rafting", cat: "Rafting", d: "The classic Class III wilderness canyon run for ages ~6+, or the gentle 'Milk Run' float for ages 4+. Outfitters: River Runners, AVA, The Adventure Company.", drive: "10–20 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://whitewater.net" },
    { n: "Mt. Princeton Hot Springs", cat: "Hot Springs", d: "Natural 100°F+ pools in Chalk Creek itself, resort pools and a 400-ft waterslide. Day passes ~$65 in 2026 — pricier than old blogs say; reserve ahead.", drive: "20 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://mtprinceton.com" },
    { n: "St. Elmo Ghost Town", cat: "Historic", d: "One of the West's best-preserved ghost towns — 43 original buildings up Chalk Creek Canyon, famous for tame chipmunks that eat from kids' hands.", drive: "40 min", diff: "Easy", fam: "yes", time: "Half day", cost: "Free", url: "https://www.uncovercolorado.com/ghost-towns/saint-elmo/" },
    { n: "Cottonwood Pass", cat: "Scenic Drive", d: "Fully paved to 12,126 ft on the Continental Divide — the highest paved pass in Colorado, with a short summit walk and 360° views. Open ~June–October.", drive: "35 min to summit", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.uncovercolorado.com/scenic-drives/cottonwood-pass/" },
    { n: "Buena Vista River Park & Whitewater Park", cat: "River", d: "Surf waves, a sandy beach, boulders and a playground right on South Main — kids wade while kayakers surf.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.buenavistaco.gov" },
    { n: "Barbara Whipple Trail", cat: "Viewpoint", d: "Cross the river footbridge to a 1.5–2.5 mile loop with the best Collegiate Peaks panorama over town — prime at sunset.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.alltrails.com/us/colorado/buena-vista" },
    { n: "Ptarmigan Lake Trail", cat: "Lake", d: "6.4 miles round trip to a gorgeous alpine lake off Cottonwood Pass Road — the big-kid hike of the trip.", drive: "25 min", diff: "Hard", fam: "teens", time: "4–5 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/ptarmigan-lake-trail" },
    { n: "Browns Creek Falls", cat: "Waterfall", d: "4.4 miles round trip to a photogenic cascade in San Isabel National Forest.", drive: "30 min", diff: "Moderate", fam: "yes", time: "3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/browns-creek-falls-trail" },
    { n: "Twin Lakes & Interlaken Trail", cat: "Paddling", d: "Colorado's largest glacial lakes under Mt. Elbert — SUP and kayak rentals, plus an easy hike or paddle to the 1879 Interlaken ghost resort.", drive: "35 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.supandcycle.com" },
    { n: "Alpine Tunnel & Hancock OHV Routes", cat: "Jeep/OHV", d: "Legendary 4x4 country from St. Elmo — rent side-by-sides in town or drive a stock SUV as far as the Hancock townsite.", drive: "40 min", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$", url: "https://www.fs.usda.gov" },
    { n: "Mt. Princeton Riding Stables", cat: "Horseback", d: "Trail rides under the dramatic Chalk Cliffs of Mt. Princeton.", drive: "20 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$$", url: "https://mtprinceton.com" },
    { n: "ArkAnglers Fly Fishing", cat: "Fishing", d: "Gold Medal water on the Arkansas — guided wade trips or easy DIY town access.", drive: "5 min", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://www.arkanglers.com" },
    { n: "Midland Railroad Tunnels", cat: "Hidden Gem", d: "Drive or bike a dirt riverside road through four hand-blasted 1880s railroad tunnels above the Arkansas.", drive: "10 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.alltrails.com/us/colorado/buena-vista" },
    { n: "Bighorn & Elk Watching", cat: "Wildlife", d: "Bighorns frequent the canyon rims in Browns Canyon and along US-285; elk herds graze valley meadows at dawn.", drive: "10–20 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.blm.gov/programs/national-conservation-lands/colorado/browns-canyon" },
    { n: "Buena Vista Heritage Museum", cat: "Museum", d: "Local mining, railroad and ranching history in the 1882 courthouse.", drive: "In town", diff: "Easy", fam: "yes", time: "1 hr", cost: "$", url: "https://www.buenavistaheritage.org" },
    { n: "Eddyline Brewery", cat: "Brewery", d: "River-town brewery with wood-fired pizza and big outdoor patios on South Main — very kid-friendly.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://eddylinebrewery.com" },
    { n: "K's Dairy Delite", cat: "Bakery & Sweets", d: "The 1955 burger-and-soft-serve drive-up institution on Main Street — mandatory after rafting.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://www.ksdairydelite.com" },
    { n: "House Rock Kitchen & Wesley & Rose", cat: "Restaurant", d: "House Rock for healthy bowls and sandwiches; Wesley & Rose at the Surf Hotel for eclectic American with live music; Buena Vista Roastery for morning coffee.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "$$", url: "https://surfhotel.com" },
    { n: "Gold Rush Days & CKS Paddlefest", cat: "Festival/Market", d: "August's Gold Rush Days brings burro racing and gold panning; Memorial Day's Paddlefest kicks off river season.", drive: "In town", diff: "N-A", fam: "yes", time: "Half day", cost: "Free", url: "https://www.buenavistacolorado.org" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & the river beach", items: ["Scenic US-285 drive down (2:25)", "Walk South Main and the river park beach", "Dinner at Eddyline Brewery", "Sunset from the Barbara Whipple footbridge"] },
    { t: "Day 2 — Rafting & hot springs", items: ["Buena Vista Roastery breakfast", "Half-day Browns Canyon raft trip on morning flows", "K's Dairy Delite burgers and soft-serve", "Afternoon soak at Mt. Princeton Hot Springs (creek pools + waterslide)", "Dinner at House Rock Kitchen"] },
    { t: "Day 3 — Ghost town & the Divide", items: ["Drive Chalk Creek Canyon to St. Elmo ghost town", "Picnic, then the Cottonwood Pass summit walk (or Twin Lakes SUP)", "Dinner and live music at Wesley & Rose"] },
    { t: "Day 4 — Tunnels & home", items: ["Easy Midland Tunnels walk or bike", "Coffee and a cinnamon roll for the road", "Home via Kenosha Pass overlook"] }
  ],
  sources: [
    "https://whitewater.net/rafting-buena-vista-colorado/",
    "https://mtprinceton.com",
    "https://www.uncovercolorado.com/ghost-towns/saint-elmo/",
    "https://www.inaraft.com/blog/5-things-to-do-with-kids-in-buena-vista-this-summer/",
    "https://travellemming.com/things-to-do-in-buena-vista/",
    "https://surfhotel.com",
    "https://eddylinebrewery.com"
  ]
},

/* ─────────────────────── #6 GRAND LAKE ─────────────────────── */
{
  id: "grandlake", rank: 6, name: "Grand Lake", region: "Western Gateway, RMNP",
  tagline: "A boardwalk village on Colorado's largest natural lake — the anti-Estes",
  drive: "2 hr 15 min", miles: 97, driveMin: 135, lat: 40.2519, lng: -105.8231,
  season: "Mid-June – September (Trail Ridge Road open ~late May – mid-Oct; late Sept for aspen gold and the elk rut)",
  heroImg: "photo-1506744038136-46273834b3fb",
  costLevel: 2,
  vibe: "A tiny 1880s village with wooden boardwalks and false-front storefronts on the shore of Colorado's largest and deepest natural lake, at the quiet western gateway to Rocky Mountain National Park. Moose wander through town, a Broadway-caliber rep theatre anchors summer nights, and the west entrance sees a fraction of Estes Park's traffic.",
  whyRanked: "Grand Lake is how you get Rocky Mountain National Park without the Estes Park circus — only about 20% of park visitors use the west side, and it has Colorado's best moose viewing. Add a sandy swimming beach, three connected lakes with pontoon and kayak rentals steps from a historic boardwalk, and professional summer musicals, and it's the most complete close-in getaway. It ranks mid-list only because the dining scene is thin and, for a Boulder-county family, it's close enough to feel semi-familiar.",
  unique: "The only place in Colorado where a walkable historic boardwalk town, a swimmable sandy beach, and a national park entrance sit within blocks of each other.",
  scores: { family: 9, relax: 8, adventure: 7, scenic: 10, walk: 8, food: 6 },
  tags: ["Lake", "National Park", "Wildlife", "Walkable Downtown", "Under 3h Drive", "Paddling"],
  pros: [
    "Uncrowded west entrance to RMNP — Trail Ridge Road and the state's best moose viewing without Estes crowds",
    "Sandy swim beach, three connected lakes and boat rentals right in town",
    "Genuinely excellent professional summer theatre (Rocky Mountain Rep) — a built-in family evening",
    "Nearly everything is 0–20 minutes from your cabin",
    "Strong cabin/Airbnb stock from lakefront to forest homes"
  ],
  cons: [
    "Small dining scene (~a dozen restaurants) with summer waits; kitchens close early",
    "RMNP timed-entry reservations (9am–2pm, May 22 – Oct 12, 2026) add planning friction",
    "The 2020 East Troublesome burn scar is still visible on some west-side trails",
    "At 8,369 ft, kids may feel the altitude; afternoon thunderstorms are routine"
  ],
  ideal: "Families and couples who want a slow-paced, wildlife-rich lake-and-mountains base with boardwalk charm — and would happily trade nightlife for moose at breakfast and musicals at night.",
  lodgingAreas: [
    { name: "Downtown / lakefront (Lake & Grand Ave)", desc: "Walk-everywhere cabins and condos steps from the boardwalk, beach and marinas." },
    { name: "Columbine Lake area", desc: "Quiet private-lake neighborhood of A-frames five minutes south, many with dock access." },
    { name: "Golf course / Fairways area (CR 48)", desc: "Larger modern homes bordering national forest with aspen views." },
    { name: "Shadow Mountain Lake corridor", desc: "Waterfront homes and cabins between the two lakes — boat-in convenience." }
  ],
  lodging: [
    { name: "Grand Lake Lodge", type: "Historic Lodge", desc: "The 1920 lodge with renovated cabins and the famous front-porch view over the lake.", url: "https://www.grandlakelodge.com" },
    { name: "Western Riviera Lakeside Lodging", type: "Boutique / Lakefront", desc: "The only true lakefront lodging in town — every room faces the water, steps from the boardwalk.", url: "https://westernriv.com" },
    { name: "Gateway Inn", type: "Family", desc: "Family-friendly lodge-style hotel at the town entrance, some rooms with kitchenettes.", url: "https://gatewayinn.com" },
    { name: "Winding River Resort", type: "Cabins / Ranch", desc: "Riverside family resort three miles north with on-site horseback riding and ATV rentals.", url: "https://windingriverresort.com" }
  ],
  activities: [
    { n: "Trail Ridge Road (West Side)", cat: "Scenic Drive", d: "The highest continuous paved road in the US (12,183 ft), climbing from the Kawuneeche Valley over the Continental Divide. Timed-entry reservation required 9am–2pm in season.", drive: "5 min to entrance", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.nps.gov/romo" },
    { n: "Adams Falls via East Inlet Trail", cat: "Waterfall", d: "A crashing 55-ft cascade on an easy 0.8-mile round trip — continue to moose-filled East Meadow if legs allow. Free trailhead outside the fee area.", drive: "5 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.nps.gov/romo" },
    { n: "Grand Lake Marina Boat Rentals", cat: "Lake", d: "Pontoons, sport boats, kayaks and SUPs on Colorado's largest natural lake — Boater's Choice has run the marina since 1955; the town's Headwaters Marina is the budget option by the beach.", drive: "In town", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://www.glmarina.com" },
    { n: "Town Beach & Point Park", cat: "Picnic/Sunset", d: "One of Colorado's few sandy swim beaches, plus the grassy lakefront point that delivers the classic Grand Lake sunset over Shadow Mountain.", drive: "In town", diff: "Easy", fam: "yes", time: "1–3 hr", cost: "Free", url: "https://www.townofgrandlake.com" },
    { n: "Kawuneeche Valley Moose Safari", cat: "Wildlife", d: "A dawn or dusk drive up US-34 through the valley — the most reliable moose viewing in Colorado, plus elk and river otters.", drive: "10–20 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.nps.gov/romo" },
    { n: "Coyote Valley Trail", cat: "Hike", d: "A flat one-mile riverside gravel loop, stroller-friendly, in prime moose and elk habitat along the baby Colorado River.", drive: "15 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "$$", url: "https://www.nps.gov/romo" },
    { n: "Cascade Falls via North Inlet", cat: "Hike", d: "A gentle-graded ~6.6-mile round trip through recovering forest and meadow to a multi-tier waterfall — the best half-day hike from town.", drive: "5 min", diff: "Moderate", fam: "teens", time: "3–4 hr", cost: "Free", url: "https://www.nps.gov/romo" },
    { n: "Holzwarth Historic Site", cat: "Historic", d: "A flat 1.2-mile round-trip walk to a preserved 1920s dude ranch with original cabins and summer ranger tours.", drive: "15 min", diff: "Easy", fam: "yes", time: "1–1.5 hr", cost: "$$", url: "https://www.nps.gov/romo/planyourvisit/holzwarth-historic-site.htm" },
    { n: "Rocky Mountain Repertory Theatre", cat: "Show/Theater", d: "Professional summer-stock musicals in a modern lakeside theater — the 2026 season runs Shrek, Dirty Rotten Scoundrels and Urinetown, June–August.", drive: "In town", diff: "N-A", fam: "yes", time: "2.5 hr", cost: "$$", url: "https://www.rockymountainrep.com" },
    { n: "Kauffman House Museum", cat: "Museum", d: "A restored 1892 log hotel on the lakeshore — $5 adults, kids free, summer daily.", drive: "In town", diff: "Easy", fam: "yes", time: "45 min", cost: "$", url: "https://grandlakehistory.org" },
    { n: "Hot Sulphur Springs Resort", cat: "Hot Springs", d: "Twenty-two rustic mineral pools terraced above the Colorado River — no-frills but authentic, open year-round, and rarely crowded.", drive: "35 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.hotsulphursprings.com" },
    { n: "MAD Adventures Upper Colorado Rafting", cat: "Rafting", d: "Family-friendly Class I–II float near Kremmling — minimum age 4, half-day trips from ~$95, late May – early September.", drive: "45 min", diff: "Easy", fam: "yes", time: "4 hr", cost: "$$$", url: "https://madadventures.com" },
    { n: "Winding River Resort Horseback Rides", cat: "Horseback", d: "One- and two-hour guided trail rides (the longer one enters RMNP), plus pony rides and hayrides for little kids.", drive: "10 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$$", url: "https://windingriverresort.com" },
    { n: "On The Trail ATV Rentals", cat: "Jeep/OHV", d: "Self-guided ATV/UTV rentals onto 130+ miles of Arapaho National Forest trails toward Stillwater Pass.", drive: "10 min", diff: "Moderate", fam: "teens", time: "2–4 hr", cost: "$$$", url: "https://www.onthetrailoutfitters.com" },
    { n: "Lake Granby Fishing", cat: "Fishing", d: "Trophy lake trout on Colorado's third-largest reservoir — shore fishing, charters, and kid-friendly dock fishing at Stillwater.", drive: "15 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$", url: "https://www.fs.usda.gov/recarea/arp/recarea/?recid=28637" },
    { n: "East Shore Trail", cat: "Hidden Gem", d: "A flat lakeside path along Shadow Mountain Lake to the dam — a locals' walk with moose and eagle sightings and almost no crowds.", drive: "5 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://gograndlake.com" },
    { n: "Winter Park Summer Gondola", cat: "Gondola", d: "Ride to 10,700 ft for Continental Divide panoramas and the kids' Alpine Fairy Trail — free rides after 4pm on summer Fridays and Saturdays.", drive: "50 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.winterparkresort.com" },
    { n: "World's End Brewpub & Sagebrush BBQ", cat: "Brewery", d: "The town's craft brewpub with rotating taps, and Sagebrush BBQ & Grill — brisket, elk plates and peanut shells on the floor since 1999.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://sagebrushbbq.com" },
    { n: "Blue Water Bakery & Miyauchi's Snack Bar", cat: "Bakery & Sweets", d: "Giant breakfast bagels and chocolate croissants before the park; Miyauchi's small-batch ice cream stand is the post-hike ritual.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://www.miyauchis.com" },
    { n: "Buffalo Days (Aug 14–16, 2026)", cat: "Festival/Market", d: "The signature August weekend: western parade, buffalo BBQ feast, a 5K 'stampede,' live lakefront music and an outdoor movie.", drive: "In town", diff: "N-A", fam: "yes", time: "Varies", cost: "Free", url: "https://www.townofgrandlake.com" }
  ],
  itinerary: [
    { t: "Day 1 — Boardwalk & beach", items: ["Drive up over Berthoud Pass with a summit leg-stretch", "Walk the boardwalk and Point Park; kids swim at Town Beach", "Dinner at Sagebrush BBQ", "Miyauchi's ice cream at sunset on the lakefront"] },
    { t: "Day 2 — Rocky Mountain NP", items: ["Early Kawuneeche Valley moose drive (book timed entry or enter before 9am)", "Holzwarth Historic Site walk, then Trail Ridge Road to the Alpine Visitor Center", "Late-afternoon Adams Falls hike", "Dinner at World's End Brewpub, then a Rocky Mountain Rep musical"] },
    { t: "Day 3 — Lake day", items: ["Morning pontoon or kayak rental (calm water before noon)", "Afternoon: MAD Adventures family float, a horseback ride, or ATVs toward Stillwater Pass", "Dinner at the Historic Rapids Lodge over the rushing Tonahutu River"] },
    { t: "Day 4 — Springs on the way home", items: ["Blue Water Bakery breakfast; Kauffman House Museum", "Soak at Hot Sulphur Springs on the US-40 detour home — or exit east over Trail Ridge Road for the grand-finale drive"] }
  ],
  sources: [
    "https://careyontravels.com/grand-lake-vs-estes-park/",
    "https://www.nps.gov/romo/learn/news/trail-ridge-road-opens-for-the-season-timed-entry-reservations-required-for-trail-ridge-road-9-am-to-2-pm.htm",
    "https://www.rockymountainrep.com/",
    "https://www.glmarina.com/",
    "https://gograndlake.com/",
    "https://skyrun.com/blog/the-ultimate-family-guide-to-summer-in-grand-lake/",
    "https://www.hotsulphursprings.com/"
  ]
},

/* ─────────────────────── #7 GLENWOOD SPRINGS ─────────────────────── */
{
  id: "glenwood", rank: 7, name: "Glenwood Springs", region: "Roaring Fork Valley",
  tagline: "The world's largest hot-springs pool and a mountaintop theme park",
  drive: "2 hr 50 min", miles: 165, driveMin: 170, lat: 39.5505, lng: -107.3248,
  season: "Late May – early October (also a legit hot-springs winter trip; June and September dodge the worst I-70 crowds)",
  heroImg: "photo-1470071459604-3b5ec3a7fe05",
  costLevel: 3,
  vibe: "A historic resort town wedged into a dramatic canyon where the Colorado and Roaring Fork rivers meet — steam rising off hot springs, an 1893 grand hotel, and a mountaintop adventure park reached by gondola. Doc Holliday came here to die; your kids will come here to ride the alpine coaster.",
  whyRanked: "No destination on this list packs more guaranteed kid-delight per day: the world's largest hot-springs pool with a splash zone, Iron Mountain's 32 riverside pools, cave tours and cliff-edge coasters at Glenwood Caverns, family rafting in Glenwood Canyon, and the newly reopened Hanging Lake trail (rebuilt 2024, permits required). It ranks #7 rather than higher because it's the least 'hidden' place here — an I-70 interchange town that forum locals bluntly call touristy — so parents trade some charm for the kids' perfect week.",
  unique: "America's only mountaintop theme park, the world's largest hot-springs pool, and a rebuilt trail to Colorado's most famous turquoise lake — all in one small town.",
  scores: { family: 9, relax: 8, adventure: 8, scenic: 9, walk: 7, food: 7 },
  tags: ["Hot Springs", "Waterfalls", "Rafting", "Under 3h Drive", "Lake", "Gondola"],
  pros: [
    "Unmatched hot-springs trifecta: the big pool, Iron Mountain's riverside pools, and the Yampah vapor caves",
    "Glenwood Caverns Adventure Park is a guaranteed kid win, whatever the weather",
    "Hanging Lake is open again — fully rebuilt trail, permit system running",
    "Direct I-70 (and even Amtrak) access — no mountain-pass driving",
    "Aspen and the Maroon Bells are within day-trip range"
  ],
  cons: [
    "The most touristy town on this list — big crowds, highway noise, resort pricing",
    "Big attractions add up fast for a family of four",
    "Hanging Lake requires advance permits and is genuinely steep",
    "Downtown is pleasant but bisected by the highway and railroad"
  ],
  ideal: "Families who want a packed, attraction-rich trip where the kids are entertained every hour and soaking pools bookend each day.",
  lodgingAreas: [
    { name: "Downtown / Grand Ave core", desc: "Walk to restaurants, the pedestrian bridge and the train depot — best Airbnb zone for walkability." },
    { name: "North Glenwood (hot springs district)", desc: "Beside the Hot Springs Pool, Iron Mountain and the gondola base." },
    { name: "Four Mile Rd / South Glenwood", desc: "Cabins and larger homes toward Sunlight Mountain — quieter, 10 minutes out." },
    { name: "Carbondale corridor (20–30 min)", desc: "Ranch-style Airbnbs with Mt. Sopris views, if you want charm and will drive to the attractions." }
  ],
  lodging: [
    { name: "Hotel Colorado", type: "Historic / Landmark", desc: "The 1893 'grande dame' across from the Hot Springs Pool — Teddy Roosevelt slept here.", url: "https://www.hotelcolorado.com" },
    { name: "Glenwood Hot Springs Lodge", type: "Family Resort", desc: "Modern lodge with unlimited Hot Springs Pool admission included.", url: "https://www.hotspringspool.com" },
    { name: "Hotel Denver", type: "Boutique", desc: "Restored historic boutique hotel opposite the Amtrak depot, attached to the Glenwood Canyon Brewpub.", url: "https://www.thehoteldenver.com" },
    { name: "The Hideout Cabins", type: "Family Cabins", desc: "Family cabins on Four Mile Road — quiet, with play areas.", url: "https://www.thehideoutglenwood.com" }
  ],
  activities: [
    { n: "Glenwood Hot Springs Pool", cat: "Hot Springs", d: "The world's largest hot-springs pool — 405 feet long — plus the Sopris Splash Zone kids' waterpark area.", drive: "In town", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://www.hotspringspool.com" },
    { n: "Iron Mountain Hot Springs", cat: "Hot Springs", d: "32 soaking pools terraced above the Colorado River, including a 16-pool family section. (The new WorldSprings section is 21+ only.)", drive: "5 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$$", url: "https://www.ironmountainhotsprings.com" },
    { n: "Glenwood Caverns Adventure Park", cat: "Gondola", d: "A gondola to America's only mountaintop theme park: cave tours, the Alpine Coaster, the Cliffhanger coaster and the Giant Canyon Swing over the canyon rim.", drive: "5 min to base", diff: "Easy", fam: "yes", time: "Half–full day", cost: "$$$", url: "https://www.glenwoodcaverns.com" },
    { n: "Hanging Lake", cat: "Waterfall", d: "The turquoise travertine lake with Bridal Veil Falls pouring over its rim. The trail was fully rebuilt in 2024 and is open with timed permits (~$12/person — book well ahead). Steep but short: 1.2 miles up.", drive: "15 min + shuttle", diff: "Hard", fam: "yes", time: "3–4 hr", cost: "$", url: "https://visitglenwood.com/hanginglake/" },
    { n: "Glenwood Canyon Rafting", cat: "Rafting", d: "Shoshone's splashy Class III rapids or mellow Grizzly Creek floats for young kids, with Defiance Rafting or Blue Sky Adventures.", drive: "10–15 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://www.raftdefiance.com" },
    { n: "Glenwood Canyon Recreation Path", cat: "Biking", d: "A 16-mile paved path through the canyon beside the Colorado River — rent bikes downtown and ride as far as the kids last.", drive: "In town", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://visitglenwood.com" },
    { n: "Grizzly Creek Trail", cat: "Hike", d: "A creekside canyon trail under towering cliffs — go as far as you like, up to 6.8 miles round trip.", drive: "10 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://visitglenwood.com/things-to-do/grizzly-creek/" },
    { n: "Doc Holliday Grave Trail", cat: "Historic", d: "A 0.8-mile round trip from downtown up to Linwood Cemetery and the gunslinger's memorial.", drive: "Walk", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://visitglenwood.com/things-to-do/doc-holliday/" },
    { n: "Rifle Falls State Park", cat: "Waterfall", d: "A 70-ft triple waterfall with limestone caves kids can scramble into, on an easy 1.7-mile loop. Arrive early — it fills to capacity.", drive: "45 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$", url: "https://cpw.state.co.us/state-parks/rifle-falls-state-park" },
    { n: "Yampah Spa Vapor Caves", cat: "Hidden Gem", d: "Natural underground steam caves used by the Ute for centuries — better for parents and teens than young kids.", drive: "3 min", diff: "Easy", fam: "teens", time: "1–2 hr", cost: "$$", url: "https://www.yampahspa.com" },
    { n: "Glenwood Adventure Company Jeep Tours", cat: "Jeep/OHV", d: "Guided jeep and side-by-side tours plus horseback rides into the Flat Tops country.", drive: "5 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://www.glenwoodadventure.com" },
    { n: "Maroon Bells Day Trip", cat: "Viewpoint", d: "Colorado's most photographed peaks — about an hour to Aspen Highlands, then the reserved shuttle to Maroon Lake. Book reservations well ahead.", drive: "60 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.aspenchamber.org/plan-trip/trip-highlights/maroon-bells" },
    { n: "Roaring Fork Anglers", cat: "Fishing", d: "Gold Medal water on the Roaring Fork and Colorado — guided wade or float trips.", drive: "5 min", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://www.roaringforkanglers.com" },
    { n: "Frontier Historical Museum", cat: "Museum", d: "A small downtown museum with Doc Holliday and pioneer-era artifacts.", drive: "Walk", diff: "Easy", fam: "yes", time: "1 hr", cost: "$", url: "https://glenwoodhistory.com" },
    { n: "Two Rivers Park", cat: "Picnic/Sunset", d: "A grassy point at the confluence of the Colorado and Roaring Fork — playground, river beach and sunset views.", drive: "3 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://visitglenwood.com" },
    { n: "Glenwood Vaudeville Revue", cat: "Show/Theater", d: "A goofy family dinner-theater comedy revue — a reliably silly kid-pleaser.", drive: "Walk", diff: "N-A", fam: "yes", time: "Evening", cost: "$$", url: "https://www.gvrshow.com" },
    { n: "Glenwood Canyon Brewpub", cat: "Brewery", d: "The downtown brewpub attached to Hotel Denver — house beers and a solid family menu.", drive: "Walk", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.glenwoodcanyon.com" },
    { n: "Sweet Coloradough & Bluebird Café", cat: "Bakery & Sweets", d: "Sweet Coloradough's donuts were called Colorado's best by Travel + Leisure; Bluebird covers the coffee, Kaleidoscoops the ice cream.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://sweetcoloradough.com" },
    { n: "The Pullman & Slope and Hatch", cat: "Restaurant", d: "The Pullman for contemporary American; Slope & Hatch for tacos and gourmet dogs; Riviera Scratch Kitchen holds 20+ Locals' Choice awards.", drive: "Walk", diff: "N-A", fam: "yes", time: "Evening", cost: "$$", url: "https://www.thepullmangws.com" },
    { n: "Strawberry Days (mid-June)", cat: "Festival/Market", d: "Colorado's oldest civic festival — parade, carnival and live music in Sayre Park.", drive: "Walk", diff: "N-A", fam: "yes", time: "Half day", cost: "Free", url: "https://strawberrydaysglenwood.com" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & twilight soak", items: ["I-70 west through Glenwood Canyon", "Stroll the pedestrian bridge and Grand Avenue", "Casual dinner at Slope & Hatch", "Twilight soak at Iron Mountain Hot Springs (family side)"] },
    { t: "Day 2 — Hanging Lake & the big pool", items: ["Sweet Coloradough donuts early", "Permit hike to Hanging Lake (or Grizzly Creek with littles)", "Lunch at Glenwood Canyon Brewpub", "Afternoon at the Hot Springs Pool and Splash Zone", "Dinner at The Pullman, then the Vaudeville Revue"] },
    { t: "Day 3 — Mountaintop & the river", items: ["Glenwood Caverns Adventure Park most of the day — gondola, cave tour, alpine coaster", "Late-afternoon family float with Defiance Rafting", "Dinner at Riviera Scratch Kitchen; sunset dessert picnic at Two Rivers Park"] },
    { t: "Day 4 — Doc Holliday & home", items: ["Doc Holliday Grave Trail and the Frontier Museum", "Coffee at Bluebird Café", "Home on I-70 with a Georgetown break"] }
  ],
  sources: [
    "https://visitglenwood.com/blog/2025/04/whats-new-for-summer-2025-in-glenwood-springs/",
    "https://visitglenwood.com/hanginglake/",
    "https://www.glenwoodcaverns.com",
    "https://www.ironmountainhotsprings.com",
    "https://www.hotspringspool.com",
    "https://www.tripadvisor.com/ShowTopic-g28927-i252-k10442858-o10-Glenwood_Springs_vs_Steamboat_Springs-Colorado.html",
    "https://cpw.state.co.us/state-parks/rifle-falls-state-park"
  ]
},

/* ─────────────── #8 CARBONDALE & REDSTONE ─────────────── */
{
  id: "carbondale", rank: 8, name: "Carbondale & Redstone", region: "Crystal River Valley",
  tagline: "The connoisseur's valley — a castle, coke ovens and a free riverside hot spring",
  drive: "3 hr 5 min", miles: 170, driveMin: 185, lat: 39.4022, lng: -107.2112,
  season: "June – mid-October (late September over McClure Pass is among Colorado's best aspen displays; skip May runoff, when Penny Hot Springs washes out)",
  heroImg: "photo-1470770841072-f978cf4d019e",
  costLevel: 2,
  alert: "A few valley details change season to season — Redstone Inn hours, Avalanche Ranch day-soak slots, Crystal Mill tours and Filoha Meadows wildlife closures — so double-check the linked sites before you book. This entry relies partly on unverified 2026 details; treat specifics as 'confirm before you go.'",
  vibe: "A dead-end-paradise valley where CO-133 winds past a free riverside hot spring, 1890s beehive coke ovens and a Tudor castle before topping out at McClure Pass. Carbondale is a working ranch-town-turned-arts-town under the massive twin summits of Mount Sopris; Redstone is a one-street Victorian company village of ninety people where kids walk from cabin to river to candy store.",
  whyRanked: "This is the list's insider pick — Aspen's landscapes without Aspen's prices, traffic or scene. You get two hot-springs styles ten minutes apart (wild, free Penny Hot Springs and Avalanche Ranch's reserved tiered pools), Colorado's most photographed structure (the Crystal Mill), one of its best Main Street food scenes for a town this size, and Glenwood's pools twenty minutes away when the kids demand waterslides. It ranks #8 because it has no anchor kid-attraction of its own and the tiny Redstone lodging stock books out months ahead.",
  unique: "The only destination where a certified arts-district Main Street, a coal baron's castle, a marble-quarry ghost valley and a free natural hot spring share one 30-mile road.",
  scores: { family: 8, relax: 9, adventure: 8, scenic: 10, walk: 7, food: 8 },
  tags: ["Hot Springs", "Hidden Gem", "Arts & Culture", "Scenic Drives", "Wildlife", "River"],
  pros: [
    "Ridiculous scenery density: hot springs, waterfall, castle, coke ovens and the Crystal Mill along one road under Mt. Sopris",
    "Authentic and uncrowded — real community feel with First Fridays, Mountain Fair and community radio",
    "Two hot-springs styles in ten minutes: free-and-wild Penny, reserved-and-comfy Avalanche Ranch",
    "Great geometry: Glenwood's pools 20 minutes, Maroon Bells ~50 minutes, calmer and cheaper lodging than either",
    "Genuinely strong small-town food — Village Smithy breakfasts, Phat Thai, Slow Groovin' BBQ"
  ],
  cons: [
    "Tiny lodging inventory in Redstone and at Avalanche Ranch — book months out for summer and fall weekends",
    "The Crystal Mill needs 4WD, a paid jeep tour or a hard hike — it's not a drive-up sight",
    "Several anchor businesses run seasonal or changing hours — plans need flexibility",
    "No nightlife or resort amenities; action-hungry teens may need the Glenwood add-on"
  ],
  ideal: "A hot-springs-loving family (kids ~5–15) that wants big Rockies scenery, wildlife and a walkable small-town base without resort crowds — and doesn't mind a dirt road or a booked-ahead soak.",
  lodgingAreas: [
    { name: "Carbondale downtown / Main Street", desc: "Walk to Village Smithy, Bonfire Coffee, the breweries and First Fridays — best base for walking to dinner." },
    { name: "Redstone village", desc: "Cabins and historic cottages on Redstone Boulevard along the Crystal River — magical, quiet, tiny inventory." },
    { name: "Missouri Heights", desc: "Mesa-top ranch VRBOs with huge Sopris views, sunsets and dark skies; 10–15 minutes from everything." },
    { name: "Marble", desc: "End-of-the-road cabins near Beaver Lake — best for Crystal Mill access and total unplugging." }
  ],
  lodging: [
    { name: "Avalanche Ranch Cabins & Hot Springs", type: "Cabins / Hot Springs", desc: "Storybook log cabins with three tiered natural hot-spring pools — the valley's signature family stay; books out months ahead.", url: "https://www.avalancheranch.com" },
    { name: "The Distillery Inn (Marble Distilling)", type: "Boutique", desc: "Five luxe suites above the distillery on Carbondale's Main Street — a parents' splurge.", url: "https://www.marbledistilling.com" },
    { name: "Redstone Inn", type: "Historic", desc: "The landmark 1902 Tudor clock-tower inn built for coal baron J.C. Osgood — confirm current hours when booking.", url: "https://www.redstoneinn.com" },
    { name: "Comfort Inn & Suites Carbondale", type: "Value", desc: "The town's reliable budget option, with pool and breakfast.", url: "https://www.choicehotels.com" }
  ],
  activities: [
    { n: "CO-133 West Elk Loop & McClure Pass", cat: "Scenic Drive", d: "The state scenic byway up the Crystal River past the coke ovens and Hays Creek Falls to 8,755-ft McClure Pass — world-class aspen color in late September.", drive: "0–40 min", diff: "Easy", fam: "yes", time: "1–3 hr", cost: "Free", url: "https://www.colorado.com/colo-road-trips/explore-outdoors-marble-redstone-carbondale" },
    { n: "Crystal Mill & Marble", cat: "Jeep/OHV", d: "The most-photographed structure in Colorado — an 1893 powerhouse on a cliff above the Crystal River, reached by high-clearance 4WD, a guided jeep tour from Marble, mountain bike or a stout hike. Small fee for close-up access.", drive: "45 min to Marble + tour", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://www.colorado.com/articles/marble-crystal-mill-colorado" },
    { n: "Penny Hot Springs", cat: "Hot Springs", d: "Free, undeveloped riverside hot pools on the Crystal River, with an improved county parking area. Rocks get rearranged each season after runoff; go mornings with kids.", drive: "15 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://pitkincounty.com" },
    { n: "Avalanche Ranch Day Soak", cat: "Hot Springs", d: "Three terraced pools (hot to warm) with knockout Sopris-range views. Non-guest day soaks are limited-capacity and advance-reservation only — they sell out.", drive: "20 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.avalancheranch.com" },
    { n: "Redstone Coke Ovens", cat: "Historic", d: "Rows of restored 1890s beehive coke ovens at the entrance to Redstone — a free roadside stop with interpretive signs kids genuinely like.", drive: "20 min", diff: "Easy", fam: "yes", time: "15–30 min", cost: "Free", url: "https://www.redstonecolorado.com" },
    { n: "Redstone Castle Tour", cat: "Historic", d: "Guided tours of Cleveholm Manor, coal magnate J.C. Osgood's 42-room Tudor mansion with Tiffany fixtures and gold-leaf ceilings. Seasonal schedule — check ahead.", drive: "25 min", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "$$", url: "https://www.theredstonecastle.com" },
    { n: "Hays Creek Falls", cat: "Waterfall", d: "A pretty roadside waterfall on CO-133 just south of Redstone — a two-minute walk from the pullout.", drive: "25 min", diff: "Easy", fam: "yes", time: "15–30 min", cost: "Free", url: "https://www.colorado.com" },
    { n: "Red Hill / Mushroom Rock", cat: "Hike", d: "Carbondale's hometown trail: a ~2.5-mile loop to Mushroom Rock with the classic full-frontal Mt. Sopris view. Best at sunset.", drive: "5 min", diff: "Moderate", fam: "yes", time: "1.5–2 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/red-hill-loop" },
    { n: "Thomas Lakes Trail (lower section)", cat: "Hike", d: "The Mt. Sopris approach from Dinkle Lake — the first 1–2 miles of meadow and aspen make a fine family out-and-back with valley views.", drive: "30 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.fs.usda.gov" },
    { n: "Filoha Meadows Preserve", cat: "Wildlife", d: "Geothermal meadows near Redstone with fireflies in early summer and the valley's best odds of bighorn sheep on the cliffs. Seasonal wildlife closures apply.", drive: "15 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://pitkincounty.com" },
    { n: "Beaver Lake & Marble Mill Site", cat: "Lake", d: "A small no-wake lake at the edge of Marble for paddling and shore fishing, beside the ruins where Yule marble for the Lincoln Memorial was finished.", drive: "45 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "Free", url: "https://townofmarble.colorado.gov" },
    { n: "Roaring Fork Family Rafting", cat: "Rafting", d: "Class II–III family floats from Carbondale toward Glenwood with Sopris views, via Defiance Rafting or Blazing Adventures.", drive: "10–20 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://www.raftdefiance.com" },
    { n: "Rio Grande Trail by Bike", cat: "Biking", d: "The 42-mile paved rail-trail from Glenwood to Aspen runs right through town — flat, car-free family riding along the Roaring Fork. Rentals downtown.", drive: "In town", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://www.rfta.com/rio-grande-trail/" },
    { n: "Alpine Angling Fly Fishing", cat: "Fishing", d: "The Roaring Fork is Gold Medal water through Carbondale; guided family wade trips, or the Crystal for small wild trout.", drive: "0–10 min", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://alpineangling.com" },
    { n: "First Fridays & the Creative District", cat: "Festival/Market", d: "Gallery-and-live-music street evenings each month, a Wednesday summer farmers market, True Nature's free peace garden, and late July's Mountain Fair.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "Free", url: "https://carbondalecreativedistrict.com" },
    { n: "Marble Distilling & Roaring Fork Beer Co.", cat: "Brewery", d: "Award-winning small-batch distillery tastings for the parents, plus the local taproom scene — kid-tolerant patios.", drive: "In town", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.marbledistilling.com" },
    { n: "The Village Smithy", cat: "Restaurant", d: "Legendary breakfasts in the old blacksmith shop — the valley's essential morning; Phat Thai and Mi Casita cover dinner, White House Pizza the family night.", drive: "In town", diff: "N-A", fam: "yes", time: "1 hr", cost: "$$", url: "https://www.villagesmithy.com" },
    { n: "Slow Groovin' BBQ (Marble)", cat: "Restaurant", d: "The Marble institution — brisket and ribs at the end of the road; Propaganda Pie does wood-fired pizza in Redstone.", drive: "45 min", diff: "N-A", fam: "yes", time: "1.5 hr", cost: "$$", url: "https://www.slowgroovinbbq.com" },
    { n: "Bonfire Coffee & Redstone General Store", cat: "Coffee", d: "Cortados and breakfast burritos on Main Street; the Redstone General Store handles candy and ice cream for the boulevard stroll.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://bonfirecoffee.com" },
    { n: "Glenwood Pools Add-on", cat: "Hot Springs", d: "Twenty minutes north: the world's largest hot-springs pool and its kids' splash zone — rainy-day insurance for the whole trip.", drive: "20 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://www.hotspringspool.com" }
  ],
  itinerary: [
    { t: "Day 1 — Redstone Boulevard", items: ["Arrive via Glenwood Canyon and CO-133", "Coke ovens stop, then stroll Redstone Boulevard; General Store ice cream", "Dinner at Propaganda Pie (Redstone) or White House Pizza (Carbondale)", "Sunset from Red Hill if energy allows"] },
    { t: "Day 2 — Crystal River day", items: ["Bonfire Coffee to go; morning soak at Penny Hot Springs", "Hays Creek Falls and the McClure Pass viewpoint", "Marble: Slow Groovin' BBQ lunch, Mill Site Park, skip rocks at Beaver Lake — or the Crystal Mill jeep tour", "Reserved evening soak at Avalanche Ranch; dinner in Carbondale"] },
    { t: "Day 3 — Carbondale day", items: ["Breakfast at The Village Smithy", "Half-day Roaring Fork raft float or a Rio Grande Trail bike ride", "True Nature peace garden + Main Street galleries; parents split a Marble Distilling tasting", "Dinner at Phat Thai; First Friday street party if the calendar cooperates"] },
    { t: "Day 4 — Bighorns & home", items: ["Filoha Meadows morning walk to look for bighorn sheep", "Bonfire burritos, then an optional Glenwood Hot Springs stop on the drive home"] }
  ],
  sources: [
    "https://www.uncovercolorado.com/towns/redstone/",
    "https://www.colorado.com/colo-road-trips/explore-outdoors-marble-redstone-carbondale",
    "https://www.tripadvisor.com/Attraction_Review-g33342-d269856-Reviews-West_Elk_Loop_Scenic_Byway-Carbondale_Colorado.html",
    "https://www.avalancheranch.com",
    "https://carbondalecreativedistrict.com",
    "https://pitkincounty.com",
    "https://www.villagesmithy.com"
  ]
},

/* ─────────────────────── #9 TELLURIDE ─────────────────────── */
{
  id: "telluride", rank: 9, name: "Telluride", region: "San Juan Mountains",
  tagline: "A box-canyon dream with a free gondola and waterfalls above Main Street",
  drive: "7 hr 0 min", miles: 350, driveMin: 420, lat: 37.9375, lng: -107.8123,
  season: "Mid-June – September (wildflowers July, aspens late Sept; the free gondola pauses in shoulder seasons)",
  heroImg: "photo-1519681393784-d120267933ba",
  costLevel: 4,
  vibe: "Telluride sits at the dead end of a box canyon walled by 13,000-ft peaks, with Colorado's tallest free-falling waterfall visible from Main Street. A National Historic Landmark mining town — Butch Cassidy robbed his first bank here — fused with a low-key-glam resort, connected to Mountain Village by the only free public gondola in America.",
  whyRanked: "On raw scenery and walkability, Telluride is untouchable — Travel + Leisure's #6 small town in America for a weekend getaway, with no chain stores, waterfall hikes starting in town, and a gondola that costs nothing. It sits at #9 for honest reasons: it's the longest common drive on this list (~7 hours), the most expensive lodging in Colorado, and Ouray delivers similar San Juan drama with hot springs for far less. Go when you can add a fourth night — or when only the best backdrop will do.",
  unique: "The only free public transit gondola in the US, Colorado's tallest free-falling waterfall (Bridal Veil, 365 ft), and a town where every street ends in a wall of peaks.",
  scores: { family: 8, relax: 7, adventure: 9, scenic: 10, walk: 9, food: 8 },
  tags: ["Waterfalls", "Gondola", "Walkable Downtown", "Jeep Roads", "Festival Town", "Arts & Culture"],
  pros: [
    "Arguably Colorado's most dramatic town setting — box canyon, waterfalls, 13ers from every street",
    "Free gondola plus a compact walkable downtown: park once and skip the car",
    "Huge activity range — easy waterfall walks to jeep passes, via ferrata, ghost towns",
    "No chain stores or traffic lights; genuinely good food scene",
    "World-class festivals (Bluegrass June 18–21, Film Festival Sept 4–7, 2026) if you time it"
  ],
  cons: [
    "~7 hours from Louisville — a real commitment for 3 nights",
    "The most expensive lodging and dining on this list; festival weekends sell out a year out",
    "8,750–9,500 ft altitude can hit kids on day one",
    "2026 quirks: bike park closed all summer for the Lift 4 upgrade; gondola offline in shoulder seasons"
  ],
  ideal: "An active family — ideally with adventure-hungry kids 6+ — that wants jaw-dropping scenery and a splurge-worthy walkable base, and doesn't mind the drive or resort prices.",
  lodgingAreas: [
    { name: "Downtown Telluride", desc: "Walk to everything — Main Street, trailheads, the gondola. Victorian homes and condos; priciest but the best car-free base." },
    { name: "Mountain Village", desc: "Modern alpine village at 9,500 ft — quieter, family pools, 13 minutes to town by free gondola." },
    { name: "Lawson Hill / Two Rivers", desc: "Budget-friendlier townhomes three miles west with a free shuttle, next to Telluride Brewing." },
    { name: "Aldasoro Ranch", desc: "Larger private homes with big San Sophia views ten minutes out — car needed." }
  ],
  lodging: [
    { name: "New Sheridan Hotel", type: "Historic Boutique", desc: "The 1895 landmark on Main Street with rooftop hot tubs and the Chop House.", url: "https://newsheridan.com" },
    { name: "Madeline Hotel & Residences", type: "Luxury", desc: "Mountain Village's Auberge flagship — pool, ski valet, surprisingly family-friendly.", url: "https://aubergeresorts.com/madeline" },
    { name: "The Peaks Resort & Spa", type: "Family Resort", desc: "Big Mountain Village resort with a huge spa and an indoor-outdoor pool with waterslide.", url: "https://thepeaksresort.com" },
    { name: "Hotel Telluride", type: "Boutique / Value", desc: "Comfortable boutique on the east end of town, three blocks from Main Street.", url: "https://thehoteltelluride.com" }
  ],
  activities: [
    { n: "The Free Gondola", cat: "Gondola", d: "The only free public gondola in the US — a 13-minute ride over the ridge with the Station St. Sophia overlook at 10,540 ft. Summer 2026 season: May 21 – Oct 25, 6:30am to midnight.", drive: "In town", diff: "Easy", fam: "yes", time: "30–60 min", cost: "Free", url: "https://www.telluride.com/discover/the-gondola/" },
    { n: "Bridal Veil Falls", cat: "Waterfall", d: "Colorado's tallest free-falling waterfall (365 ft) at the head of the box canyon — hike the 1.8-mile road or the newer 1.2-mile trail from the Idarado lot.", drive: "10 min to trailhead", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.telluride.com/activity/bridal-veil-falls" },
    { n: "Cornet Creek Falls", cat: "Hidden Gem", d: "A tiny 0.4-mile walk from the top of Aspen Street to an 80-ft falls right above downtown — perfect with little kids.", drive: "In town", diff: "Easy", fam: "yes", time: "30–45 min", cost: "Free", url: "https://www.alltrails.com/us/colorado/telluride" },
    { n: "Bear Creek Falls Trail", cat: "Hike", d: "The classic: 4.8 miles round trip up a wide old wagon road from South Pine Street to a big waterfall — doable for school-age kids.", drive: "Walk from town", diff: "Moderate", fam: "yes", time: "2.5–3 hr", cost: "Free", url: "https://telluridemountainclub.org" },
    { n: "Jud Wiebe Trail", cat: "Viewpoint", d: "A ~3-mile loop from the north end of Aspen Street with the best over-town views — a steady 1,200-ft climb.", drive: "In town", diff: "Moderate", fam: "yes", time: "1.5–2 hr", cost: "Free", url: "https://www.alltrails.com/us/colorado/telluride" },
    { n: "River Trail & Valley Floor", cat: "Wildlife", d: "A flat path along the San Miguel through town and the protected Valley Floor — beaver ponds, elk herds and marmots at dawn and dusk.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.telluride.com" },
    { n: "Imogene Pass & Tomboy Ghost Town 4x4 Tour", cat: "Jeep/OHV", d: "A guided open-air 4WD up Tomboy Road past the 11,500-ft townsite ruins to 13,114-ft Imogene Pass, with Telluride Outside or Dave's Mountain Tours.", drive: "Pickup in town", diff: "Moderate", fam: "yes", time: "Half day", cost: "$$$", url: "https://tellurideoutside.com" },
    { n: "Trout Lake Paddleboarding", cat: "Paddling", d: "Guided SUP and inflatable-kayak tours on postcard-perfect Trout Lake under Lizard Head Peak — minimum age 5, with Mild to Wild.", drive: "25–30 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://mild2wildrafting.com" },
    { n: "Alta Lakes & Ghost Town", cat: "Lake", d: "A high-clearance road past a preserved 1870s mining ghost town to three alpine lakes at 11,300 ft — picnic and shoreline fishing.", drive: "40–45 min", diff: "Moderate", fam: "yes", time: "Half day", cost: "Free", url: "https://www.telluride.com/activity/alta-lakes/" },
    { n: "Last Dollar Road", cat: "Scenic Drive", d: "The famous aspen-lined dirt road to Dallas Divide with ranch-and-Wilson-Peak views — unbeatable in late September (high-clearance, dry weather).", drive: "10 min to start", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.uncovercolorado.com/scenic-drives/last-dollar-road/" },
    { n: "Lizard Head Pass / San Juan Skyway", cat: "Scenic Drive", d: "The paved All-American Byway over 10,222-ft Lizard Head Pass toward Rico and Dolores — one of America's great drives.", drive: "Starts in town", diff: "Easy", fam: "yes", time: "2 hr+", cost: "Free", url: "https://www.codot.gov" },
    { n: "San Miguel River Rafting", cat: "Rafting", d: "A splashy, family-friendly Class II–III snowmelt river with a short season (roughly late May – mid-July) — book early summer.", drive: "15–30 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://mild2wildrafting.com" },
    { n: "Telluride Via Ferrata", cat: "Adventure", d: "The iron-rung traverse across the canyon wall 500 ft above the valley — guided with Mountain Trip or San Juan Mountain Guides, roughly ages 13+.", drive: "10 min", diff: "Hard", fam: "teens", time: "4–5 hr", cost: "$$$$", url: "https://mountaintrip.com" },
    { n: "Telluride Historical Museum", cat: "Museum", d: "An 1896 miners' hospital turned award-winning museum of mining, avalanches and ski history — a great 45-minute family stop.", drive: "In town", diff: "Easy", fam: "yes", time: "1 hr", cost: "$", url: "https://telluridemuseum.org" },
    { n: "Mountain Village Adventure Center", cat: "Adventure", d: "Car-free Village Center with a ropes course, bungee trampoline and disc golf, plus a guided zipline Canopy Tour. (The bike park is closed for summer 2026 during the Lift 4 upgrade.)", drive: "13 min by gondola", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://tellurideskiresort.com/summer/" },
    { n: "Ride with Roudy Horseback", cat: "Horseback", d: "Trail rides with 40-year local legend Roudy Roudebush, now based in Norwood.", drive: "45 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$$", url: "https://www.ridewithroudy.com" },
    { n: "Telluride Brewing Co.", cat: "Brewery", d: "The award-winning taproom in Lawson Hill (Face Down Brown, Fishwater) with a kid-tolerant patio. (The old downtown Smugglers brewpub has closed.)", drive: "5–10 min", diff: "N-A", fam: "yes", time: "1 hr", cost: "$$", url: "https://telluridebrewingco.com" },
    { n: "Baked in Telluride & The Coffee Cowboy", cat: "Bakery & Sweets", d: "Donuts, bagels and pastries at the 1977 institution; espresso from the green cart at the gondola plaza.", drive: "In town", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://bakedintelluride.com" },
    { n: "Brown Dog Pizza, Chop House & Allred's", cat: "Restaurant", d: "World-champion Detroit-style pizza for family night, the New Sheridan's Chop House for steak, and Allred's at the top of the gondola for a sunset splurge.", drive: "In town", diff: "N-A", fam: "yes", time: "Evening", cost: "$$$", url: "https://browndogpizza.com" },
    { n: "Town Park & Farmers Market", cat: "Festival/Market", d: "Playground, pond and free summer concerts at the canyon head; the Farmers Market runs Fridays late May – early October. Bluegrass (June) and Film Fest (Sept) take over the town.", drive: "In town", diff: "Easy", fam: "yes", time: "Flexible", cost: "Free", url: "https://thetelluridefarmersmarket.com" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & the gondola", items: ["Full-day scenic drive out (US-285 → US-50 → CO-145)", "Stretch legs on the River Trail", "Free gondola to Station St. Sophia for sunset", "Brown Dog Pizza and a Colorado Avenue stroll"] },
    { t: "Day 2 — Canyon day", items: ["Coffee Cowboy espresso + Baked in Telluride donuts", "Morning Bear Creek Falls hike (or Jud Wiebe for views)", "Picnic in Town Park", "Half-day Imogene Pass–Tomboy ghost town jeep tour", "Dinner at Chop House"] },
    { t: "Day 3 — High country", items: ["Drive Lizard Head Pass", "Guided Trout Lake paddleboarding (or early-summer San Miguel rafting)", "4WD detour to Alta Lakes ghost town for a picnic", "Gondola up to Allred's for a sunset splurge dinner"] },
    { t: "Day 4 — One last waterfall", items: ["Quick Cornet Creek Falls walk", "Pastries for the road", "Drive home via Last Dollar Road and Dallas Divide"] }
  ],
  sources: [
    "https://www.telluride.com/discover/the-gondola/",
    "https://www.aol.com/news/why-colorado-towns-among-best-110155766.html",
    "https://telluridemountainclub.org/bridal-veil-creek-trail/",
    "https://tellurideoutside.com/guide-services/4wd-tours/",
    "https://tellurideskiresort.com/summer/",
    "https://mild2wildrafting.com/adventures/telluride-paddle-board-and-kayak-tours",
    "https://www.telluridefilmfestival.org/"
  ]
},

/* ─────────────────────── #10 PAGOSA SPRINGS ─────────────────────── */
{
  id: "pagosa", rank: 10, name: "Pagosa Springs", region: "Southern San Juans",
  tagline: "The world's deepest hot spring, terraced on a riverbank",
  drive: "5 hr 30 min", miles: 291, driveMin: 330, lat: 37.2694, lng: -107.0098,
  season: "Mid-June – September (aspens on Wolf Creek Pass late Sept – early Oct; also a magical snowy-soak winter trip)",
  heroImg: "photo-1441974231531-c6227db76b6e",
  costLevel: 2,
  vibe: "A small, unpolished San Juan river town built around the world's deepest measured geothermal spring, with steaming pools terraced right on the San Juan River in the middle of downtown. Uncrowded, affordable and genuinely Western — you can soak, tube a river and hike to a waterfall within minutes of Main Street.",
  whyRanked: "Nowhere in Colorado does the soak-hike-float rhythm better or cheaper: The Springs Resort's 50+ pools (freshly expanded in 2025), the quirky rooftop tubs at Overlook, a $0 riverside soak at Nathan's Hippy Dip, Treasure Falls twenty minutes away and a Chacoan national monument at 25. It's #10 because honest forum consensus is that beyond springs, river and forest there's less 'town' here — the downtown is a strip, not a historic grid — making it the perfect relaxation pick rather than the best all-rounder.",
  unique: "The world's deepest measured geothermal spring (the 'Mother Spring'), free soaking pools in the river downtown, and a Chacoan great house perched between twin rock spires 25 minutes away.",
  scores: { family: 9, relax: 9, adventure: 8, scenic: 9, walk: 6, food: 6 },
  tags: ["Hot Springs", "River", "Waterfalls", "Wildlife", "Hidden Gem"],
  pros: [
    "Hot springs for every budget and mood — luxe resort, quirky rooftop bathhouse, and free riverside pools, all walkable",
    "Real variety within an hour: waterfalls, a Chacoan national monument, an alpine reservoir, river tubing, a wildlife rescue park",
    "Far less crowded and cheaper than Glenwood, Steamboat or the I-70 resorts",
    "Very kid-friendly pacing — most signature activities are short, easy and water-based",
    "The Wolf Creek Pass drive in is a highlight, not a chore"
  ],
  cons: [
    "~5.5 hours from the Front Range, including mountain-pass driving",
    "Small dining scene with limited late-night options and some recent closures",
    "Best hikes and lakes need gravel forest roads — check road status after 2025 flood damage",
    "The town spreads thin along US-160 outside the walkable core"
  ],
  ideal: "A family (kids 5+) that wants a slow-paced, soak-hike-float getaway with real Western small-town character, and doesn't mind a long scenic drive to escape the crowds.",
  lodgingAreas: [
    { name: "Downtown / Hot Springs Blvd", desc: "Walk to the springs, Riverwalk, restaurants and the free riverside soaking pools — the no-driving-evenings base." },
    { name: "San Juan River corridor", desc: "Riverfront cabins and small lodges with fishing access just east of downtown." },
    { name: "Pagosa Lakes / Uptown", desc: "The bulk of the Airbnb/VRBO homes — quieter, near supermarkets, a short drive to downtown." },
    { name: "Piedra Road / Hatcher Lake", desc: "Cabins near trailheads and Williams Creek, with dark skies and elk in the meadows." }
  ],
  lodging: [
    { name: "The Springs Resort & Spa", type: "Luxury Resort", desc: "The flagship geothermal resort — its 2025 expansion added 78 rooms and 25+ pools, with 24/7 soaking for overnight guests.", url: "https://www.pagosahotsprings.com" },
    { name: "RiverWalk Inn", type: "Boutique", desc: "A renovated riverside inn downtown with breakfast, hot tub and sauna, walkable to everything.", url: "https://pagosariverwalkinn.com" },
    { name: "Healing Waters Resort & Spa", type: "Value / Springs", desc: "Old-school motel with its own hot mineral pool downtown.", url: "https://pshotsprings.com" },
    { name: "Alpine Inn", type: "Value", desc: "A clean, family-owned budget motel on the uptown side.", url: "https://alpineinnofpagosasprings.com" }
  ],
  activities: [
    { n: "The Springs Resort Day Soak", cat: "Hot Springs", d: "Twenty-plus terraced riverside pools for day guests, fed by the world's deepest measured geothermal spring, steaming over the San Juan River.", drive: "In town", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://www.pagosahotsprings.com" },
    { n: "Overlook Hot Springs Spa", cat: "Hot Springs", d: "A Victorian-style bathhouse on Main Street with rooftop hot tubs overlooking downtown and the river — the quirkier, cheaper soak.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.overlookhotsprings.com" },
    { n: "Nathan's Hippy Dip Hot Spring", cat: "Hidden Gem", d: "Free rock-walled geothermal pools (~104°F) on the riverbank near the Hot Springs Blvd bridge — a beloved locals' soak. Clothing required; busy on weekends.", drive: "Walk", diff: "Easy", fam: "yes", time: "30–60 min", cost: "Free", url: "https://www.uncovercolorado.com/activities/nathans-hippy-dip-hot-spring/" },
    { n: "Wolf Creek Pass & Overlook", cat: "Scenic Drive", d: "US-160 climbs to the 10,857-ft Continental Divide with a summit pullout and a big scenic overlook above the valley.", drive: "35 min", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "Free", url: "https://wolfcreekski.com" },
    { n: "Treasure Falls", cat: "Waterfall", d: "A 105-ft falls right off US-160 at the base of Wolf Creek Pass — a short switchback climb (~0.5 mile round trip) to a misty overlook deck.", drive: "20 min", diff: "Easy", fam: "yes", time: "45 min", cost: "Free", url: "https://www.fs.usda.gov/r02/sanjuan/recreation/trails/treasure-falls-trail" },
    { n: "Piedra Falls", cat: "Waterfall", d: "A gentle one-mile round-trip walk to a two-tier falls crashing through a volcanic gorge — the gravel drive out Piedra Road is half the adventure.", drive: "60 min", diff: "Easy", fam: "yes", time: "Half day", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/piedra-falls-trail" },
    { n: "San Juan River Tubing & Rafting", cat: "River", d: "Town-stretch tube rentals and shuttles from Pagosa Outside in July–August; guided family whitewater in May–June high water.", drive: "0–15 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://pagosaoutside.com" },
    { n: "Chimney Rock National Monument", cat: "Historic", d: "An Ancestral Puebloan great house perched between twin rock spires, tied to Chacoan lunar astronomy. Daily guided Great House tours at 10:30am — reserve on recreation.gov.", drive: "25 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "$$", url: "https://www.chimneyrockco.org" },
    { n: "Williams Creek Reservoir", cat: "Lake", d: "A gorgeous mountain reservoir below 12,000-ft peaks, 27 miles up Piedra Road — paddle, picnic and fish for trout.", drive: "55–60 min", diff: "Easy", fam: "yes", time: "Half day", cost: "Free", url: "https://www.fs.usda.gov/r02/sanjuan" },
    { n: "Reservoir Hill Park", cat: "Hike", d: "Ten-plus miles of forested loop trails rising directly behind the hot springs downtown — overlooks, disc golf, and an easy sunset stroll from dinner.", drive: "Walk", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://visitpagosasprings.com" },
    { n: "Fourmile Falls Trail", cat: "Hike", d: "The classic Weminuche Wilderness walk to a 300-ft ribbon falls — about 7 miles round trip with modest grade, best for big kids and teens.", drive: "35 min", diff: "Moderate", fam: "teens", time: "4–6 hr", cost: "Free", url: "https://pagosatrails.org/portfolio/fourmile-trail-no-569/" },
    { n: "Rocky Mountain Wildlife Park", cat: "Wildlife", d: "A nonprofit rescue park with elk, bears, wolves and mountain lions — kids love the 3pm feeding tour.", drive: "10 min", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "$$", url: "https://www.pagosawildlifepark.com" },
    { n: "Wilderness Journeys Jeep & Horseback", cat: "Jeep/OHV", d: "Guided open-air 4x4 trips into the San Juans, plus first-timer-friendly horseback rides through aspen meadows.", drive: "5–30 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://wildernessjourneyspagosa.com" },
    { n: "Fly Fishing the San Juan", cat: "Fishing", d: "Wade the in-town Riverwalk stretch for rainbows and browns, or book a guided trip; Williams Creek and the Piedra are the wilder options.", drive: "0–30 min", diff: "Moderate", fam: "teens", time: "2 hr – full day", cost: "$$$", url: "https://wildernessjourneyspagosa.com" },
    { n: "Riff Raff on the Rio", cat: "Brewery", d: "Pagosa's geothermally-heated craft brewery, riverside with lawn seating on the San Juan — burgers and a family-friendly patio.", drive: "3 min", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://riffraffbrewing.com" },
    { n: "Pagosa Baking Company", cat: "Bakery & Sweets", d: "A cozy old-house bakery downtown — croissants, pies, cookies, scooped ice cream and coffee. The go-to family breakfast.", drive: "Walk", diff: "N-A", fam: "yes", time: "30–60 min", cost: "$", url: "https://www.pagosabakingcompany.com" },
    { n: "Alley House Grille & Wild Finch", cat: "Restaurant", d: "Alley House is the longtime date-night pick in a converted downtown house; Wild Finch (opened 2025 at The Springs Resort) is the buzziest new table.", drive: "Walk", diff: "N-A", fam: "teens", time: "Evening", cost: "$$$", url: "https://alleyhousegrille.com" },
    { n: "Pagosa Farmers Market", cat: "Festival/Market", d: "Saturday mornings mid-June through October downtown; the Folk 'N Bluegrass festival takes over Reservoir Hill each early June.", drive: "Walk", diff: "N-A", fam: "yes", time: "1–3 hr", cost: "Free", url: "https://www.pagosafarmersmarket.net" }
  ],
  itinerary: [
    { t: "Day 1 — Over Wolf Creek", items: ["Drive down via US-285/US-160; stop at the Wolf Creek Pass summit and Treasure Falls", "Walk the San Juan Riverwalk", "Riverside dinner and a pint at Riff Raff on the Rio", "Starlit evening soak (resort pools or Overlook's rooftop tubs)"] },
    { t: "Day 2 — Ancients & the river", items: ["Pagosa Baking Company pastries", "10:30am guided Great House tour at Chimney Rock", "Afternoon tube float on the town stretch (July–Aug) or family raft trip (May–June)", "3pm feeding tour at the Wildlife Park if energy allows", "Dinner at Alley House Grille; free dusk dip at Nathan's Hippy Dip"] },
    { t: "Day 3 — Piedra country", items: ["Drive up Piedra Road: easy Piedra Falls hike", "Picnic and paddle at Williams Creek Reservoir", "Alternative: Fourmile Falls hike or a horseback ride", "Splurge dinner at Wild Finch and a long final-evening soak"] },
    { t: "Day 4 — One more soak", items: ["Breakfast at The Rose diner; Saturday farmers market if timing works", "Easy Reservoir Hill loop and a last quick soak", "Home over Wolf Creek Pass by early afternoon"] }
  ],
  sources: [
    "https://www.pagosahotsprings.com",
    "https://gazette.com/2025/11/26/theres-plenty-of-space-to-soak-after-major-expansion-at-pagosa-springs/",
    "https://www.chimneyrockco.org/",
    "https://pagosaoutside.com",
    "https://www.tripadvisor.com/ShowTopic-g33584-i1567-k10227210-Pagosa_Springs_vs_Durango_with_young_family-Pagosa_Springs_Colorado.html",
    "https://pagosatrails.org/portfolio/treasure-falls-no-563-685-670/",
    "https://www.pagosawildlifepark.net"
  ]
},

/* ─────────────── CONTENDER: DURANGO ─────────────── */
{
  id: "durango", rank: null, contender: true, name: "Durango", region: "Southwest Colorado",
  contenderNote: "The best trip on this page that we couldn't rank — because it really wants 4–5 nights. At ~7 hours each way, a 3-night stay spends half its life in the car. Stretch the trip and Durango jumps into the top three.",
  tagline: "Steam trains, cliff dwellings and a river through an Old West downtown",
  drive: "7 hr 0 min", miles: 370, driveMin: 420, lat: 37.2753, lng: -107.8801,
  season: "June – mid-October (summer for train and rafting; late September for gold aspens and fewer crowds)",
  heroImg: "photo-1474487548417-781cb71495f3",
  costLevel: 3,
  vibe: "An authentic Old West railroad town on the Animas River, ringed by the San Juans — a working historic downtown of 1880s Victorian hotels, saloons and a coal-fired steam train, with the only UNESCO cliff-dwelling national park in the US 35 miles away.",
  whyRanked: "Durango owns the two most bucket-list family anchors in Colorado — the 1882 Durango & Silverton steam train and Mesa Verde's Cliff Palace — plus rafting through town, 30-pool hot springs and the best restaurant depth in southwest Colorado. We left it unranked for one honest reason: the drive. Save it for spring break or a longer summer week.",
  unique: "A National Historic Landmark steam railroad and a UNESCO World Heritage cliff-dwelling park, from one walkable Victorian downtown.",
  scores: { family: 9, relax: 7, adventure: 9, scenic: 10, walk: 8, food: 8 },
  tags: ["Train", "National Park", "River", "Hot Springs", "Walkable Downtown", "Breweries"],
  pros: [
    "Two genuinely bucket-list anchors — steam train and Mesa Verde — that no other town has",
    "Real, walkable historic downtown with a big food and brewery scene",
    "Huge spread: rafting, hot springs, two lakes, an alpine coaster, horseback, jeep roads",
    "Warmer and sunnier than the central mountains — the river is actually swimmable in July",
    "Far from the Denver weekend crowds"
  ],
  cons: [
    "The longest drive on this page (~7 hours each way)",
    "The marquee items (train, Cliff Palace, hot springs) all need advance booking and add up",
    "Summer afternoon monsoon storms; smoke possible in dry years",
    "Downtown gets hot and busy midday in peak season"
  ],
  ideal: "Families with kids 5+ who want an action-packed, Old-West-flavored trip built around the steam train and Mesa Verde — ideally with 4–5 nights to spend.",
  lodgingAreas: [
    { name: "Downtown / Main Avenue", desc: "Walk to the train depot, restaurants and river trail — best for first-timers." },
    { name: "Animas Valley (north)", desc: "Riverside cabins with red-cliff views, closest to Durango Hot Springs; the steam train passes through." },
    { name: "Vallecito Lake (40 min)", desc: "Classic lakefront log cabins for a quiet boat-and-fish version of the trip." },
    { name: "Purgatory Resort (25 min)", desc: "Ski-resort condos with cool nights, next to the alpine slide and coaster." }
  ],
  lodging: [
    { name: "Strater Hotel", type: "Historic / Landmark", desc: "The 1887 Victorian landmark with the Diamond Belle Saloon — 'Durango's living history museum.'", url: "https://strater.com" },
    { name: "General Palmer Hotel", type: "Boutique", desc: "An 1898 AAA Four Diamond boutique next to the train depot.", url: "https://generalpalmerhotel.com" },
    { name: "Rochester Hotel", type: "Boutique", desc: "An 1892 boutique with a garden courtyard and breakfast included.", url: "https://rochesterhotel.com" },
    { name: "Purgatory Resort Lodging", type: "Family Resort", desc: "Slope-side family condos by the summer adventure park.", url: "https://www.purgatory.ski" }
  ],
  activities: [
    { n: "Durango & Silverton Narrow Gauge Railroad", cat: "Train", d: "The 1882 coal-fired steam train along the Animas River gorge to Silverton — a ~9-hour round trip with a two-hour Silverton layover, or shorter Cascade Canyon options.", drive: "Downtown depot", diff: "N-A", fam: "yes", time: "Full day", cost: "$$$", url: "https://www.durangotrain.com" },
    { n: "Mesa Verde NP — Cliff Palace Tour", cat: "National Park", d: "UNESCO World Heritage cliff dwellings; the ranger-led Cliff Palace tour (ladders and stone steps — kids love it) must be booked on recreation.gov exactly 14 days ahead.", drive: "40 min to entrance", diff: "Moderate", fam: "yes", time: "Half–full day", cost: "$$", url: "https://www.nps.gov/meve" },
    { n: "Durango Hot Springs Resort", cat: "Hot Springs", d: "Thirty-plus mineral pools, a cold plunge and a resort pool in the Animas Valley — timed entry, ~$59 adult for a 3-hour soak.", drive: "15 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$$", url: "https://durangohotspringsresortandspa.com" },
    { n: "Animas River Town-Run Rafting", cat: "Rafting", d: "A splashy Class II–III run right through Durango — the ideal first raft trip for kids 4+, with Mild to Wild or Durango Rivertrippers.", drive: "In town", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "$$$", url: "https://mild2wildrafting.com" },
    { n: "San Juan Skyway / Million Dollar Highway", cat: "Scenic Drive", d: "US-550 north over Coal Bank and Molas passes to Silverton — one of America's most spectacular drives, with the classic photo stop at 10,910-ft Molas Pass.", drive: "60–75 min to Silverton", diff: "Easy", fam: "yes", time: "3–5 hr", cost: "Free", url: "https://www.durango.org/things-to-do/scenic-drives" },
    { n: "Purgatory Resort Summer Adventures", cat: "Adventure", d: "A half-mile dual-track alpine slide, the Inferno Mountain Coaster, scenic chairlift, ropes course and lake paddling — mid-June through late August.", drive: "35 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://www.purgatory.ski" },
    { n: "Lake Nighthorse", cat: "Lake", d: "A clear reservoir with a guarded swim beach and SUP/kayak rentals — wakeless mornings are glassy.", drive: "15 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$", url: "https://www.durangogov.org/lakenighthorse" },
    { n: "Vallecito Lake", cat: "Lake", d: "A pine-ringed mountain lake with pontoon and kayak rentals, shoreline trails and trophy trout fishing.", drive: "40 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$", url: "https://vallecitolakechamber.com" },
    { n: "Rapp Corral Horseback", cat: "Horseback", d: "Family trail rides from Haviland Lake at the base of the Hermosa Cliffs.", drive: "25 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$$", url: "https://rappcorral.com" },
    { n: "La Plata Canyon Jeep Tour", cat: "Jeep/OHV", d: "A guided 4x4 up waterfall-and-mining-ruin La Plata Canyon toward Kennebec Pass; self-drive rentals available in town.", drive: "25 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://mild2wildrafting.com" },
    { n: "Animas River Trail", cat: "Biking", d: "Seven-plus miles of paved, stroller-friendly riverside path linking parks, the Powerhouse and the whitewater park.", drive: "In town", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.durangotrails.org" },
    { n: "Spud Lake Trail", cat: "Hike", d: "About three miles round trip, gently, to a lily-pad lake under the West Needle Mountains — beaver ponds and big views for little legs.", drive: "45 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/potato-lake-trail" },
    { n: "The Powerhouse Science Center", cat: "Museum", d: "A hands-on STEAM children's museum in an 1893 power plant on the river trail — rainy-day insurance (closed Mon/Wed/Fri).", drive: "3 min", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$", url: "https://powsci.org" },
    { n: "Durango Fish Hatchery", cat: "Wildlife", d: "A working 1893 trout hatchery where kids feed the fish for pocket change, plus a small free wildlife museum.", drive: "3 min", diff: "Easy", fam: "yes", time: "45 min", cost: "$", url: "https://cpw.state.co.us" },
    { n: "Baker's Bridge & Honeyville", cat: "Hidden Gem", d: "The cliff-jump site from Butch Cassidy and the Sundance Kid, paired with free honey tasting at family-run Honeyville.", drive: "20 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://honeyvillecolorado.com" },
    { n: "Ska Brewing World HQ", cat: "Brewery", d: "The beloved 1995-founded brewery with a family-friendly taproom and scratch kitchen; Steamworks is the downtown alternative.", drive: "5 min", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.skabrewing.com" },
    { n: "James Ranch Grill", cat: "Restaurant", d: "Burgers and cheese from the ranch's own grass-fed herd, with outdoor tables over the Animas Valley and goats to entertain the kids.", drive: "15 min", diff: "N-A", fam: "yes", time: "1.5 hr", cost: "$$", url: "https://www.jamesranch.net" },
    { n: "Cream Bean Berry & Durango Doughworks", cat: "Bakery & Sweets", d: "Handcrafted small-batch ice cream (Palisade peach, Honeyville honey) and the doughnut shop for the drive home; Durango Coffee Co. covers the espresso.", drive: "In town", diff: "N-A", fam: "yes", time: "30–60 min", cost: "$", url: "https://creambeanberry.com" },
    { n: "Fort Lewis College Rim at Sunset", cat: "Picnic/Sunset", d: "Drive or walk up to the mesa rim for the best sunset panorama over downtown and the La Platas; Rotary Park is the riverside picnic favorite.", drive: "5 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.durango.org" },
    { n: "Durango Farmers Market", cat: "Festival/Market", d: "Saturday mornings May–October: ranch meats, roasted chiles, music and breakfast burritos.", drive: "2 min", diff: "N-A", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.durangofarmersmarket.com" }
  ],
  itinerary: [
    { t: "Day 1 — Arrive & Main Avenue", items: ["The long, gorgeous drive down (US-285 → US-160 over Wolf Creek Pass)", "Stroll Main Avenue and the train depot", "Dinner at Steamworks or El Moro; Cream Bean Berry ice cream", "Evening walk on the Animas River Trail"] },
    { t: "Day 2 — Steam train day", items: ["Durango & Silverton round trip to Silverton (pack layers; lunch during the layover)", "Low-key dinner at Ore House", "Nightcap in the Strater's Diamond Belle Saloon while the kids people-watch"] },
    { t: "Day 3 — Ancients & a soak", items: ["Early drive to Mesa Verde for the pre-booked Cliff Palace tour and Junior Ranger badges", "Late-afternoon soak at Durango Hot Springs", "Early farm dinner at James Ranch Grill"] },
    { t: "Day 4 — Doughnuts & the pass", items: ["Doughworks doughnuts and Durango Coffee Co.", "Quick fish hatchery visit or Saturday farmers market", "Home via US-160 with a Treasure Falls stop"] }
  ],
  sources: [
    "https://www.durangotrain.com/excursions/the-silverton-express/",
    "https://www.nps.gov/meve",
    "https://durangohotspringsresortandspa.com",
    "https://www.durango.org",
    "https://www.purgatory.ski",
    "https://strater.com",
    "https://mild2wildrafting.com"
  ]
},

/* ─────────────── CONTENDER: ESTES PARK ─────────────── */
{
  id: "estespark", rank: null, contender: true, name: "Estes Park", region: "Eastern Gateway, RMNP",
  contenderNote: "The classic you already know — and the strongest research signal we found against a pick. At ~70 minutes from Louisville it's your backyard, not a getaway; forums call summer 'extremely touristy and busy,' and RMNP's timed-entry logistics add friction. Grand Lake gives you the same park with a fraction of the crowds. Keep Estes for day trips and September elk evenings.",
  tagline: "The classic park gateway — best kept for day trips",
  drive: "1 hr 10 min", miles: 44, driveMin: 70, lat: 40.3772, lng: -105.5217,
  season: "Late May – early October; mid-Sept to mid-Oct is the magic window (elk rut, gold aspens, Elk Fest)",
  heroImg: "photo-1506905925346-21bda4d32df4",
  costLevel: 2,
  vibe: "The classic gateway town — a walkable riverside downtown of taffy pullers and t-shirt shops at 7,522 ft, ringed by 14,000-ft peaks, where elk graze the golf course and Rocky Mountain National Park starts five minutes from Main Street.",
  whyRanked: "Estes has the goods — Bear Lake, Emerald Lake, Trail Ridge Road, the reopened aerial tramway, the Stanley Hotel — but for a family that lives in Louisville it fails the assignment's core test: it doesn't feel like going anywhere. Add the heaviest crowds in the Colorado mountains and two tiers of timed-entry permits, and the research verdict was unanimous: love it in the fall, on a Tuesday, as a day trip.",
  unique: "The most wildlife-dense town in Colorado — hundreds of elk in the meadows at dusk — and the doorstep of the state's flagship national park.",
  scores: { family: 9, relax: 7, adventure: 8, scenic: 10, walk: 7, food: 6 },
  tags: ["National Park", "Wildlife", "Waterfalls", "Lake", "Under 3h Drive"],
  pros: [
    "Rocky Mountain National Park starts 5–10 minutes from town",
    "The shortest drive of any destination here (~1:10)",
    "Wildlife you don't have to work for — elk wander downtown, especially during the fall rut",
    "Deep bench of kid-priced fun: the reopened tramway, Lake Estes marina, taffy and donut shops",
    "Iconic lodging (The Stanley) and a pleasant riverside Riverwalk"
  ],
  cons: [
    "Too close to home to feel like a real getaway for a Boulder-county family",
    "Serious summer and fall-weekend crowds — Bear Lake lots fill before 8am, Elkhorn Ave crawls",
    "RMNP timed-entry (two permit tiers, May 22 – Oct 12, 2026) adds planning friction",
    "Dining is good but limited, and kitchens close early"
  ],
  ideal: "Visiting relatives, first-timers to Colorado, or your own family on a September weekday when the elk are bugling.",
  lodgingAreas: [
    { name: "Fall River corridor", desc: "Riverside cabins strung along Fall River, 5–10 minutes to the park's Fall River entrance — the classic cabin-by-a-stream zone." },
    { name: "Moraine Ave / Marys Lake", desc: "Closest to the Beaver Meadows entrance and Bear Lake corridor, with Longs Peak views." },
    { name: "Downtown / Riverwalk", desc: "Condos and inns within walking distance of restaurants and shops." },
    { name: "Devils Gulch Rd / Lumpy Ridge", desc: "Quieter ranch-country homes below the granite domes, with elk in the yards." }
  ],
  lodging: [
    { name: "The Stanley Hotel", type: "Historic / Landmark", desc: "The 1909 white Georgian hotel that inspired The Shining — historic rooms, tours, whiskey bar.", url: "https://www.stanleyhotel.com" },
    { name: "Trailborn Rocky Mountains", type: "Boutique", desc: "Design-forward boutique hotel walkable to downtown, with a pool and nightly s'mores firepit.", url: "https://www.trailborn.com" },
    { name: "YMCA of the Rockies — Estes Park Center", type: "Family / Value", desc: "An 860-acre family resort bordering RMNP with affordable cabins and included activities.", url: "https://ymcarockies.org" },
    { name: "Della Terra Mountain Chateau", type: "Luxury (adults)", desc: "Adults-oriented luxury chateau at the Fall River entrance — a couples' splurge.", url: "https://www.dellaterramountainchateau.com" }
  ],
  activities: [
    { n: "Trail Ridge Road", cat: "Scenic Drive", d: "The highest continuous paved road in the US, crossing RMNP's alpine tundra — stops at Many Parks Curve, Forest Canyon Overlook and the Alpine Visitor Center. Timed-entry reservation 9am–2pm in season.", drive: "10 min to entrance", diff: "Easy", fam: "yes", time: "3–4 hr", cost: "$$", url: "https://www.nps.gov/romo/planyourvisit/trail_ridge_road.htm" },
    { n: "Bear Lake & Emerald Lake Trail", cat: "Hike", d: "Bear Lake's flat 0.7-mile loop, then the signature 3.6-mile round trip past Nymph and Dream lakes to cliff-ringed Emerald Lake. Requires the scarcer Bear Lake corridor permit in season.", drive: "30–40 min", diff: "Moderate", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://www.nps.gov/thingstodo/romo_emeraldlake.htm" },
    { n: "Alberta Falls", cat: "Waterfall", d: "An easy 1.6-mile round trip from Glacier Gorge to a rushing 30-ft waterfall — the park's most popular short waterfall hike.", drive: "30–35 min", diff: "Easy", fam: "yes", time: "1–1.5 hr", cost: "$$", url: "https://www.nps.gov/romo" },
    { n: "Gem Lake Trail (Lumpy Ridge)", cat: "Hike", d: "3.4 miles round trip through granite domes to a tiny pothole lake with huge valley views — outside the timed-entry gates, so no reservation and no fee.", drive: "10 min", diff: "Moderate", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.nps.gov/thingstodo/romo_gemlake.htm" },
    { n: "Estes Park Aerial Tramway", cat: "Gondola", d: "The 1955 tram up Prospect Mountain reopened in 2025 after a full restoration — panoramic summit views, trails and a snack bar (2026 season: May 9 – Nov 1).", drive: "3 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://estestram.com" },
    { n: "Lake Estes Marina", cat: "Paddling", d: "SUPs, kayaks, canoes and pontoon rentals, with a flat paved 3.75-mile lake trail and Longs Peak views.", drive: "4 min", diff: "Easy", fam: "yes", time: "1–3 hr", cost: "$$", url: "https://evrpd.com/marina/" },
    { n: "Elk Viewing in Moraine Park", cat: "Wildlife", d: "Hundreds of elk graze the meadows at dawn and dusk — September's rut bugling is unforgettable. Sprague Lake's accessible loop is the classic sunset add-on.", drive: "15–25 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://www.nps.gov/romo/planyourvisit/elkviewing.htm" },
    { n: "Rapid Transit Rafting", cat: "Rafting", d: "Half-day Class II–III trips on the Cache la Poudre (ages 7+) with round-trip transport from downtown.", drive: "Departs downtown", diff: "Moderate", fam: "yes", time: "6 hr door-to-door", cost: "$$$", url: "https://rapidtransitrafting.com" },
    { n: "Sombrero Stables", cat: "Horseback", d: "Trail rides since 1959, from one-hour valley loops to half-day rides into the national park, plus pony rides for little kids.", drive: "5 min", diff: "Easy", fam: "yes", time: "1–4 hr", cost: "$$$", url: "https://www.sombrero.com" },
    { n: "Green Jeep Tours", cat: "Jeep/OHV", d: "Open-air guided jeeps into RMNP and up Trail Ridge Road — the guide handles the timed-entry hassle while you spot elk and bighorn.", drive: "Departs downtown", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$$", url: "https://www.greenjeeptour.com" },
    { n: "The Stanley Hotel Tours", cat: "Historic", d: "Day history tours and the 75-minute Spirited Night Tour of the hotel that inspired The Shining (night tour best for ages 10+).", drive: "4 min", diff: "Easy", fam: "yes", time: "1–1.5 hr", cost: "$$", url: "https://www.stanleyhotel.com/activities/hotel-tours" },
    { n: "Glen Haven General Store", cat: "Hidden Gem", d: "A 1919 general store in tiny Glen Haven, famous statewide for cinnamon rolls — pair with the pretty Devils Gulch loop drive. Closed Tue–Thu.", drive: "20 min", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "$", url: "https://glenhavengeneralstore.com" },
    { n: "Rock Cut Brewing", cat: "Brewery", d: "The locals' craft brewery near the Beaver Meadows entrance, with a beer garden and food trucks.", drive: "4 min", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$", url: "https://rockcutbrewing.com" },
    { n: "Kind Coffee & The Taffy Shop", cat: "Coffee", d: "Riverside organic roaster with a back deck over the Big Thompson; The Taffy Shop has pulled salt-water taffy on Elkhorn since 1935; Donut Haus opens at 6am.", drive: "Downtown", diff: "N-A", fam: "yes", time: "30 min", cost: "$", url: "https://kindcoffee.com" },
    { n: "Bird & Jim", cat: "Restaurant", d: "The town's top table — locally sourced modern mountain cuisine (elk, trout) with Longs Peak views from the patio. Reserve ahead.", drive: "4 min", diff: "N-A", fam: "yes", time: "Evening", cost: "$$$", url: "https://www.birdandjim.com" },
    { n: "Elk Fest (Oct 3–4, 2026)", cat: "Festival/Market", d: "A free two-day festival in Bond Park celebrating the elk rut — bugling contests, wildlife exhibits and craft vendors.", drive: "Downtown", diff: "N-A", fam: "yes", time: "Half day", cost: "Free", url: "https://www.visitestespark.com/events-calendar/fall-events/elk-fest/" }
  ],
  itinerary: [
    { t: "Day 1 — Riverwalk & elk hour", items: ["Easy 70-minute drive up through Lyons", "Riverwalk stroll; watch taffy pulled at The Taffy Shop", "Evening elk viewing in Moraine Park", "Dinner at Bird & Jim"] },
    { t: "Day 2 — The park's greatest hits", items: ["Enter Bear Lake Road before 9am (or with a permit): Bear Lake, Emerald Lake, Alberta Falls", "Picnic at Sprague Lake", "Afternoon Trail Ridge Road to the Alpine Visitor Center", "Dinner at Seasoned; Stanley night tour for teens"] },
    { t: "Day 3 — Adventure day", items: ["Morning Poudre rafting (or a Sombrero trail ride for younger kids)", "Aerial tramway up Prospect Mountain", "SUP or kayak hour at Lake Estes", "Flight at Rock Cut Brewing; casual downtown dinner"] },
    { t: "Day 4 — Cinnamon rolls home", items: ["Donut Haus at opening", "Gem Lake hike (no permit needed) or the Devils Gulch drive to Glen Haven's cinnamon rolls", "Home down US-36"] }
  ],
  sources: [
    "https://www.nps.gov/romo/learn/news/rocky-mountain-national-park-announces-2026-timed-entry-reservation-system.htm",
    "https://estestram.com",
    "https://wereintherockies.com/lodging-rocky-mountain/",
    "https://www.fodors.com/community/united-states/estes-park-or-grand-lake-1663247/",
    "https://www.visitestespark.com",
    "https://rapidtransitrafting.com",
    "https://www.stanleyhotel.com/activities/hotel-tours"
  ]
},

/* ─────────────── CONTENDER: FRISCO / BRECKENRIDGE ─────────────── */
{
  id: "summit", rank: null, contender: true, name: "Frisco & Breckenridge", region: "Summit County",
  contenderNote: "Maximum variety, minimum 'away.' Summit County packs a free gondola, an alpine coaster, a gold mine and Lake Dillon into a 15-minute radius — but for a Boulder-county family it's the definition of Denver's weekend backyard, complete with I-70 traffic. Great for a spontaneous 2-nighter; it can't beat the top 10 at feeling like a real vacation.",
  tagline: "Colorado's alpine playground — and Denver's backyard",
  drive: "1 hr 30 min", miles: 78, driveMin: 90, lat: 39.5744, lng: -106.0975,
  season: "Mid-June – September (BreckConnect Gondola June 16 – Sept 7, 2026; golden aspens on Boreas Pass late Sept)",
  heroImg: "photo-1476514525535-07fb3b4ae5f1",
  costLevel: 3,
  vibe: "Three walkable towns at 9,000+ feet ringed around Lake Dillon, Colorado's largest high-alpine reservoir. Breckenridge brings Victorian gold-rush history and a lively Main Street, Frisco is the unpretentious local hub, and Dillon adds sailboats and a lakefront amphitheater with free Monday concerts.",
  whyRanked: "Nowhere matches Summit County's activity density or its free stuff — gondola, concerts, historic park, Sapphire Point. But CDOT's own data documents the I-70 summer congestion, and local boosters admit the crowding. When the goal is 'feels completely different from Denver,' the county where half of Denver spends Saturday can't win. Use it for shoulder-season spontaneity.",
  unique: "The most activity variety per mile of any Colorado base — and the only destination here with a free gondola, free lakeside concerts and a free county-wide bus.",
  scores: { family: 9, relax: 7, adventure: 9, scenic: 9, walk: 8, food: 7 },
  tags: ["Lake", "Gondola", "Walkable Downtown", "Under 3h Drive", "Breweries", "Rafting"],
  pros: [
    "Three towns, a lake, and two resort summer parks within a 15-minute radius",
    "Exceptional free stuff: gondola, Monday amphitheater concerts, historic park, Sapphire Point",
    "Genuinely walkable Main Streets in both Frisco and Breckenridge",
    "Only ~1.5 hours away — doable even as a 2-night trip",
    "Cool 70-degree summer days, sailboats and moose at family-friendly difficulty"
  ],
  cons: [
    "I-70 weekend traffic can double the drive; Sunday returns are notorious",
    "Sleeping at 9,000–9,600 ft — altitude headaches are common the first night",
    "Peak-summer crowds; popular trailheads now need parking reservations or shuttles",
    "Feels like an extension of metro Denver on summer weekends"
  ],
  ideal: "Active Front Range families who want maximum variety from one compact base under two hours from home — especially outside peak weekends.",
  lodgingAreas: [
    { name: "Frisco Main Street", desc: "The best all-around family base — walk to restaurants, the marina and Historic Park; 15 minutes to everything." },
    { name: "Breckenridge Historic District", desc: "Walk to Main Street and the gondola — most atmosphere, highest prices." },
    { name: "Dillon / Lake Dillon shoreline", desc: "Condos near the marina and amphitheater — best for lake-and-concert families." },
    { name: "Silverthorne", desc: "Best value, on the Blue River near the outlets; no walkable downtown charm." }
  ],
  lodging: [
    { name: "Frisco Lodge", type: "Historic B&B", desc: "An 1885 B&B right on Frisco Main Street — courtyard hot tub and gourmet breakfast.", url: "https://www.friscolodge.com" },
    { name: "Gravity Haus Breckenridge", type: "Boutique", desc: "Design-forward adventure hotel at the Peak 9 base with a Japanese-style onsen.", url: "https://gravityhaus.com/locations/gravity-haus-breck" },
    { name: "Grand Colorado on Peak 8", type: "Family Resort", desc: "Family luxury condos at Epic Discovery's doorstep, with pools and waterslides.", url: "https://www.grandcolorado.com" },
    { name: "Frisco Inn on Galena", type: "Boutique", desc: "Upscale inn with spa and hot tub one block off Main Street.", url: "https://www.friscoinnongalena.com" }
  ],
  activities: [
    { n: "BreckConnect Gondola", cat: "Gondola", d: "Still completely free (dogs too): a scenic ride from downtown Breckenridge to Peak 8. Summer 2026: June 16 – Sept 7.", drive: "15 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.breckenridge.com" },
    { n: "Epic Discovery at Peak 8", cat: "Adventure", d: "The Gold Runner Coaster, classic alpine slide, ropes course, climbing wall, zipline and gem panning — opens June 18, 2026.", drive: "20 min via gondola", diff: "Easy", fam: "yes", time: "Half–full day", cost: "$$$", url: "https://www.breckenridge.com/explore-the-resort/activities-and-events/summer-activities/epic-discovery.aspx" },
    { n: "Sapphire Point Overlook", cat: "Picnic/Sunset", d: "A famous 0.6-mile family loop at 9,500 ft with postcard views over Lake Dillon and the Gore Range — the county's best sunset.", drive: "12 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.fs.usda.gov/r02/whiteriver/recreation/sapphire-point-overlook" },
    { n: "Frisco Bay Marina", cat: "Paddling", d: "SUPs, kayaks, canoes and 11-person pontoons on Lake Dillon, with a beach and the Island Grill on the water.", drive: "3 min", diff: "Easy", fam: "yes", time: "2–4 hr", cost: "$$", url: "https://www.townoffrisco.com/things-to-do/frisco-bay-marina/" },
    { n: "Dillon Amphitheater & Farmers Market", cat: "Festival/Market", d: "Free lakeside 'Mountain Music Mondays' concerts all summer 2026, plus a Friday farmers market June 5 – Sept 25.", drive: "10 min", diff: "Easy", fam: "yes", time: "Evening", cost: "Free", url: "https://www.dillonamp.com" },
    { n: "Boreas Pass Road", cat: "Scenic Drive", d: "A sedan-friendly historic railroad grade to 11,481 ft, with sweeping Tenmile views and Colorado's best aspen gold in late September.", drive: "35 min to summit", diff: "Easy", fam: "yes", time: "1.5–2 hr", cost: "Free", url: "https://www.uncovercolorado.com/scenic-drives/boreas-pass/" },
    { n: "KODI Rafting — Blue River", cat: "Rafting", d: "A splashy family-friendly Blue River half-day from the Frisco outpost (ages ~5+), or bigger Clear Creek water for teens.", drive: "2 min", diff: "Easy", fam: "yes", time: "Half day", cost: "$$$", url: "https://whitewatercolorado.com/locations/frisco/" },
    { n: "Country Boy Mine", cat: "Historic", d: "Walk 1,000 ft underground into Breckenridge's only tourable gold mine (est. 1887), pan for real gold, and meet the resident burros.", drive: "20 min", diff: "Easy", fam: "yes", time: "2 hr", cost: "$$", url: "https://countryboymine.com" },
    { n: "Lily Pad Lake Trail", cat: "Hike", d: "About 3.3 miles round trip through aspens and wildflower meadows to twin lily-covered ponds — the county's most reliable easy moose hike.", drive: "5 min", diff: "Easy", fam: "yes", time: "2–3 hr", cost: "Free", url: "https://www.alltrails.com/trail/us/colorado/lily-pad-lake-trail--3" },
    { n: "McCullough Gulch Waterfall", cat: "Waterfall", d: "About 3 miles round trip to a roaring waterfall beneath 14er Quandary Peak. Mid-June to mid-Sept you must reserve parking or ride the cheap shuttle.", drive: "25 min + shuttle", diff: "Moderate", fam: "yes", time: "Half day", cost: "$", url: "https://www.summitcountyco.gov/services/community_development/open_space_trails/quandary_peak_mccullough_gulch/index.php" },
    { n: "Lower Cataract Lake Loop", cat: "Hidden Gem", d: "An uncrowded 2.3-mile lake loop near tiny Heeney — a waterfall across the water, moose, eagles, and none of the I-70 crowds.", drive: "40 min", diff: "Easy", fam: "yes", time: "Half day", cost: "Free", url: "https://www.fs.usda.gov/r02/whiteriver" },
    { n: "Frisco Historic Park & Museum", cat: "Museum", d: "A free open-air museum of 13 original 1860–1943 buildings anchoring Frisco's Main Street — cap it with Foote's Rest ice cream.", drive: "Walk", diff: "Easy", fam: "yes", time: "1–2 hr", cost: "Free", url: "https://www.townoffrisco.com/things-to-do/frisco-historic-park-museum/" },
    { n: "Breckenridge Stables", cat: "Horseback", d: "Classic 90-minute guided trail rides on the flanks of Peak 9 with Tenmile Range views.", drive: "20 min", diff: "Easy", fam: "yes", time: "2 hr", cost: "$$$", url: "https://breckstables.com" },
    { n: "Blue River Gold Medal Fishing", cat: "Fishing", d: "The Blue below Dillon Dam is Gold Medal trout water — DIY with a license or a guided wade with Cutthroat Anglers.", drive: "10 min", diff: "Moderate", fam: "teens", time: "Half day", cost: "$$$$", url: "https://www.cutthroatanglers.com" },
    { n: "Outer Range Brewing", cat: "Brewery", d: "Named a top small US craft brewery — alpine-inspired hazies in Frisco with Bird Craft Thai fried chicken on site.", drive: "3 min", diff: "N-A", fam: "yes", time: "1–2 hr", cost: "$$", url: "https://outerrange.com" },
    { n: "Butterhorn Bakery & Cafe", cat: "Bakery & Sweets", d: "The 40-year scratch-bakery breakfast institution on Frisco Main Street.", drive: "Walk", diff: "N-A", fam: "yes", time: "1 hr", cost: "$", url: "https://butterhornbakery.com" },
    { n: "Hearthstone & Tavern West", cat: "Restaurant", d: "Colorado cuisine in an 1886 Victorian in Breck; Tavern West for New American on Frisco Main; The Lost Cajun for family gumbo night.", drive: "0–15 min", diff: "N-A", fam: "yes", time: "Evening", cost: "$$$", url: "https://www.townoffrisco.com/dining/" },
    { n: "Loveland Pass Mountain Goats", cat: "Wildlife", d: "Return over US-6 instead of the tunnel to spot mountain goats at the 11,990-ft Continental Divide sign.", drive: "25 min", diff: "Easy", fam: "yes", time: "1 hr", cost: "Free", url: "https://www.codot.gov" }
  ],
  itinerary: [
    { t: "Day 1 — Beat the traffic", items: ["Leave after lunch to dodge I-70 (~1.5 hr)", "Frisco Historic Park and Foote's Rest ice cream", "Dinner at Tavern West", "Sunset at Sapphire Point; hydrate — you're sleeping at 9,100 ft"] },
    { t: "Day 2 — Breckenridge day", items: ["Free BreckConnect Gondola to Peak 8 for an Epic Discovery morning", "Lunch on Breck Main Street", "Country Boy Mine tour and gold panning", "Dinner at Hearthstone"] },
    { t: "Day 3 — Lake day", items: ["Morning KODI Blue River float (or a Breck Stables ride)", "Afternoon SUP or pontoon from Frisco Bay Marina", "Monday? Free Dillon Amphitheater concert at sunset", "Otherwise: Outer Range hazies + Bird Craft chicken"] },
    { t: "Day 4 — Moose & goats", items: ["Butterhorn Bakery breakfast", "Lily Pad Lake hike (watch for moose)", "Home over Loveland Pass to spot mountain goats"] }
  ],
  sources: [
    "https://www.townoffrisco.com/things-to-do/frisco-adventure-park/",
    "https://www.breckenridge.com/explore-the-resort/activities-and-events/summer-activities/epic-discovery.aspx",
    "https://www.dillonamp.com/all-live-music/free-concerts",
    "https://www.codot.gov/news/2025/june/summer-traffic-along-i70-mountain-corridor-is-well-underway",
    "https://resortrealestateexperts.com/blog/breckenridge-the-good-the-bad-and-the-crowded",
    "https://countryboymine.com",
    "https://www.summitcountyco.gov/services/community_development/open_space_trails/quandary_peak_mccullough_gulch/index.php"
  ]
}

]}; /* end DATA.destinations */

/* ── Research methodology & general sources ── */
DATA.method = "We started with 15+ candidate towns and researched each against this family's brief (lives in Louisville CO; wants a 3-night trip that feels completely different from Denver, with a walkable downtown, food and coffee, water, easy-moderate hikes, hot springs where possible, and three full days of things to do). Rankings weigh current 2025–2026 travel coverage, forum and traveler sentiment about crowding and authenticity, verified activity inventories, drive time, and honest fit — not fame. Two famous names (Estes Park, Breckenridge) were researched fully and deliberately left out of the top 10; the evidence is on each of their pages.";
DATA.generalSources = [
  { g: "Rankings & trends", urls: [
    "https://www.aol.com/news/why-colorado-towns-among-best-110155766.html|Travel + Leisure 2025: top-10 US small towns for a weekend getaway (Crested Butte #2, Telluride #6, Salida #10)",
    "https://www.forbes.com/sites/brittanyanas/2025/09/30/12-vacation-worthy-small-towns-in-colorado/|Forbes, Sept 2025: vacation-worthy Colorado small towns",
    "https://www.uncovercolorado.com/best-mountain-towns-in-colorado/|Uncover Colorado: best mountain towns",
    "https://travellemming.com/small-towns-in-colorado/|Travel Lemming: hidden-gem small towns",
    "https://www.worldatlas.com/cities/these-10-towns-are-colorado-s-best-kept-secret.html|WorldAtlas: Colorado's best-kept-secret towns" ] },
  { g: "Traveler sentiment & crowding", urls: [
    "https://www.tripadvisor.com/ShowTopic-g28927-i252-k11493973-Opinions_Buena_Vista_or_Salida-Colorado.html|TripAdvisor forum: Salida vs Buena Vista consensus",
    "https://www.tripadvisor.com/ShowTopic-g28927-i252-k10442858-o10-Glenwood_Springs_vs_Steamboat_Springs-Colorado.html|TripAdvisor forum: Glenwood 'touristy' vs Steamboat sentiment",
    "https://www.tripadvisor.com/ShowTopic-g33584-i1567-k10227210-Pagosa_Springs_vs_Durango_with_young_family-Pagosa_Springs_Colorado.html|TripAdvisor forum: Pagosa vs Durango with a young family",
    "https://www.fodors.com/community/united-states/estes-park-or-grand-lake-1663247/|Fodor's forum: Estes Park vs Grand Lake",
    "https://wereintherockies.com/lodging-rocky-mountain/|We're in the Rockies: Estes Park crowding",
    "https://www.codot.gov/news/2025/june/summer-traffic-along-i70-mountain-corridor-is-well-underway|CDOT: documented I-70 summer congestion",
    "https://resortrealestateexperts.com/blog/breckenridge-the-good-the-bad-and-the-crowded|Local acknowledgment of Breckenridge crowding" ] },
  { g: "Official & current-conditions", urls: [
    "https://www.recreation.gov/timed-entry/10086910|RMNP timed entry, May 22 – Oct 12, 2026",
    "https://www.cityofouray.com/community/community_topics_vs2/gold_mountain_fire.php|City of Ouray: Gold Mountain Fire updates (July 2026)",
    "https://visitglenwood.com/hanginglake/|Hanging Lake reopening + 2026 permits",
    "https://strawberryhotsprings.com/pool-reservation/|Strawberry Park reservation rules",
    "https://www.steamboatpilot.com/news/mountain-coaster-appears-to-have-reached-end-of-the-line/|Steamboat: mountain coaster removed",
    "https://tellurideskiresort.com/summer/|Telluride: 2026 summer operations (bike park closed)",
    "https://www.nps.gov/meve|Mesa Verde: Cliff Palace tour booking" ] }
];

/* ── Budget model (whole-family estimates, July 2026 prices) ── */
DATA.budget = {
  lodgingPerNight: { budget: [140, 230], mid: [230, 400], premium: [400, 680], luxury: [680, 1250] },
  townMultiplier: { salida: 1.0, ouray: 1.1, steamboat: 1.3, crestedbutte: 1.3, buenavista: 1.0, grandlake: 1.05, glenwood: 1.15, carbondale: 1.1, telluride: 1.65, pagosa: 1.0, durango: 1.05, estespark: 1.1, summit: 1.25 },
  diningPerAdultDay: { simple: 45, mix: 75, foodie: 120 }, kidFactor: 0.6,
  activitiesPerPersonDay: { light: 18, moderate: 55, adventure: 110 },
  gasPerMile: 0.30
};
