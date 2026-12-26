const WIDTH = 960;
const HEIGHT = 540;
const SHOTS = [
  { start: 0, caption: "Làng nhỏ thức dậy bên dòng nước." },
  { start: 1.8, caption: "Cú con nghe chiếc chuông gọi nắng." },
  { start: 4.45, caption: "Ở phiên chợ, ai cũng có một giai điệu." },
];

function scatter(count, seed, draw) {
  let state = seed;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  return Array.from({ length: count }, (_, index) => draw(random, index)).join("");
}

function paintHatch(count, seed, color, opacity, width = WIDTH, height = HEIGHT) {
  const marks = scatter(count, seed, (random) => {
    const x = Math.round(random() * width);
    const y = Math.round(random() * height);
    const span = Math.round(3 + random() * 13);
    return `M${x} ${y}l-${span >> 1} ${span}`;
  });
  return `<path d="${marks}" fill="none" stroke="${color}" stroke-width="1.1" opacity="${opacity}"/>`;
}

function paper() {
  const grain = scatter(1700, 16, (random, index) => {
    const x = Math.round(random() * WIDTH);
    const y = Math.round(random() * HEIGHT);
    const radius = (0.2 + random() * 1.35).toFixed(2);
    const color = index % 3 === 0 ? "#fff8e3" : "#604d40";
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`;
  });
  return `<g opacity=".18" pointer-events="none">${grain}</g>`;
}

function sky() {
  return `<rect x="-105" width="1170" height="540" fill="#f6e9d3"/>
    <path d="M-80 108Q131 82 279 98T583 104T1030 74v24Q790 139 598 128T232 126T-80 134Z" fill="#c4cfca" opacity=".58"/>
    <path d="M-100 172Q165 118 417 152T1008 138l48 31Q750 183 603 174T272 176T-100 194Z" fill="#e8b98d" opacity=".44"/>
    <path d="M-100 208Q76 224 274 207T653 212T1070 180v22Q701 244 513 232T-100 242Z" fill="#afc8c6" opacity=".36"/>
    <path d="M-100 260Q150 234 344 258T1060 236v30Q745 297 463 280T-100 286Z" fill="#edc1a3" opacity=".42"/>`;
}

function sun(x, y, size) {
  const rays = Array.from({ length: 14 }, (_, i) => {
    const degrees = (i * 360) / 14;
    return `<path d="M0 -37v-7" transform="rotate(${degrees})"/>`;
  }).join("");
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <g stroke="#fff7dd" stroke-width="2" stroke-linecap="round">${rays}</g>
    <circle r="31" fill="#f1b963" opacity=".36"/>
    <path d="M-24 2C-28-12-12-27 3-25c16-1 25 11 23 26C23 21 9 29-7 24-20 20-26 11-24 2Z" fill="#ebaa58"/>
    <circle cx="-10" cy="1" r="2" fill="#60463b"/><circle cx="10" cy="1" r="2" fill="#60463b"/>
    <path d="M-5 7q5 6 10 0" fill="none" stroke="#60463b" stroke-width="1.5"/>
    <circle cx="-15" cy="7" r="3.5" fill="#e58970"/><circle cx="15" cy="7" r="3.5" fill="#e58970"/>
  </g>`;
}

function hills(path, color, id, seed, hatchColor = "#e8e0be") {
  const washes = scatter(170, seed + 1, (random, index) => {
    const x = Math.round(random() * WIDTH);
    const y = Math.round(random() * HEIGHT);
    const length = Math.round(8 + random() * 35);
    const angle = Math.round(random() * 35 - 35);
    const fill = index % 2 ? "#e1c58c" : "#253944";
    return `<path d="M0 0q${length / 2} -4 ${length} 0l-3 5q-${length / 2} -1 -${length - 5} 1Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${angle})"/>`;
  });
  return `<defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs>
    <path d="${path}" fill="${color}"/>
    <g clip-path="url(#${id})"><g opacity=".16">${washes}</g>${paintHatch(1700, seed, hatchColor, ".36")}</g>`;
}

function tree(x, y, scale, color) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 2l1-43" stroke="#674b38" stroke-width="2.4"/>
    <path d="M0-12c-19-3-15-30-1-48 19 11 19 42 1 48Z" fill="${color}"/>
    <path d="M0-15v-39m0 24-8-11m8 18 9-13m-9 3 7-11m-7 7-5-10" fill="none" stroke="#f6dfac" opacity=".5"/>
  </g>`;
}

function house(x, y, size, plaster, roof) {
  const tiles = Array.from({ length: 7 }, (_, index) =>
    `<path d="M${-37 + 9 * index} -51q5 8 10 0m-5 8q5 8 10 0"/>`
  ).join("");
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path d="M-35-44 25-44 44-56 42-2 24 6-35 2Z" fill="${plaster}"/>
    <path d="M23-41l20-15-1 54-18 8Z" fill="#9c7a62" opacity=".31"/>
    <path d="m-46-40 19-33 42 1 23 27 11-13-18-31-56 7-20 39Z" fill="${roof}"/>
    <path d="m-46-40 19-33 42 1 23 27Z" fill="#7e453f" opacity=".3"/>
    <g stroke="#f4c38a" stroke-width="1.1" fill="none" opacity=".5">${tiles}</g>
    <path d="M-9 3v-14q0-11 9-11t9 11V4m-28-31v10m39-13v10" fill="#66564a" stroke="#66564a" stroke-width="5" stroke-linecap="round"/>
    <path d="M-29-5l15 1m35-32 10-5M25 0l10-5" stroke="#9a7660" stroke-width="2" opacity=".45"/>
  </g>`;
}

const ink = ["#b76b5b", "#688988", "#7c8060", "#c58e52"];

function musicNotes(anchors) {
  return anchors.map(([x, y, shift], index) =>
    `<g data-note-x="${x}" data-note-y="${y}" data-note-shift="${shift}" fill="${ink[index % ink.length]}" transform="translate(${x} ${y})">
      <ellipse cx="-3" cy="5" rx="3.8" ry="2.7" transform="rotate(-20)"/>
      <path d="M0 5V-12l8 4v3L1-8Z"/>
    </g>`
  ).join("");
}

function village() {
  const houses = [
    [113, 430, .74], [179, 438, .86], [253, 418, .64], [698, 427, .66],
    [756, 448, .96], [823, 441, .62], [464, 229, .44], [546, 255, .41],
  ].map(([x, y, size], index) => house(x, y, size, "#efdfbd", index % 3 === 0 ? "#a35c47" : "#c48057")).join("");
  const trees = [
    [53, 448, 1.2], [89, 441, .82], [150, 445, .6], [216, 450, .98], [304, 436, 1.1],
    [611, 465, 1.5], [651, 440, .81], [725, 442, 1.13], [890, 443, .95], [928, 471, 1.35],
    [401, 217, .43], [436, 221, .64], [490, 260, .59], [523, 243, .72], [575, 261, .68],
  ].map(([x, y, size], index) => tree(x, y, size, ["#526f59", "#8d884f", "#b28657"][index % 3])).join("");
  return `${sky()}${sun(609, 86, .96)}
    <g data-far>
      <path d="M-90 448 108 310 206 221 303 341l64 58 103 49Z" fill="#b4bfb9"/>
      <path d="m155 269 51-48 76 94-52-29-18 16-21-24-29 6Z" fill="#f2ecdc"/>
      <path d="m587 450 128-101 94-81 48-8 82 84 113 67v39Z" fill="#bdc5ba"/>
      <path d="m787 285 22-17 48-8 46 47-44-15-23 12-18-19Z" fill="#f6ead3"/>
    </g>
    <g data-ground>
      ${hills("M-45 454Q83 403 166 335T313 273Q353 247 386 182l36-2q33 29 51 57t71 67l52 164Z", "#436771", "village-blue", 56)}
      ${hills("M355 468Q453 352 481 281t108-48q51 1 111 64t119 78l99 93Z", "#758660", "village-green", 71)}
      <path d="M453 233c12 27 1 62 21 104 13 33 30 56 32 93l-85 41c23-49 27-83 23-117-5-54 2-90-5-114Z" fill="#b8dbd9"/>
      <path d="M450 239c10 27 2 67 17 99 10 30 24 57 25 87" fill="none" stroke="#f7f4dd" stroke-width="8" opacity=".65"/>
      <path data-water d="M448 249c7 27 3 57 14 93s23 51 24 74M456 246c7 27 5 62 18 105s21 50 24 69" fill="none" stroke="#fbf6df" stroke-width="2.6" stroke-dasharray="8 13"/>
      <path d="m385 184 3-56 15-1 4 56z" fill="#f0dfbf"/><path d="m385 132 11-25 10 25z" fill="#325a62"/>
      <path d="M395 143v10m0 26v-12" stroke="#5e5449" stroke-width="3"/>
      ${hills("M-50 405Q56 410 170 437t212 2q99-37 204-5t188 3Q865 393 1000 405v135H-50Z", "#8b986e", "village-meadow", 82)}
      <path d="M-38 502c194-54 274 16 441-31s254-7 597 8" fill="none" stroke="#d8ba81" stroke-width="14" opacity=".65"/>
      <path d="M-38 498c194-54 274 16 441-31s254-7 597 8" fill="none" stroke="#f3dfab" stroke-width="2" opacity=".6"/>
      ${trees}${houses}
      <g stroke="#f4ecce" fill="none" stroke-width="1.2" opacity=".7">
        <path d="M28 389c134-54 197 24 292-31s120-76 201-64 146-24 247-78"/>
        <path d="M26 395c134-54 204 22 298-33s120-73 201-61 146-24 247-78"/>
        <path d="M24 400c134-54 204 23 301-31s122-73 202-59 146-23 245-78"/>
      </g>
      ${musicNotes([[291,354,0],[325,344,.2],[561,294,.5],[641,266,.7],[753,225,.3]])}
      <g data-birds stroke="#5d5449" stroke-width="2.3" stroke-linecap="round" fill="none">
        <path d="M165 181q5-4 9 3 6-5 10-2m104-31q5-4 9 3 6-5 10-2m447 21q5-4 9 3 6-5 10-2"/>
      </g>
    </g>`;
}

function owl() {
  const silhouette = "M-48 49C-71 27-78-21-60-58l-5-33 30 20c30-10 55-8 78 3l24-22-4 44c28 42 24 91-2 133-31 43-109 39-126-13Z";
  const wingMarks = scatter(48, 608, (random) => {
    const x = Math.round(-18 + random() * 69);
    const y = Math.round(-40 + random() * 117);
    return `M${x} ${y}q4 5 7 0`;
  });
  return `<g transform="translate(621 269)">
    <defs><clipPath id="owl-body-outline"><path d="${silhouette}"/></clipPath></defs>
    <path d="M-24 116l-2 26m37-27 4 28m-42-1-11 4m52-2 8 3" fill="none" stroke="#645044" stroke-width="3.5" stroke-linecap="round"/>
    <path d="${silhouette}" fill="#b8754d" stroke="#915740" stroke-width="2.5"/>
    <g clip-path="url(#owl-body-outline)">
      <path d="M-78 17q64 42 153-13v123H-78Z" fill="#925642" opacity=".27"/>
      <g transform="translate(-90 -104)">${paintHatch(650, 391, "#f4cb97", ".48", 180, 228)}</g>
    </g>
    <path d="M-43 16q-50-24-15-58 22-22 51 2 28-27 55-10 39 26 3 62C19 51-13 60-43 16Z" fill="#f0d4a6"/>
    <path d="M-51-18c-2-14 16-28 31-22 17 6 19 28 5 36s-32 3-36-14Zm55-8c0-16 15-25 28-19 14 6 20 25 6 34S6-8 4-26Z" fill="#fcf3df" stroke="#9c7251" stroke-width="2.4"/>
    <g data-owl-eyes fill="#4d3a37"><circle cx="-24" cy="-22" r="5"/><circle cx="25" cy="-26" r="5"/></g>
    <path d="M-11-4 6-7 0 8Z" fill="#c56f47" stroke="#935638" stroke-width="1.5"/>
    <path data-owl-mouth d="M-5 14q6 9 12-2" fill="none" stroke="#5e4036" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="-39" cy="4" rx="9" ry="5" fill="#df987e"/><ellipse cx="41" cy="-2" rx="9" ry="5" fill="#df987e"/>
    <g data-owl-wing><path d="M13 23C21 6 53 4 65 39q9 31-21 62C22 90 8 47 13 23Z" fill="#a76246"/>
    <path d="M21 31q5 10 12 7m-13 8q10 9 20 5m-14 11q11 9 19 3m-9 11q6 6 14 3" fill="none" stroke="#f3c48e" stroke-width="1.7"/></g>
    <path d="${wingMarks}" stroke="#f4d3a3" stroke-width="1" fill="none" opacity=".36"/>
  </g>`;
}

function bellShot() {
  return `${sky()}${sun(359, 114, .76)}
    <g data-far>
      ${hills("M-100 476Q0 432 95 416t129-48q46-81 111-36t135 67q68 14 156-18t155-49q76 0 111 38t164 23v147H-100Z", "#87a09a", "bell-far", 6)}
      <path d="M-88 476Q15 405 159 443t232 16q99-57 197-20t145 15q79-61 167-38l161 41v83H-88Z" fill="#6c8265"/>
    </g>
    <g data-ground>
      <path d="M105 541V282q0-64 72-86 49-13 68 21 20 36 10 90l-14 234Z" fill="#a4c7c6"/>
      <path d="M128 523q9-51 8-98l-1-136q0-46 44-69m-26 301q13-64 12-121l2-115q5-32 33-52m19 277q12-83 7-149l-1-83" fill="none" stroke="#e0ebe1" stroke-width="5" opacity=".63"/>
      <path data-water d="M143 265l-4 239m41-257-7 253m49-245-7 248" stroke="#fcf3df" stroke-dasharray="12 15" opacity=".65" fill="none" stroke-width="2"/>
      <circle cx="174" cy="344" r="8.2" fill="#faf3dd"/><circle cx="206" cy="339" r="8.2" fill="#faf3dd"/>
      <circle cx="175" cy="344" r="2.5" fill="#4d4c43"/><circle cx="207" cy="339" r="2.5" fill="#4d4c43"/>
      <path d="M183 355q8 11 16-2" fill="none" stroke="#526566" stroke-width="2.4"/>
      <path d="M295 540V414h133v126" fill="#e2d0aa" stroke="#b69e79" stroke-width="2"/>
      <path d="M307 411v-83q0-44 57-44t57 44v83" fill="none" stroke="#e9d7b4" stroke-width="10"/>
      <path d="M287 421h148l-13-20H306Z" fill="#a4624c"/>
      <path d="M376 460q-22-21-30 7l1 26h36v-26z" fill="#867862"/>
      <g data-bell>
        <path d="M362 279v24" stroke="#796249" stroke-width="3"/>
        <circle cx="362" cy="302" r="6" fill="#a67447"/>
        <path d="M328 364q10-10 11-28c1-38 47-38 49 0q1 16 11 27c-19 13-58 15-71 1Z" fill="#d9a658" stroke="#a46f3e" stroke-width="2"/>
        <path d="M339 358q5-8 6-17 0-14 11-22" fill="none" stroke="#f4ca81" stroke-width="3"/>
        <path d="M331 365q35-10 66-2" fill="none" stroke="#896044" stroke-width="3"/>
        <circle cx="365" cy="371" r="6" fill="#ad7947"/>
        <path d="M349 342q5-5 9-1m11 0q5-5 9 0m-22 6q9 12 16-1Z" stroke="#6e4d3d" stroke-width="2" fill="none"/>
      </g>
      <path d="M449 540V450h360v90" fill="#e6cfaa"/>
      <path d="M415 451l52-43 287 2 77 44Z" fill="#ac6955" stroke="#925542" stroke-width="2"/>
      <path d="M460 421h306m-322 11h342m-362 11h389" stroke="#dfad87" stroke-width="2" opacity=".72"/>
      ${Array.from({ length: 20 }, (_, i) => `<path d="m${472 + i * 14} 411-17 39" fill="none" stroke="#834d42" opacity=".45"/>`).join("")}
      <g data-owl>${owl()}</g>
      ${musicNotes([[440,195,.12],[490,181,.37],[518,139,.51],[567,116,.77],[625,135,.53],[679,123,.32],[741,189,.15]])}
      <path d="M317 316q-8 3-8 11m1-21-9 7m108 16q1-8-4-12m10 5 5 5" fill="none" stroke="#8f7863" stroke-width="1.7" stroke-linecap="round"/>
    </g>`;
}

function windowArch(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-14 9v-22a14 18 0 0 1 28 0V9Z" fill="#776b61" stroke="#c0ae94" stroke-width="7"/>
    <path d="M-1 8v-34m-13 22h28M-21 12h42" fill="none" stroke="#e1ccaa" stroke-width="3"/>
    <path d="M-14 9h28" stroke="#9a7860" stroke-width="4"/>
  </g>`;
}

function child(x, y, size, coat, cap, motion = "") {
  return `<g transform="translate(${x} ${y}) scale(${size})"><g ${motion}>
    <ellipse cy="9" rx="30" ry="5" fill="#906e51" opacity=".24"/>
    <path d="M-13-13-16 6h9m16-22 6 21h10" fill="none" stroke="#574739" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-19-60q19-13 39 1l13 36q-33 21-65 1Z" fill="${coat}" stroke="#795f4d" stroke-width="1.8"/>
    <path d="M-20-52-39-69m57 18 24-21" fill="none" stroke="#d6a184" stroke-width="7" stroke-linecap="round"/>
    <path d="M-33-52l8-10m51 9 8 9" stroke="#f4e2ba" stroke-width="3"/>
    <path d="M-24-73q6-27 30-27 27 4 25 28-2 22-28 23-24 0-27-24Z" fill="#e7af8e" stroke="#a97661" stroke-width="1.5"/>
    <path d="M-31-78q-3-21 17-26 20-6 41 12l7 14-28-12-21 10Z" fill="${cap}"/>
    <circle cx="-10" cy="-73" r="2.8" fill="#544038"/><circle cx="10" cy="-73" r="2.8" fill="#544038"/>
    <ellipse cx="-14" cy="-66" rx="5" ry="3.9" fill="#d48672"/><ellipse cx="17" cy="-66" rx="5" ry="3.9" fill="#d48672"/>
    <path d="M-6-64Q3-51 11-64Z" fill="#6e4840"/>
  </g></g>`;
}

function market() {
  const bunting = Array.from({ length: 15 }, (_, i) => {
    const x = 205 + i * 34;
    const y = 142 + 0.00031 * (x - 450) ** 2;
    const color = ["#b66b57", "#8a9d78", "#cc9c58", "#7d9c9a"][i % 4];
    return `<path d="M${x} ${y}l21 1-8 19Z" fill="${color}"/>`;
  }).join("");
  const cobbles = scatter(400, 312, (random) => {
    const x = Math.round(random() * 1020 - 30);
    const y = Math.round(418 + random() * 130);
    const size = Math.round(7 + random() * 24);
    return `M${x} ${y}q${size} -4 ${size + 2} 2`;
  });
  return `${sky()}
    <g data-far>
      <path d="M-40 74 125 81v344H-40Z" fill="#d9b897"/>
      <path d="M111 115 317 108v314H111Z" fill="#e8ccac"/>
      <path d="M107 122 134 64l140-8 45 57Z" fill="#ad6b57"/>
      <path d="M289 164h215v255H289Z" fill="#f1dec0"/>
      <path d="m280 173 24-39 169-10 37 43Z" fill="#c48761"/>
      <path d="M537 148h185v276H537Z" fill="#ead0a4"/>
      <path d="m522 150 33-46 148-7 26 46Z" fill="#c99a5c"/>
      <path d="m715 81 263-10v353H715Z" fill="#b7c9c0"/>
      <path d="m690 91 47-39 190 3 62 27Z" fill="#8b6353"/>
      <path d="M115 109l199-1m-22 54 208-4m33-17 186-8m-10-48 271-7" stroke="#eec4a1" stroke-width="5" opacity=".66"/>
      ${windowArch(49, 180)}${windowArch(190, 172)}${windowArch(259, 218, .8)}
      ${windowArch(337, 228, .9)}${windowArch(429, 220, .85)}
      ${windowArch(608, 203, .87)}${windowArch(689, 192, .88)}
      ${windowArch(786, 146, 1.15)}${windowArch(896, 168, 1.14)}
      ${windowArch(752, 256, .9)}${windowArch(921, 271)}
      <path d="M840 430v-83q0-44 36-44 37 0 37 45v82Z" fill="#75918c" stroke="#d0dbcb" stroke-width="9"/>
      <path d="M868 425v-113m17 113v-113m-31 102v-85m44 85v-85" stroke="#bccbc0" opacity=".48" stroke-width="2"/>
      <path d="M-67 437v-104q0-54 44-54t60 56v104Z" fill="#8a7465"/>
      <path d="M204 144q227 43 487 2" fill="none" stroke="#887257" stroke-width="2"/>
      ${bunting}
    </g>
    <g data-ground>
      <path d="M-100 420Q181 398 442 406t637 9v140H-100Z" fill="#dac3a2"/>
      <path d="${cobbles}" fill="none" stroke="#9e7d65" opacity=".31"/>
      <path d="M530 291h269v21H530Z" fill="#9e7052"/>
      <path d="M553 284h222l46 49H510Z" fill="#efddbd" stroke="#a46d55" stroke-width="2"/>
      <path d="m553 285-43 48h39l28-48Zm63 0-18 48h39l6-48Zm66 0 6 48h39l-16-48Zm63 0 29 48h46l-46-48Z" fill="#ad6654"/>
      <path d="M531 333v111m267-111v111" stroke="#8a6c4e" stroke-width="6"/>
      <path d="M544 395h247v49H544Z" fill="#b58f5e"/>
      <path d="M536 386h266v13H536Z" fill="#e0b982"/>
      <path d="M587 388q-18-18 0-20 16 0 17 19m12 0q-15-18 3-19 13 0 15 19m46 1q-18-24 0-26 16 2 17 23m6 3q-6-18 9-19 12 2 13 18m8 1q-11-20 6-23 16 3 17 23" fill="#bd7b49" stroke="#8c664e" stroke-width="2"/>
      ${child(110, 467, .72, "#aa735a", "#635c4d")}
      ${child(237, 483, 1.47, "#628383", "#9a6351", "data-market-dancer")}
      ${child(342, 483, 1.03, "#ba794f", "#716147")}
      ${child(689, 481, 1.13, "#ba8c5b", "#af6255", "data-market-jump")}
      ${child(851, 477, .92, "#829776", "#786553")}
      <g transform="translate(470 432) scale(1.23)">
        <path d="M-20-21-26 9h18m30-30 5 29h17" fill="none" stroke="#665348" stroke-width="6" stroke-linecap="round"/>
        <path d="m-25-98-11 71q32 22 74-2l-14-66Z" fill="#756956" stroke="#695748" stroke-width="2"/>
        <path d="M-10-97l16 52 13-54" fill="#be9b68"/>
        <path d="M-20-122q4-23 29-23 25 3 22 26-5 20-26 21-21 0-25-24Z" fill="#d9a383"/>
        <path d="M-24-130q-9-12 18-22l25 5 15 15-26-6Z" fill="#626f66"/>
        <circle cx="3" cy="-123" r="3.4" fill="#584438"/><circle cx="21" cy="-124" r="3" fill="#584438"/>
        <path d="M10-111q7 8 14-2" fill="none" stroke="#6f4c40" stroke-width="2"/>
        <path d="M2-92L21-79 27-93 67-120l-4-7-43 25-16 1Z" fill="#a96342" stroke="#754c37" stroke-width="2"/>
        <g data-market-bow>
          <path d="M-21-75q13 20 42 3" fill="none" stroke="#dfbe8e" stroke-width="9" stroke-linecap="round"/>
          <path d="m4-119 46 68m-47-66 45 68" fill="none" stroke="#584637" stroke-width="1.8"/>
        </g>
      </g>
      ${musicNotes([[268,341,.7],[397,291,.4],[466,263,.77],[536,230,.9],[330,270,.2],[599,261,.3],[783,300,.12],[847,315,.57]])}
    </g>`;
}

function createScene(root, { ticksPerSecond }) {
  const svg = root.querySelector(".storybook-stage");
  const caption = root.querySelector(".storybook-caption");
  const { gsap } = globalThis;
  if (!svg || !caption || !gsap) throw new Error("Storybook Comp requires its SVG, caption, and GSAP 3.13.0");

  svg.innerHTML = [village(), bellShot(), market()].map((art, index) =>
    `<g data-shot="${index}" display="${index === 0 ? "inline" : "none"}">${art}${paper()}</g>`
  ).join("");
  const shots = Array.from(svg.querySelectorAll("[data-shot]"), (group) => ({
    group,
    far: group.querySelector("[data-far]"),
    ground: group.querySelector("[data-ground]"),
    water: group.querySelector("[data-water]"),
    notes: Array.from(group.querySelectorAll("[data-note-x]"), (element) => ({
      element,
      x: Number(element.getAttribute("data-note-x")),
      y: Number(element.getAttribute("data-note-y")),
      shift: Number(element.getAttribute("data-note-shift")),
    })),
  }));
  const birds = svg.querySelector("[data-birds]");
  const bell = svg.querySelector("[data-bell]");
  const owlBody = svg.querySelector("[data-owl]");
  const owlEyes = svg.querySelector("[data-owl-eyes]");
  const owlWing = svg.querySelector("[data-owl-wing]");
  const marketDancer = svg.querySelector("[data-market-dancer]");
  const marketJump = svg.querySelector("[data-market-jump]");
  const marketBow = svg.querySelector("[data-market-bow]");

  const from = { villageZoom: 1, pan: 0, bellTilt: 0, owlLean: 0, marketZoom: 1 };
  const pose = { ...from };
  const sequence = gsap.timeline({ paused: true });
  sequence
    .fromTo(pose, { villageZoom: 1 }, { villageZoom: 1.047, duration: 1.8, ease: "sine.inOut" }, 0)
    .fromTo(pose, { pan: 0 }, { pan: -109, duration: 2.65, ease: "sine.inOut" }, 1.8)
    .fromTo(pose, { bellTilt: -11 }, { bellTilt: 8, duration: .3, repeat: 5, yoyo: true, ease: "sine.inOut" }, 2.02)
    .fromTo(pose, { owlLean: -3 }, { owlLean: 6, duration: .36, repeat: 3, yoyo: true, ease: "sine.inOut" }, 2.16)
    .fromTo(pose, { marketZoom: 1 }, { marketZoom: 1.045, duration: 1.55, ease: "sine.out" }, 4.45);

  const zoom = (scale) => `translate(${480 * (1 - scale)} ${257 * (1 - scale)}) scale(${scale})`;
  const float = (time, frequency) => Math.sin(time * Math.PI * 2 * frequency);
  let visibleShot = -1;

  return {
    renderFrame({ timeTicks }) {
      const time = Math.min(6, Math.max(0, timeTicks / ticksPerSecond));
      const index = time >= SHOTS[2].start ? 2 : time >= SHOTS[1].start ? 1 : 0;
      const beatTime = time - SHOTS[index].start;
      sequence.totalTime(time, true);
      if (index !== visibleShot) {
        shots.forEach(({ group }, shotIndex) => group.setAttribute("display", shotIndex === index ? "inline" : "none"));
        caption.textContent = SHOTS[index].caption;
        visibleShot = index;
      }
      const shot = shots[index];
      if (index === 0) {
        shot.far.setAttribute("transform", zoom(1 + (pose.villageZoom - 1) * .42));
        shot.ground.setAttribute("transform", zoom(pose.villageZoom));
        birds.setAttribute("transform", `translate(${beatTime * 12} ${float(beatTime, .9) * 3})`);
      } else if (index === 1) {
        shot.far.setAttribute("transform", `translate(${pose.pan * .38} 0)`);
        shot.ground.setAttribute("transform", `translate(${pose.pan} 0)`);
        bell.setAttribute("transform", `rotate(${pose.bellTilt} 362 281)`);
        owlBody.setAttribute("transform", `rotate(${pose.owlLean} 621 412)`);
        owlWing.setAttribute("transform", `rotate(${float(beatTime, 1.8) * 9} 28 30)`);
        const blink = beatTime % 1.22;
        owlEyes.setAttribute("transform", blink > 1.09 && blink < 1.2 ? "translate(0 -19) scale(1 .2)" : "");
      } else {
        shot.far.setAttribute("transform", zoom(1 + (pose.marketZoom - 1) * .42));
        shot.ground.setAttribute("transform", zoom(pose.marketZoom));
        marketDancer.setAttribute("transform", `rotate(${float(beatTime, 1.7) * 9} 0 3)`);
        marketJump.setAttribute("transform", `translate(0 ${-Math.abs(float(beatTime + .1, 1.5)) * 11})`);
        marketBow.setAttribute("transform", `rotate(${float(beatTime, 2.3) * 24} -15 -67)`);
      }
      if (shot.water) shot.water.setAttribute("stroke-dashoffset", String(-beatTime * 32));
      shot.notes.forEach(({ element, x, y, shift }) => {
        const progress = (beatTime * .64 + shift) % 1;
        const alpha = Math.sin(progress * Math.PI);
        element.setAttribute("transform", `translate(${x + progress * 24} ${y - progress * 39}) rotate(${float(progress, 1) * 12})`);
        element.setAttribute("opacity", String(.26 + alpha * .66));
      });
    },
    dispose() {
      sequence.kill();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
