// Snapshot from the public menu. Names, photos and category assignments mirror the source.
const products = {
  "5": {
    "name": "خلية روشيه",
    "photo": "assets/p5.webp",
    "thumb": "assets/t5.webp",
    "category": "الخلية"
  },
  "6": {
    "name": "نوتيلا",
    "photo": "assets/p6.webp",
    "thumb": "assets/t6.webp",
    "category": "الصوصات"
  },
  "7": {
    "name": "دبس التمر",
    "photo": "assets/p7.webp",
    "thumb": "assets/t7.webp",
    "category": "الصوصات"
  },
  "8": {
    "name": "عسل",
    "photo": "assets/p8.webp",
    "thumb": "assets/t8.webp",
    "category": "الصوصات"
  },
  "9": {
    "name": "صوص الحليب المحموس",
    "photo": "assets/p9.webp",
    "thumb": "assets/t9.webp",
    "category": "الصوصات"
  },
  "10": {
    "name": "كراميل",
    "photo": "assets/p10.webp",
    "thumb": "assets/t10.webp",
    "category": "الصوصات"
  },
  "11": {
    "name": "حليب مكثف",
    "photo": "assets/p11.webp",
    "thumb": "assets/t11.webp",
    "category": "الصوصات"
  },
  "12": {
    "name": "شيرة",
    "photo": "assets/p12.webp",
    "thumb": "assets/t12.webp",
    "category": "الصوصات"
  },
  "13": {
    "name": "خلية كلاسيك",
    "photo": "assets/p13.webp",
    "thumb": "assets/t13.webp",
    "category": "الخلية"
  },
  "14": {
    "name": "خلية الحبة الكاملة كلاسيك",
    "photo": "assets/p14.webp",
    "thumb": "assets/t14.webp",
    "category": "الخلية"
  },
  "15": {
    "name": "خلية نوتيلا زعتر",
    "photo": "assets/p15.webp",
    "thumb": "assets/t15.webp",
    "category": "الخلية"
  },
  "16": {
    "name": "شاي تركي",
    "photo": "assets/p16.webp",
    "thumb": "assets/t16.webp",
    "category": "المشروبات"
  },
  "17": {
    "name": "ايس تي خوخ",
    "photo": "assets/p17.webp",
    "thumb": "assets/t17.webp",
    "category": "المشروبات"
  },
  "18": {
    "name": "قهوة اليوم الحار",
    "photo": "assets/p18.webp",
    "thumb": "assets/t18.webp",
    "category": "المشروبات"
  },
  "19": {
    "name": "قهوة اليوم بارد",
    "photo": "assets/p19.webp",
    "thumb": "assets/t19.webp",
    "category": "المشروبات"
  },
  "20": {
    "name": "القهوة السعودية",
    "photo": "assets/p20.webp",
    "thumb": "assets/t20.webp",
    "category": "المشروبات"
  },
  "21": {
    "name": "آيس كركديه",
    "photo": "assets/p21.webp",
    "thumb": "assets/t21.webp",
    "category": "المشروبات"
  },
  "22": {
    "name": "القهوة الأمريكية",
    "photo": "assets/p22.webp",
    "thumb": "assets/t22.webp",
    "category": "المشروبات"
  },
  "23": {
    "name": "تشيز كيك فراولة",
    "photo": "assets/p23.webp",
    "thumb": "assets/t23.webp",
    "category": "حلا"
  },
  "24": {
    "name": "بسبوسة حليب محموس",
    "photo": "assets/p24.webp",
    "thumb": "assets/t24.webp",
    "category": "حلا"
  },
  "25": {
    "name": "مثلثات الخلية",
    "photo": "assets/p25.webp",
    "thumb": "assets/t25.webp",
    "category": "الخلية"
  },
  "26": {
    "name": "كب بايتس 12 قطعة",
    "photo": "assets/p26.webp",
    "thumb": "assets/t26.webp",
    "category": "كب بايتس"
  },
  "27": {
    "name": "بودنق التمر",
    "photo": "assets/p27.webp",
    "thumb": "assets/t27.webp",
    "category": "حلا"
  },
  "28": {
    "name": "كرواسون السميد",
    "photo": "assets/p28.webp",
    "thumb": "assets/t28.webp",
    "category": "حلا"
  },
  "29": {
    "name": "خلية ميكس صوصات",
    "photo": "assets/p29.webp",
    "thumb": "assets/t29.webp",
    "category": "الخلية"
  },
  "30": {
    "name": "خلية حليب محموس",
    "photo": "assets/p30.webp",
    "thumb": "assets/t30.webp",
    "category": "الخلية"
  },
  "31": {
    "name": "خلية سجنتشر بنز",
    "photo": "assets/p31.webp",
    "thumb": "assets/t31.webp",
    "category": "الخلية"
  },
  "32": {
    "name": "خلية كرامبل كراميل",
    "photo": "assets/p32.webp",
    "thumb": "assets/t32.webp",
    "category": "الخلية"
  },
  "33": {
    "name": "خلية سينابون",
    "photo": "assets/p33.webp",
    "thumb": "assets/t33.webp",
    "category": "الخلية"
  },
  "34": {
    "name": "خلية الحبة الكاملة نوتيلا زعتر",
    "photo": "assets/p34.webp",
    "thumb": "assets/t34.webp",
    "category": "الخلية"
  }
};
const cats = {
  "جديدنا": [
    5,
    14,
    34
  ],
  "الخلية": [
    5,
    13,
    14,
    15,
    25,
    29,
    30,
    31,
    32,
    33,
    34
  ],
  "حلا": [
    23,
    24,
    27,
    28
  ],
  "كب بايتس": [
    26
  ],
  "المشروبات": [
    16,
    17,
    18,
    19,
    20,
    21,
    22
  ],
  "الصوصات": [
    6,
    7,
    8,
    9,
    10,
    11,
    12
  ]
};
const all = [
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34
];
const regions = {
  "السعودية": {
    "الغربية": "https://khaliatkhalid.com/west/",
    "الوسطى": "https://khaliatkhalid.com/middle/",
    "الشرقية": "https://khaliatkhalid.com/east/",
    "الجنوبية": "https://khaliatkhalid.com/south/",
    "الشمالية": "https://khaliatkhalid.com/north/"
  },
  "الكويت": {
    "كل فروع الكويت": "https://khaliatkhalid.com/kuwait/"
  },
  "قطر": {
    "كل فروع قطر": "https://khaliatkhalid.com/qatar/"
  }
};
const links = {
  "تواصل معنا": "https://khaliatkhalid.com/%d8%aa%d9%88%d8%a7%d8%b5%d9%84-%d9%85%d8%b9%d9%86%d8%a7/",
  "الامتياز التجاري": "https://docs.google.com/forms/d/e/1FAIpQLSe51imf4Ta8hIYOd7vebPDkQ5jB-g3xJe-agoJFI0OkcdHusg/viewform?vc=0&c=0&w=1&flr=0&pli=1",
  "الشروط والأحكام": "https://khaliatkhalid.com/%d8%a7%d9%84%d8%b4%d8%b1%d9%88%d8%b7-%d9%88%d8%a7%d9%84%d8%a3%d8%ad%d9%83%d8%a7%d9%85/",
  "سياسة الخصوصية": "https://khaliatkhalid.com/%d8%b3%d9%8a%d8%a7%d8%b3%d8%a9-%d8%a7%d9%84%d8%ae%d8%b5%d9%88%d8%b5%d9%8a%d8%a9/",
  "إنستغرام": "https://www.instagram.com/khaliatkh.sa"
};
const icon = {
  "ShoppingBag": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 10a4 4 0 0 1-8 0\"/><path d=\"M3.103 6.034h17.794\"/><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"/></svg>",
  "ArrowDownLeft": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 7 7 17\"/><path d=\"M17 17H7V7\"/></svg>",
  "ArrowUpLeft": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 17V7h10\"/><path d=\"M17 17 7 7\"/></svg>",
  "Play": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/></svg>",
  "Pause": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/></svg>",
  "ArrowLeft": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></svg>",
  "ArrowUp": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/></svg>",
  "ArrowDown": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg>",
  "Plus": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/></svg>",
  "Minus": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg>",
  "X": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>",
  "Menu": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/></svg>",
  "Check": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>",
  "ChevronDown": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg>",
  "Search": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/></svg>",
  "MapPin": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>",
  "Copy": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/></svg>",
  "RotateCcw": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/></svg>"
};