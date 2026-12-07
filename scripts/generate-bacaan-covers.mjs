import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Original Bacaan editorial artwork. Run with node scripts/generate-bacaan-covers.mjs.
const pine = '#203e39', forest = '#326052', leaf = '#548478', mint = '#a6ba97';
const sand = '#e4c69d', paper = '#f6e6c5', clay = '#b75942', rust = '#843d32';
const ink = '#253633', ochre = '#d89a61', dusk = '#668b8a';
const path = (d, fill, stroke = 'none', w = 1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line = (d, stroke, w = 5) => path(d, 'none', stroke, w);
const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => oval(x, y, r, r, fill);
const at = (x, y, art, angle = 0, scale = 1) => `<g transform="translate(${x},${y}) rotate(${angle}) scale(${scale})">${art}</g>`;
const fade = (alpha, art) => `<g opacity="${alpha}">${art}</g>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const ground = (fill) => path('M0 430Q250 400 520 437T1200 423V630H0Z', fill);
const hills = (a, b) => path('M0 385Q156 242 312 338T626 343Q750 270 902 290T1200 322V630H0Z', a)
  + path('M0 437Q253 327 410 382T670 385Q880 308 1200 410V630H0Z', b);
const sprig = (x, y, s, fill) => at(x, y, line('M0 0Q-4 -76 7 -140', fill, 4)
  + path('M0 -38Q-43 -40 -51 -83Q-14 -78 0 -48M1 -52Q46 -57 52 -96Q20 -93 1 -65M3 -80Q-27 -91 -28 -122Q-5 -120 4 -94M5 -94Q31 -110 31 -137Q10 -128 5 -110M6 -121Q-10 -142 8 -160Q22 -140 6 -121', fill), 0, s);
const pineTree = (x, y, s, fill) => at(x, y, path('M-5 0V-35H-45L-25 -62H-38L-19 -90H-28L0 -138 28 -90H19L38 -62H25L45 -35H5V0Z', fill), 0, s);
const trees = (fill) => repeat(12, (i) => pineTree(20 + i * 108, 455 + (i % 3) * 9, 0.6 + (i * 7 % 11) / 10, fill));
const tent = (x, y, s, wall = clay) => at(x, y,
  path('M0 13L110 -105 236 -74 302 11 142 34Z', wall)
  + path('M110 -105L142 34 0 13Z', sand)
  + path('M110 -82L128 27 30 15Z', pine)
  + path('M110 -82L82 23 30 15Z', forest)
  + line('M110 -105L142 34 302 11M236 -74L110 -105 0 13', paper, 3)
  + line('M-26 24L0 13M302 11L332 22', ink, 2)
  + line('M-25 18v11M330 16v11', ink, 4), 0, s);
const bottle = (x, y, fill, s = 1, angle = 0) => at(x, y,
  path('M-19 -123H19V-108L29 -95Q37 -87 37 -72V-13Q37 0 24 0H-24Q-37 0 -37 -13V-72Q-37 -87 -29 -95L-19 -108Z', fill)
  + rect(-23, -135, 46, 20, pine, 5)
  + fade(0.22, rect(-36, -67, 72, 38, paper, 4))
  + fade(0.5, line('M-24 -82V-18M-14 -129V-122M-4 -129V-122M6 -129V-122M16 -129V-122', paper, 2)), angle, s);
const pencil = (x, y, angle, fill = clay) => at(x, y,
  path('M0 -8H155V8H0L-31 0Z', fill) + path('M0 -8V8L-31 0Z', sand)
  + path('M-31 0L-21 -3V3Z', ink) + line('M4 -3H139', paper, 2)
  + rect(138, -8, 8, 16, mint), angle);
const phone = (x, y, angle, screen, s = 1) => at(x, y,
  rect(-98, -165, 196, 330, ink, 26) + rect(-90, -157, 180, 314, leaf, 20)
  + `<clipPath id="screen"><rect x="-84" y="-150" width="168" height="300" rx="15"/></clipPath><g clip-path="url(#screen)">${screen}</g>`
  + rect(-21, -149, 42, 7, ink, 3) + rect(-23, 139, 46, 4, paper, 2), angle, s);
const face = (skin, flip = 1, headwear = false) => `<g transform="scale(${flip},1)">`
  + rect(-11, 4, 20, 35, skin, 7)
  + path('M-21 -13Q-19 -41 3 -44Q25 -43 27 -19L26 -8 32 -3 27 1Q27 20 12 23Q-6 24 -15 8Z', skin)
  + path('M-20 2Q-32 -14 -25 -30Q-17 -51 6 -48Q22 -48 28 -29Q13 -31 1 -23L-7 -6Z', ink)
  + dot(-13, -2, 6, skin) + line('M20 -9h2M20 9l5 -1', ink, 2)
  + (headwear ? path('M-29 -23Q-26 -51 -5 -55Q18 -56 25 -35L43 -28Q34 -20 8 -22Z', forest) + line('M-25 -25L22 -31', mint, 3) : '') + '</g>';
const scarf = (flip) => `<g transform="scale(${flip},1)">${path('M-25 36L4 64 22 32 30 41 16 65 25 93 10 86 4 70 -7 91 -15 84 -3 64 -32 46Z', rust)}${line('M-26 43L4 64 23 38', paper, 4)}${dot(5, 65, 5, ochre)}</g>`;
const scout = (x, y, skin, shirt, reachX, reachY, flip = 1, hat = false) => at(x, y,
  path('M-67 139L-53 69Q-43 43 -13 32L13 30Q48 38 57 69L76 143Z', shirt)
  + line('M-22 102v31h26v-31zM22 99v31h27v-31z', fadeColor(shirt), 2)
  + line(`M${flip * 43} 67L${reachX * .69} ${reachY + 19}`, shirt, 32)
  + line(`M${reachX * .69} ${reachY + 19}L${reachX} ${reachY}`, skin, 17)
  + face(skin, flip, hat) + scarf(flip));
const fadeColor = (shirt) => shirt === sand ? ochre : '#9e654d';
const notebook = (x, y, s = 1) => at(x, y,
  path('M-220 -105Q-105 -139 0 -92Q106 -139 220 -105L237 113Q120 94 0 130Q-119 97 -237 113Z', rust)
  + path('M-207 -115Q-102 -143 0 -98Q102 -143 207 -115L218 98Q115 81 0 118Q-110 81 -218 98Z', paper)
  + path('M0 -98Q102 -143 207 -115L218 98Q115 81 0 118Z', '#f1d9ad')
  + line('M0 -98V116M-218 94Q-108 79 0 115Q114 80 218 94', ochre, 3), 0, s);
const compass = (x, y, s = 1) => at(x, y,
  dot(0, 3, 59, pine) + dot(0, 0, 54, ochre) + dot(0, 0, 46, paper)
  + repeat(8, (i) => at(0, 0, line('M0 -39v7', leaf, 2), i * 45))
  + at(0, 0, path('M0 -35L11 3 0 35 -11 3Z', leaf) + path('M0 -35L11 3H-11Z', clay), 28)
  + dot(0, 0, 4, ink), 0, s);

const covers = {
  'peran-regu': rect(0, 0, 1200, 630, forest)
    + rect(167, 26, 866, 393, pine, 195) + fade(.3, oval(600, 241, 262, 206, leaf))
    + repeat(13, (i) => fade(.22, line(`M${i * 100} 56v332`, mint, 2)))
    + scout(448, 184, '#aa634a', sand, 123, 108)
    + scout(753, 197, '#d59672', sand, -125, 112, -1, true)
    + path('M0 473L308 334 867 334 1200 469V630H0Z', clay)
    + path('M0 473L308 334 867 334 1200 469 866 577 312 577Z', sand)
    + oval(598, 405, 133, 25, ochre)
    + path('M550 404L566 248 594 207 641 238 664 397 609 427Z', paper)
    + path('M594 207L609 427 664 397 641 238Z', '#cf9c69')
    + line('M559 343L604 362 654 335M563 295L600 316 647 288M566 248L598 261 641 238M551 401L604 362 558 348M603 359L648 290 601 312M615 417L654 339', forest, 4)
    + scout(331, 406, '#d3926f', sand, 181, -48, 1, true)
    + scout(874, 414, '#915239', '#c79a70', -184, -32, -1)
    + path('M0 552Q311 505 477 630H0Z M1200 552Q892 507 726 630H1200Z', pine)
    + path('M432 434l47 -21 34 23 -49 23Z M701 451l52 -28 31 17 -50 29Z', paper),

  'cek-foto': rect(0, 0, 1200, 630, pine)
    + path('M0 394L1200 49V630H0Z', forest)
    + fade(.36, repeat(14, (i) => line(`M0 ${405 + i * 28}L1200 ${60 + i * 28}`, leaf, 2)))
    + at(711, 300, rect(-139, -107, 278, 214, rust, 3), 15)
    + at(702, 278, rect(-139, -107, 278, 214, paper, 3) + rect(-125, -93, 250, 168, dusk)
      + dot(70, -48, 28, sand) + path('M-125 34Q-35 -46 18 -13T125 -14V75H-125Z', leaf)
      + tent(-67, 45, .42), 15)
    + path('M312 630Q347 524 392 468L419 395Q437 366 457 386L456 438 516 427Q539 410 556 421Q574 432 552 458L508 507 462 630Z', '#ad694e')
    + phone(496, 322, -15, rect(-84, -151, 168, 302, paper)
      + rect(-84, -97, 168, 152, dusk) + dot(42, -61, 22, sand)
      + path('M-84 15Q-29 -40 23 -10T84 -13V55H-84Z', forest) + tent(-57, 26, .36)
      + line('M-62 -53v-22h22M40 -75h22v22M62 12v22H40M-40 34h-22V12', paper, 3)
      + dot(0, 93, 21, forest) + line('M-10 93l7 7 13 -14', paper, 4)
      + line('M-43 -120h86', ochre, 4))
    + path('M372 497Q402 461 416 428Q434 411 445 429Q446 442 433 466L421 510Z', '#ca8767')
    + path('M312 630Q326 573 354 531L462 573 449 630Z', clay)
    + at(746, 375, line('M34 33l44 47', ochre, 17) + dot(0, 0, 52, ink) + dot(0, 0, 43, paper)
      + dot(0, 0, 39, dusk) + path('M-36 14Q0 -7 35 8Q25 37 1 39Q-25 40 -36 14', leaf) + tent(-23, 14, .14)
      + fade(.65, line('M-29 -5Q-23 -24 -8 -29', paper, 4))),

  'gugus-depan-kwartir': rect(0, 0, 1200, 630, '#d6a779')
    + dot(778, 122, 73, paper) + hills('#8da691', leaf)
    + path('M0 457Q260 395 435 433Q652 486 814 356Q993 224 1200 302V630H0Z', forest)
    + path('M0 546Q253 574 415 550Q553 522 552 461Q542 407 671 367T770 311Q736 284 799 259L868 232Q893 218 852 209L801 192Q787 186 810 181Q785 190 823 201Q898 217 881 239Q865 256 796 281Q777 293 793 306Q829 349 717 387Q632 417 635 451Q665 564 508 630H0Z', sand)
    + fade(.57, trees(pine))
    + rect(302, 330, 219, 145, sand, 4) + rect(479, 341, 56, 136, ochre)
    + path('M268 335L354 248 495 248 556 334Z', rust) + path('M268 335L354 248 422 336Z', clay)
    + rect(331, 378, 46, 97, pine, 3) + rect(414, 365, 43, 44, forest, 2)
    + line('M436 368v37M418 387h35M320 463h70', paper, 3)
    + at(509, 452, line('M0 0v-83', ink, 4) + path('M1 -82l46 3 -15 15 -31 -5Z', clay))
    + [[624, 429, 1], [730, 358, .81], [800, 282, .68], [858, 220, .53]].map(([x, y, s]) => at(x, y,
      oval(0, 4, 24, 7, '#b9855e') + path('M0 2Q-27 -19 -25 -36A25 25 0 1 1 25 -36Q27 -19 0 2Z', rust) + dot(0, -36, 10, paper), 0, s)).join('')
    + sprig(215, 610, 1.03, mint) + sprig(966, 609, .9, mint),

  'hujan-di-teras': rect(0, 0, 1200, 630, dusk)
    + hills('#91aaa2', '#71958d') + rect(0, 364, 1200, 266, '#75928a')
    + rect(277, 162, 185, 153, sand) + path('M251 168L321 107H437L488 168Z', rust)
    + rect(315, 202, 79, 64, forest, 2) + line('M354 203v61M315 233h79', paper, 3)
    + fade(.55, repeat(62, (i) => {
      const x = (i * 91) % 1200, y = 69 + (i * 61) % 362;
      return line(`M${x} ${y}l-22 42`, paper, 2);
    }))
    + fade(.47, repeat(10, (i) => oval(45 + i * 126, 360 + (i * 43) % 85, 28, 3, paper)))
    + path('M0 0H1200V65L742 88H0Z', pine)
    + path('M139 44H193V541H139Z M950 57H1006V532H950Z', forest)
    + line('M143 81v429M955 78v425', mint, 3)
    + path('M0 501L305 386 878 380 1200 493V630H0Z', '#b98261')
    + path('M0 501L305 386 878 380 1200 493 894 629H304Z', sand)
    + fade(.4, line('M168 540L1014 540M263 574L938 574', rust, 3))
    + at(508, 485, path('M-167 -53L-57 -67 11 -55 134 -67 159 55 48 63 -41 57 -152 70Z', paper)
      + path('M-147 33Q-86 -50 -32 -21T59 -7 128 -35V5Q62 14 27 33T-147 62Z', mint)
      + line('M-126 42Q-87 2 -44 23T39 23Q61 7 99 -1L125 -13', forest, 5)
      + line('M-56 -62L-42 57M12 -54L48 61', ochre, 2)
      + dot(-109, 26, 7, clay) + dot(103, -3, 7, clay), -8)
    + at(744, 494, rect(-81, -59, 162, 118, paper, 2)
      + line('M-59 22L-26 -23H20L57 21M-42 22v-31M-39 21L-17 -10 6 20M22 23v-33M-58 24H58M-51 -32l-8 12M38 -31l-8 12M61 -31l-8 12', forest, 3), 12)
    + pencil(686, 560, -10) + at(876, 443, oval(0, 29, 47, 13, ochre)
      + line('M25 -23q40 -6 34 23q-4 15 -31 14', forest, 9) + path('M-35 -32H35L27 20Q0 41 -27 20Z', forest)
      + oval(0, -32, 35, 11, paper) + oval(0, -31, 28, 7, rust)),

  'aksi-lingkungan': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(787, 122, 81, paper) + hills(mint, leaf) + ground(forest)
    + fade(.65, sprig(174, 497, 1.8, pine) + sprig(1057, 513, 1.85, pine) + sprig(983, 452, 1.25, mint))
    + path('M369 165L430 90H756L831 165Z', pine) + path('M369 165L430 90H512L448 165Z', leaf)
    + rect(414, 164, 21, 319, pine) + rect(772, 164, 21, 319, pine)
    + rect(485, 201, 226, 243, sand, 8) + rect(501, 220, 194, 159, pine, 78)
    + path('M595 240Q566 280 566 297a30 30 0 0 0 60 0Q626 280 595 240Z', dusk)
    + line('M580 295q-1 13 11 17', paper, 3)
    + rect(460, 426, 282, 126, leaf, 13) + rect(483, 420, 235, 26, pine, 6)
    + fade(.44, repeat(11, (i) => line(`M${485 + 21 * i} 455v81`, mint, 2)))
    + line('M544 329H649M595 329v30h41v19', sand, 11) + line('M584 319h22', clay, 6)
    + fade(.8, line('M636 387v26M643 397v24', paper, 2))
    + bottle(636, 478, ochre, .62) + bottle(510, 561, clay, .91, -9) + bottle(742, 562, sand, 1.06, 11)
    + oval(389, 561, 74, 8, pine) + oval(817, 567, 46, 5, pine)
    + sprig(329, 596, .75, mint) + sprig(901, 594, .9, mint),

  'buku-saku-regu': rect(0, 0, 1200, 630, clay)
    + path('M0 80L1200 329V630H0Z', rust)
    + fade(.25, repeat(21, (i) => line(`M${i * 60 - 360} 0L${i * 60 + 248} 630`, sand, 2)))
    + fade(.45, oval(623, 490, 338, 54, ink))
    + at(619, 311, path('M-280 -163L-98 -194 -86 -119 -264 -101Z', mint)
      + line('M-260 -144L-131 -167M-257 -131L-151 -152', forest, 2)
      + notebook(0, 0, 1.12)
      + path('M-30 100L-17 103 -29 174 -45 156 -63 168Z', clay)
      + path('M-191 -58Q-164 -106 -127 -76Q-94 -43 -55 -60Q-43 -29 -55 -8Q-77 25 -129 6Q-158 -9 -188 14Z', mint)
      + line('M-182 -19Q-160 -71 -134 -53T-83 -33L-59 -46', forest, 4)
      + dot(-177, -25, 6, clay) + dot(-59, -46, 6, clay)
      + repeat(3, (i) => line(`M-184 ${37 + i * 14}q68 -12 122 5`, ochre, 2))
      + repeat(5, (i) => {
        const y = -65 + 30 * i;
        return rect(37, y, 14, 14, mint, 2) + line(`M64 ${y + 7}q57 -11 ${i % 2 ? 97 : 80} -4`, ochre, 2)
          + (i < 3 ? line(`M39 ${y + 7}l4 4 8 -10`, forest, 2) : '');
      }), -12)
    + pencil(468, 498, 6, ochre) + sprig(275, 607, 1.38, sand) + sprig(956, 186, .89, ochre),

  'kenalkan-bacaan': rect(0, 0, 1200, 630, pine)
    + rect(207, 38, 786, 620, forest, 310)
    + dot(714, 161, 83, ochre) + dot(714, 161, 67, sand)
    + fade(.55, path('M0 435Q242 331 414 389T725 375Q924 329 1200 408V630H0Z', leaf))
    + at(583, 280, tent(-156, -1, .91) + pineTree(-121, -17, .72, pine) + pineTree(-158, -7, .55, pine))
    + at(447, 173, line('M-45 -45Q-3 8 53 -20', sand, 4)
      + path('M-34 -33l17 12 -20 15Z', ochre) + path('M-13 -20l23 7 -19 19Z', clay) + path('M15 -14l24 -2 -12 23Z', sand))
    + fade(.65, line('M338 250h13m-7 -7v13M754 83h17m-8 -8v16M509 106h14m-7 -7v14M834 259h14m-7 -7v14', paper, 3))
    + at(600, 432, path('M-280 -46Q-153 -96 0 -43Q153 -96 280 -46L300 73Q139 48 0 115Q-140 48 -300 73Z', rust)
      + path('M-270 -61Q-148 -110 0 -57Q148 -110 270 -61L286 59Q137 34 0 101Q-135 34 -286 59Z', paper)
      + path('M0 -57Q148 -110 270 -61L286 59Q137 34 0 101Z', '#eac995')
      + line('M0 -57V101M-286 59Q-136 34 0 101Q139 34 286 59', ochre, 3)
      + repeat(4, (i) => line(`M-239 ${-41 + i * 20}Q-137 ${-69 + i * 20} -31 ${-30 + i * 20}M33 ${-30 + i * 20}Q144 ${-66 + i * 20} 237 ${-42 + i * 20}`, i === 0 ? clay : ochre, i === 0 ? 5 : 3)))
    + compass(787, 461, .76) + sprig(273, 606, .98, mint) + sprig(945, 596, 1.12, mint),

  'cerita-latihan': rect(0, 0, 1200, 630, '#cf9d75')
    + dot(673, 130, 83, paper) + hills(mint, leaf) + trees(forest) + ground('#75927b')
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', forest)
    + tent(540, 385, 1.02)
    + at(573, 348, line('M-6 51l-23 43m29 -41 27 34', pine, 10) + line('M-10 20l-18 23m25 -21 25 -18', '#a86549', 8)
      + path('M-23 24L-7 9 10 17 6 52 -16 54Z', sand) + dot(-1, 2, 10, '#a86549')
      + path('M-11 4q-5 -16 11 -16q13 0 12 12Z', ink))
    + path('M170 630Q198 454 308 380Q352 358 398 374Q463 395 500 475L524 630Z', sand)
    + path('M350 362L402 379 459 446 437 480 402 428 385 457 362 441 386 405 340 388Z', rust)
    + at(360, 341, face('#a76348', 1, true), -13, 1.46)
    + path('M320 325Q339 306 362 319L382 352 367 381 341 377Q314 363 320 325Z', ink)
    + path('M295 320Q298 264 349 255Q389 251 413 284L442 296Q426 311 371 315Z', forest)
    + line('M300 320Q350 319 393 301', mint, 5)
    + path('M428 498Q454 446 478 415Q488 392 506 404Q517 416 500 457L473 528Z', '#a76348')
    + path('M402 477L453 453 482 506 462 554 419 527Z', ochre)
    + phone(517, 373, 9, rect(-85, -151, 170, 302, paper) + rect(-85, -117, 170, 208, '#89a696')
      + path('M-85 5Q-31 -44 17 -15T85 -17V92H-85Z', leaf) + tent(-62, 13, .40)
      + dot(0, 114, 18, clay) + dot(0, 114, 9, paper), .37)
    + path('M533 435Q540 409 556 398Q572 398 561 430L550 455Z', '#a76348')
    + sprig(915, 600, 1.1, mint),

  'rawat-tenda': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(804, 105, 77, paper) + hills('#88a691', leaf) + ground(forest)
    + fade(.7, sprig(128, 451, 1.29, pine) + sprig(1067, 459, 1.44, pine))
    + line('M300 142v314M892 128v332', pine, 13) + line('M271 148Q603 219 921 133', sand, 5)
    + path('M377 168Q477 193 602 186Q711 183 821 157L812 329Q722 354 621 336Q518 315 394 366Z', clay)
    + path('M377 168Q477 193 602 186Q711 183 821 157L741 269 625 287 540 273 394 366Z', '#c86f4e')
    + path('M602 186L621 336Q722 354 812 329L821 157 741 269Z', rust)
    + line('M387 182Q605 221 807 172M401 350Q518 302 622 324Q723 340 802 320M602 193L620 325M749 260L809 181', sand, 3)
    + repeat(4, (i) => at(417 + i * 119, 174 + [0, 12, 7, -10][i], rect(-5, -13, 10, 28, paper, 2), i * 7 - 10))
    + fade(.45, line('M833 239q54 -18 89 -6M848 259q47 -16 74 -4M278 211q-28 -7 -59 -3', paper, 3))
    + path('M249 479L822 422 953 541 388 618Z', sand)
    + path('M249 479L388 618 953 541 949 551 388 630 244 490Z', ochre)
    + at(472, 517, repeat(4, (i) => at(32 * i, -4 * i, line('M-15 -29h27v11M-15 -29v76l-5 -4', pine, 6) + line('M-12 -16v44', leaf, 2), 33)), -10)
    + at(717, 514, repeat(5, (i) => line(`M-58 18c-31 -40 ${32 + i * 3} -67 ${87 + i * 2} -49c65 22 23 67 -18 58c-40 -9 -74 -19 -69 -39c5 -18 47 -25 70 -11`, i % 2 ? clay : rust, 3))
      + line('M-5 21q-10 25 -49 26M14 -23q45 -14 76 3', rust, 4), -11)
    + sprig(955, 609, .67, mint),

  // Seri WOSM (Desember 2026): HealthAllies/LifeLeaders, kesehatan mental, internet aman, istirahat layar, siap menghadapi perubahan.
  'healthallies-lifeleaders': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 470, 260, forest)) + hills(leaf, forest) + ground(pine)
    + fade(.3, repeat(13, (i) => line(`M${i * 100} 0v630`, mint, 2)))
    + line('M330 560Q600 470 870 560', sand, 5)
    + at(380, 290, path('M0 -170L148 -85V85L0 170L-148 85V-85Z', rust) + path('M0 -150L130 -75V75L0 150L-130 75V-75Z', clay)
      + path('M0 -128L111 -64V64L0 128L-111 64V-64Z', paper)
      + path('M0 52C-70 6 -62 -62 -26 -62C-8 -62 0 -46 0 -40C0 -46 8 -62 26 -62C62 -62 70 6 0 52Z', clay), -6)
    + at(820, 290, path('M0 -170L148 -85V85L0 170L-148 85V-85Z', pine) + path('M0 -150L130 -75V75L0 150L-130 75V-75Z', ochre)
      + path('M0 -128L111 -64V64L0 128L-111 64V-64Z', paper)
      + dot(0, -22, 40, ochre) + rect(-22, 14, 44, 22, forest, 5) + rect(-15, 40, 30, 11, forest, 5)
      + line('M0 -88v-14M-58 -52l-10 -9M58 -52l10 -9M-72 -20h-14M72 -20h14', clay, 5), 5)
    + dot(600, 290, 8, sand) + dot(580, 292, 5, mint) + dot(620, 292, 5, mint)
    + sprig(180, 600, 1.2, mint) + sprig(1030, 606, 1.15, mint),

  'kesehatan-mental': rect(0, 0, 1200, 630, dusk)
    + fade(.35, hills('#91aaa2', '#71958d'))
    + line('M0 62Q300 112 600 82T1200 70', pine, 5)
    + repeat(11, (i) => {
      const x = 70 + i * 106, y = 78 + Math.sin(i * 0.6) * 12, len = 70 + (i * 37) % 55;
      return rect(x - 11, y, 22, len, [clay, ochre, sand, mint, paper][i % 5], 3)
        + path(`M${x - 11} ${y + len}l11 -14 11 14Z`, [clay, ochre, sand, mint, paper][i % 5]);
    })
    + dot(600, 380, 246, pine) + dot(600, 380, 232, paper)
    + repeat(16, (i) => at(600, 380, path('M0 -36Q34 -110 0 -214Q-34 -110 0 -36Z', i % 2 ? clay : ochre), i * 22.5))
    + repeat(8, (i) => at(600, 380, path('M0 -30Q20 -78 0 -128Q-20 -78 0 -30Z', i % 2 ? forest : leaf), i * 45 + 22.5))
    + dot(600, 380, 40, rust) + dot(600, 380, 26, sand) + dot(600, 380, 10, clay)
    + fade(.7, repeat(6, (i) => dot(170 + (i % 3) * 52, 440 + Math.floor(i / 3) * 52, 9, paper)))
    + sprig(140, 606, 1.1, mint) + sprig(1062, 606, 1.2, mint),

  'internet-aman': rect(0, 0, 1200, 630, pine)
    + path('M0 420L1200 120V630H0Z', forest)
    + fade(.3, repeat(14, (i) => line(`M0 ${430 + i * 28}L1200 ${130 + i * 28}`, leaf, 2)))
    + phone(430, 320, -8,
      rect(-84, -151, 168, 302, paper)
      + rect(-70, -128, 100, 28, mint, 10) + rect(-30, -90, 100, 28, sand, 10) + rect(-70, -52, 82, 28, mint, 10)
      + path('M0 -4L52 18V66Q52 108 0 132Q-52 108 -52 66V18Z', forest)
      + line('M-20 70l14 14 28 -32', paper, 7))
    + at(860, 330, path('M-78 -4V-62Q-78 -140 0 -140Q78 -140 78 -62V-4H46V-62Q46 -108 0 -108Q-46 -108 -46 -62V-4Z', sand)
      + rect(-110, -8, 220, 170, rust, 22) + rect(-110, -8, 220, 170, clay, 22)
      + dot(0, 62, 22, pine) + rect(-8, 70, 16, 50, pine, 6), 5)
    + fade(.6, repeat(5, (i) => dot(640 + i * 34, 520 - i * 20, 6, mint)))
    + sprig(170, 606, 1.25, mint) + sprig(1050, 608, 1.1, mint),

  'istirahat-layar': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(804, 130, 80, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + tent(700, 395, 1.02)
    + rect(150, 478, 320, 54, rust, 26) + oval(150, 505, 26, 27, '#843d32') + oval(470, 505, 26, 27, sand)
    + at(310, 468, rect(-78, -9, 156, 18, ink, 8) + rect(-70, -6, 140, 8, '#334a46', 4), -4)
    + at(520, 470, oval(0, 22, 40, 11, ochre) + path('M-30 -26H30L24 18Q0 34 -24 18Z', clay) + oval(0, -26, 30, 9, paper)
      + line('M22 -14q34 -5 28 18q-5 14 -26 10', clay, 7))
    + sprig(210, 600, 1.0, mint) + sprig(980, 610, .9, mint) + sprig(1080, 600, 1.1, mint),

  'siap-menghadapi': rect(0, 0, 1200, 630, '#d6a779')
    + dot(600, 150, 86, paper) + hills(mint, leaf) + ground(forest)
    + path('M470 630Q560 520 590 455Q610 410 640 392Q666 378 690 380Q650 386 628 412Q604 445 640 520Q664 575 800 630Z', sand)
    + fade(.6, trees(pine))
    + rect(580, 160, 22, 330, pine, 4)
    + path('M602 190H846L896 218 846 246H602Z', clay) + path('M580 268H340L290 296 340 324H580Z', ochre)
    + path('M602 346H800L850 374 800 402H602Z', sand) + path('M580 190v56h22v-56Z', rust)
    + line('M620 218h196M560 296h-196M620 374h160', paper, 4)
    + compass(270, 520, .82) + at(930, 500, bottle(0, 0, ochre, .8), 8)
    + sprig(110, 608, 1.1, pine) + sprig(1100, 610, 1.0, pine),

  // Seri Siaga, P3K, dan SKK (Desember 2026).
  'sku-siaga': rect(0, 0, 1200, 630, '#d6a779')
    + dot(930, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + [[190, 150, clay], [480, 240, ochre], [770, 330, rust]].map(([x, h, color], i) => rect(x, 560 - h, 240, h, color, 12)
      + rect(x, 560 - h, 240, 22, paper, 10)
      + at(x + 120, 560 - h - 78, path('M0 -66L58 -33V33L0 66L-58 33V-33Z', pine) + path('M0 -54L47 -27V27L0 54L-47 27V-27Z', sand)
        + repeat(i + 1, (k) => dot((k - i / 2) * 26, 0, 9, clay)))).join('')
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'barung-perindukan': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(600, 118, 78, paper) + hills(mint, leaf) + trees(forest) + ground('#75927b')
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', forest)
    + tent(80, 440, .72) + tent(430, 455, .88, rust) + tent(800, 440, .72)
    + at(640, 520, line('M0 0v-190', ink, 5) + rect(0, -190, 100, 38, clay) + rect(0, -152, 100, 38, paper))
    + repeat(6, (i) => dot(250 + i * 62, 585 - (i % 2) * 8, 15, [clay, ochre, sand, mint, paper, rust][i]))
    + sprig(120, 608, 1.0, pine) + sprig(1090, 608, .95, pine),

  'siaga-kecelakaan': rect(0, 0, 1200, 630, pine)
    + path('M0 420L1200 120V630H0Z', forest)
    + fade(.3, repeat(14, (i) => line(`M0 ${430 + i * 28}L1200 ${130 + i * 28}`, leaf, 2)))
    + at(380, 340, line('M-70 -128V-158Q-70 -178 -48 -178H48Q70 -178 70 -158V-128', sand, 16)
      + rect(-180, -128, 360, 256, rust, 26) + rect(-180, -128, 360, 238, clay, 26)
      + rect(-24, -78, 48, 150, paper, 8) + rect(-75, -27, 150, 48, paper, 8), -4)
    + phone(860, 330, 6,
      rect(-84, -151, 168, 302, paper)
      + rect(-62, -120, 124, 26, mint, 10)
      + dot(0, 10, 54, forest) + dot(0, 10, 42, leaf)
      + line('M-24 -4Q0 -30 24 -4M-38 -22Q0 -60 38 -22', paper, 6) + dot(0, 22, 9, paper)
      + rect(-62, 92, 124, 28, sand, 10))
    + sprig(170, 606, 1.2, mint) + sprig(1050, 608, 1.1, mint),

  'luka-bakar-p3k': rect(0, 0, 1200, 630, dusk)
    + fade(.35, hills('#91aaa2', '#71958d')) + ground(pine)
    + rect(160, 110, 420, 62, sand, 28) + rect(500, 110, 74, 180, sand, 22) + rect(470, 280, 134, 34, ochre, 12)
    + fade(.8, repeat(8, (i) => line(`M${492 + i * 14} 326v${150 + (i % 3) * 34}`, '#dcefee', 6)))
    + fade(.8, repeat(6, (i) => dot(488 + i * 20, 520 + (i % 2) * 22, 7, '#dcefee')))
    + at(850, 430, dot(0, 0, 96, paper) + dot(0, 0, 70, sand) + dot(0, 0, 44, paper) + dot(0, 0, 18, sand) + line('M-96 20H-150', paper, 22))
    + at(230, 575, path('M0 0Q-70 -60 -26 -140Q0 -96 22 -160Q86 -84 44 -22Q22 10 0 0Z', clay) + path('M0 -4Q-34 -38 -8 -84Q8 -58 20 -96Q50 -52 26 -14Q12 2 0 -4Z', ochre))
    + sprig(1080, 606, 1.1, mint),

  'skk-penghijauan': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(930, 125, 76, paper) + hills('#88a691', leaf) + ground(forest)
    + [[330, .8], [600, 1.1], [870, 1.5]].map(([x, s]) => sprig(x, 480, s, pine)
      + at(x, 480, path('M-60 0H60L46 90H-46Z', clay) + rect(-68, -14, 136, 24, rust, 6))).join('')
    + sprig(110, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  // Seri SKK Siaga dan Pramuka Siaga Garuda (Desember 2026).
  'skk-pembaca': rect(0, 0, 1200, 630, '#d6a779')
    + dot(960, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + rect(150, 470, 900, 70, rust, 10) + rect(150, 470, 900, 18, ochre, 8)
    + [[300, 80, clay], [300, 62, forest], [300, 48, sand]].map(([x, h, c], i) => rect(x - 110 + (i % 2) * 14, 470 - [80, 142, 190][i], 220, h, c, 6)
      + rect(x - 96 + (i % 2) * 14, 470 - [80, 142, 190][i] + 12, 192, 6, paper, 3)).join('')
    + notebook(720, 330, .82) + pencil(560, 452, -4, ochre)
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-berkemah': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + tent(270, 420, 1.45)
    + at(840, 470, rect(-55, -130, 110, 150, rust, 30) + rect(-40, -160, 80, 50, clay, 24) + line('M-55 -70h110M-55 -30h110', sand, 6) + rect(-30, -95, 60, 40, ochre, 8))
    + at(1000, 520, line('M0 0v-120', ink, 5) + rect(0, -120, 70, 28, clay) + rect(0, -92, 70, 28, paper))
    + sprig(100, 606, 1.0, mint) + sprig(1110, 606, .9, mint),

  'skk-penjelajah': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(250, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + path('M470 630Q560 540 620 480Q680 420 760 390Q820 368 900 372Q840 384 800 410Q720 450 700 500Q690 560 780 630Z', sand)
    + fade(.7, trees(pine))
    + repeat(5, (i) => at(560 + i * 34, 590 - i * 52 - (i % 2) * 8, oval(0, 0, 11, 17, ink) + oval(18, 4, 11, 17, ink) + dot(-2, -22, 4, ink) + dot(20, -18, 4, ink), -12 + i * 4, 0.9 - i * 0.07))
    + at(930, 330, line('M0 0v-130', pine, 8) + path('M0 -130h80l22 20 -22 20H0Z', clay) + line('M14 -110h60', paper, 4))
    + at(1000, 470, rect(-55, -34, 110, 34, sand, 10) + line('M-20 -34v34M10 -34v34', ochre, 3))
    + compass(230, 520, .9) + sprig(90, 606, 1.1, pine),

  'skk-pencak-silat': rect(0, 0, 1200, 630, '#c4a07a')
    + dot(600, 215, 150, paper) + fade(.4, dot(600, 215, 190, sand)) + hills('#8d6a4a', '#6d5039') + ground('#5a4332')
    + rect(120, 470, 960, 120, forest, 14) + rect(120, 470, 960, 20, mint, 8)
    + fade(.5, repeat(8, (i) => line(`M${180 + i * 120} 500v90`, pine, 2)))
    + line('M330 190L870 470', sand, 18) + line('M870 190L330 470', ochre, 18)
    + rect(480, 420, 240, 40, rust, 12) + path('M580 420h40v-34h-40Z', clay)
    + sprig(80, 606, 1.0, mint) + sprig(1120, 606, .95, mint),

  'siaga-garuda': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 470, 270, forest)) + ground(forest)
    + rect(526, 0, 148, 250, paper) + rect(526, 0, 40, 250, '#f6e6c5') + rect(566, 0, 68, 250, clay) + rect(634, 0, 40, 250, paper)
    + at(600, 350, path('M0 -170L162 -52L100 138H-100L-162 -52Z', ochre) + path('M0 -150L144 -46L89 122H-89L-144 -46Z', leaf)
      + path('M0 -60L-130 -10Q-60 -30 0 -4Q60 -30 130 -10Z', ochre) + path('M0 -4L-110 40Q-50 20 0 20Q50 20 110 40Z', sand)
      + dot(0, 4, 34, sand) + dot(0, 4, 18, clay) + path('M-14 30L0 74 14 30Z', ochre))
    + sprig(180, 600, 1.2, mint) + sprig(1030, 606, 1.15, mint),

  // SKU Siaga Bantu, Tata, dan ujian/pelantikan (Desember 2026).
  'sku-siaga-bantu': rect(0, 0, 1200, 630, '#d6a779')
    + dot(930, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + [[190, 150, clay], [480, 240, ochre], [770, 330, rust]].map(([x, h, color], i) => fade(i === 1 ? 1 : .35, rect(x, 560 - h, 240, h, color, 12)
      + rect(x, 560 - h, 240, 22, paper, 10)
      + at(x + 120, 560 - h - 78, path('M0 -66L58 -33V33L0 66L-58 33V-33Z', pine) + path('M0 -54L47 -27V27L0 54L-47 27V-27Z', sand)
        + repeat(i + 1, (k) => dot((k - i / 2) * 26, 0, 9, clay))))).join('')
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'sku-siaga-tata': rect(0, 0, 1200, 630, '#d6a779')
    + dot(300, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + [[190, 150, clay], [480, 240, ochre], [770, 330, rust]].map(([x, h, color], i) => fade(i === 2 ? 1 : .35, rect(x, 560 - h, 240, h, color, 12)
      + rect(x, 560 - h, 240, 22, paper, 10)
      + at(x + 120, 560 - h - 78, path('M0 -66L58 -33V33L0 66L-58 33V-33Z', pine) + path('M0 -54L47 -27V27L0 54L-47 27V-27Z', sand)
        + repeat(i + 1, (k) => dot((k - i / 2) * 26, 0, 9, clay))))).join('')
    + at(1010, 230, line('M0 0v-150', ink, 6) + rect(0, -150, 100, 36, clay) + rect(0, -114, 100, 36, paper))
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'pelantikan-siaga': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(930, 120, 72, paper) + hills(mint, leaf) + trees(forest) + ground('#75927b')
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', forest)
    + at(300, 500, line('M0 0v-300', ink, 7) + rect(0, -300, 170, 56, clay) + rect(0, -244, 170, 56, paper))
    + at(700, 500, rect(-170, -30, 340, 60, rust, 16) + rect(-170, -30, 340, 14, ochre, 8)
      + at(0, -80, path('M0 -66L58 -33V33L0 66L-58 33V-33Z', pine) + path('M0 -54L47 -27V27L0 54L-47 27V-27Z', sand) + dot(0, 0, 18, clay)))
    + sprig(100, 606, 1.0, pine) + sprig(1110, 606, .95, pine),

  // Seri SKK menurut SK Kwarnas 134/1976 dan 132/1979 (Desember 2026).
  'juknis-kecakapan-khusus': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 470, 270, forest)) + ground(forest)
    + [['#d89a61', 'M-52 -46h104L0 50Z'], ['#b75942', null], ['#f6e6c5', null], ['#548478', null], ['#668b8a', null]].map(([color, shape], i) => at(190 + i * 205, 260,
      (i === 0 ? path(shape, color) : i === 1 ? dot(0, 0, 54, color) : i === 2 ? rect(-50, -50, 100, 100, color, 6) : i === 3 ? path('M0 -58L55 -18 34 46H-34L-55 -18Z', color) : dot(0, 0, 54, color))
      + (i === 0 ? '' : '') )).join('')
    + [['#d89a61'], ['#b75942'], ['#f6e6c5'], ['#548478'], ['#668b8a']].map(([c], i) => at(190 + i * 205, 430, dot(0, 0, 44, paper) + dot(0, 0, 34, c))).join('')
    + line('M120 340H1080', mint, 3)
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'skk-penabung': rect(0, 0, 1200, 630, '#d6a779')
    + dot(940, 120, 70, paper) + hills(mint, leaf) + ground(forest)
    + rect(150, 470, 900, 70, rust, 10) + rect(150, 470, 900, 18, ochre, 8)
    + [[330, 4], [440, 6], [550, 3]].map(([x, n]) => repeat(n, (k) => oval(x, 462 - k * 22, 54, 15, k % 2 ? ochre : sand) + rect(x - 54, 452 - k * 22, 108, 10, '#c78a3f'))).join('')
    + at(780, 330, rect(-90, -100, 180, 130, paper, 18) + rect(-90, -100, 180, 130, paper, 18) + line('M-70 -60h140M-70 -30h140M-70 0h100', ochre, 5) + rect(-90, -100, 22, 130, clay, 10))
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-pengatur-ruangan': rect(0, 0, 1200, 630, '#c4bf95')
    + rect(0, 420, 1200, 210, '#a98262') + rect(0, 0, 1200, 420, '#e4d2ae')
    + rect(150, 90, 240, 170, paper, 8) + rect(162, 102, 216, 146, dusk, 4) + line('M270 102V248M162 175H378', paper, 6)
    + rect(330, 380, 540, 40, rust, 12) + rect(360, 420, 26, 160, rust) + rect(814, 420, 26, 160, rust)
    + oval(480, 372, 64, 14, paper) + oval(480, 368, 46, 9, '#e8dfc8') + oval(720, 372, 64, 14, paper) + oval(720, 368, 46, 9, '#e8dfc8')
    + rect(590, 330, 20, 50, mint, 6) + path('M600 330q-26 -40 -6 -70M600 330q20 -48 4 -80M600 330q-4 -24 22 -52', leaf, 'none', 1)
    + sprig(600, 335, .5, forest)
    + rect(200, 410, 20, 170, ink) + rect(200, 330, 90, 90, '#8d6a4a', 10)
    + rect(920, 410, 20, 170, ink) + rect(920, 330, 90, 90, '#8d6a4a', 10),

  'skk-pppk': rect(0, 0, 1200, 630, pine)
    + path('M0 420L1200 120V630H0Z', forest)
    + fade(.3, repeat(14, (i) => line(`M0 ${430 + i * 28}L1200 ${130 + i * 28}`, leaf, 2)))
    + at(360, 320, path('M-190 80L0 -150 190 80Z', paper) + path('M-190 80L0 -150 190 80Z', 'none', sand, 4)
      + rect(-20, -50, 40, 110, clay, 6) + rect(-55, -15, 110, 40, clay, 6), -5)
    + at(850, 330, rect(-150, -100, 300, 200, rust, 24) + rect(-150, -100, 300, 184, clay, 24)
      + rect(-20, -60, 40, 110, paper, 8) + rect(-65, -25, 130, 40, paper, 8) + line('M-50 -100V-125Q-50 -142 -34 -142H34Q50 -142 50 -125V-100', sand, 14), 4)
    + sprig(110, 606, 1.2, mint) + sprig(1090, 608, 1.1, mint),

  'skk-pengendara-sepeda': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(920, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + path('M0 548Q300 520 600 548T1200 530V570H0Z', sand)
    + at(600, 440, oval(-150, 80, 82, 82, ink) + oval(-150, 80, 66, 66, '#a8b6a1') + oval(150, 80, 82, 82, ink) + oval(150, 80, 66, 66, '#a8b6a1')
      + line('M-150 80L-40 -30L90 -30L150 80M-40 -30L10 80H-150M10 80L90 -30', clay, 12)
      + line('M90 -30L105 -80M80 -86h60', ink, 9) + line('M-50 -34h-24', ink, 12) + dot(-150, 80, 10, sand) + dot(150, 80, 10, sand))
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  'skk-juru-masak': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + at(520, 540, rect(-150, 0, 300, 28, '#6b4a33', 14) + rect(-120, -22, 240, 28, '#8d6a4a', 14)
      + path('M0 -22Q-72 -86 -28 -170Q4 -120 24 -190Q96 -100 50 -30Q26 4 0 -22Z', clay) + path('M0 -26Q-36 -62 -10 -112Q8 -86 20 -124Q50 -76 26 -40Q12 -18 0 -26Z', ochre))
    + at(520, 330, rect(-120, -10, 240, 150, ink, 22) + rect(-128, -26, 256, 30, '#334a46', 14) + line('M-120 40H-170M120 40H170', ink, 12)
      + line('M-40 -60q-20 -40 0 -70t0 -60M30 -60q-20 -40 0 -70t0 -60', paper, 6))
    + at(930, 480, rect(-6, -150, 12, 150, '#8d6a4a', 4) + oval(0, -160, 34, 22, '#8d6a4a'))
    + sprig(100, 606, 1.0, mint) + sprig(1110, 606, .95, mint),

  // SKK yang cocok untuk Siaga (SK Kwarnas 132/1979).
  'skk-menyanyi': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 480, 260, forest)) + ground(forest)
    + repeat(5, (i) => line(`M120 ${200 + i * 30}H1080`, mint, 3))
    + [[260, 290, clay], [420, 260, ochre], [580, 230, paper], [740, 260, sand], [900, 290, clay]].map(([x, y, c]) => oval(x, y, 24, 17, c) + line(`M${x + 22} ${y}V${y - 100}`, c, 6)).join('')
    + line('M420 160H580M580 160V130M420 160V162', mint, 0)
    + path('M420 160L580 130V150L420 180Z', paper)
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'skk-lukis-karang': rect(0, 0, 1200, 630, '#d6a779')
    + rect(0, 500, 1200, 130, '#a98262')
    + line('M230 520L330 150M520 520L420 150M375 520V300', ink, 12)
    + rect(240, 140, 270, 210, paper, 8) + path('M252 330Q320 230 380 290T498 250V338H252Z', leaf) + path('M252 338Q330 300 400 330T498 316V338H252Z', forest) + dot(440, 190, 22, ochre)
    + at(820, 380, rect(-200, -130, 190, 250, paper, 10) + rect(10, -130, 190, 250, '#f1e4c8', 10) + rect(-12, -130, 24, 250, rust)
      + line('M-170 -90h130M-170 -50h130M-170 -10h100M40 -90h130M40 -50h130M40 -10h90', ochre, 5))
    + oval(660, 560, 110, 34, '#8d6a4a') + dot(620, 556, 12, clay) + dot(660, 548, 12, forest) + dot(700, 556, 12, '#668b8a')
    + sprig(90, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-gerak-jalan': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + path('M-20 600Q250 520 560 556T1220 520V560Q900 600 560 596T-20 640Z', sand)
    + [[200, 590, -12], [320, 570, 6], [450, 566, -8], [590, 580, 8], [730, 572, -6], [870, 560, 6]].map(([x, y, a], i) => at(x, y, oval(0, 0, 18, 28, clay) + oval(0, -36, 14, 12, clay), a + (i % 2 ? 10 : -10))).join('')
    + at(980, 500, rect(-6, -150, 12, 150, '#6b4a33', 4) + rect(-70, -190, 140, 50, paper, 8) + path('M-50 -165h80l-14 -12M30 -165l-14 12', ink, 'none', 1) + line('M-50 -165H30', ink, 6))
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  'skk-juru-kebun': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(940, 120, 72, paper) + hills(mint, leaf) + ground('#75927b')
    + rect(0, 470, 1200, 160, '#8d6a4a')
    + [[260, 1.1], [470, 1.5], [680, 1.9]].map(([x, s]) => at(x, 470, sprig(0, -30, s, forest) + path('M-60 0H60L46 90H-46Z', clay) + rect(-66, -6, 132, 22, rust, 6))).join('')
    + at(900, 400, rect(-70, -40, 140, 100, '#668b8a', 14) + line('M70 -10L150 -70', '#668b8a', 16) + line('M-70 -10Q-110 -30 -100 20', ink, 8) + path('M150 -70l30 -12 -4 40Z', '#668b8a'))
    + sprig(90, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-pembantu-ibu': rect(0, 0, 1200, 630, '#c4bf95')
    + rect(0, 420, 1200, 210, '#a98262') + rect(0, 0, 1200, 420, '#e4d2ae')
    + rect(200, 300, 520, 40, rust, 12) + rect(230, 340, 26, 240, rust) + rect(664, 340, 26, 240, rust)
    + repeat(4, (i) => oval(340, 292 - i * 12, 74, 14, paper) + oval(340, 288 - i * 12, 52, 8, '#e8dfc8'))
    + rect(520, 250, 60, 46, paper, 10) + rect(574, 262, 18, 20, 'none', 6) + rect(610, 250, 60, 46, paper, 10)
    + at(900, 330, line('M0 -40V250', '#6b4a33', 12) + path('M-40 250Q0 200 40 250L48 290H-48Z', ochre))
    + rect(110, 90, 200, 150, paper, 8) + rect(122, 102, 176, 126, '#668b8a', 4) + line('M210 102V228M122 165H298', paper, 6),

  'skk-penunjuk-jalan': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + at(500, 560, rect(-8, -360, 16, 360, '#6b4a33', 4)
      + path('M-150 -350H110L150 -318L110 -286H-150Z', paper) + path('M150 -250H-110L-150 -218L-110 -186H150Z', sand) + path('M-150 -150H110L150 -118L110 -86H-150Z', '#d89a61')
      + line('M-120 -318H80M-80 -218H120M-120 -118H80', ink, 6))
    + at(880, 560, rect(-20, -140, 130, 40, '#8d6a4a', 20) + oval(20, -120, 6, 12, '#5f4430') + line('M-30 -120h-30M110 -120h30', '#6b4a33', 6) + rect(-40, -100, 10, 100, '#6b4a33') + rect(100, -100, 10, 100, '#6b4a33'))
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  // SKK Siaga dan Penggalang lanjutan (SK Kwarnas 132/1979).
  'skk-pengumpul': rect(0, 0, 1200, 630, '#c4bf95')
    + rect(0, 470, 1200, 160, '#a98262')
    + at(420, 330, rect(-300, -150, 290, 300, paper, 12) + rect(10, -150, 290, 300, '#f1e4c8', 12) + rect(-12, -150, 24, 300, rust)
      + [[-250, -110, clay], [-160, -110, '#668b8a'], [-250, 0, ochre], [-160, 0, forest], [40, -110, rust], [130, -110, '#d89a61'], [40, 0, '#668b8a'], [130, 0, pine]].map(([x, y, c]) => rect(x, y, 76, 92, c, 4) + rect(x + 8, y + 8, 60, 76, paper, 2) + rect(x + 14, y + 14, 48, 64, c, 2)).join(''))
    + dot(860, 420, 46, ochre) + dot(860, 420, 34, sand) + dot(930, 470, 40, ochre) + dot(930, 470, 29, sand) + dot(820, 495, 34, ochre) + dot(820, 495, 24, sand)
    + at(930, 260, path('M0 80Q-60 20 -10 -60Q50 -90 70 -20Q80 40 0 80Z', leaf) + line('M0 80Q10 0 30 -50', forest, 5))
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-kerajinan': rect(0, 0, 1200, 630, '#d6a779')
    + rect(0, 480, 1200, 150, '#a98262')
    + at(250, 340, dot(0, 0, 110, paper) + dot(0, 0, 86, '#f1e4c8') + dot(-28, -28, 12, '#a98262') + dot(28, -28, 12, '#a98262') + dot(-28, 28, 12, '#a98262') + dot(28, 28, 12, '#a98262')
      + line('M-28 -28L28 28M28 -28L-28 28', clay, 5))
    + path('M330 340Q460 210 560 340T800 330', 'none', clay, 8)
    + at(760, 380, rect(-150, -100, 300, 200, rust, 16) + repeat(8, (i) => line(`M${-130 + i * 36} -100V100`, ochre, 8)) + repeat(6, (i) => line(`M-150 ${-80 + i * 34}H150`, sand, 8)))
    + at(1030, 400, rect(-60, -110, 120, 180, paper, 8) + rect(-60, -110, 20, 180, clay) + line('M-50 -80h0M-50 -40h0M-50 0h0', paper, 0) + dot(-50, -80, 4, ink) + dot(-50, -40, 4, ink) + dot(-50, 0, 4, ink) + line('M-20 -70h60M-20 -40h60M-20 -10h40', ochre, 5))
    + sprig(80, 606, 1.0, pine),

  'skk-peta-cuaca': rect(0, 0, 1200, 630, '#a8b6a1')
    + fade(.8, oval(300, 140, 150, 44, paper)) + fade(.8, oval(380, 120, 100, 40, paper)) + fade(.8, oval(860, 170, 170, 46, paper)) + fade(.8, oval(950, 150, 100, 40, paper))
    + hills('#88a691', leaf) + ground(forest)
    + at(560, 450, path('M-240 -110H240V110H-240Z', paper) + path('M-240 -110H240V110H-240Z', 'none', sand, 6)
      + path('M-200 70Q-120 -20 -40 20T120 -40', 'none', clay, 6) + path('M-200 -70H-80V-10H-200Z', leaf) + path('M60 30Q140 -10 200 40V90H60Z', '#668b8a')
      + path('M150 -70l30 30m0 -30l-30 30', rust, 'none', 1) + line('M150 -70L180 -40M180 -70L150 -40', rust, 8))
    + at(930, 480, dot(0, 0, 70, ink) + dot(0, 0, 58, paper) + path('M0 -48L10 0L0 48L-10 0Z', clay) + dot(0, 0, 7, ink))
    + sprig(80, 606, 1.0, mint) + sprig(1120, 606, .95, mint),

  'skk-penerang': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 500, 270, forest)) + ground(forest)
    + at(300, 350, rect(-170, -110, 340, 220, paper, 12) + path('M-170 -100L0 20L170 -100', 'none', sand, 10) + path('M-170 100L-40 -10M170 100L40 -10', 'none', sand, 6) + rect(70, -80, 70, 50, clay, 4))
    + at(700, 370, rect(-110, -70, 220, 150, ink, 20) + rect(-110, -70, 220, 40, '#334a46', 20) + dot(0, 15, 56, '#334a46') + dot(0, 15, 42, ink) + dot(0, 15, 20, '#668b8a') + rect(60, -90, 40, 24, clay, 6))
    + at(990, 350, path('M-70 -50L40 -110V110L-70 50Z', clay) + rect(-110, -50, 50, 100, rust, 8) + line('M70 -70q40 70 0 140', mint, 6) + line('M100 -100q70 100 0 200', mint, 5))
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'skk-semboyan': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + at(480, 560, line('M0 0L-60 -330', '#6b4a33', 10) + at(-60, -330, rect(-150, -150, 150, 150, clay) + path('M-150 0L0 -150V0Z', ochre)))
    + at(700, 560, line('M0 0L80 -310', '#6b4a33', 10) + at(80, -310, rect(0, -150, 150, 150, clay) + path('M0 0L150 -150V0Z', ochre)))
    + at(590, 560, rect(-30, -150, 60, 150, ink, 20) + dot(0, -190, 36, '#d6a779'))
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  'skk-hewan-kecil': rect(0, 0, 1200, 630, '#c4bf95')
    + dot(940, 120, 72, paper) + hills(mint, leaf) + ground('#75927b')
    + rect(0, 470, 1200, 160, '#8d6a4a')
    + at(300, 470, rect(-180, -200, 360, 200, rust, 12) + rect(-160, -180, 320, 160, '#334a46', 6) + repeat(8, (i) => line(`M${-150 + i * 40} -180V-20`, sand, 4)) + path('M-200 -200L0 -280L200 -200Z', clay))
    + at(300, 470, oval(-40, -80, 42, 30, paper) + dot(20, -100, 18, paper) + oval(-70, -110, 14, 40, paper, -20) + dot(26, -104, 4, ink))
    + at(760, 470, oval(0, -50, 70, 50, paper) + dot(-60, -100, 28, paper) + path('M-80 -120l-30 -20 20 30Z', clay) + path('M-62 -95l-30 6 28 12Z', ochre) + path('M70 -60L110 -100L90 -30Z', paper) + line('M-20 0v36M20 0v36', ochre, 6) + dot(-68, -104, 4, ink))
    + at(980, 470, oval(0, -40, 50, 36, '#e8dfc8') + dot(34, -76, 20, '#e8dfc8') + path('M-40 -50l-50 -20 30 30Z', '#d9cfae') + path('M50 -78l30 4 -28 10Z', ochre) + line('M-10 0v26M14 0v26', ochre, 5) + dot(40, -80, 3, ink))
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  // SKK lanjutan: dirgantara, komunikasi, penyelidik, tenun, padi, juru gambar.
  'skk-dirgantara': rect(0, 0, 1200, 630, '#a8b6a1')
    + fade(.8, oval(260, 150, 150, 40, paper)) + fade(.8, oval(960, 120, 130, 36, paper))
    + hills('#88a691', leaf) + ground(forest)
    + at(600, 300, oval(0, 0, 230, 40, paper) + path('M-30 -4L40 -150L90 -150L40 -4Z', '#d9cfae') + path('M-30 4L40 150L90 150L40 4Z', '#d9cfae') + path('M-200 -8L-250 -90L-210 -90L-150 -8Z', clay) + rect(-120, -4, 220, 8, clay) + dot(-150, -6, 6, '#668b8a') + dot(-120, -6, 6, '#668b8a') + dot(-90, -6, 6, '#668b8a'), -6)
    + at(230, 440, path('M-80 0L90 -40L0 20L-20 60L-30 20Z', paper) + path('M-80 0L0 20L-30 20Z', '#d9cfae'), -10)
    + at(970, 400, path('M-110 0L110 -12L-110 10Z', '#d6a779') + rect(-14, -10, 60, 20, ink, 6) + line('M-60 -2L-60 24', ink, 5), -8)
    + sprig(80, 606, 1.0, mint) + sprig(1120, 606, .95, mint),

  'skk-komunikasi': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 500, 270, forest)) + ground(forest)
    + at(300, 340, rect(-150, -50, 300, 100, ink, 50) + rect(-180, -80, 90, 160, ink, 40) + rect(90, -80, 90, 160, ink, 40) + line('M-120 90Q0 150 120 90', ink, 10))
    + dot(560, 360, 14, clay) + dot(600, 360, 14, clay) + rect(640, 348, 70, 24, ochre, 12) + dot(750, 360, 14, clay) + rect(790, 348, 70, 24, ochre, 12) + dot(900, 360, 14, clay)
    + at(1040, 520, line('M0 0V-260M-50 0L0 -200L50 0', sand, 8) + line('M-30 -100H30M-20 -150H20', sand, 6) + dot(0, -270, 10, clay) + path('M-40 -310Q0 -350 40 -310M-70 -340Q0 -410 70 -340', 'none', mint, 5))
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'skk-penyelidik': rect(0, 0, 1200, 630, '#a8b6a1')
    + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + at(400, 540, oval(0, -50, 140, 90, forest) + oval(-70, -90, 60, 50, leaf) + oval(60, -100, 70, 50, '#548478') + dot(-30, -80, 14, paper) + dot(-30, -80, 6, ink) + dot(30, -80, 14, paper) + dot(30, -80, 6, ink))
    + at(840, 380, dot(0, 0, 90, 'none') + path('M-90 0a90 90 0 1 0 180 0a90 90 0 1 0 -180 0Z', 'none', ink, 14) + dot(0, 0, 78, '#f6e6c566') + line('M64 64L150 150', ink, 18))
    + [[640, 590, -8], [690, 575, 6], [740, 585, -6]].map(([x, y, a]) => at(x, y, oval(0, 0, 14, 22, '#d6a779') + oval(0, -28, 11, 9, '#d6a779'), a)).join('')
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  'skk-tenun-sutera': rect(0, 0, 1200, 630, '#d6a779')
    + rect(0, 500, 1200, 130, '#a98262')
    + at(380, 330, rect(-250, -170, 24, 340, '#6b4a33') + rect(226, -170, 24, 340, '#6b4a33') + rect(-250, -170, 500, 24, '#6b4a33') + rect(-250, 146, 500, 24, '#6b4a33')
      + repeat(18, (i) => line(`M${-210 + i * 24} -146V146`, i % 3 ? paper : clay, 3)) + rect(-210, 20, 420, 30, rust) + rect(-210, 50, 420, 30, ochre))
    + at(900, 440, oval(-60, 0, 38, 56, paper) + oval(0, -20, 38, 56, '#f1e4c8') + oval(60, 6, 38, 56, paper) + oval(-10, 56, 38, 56, '#f1e4c8'))
    + at(930, 250, path('M0 90Q-90 20 -20 -80Q70 -110 100 -20Q110 50 0 90Z', leaf) + line('M0 90Q20 0 50 -60', forest, 5))
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-padi': rect(0, 0, 1200, 630, '#e4d2ae')
    + dot(930, 120, 76, paper)
    + path('M0 330Q300 280 600 330T1200 320V630H0Z', '#9bb98a') + path('M0 400Q300 350 600 400T1200 390V630H0Z', '#7fa575') + path('M0 470Q300 420 600 470T1200 460V630H0Z', '#5f8f68') + path('M0 545Q300 500 600 545T1200 540V630H0Z', forest)
    + [[220, 1.1], [420, 1.3], [640, 1.15], [860, 1.35], [1050, 1.1]].map(([x, s]) => at(x, 640, repeat(5, (i) => path(`M0 0Q${-30 + i * 15} ${-110 * s} ${-40 + i * 20} ${-190 * s}`, 'none', '#d6a779', 5) + oval(-40 + i * 20, -190 * s, 7, 18, ochre)))).join('')
    + sprig(80, 606, 1.0, mint),

  'skk-juru-gambar': rect(0, 0, 1200, 630, '#d6a779')
    + rect(0, 520, 1200, 110, '#a98262')
    + at(520, 330, rect(-300, -200, 600, 400, paper, 10) + repeat(11, (i) => line(`M${-270 + i * 54} -180V180`, '#e8dfc8', 2)) + repeat(7, (i) => line(`M-280 ${-150 + i * 50}H280`, '#e8dfc8', 2))
      + path('M-150 120L-150 -40L-20 -40L-20 120Z', 'none', rust, 5) + path('M-20 -40L40 -90L170 -90L110 -40Z', 'none', rust, 5) + path('M-20 120L40 70V-90M110 -40V70L40 70', 'none', rust, 5))
    + at(940, 280, rect(-30, -230, 60, 460, sand, 6) + repeat(10, (i) => line(`M-30 ${-200 + i * 40}H${i % 2 ? -4 : 12}`, ink, 4)), 8)
    + at(930, 520, path('M-120 0L0 -170V0Z', clay) + path('M-80 -10L0 -118V-10Z', '#d6a779'), -4)
    + at(300, 540, rect(-140, -10, 200, 20, ochre, 4) + path('M60 -10L110 0L60 10Z', sand) + path('M95 -3L110 0L95 3Z', ink) + rect(-160, -10, 20, 20, clay, 4), -3)
    + sprig(80, 606, 1.0, pine),

  // Batch keempat: agama, isyarat, kayu dan bambu, logam kulit batu, dirgantara lanjutan, lebah.
  'skk-agama': rect(0, 0, 1200, 630, pine)
    + fade(.5, oval(600, 300, 500, 270, forest)) + ground(forest)
    + dot(930, 130, 70, paper) + dot(955, 118, 58, pine)
    + at(420, 500, rect(-230, -100, 460, 100, '#e8dfc8', 4) + path('M-110 -100Q-110 -260 0 -260T110 -100Z', paper) + rect(-6, -300, 12, 44, sand) + dot(0, -304, 10, sand)
      + rect(-160, -250, 36, 150, '#e8dfc8') + path('M-168 -250L-142 -310L-116 -250Z', clay) + rect(124, -250, 36, 150, '#e8dfc8') + path('M116 -250L142 -310L168 -250Z', clay)
      + path('M-40 0V-60Q-40 -90 0 -90T40 -60V0Z', forest))
    + at(930, 470, rect(-110, -20, 220, 20, rust, 4) + rect(-96, -90, 90, 70, paper, 4) + rect(6, -90, 90, 70, '#f1e4c8', 4) + line('M-80 -70h60M-80 -50h60M20 -70h60M20 -50h60', ochre, 4))
    + sprig(90, 606, 1.1, mint) + sprig(1110, 606, 1.0, mint),

  'skk-isyarat': rect(0, 0, 1200, 630, '#a8b6a1')
    + dot(940, 120, 74, paper) + hills('#88a691', leaf) + trees(forest) + ground(forest)
    + path('M0 571Q248 491 474 504T870 493Q1031 457 1200 514V630H0Z', pine)
    + at(300, 560, line('M0 0V-300', '#6b4a33', 10) + rect(0, -300, 160, 50, '#668b8a') + rect(0, -250, 160, 50, clay))
    + at(700, 560, rect(-20, -170, 40, 170, '#6b4a33') + rect(-50, -240, 100, 80, ink, 10) + dot(0, -200, 26, ochre)
      + path('M30 -200L330 -290V-110Z', '#f6e6c555') + path('M30 -200L330 -260V-140Z', '#f6e6c555'))
    + sprig(100, 606, 1.0, mint) + sprig(1100, 606, .9, mint),

  'skk-kayu-bambu': rect(0, 0, 1200, 630, '#d6a779')
    + rect(0, 470, 1200, 160, '#a98262')
    + repeat(4, (i) => rect(110 + i * 34, 140, 26, 340, i % 2 ? '#a8b36a' : '#8fa05a', 12) + rect(110 + i * 34, 250, 26, 6, '#6e7d44') + rect(110 + i * 34, 360, 26, 6, '#6e7d44'))
    + rect(100, 300, 160, 14, clay) + rect(100, 316, 160, 8, ochre)
    + at(600, 470, rect(-150, -100, 300, 100, '#8d6a4a', 8) + repeat(3, (i) => line(`M-150 ${-80 + i * 30}H150`, '#6b4a33', 3)) + rect(-150, -100, 300, 14, '#a98262', 4) + dot(-100, -50, 5, ink) + dot(100, -50, 5, ink))
    + at(940, 450, rect(-8, -30, 16, 150, '#6b4a33', 4) + rect(-60, -80, 120, 50, ink, 10) + rect(-60, -80, 120, 14, '#334a46', 6), 20)
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-logam-kulit-batu': rect(0, 0, 1200, 630, '#c4bf95')
    + rect(0, 470, 1200, 160, '#8d6a4a')
    + at(280, 470, path('M-90 0L-70 -150H70L90 0Z', '#9fb0b0') + rect(-100, -16, 200, 16, '#8aa0a0', 4) + path('M-70 -150Q0 -210 70 -150', 'none', ink, 8) + line('M-70 -100H70', '#8aa0a0', 6))
    + at(600, 470, rect(-120, -110, 240, 110, '#a8703f', 14) + path('M-120 -110Q0 -190 120 -110Z', '#8d5a30') + dot(0, -90, 12, sand) + line('M-100 -40H100', '#6b4a33', 3))
    + at(930, 470, repeat(3, (i) => rect(-150 + i * 98, -40, 92, 40, '#b75942', 4)) + repeat(2, (i) => rect(-100 + i * 98, -82, 92, 40, '#a34e3a', 4)) + rect(-52, -124, 92, 40, '#b75942', 4))
    + sprig(80, 606, 1.0, pine) + sprig(1120, 606, .95, pine),

  'skk-dirgantara-lanjut': rect(0, 0, 1200, 630, '#2f5f6a')
    + repeat(12, (i) => line(`M${i * 110} 0V630`, '#3f7280', 2)) + repeat(6, (i) => line(`M0 ${i * 110}H1200`, '#3f7280', 2))
    + at(320, 200, path('M-200 0Q-200 -26 -120 -26H160Q200 -26 200 0Q200 26 160 26H-120Q-200 26 -200 0Z', 'none', paper, 4) + path('M-30 -26L40 -110H80L50 -26', 'none', paper, 4) + path('M-170 -24L-200 -70H-170L-130 -26', 'none', paper, 4))
    + at(320, 440, path('M-200 0H200', 'none', paper, 4) + path('M-200 0L-240 -50M200 0L240 -30', 'none', paper, 4) + path('M-20 0L-120 -60M20 0L120 -60', 'none', paper, 4))
    + at(860, 330, path('M-40 -20L-300 20V30L-40 10V80L-80 100V110L0 100L80 110V100L40 80V10L300 30V20L40 -20L30 -120Q0 -150 -30 -120Z', 'none', paper, 4))
    + sprig(90, 606, 1.1, '#9db8b2') + sprig(1110, 606, 1.0, '#9db8b2'),

  'skk-lebah': rect(0, 0, 1200, 630, '#e4d2ae')
    + dot(930, 120, 76, paper) + hills('#b9c9a2', leaf) + ground('#75927b')
    + at(400, 540, rect(-110, -150, 220, 150, ochre, 8) + rect(-120, -190, 240, 40, sand, 8) + rect(-130, -230, 260, 40, clay, 8) + rect(-30, -90, 60, 20, ink, 10) + rect(-120, 0, 20, 40, '#6b4a33') + rect(100, 0, 20, 40, '#6b4a33'))
    + [[600, 330], [680, 280], [760, 340], [640, 400]].map(([x, y]) => at(x, y, oval(0, 0, 22, 14, ochre) + line('M-10 -12V12M2 -13V13M14 -10V10', ink, 4) + oval(-6, -14, 12, 7, '#f1f1ea') + oval(6, -14, 12, 7, '#f1f1ea'))).join('')
    + [[880, 1.2], [1020, 1.5]].map(([x, s]) => at(x, 560, line('M0 0V-180', forest, 7) + dot(0, -190, 30, rust) + dot(0, -190, 12, ochre) + sprig(0, -60, s * .6, forest))).join('')
    + sprig(80, 606, 1.0, pine),
};

// Sparse, seeded marks keep the matte flat colors tactile without noisy JPEGs.
let seed = 382932;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2 ** 32;
}
const grain = [paper, pine].map((color) => fade(.12, repeat(5750, () => {
  const x = (random() * 1200).toFixed(1), y = (random() * 630).toFixed(1);
  return oval(x, y, (random() * 1.25 + .15).toFixed(1), (random() * .56 + .14).toFixed(1), color);
}))).join('');

// Tanpa argumen semua sampul dibuat ulang; `node scripts/generate-bacaan-covers.mjs nama-a nama-b` hanya menulis yang disebut.
const wanted = new Set(process.argv.slice(2));
const unknown = [...wanted].filter((name) => !(name in covers));
if (unknown.length) throw new Error(`Sampul tidak dikenal: ${unknown.join(', ')}`);
await Promise.all(Object.entries(covers).filter(([name]) => !wanted.size || wanted.has(name)).map(async ([name, art]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">${art}${grain}</svg>`;
  const image = sharp(Buffer.from(svg)).removeAlpha();
  let quality = 84;
  let jpeg;
  do {
    jpeg = await image.clone().jpeg({ quality, mozjpeg: true }).toBuffer();
    quality -= 4;
  } while (jpeg.length > 65_000 && quality >= 60);
  await writeFile(new URL(`../public/images/bacaan/${name}.jpg`, import.meta.url), jpeg);
}));
