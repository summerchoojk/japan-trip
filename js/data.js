/* Trip content. Edit the text here; the page reads it as is. */
window.TRIP={
 "title": "Japan",
 "jp": "日本",
 "start": "2027-01-23",
 "end": "2027-02-06",
 "areas": {
  "osaka": {
   "name": "Osaka",
   "jp": "大阪",
   "color": "#d8432b",
   "lat": 34.69,
   "lng": 135.5,
   "lo": 3,
   "hi": 9
  },
  "kobe": {
   "name": "Kobe",
   "jp": "神戸",
   "color": "#b7791f",
   "lat": 34.69,
   "lng": 135.19,
   "lo": 3,
   "hi": 9
  },
  "kyoto": {
   "name": "Kyoto",
   "jp": "京都",
   "color": "#8a3ffc",
   "lat": 35.01,
   "lng": 135.76,
   "lo": 1,
   "hi": 9
  },
  "fuji": {
   "name": "Mt Fuji",
   "jp": "富士山",
   "color": "#2563c9",
   "lat": 35.5,
   "lng": 138.77,
   "lo": -6,
   "hi": 6
  },
  "hakone": {
   "name": "Hakone",
   "jp": "箱根",
   "color": "#137a4b",
   "lat": 35.23,
   "lng": 139.03,
   "lo": null,
   "hi": null
  },
  "tokyo": {
   "name": "Tokyo",
   "jp": "東京",
   "color": "#c2255c",
   "lat": 35.68,
   "lng": 139.76,
   "lo": 2,
   "hi": 11
  }
 },
 "days": [
  {
   "iso": "2027-01-23",
   "area": "osaka",
   "title": "Fly in, castle and neon",
   "photo": "dotonbori",
   "intro": "Land at Kansai Airport, drop the bags, then ease into Osaka. The plan has no arrival time, so today shows an order, not clock times.",
   "sleep": {
    "name": "Osaka (not named in the plan)",
    "note": "The plan heads to Shin-Imamiya Station first, so the stay may be near there. Save the address under Bookings, My private details."
   },
   "notes": [
    {
     "h": "Rail pass",
     "p": "The JR Kansai Mini Pass is ¥3,000 for 3 days in a row. Sat, Sun and Mon cover the airport, Uji, Nara and Kobe. Buy it before you leave Singapore; it lives on your phone and needs internet at the gates."
    },
    {
     "h": "Late landing?",
     "p": "If you land after about 2pm, skip going up the castle tower. The park and the outside view are free."
    }
   ],
   "stops": [
    {
     "id": "d1-changi",
     "name": "Singapore Changi Airport",
     "slot": "Fly out",
     "note": "Add your flight number and time under Bookings.",
     "lat": 1.3586,
     "lng": 103.98994,
     "num": false
    },
    {
     "id": "d1-kix",
     "name": "Kansai International Airport",
     "jp": "関西国際空港",
     "slot": "On landing",
     "note": "Immigration, bags and customs. Have your Visit Japan Web QR code ready.",
     "lat": 34.432,
     "lng": 135.2366,
     "leg": {
      "mode": "flight",
      "text": "Flight from Singapore"
     },
     "photo": "kix",
     "links": [
      {
       "t": "Kansai Mini Pass on Klook (from the plan)",
       "u": "https://www.klook.com/en-SG/activity/18356-jr-kansai-mini-pass/"
      },
      {
       "t": "Pass rules (JR West)",
       "u": "https://www.westjr.co.jp/global/en/ticket/westqr/kansaimini/"
      }
     ]
    },
    {
     "id": "d1-imamiya",
     "name": "Shin-Imamiya Station",
     "jp": "新今宮駅",
     "slot": "Then",
     "note": "Drop the bags before sightseeing.",
     "lat": 34.65019,
     "lng": 135.50073,
     "leg": {
      "mode": "train",
      "text": "JR Kanku Rapid, about 50 min. Covered by the pass; the Nankai and Haruka trains are not"
     }
    },
    {
     "id": "d1-castle",
     "name": "Osaka Castle",
     "jp": "大阪城天守閣",
     "slot": "Afternoon",
     "note": "Museum tower with a city view from the top. You can buy the ticket online or at the door.",
     "fee": "¥1,200, park free",
     "hours": "9:00 to 18:00, last entry 17:30",
     "lat": 34.68726,
     "lng": 135.52585,
     "leg": {
      "mode": "train",
      "text": "JR Loop Line to Osakajokoen or Morinomiya"
     },
     "photo": "osakacastle"
    },
    {
     "id": "d1-dotonbori",
     "name": "Dotonbori",
     "jp": "道頓堀",
     "slot": "Evening",
     "note": "Canal, giant signs and street food. Hanamaruken ramen is the idea in the plan.",
     "fee": "Free",
     "lat": 34.66872,
     "lng": 135.5013,
     "leg": {
      "mode": "train",
      "text": "Subway to Namba. Not covered by the JR pass"
     },
     "photo": "dotonbori",
     "tags": [
      "Best at night"
     ]
    },
    {
     "id": "d1-uniqlo",
     "name": "UNIQLO Shinsaibashi-suji",
     "jp": "ユニクロ 心斎橋筋店",
     "slot": "Evening",
     "note": "Good for heat-tech layers before the colder days near Mt Fuji.",
     "hours": "11:00 to 21:00",
     "lat": 34.67125,
     "lng": 135.50159,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 5 min"
     },
     "photo": "shinsaibashi"
    },
    {
     "id": "d1-takashimaya",
     "name": "Osaka Takashimaya",
     "jp": "大阪タカシマヤ",
     "slot": "Before 8pm",
     "note": "Department store with a food hall in the basement.",
     "hours": "10:00 to 20:00",
     "lat": 34.66461,
     "lng": 135.50126,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 10 to 15 min"
     },
     "warn": "It shuts at 20:00, earlier than Uniqlo. If you are short on time, come here first."
    }
   ]
  },
  {
   "iso": "2027-01-24",
   "area": "osaka",
   "title": "Uji temples and Nara deer",
   "photo": "narapark",
   "intro": "Matcha country in the morning, bowing deer in the afternoon. An early start makes this one work.",
   "sleep": {
    "name": "Osaka (not named in the plan)"
   },
   "notes": [
    {
     "h": "Use JR Nara Station",
     "p": "The plan says Kintetsu-Nara, but the train from JR Uji goes to JR Nara and that is the one on your pass. From JR Nara, take the loop bus for about 7 minutes or walk about 20 minutes to the park."
    },
    {
     "h": "Deer",
     "p": "Buy the special crackers only. Put away paper and food first: they will eat maps and tickets."
    }
   ],
   "stops": [
    {
     "id": "d2-uji",
     "name": "Uji Station (JR)",
     "jp": "宇治駅",
     "t": "08:45",
     "note": "Leave Osaka by about 7:30.",
     "lat": 34.8904,
     "lng": 135.8007,
     "leg": {
      "mode": "train",
      "text": "JR via Kyoto, about 50 min plus the change"
     }
    },
    {
     "id": "d2-byodoin",
     "name": "Byodo-in Temple",
     "jp": "平等院",
     "t": "09:00",
     "note": "The temple on the 10 yen coin. Phoenix Hall tickets are sold on the day, with small groups every 20 minutes from 9:30.",
     "fee": "¥700, plus ¥300 for Phoenix Hall",
     "hours": "8:45 to 17:30, last entry 17:15",
     "lat": 34.88929,
     "lng": 135.80768,
     "leg": {
      "mode": "walk",
      "text": "Walk, 10 to 15 min"
     },
     "photo": "byodoin"
    },
    {
     "id": "d2-park",
     "name": "Uji Park",
     "jp": "宇治公園",
     "t": "10:30",
     "note": "Small islands and bridges on the Uji River.",
     "fee": "Free",
     "lat": 34.88842,
     "lng": 135.80883,
     "leg": {
      "mode": "walk",
      "text": "Walk, 5 min"
     }
    },
    {
     "id": "d2-omotesando",
     "name": "Byodo-in Omotesando",
     "jp": "平等院表参道",
     "t": "10:50",
     "note": "Street of tea shops. Try matcha ice cream or fresh tea.",
     "lat": 34.89171,
     "lng": 135.80601,
     "leg": {
      "mode": "walk",
      "text": "Walk, 5 min"
     },
     "photo": "uji"
    },
    {
     "id": "d2-narastn",
     "name": "Nara Station",
     "jp": "奈良駅",
     "t": "12:30",
     "note": "The plan says Kintetsu-Nara, but your JR train stops at JR Nara, so this shows JR Nara.",
     "lat": 34.6807,
     "lng": 135.819,
     "leg": {
      "mode": "train",
      "text": "JR Nara Line to JR Nara, 27 to 41 min"
     },
     "warn": "Get off at JR Nara to stay on the JR pass."
    },
    {
     "id": "d2-deer",
     "name": "Nara Park",
     "jp": "奈良公園",
     "t": "13:00",
     "note": "Hundreds of tame deer wander the park.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 34.68505,
     "lng": 135.84301,
     "leg": {
      "mode": "bus",
      "text": "Loop bus about 7 min, or walk about 20 min"
     },
     "photo": "narapark"
    },
    {
     "id": "d2-todaiji",
     "name": "Todai-ji",
     "jp": "東大寺",
     "t": "13:45",
     "note": "A huge wooden hall with a bronze Buddha about 15 metres tall. Bring cash.",
     "fee": "¥800 for each hall or the museum. Great Buddha Hall plus museum ¥1,200",
     "hours": "8:00 to 17:00 in winter",
     "lat": 34.68899,
     "lng": 135.83982,
     "leg": {
      "mode": "walk",
      "text": "Walk through the park, 10 min"
     },
     "photo": "todaiji",
     "tags": [
      "Cash only"
     ]
    },
    {
     "id": "d2-kasuga",
     "name": "Kasugataisha Shrine",
     "jp": "春日大社",
     "t": "15:00",
     "note": "A red shrine reached by a forest path of stone lanterns.",
     "fee": "Free. ¥700 each for the inner area, museum or Manyo garden",
     "hours": "7:00 to 17:00, inner area 9:00 to 16:00",
     "lat": 34.68155,
     "lng": 135.84847,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 20 min"
     },
     "photo": "kasuga",
     "warn": "The paid inner area stops at 16:00."
    },
    {
     "id": "d2-osaka",
     "name": "Osaka Station",
     "jp": "大阪駅",
     "t": "18:00",
     "note": "Shops and dinner in the station buildings.",
     "lat": 34.70249,
     "lng": 135.49595,
     "leg": {
      "mode": "train",
      "text": "JR Yamatoji Rapid from JR Nara, about 45 min"
     },
     "photo": "osakastation"
    }
   ]
  },
  {
   "iso": "2027-01-25",
   "area": "kobe",
   "title": "Kobe: mountain, beef and harbour",
   "photo": "harborland",
   "intro": "Up Mt Rokko, back down for Kobe beef, then the harbour at sunset. Lunch only works if you start early.",
   "sleep": {
    "name": "Osaka (not named in the plan)"
   },
   "notes": [
    {
     "h": "Lunch deadline",
     "p": "Steakland serves lunch 11:00 to 14:00, then reopens at 17:00. Start down from Rokko by about 11:30, or eat there at dinner instead."
    },
    {
     "h": "Skip the ropeway ticket",
     "p": "The Nunobiki ropeway and herb gardens are closed 22 Jan to 19 Feb 2027 for inspection. The waterfall is still a free walk from Shin-Kobe Station."
    }
   ],
   "stops": [
    {
     "id": "d3-kobe",
     "name": "Kobe Station",
     "jp": "神戸駅",
     "t": "08:00",
     "note": "For Mt Rokko it is quicker to get off earlier, at Rokkomichi.",
     "lat": 34.67952,
     "lng": 135.17825,
     "leg": {
      "mode": "train",
      "text": "JR from Osaka, 25 to 30 min"
     },
     "warn": "Kobe Station is past Rokko. Going straight to Rokkomichi saves doubling back."
    },
    {
     "id": "d3-rokko",
     "name": "Mount Rokko",
     "jp": "六甲山",
     "t": "09:30",
     "note": "Views over Kobe and the bay. You need tickets for the cable car and mountain bus. Suica and ICOCA cards do not work, so carry some cash.",
     "fee": "Cable car ¥1,550 return",
     "hours": "Cable car 7:10 to 21:10",
     "lat": 34.77802,
     "lng": 135.26372,
     "leg": {
      "mode": "train",
      "text": "JR Rokkomichi, bus 16, cable car, then mountain bus"
     },
     "photo": "rokko",
     "warn": "Wind and snow can stop the cable car. The Tenrandai lookout is reported closed until July 2027."
    },
    {
     "id": "d3-steak",
     "name": "Steakland Kobe-kan",
     "jp": "ステーキランド神戸館",
     "t": "12:45",
     "note": "Kobe beef cooked in front of you. Lunch sets are the good-value choice.",
     "hours": "11:00 to 14:00, then 17:00 to 21:30",
     "lat": 34.693,
     "lng": 135.19174,
     "leg": {
      "mode": "train",
      "text": "Cable car and bus down, then JR to Sannomiya"
     },
     "photo": "kobebeef"
    },
    {
     "id": "d3-ikuta",
     "name": "Ikuta Shrine",
     "jp": "生田神社",
     "t": "14:00",
     "note": "One of Japan's oldest shrines, in the middle of the city.",
     "fee": "Free",
     "hours": "7:00 to about 17:00",
     "lat": 34.69472,
     "lng": 135.19072,
     "leg": {
      "mode": "walk",
      "text": "Walk, 3 min"
     },
     "photo": "ikuta"
    },
    {
     "id": "d3-nankinmachi",
     "name": "Nankinmachi",
     "jp": "南京町",
     "t": "14:45",
     "note": "Kobe's Chinatown, good for steamed pork buns. The Lunar New Year festival is in February, after you leave.",
     "fee": "Free",
     "lat": 34.68821,
     "lng": 135.18811,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 15 min"
     },
     "photo": "nankinmachi"
    },
    {
     "id": "d3-harborland",
     "name": "Kobe Harborland",
     "jp": "神戸ハーバーランド",
     "t": "16:30",
     "note": "Harbour walk, sunset and the Mosaic Ferris wheel.",
     "fee": "Wheel about ¥800",
     "hours": "Shops 10:00 to 21:00",
     "lat": 34.68007,
     "lng": 135.18351,
     "leg": {
      "mode": "walk",
      "text": "Walk, 15 to 20 min"
     },
     "photo": "harborland",
     "tags": [
      "Sunset spot"
     ]
    },
    {
     "id": "d3-nunobiki",
     "name": "Nunobiki Falls",
     "jp": "布引の滝",
     "slot": "In daylight",
     "optional": true,
     "note": "Last in the plan, but it would be dark by then. Fit it in before Harborland, or skip it.",
     "fee": "Free on foot",
     "lat": 34.70808,
     "lng": 135.19426,
     "leg": {
      "mode": "walk",
      "from": "新神戸駅",
      "text": "About 15 min uphill from Shin-Kobe Station"
     },
     "warn": "Do not buy the ropeway and herb garden ticket: closed on this date."
    }
   ]
  },
  {
   "iso": "2027-01-26",
   "area": "osaka",
   "title": "Universal Studios Japan",
   "photo": "usj",
   "intro": "A full park day. It is open 9:00 to 20:00.",
   "sleep": {
    "name": "Osaka, last night",
    "note": "Pack tonight. You check out tomorrow morning."
   },
   "notes": [
    {
     "h": "Super Nintendo World",
     "p": "You may need a timed-entry ticket. Get it free in the official USJ app once you are inside the park, as early as you can. Some Express Passes include it."
    },
    {
     "h": "Closed on 26 Jan",
     "p": "Hollywood Dream (including Backdrop), The Flying Snoopy, Sesame Street 4-D and Shrek 4-D."
    }
   ],
   "stops": [
    {
     "id": "d4-usj",
     "name": "Universal Studios Japan",
     "jp": "ユニバーサル・スタジオ・ジャパン",
     "t": "08:30",
     "fixed": true,
     "note": "Be at the gates by 8:30. They sometimes open before the posted time.",
     "fee": "From about ¥8,400, price depends on the date",
     "hours": "9:00 to 20:00",
     "lat": 34.66568,
     "lng": 135.43232,
     "leg": {
      "mode": "train",
      "text": "JR to Universal City, about 15 to 20 min. The 3-day pass has ended"
     },
     "photo": "usj",
     "tags": [
      "Book ahead"
     ],
     "links": [
      {
       "t": "Park hours",
       "u": "https://www.usj.co.jp/web/en/us/park-guide/schedule/park-hour"
      },
      {
       "t": "Ride closures",
       "u": "https://www.usj.co.jp/web/en/us/park-guide/schedule/attraction-closure"
      }
     ]
    }
   ]
  },
  {
   "iso": "2027-01-27",
   "area": "kyoto",
   "title": "Kyoto: red gates and old lanes",
   "photo": "fushimi",
   "intro": "Move to Kyoto, then a long day on foot from the red gates to the lantern-lit streets of Gion.",
   "sleep": {
    "name": "Not in the plan yet",
    "note": "You need a bed in Kyoto tonight and tomorrow. Near Kyoto Station is easiest for the 07:51 train on Friday."
   },
   "notes": [
    {
     "h": "Less walking",
     "p": "Try Fushimi Inari, Kiyomizu-dera, Sannenzaka, Yasaka, Gion, Kennin-ji, then Nishiki. You lose the sunset at Kiyomizu-dera. Kennin-ji's last entry is 16:30."
    },
    {
     "h": "Getting around",
     "p": "Kyoto does have two subway lines, but most sights here need the bus, the train or your feet."
    }
   ],
   "stops": [
    {
     "id": "d5-checkout",
     "noMaps": true,
     "name": "Check out of the Osaka stay",
     "slot": "Morning",
     "num": false,
     "note": "Leave by about 8:00.",
     "lat": 34.65019,
     "lng": 135.50073
    },
    {
     "id": "d5-kyoto",
     "name": "Kyoto Station",
     "jp": "京都駅",
     "t": "09:00",
     "note": "Leave the big bags at your Kyoto stay or in a station locker.",
     "lat": 34.98585,
     "lng": 135.75877,
     "leg": {
      "mode": "train",
      "text": "JR special rapid from Osaka Station, about 30 min, ¥580"
     },
     "photo": "kyotostation"
    },
    {
     "id": "d5-inari",
     "name": "Fushimi Inari Taisha",
     "jp": "伏見稲荷大社",
     "t": "09:45",
     "note": "Thousands of red gates up the hill. The halfway viewpoint is 30 to 45 minutes up; the full loop takes 2 to 3 hours.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 34.96769,
     "lng": 135.77919,
     "leg": {
      "mode": "train",
      "text": "JR Nara Line to Inari, 5 min, ¥150"
     },
     "photo": "fushimi",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d5-nishiki",
     "name": "Nishiki Market",
     "jp": "錦市場",
     "t": "12:30",
     "note": "Narrow covered food market. Eat at the stall, not while walking.",
     "hours": "About 10:00 to 18:00, shops vary",
     "lat": 35.00503,
     "lng": 135.76472,
     "leg": {
      "mode": "train",
      "text": "Keihan train to Gion-Shijo, then walk"
     },
     "photo": "nishiki",
     "warn": "Today is a Wednesday, when many of the shops close."
    },
    {
     "id": "d5-sannenzaka",
     "name": "Sannenzaka",
     "jp": "産寧坂",
     "t": "14:00",
     "note": "Stone steps lined with old wooden shops.",
     "fee": "Free",
     "lat": 34.99666,
     "lng": 135.78101,
     "leg": {
      "mode": "walk",
      "text": "Walk or bus, 25 to 35 min"
     },
     "photo": "sannenzaka",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d5-kenninji",
     "name": "Kennin-ji Temple",
     "jp": "建仁寺",
     "t": "14:45",
     "optional": true,
     "note": "Zen gardens and a huge twin-dragon ceiling. The plan says skip it if you are rushed.",
     "fee": "¥1,000",
     "hours": "10:00 to 17:00, last entry 16:30",
     "lat": 35.00004,
     "lng": 135.77356,
     "leg": {
      "mode": "walk",
      "text": "Walk, 12 min"
     },
     "photo": "kenninji"
    },
    {
     "id": "d5-kiyomizu",
     "name": "Kiyomizu-dera",
     "jp": "清水寺",
     "t": "16:00",
     "note": "Wooden stage over the hillside, looking over the city. Sunset is about 17:20, so stay for it.",
     "fee": "¥500",
     "hours": "6:00 to 18:00",
     "lat": 34.99467,
     "lng": 135.78466,
     "leg": {
      "mode": "walk",
      "text": "Walk uphill, 17 min"
     },
     "photo": "kiyomizu",
     "tags": [
      "Sunset at 17:20"
     ]
    },
    {
     "id": "d5-gion",
     "name": "Gion",
     "jp": "祇園",
     "t": "17:45",
     "note": "Old teahouse district, lovely once the lanterns are lit.",
     "fee": "Free",
     "lat": 35.00378,
     "lng": 135.77724,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 18 min"
     },
     "photo": "gion",
     "warn": "Do not photograph or follow geisha, and stay out of the private lanes. Signs warn of a ¥10,000 penalty."
    },
    {
     "id": "d5-yasaka",
     "q": "八坂神社 京都 祇園",
     "name": "Yasaka Shrine",
     "jp": "八坂神社",
     "t": "18:15",
     "note": "Rows of lit lanterns, a nice end to the walk.",
     "fee": "Free",
     "lat": 35.00366,
     "lng": 135.77855,
     "leg": {
      "mode": "walk",
      "text": "Walk, 3 min"
     },
     "photo": "yasaka"
    }
   ]
  },
  {
   "iso": "2027-01-28",
   "area": "kyoto",
   "title": "Bamboo, gold and a shogun's castle",
   "photo": "kinkakuji",
   "intro": "Beat the crowds to the bamboo, then work back across the city.",
   "sleep": {
    "name": "Not in the plan yet",
    "note": "Early night: the train to Mt Fuji leaves at 07:51 tomorrow."
   },
   "notes": [
    {
     "h": "Cash",
     "p": "The plan says to pay cash at Tenryu-ji and Kinkaku-ji, so bring small notes."
    },
    {
     "h": "Dinner detour",
     "p": "The gyukatsu shop is next to Fushimi Inari, about 5 km from Nijo Castle. You are in that area on Wednesday, so it fits better then."
    }
   ],
   "stops": [
    {
     "id": "d6-bamboo",
     "name": "Arashiyama Bamboo Forest",
     "jp": "嵐山 竹林の小径",
     "t": "08:00",
     "note": "Short path through very tall bamboo. Quietest before 9:00. The plan suggests a taxi app if it is hard to reach.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 35.01682,
     "lng": 135.6713,
     "leg": {
      "mode": "train",
      "text": "JR Sagano Line to Saga-Arashiyama, about 15 min, ¥240"
     },
     "photo": "bamboo",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d6-tenryuji",
     "name": "Tenryu-ji",
     "jp": "天龍寺",
     "t": "08:45",
     "note": "Zen garden with the mountains as its backdrop. Tickets are sold at the door.",
     "fee": "Garden ¥500, buildings ¥300 more",
     "hours": "8:30 to 17:00, last entry 16:50",
     "lat": 35.01584,
     "lng": 135.67377,
     "leg": {
      "mode": "walk",
      "text": "Walk, 5 min"
     },
     "photo": "tenryuji",
     "tags": [
      "Bring cash"
     ],
     "links": [
      {
       "t": "Visitor info",
       "u": "https://www.tenryuji.com/en/visit/"
      }
     ]
    },
    {
     "id": "d6-kinkakuji",
     "name": "Kinkaku-ji",
     "jp": "金閣寺",
     "t": "11:00",
     "note": "The Golden Pavilion. One short loop path, about 45 minutes.",
     "fee": "¥500",
     "hours": "9:00 to 17:00",
     "lat": 35.03937,
     "lng": 135.72924,
     "leg": {
      "mode": "train",
      "text": "Randen tram to Kitano-Hakubaicho, 20 to 30 min, then bus or walk"
     },
     "photo": "kinkakuji",
     "tags": [
      "Bring cash"
     ]
    },
    {
     "id": "d6-nijo",
     "name": "Nijo Castle",
     "jp": "二条城",
     "t": "13:30",
     "note": "The shogun's Kyoto home. The palace floors chirp when you walk on them.",
     "fee": "¥800 grounds, ¥1,300 with the palace",
     "hours": "8:45 to 17:00, last entry 16:00",
     "lat": 35.01404,
     "lng": 135.74843,
     "leg": {
      "mode": "bus",
      "text": "City bus, about 20 to 25 min, ¥230"
     },
     "photo": "nijo"
    },
    {
     "id": "d6-gyukatsu",
     "name": "Gyukatsu Kyoto Katsugyu, Fushimi Inari",
     "jp": "京都勝牛 伏見稲荷",
     "t": "17:00",
     "note": "Crumbed beef cutlet, served rare with a hot stone or dips.",
     "hours": "10:30 to 21:00",
     "lat": 34.96852,
     "lng": 135.76857,
     "leg": {
      "mode": "train",
      "text": "Subway and train, about 30 to 40 min"
     },
     "photo": "gyukatsu"
    }
   ]
  },
  {
   "iso": "2027-01-29",
   "area": "fuji",
   "title": "Bullet train to Mt Fuji",
   "photo": "kawaguchiko",
   "intro": "Two timed connections this morning, then a slow afternoon by the lake with Mt Fuji across the water.",
   "sleep": {
    "name": "Near Lake Kawaguchi",
    "note": "The plan mentions a hotel shuttle at 13:45 but not which hotel. Add it under Bookings, My private details."
   },
   "notes": [
    {
     "h": "Buy at the station",
     "p": "The Mt Fuji sightseeing bus pass is ¥1,800 for 1 day or ¥2,200 for 2 days. If you use the buses today and tomorrow, the 2-day pass is better value."
    },
    {
     "h": "Lavender",
     "p": "Oishi Park is famous for lavender, but that is summer. In January you go for the clear Fuji view."
    }
   ],
   "stops": [
    {
     "id": "d7-shinkansen",
     "name": "Kyoto Station, Shinkansen to Mishima",
     "jp": "京都駅",
     "t": "07:51",
     "end": "09:57",
     "fixed": true,
     "note": "Be on the platform by 07:40. The 07:51 is listed as Hikari 640. Bags over 160 cm in total size need a seat with a luggage space, booked in advance.",
     "fee": "About ¥11,300 reserved seat",
     "lat": 34.98585,
     "lng": 135.75877,
     "photo": "shinkansen",
     "tags": [
      "Book ahead"
     ],
     "links": [
      {
       "t": "SmartEX booking",
       "u": "https://smart-ex.jp/en/"
      }
     ]
    },
    {
     "id": "d7-bus",
     "name": "Mishima Station, bus to Kawaguchiko",
     "jp": "三島駅南口",
     "t": "11:20",
     "end": "12:50",
     "fixed": true,
     "note": "Highway bus from the south exit. Every seat is reserved, so book before you go. There is also a 10:20 bus, which cuts the wait.",
     "fee": "¥2,500 online, ¥2,700 normal",
     "lat": 35.1262,
     "lng": 138.911,
     "leg": {
      "mode": "shinkansen",
      "text": "Shinkansen, 2 h 6 min"
     },
     "tags": [
      "Book ahead"
     ],
     "links": [
      {
       "t": "Fujikyu bus",
       "u": "https://bus.fujikyu.co.jp/en/highway/mishima/"
      }
     ]
    },
    {
     "id": "d7-kawaguchiko",
     "name": "Kawaguchiko Station",
     "jp": "河口湖駅",
     "t": "12:50",
     "fixed": true,
     "note": "Buy the sightseeing bus pass here (ticket counter 6:30 to 19:00).",
     "lat": 35.49824,
     "lng": 138.76884,
     "leg": {
      "mode": "bus",
      "text": "Highway bus, 90 min"
     },
     "photo": "kawaguchikostation",
     "links": [
      {
       "t": "Bus pass on Klook (from the plan)",
       "u": "https://www.klook.com/en-SG/activity/220297-mount-fuji-area-sightseeing-bus-pass-kawaguchiko-saiko-motosuko-yamanakako-1-day-or-2-day-pass/"
      }
     ]
    },
    {
     "id": "d7-shuttle",
     "noMaps": true,
     "name": "Hotel shuttle bus",
     "t": "13:45",
     "fixed": true,
     "num": false,
     "note": "From the plan. Drop the bags, then head out to the lake.",
     "lat": 35.49824,
     "lng": 138.76884
    },
    {
     "id": "d7-lake",
     "name": "Lake Kawaguchi",
     "jp": "河口湖",
     "t": "15:00",
     "note": "Free lakeside walk. The north shore looks straight at Mt Fuji.",
     "fee": "Free",
     "lat": 35.51709,
     "lng": 138.75178,
     "leg": {
      "mode": "bus",
      "text": "Red Line sightseeing bus"
     },
     "photo": "kawaguchiko"
    },
    {
     "id": "d7-oike",
     "name": "Oike Park",
     "jp": "大池公園",
     "t": "15:20",
     "note": "Red or Green Line. Get off at Kawaguchiko Herb Hall.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 35.50761,
     "lng": 138.76336,
     "leg": {
      "mode": "bus",
      "text": "Red or Green Line bus"
     }
    },
    {
     "id": "d7-oishi",
     "name": "Oishi Park",
     "jp": "大石公園",
     "t": "16:00",
     "note": "Red Line. One of the best Fuji views on the lake, good before sunset.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 35.5229,
     "lng": 138.74575,
     "leg": {
      "mode": "bus",
      "text": "Red Line bus, about 30 min from the station"
     },
     "photo": "oishipark",
     "tags": [
      "Sunset spot"
     ],
     "warn": "The last bus back is reported at about 18:27. Check the timetable at the stop."
    },
    {
     "id": "d7-ramen",
     "q": "Ramen Kaneyuki Fujikawaguchiko",
     "name": "Ramen Kaneyuki",
     "t": "18:00",
     "note": "In the plan for dinner. If it is still shut, Hoto Fudo by the station serves the local thick noodle stew and is listed as open until 19:00.",
     "lat": 35.5054,
     "lng": 138.75908,
     "leg": {
      "mode": "bus",
      "text": "Red Line bus back towards the station"
     },
     "warn": "Google lists this shop as temporarily closed."
    }
   ]
  },
  {
   "iso": "2027-01-30",
   "area": "fuji",
   "title": "Old streets, springs and a second lake",
   "photo": "oshino",
   "intro": "A loop east of Kawaguchiko by bus. Buses here are spread out, so check the next one each time you get off.",
   "sleep": {
    "name": "Near Lake Kawaguchi",
    "note": "Not named in the plan."
   },
   "notes": [
    {
     "h": "Bus pass",
     "p": "The sightseeing pass covers the Fujikko-go bus to Oshino Hakkai and Lake Yamanaka. It only runs about 11 times a day, so take a photo of the timetable at Kawaguchiko Station."
    },
    {
     "h": "Cold",
     "p": "Kawaguchiko averages 5.5°C in the day and -5.7°C at night in January. Paths can be icy."
    }
   ],
   "stops": [
    {
     "id": "d8-station",
     "name": "Kawaguchiko Station",
     "jp": "河口湖駅",
     "t": "09:00",
     "note": "Pick up the bus timetable before setting off.",
     "lat": 35.49824,
     "lng": 138.76884,
     "photo": "kawaguchikostation"
    },
    {
     "id": "d8-retro",
     "name": "Fujiyoshida Retro Shopping Street",
     "jp": "富士吉田 本町通り",
     "t": "09:30",
     "note": "The old shopping street with Mt Fuji filling the end of the road. It is a real road with traffic, so take photos from the pavement.",
     "fee": "Free",
     "lat": 35.49243,
     "lng": 138.80375,
     "leg": {
      "mode": "train",
      "text": "Fujikyu train to Shimo-Yoshida, then walk. Not on the bus pass"
     },
     "photo": "fujiyoshida",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d8-oshino",
     "name": "Oshino Hakkai",
     "jp": "忍野八海",
     "t": "11:30",
     "note": "Eight clear spring ponds fed by Mt Fuji snowmelt, with street snacks around them.",
     "fee": "Free (inner pond museum ¥300)",
     "hours": "Museum 9:00 to 17:00",
     "lat": 35.46007,
     "lng": 138.83247,
     "leg": {
      "mode": "bus",
      "text": "Bus from Fujisan Station, about 15 min"
     },
     "photo": "oshino"
    },
    {
     "id": "d8-yamanaka",
     "name": "Lake Yamanaka",
     "jp": "山中湖",
     "t": "14:00",
     "note": "The biggest and highest of the five lakes, and quieter than Kawaguchiko.",
     "fee": "Free",
     "lat": 35.41855,
     "lng": 138.87748,
     "leg": {
      "mode": "bus",
      "text": "Fujikko-go bus"
     },
     "photo": "yamanaka",
     "warn": "Check the time of the last bus back to Kawaguchiko when you arrive."
    }
   ]
  },
  {
   "iso": "2027-01-31",
   "area": "fuji",
   "title": "Pagoda views, outlets and an onsen",
   "photo": "chureito",
   "intro": "The postcard view in the morning, then a booked bus to Gotemba for shopping and a hot spring facing Mt Fuji.",
   "sleep": {
    "name": "Hotel Clad, Gotemba (in the plan)",
    "note": "The plan does not say if it is booked."
   },
   "notes": [
    {
     "h": "Luggage",
     "p": "Leave your bags at your hotel or in station lockers for the pagoda steps, then bring them all on the 15:10 bus. In Gotemba, go to Hotel Clad first (next to the outlets) and ask to leave them there, then shop."
    },
    {
     "h": "Onsen basics",
     "p": "Wash first, no swimwear, towel out of the water. Konohana-no-yu lifted its tattoo restriction in April 2025."
    }
   ],
   "stops": [
    {
     "id": "d9-deck",
     "name": "Arakurayama Sengen Park observation deck",
     "jp": "新倉山浅間公園",
     "t": "08:30",
     "note": "398 steps up. Go early: weekend queues for the deck of 30 minutes or more are reported.",
     "fee": "Free",
     "hours": "Always open",
     "lat": 35.50137,
     "lng": 138.80155,
     "leg": {
      "mode": "train",
      "text": "Fujikyu train to Shimo-Yoshida, about ¥310. Not on the bus pass"
     },
     "photo": "chureito",
     "tags": [
      "Photo spot"
     ],
     "warn": "Steps can freeze in January. Wear shoes with grip."
    },
    {
     "id": "d9-pagoda",
     "name": "Chureito Pagoda",
     "q": "忠霊塔 新倉山浅間公園",
     "jp": "忠霊塔",
     "t": "09:15",
     "note": "The five-storey red pagoda just below the deck.",
     "fee": "Free",
     "lat": 35.50126,
     "lng": 138.80139,
     "leg": {
      "mode": "walk",
      "text": "Next to the deck"
     }
    },
    {
     "id": "d9-lawson",
     "name": "Lawson, Kawaguchiko Station",
     "jp": "ローソン 河口湖駅前店",
     "t": "11:00",
     "note": "This is the famous spot for the photo of Mt Fuji behind a Lawson, a short walk west of the station.",
     "lat": 35.49862,
     "lng": 138.76717,
     "leg": {
      "mode": "train",
      "text": "Train back to Kawaguchiko"
     },
     "tags": [
      "Photo spot"
     ],
     "warn": "Stay on the pavement and use the crossing."
    },
    {
     "id": "d9-bus",
     "q": "河口湖駅",
     "name": "Bus to Gotemba Premium Outlets",
     "jp": "河口湖駅",
     "t": "15:10",
     "end": "16:20",
     "fixed": true,
     "num": false,
     "note": "Bring your bags. Bookable online from one month before, until 2 hours before it leaves. There are earlier buses at 10:10 and 12:10.",
     "fee": "¥2,200 online",
     "lat": 35.49824,
     "lng": 138.76884,
     "tags": [
      "Book ahead"
     ],
     "links": [
      {
       "t": "Timetable",
       "u": "https://www.fujikyu-travel.co.jp/free5/timetablehighway_gotenba.html"
      }
     ]
    },
    {
     "id": "d9-outlets",
     "name": "Gotemba Premium Outlets",
     "jp": "御殿場プレミアム・アウトレット",
     "t": "16:20",
     "end": "19:00",
     "fixed": true,
     "note": "Large outlet mall with Mt Fuji views. Keep your passport on you for tax-free shopping.",
     "hours": "10:00 to 19:00 (winter)",
     "lat": 35.30727,
     "lng": 138.96565,
     "leg": {
      "mode": "bus",
      "text": "Highway bus, 70 min"
     },
     "photo": "gotemba",
     "warn": "It shuts at 19:00 in winter, so this bus gives you 2 h 40 min."
    },
    {
     "id": "d9-clad",
     "name": "Hotel Clad and Konohana-no-yu onsen",
     "jp": "HOTEL CLAD 木の花の湯",
     "t": "19:15",
     "note": "Hot spring baths looking at Mt Fuji. In the dark you will not see it, so try a morning soak too if you stay the night.",
     "fee": "Day visit ¥2,200 on Sundays",
     "hours": "10:30 to 22:00, last entry 21:00",
     "lat": 35.30496,
     "lng": 138.96677,
     "leg": {
      "mode": "walk",
      "text": "Next to the outlets"
     },
     "links": [
      {
       "t": "Onsen website",
       "u": "https://www.gotemba-konohananoyu.jp/en/"
      }
     ]
    }
   ]
  },
  {
   "iso": "2027-02-01",
   "area": "hakone",
   "title": "Hakone: volcano, shrine and lake",
   "photo": "hakoneshrine",
   "intro": "The stops below follow the original plan. Part of the ropeway is closed this winter, so read the better order in Day notes first.",
   "sleep": {
    "name": "Not in the plan yet",
    "note": "The Tokyo Airbnb starts on Tue 2 Feb in the plan, so tonight needs a bed: Hakone, Gotemba or Tokyo."
   },
   "notes": [
    {
     "h": "Better order (saves zigzagging)",
     "p": "Gotemba, bus to Open-Air Museum, Gora Park, cable car to Sounzan, ropeway to Owakudani, replacement bus to Togendai, pirate ship to Moto-Hakone, Hakone Shrine."
    },
    {
     "h": "Morning bus",
     "p": "Weekday buses to Gora: Gotemba Station 7:33, 8:20 and 9:00. Gotemba Outlets 10:00, 10:30 and 11:30. Check the timetable again before the trip."
    },
    {
     "h": "Bags",
     "p": "Send big bags by courier from Gotemba to your Tokyo stay (ask the host first), or use station lockers."
    },
    {
     "h": "Ropeway",
     "p": "Owakudani to Togendai is closed 12 Jan to 26 Feb 2027. A replacement bus runs about every 15 minutes and the Freepass works on it. Sounzan to Owakudani is open."
    },
    {
     "h": "Freepass",
     "p": "Bought in Gotemba it is ¥6,000 for 2 days or ¥6,400 for 3 days. One Hakone day only needs the 2-day pass. It does not cover the train to Tokyo."
    }
   ],
   "stops": [
    {
     "id": "d10-gotemba",
     "name": "Gotemba Station",
     "jp": "御殿場駅",
     "t": "08:30",
     "note": "Catch the 9:00 bus to Gora, the last one from this station. The times below assume this bus. From Hotel Clad you can take the 10:00 bus from the outlets instead, but then everything runs about an hour later: take the ship before the shrine, or follow the better order in Day notes. Get the Freepass as an e-ticket.",
     "fee": "Freepass ¥6,000 (2 days)",
     "lat": 35.30877,
     "lng": 138.93479,
     "photo": "gotemba",
     "links": [
      {
       "t": "Hakone Freepass",
       "u": "https://www.hakonenavi.jp/international/en/discount_passes/free_pass"
      }
     ]
    },
    {
     "id": "d10-sounzan",
     "name": "Sounzan Station (Hakone Ropeway)",
     "jp": "早雲山駅",
     "t": "10:00",
     "note": "The ropeway to Owakudani starts here.",
     "hours": "Ropeway from 9:00",
     "lat": 35.24657,
     "lng": 139.03542,
     "leg": {
      "mode": "bus",
      "text": "Bus to Gora, 35 min, then cable car"
     },
     "photo": "sounzan"
    },
    {
     "id": "d10-owakudani",
     "name": "Owakudani",
     "jp": "大涌谷",
     "t": "10:20",
     "note": "Steaming volcanic valley, known for black eggs boiled in the hot springs.",
     "hours": "9:00 to 16:20",
     "lat": 35.24298,
     "lng": 139.02163,
     "leg": {
      "mode": "ropeway",
      "text": "Ropeway from Sounzan"
     },
     "photo": "owakudani",
     "warn": "Volcanic gas or wind can close it. Check the ropeway status that morning."
    },
    {
     "id": "d10-openair",
     "name": "The Hakone Open-Air Museum",
     "jp": "彫刻の森美術館",
     "t": "12:15",
     "optional": true,
     "note": "Sculpture park in the hills. The plan says this one can be skipped.",
     "fee": "About ¥2,000, ¥1,800 online",
     "hours": "9:00 to 17:00, last entry 16:30",
     "lat": 35.24516,
     "lng": 139.05073,
     "leg": {
      "mode": "train",
      "text": "Ropeway and cable car back to Gora, then train"
     },
     "photo": "openair"
    },
    {
     "id": "d10-shrine",
     "name": "Hakone Shrine",
     "jp": "箱根神社",
     "t": "14:15",
     "note": "The red torii gate standing in the lake. Expect a queue for the photo.",
     "fee": "Free",
     "lat": 35.20483,
     "lng": 139.02538,
     "leg": {
      "mode": "bus",
      "text": "Hakone Tozan bus to Moto-Hakone"
     },
     "photo": "hakoneshrine",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d10-ashi",
     "name": "Lake Ashi",
     "jp": "芦ノ湖",
     "t": "15:00",
     "note": "Lakeside walk, or the pirate ship cruise, which the Freepass covers.",
     "fee": "Ship ¥1,700 one way without a pass",
     "lat": 35.20957,
     "lng": 139.00346,
     "leg": {
      "mode": "walk",
      "text": "Walk from the shrine to the lakeside"
     },
     "photo": "ashi",
     "warn": "We could not confirm the winter time of the last ship. Check on the day."
    },
    {
     "id": "d10-gora",
     "name": "Hakone Gora Park",
     "jp": "箱根強羅公園",
     "slot": "If time",
     "note": "French-style garden and greenhouses.",
     "fee": "¥650, free with Freepass",
     "hours": "9:30 to 16:30, last entry 16:00",
     "lat": 35.24866,
     "lng": 139.04519,
     "leg": {
      "mode": "bus",
      "text": "Bus and train back up to Gora"
     },
     "photo": "gorapark",
     "warn": "Last entry is 16:00, so it is hard to reach after Lake Ashi. Do it in the morning instead."
    }
   ]
  },
  {
   "iso": "2027-02-02",
   "area": "tokyo",
   "title": "Tokyo: Shibuya to Shinjuku",
   "photo": "scramble",
   "intro": "Travel to Tokyo, drop the bags, then see the city at its loudest once it gets dark.",
   "sleep": {
    "name": "Airbnb, Sumida City",
    "note": "The full address is left off this public page. Save it under Bookings, My private details."
   },
   "notes": [
    {
     "h": "Getting to Tokyo",
     "p": "From Hakone-Yumoto, the Odakyu Romancecar goes to Shinjuku in about 75 to 107 minutes for about ¥2,470. From Gotemba, the highway bus to Shinjuku takes about 2 hours for ¥2,000."
    }
   ],
   "stops": [
    {
     "id": "d11-airbnb",
     "noMaps": true,
     "name": "Tokyo Airbnb, Sumida City",
     "slot": "Midday",
     "note": "Check the check-in time. If you arrive early, ask the host about bags or use station lockers.",
     "lat": 35.69,
     "lng": 139.81,
     "leg": {
      "mode": "train",
      "text": "From Hakone or Gotemba, depending on where you slept"
     }
    },
    {
     "id": "d11-shibuyastn",
     "name": "Shibuya Station",
     "jp": "渋谷駅",
     "t": "14:30",
     "note": "Leave by the Hachiko exit for the dog statue and the crossing.",
     "lat": 35.65803,
     "lng": 139.70164,
     "leg": {
      "mode": "train",
      "text": "Train or subway, about 30 min"
     },
     "photo": "shibuya"
    },
    {
     "id": "d11-shibuya",
     "name": "Shibuya streets",
     "jp": "渋谷",
     "t": "14:45",
     "note": "Shops, cafes and side streets.",
     "lat": 35.66197,
     "lng": 139.70379,
     "leg": {
      "mode": "walk",
      "text": "Walk"
     }
    },
    {
     "id": "d11-scramble",
     "name": "Shibuya Scramble Crossing",
     "jp": "渋谷スクランブル交差点",
     "t": "16:30",
     "note": "Best around dusk, when the screens light up.",
     "fee": "Free",
     "lat": 35.65948,
     "lng": 139.70056,
     "leg": {
      "mode": "walk",
      "text": "Walk, about 8 min"
     },
     "photo": "scramble",
     "tags": [
      "Photo spot"
     ]
    },
    {
     "id": "d11-109",
     "name": "Shibuya 109",
     "jp": "SHIBUYA109",
     "t": "17:00",
     "note": "Fashion mall across the crossing.",
     "hours": "10:00 to 21:00",
     "lat": 35.65958,
     "lng": 139.69873,
     "leg": {
      "mode": "walk",
      "text": "Walk, 2 min"
     },
     "photo": "shibuya109"
    },
    {
     "id": "d11-shinjuku",
     "name": "Shinjuku",
     "jp": "新宿",
     "t": "18:30",
     "note": "Neon, dinner and tiny bars. Ignore anyone on the street offering to take you to a bar.",
     "lat": 35.69383,
     "lng": 139.70336,
     "leg": {
      "mode": "train",
      "text": "JR Yamanote Line"
     },
     "photo": "shinjuku"
    }
   ]
  },
  {
   "iso": "2027-02-03",
   "area": "tokyo",
   "title": "Old Tokyo on Setsubun day",
   "photo": "sensoji",
   "intro": "Today is Setsubun, the bean-throwing festival that marks the end of winter. Senso-ji holds one of the big ones.",
   "sleep": {
    "name": "Airbnb, Sumida City"
   },
   "notes": [
    {
     "h": "Setsubun at Senso-ji",
     "p": "The 2027 times are not published yet. In 2026 beans were thrown at 12:00 and 14:00, with celebrities at 16:00. Expect big crowds."
    }
   ],
   "stops": [
    {
     "id": "d12-sensoji",
     "name": "Senso-ji",
     "jp": "浅草寺",
     "t": "10:00",
     "note": "Tokyo's oldest temple, behind a giant red lantern. Stay until after 12:00 if you want to see the bean throwing, and find a spot early.",
     "fee": "Free",
     "hours": "Main hall 6:30 to 17:00",
     "lat": 35.71477,
     "lng": 139.79666,
     "leg": {
      "mode": "train",
      "text": "Train or a short taxi from Sumida to Asakusa"
     },
     "photo": "sensoji",
     "tags": [
      "Festival today"
     ]
    },
    {
     "id": "d12-nakamise",
     "name": "Nakamise Shopping Street",
     "jp": "仲見世通り",
     "t": "12:30",
     "note": "Snacks and souvenirs on the street leading to the temple.",
     "hours": "About 10:00 to 17:00, shops vary",
     "lat": 35.71184,
     "lng": 139.79645,
     "leg": {
      "mode": "walk",
      "text": "Walk, 4 min"
     },
     "photo": "nakamise"
    },
    {
     "id": "d12-yamashiroya",
     "name": "Yamashiroya, Ueno",
     "jp": "ヤマシロヤ 上野",
     "t": "14:00",
     "note": "Toy shop over several floors, opposite Ueno Station.",
     "hours": "10:00 to 21:30",
     "lat": 35.71133,
     "lng": 139.77528,
     "leg": {
      "mode": "train",
      "text": "Ginza Line from Asakusa to Ueno"
     },
     "photo": "ueno"
    },
    {
     "id": "d12-akihabara",
     "name": "Akihabara",
     "jp": "秋葉原",
     "t": "16:00",
     "note": "Anime, games and electronics.",
     "lat": 35.70226,
     "lng": 139.77447,
     "leg": {
      "mode": "walk",
      "text": "Walk about 15 min, or JR from Ueno"
     },
     "photo": "akihabara"
    }
   ]
  },
  {
   "iso": "2027-02-04",
   "area": "tokyo",
   "title": "Day trip to Kamakura and Enoshima",
   "photo": "enoshima",
   "intro": "Sea, a giant Buddha and the little Enoden train. The stops follow the plan; the better order is in Day notes.",
   "sleep": {
    "name": "Airbnb, Sumida City"
   },
   "notes": [
    {
     "h": "Better order (one way, no backtracking)",
     "p": "Shinjuku, Enoshima, Kamakurakoko-mae, Hase for the Great Buddha, then Komachi Street in Kamakura."
    },
    {
     "h": "Freepass",
     "p": "The Enoshima-Kamakura Freepass is ¥1,640 from Shinjuku. It covers the Odakyu train there and back and all Enoden rides, but not JR trains. It goes to the Enoshima end, so it only works well with the better order."
    }
   ],
   "stops": [
    {
     "id": "d13-kamakura",
     "name": "Kamakura Station",
     "jp": "鎌倉駅",
     "t": "09:30",
     "note": "Change here for the Enoden, the small seaside train.",
     "fee": "Freepass ¥1,640 from Shinjuku",
     "lat": 35.31906,
     "lng": 139.55041,
     "leg": {
      "mode": "train",
      "text": "From Tokyo, about 1 hour"
     },
     "photo": "kamakurastation",
     "links": [
      {
       "t": "Freepass (official)",
       "u": "https://enokama.jp/tickets/freepass/"
      },
      {
       "t": "Klook (from the plan)",
       "u": "https://www.klook.com/en-SG/activity/241456-enoshima-kamakura-freepass/"
      }
     ]
    },
    {
     "id": "d13-enoshima",
     "name": "Enoshima Island",
     "jp": "江の島",
     "t": "10:30",
     "note": "Shrines, sea views and food stalls across a short bridge.",
     "fee": "Island free",
     "lat": 35.30002,
     "lng": 139.48078,
     "leg": {
      "mode": "train",
      "text": "Enoden to Enoshima Station, then walk"
     },
     "photo": "enoshima"
    },
    {
     "id": "d13-koko",
     "name": "Kamakurakoko-mae Station",
     "jp": "鎌倉高校前駅",
     "t": "13:30",
     "note": "The seaside level crossing known from the Slam Dunk anime.",
     "fee": "Free",
     "lat": 35.30672,
     "lng": 139.50056,
     "leg": {
      "mode": "train",
      "text": "Enoden"
     },
     "photo": "kamakurakoko",
     "tags": [
      "Photo spot"
     ],
     "warn": "Take photos from the pavement, never from the road or the tracks."
    },
    {
     "id": "d13-kotokuin",
     "name": "Kotoku-in, the Great Buddha",
     "jp": "高徳院",
     "t": "14:30",
     "note": "Bronze Buddha in the open air. Get off at Hase Station.",
     "fee": "¥300, plus ¥50 to go inside",
     "hours": "8:00 to 17:00, last entry 16:45",
     "lat": 35.31682,
     "lng": 139.53568,
     "leg": {
      "mode": "train",
      "text": "Enoden to Hase, then walk"
     },
     "photo": "kotokuin"
    },
    {
     "id": "d13-komachi",
     "name": "Komachi Street",
     "jp": "小町通り",
     "t": "16:00",
     "note": "Food and gift street beside Kamakura Station.",
     "hours": "Shops vary",
     "lat": 35.32165,
     "lng": 139.55246,
     "leg": {
      "mode": "train",
      "text": "Enoden back to Kamakura, about 5 min"
     },
     "photo": "komachi"
    }
   ]
  },
  {
   "iso": "2027-02-05",
   "area": "tokyo",
   "title": "Harajuku and the Ghibli Museum",
   "photo": "ghibli",
   "intro": "Last full day. The time on your Ghibli ticket decides how it runs.",
   "sleep": {
    "name": "Airbnb, Sumida City",
    "note": "Last night. Pack tonight and keep tax-free shopping where customs can see it."
   },
   "notes": [
    {
     "h": "Ghibli tickets",
     "p": "February tickets go on sale Sun 10 Jan 2027 at 09:00 Singapore time. There are no tickets at the door. The buyer should bring their passport, as names are reported to be checked. If you miss out, Inokashira Park and Kichijoji are next door."
    }
   ],
   "stops": [
    {
     "id": "d14-harajuku",
     "name": "Harajuku Station",
     "jp": "原宿駅",
     "t": "10:00",
     "note": "Takeshita Street for snacks and fashion. Meiji Shrine is on the other side of the station.",
     "lat": 35.6716,
     "lng": 139.70291,
     "leg": {
      "mode": "train",
      "text": "Train from Sumida"
     },
     "photo": "harajuku"
    },
    {
     "id": "d14-ghibli",
     "name": "Ghibli Museum",
     "jp": "三鷹の森ジブリ美術館",
     "slot": "Ticket time",
     "note": "Timed entry. Allow 40 to 50 minutes from Harajuku. From Mitaka Station, walk 15 minutes or take the ¥230 bus.",
     "fee": "Adult ¥1,000, booked ahead only",
     "hours": "10:00 to 18:00",
     "lat": 35.69624,
     "lng": 139.57043,
     "leg": {
      "mode": "train",
      "text": "JR to Mitaka, changing at Shinjuku"
     },
     "photo": "ghibli",
     "tags": [
      "Book ahead"
     ],
     "warn": "Not booked in the plan. Tickets go on sale 10 Jan.",
     "links": [
      {
       "t": "Official ticket page",
       "u": "https://www.ghibli-museum.jp/en/tickets/"
      }
     ]
    }
   ]
  },
  {
   "iso": "2027-02-06",
   "area": "tokyo",
   "title": "Fly home",
   "photo": "narita",
   "intro": "An afternoon flight, so there is time for a calm breakfast. Get to the airport early if you have tax refunds to claim.",
   "notes": [
    {
     "h": "Tax refund first, bags second",
     "p": "Since 1 Nov 2026 you pay the tax in the shop and claim it back when you leave. Do the customs check before you check in your bags, with your passport and everything you bought. Do not open or use tax-free food or cosmetics before then."
    },
    {
     "h": "SG Arrival Card",
     "p": "Free. Submit it between 4 and 6 Feb."
    }
   ],
   "stops": [
    {
     "id": "d15-leave",
     "noMaps": true,
     "name": "Leave for Narita Airport",
     "t": "11:00",
     "num": false,
     "note": "The JR Sobu rapid train runs direct to the airport, about hourly. Check the exact train the night before.",
     "fee": "About ¥1,340 to ¥1,410",
     "lat": 35.69,
     "lng": 139.81
    },
    {
     "id": "d15-narita",
     "name": "Narita International Airport",
     "jp": "成田国際空港",
     "t": "13:00",
     "note": "Tax refund check, bag drop, then lunch.",
     "lat": 35.77018,
     "lng": 140.38432,
     "leg": {
      "mode": "train",
      "text": "JR Sobu rapid train, about 70 to 90 min"
     },
     "photo": "narita",
     "warn": "The plan does not give the airline or terminal. Check your ticket."
    },
    {
     "id": "d15-flight",
     "noMaps": true,
     "name": "Flight to Singapore",
     "t": "16:35",
     "fixed": true,
     "num": false,
     "note": "Lands at Changi at 23:10 Singapore time.",
     "lat": 35.77018,
     "lng": 140.38432
    }
   ]
  }
 ],
 "transport": [
  {
   "id": "t-out",
   "kind": "flight",
   "label": "Flight out",
   "from": "SIN",
   "fromJp": "Singapore",
   "to": "KIX",
   "toJp": "関西空港",
   "dep": null,
   "arr": null,
   "iso": "2027-01-23",
   "status": "Add your times",
   "note": "Flight number and times are not in the plan.",
   "meta": [],
   "depTz": "+08:00"
  },
  {
   "id": "t-shink",
   "kind": "shinkansen",
   "label": "Hikari 640",
   "from": "Kyoto",
   "fromJp": "京都駅",
   "to": "Mishima",
   "toJp": "三島駅",
   "dep": "07:51",
   "arr": "09:57",
   "iso": "2027-01-29",
   "status": "To book",
   "note": "Large bags (over 160 cm in total) need a seat with a luggage space.",
   "meta": [
    [
     "Seat",
     "About ¥11,300"
    ]
   ],
   "url": "https://smart-ex.jp/en/"
  },
  {
   "id": "t-bus1",
   "kind": "bus",
   "label": "Fujikyu bus",
   "from": "Mishima",
   "fromJp": "三島駅南口",
   "to": "Kawaguchiko",
   "toJp": "河口湖駅",
   "dep": "11:20",
   "arr": "12:50",
   "iso": "2027-01-29",
   "status": "To book",
   "note": "Reservation needed. Opens one month ahead.",
   "meta": [
    [
     "Fare",
     "¥2,500 online"
    ]
   ],
   "url": "https://bus.fujikyu.co.jp/en/highway/mishima/"
  },
  {
   "id": "t-bus2",
   "kind": "bus",
   "label": "Fujikyu bus",
   "from": "Kawaguchiko",
   "fromJp": "河口湖駅",
   "to": "Gotemba Outlets",
   "toJp": "御殿場",
   "dep": "15:10",
   "arr": "16:20",
   "iso": "2027-01-31",
   "status": "To book",
   "note": "Book online from one month before, until 2 hours before.",
   "meta": [
    [
     "Fare",
     "¥2,200 online"
    ]
   ],
   "url": "https://www.fujikyu-travel.co.jp/free5/timetablehighway_gotenba.html"
  },
  {
   "id": "t-home",
   "kind": "flight",
   "label": "Flight home",
   "from": "NRT",
   "fromJp": "成田空港",
   "to": "SIN",
   "toJp": "Singapore",
   "dep": "16:35",
   "arr": "23:10",
   "iso": "2027-02-06",
   "arrTzNote": "Singapore time",
   "status": "In the plan",
   "note": "Airline and terminal are not in the plan.",
   "meta": [],
   "arrTz": "+08:00"
  }
 ],
 "book": [
  {
   "id": "b-hotels",
   "title": "Beds for every night",
   "by": null,
   "why": "No hotel bookings are recorded in the plan. Nights with nothing named: Kyoto 27 and 28 Jan, and 1 Feb.",
   "day": "2027-01-27"
  },
  {
   "id": "b-ghibli",
   "title": "Ghibli Museum tickets, Fri 5 Feb",
   "by": "2027-01-10",
   "why": "On sale Sun 10 Jan at 09:00 Singapore time. None sold at the door.",
   "url": "https://www.ghibli-museum.jp/en/tickets/",
   "day": "2027-02-05"
  },
  {
   "id": "b-usj",
   "title": "USJ tickets, Tue 26 Jan",
   "by": null,
   "why": "Dated tickets, and prices change by day. Decide on Express Pass at the same time.",
   "url": "https://www.usj.co.jp/web/en/us",
   "day": "2027-01-26"
  },
  {
   "id": "b-shink",
   "title": "Shinkansen Kyoto to Mishima, 07:51",
   "by": "2027-01-15",
   "why": "Reserve seats, and a luggage-space seat for big bags.",
   "url": "https://smart-ex.jp/en/",
   "day": "2027-01-29"
  },
  {
   "id": "b-bus1",
   "title": "Bus Mishima to Kawaguchiko, 11:20",
   "by": "2027-01-15",
   "why": "All seats are reserved. Bookings open one month ahead.",
   "url": "https://bus.fujikyu.co.jp/en/highway/mishima/",
   "day": "2027-01-29"
  },
  {
   "id": "b-bus2",
   "title": "Bus Kawaguchiko to Gotemba Outlets, 15:10",
   "by": "2027-01-15",
   "why": "Bookings open one month ahead.",
   "url": "https://www.fujikyu-travel.co.jp/free5/timetablehighway_gotenba.html",
   "day": "2027-01-31"
  },
  {
   "id": "b-kansai",
   "title": "JR Kansai Mini Pass (3 days)",
   "by": "2027-01-22",
   "why": "Sold by overseas agents such as Klook. Buy before you fly.",
   "url": "https://www.klook.com/en-SG/activity/18356-jr-kansai-mini-pass/",
   "day": "2027-01-23"
  },
  {
   "id": "b-hakone",
   "title": "Hakone Freepass from Gotemba (2 days)",
   "by": "2027-01-31",
   "why": "The plan says 3 days, but one Hakone day only needs the 2-day pass.",
   "url": "https://www.hakonenavi.jp/international/en/discount_passes/free_pass",
   "day": "2027-02-01"
  },
  {
   "id": "b-enoshima",
   "title": "Enoshima-Kamakura Freepass",
   "by": "2027-02-03",
   "why": "¥1,640 from Shinjuku. Worth it if you start from the Enoshima end.",
   "url": "https://enokama.jp/tickets/freepass/",
   "day": "2027-02-04"
  }
 ],
 "check": [
  {
   "id": "c-beds",
   "level": "fix",
   "title": "Some nights have no bed",
   "plan": "Leave Osaka on 27 Jan, then Mt Fuji on 29 Jan. The Tokyo Airbnb first appears on 2 Feb.",
   "problem": "The nights of 27 Jan, 28 Jan and 1 Feb have no place named, and no hotel bookings are recorded at all.",
   "fix": "Book two nights near Kyoto Station, and decide whether 1 Feb is in Hakone or Tokyo.",
   "src": [],
   "day": "2027-01-27",
   "by": null
  },
  {
   "id": "c-ghibli",
   "level": "book",
   "title": "Ghibli Museum sells out",
   "plan": "Visit on Fri 5 Feb.",
   "problem": "Timed tickets only, never sold at the door.",
   "fix": "Buy on Sun 10 Jan 2027 at 09:00 Singapore time. The buyer should be in the group and bring their passport, as names are reported to be checked.",
   "src": [
    {
     "t": "Ghibli Museum",
     "u": "https://www.ghibli-museum.jp/en/tickets/"
    }
   ],
   "day": "2027-02-05",
   "by": "2027-01-10"
  },
  {
   "id": "c-nunobiki",
   "level": "fix",
   "title": "Nunobiki ropeway is closed",
   "plan": "Buy the herb garden and ropeway ticket, with a note that it is closed 23 Jan to 12 Feb.",
   "problem": "The official closure is longer: 22 Jan to 19 Feb 2027. The falls also come last in the plan, after sunset.",
   "fix": "Do not buy the ticket. Walk to the falls from Shin-Kobe in daylight, or skip them.",
   "src": [
    {
     "t": "Kobe Herb Gardens",
     "u": "https://www.kobeherb.com/infomation/hours_fare/"
    }
   ],
   "day": "2027-01-25",
   "by": "2027-01-25"
  },
  {
   "id": "c-ropeway",
   "level": "fix",
   "title": "Half the Hakone ropeway is closed",
   "plan": "Sounzan, Owakudani, Open-Air Museum, Hakone Shrine, Lake Ashi, Gora Park.",
   "problem": "Owakudani to Togendai is shut 12 Jan to 26 Feb 2027. The order also crosses Hakone twice, and Gora Park's last entry is 16:00.",
   "fix": "Go one way: Open-Air Museum, Gora Park, Sounzan, Owakudani, replacement bus to Togendai, ship, Hakone Shrine.",
   "src": [
    {
     "t": "Ropeway notice (PDF)",
     "u": "https://odakyu-global.com/_wp/wp-content/uploads/2026/10/4051a33781663eb915f9d85464070731.pdf"
    }
   ],
   "day": "2027-02-01",
   "by": "2027-02-01"
  },
  {
   "id": "c-nara",
   "level": "fix",
   "title": "Wrong Nara station for your pass",
   "plan": "JR Uji, then Kintetsu-Nara Station.",
   "problem": "Kintetsu trains are not covered by the JR Kansai Mini Pass, and the direct train from JR Uji goes to JR Nara.",
   "fix": "Get off at JR Nara, then take the loop bus to the park.",
   "src": [
    {
     "t": "JR West pass rules",
     "u": "https://www.westjr.co.jp/global/en/ticket/westqr/kansaimini/"
    }
   ],
   "day": "2027-01-24",
   "by": "2027-01-24"
  },
  {
   "id": "c-kaneyuki",
   "level": "fix",
   "title": "Ramen Kaneyuki may be shut",
   "plan": "Dinner on 29 Jan.",
   "problem": "Google lists it as temporarily closed.",
   "fix": "Hoto Fudo by Kawaguchiko Station is a backup, listed as open 11:00 to 19:00.",
   "src": [
    {
     "t": "Hoto Fudo listing (Japanese)",
     "u": "https://tabiiro.jp/gourmet/s/309269-minamitsuru-houtou-fudou_kawaguchikoekimae/"
    }
   ],
   "day": "2027-01-29",
   "by": "2027-01-29"
  },
  {
   "id": "c-steak",
   "level": "fix",
   "title": "Rokko and the steak lunch are tight",
   "plan": "Kobe Station, Mt Rokko, then Steakland.",
   "problem": "Lunch ends at 14:00 and dinner starts at 17:00. A late start on Rokko means arriving when it is shut.",
   "fix": "Go straight to Rokkomichi early and start down by about 11:30, or have the steak for dinner.",
   "src": [
    {
     "t": "Steakland",
     "u": "https://steakland-kobe.jp/pages/4/"
    }
   ],
   "day": "2027-01-25",
   "by": "2027-01-25"
  },
  {
   "id": "c-bags",
   "level": "fix",
   "title": "Big bags on the Hakone day",
   "plan": "Sightsee in Hakone on 1 Feb, with the Tokyo stay from 2 Feb.",
   "problem": "You would carry everything on buses, the ropeway and the ship.",
   "fix": "Courier the bags from Gotemba to your Tokyo stay (ask the host first), or use station lockers.",
   "src": [],
   "day": "2027-02-01",
   "by": "2027-01-31"
  },
  {
   "id": "c-hakonebus",
   "level": "tip",
   "title": "Hakone buses leave early",
   "plan": "Start from Gotemba on Mon 1 Feb.",
   "problem": "The last bus to Gora from Gotemba Station is 9:00. Later ones start at the outlets instead.",
   "fix": "Staying at Hotel Clad? Take the 10:00 from the outlets. The day then runs about an hour later than shown.",
   "src": [
    {
     "t": "Timetable (PDF, Japanese)",
     "u": "https://odakyu-highway.jp/wp-content/uploads/2026/02/be40c61784173b8af8a61d4e6efcf4d2.pdf"
    }
   ],
   "day": "2027-02-01",
   "by": "2027-02-01"
  },
  {
   "id": "c-outlets",
   "level": "tip",
   "title": "Outlets close at 19:00",
   "plan": "Arrive 16:20. Google's listing shows 20:00.",
   "problem": "Winter hours are 10:00 to 19:00, so you get 2 h 40 min.",
   "fix": "For more shopping, take the 12:10 bus instead of the 15:10.",
   "src": [
    {
     "t": "Gotemba Outlets",
     "u": "https://www.premiumoutlets.co.jp/en/gotemba/"
    }
   ],
   "day": "2027-01-31",
   "by": "2027-01-31"
  },
  {
   "id": "c-kamakura",
   "level": "tip",
   "title": "Kamakura runs better in reverse",
   "plan": "Kamakura, Enoshima, then back towards Kamakura.",
   "problem": "It covers the same line twice, and the Freepass starts from the Enoshima side.",
   "fix": "Shinjuku, Enoshima, Kamakurakoko-mae, Hase, Kamakura.",
   "src": [
    {
     "t": "Freepass",
     "u": "https://enokama.jp/tickets/freepass/"
    }
   ],
   "day": "2027-02-04",
   "by": "2027-02-04"
  },
  {
   "id": "c-gyukatsu",
   "level": "tip",
   "title": "Gyukatsu is on the wrong day",
   "plan": "Dinner near Fushimi Inari on Thu 28 Jan.",
   "problem": "It is about 5 km from Nijo Castle, that day's last sight.",
   "fix": "Eat there on Wed 27 Jan, right after the red gates.",
   "src": [],
   "day": "2027-01-28",
   "by": "2027-01-27"
  },
  {
   "id": "c-nishiki",
   "level": "tip",
   "title": "Nishiki Market on a Wednesday",
   "plan": "Visit on Wed 27 Jan.",
   "problem": "Many shops take Wednesday or Sunday off.",
   "fix": "If the food matters, go on Thu 28 Jan after Nijo Castle.",
   "src": [
    {
     "t": "japan-guide",
     "u": "https://www.japan-guide.com/e/e3931.html"
    }
   ],
   "day": "2027-01-27",
   "by": "2027-01-27"
  },
  {
   "id": "c-retro",
   "level": "tip",
   "title": "Visit Fujiyoshida once, not twice",
   "plan": "Retro street on Sat 30 Jan, pagoda on Sun 31 Jan.",
   "problem": "Both are reached from Shimo-Yoshida Station.",
   "fix": "Do both on Sunday morning, and give Saturday to Oshino and Lake Yamanaka.",
   "src": [],
   "day": "2027-01-30",
   "by": "2027-01-30"
  },
  {
   "id": "c-arrival",
   "level": "tip",
   "title": "Day 1 depends on your landing time",
   "plan": "Osaka Castle, Dotonbori and shopping on arrival day.",
   "problem": "No flight time in the plan. The castle's last entry is 17:30 and Takashimaya shuts at 20:00.",
   "fix": "If you land after about 2pm, skip the tower and go straight to Dotonbori.",
   "src": [
    {
     "t": "Osaka Castle",
     "u": "https://www.osakacastle.net/guide/"
    }
   ],
   "day": "2027-01-23",
   "by": "2027-01-23"
  },
  {
   "id": "c-setsubun",
   "level": "tip",
   "title": "Lucky timing: Setsubun",
   "plan": "Senso-ji on Wed 3 Feb.",
   "problem": "It is the bean-throwing festival, so it will be fun but packed.",
   "fix": "Check the temple's website in late January for the 2027 times.",
   "src": [
    {
     "t": "Senso-ji events",
     "u": "https://www.senso-ji.jp/annual_event/"
    }
   ],
   "day": "2027-02-03",
   "by": "2027-02-03"
  }
 ],
 "food": [
  {
   "name": "Hanamaruken ramen",
   "jp": "花丸軒",
   "q": "花丸軒 難波",
   "area": "osaka",
   "what": "The ramen idea in the plan. Opening hours not checked.",
   "day": "2027-01-23",
   "note": "Near Dotonbori"
  },
  {
   "name": "551 Horai",
   "jp": "551蓬莱",
   "area": "osaka",
   "what": "Osaka's famous steamed pork buns.",
   "hours": "About 11:00 to 21:30",
   "day": "2027-01-23",
   "note": "Near Namba"
  },
  {
   "name": "Nakamura Tokichi Honten",
   "jp": "中村藤吉本店",
   "area": "osaka",
   "what": "Matcha desserts and tea noodles in an old tea house.",
   "hours": "About 10:00 to 17:00",
   "day": "2027-01-24",
   "note": "Near JR Uji Station"
  },
  {
   "name": "Nakatanidou",
   "jp": "中谷堂",
   "area": "osaka",
   "what": "Fresh mochi pounded at high speed in front of you. Bring cash.",
   "hours": "From 10:00",
   "day": "2027-01-24",
   "note": "Near Kintetsu-Nara Station"
  },
  {
   "name": "Steakland Kobe-kan",
   "jp": "ステーキランド神戸館",
   "area": "kobe",
   "what": "Kobe beef lunch sets, in the plan.",
   "hours": "11:00 to 14:00, 17:00 to 21:30",
   "day": "2027-01-25",
   "note": "Near Sannomiya"
  },
  {
   "name": "Roushouki",
   "jp": "老祥記",
   "area": "kobe",
   "what": "Small pork buns with a long queue. Can sell out.",
   "day": "2027-01-25",
   "note": "Near Nankinmachi"
  },
  {
   "name": "Nishiki Market stalls",
   "jp": "錦市場",
   "area": "kyoto",
   "what": "Skewers, pickles and sweets. Eat at the stall.",
   "hours": "About 10:00 to 18:00",
   "day": "2027-01-27",
   "note": "Near Nishiki Market"
  },
  {
   "name": "Kyoto Ramen Koji",
   "jp": "京都拉麺小路",
   "area": "kyoto",
   "what": "A floor of ramen shops from around Japan.",
   "hours": "11:00 to 22:00",
   "day": "2027-01-27",
   "note": "Near Kyoto Station, 10th floor"
  },
  {
   "name": "Gyukatsu Kyoto Katsugyu",
   "q": "京都勝牛 伏見稲荷",
   "jp": "京都勝牛",
   "area": "kyoto",
   "what": "Crumbed beef cutlet, in the plan.",
   "hours": "10:30 to 21:00",
   "day": "2027-01-28",
   "note": "Near Fushimi Inari"
  },
  {
   "name": "Hoto Fudo",
   "q": "ほうとう不動 河口湖駅前店",
   "jp": "ほうとう不動",
   "area": "fuji",
   "what": "Thick flat noodles in pumpkin miso stew. Very warming.",
   "hours": "11:00 to 19:00",
   "day": "2027-01-29",
   "note": "Near Kawaguchiko Station"
  },
  {
   "name": "Owakudani black eggs",
   "q": "大涌谷 黒たまご",
   "jp": "黒たまご",
   "area": "hakone",
   "what": "Eggs boiled in volcanic spring water.",
   "hours": "About 9:00 to 16:00",
   "day": "2027-02-01",
   "note": "Near Owakudani"
  },
  {
   "name": "Hatsuhana Soba",
   "q": "はつ花そば 本店 箱根湯本",
   "jp": "はつ花そば",
   "area": "hakone",
   "what": "Long-running soba shop. Closed Wednesdays.",
   "hours": "10:00 to 19:00",
   "day": "2027-02-01",
   "note": "Near Hakone-Yumoto Station"
  },
  {
   "name": "Shirasu rice bowls",
   "q": "しらす丼 小町通り 鎌倉",
   "jp": "しらす丼",
   "area": "tokyo",
   "what": "Tiny whitebait on rice. Raw is out of season until mid-March, so order it boiled.",
   "day": "2027-02-04",
   "note": "Near Komachi Street, Kamakura"
  }
 ],
 "around": [
  {
   "h": "Which card or pass, when",
   "p": "Sat 23 to Mon 25 Jan: JR Kansai Mini Pass, plus an IC card for the subway. Tue 26 to Thu 28 Jan: IC card. Fri 29 and Sat 30 Jan: 2-day Mt Fuji bus pass. Sun 31 Jan: pay for each ride. Mon 1 Feb: Hakone Freepass. Tue 2 Feb onwards: IC card."
  },
  {
   "h": "IC cards (Suica, PASMO, ICOCA)",
   "p": "Tap in and out of almost any train or bus. On an iPhone, add Suica in Apple Wallet. Most Android phones bought outside Japan cannot do this, so get a physical card."
  },
  {
   "h": "What the Kansai Mini Pass does not cover",
   "p": "The Haruka airport express, any Shinkansen, Nankai, Kintetsu and Hankyu trains, and the subway."
  },
  {
   "h": "Shinkansen",
   "p": "You can reserve on SmartEX now. Bags over 160 cm in total size need a seat with a luggage space, or you may pay ¥1,000."
  },
  {
   "h": "Big bags",
   "p": "You change city with luggage on 27, 29 and 31 Jan and again before Tokyo. Hotels can courier bags ahead for you (ask for takkyubin), usually arriving the next day."
  },
  {
   "h": "Mt Fuji buses",
   "p": "Red, Green and Blue lines go round the western lakes. The Fujikko-go goes to Oshino Hakkai and Lake Yamanaka about 11 times a day.",
   "links": [
    {
     "t": "Fujikko-go",
     "u": "https://bus.fujikyu.co.jp/rosen/shuyufujikkogo"
    }
   ]
  },
  {
   "h": "Taxis",
   "p": "The back door opens by itself. Show the driver the Japanese name: tap Show the driver on any stop."
  }
 ],
 "planb": [
  {
   "h": "Mt Fuji is hidden by cloud",
   "p": "Mornings are often clearer than afternoons. Swap Saturday and Sunday mornings around so you try the pagoda on the clearer day."
  },
  {
   "h": "Ghibli Museum is sold out",
   "p": "Inokashira Park and the shops of Kichijoji are right next door. Or stay in Harajuku for Meiji Shrine and Omotesando."
  },
  {
   "h": "Hakone ropeway stops for wind or gas",
   "p": "Ask staff at Gora or Sounzan about replacement buses. The Open-Air Museum and Hakone Shrine do not need the ropeway.",
   "links": [
    {
     "t": "Hakone status",
     "u": "https://www.hakonenavi.jp/international/en/"
    }
   ]
  },
  {
   "h": "Snow or wind on Mt Rokko",
   "p": "Skip the mountain. Walk to Nunobiki Falls from Shin-Kobe in the morning, then go to Steakland for lunch."
  },
  {
   "h": "You miss the 07:51 train on 29 Jan",
   "p": "Ask at the station ticket office for the next train that stops at Mishima; not every Shinkansen does. If it gets in before 11:20 you can still catch your bus. If not, a 12:20 bus reaches Kawaguchiko at 13:50, but you need to rebook the seat and it misses the 13:45 hotel shuttle, so tell the hotel or take a taxi."
  },
  {
   "h": "You miss the 15:10 bus on 31 Jan",
   "p": "Ask at the Kawaguchiko Station bus counter about the next bus to Gotemba. The outlets close at 19:00, so you may go straight to the hotel. Later buses to Gotemba Station were listed at 15:20, 16:20, 17:30 and 18:30."
  },
  {
   "h": "Rain in Osaka or Kyoto",
   "p": "Osaka: stay in the covered Shinsaibashi arcade. Kyoto: Nishiki Market and Kyoto Station are under cover, and Nijo Castle's palace is indoors."
  },
  {
   "h": "Lost passport",
   "p": "Report it at the nearest police box (koban), then contact the Singapore Embassy in Tokyo. You need a replacement travel document to fly home.",
   "links": [
    {
     "t": "Embassy in Tokyo",
     "u": "https://tokyo.mfa.gov.sg/"
    }
   ]
  },
  {
   "h": "Someone is ill or hurt",
   "p": "Call 119 for an ambulance, or the Japan Visitor Hotline (050-3816-2787) for help in English at any hour."
  }
 ],
 "know": [
  {
   "h": "Emergency numbers",
   "p": "Police 110. Fire and ambulance 119. Japan Visitor Hotline, 24 hours in English: 050-3816-2787."
  },
  {
   "h": "Entry",
   "p": "Singapore passport holders can visit for up to 90 days without a visa. On another passport, check your own rules.",
   "links": [
    {
     "t": "Embassy of Japan",
     "u": "https://www.sg.emb-japan.go.jp/itpr_en/visa_requirement.html"
    }
   ]
  },
  {
   "h": "Tax-free shopping changed",
   "p": "Since 1 Nov 2026 you pay the tax in the shop and get it back after a customs check at the airport. Do the check before your bags are checked in. If one item on a receipt is missing, that whole receipt is refused.",
   "links": [
    {
     "t": "Narita Airport",
     "u": "https://www.narita-airport.jp/en/news/refund/"
    }
   ]
  },
  {
   "h": "Cash",
   "p": "Carry some. Todai-ji takes cash only, and small shops may too. 7-Eleven ATMs take foreign cards."
  },
  {
   "h": "Kyoto hotel tax",
   "p": "Paid per person, per night, based on your share of the room price. Under ¥6,000: ¥200. ¥6,000 to ¥19,999: ¥400. ¥20,000 to ¥49,999: ¥1,000."
  },
  {
   "h": "Manners",
   "p": "Keep quiet on trains, queue on the marked lines, take your rubbish with you, and do not tip."
  },
  {
   "h": "Going back to Singapore",
   "p": "Citizens and PRs away for 2 days or more can bring back S$500 of new things each without GST. Work and student pass holders do not get this. Submit the free SG Arrival Card within 3 days before you land.",
   "links": [
    {
     "t": "Singapore Customs",
     "u": "https://www.customs.gov.sg/at-customs/arriving-in-singapore/duty-free-concession-gst-relief/"
    }
   ]
  }
 ],
 "before": [
  {
   "id": "p-passport",
   "t": "Check passports have enough validity",
   "why": "Many airlines want 6 months left on it.",
   "by": null
  },
  {
   "id": "p-beds",
   "t": "Book the missing nights",
   "why": "27 and 28 Jan in Kyoto, and 1 Feb.",
   "by": null
  },
  {
   "id": "p-insurance",
   "t": "Buy travel insurance",
   "why": "Buy it early so it also covers cancellation.",
   "by": null
  },
  {
   "id": "p-ghibli",
   "t": "Buy Ghibli Museum tickets",
   "why": "Sun 10 Jan, 09:00 Singapore time.",
   "by": "2027-01-10"
  },
  {
   "id": "p-usj",
   "t": "Buy USJ tickets and get the app",
   "why": "The app is where Super Nintendo World entry is handled.",
   "by": null
  },
  {
   "id": "p-buses",
   "t": "Book the train and two highway buses",
   "why": "29 and 31 Jan.",
   "by": "2027-01-15"
  },
  {
   "id": "p-esim",
   "t": "Get an eSIM or roaming plan",
   "why": "The rail pass QR code needs internet at the gate.",
   "by": "2027-01-20"
  },
  {
   "id": "p-vjw",
   "t": "Fill in Visit Japan Web",
   "why": "Gives one QR code for immigration and customs.",
   "by": "2027-01-20"
  },
  {
   "id": "p-money",
   "t": "Change some yen and tell your bank",
   "why": "Have cash for temples and small shops.",
   "by": "2027-01-20"
  },
  {
   "id": "p-sgac",
   "t": "Submit SG Arrival Card",
   "why": "Free, for the flight home. From 4 Feb.",
   "by": "2027-02-06"
  }
 ],
 "packing": [
  {
   "h": "Warm layers",
   "items": [
    "Down or padded jacket",
    "Heat-tech tops and leggings",
    "Fleece or jumper",
    "Gloves, beanie and scarf",
    "Thick socks",
    "Waterproof shoes with grip"
   ]
  },
  {
   "h": "Documents",
   "items": [
    "Passport",
    "Travel insurance details",
    "Hotel addresses in Japanese",
    "Credit card and some yen",
    "Printed copy of bookings"
   ]
  },
  {
   "h": "Tech",
   "items": [
    "Phone and charger",
    "Power bank (cabin bag only, 2 at most, do not use on the plane)",
    "Plug adaptor for Japan (two flat pins, Type A)",
    "eSIM set up"
   ]
  },
  {
   "h": "Handy",
   "items": [
    "Lip balm and moisturiser",
    "Heat packs (sold everywhere)",
    "Foldable bag for shopping",
    "Small bag for rubbish",
    "Personal medicine",
    "Coin purse"
   ]
  }
 ],
 "phrases": [
  {
   "jp": "すみません",
   "ro": "Sumimasen",
   "en": "Excuse me, or sorry",
   "g": "Basics"
  },
  {
   "jp": "ありがとうございます",
   "ro": "Arigatou gozaimasu",
   "en": "Thank you",
   "g": "Basics"
  },
  {
   "jp": "英語は話せますか？",
   "ro": "Eigo wa hanasemasu ka?",
   "en": "Do you speak English?",
   "g": "Basics"
  },
  {
   "jp": "トイレはどこですか？",
   "ro": "Toire wa doko desu ka?",
   "en": "Where is the toilet?",
   "g": "Basics"
  },
  {
   "jp": "四人です",
   "ro": "Yonin desu",
   "en": "There are four of us",
   "g": "Eating"
  },
  {
   "jp": "おすすめは何ですか？",
   "ro": "Osusume wa nan desu ka?",
   "en": "What do you recommend?",
   "g": "Eating"
  },
  {
   "jp": "これをください",
   "ro": "Kore o kudasai",
   "en": "This one, please",
   "g": "Eating"
  },
  {
   "jp": "お会計お願いします",
   "ro": "Okaikei onegai shimasu",
   "en": "The bill, please",
   "g": "Eating"
  },
  {
   "jp": "豚肉は入っていますか？",
   "ro": "Butaniku wa haitte imasu ka?",
   "en": "Does this have pork in it?",
   "g": "Eating"
  },
  {
   "jp": "アレルギーがあります",
   "ro": "Arerugii ga arimasu",
   "en": "I have an allergy",
   "g": "Eating"
  },
  {
   "jp": "ここまでお願いします",
   "ro": "Koko made onegai shimasu",
   "en": "Please take me here",
   "g": "Getting around"
  },
  {
   "jp": "このバスは河口湖駅に行きますか？",
   "ro": "Kono basu wa Kawaguchiko eki ni ikimasu ka?",
   "en": "Does this bus go to Kawaguchiko Station?",
   "g": "Getting around"
  },
  {
   "jp": "荷物を預かってもらえますか？",
   "ro": "Nimotsu o azukatte moraemasu ka?",
   "en": "Can you hold my luggage?",
   "g": "Getting around"
  },
  {
   "jp": "写真を撮ってもいいですか？",
   "ro": "Shashin o totte mo ii desu ka?",
   "en": "May I take a photo?",
   "g": "Getting around"
  },
  {
   "jp": "助けてください",
   "ro": "Tasukete kudasai",
   "en": "Please help me",
   "g": "Emergency"
  },
  {
   "jp": "病院に行きたいです",
   "ro": "Byouin ni ikitai desu",
   "en": "I need to go to a hospital",
   "g": "Emergency"
  }
 ],
 "links": [
  {
   "h": "Before you go",
   "items": [
    {
     "t": "Visit Japan Web",
     "u": "https://www.vjw.digital.go.jp/",
     "d": "Immigration and customs QR code"
    },
    {
     "t": "SG Arrival Card",
     "u": "https://eservices.ica.gov.sg/sgarrivalcard/",
     "d": "For the flight home, free"
    },
    {
     "t": "SmartEX",
     "u": "https://smart-ex.jp/en/",
     "d": "Shinkansen seats"
    }
   ]
  },
  {
   "h": "On the day",
   "items": [
    {
     "t": "Japan weather (JMA)",
     "u": "https://www.jma.go.jp/bosai/forecast/",
     "d": "Official forecast"
    },
    {
     "t": "Hakone Navi",
     "u": "https://www.hakonenavi.jp/international/en/",
     "d": "Ropeway and ship status"
    },
    {
     "t": "USJ",
     "u": "https://www.usj.co.jp/web/en/us",
     "d": "Hours, closures and tickets"
    }
   ]
  },
  {
   "h": "Passes",
   "items": [
    {
     "t": "JR Kansai Mini Pass",
     "u": "https://www.westjr.co.jp/global/en/ticket/westqr/kansaimini/",
     "d": "23 to 25 Jan"
    },
    {
     "t": "Mt Fuji buses",
     "u": "https://bus.fujikyu.co.jp/en/fujitour/",
     "d": "29 and 30 Jan"
    },
    {
     "t": "Hakone Freepass",
     "u": "https://www.hakonenavi.jp/international/en/discount_passes/free_pass",
     "d": "1 Feb"
    },
    {
     "t": "Enoshima-Kamakura Freepass",
     "u": "https://enokama.jp/tickets/freepass/",
     "d": "4 Feb"
    }
   ]
  }
 ],
 "photos": {
  "kix": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF%E5%85%A8%E4%BD%93%E5%86%99%E7%9C%9F20220811.jpg/1280px-%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF%E5%85%A8%E4%BD%93%E5%86%99%E7%9C%9F20220811.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Ankou1192",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF%E5%85%A8%E4%BD%93%E5%86%99%E7%9C%9F20220811.jpg",
   "alt": "Aerial view of Kansai International Airport on its artificial island in Osaka Bay, with the bridge to the mainland"
  },
  "osakacastle": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Osaka_Castle_2020%2C3.jpg/1280px-Osaka_Castle_2020%2C3.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Rebirth10",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Osaka_Castle_2020,3.jpg",
   "alt": "Osaka Castle main tower on its stone base under a deep blue sky, bare trees on both sides"
  },
  "uji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Uji_River_from_Uji_Bridge_20260922a.jpg/1280px-View_of_Uji_River_from_Uji_Bridge_20260922a.jpg",
   "w": 1280,
   "h": 853,
   "credit": "掬茶",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:View_of_Uji_River_from_Uji_Bridge_20260922a.jpg",
   "alt": "Wide view of the Uji River with wooded hills and riverside houses under a blue sky"
  },
  "dotonbori": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Glico_Running_Man_and_neon_billboards_at_night%2C_Dotonbori%2C_Osaka_2019-10-27.jpg/1280px-Glico_Running_Man_and_neon_billboards_at_night%2C_Dotonbori%2C_Osaka_2019-10-27.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Jcninoo",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Glico_Running_Man_and_neon_billboards_at_night,_Dotonbori,_Osaka_2019-10-27.jpg",
   "alt": "Neon billboards of Dotonbori at night, including the Glico running man"
  },
  "shinsaibashi": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Shinsaibashi_Suji_Shopping_Street_Osaka_Japan_by_Don_Ramey_Logan.jpg/1280px-Shinsaibashi_Suji_Shopping_Street_Osaka_Japan_by_Don_Ramey_Logan.jpg",
   "w": 1280,
   "h": 720,
   "credit": "Don Ramey Logan",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Shinsaibashi_Suji_Shopping_Street_Osaka_Japan_by_Don_Ramey_Logan.jpg",
   "alt": "Long covered shopping arcade of Shinsaibashi-suji lined with shop signs"
  },
  "narapark": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/The_grasslands_%2852125747849%29.jpg/1280px-The_grasslands_%2852125747849%29.jpg",
   "w": 1280,
   "h": 853,
   "credit": "nobu3withfoxy from Iga,Mie, Japan",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:The_grasslands_(52125747849).jpg",
   "alt": "A sika deer crossing a wide green lawn with large trees under a blue sky in Nara Park"
  },
  "kasuga": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nara_deer_between_stone_lanterns.jpg/1280px-Nara_deer_between_stone_lanterns.jpg",
   "w": 1280,
   "h": 853,
   "credit": "LynUratani",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Nara_deer_between_stone_lanterns.jpg",
   "alt": "A deer standing among rows of moss-covered stone lanterns at Kasuga Taisha"
  },
  "osakastation": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/JR_Osaka_Station_20151226.JPG/1280px-JR_Osaka_Station_20151226.JPG",
   "w": 1280,
   "h": 886,
   "credit": "KishujiRapid",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:JR_Osaka_Station_20151226.JPG",
   "alt": "Osaka Station's large sloping roof seen from above, surrounded by towers"
  },
  "rokko": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Views_from_Mount_Maya_Kobe_03.jpg/1280px-Views_from_Mount_Maya_Kobe_03.jpg",
   "w": 1280,
   "h": 804,
   "credit": "Kakidai",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Views_from_Mount_Maya_Kobe_03.jpg",
   "alt": "Night view of Kobe and the bay from the hills above the city, framed by a pine tree and moon"
  },
  "ikuta": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Ikuta-jinja%2C_haiden-2.jpg/1280px-Ikuta-jinja%2C_haiden-2.jpg",
   "w": 1280,
   "h": 851,
   "credit": "Saigen Jiro",
   "licence": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Ikuta-jinja,_haiden-2.jpg",
   "alt": "Vermilion main hall of Ikuta Shrine with a green roof under a blue sky"
  },
  "harborland": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2022_Kobe_Meriken_Park_001.jpg/1280px-2022_Kobe_Meriken_Park_001.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Naokijp",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:2022_Kobe_Meriken_Park_001.jpg",
   "alt": "Kobe port at night with lit buildings and coloured reflections on the water"
  },
  "usj": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Universal_Studios_Japan-Harry_Potter.jpg/1280px-Universal_Studios_Japan-Harry_Potter.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Csiiiyu",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Universal_Studios_Japan-Harry_Potter.jpg",
   "alt": "Hogwarts Castle at Universal Studios Japan against a cloudy blue sky"
  },
  "kiyomizu": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Pagoda_of_the_Kiyomizu-dera_temple_with_a_sight_on_Kyoto%2C_Japan.jpg/1280px-Pagoda_of_the_Kiyomizu-dera_temple_with_a_sight_on_Kyoto%2C_Japan.jpg",
   "w": 1280,
   "h": 960,
   "credit": "WorldContributor",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Pagoda_of_the_Kiyomizu-dera_temple_with_a_sight_on_Kyoto,_Japan.jpg",
   "alt": "Kiyomizu-dera's red pagoda against a winter evening sky, with Kyoto and mountains beyond"
  },
  "gion": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/%E5%85%83%E5%90%89%E7%94%BA.jpg/1280px-%E5%85%83%E5%90%89%E7%94%BA.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Imakoso",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%E5%85%83%E5%90%89%E7%94%BA.jpg",
   "alt": "Stone-paved Gion Shirakawa street with a small shrine, bare tree and old wooden houses"
  },
  "yasaka": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/JP_%E6%97%A5%E6%9C%AC_Japan_%E4%BA%AC%E9%83%BD_Kyoto_%E5%85%AB%E9%98%AA%E7%A5%9E%E7%A4%BE_Yasaka-Jinja_Shrine_1542pm_June_2026_N13P_239.jpg/1280px-JP_%E6%97%A5%E6%9C%AC_Japan_%E4%BA%AC%E9%83%BD_Kyoto_%E5%85%AB%E9%98%AA%E7%A5%9E%E7%A4%BE_Yasaka-Jinja_Shrine_1542pm_June_2026_N13P_239.jpg",
   "w": 1280,
   "h": 960,
   "credit": "HAGAT hOMSZE",
   "licence": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:JP_%E6%97%A5%E6%9C%AC_Japan_%E4%BA%AC%E9%83%BD_Kyoto_%E5%85%AB%E9%98%AA%E7%A5%9E%E7%A4%BE_Yasaka-Jinja_Shrine_1542pm_June_2026_N13P_239.jpg",
   "alt": "Dance stage of Yasaka Shrine hung with rows of white lanterns"
  },
  "kinkakuji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/%E9%87%91%E9%96%A3%E5%AF%BA_20260208_2.jpg/1280px-%E9%87%91%E9%96%A3%E5%AF%BA_20260208_2.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Lin Xiangru",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%E9%87%91%E9%96%A3%E5%AF%BA_20260208_2.jpg",
   "alt": "Snow-covered Golden Pavilion beside its pond during snowfall"
  },
  "gyukatsu": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/%E7%89%9B%E3%82%AB%E3%83%84%E4%BA%AC%E9%83%BD%E5%8B%9D%E7%89%9B%E3%81%AE%E5%92%8C%E7%89%9B%E3%82%AB%E3%83%84.jpg/1280px-%E7%89%9B%E3%82%AB%E3%83%84%E4%BA%AC%E9%83%BD%E5%8B%9D%E7%89%9B%E3%81%AE%E5%92%8C%E7%89%9B%E3%82%AB%E3%83%84.jpg",
   "w": 1280,
   "h": 959,
   "credit": "Gourmet police",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%E7%89%9B%E3%82%AB%E3%83%84%E4%BA%AC%E9%83%BD%E5%8B%9D%E7%89%9B%E3%81%AE%E5%92%8C%E7%89%9B%E3%82%AB%E3%83%84.jpg",
   "alt": "Sliced gyukatsu, breaded beef cutlet with a pink centre, with shredded cabbage"
  },
  "kenninji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/150124_Kenninji_Kyoto_Japan06s3.jpg/1280px-150124_Kenninji_Kyoto_Japan06s3.jpg",
   "w": 1280,
   "h": 853,
   "credit": "663highland",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:150124_Kenninji_Kyoto_Japan06s3.jpg",
   "alt": "Wooden gate of Kennin-ji temple under a blue winter sky"
  },
  "nijo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Pond_outside_Kyoto_Nijo_Castle.jpg/1280px-Pond_outside_Kyoto_Nijo_Castle.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Nacaru",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Pond_outside_Kyoto_Nijo_Castle.jpg",
   "alt": "Garden pond with a small stone bridge and clipped pines next to Nijo Castle"
  },
  "kawaguchikostation": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/20100728_Kawaguchiko_Station_6622.jpg/1280px-20100728_Kawaguchiko_Station_6622.jpg",
   "w": 1280,
   "h": 854,
   "credit": "Jakub Hałun",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:20100728_Kawaguchiko_Station_6622.jpg",
   "alt": "Kawaguchiko Station's brown-roofed building with Mount Fuji behind it"
  },
  "fujiyoshida": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Street_towards_Fuji_in_Shimoyoshida_3_in_Fujiyoshida%2C_Yamanashi%2C_Japan%2C_2024_May_-_3.jpg/1280px-Street_towards_Fuji_in_Shimoyoshida_3_in_Fujiyoshida%2C_Yamanashi%2C_Japan%2C_2024_May_-_3.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Ximonic (Simo Räsänen)",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Street_towards_Fuji_in_Shimoyoshida_3_in_Fujiyoshida,_Yamanashi,_Japan,_2024_May_-_3.jpg",
   "alt": "Narrow Honcho street in Fujiyoshida with snow-capped Mount Fuji at the far end"
  },
  "yamanaka": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Lake_Yamanaka_from_Mount_Myojin.jpg/1280px-Lake_Yamanaka_from_Mount_Myojin.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Alpsdake",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Lake_Yamanaka_from_Mount_Myojin.jpg",
   "alt": "Lake Yamanaka seen from a hillside of dry winter grass under a deep blue sky"
  },
  "sounzan": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/161223_Owakudani_Hakone_Japan04s3.jpg/1280px-161223_Owakudani_Hakone_Japan04s3.jpg",
   "w": 1280,
   "h": 853,
   "credit": "663highland",
   "licence": "CC BY 2.5",
   "page": "https://commons.wikimedia.org/wiki/File:161223_Owakudani_Hakone_Japan04s3.jpg",
   "alt": "Hakone Ropeway gondolas crossing a wooded mountain slope"
  },
  "owakudani": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/%C5%8Cwakudani_20211202-2.jpg/1280px-%C5%8Cwakudani_20211202-2.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Suicasmo",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:%C5%8Cwakudani_20211202-2.jpg",
   "alt": "Steam rising from the volcanic valley of Owakudani under a clear blue sky"
  },
  "ashi": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Lake_Ashi_From_north_to_south2023.jpg/1280px-Lake_Ashi_From_north_to_south2023.jpg",
   "w": 1280,
   "h": 720,
   "credit": "Charlie fong",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Lake_Ashi_From_north_to_south2023.jpg",
   "alt": "Lake Ashi stretching between forested hills, with a lakeside village"
  },
  "shibuya": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/SHIBUYA_TOKYO_JAPAN_%2854546556344%29.jpg/1280px-SHIBUYA_TOKYO_JAPAN_%2854546556344%29.jpg",
   "w": 1280,
   "h": 853,
   "credit": "ERIC SALARD",
   "licence": "CC BY-SA 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:SHIBUYA_TOKYO_JAPAN_(54546556344).jpg",
   "alt": "Daytime view over the buildings of Shibuya to the Shinjuku skyline"
  },
  "scramble": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Shibuya_2026-0807.jpg/1280px-Shibuya_2026-0807.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Kenkinau",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Shibuya_2026-0807.jpg",
   "alt": "Shibuya scramble crossing with large video screens in the early evening"
  },
  "shibuya109": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Shibuya_109_-_1.jpg/1280px-Shibuya_109_-_1.jpg",
   "w": 1280,
   "h": 844,
   "credit": "Kakidai",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Shibuya_109_-_1.jpg",
   "alt": "Shibuya 109 cylinder tower at the end of a street lined with billboards"
  },
  "sensoji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Asakusa_Senso-ji_2021-12_ac_%282%29.jpg/1280px-Asakusa_Senso-ji_2021-12_ac_%282%29.jpg",
   "w": 1280,
   "h": 851,
   "credit": "Asturio Cantabrio",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Asakusa_Senso-ji_2021-12_ac_(2).jpg",
   "alt": "Senso-ji's five-storey pagoda and Hozomon gate under a blue sky"
  },
  "ueno": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Evening_in_Ueno_Park_2025_April_12_various_05.jpg/1280px-Evening_in_Ueno_Park_2025_April_12_various_05.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Nesnad",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Evening_in_Ueno_Park_2025_April_12_various_05.jpg",
   "alt": "Shinobazu Pond in Ueno at dusk with Tokyo Skytree and city lights behind"
  },
  "akihabara": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Akihabara_Electric_Town%2C_Tokyo%2C_20240823_1617_5580.jpg/1280px-Akihabara_Electric_Town%2C_Tokyo%2C_20240823_1617_5580.jpg",
   "w": 1280,
   "h": 850,
   "credit": "Jakub Hałun",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Akihabara_Electric_Town,_Tokyo,_20240823_1617_5580.jpg",
   "alt": "Akihabara's Chuo-dori seen from above, with shop signs, traffic and the rail bridge"
  },
  "kamakurastation": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Kamakura_Station_East_Side_20261018.jpg/1280px-Kamakura_Station_East_Side_20261018.jpg",
   "w": 1280,
   "h": 960,
   "credit": "VZP10224",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kamakura_Station_East_Side_20261018.jpg",
   "alt": "Kamakura Station's gabled building with its small clock tower under a blue sky"
  },
  "enoshima": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/View_of_Mount_Fuji_from_Zushi_Marina.jpg/1280px-View_of_Mount_Fuji_from_Zushi_Marina.jpg",
   "w": 1280,
   "h": 960,
   "credit": "Quercus acuta",
   "licence": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_Zushi_Marina.jpg",
   "alt": "Enoshima island across the sea with snow-covered Mount Fuji behind, seen from a sea wall"
  },
  "kotokuin": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/230128_Kamakura_Daibutsu_Japan01s3.jpg/1280px-230128_Kamakura_Daibutsu_Japan01s3.jpg",
   "w": 1280,
   "h": 853,
   "credit": "663highland",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:230128_Kamakura_Daibutsu_Japan01s3.jpg",
   "alt": "The bronze Great Buddha of Kamakura against a clear blue sky"
  },
  "harajuku": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Harajuku_Station_2020-01-05.jpg/1280px-Harajuku_Station_2020-01-05.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Dick Thomas Johnson",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Harajuku_Station_2020-01-05.jpg",
   "alt": "Harajuku Station's old timbered building beside the new glass station, with people on the crossing"
  },
  "ghibli": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Ghibli_Museum_2024.JPG/1280px-Ghibli_Museum_2024.JPG",
   "w": 1280,
   "h": 960,
   "credit": "Fotointheworld",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Ghibli_Museum_2024.JPG",
   "alt": "Colourful curved exterior and ivy-covered walls of the Ghibli Museum in Mitaka"
  },
  "narita": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/NaritaTennamiAtT1.jpg/1280px-NaritaTennamiAtT1.jpg",
   "w": 1280,
   "h": 960,
   "credit": "7GIT",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:NaritaTennamiAtT1.jpg",
   "alt": "Aircraft at the gates of Narita Airport under a blue sky with clouds"
  },
  "todaiji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Nara%2C_Todai-ji_20140202.JPG/1280px-Nara%2C_Todai-ji_20140202.JPG",
   "w": 1280,
   "h": 853,
   "credit": "Degueulasse",
   "licence": "CC BY-SA 3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Nara,_Todai-ji_20140202.JPG",
   "alt": "Todai-ji's Great Buddha Hall and pine trees under falling snow"
  },
  "fushimi": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Kyoto-15_%2849166106566%29.jpg/1280px-Kyoto-15_%2849166106566%29.jpg",
   "w": 1280,
   "h": 854,
   "credit": "Rachelle Haun",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kyoto-15_(49166106566).jpg",
   "alt": "Tunnel of orange torii gates with black lettering climbing stone steps at Fushimi Inari"
  },
  "bamboo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Arashiyama_bamboo_forest_%2851473622790%29.jpg/1280px-Arashiyama_bamboo_forest_%2851473622790%29.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Raita Futo from Tokyo, Japan",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Arashiyama_bamboo_forest_(51473622790).jpg",
   "alt": "Path through the tall Arashiyama bamboo grove lined with brushwood fences"
  },
  "tenryuji": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Kyoto_%2853854318291%29.jpg/1280px-Kyoto_%2853854318291%29.jpg",
   "w": 1280,
   "h": 854,
   "credit": "David Lee from Redmond, WA, USA",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kyoto_(53854318291).jpg",
   "alt": "Sogenchi pond at Tenryu-ji reflecting the wooded hills of Arashiyama"
  },
  "kyotostation": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Kyoto_Station_at_night_%2830877805455%29.jpg/1280px-Kyoto_Station_at_night_%2830877805455%29.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Cheng-en Cheng from Taipei City, Taiwan",
   "licence": "CC BY-SA 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kyoto_Station_at_night_(30877805455).jpg",
   "alt": "Entrance of Kyoto Station lit at night with people passing"
  },
  "nishiki": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Nishiki_market_2024_Dec_31_various_12_07_20_215000.jpeg/1280px-Nishiki_market_2024_Dec_31_various_12_07_20_215000.jpeg",
   "w": 1280,
   "h": 960,
   "credit": "Nesnad",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Nishiki_market_2024_Dec_31_various_12_07_20_215000.jpeg",
   "alt": "Nishiki Market arcade under its red, yellow and green glass roof"
  },
  "sannenzaka": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Pedestrian_road_with_pavements_and_paper_umbrellas%2C_Higashiyama-ku%2C_Kyoto%2C_Japan%2C_early_morning.jpg/1280px-Pedestrian_road_with_pavements_and_paper_umbrellas%2C_Higashiyama-ku%2C_Kyoto%2C_Japan%2C_early_morning.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Basile Morin",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Pedestrian_road_with_pavements_and_paper_umbrellas,_Higashiyama-ku,_Kyoto,_Japan,_early_morning.jpg",
   "alt": "Stone-paved Ninenzaka slope lined with old wooden shops and white parasols"
  },
  "nankinmachi": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Kobe_Kobe_Chinatown_3.jpg/1280px-Kobe_Kobe_Chinatown_3.jpg",
   "w": 1280,
   "h": 729,
   "credit": "Zairon",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kobe_Kobe_Chinatown_3.jpg",
   "alt": "Gazebo in Nankinmachi square, Kobe's Chinatown, strung with red lanterns"
  },
  "oshino": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Oshino-Hakkai-Nakaike.jpg/1280px-Oshino-Hakkai-Nakaike.jpg",
   "w": 1280,
   "h": 853,
   "credit": "MaedaAkihiko",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Oshino-Hakkai-Nakaike.jpg",
   "alt": "Oshino Hakkai pond and thatched buildings with snow-capped Mount Fuji behind"
  },
  "kobebeef": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Marbled_beef.jpg/1280px-Marbled_beef.jpg",
   "w": 1280,
   "h": 853,
   "credit": "jit bag from Dublin, Ireland",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Marbled_beef.jpg",
   "alt": "A thick slab of heavily marbled Japanese beef on a wooden block"
  },
  "openair": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Les_quatre_Vertus_d%27A.Bourdelle_%28Hakone_open-air_museum%2C_Japon%29_%2842913478042%29.jpg/1280px-Les_quatre_Vertus_d%27A.Bourdelle_%28Hakone_open-air_museum%2C_Japon%29_%2842913478042%29.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Jean-Pierre Dalbéra",
   "licence": "CC BY 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Les_quatre_Vertus_d%27A.Bourdelle_(Hakone_open-air_museum,_Japon)_(42913478042).jpg",
   "alt": "Row of bronze figures on a terrace at the Hakone Open-Air Museum with green mountains behind"
  },
  "gorapark": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Fountain_in_Gora_Park_20211202.jpg/1280px-Fountain_in_Gora_Park_20211202.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Suicasmo",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Fountain_in_Gora_Park_20211202.jpg",
   "alt": "Round pond with a tall fountain at Gora Park, winter hills behind"
  },
  "shinjuku": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/2019-09-06_Kabukich%C5%8D_Ichiban-gai.jpg/1280px-2019-09-06_Kabukich%C5%8D_Ichiban-gai.jpg",
   "w": 1280,
   "h": 927,
   "credit": "Sergey Galyonkin",
   "licence": "CC BY-SA 2.0",
   "page": "https://commons.wikimedia.org/wiki/File:2019-09-06_Kabukich%C5%8D_Ichiban-gai.jpg",
   "alt": "Red Kabukicho Ichiban-gai arch glowing over a neon-lit street at night"
  },
  "nakamise": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Asakusa_Nakamise_2021-12_ac.jpg/1280px-Asakusa_Nakamise_2021-12_ac.jpg",
   "w": 1280,
   "h": 851,
   "credit": "Asturio Cantabrio",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Asakusa_Nakamise_2021-12_ac.jpg",
   "alt": "Nakamise shopping street hung with New Year decorations under a blue sky"
  },
  "kamakurakoko": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Enoshima_tram_2024_06.jpg/1280px-Enoshima_tram_2024_06.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Smiley.toerist",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Enoshima_tram_2024_06.jpg",
   "alt": "Green Enoden train running beside the sea near Kamakurakokomae"
  },
  "komachi": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Komachi_Street%2C_Kanagawa_02.jpg/1280px-Komachi_Street%2C_Kanagawa_02.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Σ64",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Komachi_Street,_Kanagawa_02.jpg",
   "alt": "Komachi-dori in Kamakura at dusk with warmly lit wooden shopfronts"
  },
  "gotemba": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Otome_toge_kara_no_Fuji_san_to_Gotemba_no_Machinami_20200217.jpg/1280px-Otome_toge_kara_no_Fuji_san_to_Gotemba_no_Machinami_20200217.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Makoto_Lab",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Otome_toge_kara_no_Fuji_san_to_Gotemba_no_Machinami_20200217.jpg",
   "alt": "Snow-capped Mount Fuji rising above Gotemba city under a blue sky"
  },
  "byodoin": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Phoenix_Hall%2C_Byodo-in%2C_November_2016_-01.jpg/1280px-Phoenix_Hall%2C_Byodo-in%2C_November_2016_-01.jpg",
   "w": 1280,
   "h": 669,
   "credit": "Martin Falbisoner",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Phoenix_Hall,_Byodo-in,_November_2016_-01.jpg",
   "alt": "The vermilion Phoenix Hall of Byodo-in and its twin corridors beside the pond under a blue sky"
  },
  "chureito": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg/1280px-Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg",
   "w": 1280,
   "h": 721,
   "credit": "Stjepko Krehula",
   "licence": "CC BY 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg",
   "alt": "The red Chureito Pagoda with snow-capped Mount Fuji and Fujiyoshida behind, bare winter trees below"
  },
  "oishipark": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mount_Fuji_from_Oishi_Park.jpg/1280px-Mount_Fuji_from_Oishi_Park.jpg",
   "w": 1280,
   "h": 853,
   "credit": "Alpsdake",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Mount_Fuji_from_Oishi_Park.jpg",
   "alt": "Mount Fuji across Lake Kawaguchi with shrubs and grasses on the Oishi Park shore"
  },
  "kawaguchiko": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Fuji_Kawaguchi_475.JPG/1280px-Fuji_Kawaguchi_475.JPG",
   "w": 1280,
   "h": 853,
   "credit": "Marion & Christoph Aistleitner",
   "licence": "CC0",
   "page": "https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_475.JPG",
   "alt": "Snow-capped Mount Fuji mirrored in the still water of Lake Kawaguchi"
  },
  "hakoneshrine": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/JP-Hakone-torii.jpg/1280px-JP-Hakone-torii.jpg",
   "w": 1280,
   "h": 850,
   "credit": "Bgabel",
   "licence": "CC BY-SA 3.0",
   "page": "https://commons.wikimedia.org/wiki/File:JP-Hakone-torii.jpg",
   "alt": "Hakone Shrine's vermilion torii standing in Lake Ashi in front of dark forest"
  },
  "shinkansen": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Series-N700S-J2.jpg/1280px-Series-N700S-J2.jpg",
   "w": 1280,
   "h": 854,
   "credit": "MaedaAkihiko",
   "licence": "CC BY-SA 4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Series-N700S-J2.jpg",
   "alt": "A white N700 series Shinkansen running beside a lake"
  }
 },
 "hero": [
  "kinkakuji",
  "kawaguchiko",
  "dotonbori",
  "chureito",
  "fushimi",
  "byodoin",
  "shinjuku"
 ]
};
