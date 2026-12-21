var Chapters = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/levels/ch01-chinatown.js
  var rad, lane, arc, rect, area, shops, tree, crossings, hall, alleys, hill, roads, market, marketWings, buildings, grove, theatre, canopies, image, tables, props, people, wander, ambientCrowd, stops, finaleStop, ch01_chinatown_default;
  var init_ch01_chinatown = __esm({
    "src/levels/ch01-chinatown.js"() {
      rad = (d) => d * Math.PI / 180;
      lane = (id, street, english, a, b, width = 26, kind = "corridor") => ({ id, kind, street, english, a, b, width });
      arc = (id, street, en, pts, w) => pts.slice(1).map((b, i) => lane(id + "-" + i, street, en, pts[i], b, w));
      rect = (x, y, w, d) => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
      area = (id, street, english, points) => ({ id, kind: "polygon", street, english, points });
      shops = (id, x, y, w, d, height, paint, extra = {}) => ({
        id,
        style: "shophouse",
        x: x + w / 2,
        y: y + d / 2,
        w,
        d,
        height,
        paint,
        gallery: "ornate",
        ...extra
      });
      tree = (x, y, size) => ({ kind: "tree", x, y, size });
      crossings = [83, 217, 354];
      hall = { ...lane("complex-hall", "\u725B\u8F66\u6C34\u5927\u53A6\u7A7F\u5802", "Chinatown Complex", [65, 409], [150, 409], 16, "passage"), hiddenOnMinimap: true };
      alleys = [
        lane("back-n", "\u56DE\u6559\u5802\u540E\u5DF7", "Mosque Lane", [151, 40], [155, 140], 13),
        lane("back-spice", "\u9999\u6599\u94FA\u540E\u5DF7", "Spice Lane", [214, 139], [215, 231], 12),
        lane("back-west", "\u82B1\u94FA\u540E\u5DF7", "Flower Lane", [109, 231], [105, 316], 13),
        lane("back-silk", "\u7EF8\u7F0E\u5E84\u540E\u5DF7", "Silk Lane", [85, 142], [85, 233], 14)
      ].map((r) => ({ ...r, hiddenOnMinimap: true }));
      hill = arc("hill", "\u5B89\u7965\u5C71", "Ann Siang Hill", [[415, 200], [451, 222], [472, 256], [468, 288], [439, 320], [391, 346]], 21).map((r) => ({ ...r, barrier: "slope" }));
      roads = [
        ...arc("new-bridge", "\u65B0\u6865\u8DEF", "New Bridge Rd", [[38, 39], [38, 235], [42, 315], [38, 409], [38, 439]], 32),
        ...arc("pagoda", "\u5B9D\u5854\u8857", "Pagoda St", [[38, 142], [154, 142], [197, 139], [288, 128]], 32),
        ...arc("mosque", "\u56DE\u6559\u5802\u8857", "Mosque St", [[38, 39], [151, 40], [288, 36]], 27),
        ...arc("trengganu", "\u4E01\u52A0\u5974\u8857", "Trengganu St", [[154, 142], [151, 231], [175, 234], [183, 316]], 23),
        ...arc("temple", "\u767B\u5A46\u8857", "Temple St", [[38, 235], [151, 231], [217, 231], [288, 239]], 28),
        ...arc("smith", "\u53F2\u5BC6\u65AF\u8857", "Smith St", [[42, 315], [109, 316], [144, 322], [183, 316], [288, 321]], 28),
        ...alleys,
        lane("bridge-w", "\u6865\u5357\u8DEF\u897F\u4FA7", "South Bridge Rd", [288, 36], [288, 354], 22),
        lane("bridge-e", "\u6865\u5357\u8DEF\u4E1C\u4FA7", "South Bridge Rd", [362, 83], [362, 354], 22),
        ...crossings.map((y, i) => ({ ...lane("cross-" + i, "\u6865\u5357\u8DEF", "South Bridge Rd", [288, y], [362, y], 18), barrier: "crossing" })),
        ...arc("club", "\u5BA2\u7EB3\u8857", "Club St", [[362, 197], [386, 186], [415, 200]], 22),
        ...hill,
        { ...lane("ann-siang", "\u5B89\u7965\u8DEF", "Ann Siang Rd", [362, 270], [469, 269], 21), barrier: "junction" },
        lane("erskine", "\u5384\u65AF\u91D1\u8DEF", "Erskine Rd", [391, 346], [362, 354], 23),
        ...arc("kreta", "\u6C34\u8F66\u8DEF", "Kreta Ayer Rd", [[110, 316], [157, 358], [160, 409], [172, 456]], 25),
        lane("market-entry", "\u5927\u53A6\u897F\u95E8", "Market Entrance", [38, 409], [65, 409], 16),
        hall,
        { ...area("square", "\u725B\u8F66\u6C34\u5E7F\u573A", "Chinatown Square", [[158, 356], [268, 334], [299, 349], [292, 423], [259, 451], [161, 444]]), barrier: "plaza" },
        lane("hall-east", "\u5927\u53A6\u4E1C\u5ECA", "Market Walk", [147, 409], [182, 412], 20),
        lane("garden-gate", "\u5E7F\u573A\u5317\u5ECA", "Square Walk", [182, 316], [182, 359], 22),
        ...arc("banda", "\u73ED\u8FBE\u8857", "Banda St", [[38, 439], [59, 492], [132, 520], [177, 517], [180, 564], [311, 573], [360, 548], [360, 466], [310, 452]], 23),
        lane("sago-lane", "\u7855\u83AA\u5DF7", "Sago Lane", [136, 519], [128, 561], 14),
        ...arc("sago", "\u7855\u83AA\u8857", "Sago St", [[178, 515], [172, 456], [259, 451], [298, 449]], 23),
        area("temple-court", "\u4F5B\u7259\u5BFA\u524D\u5EAD", "Buddha Tooth Relic Temple", [[220, 439], [292, 420], [334, 445], [326, 469], [233, 469]])
      ];
      market = { id: "market", style: "landmark", landmarkId: "complex", x: 100.5, y: 409, w: 81, d: 122, height: 65, baseHeight: 16, side: 1 };
      marketWings = [-1, 1].map((s) => ({
        id: s === -1 ? "north-hall" : "south-hall",
        style: "hall",
        x: 100.5,
        y: 409 + s * 34.5,
        w: 81,
        d: 53,
        height: 16,
        side: s === -1 ? 2 : 0
      }));
      buildings = [
        shops("kopi", 60, 59, 81, 62, 36, 0, { gallery: "arch" }),
        shops("herbs", 166, 59, 61, 41, 33, 3, { gallery: "arch", eaves: 0 }),
        shops("tailor", 234, 56, 40, 41, 32, 1, { gallery: "gallery", eaves: 0 }),
        { id: "mosque", landmarkId: "jamae", style: "landmark", x: 404, y: 77, w: 46, d: 66, height: 54, side: 3 },
        shops("fabric", 60, 163, 17, 51, 30, 3, { faces: [0, 2, 3] }),
        shops("silk", 93, 163, 43, 51, 39, 2, { faces: [0, 1, 2] }),
        shops("jewels", 168, 161, 38, 52, 32, 1, { roof: "well" }),
        shops("spices", 224, 153, 50, 60, 37, 4, { gallery: "arch" }),
        { id: "temple", landmarkId: "mariamman", style: "landmark", x: 515, y: 291, w: 58, d: 56, height: 44, side: 3 },
        shops("porcelain", 60, 255, 37, 40, 29, 5, { angle: rad(-2), gallery: "warehouse" }),
        shops("flower", 120, 254, 39, 44, 32, 0, { gallery: "warehouse", angle: rad(3) }),
        shops("bakery", 201, 258, 61, 41, 31, 4, { gallery: "cafe", angle: rad(-3) }),
        market,
        ...marketWings,
        { id: "relic", landmarkId: "relic", style: "landmark", x: 290, y: 516, w: 102, d: 80, height: 68, side: 2 },
        shops("banda-mews", 84, 479, 57, 20, 26, 3, { angle: rad(-18), gallery: "gallery", faces: [0, 2] }),
        shops("club", 388, 220, 42, 29, 32, 2, { angle: rad(-17), gallery: "cafe" }),
        shops("hill-tea", 392, 287, 37, 28, 29, 5, { angle: rad(13), gallery: "gallery" }),
        shops("club-north", 402, 130, 80, 42, 33, 1, { angle: rad(-23), gallery: "gallery" }),
        shops("hill-south", 433, 361, 83, 38, 26, 4, { angle: rad(34), gallery: "cafe" }),
        shops("coconut", 500, 155, 44, 94, 29, 2, { faces: [3], angle: rad(-5) }),
        shops("five-foot", -37, 8, 48, 196, 34, 0, { faces: [1] }),
        shops("new-bridge", -35, 205, 46, 189, 32, 1, { faces: [1], gallery: "cafe" }),
        shops("fountain", -53, 407, 57, 127, 27, 5, { angle: rad(13), faces: [1] }),
        shops("entrance", 23, -31, 175, 42, 28, 4, { faces: [0] }),
        shops("courtyard", 211, -40, 101, 45, 35, 1, { faces: [0] }),
        shops("banda-s", 43, 553, 65, 37, 29, 1, { angle: rad(-12), faces: [2] }),
        shops("banda-edge", 135, 596, 183, 41, 33, 4, { faces: [2] }),
        shops("hill-east", 445, 22, 47, 91, 31, 5, { faces: [3] }),
        shops("banda-east", 197, 480, 32, 68, 31, 5, { faces: [3], gallery: "cafe" }),
        shops("banda-far", 384, 425, 54, 131, 28, 1, { faces: [3] })
      ];
      grove = [
        [17, 45, 14],
        [15, 89, 16],
        [16, 133, 13],
        [15, 188, 15],
        [17, 236, 16],
        [20, 290, 17],
        [14, 355, 16],
        [19, 413, 14],
        [20, 461, 13],
        [55, 481, 10],
        [96, 517, 13],
        [121, 548, 10],
        [156, 557, 11],
        [177, 575, 13],
        [66, 122, 11],
        [143, 115, 10],
        [61, 209, 12],
        [168, 208, 9],
        [232, 152, 11],
        [60, 289, 12],
        [144, 294, 10],
        [210, 295, 10],
        [41, 59, 11],
        [228, 52, 11],
        [137, 61, 12],
        [72, 23, 11],
        [240, 19, 13],
        [280, 67, 12],
        [396, 146, 15],
        [371, 188, 17],
        [393, 179, 17],
        [411, 191, 16],
        [430, 202, 15],
        [452, 217, 20],
        [465, 227, 21],
        [480, 248, 20],
        [481, 274, 20],
        [470, 299, 19],
        [449, 315, 20],
        [436, 330, 17],
        [422, 338, 16],
        [399, 335, 19],
        [381, 346, 16],
        [361, 367, 16],
        [381, 264, 11],
        [429, 262, 11],
        [55, 362, 12],
        [141, 351, 13],
        [55, 461, 10],
        [144, 466, 12],
        [177, 510, 10],
        [264, 582, 15],
        [313, 462, 16],
        [375, 494, 17],
        [376, 520, 16],
        [343, 562, 15],
        [373, 65, 12],
        [373, 102, 13],
        [375, 133, 13],
        [445, 123, 10],
        [349, 256, 15],
        [375, 299, 14],
        [287, 28, 12],
        [208, 433, 13],
        [244, 406, 13],
        [156, 254, 12],
        [52, 272, 11],
        [192, 146, 9],
        [70, 251, 10],
        [98, 307, 14],
        [241, 144, 10],
        [304, 336, 17],
        [370, 342, 16],
        [229, 329, 13],
        [207, 347, 14],
        [296, 246, 13],
        [354, 181, 13],
        [182, 386, 19],
        [261, 423, 20],
        [303, 438, 12],
        [288, 204, 9],
        [429, 53, 15],
        [353, 399, 15],
        [365, 438, 11]
      ];
      theatre = [[218, 370], [241, 367], [244, 389], [221, 392]];
      canopies = [
        { kind: "awning", roof: "arcade", x: 34, y: 142, w: 25, d: 20, height: 16 },
        ...alleys.map(({ a, b, width }) => ({
          kind: "awning",
          roof: "arcade",
          x: (a[0] + b[0]) / 2,
          y: (a[1] + b[1]) / 2,
          w: Math.hypot(b[0] - a[0], b[1] - a[1]) - 17,
          d: width + 1,
          height: 14,
          angle: Math.atan2(a[1] - b[1], b[0] - a[0])
        })),
        { kind: "pavilion", points: [[214, 367], [244, 363], [248, 392], [218, 396]], baseHeight: 14, height: 17 },
        { kind: "awning", roof: "canvas", spot: "tea", x: 286, y: 392, w: 21, d: 14, height: 14, angle: 0 },
        { kind: "awning", roof: "arcade", x: 186, y: 552, w: 48, d: 13, height: 14, angle: Math.PI / 2 }
      ];
      image = (asset, x, y, w, h, angle = 0) => ({ kind: "card", asset, x, y, w, h, angle });
      tables = (xs, y) => xs.map((x) => ({ kind: "table", x, y }));
      props = [
        { kind: "road", a: [325, -80], b: [325, 417], width: 50, crossings },
        { kind: "road", a: [8, 39], b: [298, 39], width: 16, crossings: [38, 151, 288] },
        ...[55, 94, 133, 183, 232, 264].map((x) => ({ kind: "lanterns", x, y: x > 154 ? 142 - (x - 154) * 0.105 : 142, angle: x > 154 ? 0.105 : 0 })),
        ...[80, 106, 131].map((x, i) => image(i ? "souvenir" : "cart", x, 124, 14.5, 15, 0.15)),
        image("bike", 63, 159, 11, 9.6, -0.18),
        image("cart", 187, 117, 15, 14, 0.1),
        image("pots", 199, 147, 9, 8, 0.04),
        ...[68, 131, 184].map((x) => ({ kind: "pottery", x, y: 216 })),
        ...[78, 138, 223, 250].map((x) => image("noodles", x, 301, 16, 15, 0.15)),
        ...tables([74, 101, 128, 181, 207, 246], 55),
        ...tables([82, 115, 213, 255], 337),
        image("bike", 207, 395, 11, 9.6, 0.44),
        image("pots", 201, 340, 9, 8),
        image("cart", 150, 476, 18, 17, 0.2),
        image("bike", 104, 535, 13, 11),
        image("souvenir", 396, 219, 16, 15, 0.18),
        ...[123, 145].map((x) => ({ kind: "bench", x, y: 568 })),
        ...[[401, 172], [448, 180], [485, 200], [370, 304], [389, 315], [487, 340], [506, 325], [365, 401], [71, 534], [147, 540], [238, 579]].map(([x, y]) => image("bougainvillea", x, y, 19, 10)),
        ...[[92, 52], [122, 217], [146, 112], [77, 156], [167, 159], [86, 328], [142, 372], [268, 432], [112, 553]].map(([x, y]) => ({ kind: "petals", x, y })),
        { kind: "park", points: [[380, 55], [560, 37], [561, 420], [380, 413], [365, 370], [379, 310], [353, 174]] },
        ...hill.map(({ a, b, width }) => ({ kind: "trail", a, b, width: width + 6 })),
        ...roads.filter((r) => ["\u5BA2\u7EB3\u8857", "\u5384\u65AF\u91D1\u8DEF", "\u5B89\u7965\u8DEF"].includes(r.street)).map(({ a, b, width }) => ({ kind: "trail", a, b, width: width + 5 }))
      ];
      people = [
        ["sell", 89, 124, -0.7],
        ["sell", 116, 124, -0.65],
        ["sell", 195, 118, -0.8],
        ["cook", 86, 301, -1],
        ["cook", 146, 301, -1],
        ["cook", 216, 301, 0.6],
        ["cook", 258, 301, -0.8],
        ["eat", 106, 55, -1.57],
        ["eat", 186, 55, -1.57],
        ["eat", 77, 337, 1.57],
        ["eat", 87, 337, -1.57],
        ["eat", 110, 337, 1.57],
        ["eat", 218, 337, -1.57],
        ["eat", 250, 337, 1.57],
        ["sell", 277, 386, 0.6],
        ["sell", 157, 476, -0.8]
      ];
      wander = [
        ["walk", 52, 151, 72, 0],
        ["shop", 65, 135, 43, 0],
        ["walk", 113, 136, 48, -1],
        ["shop", 159, 143, 52, -7],
        ["walk", 198, 143, 79, -11],
        ["walk", 31, 57, 0, 66],
        ["shop", 28, 168, 0, 62],
        ["walk", 44, 222, 0, 63],
        ["walk", 53, 32, 72, 0],
        ["walk", 165, 45, 109, -4],
        ["shop", 157, 161, -3, 56],
        ["shop", 66, 224, 56, -2],
        ["walk", 96, 240, 55, -2],
        ["walk", 184, 236, 72, 1],
        ["walk", 283, 136, 0, 40],
        ["walk", 292, 212, 0, 82],
        ["walk", 52, 317, 55, 0],
        ["shop", 118, 311, 47, 0],
        ["walk", 142, 325, 100, 0],
        ["walk", 186, 310, 76, 0],
        ["walk", 173, 366, 20, 36],
        ["shop", 237, 399, 46, 5],
        ["walk", 172, 433, 61, 3],
        ["walk", 394, 196, 42, 20],
        ["walk", 445, 305, -45, 33],
        ["walk", 61, 407, 72, 0],
        ["walk", 229, 447, 48, 0],
        ["walk", 357, 480, 0, 54],
        ["walk", 79, 506, 37, 14]
      ];
      ambientCrowd = [
        ...people.map(([role, x, z, yaw]) => ({ role, x, z, yaw })),
        ...wander.map(([role, x, z, dx, dz]) => ({ role, x, z, dx, dz }))
      ];
      stops = [
        {
          id: "jamae",
          name: "\u8A79\u7F8E\u56DE\u6559\u5802",
          english: "Jamae Mosque",
          x: 362,
          y: 83,
          radius: 10,
          district: "south-bridge",
          stampAsset: "stamp-4",
          portraitAsset: "portrait-3",
          postcard: {
            building: "mosque",
            print: 4,
            seal: "M-28 0h56 M-21 0v-25l4-6 4 6V0 M21 0v-25l-4-6-4 6V0 M-13-11L0-16l13 5 M-6 0v-6Q0-14 6-6V0 M-23-23h12 M11-23h12 M-23-17h12 M11-17h12",
            span: 125,
            center: 0.623,
            side: -1,
            yaw: -0.09,
            aim: 0.46,
            note: "\u4E91\u4ECE\u4E24\u5EA7\u7EFF\u5854\u4E4B\u95F4\u6162\u6162\u98D8\u8FC7\u53BB\u3002",
            tree: "rain",
            lanterns: false,
            props: [["garden", "jasmine", 24, 4.2, 4, 15, 9], ["garden", "bike", -29, 5, 6, 15, 10]]
          }
        },
        {
          id: "mariamman",
          name: "\u9A6C\u91CC\u5B89\u66FC\u5174\u90FD\u5E99",
          english: "Sri Mariamman Temple",
          x: 468,
          y: 291,
          radius: 10,
          district: "hill",
          stampAsset: "stamp-2",
          portraitAsset: "portrait-2",
          postcard: {
            building: "temple",
            print: 2,
            seal: "M-28 0h56M-20 0l10-27h20L20 0 M-7 0v-7h14v7 M-19-7h38 M-16-14h32 M-14-20h28 M-8-27v-3 M0-27v-4 M8-27v-3",
            span: 101,
            center: 0.627,
            side: -1,
            yaw: 0.08,
            aim: 0.47,
            note: "\u4EF0\u5934\u6570\u5F69\u5854\uFF0C\u8349\u5E3D\u5DEE\u70B9\u6ED1\u4E86\u4E0B\u6765\u3002",
            tree: "rain",
            lanterns: false,
            props: [["garden", "pots", -15, 3.1, 6, 9, 6.5], ["garden", "jasmine", 26, 4.7, 3, 13, 7]],
            panels: [-38, 38].map((x) => ["mariamman", x, 6, -1, 23, 12, [0.02, 0.01, 0.14, 0.19]])
          }
        },
        {
          id: "complex",
          name: "\u725B\u8F66\u6C34\u5927\u53A6",
          english: "Chinatown Complex",
          x: 67,
          y: 409,
          radius: 9,
          district: "kreta",
          stampAsset: "stamp-1",
          portraitAsset: "portrait-1",
          postcard: {
            building: "market",
            print: 1,
            seal: "M-28 0v-23h56V0H-28 M-28-16h56 M-28-8h56 M-23-23V0 M23-23V0 M-6-23V0 M6-23V0 M-30-25h60 M-15-23v15 M15-23v15",
            span: 140,
            center: 0.6,
            side: -1,
            yaw: -0.12,
            aim: 0.57,
            note: "\u7A7F\u5802\u98CE\u91CC\uFF0C\u6709\u4E00\u80A1\u719F\u900F\u7684\u8292\u679C\u9999\u3002",
            tree: "flame",
            lanterns: true,
            props: [["hawkers", "fruits", -35, 8, 8, 16, 16], ["garden", "bike", 41, 5, 7, 14, 10]],
            panels: [["complex", 0, 8.3, 1.47, 18.3, 16.6, [0.425, 0, 0.15, 16.6 / market.height]]]
          }
        }
      ];
      finaleStop = {
        id: "relic",
        name: "\u4F5B\u7259\u5BFA",
        english: "Buddha Tooth Relic Temple",
        x: 290,
        y: 454,
        radius: 10,
        district: "kreta",
        stampAsset: "stamp-3",
        portraitAsset: "portrait-3",
        postcard: {
          building: "relic",
          print: 3,
          seal: "M-27 0h54M-20 0v-7h40v7 M-26-7Q0-10 0-15Q4-10 26-7Z M-23-15Q0-18 0-22Q4-18 23-15Z M-16-22Q0-25 0-30Q4-25 16-22Z M-9 0v-7M9-7v7",
          span: 156,
          center: 0.414,
          side: 1,
          yaw: 0.12,
          aim: 0.495,
          note: "\u9694\u7740\u4E00\u6392\u7EA2\u706F\u7B3C\uFF0C\u8FDC\u8FDC\u5C31\u770B\u89C1\u4F60\u4E86\u3002",
          tree: "flame",
          lanterns: true,
          props: [-49, 49].map((x) => ["garden", "bougainvillea", x, 4.5, 10, 22, 11])
        }
      };
      ch01_chinatown_default = {
        id: "ch01-chinatown",
        order: 1,
        layoutVersion: 3,
        status: "playable",
        meta: {
          title: "\u725B\u8F66\u6C34",
          subtitle: "\u6CBF\u5B9D\u5854\u8857\u51FA\u53D1\uFF0C\u501F\u4E00\u6BB5\u5B89\u7965\u5C71\u7684\u6811\u836B\u3002",
          region: "\u65B0\u52A0\u5761 \xB7 \u4E2D\u5FC3\u533A",
          difficulty: 1,
          theme: { accent: "#b73b29", paper: "#fff7df", ground: "#e8d0ad" },
          unlock: null,
          illustration: "relic",
          postmark: "CHINATOWN",
          date: "\u901B\u8FC7\u4E24\u5904\uFF0C\u4F5B\u7259\u5BFA\u95E8\u53E3\u89C1",
          mission: "\u6CBF\u9014\u6311\u4E24\u5904\u76D6\u7AE0\uFF0C{end} \u5728\u4F5B\u7259\u5BFA\u95E8\u53E3\u89C1\u3002",
          pause: "\u522B\u5FD8\u4E86\uFF0C{end} \u5728\u4F5B\u7259\u5BFA\u95E8\u53E3\u89C1\u3002",
          won: "\u89C1\u5230\u4F60\u65F6\uFF0C\u624B\u8D26\u6B63\u597D\u5199\u6EE1\u4E00\u9875\u3002",
          late: "\u8BA9\u4F60\u5728\u4F5B\u7259\u5BFA\u4E45\u7B49\u4E86\u3002\u4E0B\u6B21\u5C11\u7ED5\u534A\u6761\u8857\u5427\u3002",
          warning: "\u5FEB\u5230 {end} \u4E86\uFF0C\u5F97\u53BB\u8D74\u7EA6\u5566"
        },
        start: { x: 38, y: 142, facing: 0.507, label: "\u725B\u8F66\u6C34\u7AD9 A \u53E3" },
        sun: {
          startRange: [600, 720],
          durationMinutes: 240,
          limit: 1320,
          unitHeight: 36,
          walkCost: 7e-3,
          exposure: 0.18,
          heatCost: 45,
          shadowReach: [44, 4, 18],
          pathPreset: "equatorial-sg"
        },
        bounds: { minX: 0, maxX: 548, minY: 5, maxY: 593 },
        districts: [
          { id: "south-bridge", name: "\u6865\u5357\u8DEF", english: "South Bridge Rd", polygon: rect(277, 18, 91, 353) },
          { id: "pagoda", name: "\u5B9D\u5854\u8857", english: "Pagoda St", polygon: rect(0, 0, 277, 160) },
          { id: "lanes", name: "\u5E97\u5C4B\u540E\u5DF7", english: "Backlanes", polygon: rect(0, 160, 277, 170) },
          { id: "hill", name: "\u5B89\u7965\u5C71", english: "Ann Siang Hill", polygon: rect(368, 40, 180, 352) },
          { id: "kreta", name: "\u6C34\u8F66\u8DEF", english: "Kreta Ayer Rd", polygon: rect(0, 330, 380, 260) }
        ],
        orderMode: "pickK",
        pickCount: 2,
        stops,
        finaleStop,
        bonusStops: [{ id: "sago-cat", name: "\u5348\u7761\u7684\u6A58\u732B", x: 128, y: 559, radius: 9, district: "kreta", asset: "cat", sound: "sticker-cat" }],
        walkables: roads,
        obstacles: [{ id: "stage", kind: "polygon", points: theatre }],
        zones: [
          { id: "station", points: rect(22, 132, 24, 20), shadeMode: "covered" },
          { id: "tea-counter", points: rect(276, 385, 20, 14), shadeMode: "covered" },
          ...alleys.map((p) => ({ ...p, priority: 2, speedMult: 0.78, heatMult: 0.9, shadeMode: "covered" })),
          ...hill.map((p) => ({ ...p, priority: 2, speedMult: 0.88, heatMult: 0.88, shadeMode: "covered" })),
          { ...hall, priority: 3, shadeMode: "indoor", coolMult: 2, speedMult: 0.92, heatMult: 0.85, a: [68, 409], b: [133, 409] },
          { id: "asphalt", kind: "polygon", points: rect(300, 0, 50, 417), priority: 1, speedMult: 1.05, heatMult: 1.12, shadeMode: "sun" }
        ],
        spots: [{ id: "tea", kind: "cool", name: "\u8001\u5B57\u53F7\u51C9\u8336\u94FA", sound: "tea-sip", note: "\u4E00\u676F\u51C9\u8336\u4E0B\u809A\uFF0C\u6691\u6C14\u4E5F\u6563\u4E86\u3002", x: 285, y: 396, radius: 10, dwellCost: 14, heatReset: true, heal: 4, uses: 1 }],
        indoorCutaways: [{ ...hall, center: [100.5, 409], size: [81, 122], buildingIds: ["market", "north-hall", "south-hall"] }],
        buildings,
        covers: [...grove.map((t) => tree(...t)), ...canopies],
        movers: [
          { id: "hibiscus", kind: "umbrella", asset: "scarlet", radius: 13.5, height: 14, waypoints: [[291, 78], [360, 78]], speed: 1.04, pauseAtEnds: 7, phaseOffset: 80 },
          { id: "peacock", kind: "umbrella", asset: "peacock", radius: 12, height: 14, waypoints: [[360, 349], [292, 349]], speed: 1, pauseAtEnds: 6, phaseOffset: 17 },
          { id: "garden", kind: "umbrella", asset: "scarlet", radius: 11, height: 14, waypoints: [[192, 412], [255, 399]], speed: 0.94, pauseAtEnds: 5, phaseOffset: 54 }
        ],
        props,
        ambientCrowd
      };
    }
  });

  // src/levels/registry.js
  var registry_exports = {};
  __export(registry_exports, {
    chapters: () => chapters,
    chinatown: () => ch01_chinatown_default
  });
  var chapters;
  var init_registry = __esm({
    "src/levels/registry.js"() {
      init_ch01_chinatown();
      chapters = [ch01_chinatown_default, ...[
        ["ch02-kampong-glam", "\u7518\u699C\u683C\u5357", "\u62D0\u8FDB\u5F69\u8272\u5C0F\u5DF7"],
        ["ch03-marina-bay", "\u6EE8\u6D77\u6E7E", "\u6CBF\u6C34\u5CB8\u8FFD\u4E91\u5F71"],
        ["ch04-orchard", "\u4E4C\u8282\u8DEF", "\u5728\u8FDE\u5ECA\u91CC\u4E58\u51C9"]
      ].map(([id, title, subtitle], i) => ({ id, order: i + 2, meta: { title, subtitle }, status: "coming-soon" }))];
    }
  });

  // src/core/navigation.js
  function project([a, b], p) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1);
    return mix(a, b, Math.max(0, Math.min(1, t)));
  }
  function polygon({ points, a, b, width, x, y, radius, center }) {
    if (points) return points;
    if (radius) {
      if (center) [x, y] = center;
      return Array.from({ length: 24 }, (_, i) => [x + radius * Math.cos(i * Math.PI / 12), y + radius * Math.sin(i * Math.PI / 12)]);
    }
    const r = width / 2, k = r / gap(a, b), dx = (b[0] - a[0]) * k, dy = (b[1] - a[1]) * k;
    return [[a[0] - dx + dy, a[1] - dy - dx], [b[0] + dx + dy, b[1] + dy - dx], [b[0] + dx - dy, b[1] + dy + dx], [a[0] - dx - dy, a[1] - dy + dx]];
  }
  function contains(poly, p, strict = false) {
    let sign = 0;
    for (let i = 0; i < poly.length; i++) {
      const c = cross(poly[i], poly[(i + 1) % poly.length], p);
      if (Math.abs(c) < eps) {
        if (strict) return false;
        continue;
      }
      if (c * sign < 0) return false;
      sign = c;
    }
    return !!sign;
  }
  function box(points) {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const [x, y] of points) {
      l = Math.min(x, l);
      r = Math.max(x, r);
      t = Math.min(y, t);
      b = Math.max(y, b);
    }
    return [l - eps, t - eps, r + eps, b + eps];
  }
  function index(items, bounds, size = 80) {
    const cells = /* @__PURE__ */ new Map(), cell = (n) => Math.floor(n / size), empty2 = [];
    const hash = (x, y) => x * 65536 + y;
    function visit([l, t, r, b], fn) {
      if (![l, t, r, b].every(Number.isFinite)) throw Error("Non-finite map bounds");
      for (let x = cell(l); x <= cell(r); x++) for (let y = cell(t); y <= cell(b); y++) fn(hash(x, y));
    }
    for (const item of items) visit(bounds(item), (key) => {
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(item);
    });
    const get = ([x, y]) => cells.get(hash(cell(x), cell(y))) || empty2;
    get.rect = (bounds2) => {
      const result = /* @__PURE__ */ new Set();
      visit(bounds2, (key) => {
        for (const item of cells.get(key) || empty2) result.add(item);
      });
      return result;
    };
    get.near = ([x, y], r) => get.rect([x - r, y - r, x + r, y + r]);
    get.along = (a, b) => {
      if (cell(a[0]) === cell(b[0]) && cell(a[1]) === cell(b[1])) return get(a);
      const result = /* @__PURE__ */ new Set();
      const n = Math.ceil(gap(a, b) / size) || 1;
      for (let i = 0; i < n; i++) visit(box([mix(a, b, i / n), mix(a, b, (i + 1) / n)]), (key) => {
        for (const item of cells.get(key) || empty2) result.add(item);
      });
      return result;
    };
    return get;
  }
  function crossing(p, q, [a, b]) {
    const u = cross(a, b, p), v = cross(a, b, q);
    if (Math.abs(u - v) < eps || u * v > eps || cross(p, q, a) * cross(p, q, b) > eps) return null;
    const k = u / (u - v);
    return k >= 0 && k <= 1 ? k : null;
  }
  function queue() {
    const heap = [];
    function push(item) {
      let i = heap.length;
      while (i) {
        const parent = i - 1 >> 1;
        if (heap[parent].score <= item.score) break;
        heap[i] = heap[parent];
        i = parent;
      }
      heap[i] = item;
    }
    function pop() {
      const first = heap[0], tail = heap.pop();
      if (heap.length) {
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let j = 2 * i + 1;
          if (j + 1 < heap.length && heap[j + 1].score < heap[j].score) j++;
          if (heap[j].score >= tail.score) break;
          heap[i] = heap[j];
          i = j;
        }
        heap[i] = tail;
      }
      return first;
    }
    return { push, pop, get length() {
      return heap.length;
    } };
  }
  function navigation({ walkables, obstacles = [] }) {
    const areas = walkables.map(polygon), holes = obstacles.map(polygon);
    const all = areas.concat(holes), edges = all.flatMap(sides);
    const ends = /* @__PURE__ */ new Map(), joins = /* @__PURE__ */ new Map();
    let offset = 0;
    for (const [i, area2] of areas.entries()) {
      const { a, b: b2, width } = walkables[i];
      if (a && b2) for (const [p, q, k] of [[a, b2, 1], [b2, a, 3]]) {
        const key = q.join(), length = gap(p, q);
        if (!ends.has(key)) ends.set(key, []);
        ends.get(key).push({ edge: edges[offset + k], length, width, dx: (q[0] - p[0]) / length, dy: (q[1] - p[1]) / length });
      }
      offset += area2.length;
    }
    for (const pair of ends.values()) {
      const [a, b2] = pair;
      if (pair.length !== 2 || a.width !== b2.width || Math.max(a.length, b2.length) >= 2 * a.width) continue;
      if (a.dx * b2.dx + a.dy * b2.dy < -0.86) for (const side of pair) joins.set(side.edge, side);
    }
    const nearby = index(areas, box), islands = index(holes, box), boundary = index(edges, box);
    const walkable = (p) => nearby(p).some((poly) => contains(poly, p)) && !islands(p).some((poly) => contains(poly, p, true));
    const [l, t, r, b] = box(areas.flat());
    const within = ([x, y]) => [Math.max(l, Math.min(r, x)), Math.max(t, Math.min(b, y))];
    function destination(p) {
      if (walkable(p)) return p;
      const clamped = within(p);
      let nearest, best = Infinity;
      for (let rad2 = 32; rad2 < 2 * (r - l + b - t + 64); rad2 *= 2) {
        for (const line of boundary.near(clamped, rad2)) {
          const q = project(line, p), d = gap(p, q);
          if (d < best && walkable(q)) {
            nearest = q;
            best = d;
          }
        }
        if (best <= rad2) break;
      }
      return nearest || points[0];
    }
    function clear(p, q) {
      if (!walkable(p) || !walkable(q)) return false;
      const cuts = [0, 1];
      for (const edge of boundary.along(p, q)) {
        const k = crossing(p, q, edge);
        if (k > eps && k < 1 - eps) cuts.push(k);
      }
      if (cuts.length > 2) cuts.sort((a, b2) => a - b2);
      for (let i = 1; i < cuts.length; i++) {
        if (cuts[i] - cuts[i - 1] > eps && !walkable(mix(p, q, (cuts[i - 1] + cuts[i]) / 2))) return false;
      }
      return true;
    }
    const walls = [], seeds = [], returns = /* @__PURE__ */ new Map();
    function split(a, b2) {
      const n = Math.max(1, Math.ceil(gap(a, b2) / 76));
      for (let j = 0; j < n; j++) seeds.push(mix(a, b2, j / n));
      seeds.push(b2);
    }
    for (const line of edges) {
      const [a, b2] = line, len = gap(a, b2);
      if (len < eps) continue;
      const cuts = [0, 1];
      for (const other of boundary.along(a, b2)) {
        const k = crossing(a, b2, other);
        if (k > eps && k < 1 - eps) cuts.push(k);
      }
      cuts.sort((a2, b3) => a2 - b3);
      const dx = (a[1] - b2[1]) / len * 2e-3, dy = (b2[0] - a[0]) / len * 2e-3;
      for (let i = 1; i < cuts.length; i++) {
        if (cuts[i] - cuts[i - 1] < eps) continue;
        const p = mix(a, b2, cuts[i - 1]), q = mix(a, b2, cuts[i]), [x, y] = mix(p, q, 0.5);
        if (walkable([x + dx, y + dy]) === walkable([x - dx, y - dy])) continue;
        const wall = [p, q], join = joins.get(line);
        if (join && cuts[i] - cuts[i - 1] < 0.1 && (cuts[i] === 1 || cuts[i - 1] === 0)) {
          returns.set(wall, { dx: join.dx, dy: join.dy, corner: cuts[i] === 1 ? p : q });
        }
        walls.push(wall);
        split(p, q);
      }
    }
    const solid = index(walls, box);
    function slide(p, q) {
      if (clear(p, q)) return q;
      const d = gap(p, q);
      if (d < eps) return p;
      let best = p, dist = d;
      for (const line of solid.near(p, d + eps)) {
        const a = project(line, p);
        const distance = gap(p, a);
        if (distance > d + eps) continue;
        if (distance < eps && returns.has(line)) {
          const { corner, dx, dy } = returns.get(line), remaining = gap(p, corner);
          if (remaining > eps && dx * (q[0] - p[0]) + dy * (q[1] - p[1]) > 0.86 * d) {
            const target = mix(p, corner, Math.min(1, d / remaining));
            if (clear(p, target)) return target;
          }
        }
        const b2 = project(line, q);
        for (const target of [b2, a]) {
          const error = gap(q, target);
          if (error < dist - eps && gap(p, target) <= d + eps && clear(p, target)) {
            best = target;
            dist = error;
          }
        }
      }
      return best;
    }
    for (const piece of walkables) {
      if (piece.a) split(piece.a, piece.b);
      else {
        const poly = polygon(piece);
        const center = poly.reduce(([x, y], [u, v]) => [x + u / poly.length, y + v / poly.length], [0, 0]);
        for (const [a, b2] of sides(poly)) split(center, mix(a, b2, 0.5));
      }
    }
    const points = [...new Map(seeds.filter(walkable).map((p) => [p.map((x) => x.toFixed(5)).join(), p])).values()];
    const nodes = index(points, (p) => box([p])), radius = 158;
    const graph = new Map(points.map((p) => [p, []]));
    for (const p of points) for (const q of nodes.near(p, radius)) {
      if (q[0] < p[0] || q[0] === p[0] && q[1] <= p[1]) continue;
      const length = gap(p, q);
      if (length > radius || !clear(p, q)) continue;
      graph.get(p).push([q, length]);
      graph.get(q).push([p, length]);
    }
    function attach(p) {
      const list2 = [];
      for (const q of nodes.near(p, radius)) {
        const d = gap(p, q);
        if (d <= radius && clear(p, q)) list2.push([q, d]);
      }
      return list2;
    }
    function find(p, target, budget, visible) {
      if (!target || !target.every(Number.isFinite) || gap(p, target) > budget || !visible(target) || !visible(p)) return [];
      const q = destination(target);
      if (!q || gap(p, q) < 1e-3 || gap(p, q) > budget || !visible(q) || !walkable(p)) return [];
      if (clear(p, q)) return [q];
      const dist = /* @__PURE__ */ new Map([[p, 0]]), prev = /* @__PURE__ */ new Map(), open = queue(), tail = new Map(attach(q));
      open.push({ point: p, score: gap(p, q), d: 0 });
      while (open.length) {
        const { point: a, d } = open.pop();
        if (a === q) break;
        if (d > dist.get(a)) continue;
        const relax = (b2, cost) => {
          const next = d + cost;
          if (next >= (dist.get(b2) ?? Infinity) - eps || next + gap(b2, q) > budget || !visible(b2)) return;
          dist.set(b2, next);
          prev.set(b2, a);
          open.push({ point: b2, d: next, score: next + gap(b2, q) });
        };
        if (tail.has(a)) relax(q, tail.get(a));
        for (const [b2, cost] of a === p ? attach(p) : graph.get(a)) relax(b2, cost);
      }
      const legs = [];
      for (let a = q; prev.has(a); a = prev.get(a)) legs.unshift(a);
      const result = [];
      for (let i = 0; i < legs.length; ) {
        let j = legs.length - 1;
        while (j > i && !clear(result.at(-1) || p, legs[j])) j--;
        result.push(legs[j]);
        i = j + 1;
      }
      return result;
    }
    const anywhere = () => true;
    const route = (p, target, visible = anywhere) => find(p, target, 135, visible);
    const plan = (p, target) => find(p, target, Infinity, anywhere);
    return { walkable, slide, destination, clear, route, plan, graph, walls };
  }
  var eps, gap, cross, mix, sides;
  var init_navigation = __esm({
    "src/core/navigation.js"() {
      eps = 1e-7;
      gap = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
      cross = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
      mix = (a, b, t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
      sides = (poly) => poly.map((a, i) => [a, poly[(i + 1) % poly.length]]);
    }
  });

  // src/core/shade.js
  function footprint({ x, y, w, d, angle = 0, points, footprint: footprint2 }) {
    if (footprint2 || points) return footprint2 || points;
    const c = Math.cos(angle), s = Math.sin(angle);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + (u * w * c + v * d * s) / 2, y + (v * d * c - u * w * s) / 2]);
  }
  function hull(points) {
    points.sort(([a, b], [u, v]) => a - u || b - v);
    function chain() {
      const out = [];
      for (const p of points) {
        while (out.length >= 2) {
          const a = out[out.length - 2], b = out[out.length - 1];
          if ((b[0] - a[0]) * (p[1] - a[1]) > (b[1] - a[1]) * (p[0] - a[0])) break;
          out.pop();
        }
        out.push(p);
      }
      out.pop();
      return out;
    }
    const lower = chain();
    points.reverse();
    return lower.concat(chain());
  }
  function projection(c, [dx, dy], unitHeight) {
    const points = [];
    if (profiles[c.kind]) {
      for (const [radius, h] of profiles[c.kind]) {
        const k = (c.height + h * c.h) / unitHeight, a = c.x + dx * k, b = c.y + dy * k;
        if (!radius) points.push([a, b]);
        else for (const [u, v] of rings) points.push([a + u * radius * c.r, b + v * radius * c.r]);
      }
    } else {
      const top = c.height / unitHeight, base = (c.baseHeight ?? 0) / unitHeight;
      for (const [x, y] of footprint(c)) {
        points.push([x + dx * top, y + dy * top]);
        if (c.kind !== "awning" && base !== top) points.push([x + dx * base, y + dy * base]);
      }
    }
    return hull(points);
  }
  function tree2({ x, y, size: r }) {
    const list2 = [{ kind: "trunk", x, y, r: 1.18, h: 17, height: 0 }];
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI / 2 + x, radius = j === 4 ? 0 : r * 0.44;
      list2.push({
        kind: "crown",
        x: x + Math.cos(a) * radius,
        y: y + Math.sin(a) * radius,
        r: r * (j === 4 ? 0.7 : 0.64),
        h: r * 0.58,
        height: j === 4 ? 21 : 15 + j % 2 * 1.5,
        tone: j
      });
    }
    return list2;
  }
  function evaluateMover(m, t) {
    const stops2 = m.waypoints, dwell = m.pauseAtEnds || 0;
    const lengths = stops2.slice(1).map(([x, y], i) => Math.hypot(x - stops2[i][0], y - stops2[i][1]));
    const distance = lengths.reduce((a, b) => a + b, 0);
    const leg = distance / m.speed + dwell;
    const time = ((t + (m.phaseOffset || 0)) % (2 * leg) + 2 * leg) % (2 * leg);
    const back = time >= leg, d = Math.min(distance, time % leg * m.speed);
    let along = back ? distance - d : d;
    for (let i = 0; i < lengths.length; i++) {
      const len = lengths[i];
      if (along > len && i < lengths.length - 1) {
        along -= len;
        continue;
      }
      const [a, b] = stops2[i], [x, y] = stops2[i + 1];
      return {
        x: a + (x - a) * along / len,
        y: b + (y - b) * along / len,
        yaw: Math.atan2(x - a, y - b) + (back ? Math.PI : 0),
        distance: d,
        walking: d < distance
      };
    }
  }
  function moverAt(m, t) {
    const { x, y } = evaluateMover(m, t);
    return [x, y];
  }
  function shopRows(b) {
    if (b.style !== "shophouse" || b.footprint) return [];
    return (b.faces || [0, 1, 2, 3]).map((side) => {
      const angle = (b.angle || 0) + side * Math.PI / 2, c = Math.cos(angle), s = Math.sin(angle);
      const span = side % 2 ? b.d : b.w, offset = (side % 2 ? b.w : b.d) / 2;
      const x = b.x + s * offset - c * span / 2, y = b.y + c * offset + s * span / 2;
      const count2 = Math.max(1, Math.round(span / (b.bayWidth || 25))), w = span / count2;
      const seed = b.paint || 0;
      const bays = Array.from({ length: count2 }, (_, k) => {
        const u = (k + 0.5) * w;
        const depth = b.eaves ?? ((seed + k + Number(side > 1)) % 3 === 0 ? 0 : (seed + k) % 2 ? 9 : 6);
        return { u, w, depth, x: x + c * u + s * depth / 2, y: y - s * u + c * depth / 2 };
      });
      return { x, y, angle, span, bays, side };
    });
  }
  function shadeField(level, zoneAt) {
    const { sun, buildings: buildings2, movers } = level;
    const { unitHeight, startRange, durationMinutes, limit } = sun;
    if (!Number.isFinite(limit) || limit <= 0 || !Number.isInteger(durationMinutes) || durationMinutes <= 0)
      throw Error("Invalid chapter duration");
    const covers = level.covers.flatMap((c) => c.kind === "tree" ? tree2(c) : [c]);
    const rows = /* @__PURE__ */ new Map();
    for (const b of buildings2) {
      const fronts = shopRows(b);
      rows.set(b.id, fronts);
      for (const { bays, angle } of fronts) for (const { depth, w, x, y } of bays) {
        if (depth) covers.push({ kind: "awning", building: b.id, x, y, w, d: depth, angle, height: 17 });
      }
    }
    const solarMinute = (start, t) => start + durationMinutes * Math.min(1, Math.max(0, t / limit));
    const endMinute = (start) => solarMinute(start, limit);
    function solar(start, t) {
      const u = (solarMinute(start, t) - 600) / 300;
      const high = Math.max(0, Math.sin(Math.PI * u));
      return { u, high, damage: (sun.exposure ?? 0.18) + 0.06 * high };
    }
    const offsets = sun.shadowReach || [42, 23, 6], quantum = sun.quantum ?? 2;
    const light = (start, t) => {
      const k = (solarMinute(start, Math.floor(t / quantum) * quantum) - 750) / 150;
      return [-offsets[0] * Math.sin(k * 1.35), offsets[1] + offsets[2] * k * k];
    };
    const first = Math.min(startRange[0], sun.earliestMinute ?? 540);
    const last = Math.max(startRange[1], sun.latestMinute ?? 840);
    const maxK = Math.max(Math.abs(endMinute(last) - 750), Math.abs(first - 750)) / 150;
    const reachY = offsets[1] + offsets[2] * maxK ** 2;
    const bodies = [...buildings2, ...covers];
    const candidates = index(bodies, (c) => {
      const [l, t, r, b] = profiles[c.kind] ? [c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r] : box(footprint(c));
      const k = (c.height + (c.h || 0)) / unitHeight;
      return [l - k * offsets[0], t, r + k * offsets[0], b + k * reachY];
    });
    const cache = /* @__PURE__ */ new Map();
    function get(c, sun2, key) {
      let old = cache.get(c);
      if (old?.key !== key) {
        const poly = projection(c, sun2, unitHeight);
        old = { poly, key, extent: box(poly) };
        cache.set(c, old);
      }
      return old;
    }
    function shade(m, t, sun2) {
      const { x, y } = evaluateMover(m, t), k = m.height / unitHeight;
      return { x: x + sun2[0] * k, y: y + sun2[1] * k, radius: m.radius };
    }
    function exposed(start, t, x, y, zone = zoneAt([x, y])) {
      if (zone?.shadeMode === "indoor" || zone?.shadeMode === "covered") return false;
      const p = [x, y], sun2 = light(start, t), key = start * (limit + 1) + Math.floor(t / quantum);
      for (const c of candidates(p)) {
        if (profiles[c.kind]) {
          const k = c.height / unitHeight;
          if (Math.abs(x - c.x - sun2[0] * k) > c.r + Math.abs(sun2[0]) * c.h / unitHeight || Math.abs(y - c.y - sun2[1] * k) > c.r + Math.abs(sun2[1]) * c.h / unitHeight) continue;
        }
        const { poly, extent: [l, a, r, b] } = get(c, sun2, key);
        if (x >= l && x <= r && y >= a && y <= b && contains(poly, p)) return false;
      }
      for (const m of movers) {
        const s = shade(m, t, sun2);
        if ((x - s.x) ** 2 + (y - s.y) ** 2 <= s.radius ** 2 && contains(polygon(s), p)) return false;
      }
      return true;
    }
    const shadows = (start, t) => {
      const sun2 = light(start, t);
      return bodies.map((c) => projection(c, sun2, unitHeight)).concat(
        movers.map((m) => polygon(shade(m, t, sun2))),
        level.zones.filter((z) => ["covered", "indoor"].includes(z.shadeMode)).map(polygon)
      );
    };
    return { shadows, light, solar, solarMinute, endMinute, unitHeight, covers, profiles, rows, exposed, evaluateMover, moverAt };
  }
  var profiles, rings;
  var init_shade = __esm({
    "src/core/shade.js"() {
      init_navigation();
      profiles = {
        trunk: [[0, 0], [1, 0], [0.76, 1], [0, 1]],
        crown: [[0, -1], [0.71, -0.72], [1, -0.12], [0.92, 0.4], [0.59, 0.82], [0, 1]]
      };
      rings = Array.from({ length: 10 }, (_, i) => [Math.sin(i * Math.PI / 5), Math.cos(i * Math.PI / 5)]);
    }
  });

  // src/core/engine.js
  var engine_exports = {};
  __export(engine_exports, {
    createLevelEngine: () => createLevelEngine,
    parseClock: () => parseClock,
    point: () => point,
    stampCount: () => stampCount
  });
  function parseClock(value) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
    const [h, m] = value.split(":").map(Number);
    return h * 60 + m;
  }
  function regions(items) {
    const entries = items.map((def) => ({ def, shape: polygon(def) }));
    const bucket = index(entries, (p) => box(p.shape));
    return (p) => bucket(p).filter((e) => contains(e.shape, p)).map((e) => e.def);
  }
  function streetNames(level) {
    const districts = regions(level.districts.map((d) => ({ ...d, points: d.polygon })));
    const roads2 = regions(level.walkables);
    return (p) => {
      const list2 = roads2(p);
      const closest = list2.reduce((prev, r) => {
        const d2 = r.a ? gap(project([r.a, r.b], p), p) : r.kind === "passage" ? 0 : 8;
        return d2 < prev.distance ? { distance: d2, road: r } : prev;
      }, { distance: Infinity }).road;
      const d = districts(p)[0];
      return {
        name: closest?.street || d?.name || level.meta.title,
        english: closest?.english || d?.english || level.meta.title,
        district: d?.id,
        road: closest?.id
      };
    };
  }
  function hotSeconds(heat) {
    const x = Math.max(0, Math.min(60, heat) - 21);
    return (x * x * x / (3 * 39 * 39) + Math.max(0, heat - 60)) / 12;
  }
  function createLevelEngine(def, runRules = {}) {
    const level = {
      ...def,
      sun: { ...def.sun, ...runRules.sun, limit: runRules.limit ?? runRules.sun?.limit ?? def.sun.limit },
      orderMode: runRules.orderMode ?? def.orderMode,
      pickCount: runRules.pickCount ?? def.pickCount,
      stops: runRules.stops ?? def.stops,
      finaleStop: runRules.finaleStop === void 0 ? def.finaleStop : runRules.finaleStop,
      movers: [...runRules.movers ?? def.movers, ...runRules.extraMovers || []]
    };
    const { stops: candidates, finaleStop: finaleStop2, sun, orderMode } = level, { limit, startRange } = sun;
    const stops2 = finaleStop2 ? [...candidates, finaleStop2] : candidates;
    const speed = 31, idleRate = 8, sprint = 1.35;
    const validStart = (m) => Number.isInteger(m) && m >= startRange[0] && m <= startRange[1];
    const names = stops2.map((s) => s.name);
    const quota = count(level), required = stampCount(level);
    if (!["any", "pickK", "fixed"].includes(orderMode) || !Number.isInteger(quota) || quota <= 0 || quota > candidates.length || stops2.some((s) => !s.id) || new Set(stops2.map((s) => s.id)).size !== stops2.length) throw Error("Invalid chapter objectives");
    function targets(s) {
      if (s.stage >= required) return [];
      if (s.stage === quota) return [finaleStop2];
      return orderMode === "fixed" ? [candidates[s.stage]] : candidates.filter((stop) => !s.visited.includes(stop.id));
    }
    const target = (s) => targets(s).sort((a, b) => gap(point(s), point(a)) - gap(point(s), point(b)))[0];
    const lastStop = (s) => stops2.find((stop) => stop.id === s.visited.at(-1));
    const marker = (stop, stage) => orderMode !== "fixed" && stop !== finaleStop2 ? String.fromCharCode(65 + candidates.indexOf(stop)) : String(stage + 1);
    const zoneQuery = regions([...level.zones].sort((a, b) => (a.priority || 0) - (b.priority || 0)));
    const zoneAt = (p) => {
      const list2 = zoneQuery(p);
      return list2.length < 2 ? list2[0] : Object.assign({}, ...list2);
    };
    const shade = shadeField(level, zoneAt);
    const floors = level.buildings.filter((b) => !b.baseHeight).map((b) => ({ points: footprint(b) }));
    const nav = navigation({ walkables: level.walkables, obstacles: [...level.obstacles, ...floors] });
    const streetAt = streetNames(level);
    const spots = index(level.spots, radiusBox), bonus = index(level.bonusStops, radiusBox);
    const initial = (startMinute) => ({
      startMinute,
      x: level.start.x,
      y: level.start.y,
      effort: 0,
      bonusIds: [],
      used: [],
      rest: 0,
      resting: null,
      t: 0,
      sun: 0,
      heat: 0,
      burn: 0,
      meters: 0,
      stage: 0,
      visited: [],
      end: ""
    });
    const hp = (s) => 100 - (sun.walkCost ?? 7e-3) * (s.meters + s.effort) - s.burn;
    function charge(r, dt, meters, zone) {
      r.t = Math.min(limit, r.t + dt);
      r.meters += meters;
      const p = point(r);
      if (!meters) r.burn += 4e-3 * dt;
      r.lit = shade.exposed(r.startMinute, r.t, r.x, r.y, zone);
      const seconds = dt / (meters ? speed : idleRate);
      if (r.lit) {
        const heat = r.heat + 12 * seconds;
        const { damage, high } = shade.solar(r.startMinute, r.t - dt / 2);
        r.sun += dt;
        r.burn += (zone?.heatMult ?? 1) * (seconds * damage + (sun.heatCost ?? 26) * (0.8 + 0.2 * high) * (hotSeconds(heat) - hotSeconds(r.heat)));
        r.heat = Math.min(60, heat);
      } else {
        r.heat = Math.max(0, r.heat - 20 * seconds * (zone?.coolMult ?? 1));
        if (zone?.healRate) r.burn -= Math.min(100 - hp(r), dt * zone.healRate);
      }
      for (const b of bonus(p)) if (!r.bonusIds.includes(b.id) && inside(b, p)) r.bonusIds = [...r.bonusIds, b.id];
      const spot = spots(p).find((s) => inside(s, p) && r.used.filter((id) => id === s.id).length < (s.uses ?? 1));
      if (!spot || meters || r.resting !== spot.id) r.rest = 0;
      r.resting = spot && !meters ? spot.id : null;
      if (r.resting && (r.rest += dt) >= spot.dwellCost - 1e-7 && hp(r) > 0) {
        r.burn -= Math.min(spot.heal || 0, 100 - hp(r));
        if (spot.heatReset) r.heat = 0;
        r.rest = 0;
        r.used = [...r.used, spot.id];
      }
      if (hp(r) <= 0) r.end = "tired";
      else {
        const stop = targets(r).find((s) => inside(s, p));
        if (stop) {
          r.visited = [...r.visited, stop.id];
          r.stage++;
        }
        if (r.stage === required) r.end = "won";
        else if (r.t >= limit) r.end = "late";
      }
    }
    function wait(s, time) {
      if (s.end || !(time > 0)) return s;
      const r = { ...s }, zone = zoneAt(point(s));
      for (let t = time; t > 1e-8 && !r.end && s.stage === r.stage; t--) charge(r, Math.min(1, t, limit - r.t), 0, zone);
      return r;
    }
    function move(s, dx, dy, brisk = false, onStep) {
      const d = Math.hypot(dx, dy);
      if (s.end || !Number.isFinite(d) || !d) return s;
      const r = { ...s }, n = Math.ceil(d);
      const a = dx / n, b = dy / n;
      for (let i = 1; i <= n && !r.end && s.stage === r.stage; i++) {
        const [x, y] = nav.slide(point(r), [r.x + a, r.y + b]);
        let step = Math.hypot(x - r.x, y - r.y);
        if (step < 1e-8) break;
        const zone = zoneAt([x, y]), pace = (brisk ? sprint : 1) * (zone?.speedMult ?? 1);
        const dt = Math.min(limit - r.t, step / pace), scale = dt * pace / step;
        r.x += (x - r.x) * scale;
        r.y += (y - r.y) * scale;
        step *= scale;
        if (brisk) r.effort += step * 1.3;
        charge(r, dt, step, zone);
        if (onStep) onStep(r.x, r.y, step, hp(r), r.heat);
      }
      return r;
    }
    return {
      level,
      ...shade,
      ...nav,
      zoneAt,
      streetAt,
      parseClock,
      validStart,
      wait,
      idleRate,
      speed,
      sprint,
      move,
      position: point,
      point,
      initial,
      hp,
      targets,
      target,
      lastStop,
      marker,
      stops: stops2,
      names,
      quota,
      required,
      limit
    };
  }
  var point, radiusBox, inside, count, stampCount;
  var init_engine = __esm({
    "src/core/engine.js"() {
      init_navigation();
      init_shade();
      point = (target) => Array.isArray(target) ? target : [target.x, target.y];
      radiusBox = ({ x, y, radius: r }) => [x - r, y - r, x + r, y + r];
      inside = (spot, p) => gap(point(spot), p) <= spot.radius;
      count = (level) => level.orderMode === "pickK" ? level.pickCount : level.stops.length;
      stampCount = (level) => count(level) + (level.finaleStop ? 1 : 0);
    }
  });

  // src/core/book.js
  var book_exports = {};
  __export(book_exports, {
    createBook: () => createBook,
    saveKey: () => saveKey
  });
  function clean(chapter, entry, layout) {
    const fresh = layout === chapter.layoutVersion;
    const bestHp = fresh && positive(entry?.bestHp, 100) ? entry.bestHp : 0;
    const max = chapter.sun.limit;
    const bestTime = fresh && positive(entry?.bestTime, max) ? entry.bestTime : null;
    const bestByClock = {};
    if (fresh && object(entry?.bestByClock)) {
      const { minX, maxX, minY, maxY } = chapter.bounds;
      for (const [key, v] of Object.entries(entry.bestByClock)) {
        const m = parseClock(key);
        if (m === null || m < chapter.sun.startRange[0] || m > chapter.sun.startRange[1]) continue;
        if (!positive(v?.hp, 100) || !positive(v?.t, max)) continue;
        const data = bestByClock[key] = { hp: v.hp, t: v.t };
        if (Array.isArray(v.trail) && v.trail.length <= 1e3 && v.trail.every((p, i, a) => Array.isArray(p) && p.length === 4 && p.every(Number.isFinite) && p[0] >= minX && p[0] <= maxX && p[1] >= minY && p[1] <= maxY && p[2] >= 0 && p[2] <= max && (!i || p[2] >= a[i - 1][2]) && (p[3] === 1 || p[3] === 0))) data.trail = v.trail;
      }
    }
    const required = stampCount(chapter);
    const stamps = bestHp ? required : Number.isInteger(entry?.stamps) && positive(entry.stamps, required) ? entry.stamps : 0;
    return {
      stamps,
      bestHp,
      bestTime,
      bonusIds: list(entry?.bonusIds, chapter.bonusStops.map((b) => b.id)),
      medals: list(entry?.medals, medals),
      bestByClock: Object.fromEntries(Object.entries(bestByClock).slice(-12))
    };
  }
  function merge(a, b) {
    const clocks = { ...a.bestByClock };
    for (const [key, data] of Object.entries(b.bestByClock)) {
      const previous = clocks[key];
      delete clocks[key];
      clocks[key] = previous?.hp > data.hp ? previous : data;
    }
    return {
      stamps: Math.max(a.stamps, b.stamps),
      bestHp: Math.max(a.bestHp, b.bestHp),
      bestTime: a.bestTime && b.bestTime ? Math.min(a.bestTime, b.bestTime) : a.bestTime || b.bestTime,
      bonusIds: union(a.bonusIds, b.bonusIds),
      medals: union(a.medals, b.medals),
      bestByClock: Object.fromEntries(Object.entries(clocks).slice(-12))
    };
  }
  function createBook(registry, storage, onTemporary = () => {
  }) {
    const chapters2 = new Map(registry.filter((c) => c.status === "playable").map((c) => [c.id, c]));
    let book = empty(), notify = false;
    function read() {
      let raw;
      try {
        raw = storage.getItem(saveKey);
      } catch {
        return;
      }
      if (raw == null) {
        const id = "ch01-chinatown", level = chapters2.get(id);
        if (!level || book.chapters[id]) return;
        let legacy;
        try {
          legacy = Number(storage.getItem("in-shadow:v3:sg"));
        } catch {
          return;
        }
        if (!positive(legacy, 100)) return;
        book.selectedChapter = id;
        book.chapters[id] = { layoutVersion: 1, unlocked: true, modes: { tourist: clean(level, { stamps: stampCount(level) }, 1) } };
        write();
        return;
      }
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        return;
      }
      if (data?.version !== 4 || !object(data.chapters)) return;
      if (chapters2.has(data.selectedChapter)) book.selectedChapter = data.selectedChapter;
      for (const [id, c] of chapters2) {
        const src = data.chapters[id];
        if (!object(src)) continue;
        const record2 = book.chapters[id] ??= { modes: {} };
        record2.unlocked = !!record2.unlocked || src.unlocked === true || !c.meta.unlock;
        record2.layoutVersion = c.layoutVersion;
        if (object(src.modes)) for (const [mode, item] of Object.entries(src.modes)) {
          if (!sameMode(mode)) continue;
          const next = clean(c, item, src.layoutVersion);
          record2.modes[mode] = record2.modes[mode] ? merge(record2.modes[mode], next) : next;
        }
      }
    }
    function write() {
      let data = book;
      for (let level = 0; level < 3; level++) {
        if (level) {
          data = JSON.parse(JSON.stringify(book));
          for (const c of Object.values(data.chapters)) for (const result of Object.values(c.modes)) {
            result.bestByClock = Object.fromEntries(Object.entries(result.bestByClock).slice(-4));
            if (level === 2) for (const best of Object.values(result.bestByClock)) delete best.trail;
          }
        }
        try {
          storage.setItem(saveKey, JSON.stringify(data));
          notify = false;
          return true;
        } catch (error) {
          if (error?.name !== "QuotaExceededError") break;
        }
      }
      if (!notify) onTemporary();
      notify = true;
      return false;
    }
    function progress(id, mode) {
      const c = chapters2.get(id);
      if (!c || !sameMode(mode)) throw Error("Unknown chapter or mode");
      const entry = book.chapters[id];
      return { ...entry?.modes[mode] ?? clean(c), unlocked: !!entry?.unlocked || !c.meta.unlock };
    }
    function record(id, mode, game, state, trail) {
      if (game.level.id !== id) throw Error("Wrong journal chapter");
      read();
      const { unlocked, ...entry } = progress(id, mode);
      entry.bonusIds = union(entry.bonusIds, state.bonusIds);
      entry.stamps = Math.max(entry.stamps, state.stage);
      if (state.end === "won" && state.stage === game.required) {
        const hp = game.hp(state);
        entry.bestHp = Math.max(entry.bestHp, hp);
        entry.bestTime = Math.min(entry.bestTime ?? Infinity, state.t);
        const key = clock(state.startMinute), byClock = entry.bestByClock;
        let best = byClock[key];
        if (!best || hp > best.hp) {
          const frames = [];
          let elapsed = 0;
          const stride = Math.max(1, Math.ceil(trail.length / 800));
          for (const [i, p] of trail.entries()) {
            elapsed += p.duration;
            if (i % stride === 0 || i === trail.length - 1) frames.push([Math.round(p.x), Math.round(p.y), Math.round(elapsed), Number(p.lit)]);
          }
          best = { hp, t: state.t, trail: frames };
        }
        delete byClock[key];
        byClock[key] = best;
        entry.bestByClock = Object.fromEntries(Object.entries(byClock).slice(-12));
        entry.medals = union(entry.medals, ["postcard", ...state.sun / state.t < 0.27 ? ["shade-walker"] : [], ...state.used.length ? ["tea-break"] : []]);
      }
      book.selectedChapter = id;
      const layoutVersion = game.level.layoutVersion;
      book.chapters[id] = { layoutVersion, unlocked, modes: { ...book.chapters[id]?.modes, [mode]: clean(game.level, entry, layoutVersion) } };
      if (mode === "tourist") for (const c of chapters2.values()) {
        const lock = c.meta.unlock;
        if (lock?.chapterId === id && entry.stamps >= lock.minStamps) {
          const target = book.chapters[c.id] ??= { layoutVersion: c.layoutVersion, modes: {} };
          target.unlocked = true;
        }
      }
      return write();
    }
    read();
    return { progress, record, refresh: read };
  }
  var saveKey, positive, union, object, list, sameMode, clock, empty, medals;
  var init_book = __esm({
    "src/core/book.js"() {
      init_engine();
      saveKey = "in-shadow:save:v4";
      positive = (n, max) => Number.isFinite(n) && n > 0 && n <= max;
      union = (a, b) => [.../* @__PURE__ */ new Set([...a, ...b])];
      object = (x) => x && typeof x === "object" && !Array.isArray(x);
      list = (v, keys) => Array.isArray(v) ? [...new Set(v.filter((id) => keys.includes(id)))] : [];
      sameMode = (id) => typeof id === "string" && /^[a-z][a-z0-9-]{0,31}$/.test(id) && !["constructor", "prototype"].includes(id);
      clock = (m) => [Math.floor(m / 60), m % 60].map((n) => String(n).padStart(2, "0")).join(":");
      empty = () => ({ version: 4, selectedChapter: null, chapters: {} });
      medals = ["shade-walker", "tea-break", "postcard"];
    }
  });

  // src/game.cjs
  var require_game = __commonJS({
    "src/game.cjs"(exports, module) {
      var { chapters: chapters2 } = (init_registry(), __toCommonJS(registry_exports));
      var { createLevelEngine: createLevelEngine2, parseClock: parseClock2, stampCount: stampCount2 } = (init_engine(), __toCommonJS(engine_exports));
      function createSession(registry = chapters2) {
        const games = /* @__PURE__ */ new Map();
        let current = null, generation = 0;
        const find = (id) => registry.find((c) => c.id === id);
        const unlocked = (chapter, progress, debug = false) => {
          if (!chapter || chapter.status !== "playable") return false;
          const lock = chapter.meta.unlock;
          return !lock || debug || progress(chapter.id, "tourist").unlocked || progress(lock.chapterId, "tourist").stamps >= lock.minStamps;
        };
        function prepare(chapter) {
          if (!games.has(chapter.id)) games.set(chapter.id, createLevelEngine2(chapter));
          return games.get(chapter.id);
        }
        async function enter(chapter, renderer) {
          const ticket = ++generation;
          if (!chapter || chapter.status !== "playable") throw Error("Chapter unavailable");
          const game = prepare(chapter);
          const loaded = await renderer.loadChapter(game);
          if (ticket !== generation || !loaded) return null;
          current = game;
          return current;
        }
        function cancel(renderer) {
          generation++;
          renderer?.cancelLoading();
        }
        return { get current() {
          return current;
        }, chapters: registry, find, enter, cancel, unlocked };
      }
      var { createBook: createBook2 } = (init_book(), __toCommonJS(book_exports));
      module.exports = { chapters: chapters2, createSession, createLevelEngine: createLevelEngine2, createBook: createBook2, parseClock: parseClock2, stampCount: stampCount2 };
    }
  });
  return require_game();
})();
if(typeof module!=='undefined')module.exports=Chapters
