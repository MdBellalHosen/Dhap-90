import type { FigureId } from "./types";

/* Plans and diagrams, drawn so that they follow the theme and the text size. */

const TITLES: Record<FigureId, string> = {
  "ashmere-park":
    "Map of Ashmere Park. Reception is at the bottom, in the middle, with the car park to its left. From Reception the main path runs north to a crossroads, and on to a lake. At the crossroads one path goes west and one goes east. The east path crosses a stream by a bridge. A is between the car park and Reception. B is at the far end of the west path. C is on the north side of the west path. D is at the crossroads, on the north-east corner. E is on the south side of the east path, before the stream. F is on the east path, beyond the bridge. G is on the north shore of the lake. H is on the west shore of the lake.",
  "harbour-museum":
    "Plan of a museum. The entrance is at the bottom, in the middle, and a round hall is in the centre. A is the room to the left of the entrance. B is the room to the right of the entrance. The ship gallery is on the left of the hall. C is on the right of the hall. The stairs are at the back, in the middle. D is the back corner to the left of the stairs. E is the back corner to the right of the stairs.",
  "westbrook-college":
    "Map of Westbrook College. The main gate is at the bottom, in the middle. From the gate a path runs north to a fountain. At the fountain one path goes west and one goes east. The main building stands north of the fountain. A is on the west side of the first path, between the gate and the fountain. B is on the east side of the first path, between the gate and the fountain. C is at the far end of the west path. D is on the north side of the west path, half way along. E is north of the main building. F is on the north side of the east path. The sports field is on the south side of the east path. G is at the far end of the east path.",
  "kingsmoor-farm":
    "Plan of Kingsmoor Farm. The gate is at the bottom, in the middle. From the gate a path runs north to a pond in the centre. C is a small building on the left of this path. F is a building on the right of it, opposite C. A is a long building on the west side of the pond, close to the water. G is in the corner at the top on the left, with a garden. B is a large building behind the pond, at the top in the middle. D is on the east side of the pond, close to the water. E is in the corner at the top on the right. A fence with a small gate in it runs down the east side, and H is behind this fence.",
  "linford-station":
    "Plan of Linford Station. The main entrance is at the bottom, in the middle, and the street runs along the bottom. Inside is a large hall with a clock in the centre. At the top the hall ends at the platform gates, and behind them the platform runs from left to right. C is a room on the left of the hall, beside the entrance. E is a room on the left, nearer to the platform. G is a room on the right, beside the entrance. A is a room on the right, nearer to the platform. F is in the middle of the hall, half way between the clock and the gates. D is at the left end of the platform, and H is at the right end. B is outside the building, on the left, next to the street.",
  "marlow-wetlands":
    "Plan of Marlow Wetlands. The Visitor Centre is at the bottom, in the middle, and the car park is at the bottom on the left. From the Visitor Centre a path runs north over a bridge to a place where it divides into three. A large lake with an island in it fills the top on the left, and a wood covers the right side. A is a small building between the car park and the Visitor Centre. B is on the right of the path, before the bridge. C is on the left of the path, before the bridge. D is at the far end of the west path, south of the lake. E is on the island. F is on the east path, where the wood begins. G is at the far end of the east path, in the middle of the wood. H is on the east shore of the lake, straight on from the place where the path divides.",
  "harbour-tram":
    "Map of the area around a new tram stop. The tram line runs from left to right across the middle, and the stop, Harbour Square, is in the centre, with a square north of it. The water is at the bottom. From the stop a street runs north to a roundabout, and another street runs south to the water. A is on the west side of the square, next to the stop. B is on the east side of the square, next to the stop. C is on the roundabout, at the top in the middle. D is in the corner at the top on the left. E is in the corner at the top on the right. F is south of the line, on the corner of the street to the water, on the west side. G is at the water, at the end of the street. H is south of the line, at the right edge of the map.",
  "drip-irrigation":
    "Diagram of a drip system. 1 is a container on a platform about two metres high. Water leaves it through 2, a small box on the pipe. 3 is the pipe that runs along the edge of the field. Narrow tubes lead off it between the plants. 4 is a small hole in a tube beside a plant, with a drop of water coming out.",
};

function Spot({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="17" className="fill-petrol" />
      <text x={x} y={y + 7} textAnchor="middle" className="fill-on-petrol text-[20px] font-bold">
        {children}
      </text>
    </g>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "middle" | "start" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fill-ink text-[17px] font-semibold">
      {children}
    </text>
  );
}

function Park() {
  return (
    <svg viewBox="0 0 600 420" role="img" aria-label={TITLES["ashmere-park"]} className="w-full">
      <rect x="1" y="1" width="598" height="418" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* lake and stream */}
      <ellipse cx="300" cy="130" rx="125" ry="62" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <path d="M420 148 C470 180 440 230 452 280 S480 370 462 418" className="fill-none stroke-petrol" strokeWidth="9" opacity="0.45" />
      <Label x={300} y={136}>Lake</Label>
      <Label x={490} y={385} anchor="start">Stream</Label>
      {/* paths */}
      <path
        d="M300 350 V198 M300 280 H95 M300 280 H560"
        className="fill-none stroke-soft"
        strokeWidth="9"
        strokeDasharray="2 0"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path d="M432 266 h40 M432 294 h40" className="stroke-ink" strokeWidth="4" />
      <Label x={484} y={314} anchor="start">Bridge</Label>
      {/* buildings */}
      <rect x="252" y="352" width="96" height="44" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <Label x={300} y={380}>Reception</Label>
      <rect x="38" y="340" width="118" height="58" rx="3" className="fill-mist stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      <Label x={97} y={375}>Car park</Label>
      {/* north */}
      <path d="M556 70 V28 M556 28 l-9 14 M556 28 l9 14" className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round" />
      <Label x={556} y={92}>N</Label>
      <Spot x={204} y={368}>A</Spot>
      <Spot x={70} y={280}>B</Spot>
      <Spot x={190} y={246}>C</Spot>
      <Spot x={334} y={246}>D</Spot>
      <Spot x={400} y={314}>E</Spot>
      <Spot x={535} y={246}>F</Spot>
      <Spot x={300} y={42}>G</Spot>
      <Spot x={146} y={130}>H</Spot>
    </svg>
  );
}

function Museum() {
  return (
    <svg viewBox="0 0 600 420" role="img" aria-label={TITLES["harbour-museum"]} className="w-full">
      <rect x="20" y="20" width="560" height="360" className="fill-sheet stroke-ink" strokeWidth="4" />
      {/* walls */}
      <path
        d="M215 380 V270 H20 M385 380 V270 H580 M20 145 H190 V20 M580 145 H410 V20"
        className="fill-none stroke-ink"
        strokeWidth="3"
      />
      {/* doors */}
      <path d="M215 345 V310 M385 345 V310 M190 110 V75 M410 110 V75" className="stroke-sheet" strokeWidth="7" />
      <path d="M262 380 H338" className="stroke-sheet" strokeWidth="9" />
      <circle cx="300" cy="200" r="72" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <Label x={300} y={206}>Hall</Label>
      {/* stairs */}
      <path d="M255 30 H345 M255 42 H345 M255 54 H345 M255 66 H345 M255 78 H345" className="stroke-soft" strokeWidth="3" />
      <Label x={300} y={106}>Stairs</Label>
      <Label x={108} y={214}>Ship gallery</Label>
      <path d="M300 412 V392 M300 392 l-8 9 M300 392 l8 9" className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round" />
      <Label x={352} y={409}>Entrance</Label>
      <Spot x={118} y={328}>A</Spot>
      <Spot x={482} y={328}>B</Spot>
      <Spot x={482} y={208}>C</Spot>
      <Spot x={104} y={82}>D</Spot>
      <Spot x={496} y={82}>E</Spot>
    </svg>
  );
}

function College() {
  return (
    <svg viewBox="0 0 600 440" role="img" aria-label={TITLES["westbrook-college"]} className="w-full">
      <rect x="1" y="1" width="598" height="438" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* paths */}
      <path
        d="M300 400 V250 M300 250 H95 M300 250 H520"
        className="fill-none stroke-soft"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="300" cy="250" r="26" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <circle cx="300" cy="250" r="6" className="fill-petrol" />
      <Label x={334} y={284} anchor="start">Fountain</Label>
      {/* buildings */}
      <rect x="220" y="120" width="160" height="82" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <Label x={300} y={166}>Main building</Label>
      <rect x="404" y="304" width="150" height="82" rx="3" className="fill-mist stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      <Label x={479} y={350}>Sports field</Label>
      <path d="M268 406 H290 M310 406 H332" className="stroke-ink" strokeWidth="6" strokeLinecap="round" />
      <Label x={300} y={430}>Main gate</Label>
      <Spot x={246} y={340}>A</Spot>
      <Spot x={352} y={340}>B</Spot>
      <Spot x={62} y={250}>C</Spot>
      <Spot x={176} y={214}>D</Spot>
      <Spot x={300} y={66}>E</Spot>
      <Spot x={440} y={214}>F</Spot>
      <Spot x={552} y={250}>G</Spot>
    </svg>
  );
}

function Farm() {
  return (
    <svg viewBox="0 0 600 440" role="img" aria-label={TITLES["kingsmoor-farm"]} className="w-full">
      <rect x="1" y="1" width="598" height="438" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* paths */}
      <path
        d="M300 405 V292 M218 292 H382 C418 292 440 262 440 232 H560 M218 292 C176 292 92 300 92 250 V120 M300 292 H218"
        className="fill-none stroke-soft"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.55"
      />
      <ellipse cx="300" cy="226" rx="82" ry="46" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <Label x={300} y={232}>Pond</Label>
      {/* buildings */}
      <rect x="196" y="322" width="74" height="46" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="330" y="322" width="74" height="46" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="140" y="166" width="54" height="116" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="28" y="28" width="128" height="88" rx="3" className="fill-none stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      <rect x="58" y="44" width="68" height="52" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="212" y="40" width="176" height="98" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="402" y="172" width="58" height="42" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <rect x="432" y="40" width="68" height="56" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      {/* fence with a small gate */}
      <path d="M512 120 V214 M512 250 V392" className="stroke-ink" strokeWidth="4" strokeDasharray="3 7" />
      <path d="M512 214 L530 202" className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
      <Label x={524} y={386} anchor="start">Fence</Label>
      <path d="M262 410 H286 M314 410 H338" className="stroke-ink" strokeWidth="6" strokeLinecap="round" />
      <Label x={300} y={432}>Gate</Label>
      <Spot x={233} y={345}>C</Spot>
      <Spot x={367} y={345}>F</Spot>
      <Spot x={167} y={224}>A</Spot>
      <Spot x={92} y={70}>G</Spot>
      <Spot x={300} y={89}>B</Spot>
      <Spot x={431} y={193}>D</Spot>
      <Spot x={466} y={68}>E</Spot>
      <Spot x={566} y={232}>H</Spot>
    </svg>
  );
}

function Station() {
  return (
    <svg viewBox="0 0 600 460" role="img" aria-label={TITLES["linford-station"]} className="w-full">
      <rect x="1" y="1" width="598" height="458" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* tracks and platform */}
      <path d="M24 26 H576 M24 42 H576" className="stroke-soft" strokeWidth="3" />
      <path d="M36 20 V48 M76 20 V48 M116 20 V48 M156 20 V48 M196 20 V48 M236 20 V48 M276 20 V48 M316 20 V48 M356 20 V48 M396 20 V48 M436 20 V48 M476 20 V48 M516 20 V48 M556 20 V48" className="stroke-soft" strokeWidth="3" opacity="0.5" />
      <rect x="24" y="56" width="552" height="58" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <Label x={300} y={91}>Platform</Label>
      {/* hall */}
      <rect x="140" y="132" width="320" height="270" className="fill-sheet stroke-ink" strokeWidth="4" />
      <path d="M250 132 H350" className="stroke-sheet" strokeWidth="8" />
      <path d="M256 124 V140 M272 124 V140 M288 124 V140 M312 124 V140 M328 124 V140 M344 124 V140" className="stroke-ink" strokeWidth="3" />
      <Label x={362} y={160} anchor="start">Gates</Label>
      <path d="M262 402 H338" className="stroke-sheet" strokeWidth="9" />
      {/* rooms */}
      <path d="M140 262 H232 V176 M140 284 H232 V402 M460 262 H368 V176 M460 284 H368 V402 M140 176 H232 M460 176 H368" className="fill-none stroke-ink" strokeWidth="3" />
      <path d="M232 204 V236 M232 328 V360 M368 204 V236 M368 328 V360" className="stroke-sheet" strokeWidth="7" />
      {/* clock */}
      <circle cx="300" cy="292" r="24" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <path d="M300 292 V277 M300 292 L310 298" className="fill-none stroke-petrol" strokeWidth="3" strokeLinecap="round" />
      <Label x={300} y={338}>Clock</Label>
      {/* street */}
      <path d="M24 448 H576" className="stroke-soft" strokeWidth="3" strokeDasharray="14 9" />
      <Label x={548} y={438}>Street</Label>
      <path d="M300 436 V412 M300 412 l-8 9 M300 412 l8 9" className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round" />
      <Label x={316} y={432} anchor="start">Main entrance</Label>
      <rect x="30" y="346" width="84" height="74" rx="3" className="fill-none stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      <Spot x={414} y={219}>A</Spot>
      <Spot x={72} y={383}>B</Spot>
      <Spot x={186} y={343}>C</Spot>
      <Spot x={54} y={85}>D</Spot>
      <Spot x={186} y={219}>E</Spot>
      <Spot x={300} y={212}>F</Spot>
      <Spot x={414} y={343}>G</Spot>
      <Spot x={546} y={85}>H</Spot>
    </svg>
  );
}

function Wetlands() {
  const trees = [[455, 90], [505, 70], [560, 95], [470, 150], [575, 170], [460, 290], [510, 320], [565, 290], [540, 370], [480, 375]] as const;
  return (
    <svg viewBox="0 0 600 440" role="img" aria-label={TITLES["marlow-wetlands"]} className="w-full">
      <rect x="1" y="1" width="598" height="438" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* lake, island, channel */}
      <ellipse cx="195" cy="110" rx="165" ry="82" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <ellipse cx="185" cy="112" rx="46" ry="26" className="fill-sheet stroke-petrol" strokeWidth="2" />
      <Label x={90} y={108}>Lake</Label>
      <path d="M8 292 H408 C440 292 430 420 470 432" className="fill-none stroke-petrol" strokeWidth="9" opacity="0.45" />
      {/* wood */}
      {trees.map(([x, y]) => (
        <path key={`${x} ${y}`} d={`M${x} ${y - 20} l15 28 h-30 z M${x} ${y + 8} v9`} className="fill-petrol-wash stroke-soft" strokeWidth="2" />
      ))}
      <Label x={520} y={262}>Wood</Label>
      {/* paths */}
      <path d="M300 372 V232 M300 232 H62 M300 232 H540 M300 232 C330 200 372 190 384 148" className="fill-none stroke-soft" strokeWidth="9" strokeLinecap="round" opacity="0.6" />
      <path d="M284 276 v32 M316 276 v32" className="stroke-ink" strokeWidth="4" />
      <Label x={326} y={280} anchor="start">Bridge</Label>
      {/* buildings */}
      <rect x="230" y="374" width="140" height="46" rx="3" className="fill-mist stroke-ink" strokeWidth="2" />
      <Label x={300} y={403}>Visitor Centre</Label>
      <rect x="18" y="374" width="100" height="46" rx="3" className="fill-none stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      <Label x={68} y={403}>Car park</Label>
      <Spot x={174} y={397}>A</Spot>
      <Spot x={346} y={338}>B</Spot>
      <Spot x={254} y={338}>C</Spot>
      <Spot x={48} y={232}>D</Spot>
      <Spot x={185} y={112}>E</Spot>
      <Spot x={418} y={232}>F</Spot>
      <Spot x={556} y={232}>G</Spot>
      <Spot x={388} y={130}>H</Spot>
    </svg>
  );
}

function Tram() {
  return (
    <svg viewBox="0 0 600 440" role="img" aria-label={TITLES["harbour-tram"]} className="w-full">
      <rect x="1" y="1" width="598" height="438" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* water */}
      <path d="M2 396 C100 380 200 408 300 394 S500 384 598 398 V438 H2 Z" className="fill-petrol-wash stroke-petrol" strokeWidth="2" />
      <Label x={90} y={424}>Water</Label>
      {/* streets */}
      <path d="M300 212 V96 M300 236 V372 M300 76 H40 M300 76 H560" className="fill-none stroke-soft" strokeWidth="9" strokeLinecap="round" opacity="0.6" />
      <circle cx="300" cy="76" r="30" className="fill-sheet stroke-soft" strokeWidth="9" opacity="0.9" />
      {/* square */}
      <rect x="216" y="146" width="168" height="62" rx="3" className="fill-none stroke-soft" strokeWidth="2" strokeDasharray="6 5" />
      {/* line and stop */}
      <path d="M8 218 H592 M8 230 H592" className="stroke-ink" strokeWidth="3" />
      {Array.from({ length: 29 }, (_, i) => (
        <path key={i} d={`M${18 + i * 20} 213 V235`} className="stroke-ink" strokeWidth="2" opacity="0.5" />
      ))}
      <rect x="248" y="212" width="104" height="24" rx="4" className="fill-mist stroke-ink" strokeWidth="2" />
      <Label x={300} y={230}>Stop</Label>
      <Label x={300} y={166}>Square</Label>
      <Label x={60} y={204}>Tram line</Label>
      <Spot x={192} y={178}>A</Spot>
      <Spot x={408} y={178}>B</Spot>
      <Spot x={300} y={76}>C</Spot>
      <Spot x={48} y={112}>D</Spot>
      <Spot x={552} y={112}>E</Spot>
      <Spot x={256} y={270}>F</Spot>
      <Spot x={300} y={376}>G</Spot>
      <Spot x={556} y={270}>H</Spot>
    </svg>
  );
}

function Drip() {
  const plants = [250, 350, 450, 550];
  return (
    <svg viewBox="0 0 640 380" role="img" aria-label={TITLES["drip-irrigation"]} className="w-full">
      <rect x="1" y="1" width="638" height="378" rx="6" className="fill-sheet stroke-line" strokeWidth="2" />
      {/* platform and container */}
      <path d="M40 320 V170 H150 V320 M40 245 L150 170 M40 320 L150 245" className="fill-none stroke-soft" strokeWidth="4" />
      <rect x="45" y="80" width="100" height="88" rx="8" className="fill-petrol-wash stroke-ink" strokeWidth="3" />
      <path d="M47 105 H143" className="stroke-petrol" strokeWidth="3" />
      {/* pipe, with the small box on it */}
      <path d="M120 168 V205 H195 V330 H620" className="fill-none stroke-petrol" strokeWidth="11" strokeLinejoin="round" />
      <rect x="144" y="190" width="34" height="30" rx="4" className="fill-sheet stroke-ink" strokeWidth="3" />
      <path d="M150 198 L172 212 M150 212 L172 198" className="stroke-ink" strokeWidth="2" />
      {/* narrow tubes and plants */}
      {plants.map((x) => (
        <g key={x}>
          <path d={`M${x} 325 V120`} className="stroke-petrol" strokeWidth="4" />
          {[150, 215, 280].map((y) => (
            <g key={y}>
              <path
                d={`M${x + 30} ${y + 18} V${y - 4} M${x + 30} ${y + 4} C${x + 18} ${y} ${x + 16} ${y - 12} ${x + 18} ${y - 14} C${x + 28} ${y - 12} ${x + 30} ${y - 4} ${x + 30} ${y + 2} C${x + 42} ${y - 2} ${x + 44} ${y - 12} ${x + 42} ${y - 16} C${x + 32} ${y - 12} ${x + 30} ${y - 4} ${x + 30} ${y + 2}`}
                className="fill-petrol-wash stroke-ink"
                strokeWidth="2"
              />
              <circle cx={x} cy={y + 10} r="4.5" className="fill-sheet stroke-ink" strokeWidth="2" />
            </g>
          ))}
        </g>
      ))}
      <path d="M362 234 c6 8 6 13 0 13 s-6 -5 0 -13" className="fill-petrol" />
      {/* labels */}
      <Spot x={95} y={45}>1</Spot>
      <path d="M95 62 V78" className="stroke-ink" strokeWidth="2" />
      <Spot x={225} y={185}>2</Spot>
      <path d="M208 190 L180 200" className="stroke-ink" strokeWidth="2" />
      <Spot x={300} y={358}>3</Spot>
      <Spot x={400} y={258}>4</Spot>
      <path d="M384 251 L355 229" className="stroke-ink" strokeWidth="2" />
    </svg>
  );
}

export function Figure({ id }: { id: FigureId }) {
  const Drawing = { "ashmere-park": Park, "harbour-museum": Museum, "westbrook-college": College, "kingsmoor-farm": Farm, "linford-station": Station, "marlow-wetlands": Wetlands, "harbour-tram": Tram, "drip-irrigation": Drip }[id];
  return (
    <figure className="max-w-2xl">
      <Drawing />
    </figure>
  );
}
