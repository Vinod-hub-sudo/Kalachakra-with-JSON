/* PanchTattva Features Module (v1.3.112)
 * - Rich 5-section Festival Guide (History, Why, To-Do, Famous For, Rituals)
 * - Authentic 8-Koota (36-Guna) Vivaha Pontana detailed calculator & explanations
 * - Zero-Knowledge Beginner's Guide to Vedic Jyothishyam (EN & TE)
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. RICH 5-SECTION FESTIVAL DETAILS (41 canonical festival keys)
   * ========================================================================= */
  const FEST_DETAIL_GUIDE = {
    bhogi: {
      historyEn: 'Bhogi marks the final day of Dhanurmasam and precedes Makara Sankranti. It honors Lord Indra (rain and abundance) and commemorates the divine wedding of Goda Devi (Andal) with Lord Ranganatha after her 30-day Thiruppavai vrata.',
      whyEn: 'To symbolically burn away past negativity, old burdens, and stagnation before the Sun enters Uttarayanam (northward auspicious journey), welcoming warmth, renewal, and fresh harvests.',
      todoEn: 'Wake before sunrise, light the Bhogi Mantalu bonfire using dried wood and cow-dung cakes, clean the courtyard, draw colorful Muggulu (rangoli) with Gobbemmalu, take an oil bath, wear new clothes, and bless young children with Bhogi Pallu in the evening.',
      famousEn: 'Dawn Bhogi Mantalu bonfires, vibrant Telugu courtyard muggulu with cow-dung Gobbemmalu, and the joyous evening Bhogi Pallu blessing ceremony for kids.',
      ritualsEn: 'Early morning Indra Puja & fire offering, Andal Kalyanam / Thiruppavai closing recitation, traditional Pongal & Pulihora naivedyam, and showering Regi Pallu (jujube berries), marigold petals, sugarcane bits, and coins over children.',
      historyTe: 'భోగి ధనుర్మాస ముగింపు దినం మరియు మకర సంక్రాంతికి ముందు రోజు. వర్ష దేవుడైన ఇంద్రుడిని గౌరవించడంతో పాటు, 30 రోజుల తిరుప్పావై వ్రతం అనంతరం గోదాదేవి (ఆండాళ్) శ్రీరంగనాథుని పరిణయమాడిన శుభదినంగా జరుపుకుంటారు.',
      whyTe: 'ఉత్తరాయణ పుణ్యకాల ప్రారంభానికి ముందు పాత ప్రతికూల ఆలోచనలు, మలినాలను తొలగించుకుని, కొత్త ఉత్సాహం, సస్యసమృద్ధి మరియు ఆరోగ్యాన్ని ఆహ్వానించడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున నిద్రలేచి భోగి మంటలు వేయడం, ఇంటి ముందు కళ్లాపి చల్లి రంగవల్లులు (ముగ్గులు) & గొబ్బెమ్మలు పెట్టడం, అభ్యంగన స్నానం, కొత్త బట్టలు ధరించడం మరియు సాయంత్రం పిల్లలకు భోగి పండ్లు పోయడం.',
      famousTe: 'ఉదయాన్నే భోగి మంటలు, అందమైన ముగ్గులు-గొబ్బెమ్మలు మరియు సాయంత్రం చిన్నారులకు రేగిపండ్లతో నిర్వహించే భోగిపండ్ల వేడుకకు ప్రసిద్ధి.',
      ritualsTe: 'తెల్లవారుజామున ఇంద్ర పూజ, ఆండాళ్ కల్యాణం / తిరుప్పావై ముగింపు పారాయణం, పులగం/పొంగలి నైవేద్యం, మరియు పిల్లల తలపై రేగిపండ్లు, చెరుకు ముక్కలు, పూలు, నాణేలు పోసి ఆశీర్వదించడం.'
    },
    sankranti: {
      historyEn: 'Makara Sankranti marks the astronomical transition (Sankramana) of the Sun into Makara Rashi (Capricorn), beginning the sacred six-month Uttarayanam period revered since the Mahabharata (Bhishma Pitamaha waited for Uttarayanam).',
      whyEn: 'Celebrates gratitude to Surya Bhagavan (Sun God), farmers, and nature for the winter harvest, while welcoming longer, brighter days and spiritual merit.',
      todoEn: 'Perform sesame (til) oil bath, offer Surya Arghyam at sunrise, wear traditional attire, visit elders, fly kites, prepare sweet Pongal/Ariselu/Sakinalu, and practice daanam (charity of sesame, jaggery, rice, and blankets).',
      famousEn: 'Three-to-four day Telugu harvest celebration, Haridasu & Gangireddulu visits, colorful Muggulu contests, Sakinalu/Ariselu sweets, and kite-flying festivals across India.',
      ritualsEn: 'Surya Puja & Arghyam, Pitru Tarpanam (offering water with sesame seeds to ancestors), sharing Til-Gud (sesame-jaggery) for sweet speech, Gau Puja, and offering Chakkera Pongali to Lord Surya & Narayana.',
      historyTe: 'సూర్యుడు మకర రాశిలోకి ప్రవేశించే పుణ్యదినం మకర సంక్రాంతి. ఆరు నెలల ఉత్తరాయణ పుణ్యకాలం ప్రారంభమయ్యే ఈ రోజు కోసం భీష్మ పితామహుడు కూడా వేచి ఉన్నట్లు మహాభారతం చెబుతోంది.',
      whyTe: 'పంట చేతికి వచ్చిన ఆనందంలో సూర్య భగవానుడికి, ప్రకృతికి మరియు రైతన్నలకు కృతజ్ఞతలు తెలియజేయడానికి, దానధర్మాల ద్వారా పుణ్యం పొందడానికి జరుపుకుంటారు.',
      todoTe: 'నువ్వుల నూనెతో అభ్యంగన స్నానం, సూర్యార్ఘ్యం, పెద్దల ఆశీస్సులు తీసుకోవడం, సకినాలు-అరిసెలు-పొంగలి వంటి పిండివంటలు చేయడం, గాలిపటాలు ఎగురవేయడం మరియు నువ్వులు-బెల్లం-ధాన్యాలు దానం చేయడం.',
      famousTe: 'హరిదాసుల కీర్తనలు, గంగిరెద్దుల సందడి, రంగురంగుల ముగ్గులు, సకినాలు-అరిసెలు మరియు ఆకాశమంతా గాలిపటాల వేడుకలకు ప్రసిద్ధి.',
      ritualsTe: 'సూర్య నారాయణ పూజ, పితృ తర్పణాలు (నువ్వులతో), నువ్వుల-బెల్లం పంచుకోవడం, గోపూజ మరియు చక్కెర పొంగలి నైవేద్యం.'
    },
    kanuma: {
      historyEn: 'Kanuma (the third day of the Sankranti festival) is rooted in India’s agrarian heritage and recalls Lord Krishna lifting Govardhana Hill to shield cows and villagers from torrential rain.',
      whyEn: 'To express heartfelt gratitude to cattle (cows and bullocks), farm workers, and companions who sustain agriculture and family livelihoods year-round.',
      todoEn: 'Bathe and decorate cows/bullocks with turmeric, kumkum, bells, and garlands; feed them green fodder and festive rice; avoid long unnecessary travel (traditional Telugu proverb says even crows don’t move on Kanuma); enjoy family meals together.',
      famousEn: 'Elaborately decorated Gomata & bullocks, Pasuvula Panduga (Cattle Festival), and warm family get-togethers with festive feasts.',
      ritualsEn: 'Gau Puja & Govardhana Puja, applying turmeric-kumkum tilak to cattle horns, lighting camphor harathi, and serving cooked rice mixed with festive offerings to animals and birds.',
      historyTe: 'సంక్రాంతి మరుసటి రోజు కనుమ పండుగ. వ్యవసాయ సంస్కృతికి ప్రతీకగా, గోకులంలో శ్రీకృష్ణుడు గోవర్ధన గిరిని ఎత్తి గోవులను రక్షించిన ఘట్టాన్ని స్మరించుకుంటారు.',
      whyTe: 'ఏడాది పొడవునా పొలంలో శ్రమించి కుటుంబానికి అండగా నిలిచే గోవులు, ఎద్దులు మరియు పశువులకు కృతజ్ఞత తెలియజేయడానికి జరుపుకుంటారు.',
      todoTe: 'పశువులను శుభ్రంగా కడిగి పసుపు, కుంకుమ, పూలమాలలు, గజ్జెలతో అలంకరించి ఆహారం పెట్టడం; కుటుంబ సమేతంగా కలిసి భోజనం చేయడం; కనుమ నాడు కాకి కూడా కదలదనే సంప్రదాయ ప్రకారం దూర ప్రయాణాలు వాయిదా వేయడం.',
      famousTe: 'పశువుల పండుగ, అలంకరించిన గోవుల దర్శనం మరియు కుటుంబ కలయిక విందులకు ప్రసిద్ధి.',
      ritualsTe: 'గోపూజ, గోవర్ధన పూజ, గోవుల కొమ్ములకు పసుపు-కుంకుమ పెట్టడం, కర్పూర హారతి, మరియు అన్నం-గారెలు నైవేద్యం.'
    },
    ratha_saptami: {
      historyEn: 'Magha Shukla Saptami marks Surya Jayanti — the cosmic day Lord Surya began illuminating the universe seated in his seven-horse golden chariot (Ratha), symbolizing the seven days of the week and seven colors of light.',
      whyEn: 'To pray to the Sun God for vitality, sharp eyesight, good health, mental clarity, and liberation from ailments.',
      todoEn: 'Take the sacred sunrise bath placing 7 Jilledu (Ark/Calotropis) leaves and Regi berries on head, shoulders, knees, and feet; offer red flowers and Surya Arghyam; recite Aditya Hrudayam.',
      famousEn: 'Grand Tirumala Ratha Saptami ("Mini Brahmotsavam") with seven Vahana processions of Lord Malayappa Swamy in a single day.',
      ritualsEn: 'Arka Patra Snanam, Surya Namaskaram (12 sets), Aditya Hrudayam & Surya Ashtakam parayanam, boiling milk with rice in an earthen pot outdoors (Paramannam), and donating wheat, jaggery, or copper.',
      historyTe: 'మాఘ శుద్ధ సప్తమి సూర్య భగవానుని జయంతి (రథసప్తమి). సప్త అశ్వాలతో కూడిన బంగారు రథంపై సూర్యుడు విశ్వానికి వెలుగును ప్రసాదించడం ప్రారంభించిన పుణ్యదినం.',
      whyTe: 'ఆరోగ్యం, తేజస్సు, నేత్రశక్తి, దీర్ఘాయుష్షు మరియు మానసిక ప్రశాంతత కోసం సూర్య నారాయణుని ఆరాధించడానికి జరుపుకుంటారు.',
      todoTe: 'సూర్యోదయ సమయంలో 7 జిల్లేడు ఆకులు, రేగిపండ్లు తలపై-భుజాలపై-మోకాళ్లపై-పాదాలపై ఉంచి స్నానం చేయడం; ఎర్రని పూలతో సూర్యార్ఘ్యం ఇవ్వడం; ఆదిత్య హృదయం పఠించడం.',
      famousTe: 'తిరుమలలో ఒకే రోజు ఏడు వాహన సేవలతో జరిగే "చిన్న బ్రహ్మోత్సవం" మరియు జిల్లేడు ఆకుల పవిత్ర స్నానానికి ప్రసిద్ధి.',
      ritualsTe: 'అర్కపత్ర స్నానం, 12 సూర్య నమస్కారాలు, ఆదిత్య హృదయ పారాయణం, ఆరుబయట మట్టికుండలో పాలపొంగలి చేసి సూర్యునికి నైవేద్యం పెట్టడం.'
    },
    vasant_panchami: {
      historyEn: 'Magha Shukla Panchami celebrates the emergence of Goddess Saraswati, the embodiment of Vedic wisdom, music, arts, and speech, and marks the serene arrival of Vasanta (Spring).',
      whyEn: 'To seek blessings of Goddess Saraswati for intellect, focus, artistic mastery, and auspicious educational beginnings.',
      todoEn: 'Dress in yellow or white attire, clean books/notebooks/musical instruments, perform Saraswati Puja, and conduct Aksharabhyasam (first sacred letters) for young children.',
      famousEn: 'Massive Aksharabhyasam ceremonies at Basara Gnana Saraswati Temple (Telangana) and Wargal, plus vibrant yellow floral decorations.',
      ritualsEn: 'Offering yellow flowers, turmeric rice, honey, and Kesari/sweet rice; placing books and pens before the deity; reciting Saraswati Vandana & Ashtakam.',
      historyTe: 'మాఘ శుద్ధ పంచమి జ్ఞానం, సంగీతం, కళలకు అధిదేవత అయిన శ్రీ సరస్వతీ దేవి ఆవిర్భవించిన పుణ్యదినం. వసంత ఋతువు ఆగమనాన్ని కూడా సూచిస్తుంది.',
      whyTe: 'విద్య, బుద్ధి, జ్ఞాపకశక్తి, కళా నైపుణ్యం మరియు పిల్లల విద్యాభ్యాస శుభారంభం కోసం జరుపుకుంటారు.',
      todoTe: 'పసుపు లేదా తెలుపు వస్త్రాలు ధరించడం, పుస్తకాలు-వాద్యాలు శుభ్రం చేసి సరస్వతీ మాత ముందు ఉంచి పూజించడం, చిన్నారులకు అక్షరాభ్యాసం చేయించడం.',
      famousTe: 'తెలంగాణలోని బాసర శ్రీ జ్ఞాన సరస్వతీ ఆలయం, వర్గల్ క్షేత్రంలో జరిగే సామూహిక అక్షరాభ్యాస వేడుకలకు ప్రసిద్ధి.',
      ritualsTe: 'పసుపు పూలు, తేనె, కేసరి/దధ్యోదనం నైవేద్యం, సరస్వతీ వందనం-అష్టకం పారాయణం, బియ్యంపై "ఓం" అక్షరంతో అక్షరాభ్యాసం.'
    },
    maha_shivaratri: {
      historyEn: 'Magha/Phalguna Krishna Chaturdashi marks the Great Night of Lord Shiva — celebrating the cosmic Tandava of creation-preservation-dissolution, the emergence of the infinite Jyotirlinga (Lingodbhavam), and the divine wedding of Shiva and Parvati.',
      whyEn: 'To transcend inner darkness/ignorance through fasting (Upavasa), night-long vigil (Jagaram), and deep devotion to Lord Shiva.',
      todoEn: 'Observe a light/satvic or nirjala fast, take a purifying bath, visit Shiva temples, offer Bilva leaves and water/milk Abhishekam, stay awake during the four Yamas (praharas) chanting "Om Namah Shivaya", and break the fast after sunrise.',
      famousEn: 'Midnight Lingodbhava Darshanam, four-prahara Rudrabhishekam, grand yatras at Srisailam, Vemulawada, Kaleshwaram, and Srikalahasti.',
      ritualsEn: 'Panchamrita Abhishekam (milk, curd, ghee, honey, sugar), Bilva Archana, Rudram/Chamakam & Lingashtakam chanting, lighting ghee lamps all night, and meditating during Nishita/Lingodbhava Kalam.',
      historyTe: 'మాఘ/ఫాల్గుణ బహుళ చతుర్దశి పరమశివుని మహా పర్వదినం. ఆదిఅంతాలు లేని జ్యోతిర్లింగం ఆవిర్భవించిన (లింగోద్భవం), శివపార్వతుల కల్యాణం జరిగిన పవిత్ర రాత్రి.',
      whyTe: 'అజ్ఞానమనే చీకటిని తొలగించుకుని ఆత్మజ్ఞానం, మోక్షం, మానసిక ప్రశాంతత పొందడానికి ఉపవాసం, జాగరణతో శివుని ఆరాధిస్తారు.',
      todoTe: 'ఉపవాసం ఉండటం, బిల్వదళాలు-నీరు-పాలతో శివాభిషేకం చేయడం, రాత్రంతా జాగరణ ఉండి "ఓం నమః శివాయ" పంచాక్షరి జపించడం, మరుసటి రోజు సూర్యోదయం తర్వాత పారణ చేయడం.',
      famousTe: 'అర్ధరాత్రి లింగోద్భవ దర్శనం, నాలుగు జాముల రుద్రాభిషేకాలు, శ్రీశైలం-వేములవాడ-కాళేశ్వరం-శ్రీకాళహస్తి మహా జాతరలకు ప్రసిద్ధి.',
      ritualsTe: 'పంచామృత అభిషేకం, బిల్వార్చన, శ్రీరుద్రం-చమకం-లింగాష్టకం పారాయణం, దీపారాధన మరియు నిశీథ/లింగోద్భవ కాల ధ్యానం.'
    },
    holi: {
      historyEn: 'Phalguna Pournami celebrates the triumph of pure devotion over ego through Bhakta Prahlada’s protection when Holika perished in fire, alongside Radha-Krishna’s joyful spring colors in Vrindavan.',
      whyEn: 'To burn away jealousy, anger, and past grudges during Holika Dahan and celebrate forgiveness, unity, and joyful spring renewal.',
      todoEn: 'Light the Holika bonfire on the eve (Kamuni Pournami), use natural herbal/organic colors (palash, turmeric, sandalwood), greet friends warmly, and enjoy sweet Gujiya/Thandai/Puran Poli.',
      famousEn: 'Vibrant gulal color play, Kamuni Dahanam bonfires, community dances, and joyful spring camaraderie across India.',
      ritualsEn: 'Holika Dahan parikrama offering roasted wheat/gram/coconut, morning color blessings to elders, Krishna Puja, and distributing sweets.',
      historyTe: 'ఫాల్గుణ పౌర్ణమి నాడు భక్త ప్రహ్లాదుడిని రక్షించి హోలికను దహనం చేసిన ఘట్టానికి, అలాగే వృందావనంలో రాధాకృష్ణుల వసంత రంగుల లీలకు ప్రతీక.',
      whyTe: 'అహంకారం, ద్వేషాలను దహనం చేసి క్షమ, స్నేహం, ఆనందం మరియు వసంత ఉత్సాహాన్ని పంచుకోవడానికి జరుపుకుంటారు.',
      todoTe: 'ముందురోజు సాయంత్రం కాముని దహనం (హోలికా దహన్) నిర్వహించడం, సహజ రంగులతో ఆడటం, కుటుంబం-మిత్రులతో ఆనందంగా కలిసి మిఠాయిలు పంచుకోవడం.',
      famousTe: 'రంగురంగుల గులాల్ ఆటలు, కాముని దహనం, వసంత గీతాలు మరియు సమిష్టి ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'హోలికా దహన ప్రదక్షిణ, వేప/కొబ్బరి/ధాన్యాల అర్పణ, పెద్దలకు రంగులతో ఆశీర్వాదం, కృష్ణ పూజ.'
    },
    ugadi: {
      historyEn: 'Chaitra Shukla Padyami marks the Telugu & Kannada New Year — the cosmic day Lord Brahma began creating the universe and the start of the ancient Shalivahana Era.',
      whyEn: 'To embrace the new year with equanimity (accepting all six emotions of life) and plan the year ahead with wisdom from the new Panchangam.',
      todoEn: 'Oil bath at dawn, decorate doorways with fresh mango leaf toranams, draw muggulu, wear new clothes, eat Ugadi Pachadi on an empty stomach, and listen to Panchanga Shravanam.',
      famousEn: 'Signature six-taste Ugadi Pachadi (sweet, sour, bitter, spicy, salty, tangy) and temple Panchanga Shravanam forecasts.',
      ritualsEn: 'Mangala Snanam, Toranam tying, Ishta Devata & Ganesha Puja, offering Ugadi Pachadi & Bobbatlu (Bakshalu) naivedyam, and evening Panchanga Shravanam.',
      historyTe: 'చైత్ర శుద్ధ పాడ్యమి తెలుగువారి నూతన సంవత్సరం (ఉగాది). బ్రహ్మదేవుడు సృష్టిని ప్రారంభించిన మరియు శాలివాహన శకం ఆరంభమైన పుణ్యదినం.',
      whyTe: 'జీవితంలోని సుఖదుఃఖాలన్నింటినీ సమానంగా స్వీకరిస్తూ కొత్త సంవత్సరాన్ని శుభప్రదంగా, జ్ఞానంతో ప్రారంభించడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున అభ్యంగన స్నానం, గుమ్మానికి మామిడి తోరణాలు కట్టడం, కొత్త బట్టలు ధరించడం, షడ్రుచుల ఉగాది పచ్చడి స్వీకరించడం మరియు పంచాంగ శ్రవణం వినడం.',
      famousTe: 'ఆరు రుచుల (తీపి, పులుపు, చేదు, కారం, ఉప్పు, వగరు) ఉగాది పచ్చడి మరియు పండితుల పంచాంగ శ్రవణానికి ప్రసిద్ధి.',
      ritualsTe: 'మంగళ స్నానం, గణపతి & ఇష్టదైవ పూజ, ఉగాది పచ్చడి & భక్ష్యాల నైవేద్యం, ఆలయాలలో పంచాంగ శ్రవణం.'
    },
    rama_navami: {
      historyEn: 'Chaitra Shukla Navami marks the birth of Lord Sri Rama — the 7th Avatar of Vishnu — to King Dasharatha and Queen Kausalya in Ayodhya during Punarvasu Nakshatra at Abhijit Muhurtham.',
      whyEn: 'To celebrate Maryada Purushottama Sri Rama’s timeless ideals of truth (Satya), duty (Dharma), compassion, and ideal family life.',
      todoEn: 'Clean the home altar, chant Sri Rama Raksha Stotram / Sundarakanda, prepare Panakam (jaggery-pepper drink), Vadapappu (soaked moong dal), and Chalimidi, and participate in Sita Rama Kalyanam.',
      famousEn: 'Iconic Bhadrachalam Sita Rama Kalyanam (Telangana), Ayodhya Ram Lalla Surya Tilak, and refreshing summer distribution of Panakam & Vadapappu.',
      ritualsEn: 'Noon Abhijit Muhurtham Rama Janana Puja, Sita-Rama Kalyana Mahotsavam, Ramayana / Hanuman Chalisa parayanam, offering Panakam, Vadapappu & buttermilk to devotees.',
      historyTe: 'చైత్ర శుద్ధ నవమి పునర్వసు నక్షత్రంలో, అభిజిత్ ముహూర్తంలో అయోధ్యలో దశరథ-కౌసల్యలకు శ్రీరామచంద్రుడు అవతరించిన శుభదినం.',
      whyTe: 'సత్యం, ధర్మం, కర్తవ్య నిష్ఠ మరియు ఆదర్శ కుటుంబ విలువలకు ప్రతీక అయిన శ్రీరాముని ఆదర్శాలను స్మరించుకోవడానికి జరుపుకుంటారు.',
      todoTe: 'ఇంటిని శుభ్రం చేసి రామపూజ చేయడం, రామరక్షా స్తోత్రం/సుందరకాండ పారాయణం, పానకం-వడపప్పు-చలిమిడి తయారు చేయడం మరియు సీతారామ కల్యాణంలో పాల్గొనడం.',
      famousTe: 'భద్రాచలం సీతారామ కల్యాణ మహోత్సవం మరియు వేసవిలో భక్తులకు పంచే పానకం-వడపప్పు ప్రసాదానికి ప్రసిద్ధి.',
      ritualsTe: 'మధ్యాహ్నం అభిజిత్ ముహూర్తంలో రామజనన పూజ, సీతారామ కల్యాణం, హనుమాన్ చాలీసా పారాయణం, పానకం-వడపప్పు-మజ్జిగ దానం.'
    },
    hanuman_jayanti: {
      historyEn: 'Commemorates the birth and immortal glory of Lord Hanuman (Anjaneya Swamy), ardent devotee of Sri Rama, celebrated on Chaitra Pournami (North) and Vaishakha Bahula Dashami (Telugu states).',
      whyEn: 'To pray for unwavering devotion, courage, physical-mental strength, discipline, and protection from fears and obstacles.',
      todoEn: 'Visit Hanuman temples early, light a sesame oil lamp, offer orange/sindoor, betel-leaf garland (Tamalapakula Mala), recite Hanuman Chalisa & Sundarakanda, and practice charity.',
      famousEn: 'Sindoor alankaram, 108/41-day Hanuman Deeksha conclusions, Kondagattu & Karmanghat Hanuman temple utsavams.',
      ritualsEn: 'Chanting Hanuman Chalisa (11 or 108 times), Panchamrita/Sindoor Abhishekam, offering Vada Mala or Banana/Jaggery naivedyam, and evening Harathi.',
      historyTe: 'శ్రీరామ పరమ భక్తుడైన శ్రీ ఆంజనేయ స్వామి ఆవిర్భావ దినం (చైత్ర పౌర్ణమి మరియు తెలుగు రాష్ట్రాలలో వైశాఖ బహుళ దశమి).',
      whyTe: 'అచంచల భక్తి, ధైర్యం, బలం, క్రమశిక్షణ మరియు భయ-ఆటంకాల నుండి రక్షణ కోసం హనుమంతుని ఆరాధిస్తారు.',
      todoTe: 'హనుమాన్ ఆలయ దర్శనం, నువ్వుల నూనె దీపారాధన, తమలపాకుల మాల/వడమాల సమర్పణ, హనుమాన్ చాలీసా-సుందరకాండ పారాయణం చేయడం.',
      famousTe: 'సింధూర అలంకారం, కొండగట్టు-కర్మన్‌ఘాట్ హనుమాన్ ఉత్సవాలు మరియు హనుమాన్ దీక్షా విరమణలకు ప్రసిద్ధి.',
      ritualsTe: 'సింధూర/పంచామృత అభిషేకం, తమలపాకుల పూజ, హనుమాన్ చాలీసా జపం, అరటిపండ్లు-బెల్లం-గారెల నైవేద్యం.'
    },
    akshaya_tritiya: {
      historyEn: 'Vaishakha Shukla Tritiya is the auspicious day whose virtue ("Akshaya") never diminishes — associated with the start of Treta Yuga, Sage Veda Vyasa dictating the Mahabharata to Lord Ganesha, and Lord Krishna gifting the Akshaya Patra to Draupadi.',
      whyEn: 'To perform lasting good deeds, charity, spiritual sadhana, and auspicious investments that multiply steadily over time.',
      todoEn: 'Wake early, offer charity (Annadanam, water pots, buttermilk, footwear, umbrellas for summer), worship Lakshmi-Narayana, and begin constructive long-term plans or savings.',
      famousEn: 'Simhachalam Varaha Lakshmi Narasimha Chandanotsavam (annual Nijaroopa Darshanam) and auspicious beginnings/prosperity purchases.',
      ritualsEn: 'Lakshmi-Kubera & Vishnu Puja, offering Kheer/fruits, Kanakadhara Stotram recitation, and meaningful Daanam to the needy.',
      historyTe: 'వైశాఖ శుద్ధ తృతీయ ఎప్పటికీ తరగని పుణ్యాన్ని ("అక్షయం") ఇచ్చే రోజు. త్రేతాయుగ ప్రారంభం, వ్యాస-గణేశ మహాభారత రచన ప్రారంభం, ద్రౌపదికి అక్షయపాత్ర లభించిన పుణ్యదినం.',
      whyTe: 'తరిగిపోని ఐశ్వర్యం, జ్ఞానం, ధర్మబద్ధమైన సంపద మరియు శాశ్వత పుణ్యఫలం పొందడానికి జరుపుకుంటారు.',
      todoTe: 'అన్నదానం, వేసవిలో మంచినీరు-మజ్జిగ-గొడుగులు-పాదరక్షల దానం, లక్ష్మీనారాయణ పూజ మరియు దీర్ఘకాలిక శుభ ఆరంభాలు చేయడం.',
      famousTe: 'సింహాచలం శ్రీ వరాహ లక్ష్మీనృసింహ స్వామి వారి చందనోత్సవం (నిజరూప దర్శనం) మరియు శుభ కొనుగోళ్లకు ప్రసిద్ధి.',
      ritualsTe: 'విష్ణు-లక్ష్మీ-కుబేర పూజ, కనకధారా స్తోత్ర పారాయణం, పాయసం నైవేద్యం మరియు దానధర్మాలు.'
    },
    narasimha_jayanti: {
      historyEn: 'Vaishakha Shukla Chaturdashi twilight marks the fierce yet compassionate incarnation of Lord Vishnu as Sri Narasimha from a pillar to protect young devotee Prahlada and vanquish Hiranyakashipu.',
      whyEn: 'To cultivate fearless faith, remove negativity/obstacles, and seek Lord Lakshmi Narasimha’s swift protection.',
      todoEn: 'Fast during the day, chant Ugram Veeram or Lakshmi Narasimha Karavalamba Stotram, perform special puja at Godhuli (twilight/sunset), and offer Panakam.',
      famousEn: 'Twilight Stambhodbhava worship and grand celebrations at Yadadri (Yadagirigutta), Ahobilam, and Simhachalam.',
      ritualsEn: 'Evening Sankalpa & Abhishekam, offering Panakam/Vadapappu/sweet Pongal, Narasimha Kavacham & Ashtottaram chanting, and breaking fast after sunset puja.',
      historyTe: 'వైశాఖ శుద్ధ చతుర్దశి సంధ్యా సమయంలో భక్త ప్రహ్లాదుని రక్షించడానికి శ్రీమహావిష్ణువు స్తంభం నుండి నృసింహ రూపంలో ఆవిర్భవించిన దినం.',
      whyTe: 'భయనివారణ, ధైర్యం, శత్రు/దోష నివారణ మరియు శరణాగతి భక్తి కోసం లక్ష్మీ నృసింహుని ఆరాధిస్తారు.',
      todoTe: 'పగటిపూట ఉపవాసం, సంధ్యా సమయంలో (గోధూళి వేళ) నృసింహ పూజ, కరావలంబ స్తోత్రం/ఉగ్రం వీరం జపం మరియు పానకం నైవేద్యం.',
      famousTe: 'యాదాద్రి (యాదగిరిగుట్ట), అహోబిలం మరియు సింహాచల క్షేత్రాలలో జరిగే వైభవోపేత ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'సాయంత్రం అభిషేకం, లక్ష్మీ నృసింహ అష్టోత్తరం-కరావలంబ స్తోత్ర పారాయణం, పానకం-వడపప్పు-పాయసం నైవేద్యం.'
    },
    toli_ekadashi: {
      historyEn: 'Ashadha Shukla Ekadashi (Devshayani / Shayani Ekadashi) marks the beginning of the sacred four-month Chaturmasya period when Lord Maha Vishnu enters Yoga Nidra on Adisesha.',
      whyEn: 'To begin four months of heightened spiritual discipline, simplicity, mindful eating, and inner contemplation.',
      todoEn: 'Observe Ekadashi fasting (avoiding grains), offer Tulasi leaves to Lord Vishnu, recite Vishnu Sahasranamam, prepare Pela Pindi (roasted jowar flour & jaggery) in Telugu homes, and break fast on Dwadashi.',
      famousEn: 'Traditional Telugu "Pela Pindi" offering, Pandharpur Ashadhi Vari pilgrimage, and the start of Chaturmasya Vratam.',
      ritualsEn: 'Maha Vishnu Tulasi Archana, Vishnu Sahasranamam parayanam, lighting ghee deepam, and Dwadashi parana.',
      historyTe: 'ఆషాఢ శుద్ధ ఏకాదశి (శయన/తొలి ఏకాదశి). శ్రీమహావిష్ణువు క్షీరసాగరంపై యోగనిద్రకు ఉపక్రమించే పవిత్ర చాతుర్మాస్య ప్రారంభ దినం.',
      whyTe: 'తదుపరి నాలుగు నెలలు ఆధ్యాత్మిక క్రమశిక్షణ, సాత్విక ఆహారం, భక్తి-ధ్యానాలకు నాంది పలకడానికి జరుపుకుంటారు.',
      todoTe: 'ఏకాదశి ఉపవాసం, విష్ణువుకు తులసీ దళాల పూజ, విష్ణు సహస్రనామ పారాయణం, తెలుగు ఇళ్లలో "పేలపిండి" తయారు చేయడం, ద్వాదశి నాడు పారణ చేయడం.',
      famousTe: 'తెలుగు వారి సంప్రదాయ పేలపిండి ప్రసాదం మరియు మహారాష్ట్రలోని పంఢర్‌పూర్ వారి యాత్రకు ప్రసిద్ధి.',
      ritualsTe: 'తులసీ అర్చన, విష్ణు సహస్రనామం, పేలపిండి-బెల్లం నైవేద్యం, నేతి దీపారాధన.'
    },
    guru_purnima: {
      historyEn: 'Ashadha Pournami (Vyasa Purnima) celebrates the birth of Sage Veda Vyasa — compiler of the four Vedas, 18 Puranas, and the Mahabharata — and honors the sacred Guru-Shishya lineage.',
      whyEn: 'To express gratitude to parents, teachers, mentors, and spiritual gurus who dispel ignorance ("Gu") with light ("Ru").',
      todoEn: 'Offer respects (Padanamaskaram) to elders, teachers, and spiritual mentors; read sacred texts (Bhagavad Gita / Guru Gita / Sai Satcharitra); donate books or food.',
      famousEn: 'Shirdi Sai Baba, Raghavendra Swamy, Dattatreya, and Shankara Matham celebrations honoring eternal Guru grace.',
      ritualsEn: 'Guru Paduka Puja, Guru Ashtakam / Guru Gita chanting, Vishnu/Dakshinamurthy worship, Annadanam, and offering yellow flowers/fruits.',
      historyTe: 'ఆషాఢ పౌర్ణమి (వ్యాస పౌర్ణమి). వేదాలను విభజించి, 18 పురాణాలు-మహాభారతాన్ని రచించిన వేదవ్యాస మహర్షి జయంతి మరియు గురు-శిష్య పరంపర పర్వదినం.',
      whyTe: 'అజ్ఞానమనే చీకటిని తొలగించి జ్ఞానం అందించే తల్లిదండ్రులు, ఉపాధ్యాయులు మరియు ఆధ్యాత్మిక గురువులకు కృతజ్ఞత తెలియజేయడానికి జరుపుకుంటారు.',
      todoTe: 'పెద్దలకు, గురువులకు పాదనమస్కారం చేసి ఆశీస్సులు తీసుకోవడం, గురు గీత/భగవద్గీత/సాయి సచ్చరిత్ర పఠించడం, పుస్తకాలు లేదా అన్నదానం చేయడం.',
      famousTe: 'షిర్డీ సాయిబాబా, శ్రీరాఘవేంద్ర స్వామి, దత్తాత్రేయ ఆలయాలు మరియు పీఠాలలో జరిగే గురు పూజలకు ప్రసిద్ధి.',
      ritualsTe: 'గురు పాదుకా పూజ, గురు అష్టకం/గురు గీత పారాయణం, దక్షిణామూర్తి-వ్యాస పూజ, పసుపు పూల అర్పణ, అన్నదానం.'
    },
    telangana_bonalu: {
      historyEn: 'An ancient Ashadha Masam state festival of Telangana honoring Goddess Mahankali, traditionally offered since the 18th–19th centuries in Hyderabad & Secunderabad (Golconda, Lashkar/Ujjaini Mahankali, Lal Darwaza).',
      whyEn: 'To thank the Mother Goddess for health, seasonal rainfall, protection from epidemics, and family well-being.',
      todoEn: 'Prepare Bonam (rice cooked with milk & jaggery in a decorated brass/earthen pot topped with a deepam), wear festive traditional attire, offer to the Goddess at the neighborhood temple, and participate respectfully in community processions.',
      famousEn: 'Golconda, Secunderabad Ujjaini Mahankali & Lal Darwaza Bonalu, Potharaju dances, Rangam prophecy, and vibrant brass-pot processions.',
      ritualsEn: 'Neem-leaf & turmeric decoration of the Bonam pot, lighting oil lamp atop the pot, Thottelu offering, Mahankali Abhishekam, and Rangam oracle recitation.',
      historyTe: 'తెలంగాణ రాష్ట్ర ఆషాఢ మాస సంప్రదాయ పండుగ బోనాలు. గోల్కొండ, సికింద్రాబాద్ ఉజ్జయినీ మహాంకాళి (లష్కర్), లాల్ దర్వాజా ఆలయాలలో శతాబ్దాలుగా అమ్మవారికి కృతజ్ఞతా పూర్వకంగా సమర్పిస్తున్నారు.',
      whyTe: 'వ్యాధుల నుండి రక్షణ, సమృద్ధిగా వర్షాలు, కుటుంబ ఆరోగ్యం మరియు సుఖశాంతుల కోసం మహాంకాళి అమ్మవారిని ఆరాధిస్తారు.',
      todoTe: 'వేపాకులు, పసుపు-కుంకుమతో అలంకరించిన కుండలో పాలు-బెల్లంతో అన్నం (బోనం) వండి, పైన దీపం వెలిగించి అమ్మవారికి సమర్పించడం.',
      famousTe: 'లష్కర్ బోనాలు, పోతురాజుల నృత్యం, తొట్టెల ఊరేగింపు మరియు భవిష్యవాణి "రంగం" కార్యక్రమాలకు ప్రసిద్ధి.',
      ritualsTe: 'బోనం కుండ అలంకరణ, దీపం వెలిగించి నైవేద్యం సమర్పించడం, అమ్మవారికి పసుపు-కుంకుమ-సాక అర్పణ, రంగం.'
    },
    naga_panchami: {
      historyEn: 'Shravana Shukla Panchami honors sacred Nagadevatas (Adisesha, Vasuki, Takshaka, Ananta) mentioned in the Mahabharata and Puranas as protectors of cosmic balance and subterranean waters.',
      whyEn: 'To seek harmony with nature, family health, removal of Sarpa Dosha, and blessings for children and progeny.',
      todoEn: 'Clean the home, worship Naga images or anthills gently (without harming living snakes), recite Naga Stotram / Subrahmanya Bhujangam, and avoid digging soil on this day.',
      famousEn: 'Milk-flower offerings at Subrahmanya & Naga shrines, serene worship of Ananta-Vasuki, and auspicious Shravana devotion.',
      ritualsEn: 'Offering turmeric, kumkum, flowers, soaked chana/jaggery, and symbolic drops of milk (never force-feeding snakes); reciting Navanaga Stotram.',
      historyTe: 'శ్రావణ శుద్ధ పంచమి నాగదేవతలను (ఆదిశేషుడు, వాసుకి, అనంతుడు, తక్షకుడు) ఆరాధించే పర్వదినం.',
      whyTe: 'ప్రకృతి సమతుల్యత, కుటుంబ ఆరోగ్యం, సంతాన సౌభాగ్యం మరియు సర్పదోష నివారణ కోసం జరుపుకుంటారు.',
      todoTe: 'ఇంటిని శుభ్రం చేసి నాగ ప్రతిమలు లేదా పుట్ట వద్ద శాంతంగా పూజ చేయడం, నాగ స్తోత్రం/సుబ్రహ్మణ్య భుజంగం పఠించడం, ఈ రోజు భూమిని తవ్వకుండా ఉండటం.',
      famousTe: 'సుబ్రహ్మణ్య-నాగ దేవత ఆలయాలలో పవిత్ర శ్రావణ పూజలకు ప్రసిద్ధి.',
      ritualsTe: 'పసుపు-కుంకుమ, పూలు, నానబెట్టిన శనగలు-బెల్లం-చిమ్మిలి నైవేద్యం, నవనాగ స్తోత్ర పారాయణం.'
    },
    varalakshmi: {
      historyEn: 'Observed on the Friday before Shravana Pournami, based on the Puranic story of Charumati, whom Goddess Mahalakshmi instructed in a dream to observe Varalakshmi Vratam for everlasting auspiciousness.',
      whyEn: 'To invoke the blessings of Ashta Lakshmi (wealth, health, wisdom, courage, food, progeny, victory, and patience) upon the entire family.',
      todoEn: 'Wake before dawn, place a decorated Kalasham with mango leaves and coconut (with Devi face if used), tie the sacred yellow Doram (thread), recite Ashtalakshmi Stotram, and invite women (Muttaiduvulu) for Tambulam.',
      famousEn: 'Grand Telugu & South Indian home Kalasham decorations, festive sarees, Pulihora/Bobbatlu feasts, and warm Tambulam exchanges.',
      ritualsEn: 'Shodashopachara Kalasha Puja, Varalakshmi Vratakatha reading, tying 9-knot yellow Thoram on right wrist, offering 9 varieties of naivedyam, and distributing Vayanam/Tambulam.',
      historyTe: 'శ్రావణ పౌర్ణమికి ముందు వచ్చే శుక్రవారం జరుపుకునే వ్రతం. చారుమతికి లక్ష్మీదేవి స్వప్నంలో కనిపించి ఉపదేశించిన అష్టలక్ష్మీ ప్రదాయక వ్రతంగా పురాణాలు చెబుతున్నాయి.',
      whyTe: 'కుటుంబంలో అష్టైశ్వర్యాలు (ధనం, ఆరోగ్యం, విద్య, ధైర్యం, ధాన్యం, సంతానం, విజయం, సౌభాగ్యం) మరియు దీర్ఘ సుమంగళీత్వం కోసం జరుపుకుంటారు.',
      todoTe: 'కలశ స్థాపన చేసి అమ్మవారిని అలంకరించడం, పసుపు తోరం కట్టుకోవడం, వ్రతకథ పారాయణం, తొమ్మిది రకాల నైవేద్యాలు చేసి ముత్తయిదువులకు తాంబూలం-వాయనం ఇవ్వడం.',
      famousTe: 'మంగళకరమైన లక్ష్మీ కలశ అలంకరణ, పట్టువస్త్రాల సందడి మరియు తాంబూల వితరణకు ప్రసిద్ధి.',
      ritualsTe: 'షోడశోపచార పూజ, వ్రతకథ శ్రవణం, 9 ముడుల తోరధారణ, పులిహోర-బూరెలు-గారెలు నైవేద్యం, ముత్తయిదువులకు తాంబూలం.'
    },
    raksha_bandhan: {
      historyEn: 'Shravana Pournami (Rakhi / Jandhyala Pournami) celebrates the protective sibling bond — recalled in stories of Krishna-Draupadi and sacred Upakarma (changing of Yajnopaveetham).',
      whyEn: 'To honor mutual love, lifelong protection, and emotional support between brothers and sisters, plus annual Vedic renewal.',
      todoEn: 'Tie a rakhi on brother’s/sibling’s wrist, apply kumkum tilak, perform aarti, exchange sweets and thoughtful gifts; families observing Upakarma renew their sacred thread.',
      famousEn: 'Colorful Rakhi threads, heartfelt sibling reunions, and Shravana Pournami Satyanarayana Vratam.',
      ritualsEn: 'Applying kumkum & akshata tilak, tying Raksha sutra with blessing mantra, lamp aarti, sweet exchange; Upakarma/Avani Avittam ritual for Vedic scholars.',
      historyTe: 'శ్రావణ పౌర్ణమి నాడు అన్నాచెల్లెళ్ల అనుబంధానికి ప్రతీకగా రాఖీ పౌర్ణమి (మరియు జంధ్యాల పౌర్ణమి / ఉపాకర్మ) జరుపుకుంటారు.',
      whyTe: 'తోబుట్టువుల మధ్య ప్రేమ, రక్షణ, విశ్వాసాన్ని బలపరుచుకోవడానికి మరియు వైదిక అధ్యయన పునఃప్రారంభానికి జరుపుకుంటారు.',
      todoTe: 'సోదరుని నుదుట కుంకుమ తిలకం దిద్ది రాఖీ కట్టడం, హారతి ఇచ్చి మిఠాయిలు పంచుకోవడం; ఉపాకర్మ ఆచరించేవారు యజ్ఞోపవీత ధారణ చేయడం.',
      famousTe: 'రంగురంగుల రాఖీల సందడి, కుటుంబ అనురాగం మరియు శ్రావణ పౌర్ణమి సత్యనారాయణ వ్రతాలకు ప్రసిద్ధి.',
      ritualsTe: 'తిలకధారణ, అక్షతలతో ఆశీర్వాదం, రాఖీ కట్టి హారతి ఇవ్వడం, ఉపాకర్మ/యజ్ఞోపవీత మార్పు.'
    },
    janmashtami: {
      historyEn: 'Shravana Bahula Ashtami (Rohini Nakshatra midnight) marks the divine birth of Lord Sri Krishna — the 8th Avatar of Vishnu — to Devaki and Vasudeva in Mathura.',
      whyEn: 'To celebrate joy, selfless love, playful wisdom, and the timeless Bhagavad Gita message of Nishkama Karma (doing one’s duty without attachment).',
      todoEn: 'Fast lightly until midnight, draw tiny baby Krishna footprints leading from the door to the altar, decorate a cradle (Uyyala), chant Madhurashtakam/Bhagavatam, and celebrate Utlotsavam (Dahi Handi).',
      famousEn: 'Midnight Krishna Janma celebrations, cute baby-Krishna costumes for kids, Utlotsavam (pot-breaking), and butter/atukulu treats.',
      ritualsEn: 'Balakrishna Abhishekam, cradle rocking (Lali/Jo Achyutananda), offering butter, beaten rice (Atukulu), jaggery, milk sweets, and midnight Mangala Harathi.',
      historyTe: 'శ్రావణ బహుళ అష్టమి రోహిణి నక్షత్రం అర్ధరాత్రి మధురలో దేవకీ-వసుదేవులకు శ్రీకృష్ణ పరమాత్మ అవతరించిన పుణ్యదినం.',
      whyTe: 'ఆనందం, నిస్వార్థ ప్రేమ మరియు భగవద్గీత బోధించిన నిష్కామ కర్మయోగాన్ని స్మరించుకోవడానికి జరుపుకుంటారు.',
      todoTe: 'అర్ధరాత్రి వరకు ఉపవాసం, ఇంటి ద్వారం నుండి పూజగది వరకు చిన్న కృష్ణుని పాదాలు వేయడం, ఉయ్యాల అలంకరించడం, చిన్నారులను కృష్ణ-రాధలుగా అలంకరించడం.',
      famousTe: 'అర్ధరాత్రి కృష్ణ జన్మాష్టమి పూజ, ఉట్టి కొట్టే ఉత్సవం (ఉట్లోత్సవం) మరియు వెన్న-అటుకుల ప్రసాదానికి ప్రసిద్ధి.',
      ritualsTe: 'బాలకృష్ణ అభిషేకం, జో అచ్యుతానంద లాలి, వెన్న-అటుకులు-బెల్లం నైవేద్యం, అర్ధరాత్రి మంగళ హారతి.'
    },
    vinayaka_chavithi: {
      historyEn: 'Bhadrapada Shukla Chaturthi celebrates the birth of Lord Ganesha (Vighneshwara) — created by Goddess Parvati and bestowed the supreme boon of Prathama Pujya (worshipped first in every ritual).',
      whyEn: 'To seek removal of obstacles (Vighnas), sharp intellect, humility, and auspicious beginnings in every endeavor.',
      todoEn: 'Bring an eco-friendly clay (Matti) Ganesha idol, collect 21 sacred Patri leaves, offer 21 Undrallu/Modaks, read the Syamantaka Mani story (Vratakatha), and immerse responsibly after 3/5/7/9 days.',
      famousEn: 'Grand Hyderabad Khairatabad Ganesh, community pandals, 21-leaf Patri Puja, and fragrant Undrallu/Kudumulu modaks.',
      ritualsEn: 'Prana Pratishta, Shodashopachara & Ekavimshati Patri Puja (21 leaves), Ashtottaram, Vinayaka Vratakatha reading, offering Undrallu/Pulihora/Laddoo, and concluding Nimajjanam.',
      historyTe: 'భాద్రపద శుద్ధ చతుర్థి విఘ్నాధిపతి శ్రీ మహాగణపతి జన్మదినం. పార్వతీ దేవి సృష్టించిన గణేశునికి సమస్త పూజలలో ప్రథమ పూజ్యుని వరం లభించిన పర్వదినం.',
      whyTe: 'జీవితంలోని విఘ్నాలను తొలగించుకుని జ్ఞానం, విజయం మరియు శుభ ఆరంభాలను పొందడానికి జరుపుకుంటారు.',
      todoTe: 'పర్యావరణ హిత మట్టి వినాయకుడిని ప్రతిష్టించడం, 21 పత్రాలతో (పత్రి) పూజ చేయడం, 21 ఉండ్రాళ్లు/కుడుములు నైవేద్యం పెట్టడం, శ్యమంతక మణి కథ వినడం.',
      famousTe: 'హైదరాబాద్ ఖైరతాబాద్ మహాగణపతి, వీధివీధినా మండపాలు, 21 పత్రాల పూజ మరియు ఉండ్రాళ్లు ప్రసాదానికి ప్రసిద్ధి.',
      ritualsTe: 'ప్రాణప్రతిష్ట, ఏకవింశతి పత్ర పూజ, వినాయక అష్టోత్తరం, వ్రతకథ పారాయణం, ఉండ్రాళ్లు-పప్పుపాయసం నైవేద్యం, నిమజ్జనం.'
    },
    bathukamma_start: {
      historyEn: 'Engili Puvvu Bathukamma opens Telangana’s iconic 9-day floral festival on Mahalaya Amavasya, celebrating Goddess Maha Gauri (Life-Giver — "Bathuku Amma" means "Mother, come alive!").',
      whyEn: 'To honor nature’s autumn bloom, celebrate sisterhood, pray for rain-fed lakes, and cherish Telugu cultural unity.',
      todoEn: 'Gather seasonal wildflowers (Gunugu, Thangedu, Bantipuvvu, Chamanti), layer them into a conical floral stack on a brass plate, dress warmly in traditional attire, and join evening songs around Bathukamma.',
      famousEn: 'Intricate seven-to-nine-layer wildflower stacks, rhythmic women’s circle songs, and joyful evening lake immersions across Telangana.',
      ritualsEn: 'Arranging Gunugu & Thangedu blooms, placing a turmeric Gauri idol atop, offering sesame-jaggery Nuvvula/Malle Nuvvulu naivedyam (day 1), clapping songs, and gently releasing flowers into lakes.',
      historyTe: 'మహాలయ అమావాస్య నాడు ప్రారంభమయ్యే తెలంగాణ రాష్ట్ర 9 రోజుల పూల పండుగ (ఎంగిలిపూల బతుకమ్మ). "బతుకు అమ్మ" అంటే జీవాన్నిచ్చే గౌరీదేవిని ఆరాధించడం.',
      whyTe: 'ప్రకృతి అందాలను, స్త్రీ శక్తిని, వర్షపు చెరువులను మరియు తెలంగాణ సాంస్కృతిక ఐక్యతను సంబరంగా జరుపుకోవడానికి నిర్వహిస్తారు.',
      todoTe: 'గునుగు, తంగేడు, బంతి, చామంతి వంటి ప్రకృతి పూలను సేకరించి అందమైన బతుకమ్మగా పేర్చి, సాయంత్రం పాటలతో ఆడిపాడటం.',
      famousTe: 'అద్భుతమైన పూల గోపురాలు, ఆటపాటలు మరియు చెరువుల వద్ద సామూహిక నిమజ్జనోత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'తంగేడు-గునుగు పూల పేర్పు, పైన పసుపు గౌరమ్మను ఉంచడం, నువ్వుల-బెల్లం సత్తు నైవేద్యం, కోలాటం/బతుకమ్మ పాటలు, నీటిలో నిమజ్జనం.'
    },
    saddula_bathukamma: {
      historyEn: 'The grand 9th-day finale of Bathukamma (Durgashtami) where the tallest floral stacks are crafted across Telangana villages and cities before concluding at shimmering local lakes.',
      whyEn: 'To bid a joyful, grateful farewell to Goddess Maha Gauri while sharing five festive rice dishes ("Saddulu") with friends and neighbors.',
      todoEn: 'Prepare large layered Bathukamma stacks, cook five traditional Saddulu (Perugannam, Pulihora, Nuvvula, Kobbari, and Karappodi rice), gather with community for final songs, and release flowers thoughtfully at dusk.',
      famousEn: 'Mega glowing evening celebrations at Hyderabad Tank Bund, Warangal, and villages statewide with five-dish Saddulu sharing.',
      ritualsEn: 'Gauri Puja, lighting deepam beside the grand floral stack, singing final Bathukamma farewell songs, distributing five varieties of Saddulu & Maleeda.',
      historyTe: 'తొమ్మిది రోజుల బతుకమ్మ పండుగకు ముగింపు వేడుక అయిన సద్దుల బతుకమ్మ (దుర్గాష్టమి).',
      whyTe: 'గౌరమ్మకు ఆనందంగా వీడ్కోలు పలుకుతూ ఐదు రకాల సద్దులు పంచుకుని ప్రకృతి ఆశీస్సులు కోరడానికి జరుపుకుంటారు.',
      todoTe: 'పెద్ద బతుకమ్మలను పేర్చి, ఐదు రకాల సద్దులు (దధ్యోదనం, పులిహోర, నువ్వులన్నం, కొబ్బరన్నం, కారం అన్నం/మలీద) తయారు చేసి అందరితో కలిసి సాయంత్రం వేడుక చేసుకోవడం.',
      famousTe: 'హైదరాబాద్ ట్యాంక్ బండ్, వరంగల్ మరియు తెలంగాణ ఊళ్లలో కనువిందు చేసే మహా బతుకమ్మ ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'గౌరీ పూజ, దీపారాధన, వీడ్కోలు బతుకమ్మ పాటలు, ఐదు రకాల సద్దులు-మలీద వితరణ, పూల నిమజ్జనం.'
    },
    mahalaya_amavasya: {
      historyEn: 'Concludes the 15-day Pitru Paksha (Ashwayuja/Bhadrapada Amavasya) — the most sacred annual day dedicated to remembering and expressing gratitude to ancestors.',
      whyEn: 'To honor our lineage (Pitru Runa) with humility, charity, and prayers for the peace and blessings of departed elders.',
      todoEn: 'Offer sincere remembrance and Tarpanam (sesame & water), prepare satvic family meals, feed crows/cows/the needy (Annadanam), and maintain a calm, grateful atmosphere.',
      famousEn: 'Sacred Sarva Pitru Amavasya rituals at Kashi, Gaya, Rameshwaram, and river ghats, plus the launch of Bathukamma in Telangana.',
      ritualsEn: 'Til Tarpanam, Sankalpa, Pitru Vandana, offering food shares to birds/animals and charity to elders or priests.',
      historyTe: '15 రోజుల పితృపక్షానికి ముగింపు రోజు మహాలయ (సర్వపితృ) అమావాస్య. పితృదేవతల స్మరణకు అత్యంత పవిత్రమైన దినం.',
      whyTe: 'మన వంశానికి, పెద్దలకు కృతజ్ఞత తెలియజేసి పితృదేవతల శాంతి, ఆశీస్సులను పొందడానికి జరుపుకుంటారు.',
      todoTe: 'నువ్వులు-నీటితో తర్పణాలు సమర్పించడం, సాత్విక భోజనం చేసి కాకులకు-గోవులకు పెట్టడం, అన్నదానం చేయడం.',
      famousTe: 'కాశీ, గయ, రామేశ్వరం నదీ తీరాలలో పితృకర్మలకు మరియు తెలంగాణలో బతుకమ్మ ప్రారంభానికి ప్రసిద్ధి.',
      ritualsTe: 'తిల తర్పణం, పితృ వందనం, గోగ్రాసం-కాకుల ఆహారం, బ్రాహ్మణ/పేదల అన్నదానం.'
    },
    vijaya_dashami: {
      historyEn: 'Ashwayuja Shukla Dashami marks the grand twin victory of Goddess Durga slaying Mahishasura and Lord Sri Rama defeating Ravana — alongside the Pandavas retrieving weapons from the Shami (Jammi) tree.',
      whyEn: 'To celebrate the eternal victory of Dharma over Adharma and begin learning, business, or positive new habits on a day free of inauspicious Muhurtham anxiety.',
      todoEn: 'Perform Ayudha/Vehicle Puja, visit Jammi (Shami) tree at dusk to exchange leaves saying "Alai Balai / Jammi Sona", worship elders, and take Vidyarambham/Aksharabhyasam for children.',
      famousEn: 'Iconic Vijayawada Kanaka Durga Dasara, Mysuru Jumboo Savari, Telangana Jammi leaf greetings, and effigy Ravan Dahan.',
      ritualsEn: 'Aparajita & Shami (Jammi) Puja, Ayudha/Vahana Puja, reading Devi Mahatmyam / Mahishasura Mardini Stotram, greeting elders with Jammi leaves.',
      historyTe: 'ఆశ్వయుజ శుద్ధ దశమి. మహిషాసురుని దుర్గాదేవి సంహరించిన మరియు శ్రీరాముడు రావణునిపై విజయం సాధించిన పర్వదినం. పాండవులు జమ్మిచెట్టు నుండి ఆయుధాలు తీసుకున్న రోజు.',
      whyTe: 'అధర్మంపై ధర్మ విజయాన్ని స్మరించుకుంటూ, కొత్త విద్య-వృత్తి-శుభ కార్యాలను విజయవంతంగా ప్రారంభించడానికి జరుపుకుంటారు.',
      todoTe: 'వాహనాలు/ఆయుధాల పూజ చేయడం, సాయంత్రం జమ్మిచెట్టు దర్శనం చేసుకుని పెద్దలకు జమ్మి ఆకులు ఇచ్చి ఆశీర్వాదం తీసుకోవడం, చిన్నారులకు విద్యాభ్యాసం.',
      famousTe: 'విజయవాడ కనకదుర్గ దసరా, మైసూర్ దసరా, తెలంగాణ జమ్మి బంగారం పంచుకోవడం మరియు రావణ దహనాలకు ప్రసిద్ధి.',
      ritualsTe: 'అపరాజితా-శమీ (జమ్మి) పూజ, ఆయుధ/వాహన పూజ, మహిషాసుర మర్దిని స్తోత్ర పారాయణం, జమ్మి ఆకుల శుభాకాంక్షలు.'
    },
    atla_tadde: {
      historyEn: 'Ashwayuja Bahula Tritiya is a beloved Telugu women’s festival honoring Goddess Gauri for marital harmony, family prosperity, and cheerful friendship.',
      whyEn: 'To celebrate feminine joy, health, and harmonious companionship through fasting, swinging under moonlight, and offering Atlu (dosas).',
      todoEn: 'Wake before dawn for Chaduvulu/Saddannam meal, fast joyfully through the day, apply gorintaku (mehendi), play on swings (Uyyalalu), sight the rising Moon, and share 11 Atlu.',
      famousEn: 'Traditional Telugu mehendi designs, playful moonlit swings, and offering 11 hot Atlu (dosa-style pancakes) to Goddess Gauri.',
      ritualsEn: 'Early morning Gauri Sankalpa, moonrise Arghyam, offering 11 Atlu & Vayanam to married women, evening lamps and joyful songs.',
      historyTe: 'ఆశ్వయుజ బహుళ తృతీయ తెలుగు మహిళల ప్రియమైన గౌరీ వ్రత పండుగ.',
      whyTe: 'దాంపత్య సౌఖ్యం, కుటుంబ క్షేమం, ఆరోగ్యం మరియు స్నేహ బంధాలను పెంచుకోవడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున సద్దన్నం తినడం, గోరింటాకు పెట్టుకోవడం, రోజంతా ఉపవాసం ఉండి సాయంత్రం ఊయలలూగడం, చంద్రదర్శనం తర్వాత 11 అట్లు నైవేద్యం పెట్టి వాయనం ఇవ్వడం.',
      famousTe: 'గోరింటాకు అలంకరణ, చందమామ వెలుగులో ఊయలలు మరియు 11 అట్ల వాయనానికి ప్రసిద్ధి.',
      ritualsTe: 'గౌరీ పూజ, చంద్రోదయ దర్శనం, 11 అట్ల నివేదన, ముత్తయిదువులకు వాయనం-తాంబూలం.'
    },
    deepavali: {
      historyEn: 'Ashwayuja/Kartika Amavasya celebrates Lord Krishna & Satyabhama defeating Narakasura (Naraka Chaturdashi) and Lord Rama’s joyous return to Ayodhya welcomed with rows of oil lamps.',
      whyEn: 'To dispel darkness, ignorance, and despair with the warm light of knowledge, gratitude, forgiveness, and shared prosperity.',
      todoEn: 'Take a morning oil bath (Abhyangana Snanam), decorate the home with clay diyas and rangoli, wear new attire, perform Lakshmi-Ganesha-Kubera Puja at dusk, share sweets, and celebrate safely/eco-friendly.',
      famousEn: 'Millions of twinkling earthen diyas (Deepavali = row of lamps), radiant rangolis, Lakshmi Puja, and joyful family sweet exchanges.',
      ritualsEn: 'Naraka Chaturdashi oil bath, Pradosha-time Lakshmi-Kubera & Ganesha Puja, lighting 14+ earthen lamps across doorways/balconies, offering Kheer/Laddoo & chanting Lakshmi Ashtottaram.',
      historyTe: 'ఆశ్వయుజ బహుళ చతుర్దశి-అమావాస్య. సత్యభామా సమేత శ్రీకృష్ణుడు నరకాసురుని వధించిన మరియు శ్రీరాముడు అయోధ్యకు తిరిగి వచ్చిన ఆనందకర దీపాల పండుగ.',
      whyTe: 'అజ్ఞానమనే చీకటిని తొలగించి జ్ఞానం, ఆశావాదం, ఆరోగ్యం మరియు ఐశ్వర్య కాంతులను ఆహ్వానించడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున అభ్యంగన స్నానం, ఇంటిని మట్టి దీపాలు-రంగవల్లులతో అలంకరించడం, సాయంత్రం లక్ష్మీ-కుబేర పూజ చేయడం, పర్యావరణ హితంగా దీపావళి జరుపుకోవడం.',
      famousTe: 'వరుసగా వెలిగించే మట్టి దీపాల వెలుగులు, లక్ష్మీ పూజ, కొత్త బట్టలు మరియు మిఠాయిల సందడికి ప్రసిద్ధి.',
      ritualsTe: 'నరక చతుర్దశి తైలాభ్యంగనం, ప్రదోష వేళ లక్ష్మీ-గణపతి-కుబేర పూజ, ఇంటి చుట్టూ దీపారాధన, లక్ష్మీ అష్టోత్తరం.'
    },
    nagula_chavithi: {
      historyEn: 'Kartika Shukla Chaturthi honors sacred Naga deities and Lord Subrahmanya across Telugu states right after Deepavali.',
      whyEn: 'To pray for strong health, freedom from ear/eye/skin ailments, family harmony, and protection for children.',
      todoEn: 'Observe a gentle fast, visit a Naga shrine or anthill with family, offer flowers/Chimmili (sesame-jaggery sweet)/chalimidi, and avoid harming nature.',
      famousEn: 'Telugu homes preparing fragrant Nuvvula Chimmili and Chalimidi offerings right after Deepavali.',
      ritualsEn: 'Offering turmeric, kumkum, flowers, soaked chana, Chimmili, and symbolic milk drops; reciting Naga Stotram & Subrahmanya Ashtakam.',
      historyTe: 'దీపావళి అనంతరం కార్తీక శుద్ధ చతుర్థి నాడు తెలుగు రాష్ట్రాలలో జరుపుకునే నాగదేవతా ఆరాధన పండుగ.',
      whyTe: 'కుటుంబ ఆరోగ్యం, సంతాన సౌభాగ్యం, నేత్ర-కర్ణ దోష నివారణ మరియు ప్రకృతి రక్షణ కోసం జరుపుకుంటారు.',
      todoTe: 'స్నానం చేసి నాగప్రతిమ లేదా పుట్ట వద్ద పూజ చేయడం, నువ్వుల చిమ్మిలి-చలిమిడి నైవేద్యం పెట్టడం, నాగ స్తోత్రం పఠించడం.',
      famousTe: 'కార్తీక మాస ప్రత్యేక నాగుల చవితి చిమ్మిలి-చలిమిడి నైవేద్యానికి ప్రసిద్ధి.',
      ritualsTe: 'పసుపు-కుంకుమ, పూలు, చిమ్మిలి-చలిమిడి-పండ్లు సమర్పణ, నాగ స్తోత్రం-సుబ్రహ్మణ్య అష్టకం పారాయణం.'
    },
    utthana_ekadashi: {
      historyEn: 'Kartika Shukla Ekadashi (Devutthana / Prabodhini Ekadashi) marks Lord Maha Vishnu awakening from his four-month Chaturmasya Yoga Nidra, opening the auspicious wedding season.',
      whyEn: 'To awaken inner spiritual awareness and welcome sacred celebrations (Tulasi-Saligrama Kalyanam and weddings).',
      todoEn: 'Observe Ekadashi fasting, perform Tulasi Puja with amla (Usiri) branch in the evening, recite Vishnu Sahasranamam, and light ghee lamps.',
      famousEn: 'Ksheerabdhi Dwadashi Tulasi Kalyanam preparations and the auspicious reopening of marriage muhurthams.',
      ritualsEn: 'Vishnu Archana, evening Tulasi plant decoration with marigold & sugarcane, lighting deepams around Tulasi Kota.',
      historyTe: 'కార్తీక శుద్ధ ఏకాదశి (ఉత్థాన / దేవోత్థాన ఏకాదశి). నాలుగు నెలల యోగనిద్ర తర్వాత శ్రీమహావిష్ణువు మేల్కొనే శుభదినం.',
      whyTe: 'మనలోని ఆధ్యాత్మిక చైతన్యాన్ని మేల్కొల్పి, తులసీ-సాలిగ్రామ కల్యాణం మరియు శుభకార్యాల సీజన్‌ను ఆహ్వానించడానికి జరుపుకుంటారు.',
      todoTe: 'ఉపవాసం ఉండటం, విష్ణు సహస్రనామ పారాయణం, సాయంత్రం తులసి కోట వద్ద ఉసిరి కొమ్మతో దీపాలు వెలిగించడం.',
      famousTe: 'క్షీరాబ్ది ద్వాదశి తులసీ కల్యాణ ఆరంభం మరియు పెళ్లిళ్ల శుభ ముహూర్తాల ప్రారంభానికి ప్రసిద్ధి.',
      ritualsTe: 'విష్ణు అర్చన, తులసి కోట అలంకరణ, నేతి దీపారాధన, ద్వాదశి పారణ.'
    },
    karthika_pournami: {
      historyEn: 'Kartika Shukla Pournami (Tripura Purnima / Dev Deepavali) marks Lord Shiva vanquishing the three citadels of Tripurasura, uniting the grace of Shiva and Vishnu (Hari-Hara).',
      whyEn: 'To ignite inner light ("Deepa") and earn manifold spiritual merit through lighting lamps, fasting, and river/temple worship.',
      todoEn: 'Wake before sunrise for Kartika Snanam, fast gently until sighting stars, light 365 cotton-wick ghee lamps or river-float deepams (with biodegradable cups), and attend Jwala Thoranam at Shiva temples.',
      famousEn: 'Glowing 365-wick lamps, dramatic temple Jwala Thoranam fire archways, river Deepotsavams, and Satyanarayana Vratams.',
      ritualsEn: 'Surya-Chandra & Shiva-Vishnu Deeparadhana, Rudrabhishekam, lighting Usiri (amla) & clay lamps, Satyanarayana Puja, and evening star-gazing break of fast.',
      historyTe: 'కార్తీక శుద్ధ పౌర్ణమి (త్రిపుర పూర్ణిమ / దేవ దీపావళి). శివుడు త్రిపురాసురులను సంహరించిన మరియు శివకేశవుల (హరిహరుల) ఏకత్వాన్ని చాటే మహా పర్వదినం.',
      whyTe: 'దీపారాధన ద్వారా మనసులోని అజ్ఞానాన్ని తొలగించుకుని, అంతులేని పుణ్యఫలం మరియు శాంతిని పొందడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున కార్తీక స్నానం, సాయంత్రం వరకు ఉపవాసం, 365 వత్తుల దీపం లేదా ఉసిరి దీపాలు వెలిగించడం, శివాలయంలో జ్వాలా తోరణ దర్శనం చేయడం.',
      famousTe: '365 వత్తుల దీపారాధన, శివాలయాలలో జ్వాలా తోరణం మరియు నదీ తీర దీపోత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'రుద్రాభిషేకం, ఉసిరి/మట్టి దీపాల అలంకరణ, సత్యనారాయణ వ్రతం, నక్షత్ర దర్శనం తర్వాత ఉపవాస విరమణ.'
    },
    subrahmanya_shashthi: {
      historyEn: 'Margashirsha Shukla Shashthi honors Lord Subrahmanya (Kartikeya/Skanda/Murugan) — the commander of the celestial army who vanquished Tarakasura.',
      whyEn: 'To pray for sharp intellect, courage, speech clarity, victory over challenges, and relief from Sarpa/Kuja doshas.',
      todoEn: 'Observe fast or light satvic meal, visit Subrahmanya/Murugan shrines, chant Subrahmanya Bhujangam or Skanda Shashthi Kavacham, and offer yellow flowers or Vastram.',
      famousEn: 'Grand Mopi Devi, Kukke Subrahmanya, Tiruchendur, and Telangana Subrahmanya Shashthi Kalyaanam festivals.',
      ritualsEn: 'Subrahmanya Abhishekam, Kumkum/Vibhuti Archana, Skanda Shashthi Kavacham parayanam, offering Panakam/sweet Pongal, and charity.',
      historyTe: 'మార్గశిర శుద్ధ షష్ఠి దేవసేనాపతి శ్రీ సుబ్రహ్మణ్య స్వామి (కార్తికేయ/స్కంద/మురుగన్) పర్వదినం.',
      whyTe: 'ధైర్యం, కార్యసిద్ధి, విద్యావికాసం మరియు సర్ప/కుజ దోష నివారణ కోసం ఆరాధిస్తారు.',
      todoTe: 'ఉపవాసం లేదా సాత్విక ఆహారం, సుబ్రహ్మణ్య ఆలయ దర్శనం, సుబ్రహ్మణ్య భుజంగం / కవచం పారాయణం చేయడం.',
      famousTe: 'మోపిదేవి, కుక్కే సుబ్రహ్మణ్య మరియు తిరుచెందూర్ క్షేత్రాలలో జరిగే వైభవోపేత ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'పంచామృత అభిషేకం, విభూతి/కుంకుమ అర్చన, స్కంద షష్ఠి కవచ పారాయణం, పాయసం నైవేద్యం.'
    },
    dhanurmasam_begins: {
      historyEn: 'Begins when the Sun enters Dhanu Rashi (Sagittarius) — the sacred winter dawn month dedicated to Lord Maha Vishnu and Andal’s (Goda Devi) 30-day Thiruppavai hymns.',
      whyEn: 'To cultivate early-morning mindfulness (Brahmi Muhurtham), devotion, and gratitude throughout the year’s most serene cold-season dawns.',
      todoEn: 'Wake before sunrise, sweep and decorate the doorstep with Gobbemmalu & muggulu, light lamps before dawn, and recite one Thiruppavai pasuram each morning for 30 days.',
      famousEn: 'Soulful dawn Thiruppavai recitals in Vaishnava temples and fragrant courtyard Gobbemmalu rangolis.',
      ritualsEn: 'Dawn Vishnu Archana, daily single Pasuram from Thiruppavai, offering Chakkera Pongali/Pulihora naivedyam, leading up to Andal Kalyanam on Bhogi.',
      historyTe: 'సూర్యుడు ధనూరాశిలోకి ప్రవేశించడంతో మొదలయ్యే పవిత్ర మాసం. గోదాదేవి (ఆండాళ్) 30 పాశురాల తిరుప్పావై వ్రతానికి అంకితమైన కాలం.',
      whyTe: 'బ్రాహ్మీ ముహూర్తంలో మేల్కొని భక్తి, క్రమశిక్షణ మరియు మానసిక ప్రశాంతతను అలవర్చుకోవడానికి ఆచరిస్తారు.',
      todoTe: 'సూర్యోదయానికి ముందే లేచి ముగ్గులు-గొబ్బెమ్మలు వేయడం, దీపం వెలిగించి 30 రోజులు రోజూ ఒక తిరుప్పావై పాశురం పఠించడం.',
      famousTe: 'వైష్ణవ ఆలయాలలో ప్రాతఃకాల తిరుప్పావై గానం మరియు అందమైన గొబ్బెమ్మలకు ప్రసిద్ధి.',
      ritualsTe: 'ప్రతిరోజూ తిరుప్పావై పారాయణం, విష్ణు అర్చన, పొంగలి/పులగం నైవేద్యం.'
    },
    datta_jayanti: {
      historyEn: 'Margashirsha Pournami marks the birth of Lord Dattatreya — the combined incarnation of the Trimurti (Brahma, Vishnu, and Shiva) — born to Sage Atri and Mata Anasuya.',
      whyEn: 'To learn humility from nature (his 24 Gurus) and invoke the supreme Guru energy for wisdom, detachment, and harmony.',
      todoEn: 'Read Guru Charitra or Dattatreya Vajra Kavacham, visit Datta/Ganagapur/Pithapuram shrines, offer sweet kheer, and practice selfless charity.',
      famousEn: 'Seven-day Guru Charitra Parayanam conclusions and serene Pithapuram & Ganagapur Datta Paduka celebrations.',
      ritualsEn: 'Datta Abhishekam, offering yellow garlands/sandal paste, chanting "Digambara Digambara Sripada Vallabha Digambara", and Annadanam.',
      historyTe: 'మార్గశిర పౌర్ణమి అత్రి-అనసూయలకు త్రిమూర్తి స్వరూపుడైన శ్రీ దత్తాత్రేయ స్వామి జన్మించిన పుణ్యదినం.',
      whyTe: 'ప్రకృతిలోని 24 గురువుల నుండి వినయం-జ్ఞానాన్ని నేర్చుకుంటూ పరమ గురుకృపను పొందడానికి జరుపుకుంటారు.',
      todoTe: 'గురు చరిత్ర పారాయణం చేయడం, దత్త/పీఠాపురం/గాణగాపురం ఆలయాలను దర్శించుకోవడం, అన్నదానం చేయడం.',
      famousTe: 'ఏడు రోజుల గురుచరిత్ర సప్తాహ ముగింపు మరియు పీఠాపురం-గాణగాపురం ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'దత్త పాదుకా అభిషేకం, పసుపు పూలమాల, "దిగంబరా దిగంబరా శ్రీపాద వల్లభ దిగంబరా" జపం, అన్నదానం.'
    },
    vaikuntha_ekadashi: {
      historyEn: 'Margashirsha/Pausha Shukla Ekadashi (Mukkoti Ekadashi) — the day the sacred northern doorway of Vaikuntham (Vaikuntha Dwaram) opens for devotees seeking liberation.',
      whyEn: 'To symbolize stepping past worldly cycles into spiritual clarity, devotion, and eternal peace under Lord Narayana’s grace.',
      todoEn: 'Wake before sunrise, pass through the Uttara/Vaikuntha Dwaram at Vishnu temples, fast throughout the day (avoiding rice/grains), recite Vishnu Sahasranamam, and perform Dwadashi parana.',
      famousEn: 'Ten-day Tirumala Vaikuntha Dwara Darshanam and packed dawn pilgrimages at Srirangam, Bhadrachalam, and Yadadri.',
      ritualsEn: 'Uttara Dwara Darshanam, Vishnu Sahasranamam & Thiruppavai parayanam, Tulasi Archana, lighting lamps, and simple Dwadashi morning fast-breaking.',
      historyTe: 'మార్గశిర/పుష్య శుద్ధ ఏకాదశి (ముక్కోటి ఏకాదశి). వైకుంఠంలోని ఉత్తర ద్వారం భక్తుల కోసం తెరుచుకునే అత్యంత పవిత్రమైన దినం.',
      whyTe: 'భవబంధాలను దాటి శ్రీమన్నారాయణుని కృప, మోక్షం మరియు ఆధ్యాత్మిక ప్రశాంతతను పొందడానికి జరుపుకుంటారు.',
      todoTe: 'తెల్లవారుజామున విష్ణు ఆలయాలలో ఉత్తర ద్వార దర్శనం చేసుకోవడం, ఉపవాసం, విష్ణు సహస్రనామ పారాయణం చేయడం.',
      famousTe: 'తిరుమల 10 రోజుల వైకుంఠ ద్వార దర్శనం, శ్రీరంగం మరియు భద్రాచలం ముక్కోటి ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'ఉత్తర ద్వార దర్శనం, తులసీ అర్చన, విష్ణు సహస్రనామం-తిరుప్పావై పారాయణం, ద్వాదశి పారణ.'
    },
    bhishma_ekadashi: {
      historyEn: 'Magha Shukla Ekadashi honors Bhishma Pitamaha imparting the immortal 1,000 names of Lord Vishnu (Sri Vishnu Sahasranamam) to Yudhishthira in the presence of Lord Krishna.',
      whyEn: 'To gain inner strength, steadiness, clarity of speech, and blessings through collective chanting of the Sahasranamam.',
      todoEn: 'Fast lightly, recite Sri Vishnu Sahasranamam with devotion (even once thoughtfully), offer Tulasi to Lord Narayana, and break fast on Dwadashi.',
      famousEn: 'Mass Vishnu Sahasranama Parayanam gatherings across temples in Telangana, Andhra Pradesh, and South India.',
      ritualsEn: 'Sankalpa, Tulasi Archana, Vishnu Sahasranamam chanting, offering sweet Pongal/fruits, and Harathi.',
      historyTe: 'మాఘ శుద్ధ ఏకాదశి నాడు భీష్మ పితామహుడు ధర్మరాజుకు శ్రీకృష్ణుని సమక్షంలో శ్రీ విష్ణు సహస్రనామ స్తోత్రాన్ని ఉపదేశించిన పుణ్యదినం.',
      whyTe: 'మనోబలం, వాక్శుద్ధి, శాంతి మరియు విష్ణు అనుగ్రహం కోసం సహస్రనామ పారాయణం చేస్తారు.',
      todoTe: 'ఉపవాసం ఉండి భక్తితో శ్రీ విష్ణు సహస్రనామ స్తోత్రాన్ని పఠించడం, విష్ణువుకు తులసి అర్పించడం.',
      famousTe: 'ఆలయాలలో జరిగే సామూహిక విష్ణు సహస్రనామ పారాయణాలకు ప్రసిద్ధి.',
      ritualsTe: 'సంకల్పం, తులసీ అర్చన, విష్ణు సహస్రనామ పారాయణం, పొంగలి నైవేద్యం.'
    },
    republic_day: {
      historyEn: 'On January 26, 1950, the Constitution of India — drafted by the Constituent Assembly chaired by Dr. B. R. Ambedkar — came into force, transforming India into a sovereign, democratic republic.',
      whyEn: 'To celebrate constitutional values of justice, liberty, equality, and fraternity, and honor the 1930 Purna Swaraj pledge.',
      todoEn: 'Attend flag hoisting, sing the National Anthem with pride, learn/reflect on fundamental duties, and participate in civic or educational events.',
      famousEn: 'Grand Kartavya Path Parade in New Delhi featuring cultural tableaux, defense showcases, and national bravery awards.',
      ritualsEn: 'Ceremonial Tiranga flag hoisting, Jana Gana Mana anthem, floral tributes to freedom fighters, community parades, and sweet distribution.',
      historyTe: '1950 జనవరి 26న డా. బి.ఆర్. అంబేద్కర్ అధ్యక్షతన రూపొందించిన భారత రాజ్యాంగం అమలులోకి వచ్చిన చారిత్రక దినం.',
      whyTe: 'న్యాయం, స్వేచ్ఛ, సమానత్వం, సౌభ్రాతృత్వం వంటి రాజ్యాంగ విలువలను గౌరవించడానికి జరుపుకుంటారు.',
      todoTe: 'జెండా వందనంలో పాల్గొనడం, జాతీయ గీతాన్ని ఆలపించడం, పౌర బాధ్యతలను స్మరించుకోవడం.',
      famousTe: 'న్యూఢిల్లీ కర్తవ్య పథ్‌లో జరిగే గణతంత్ర పరేడ్, రాష్ట్ర శకటాల ప్రదర్శన మరియు వీరత్వ పురస్కారాలకు ప్రసిద్ధి.',
      ritualsTe: 'త్రివర్ణ పతాకావిష్కరణ, జనగణమన గీతం, స్వాతంత్ర్య సమరయోధులకు నివాళి, మిఠాయిల వితరణ.'
    },
    independence_day: {
      historyEn: 'Marks August 15, 1947, when India gained independence after centuries of struggle and sacrifice by countless freedom fighters.',
      whyEn: 'To remember heroes who secured freedom and renew our collective commitment to building an inclusive, prosperous nation.',
      todoEn: 'Join morning flag hoisting, read/share stories of freedom fighters, plant trees or volunteer locally, and reflect on unity in diversity.',
      famousEn: 'Prime Minister’s Red Fort address in New Delhi, Tricolor illuminations, school cultural programs, and kite flying.',
      ritualsEn: 'Flag hoisting ceremony, National Anthem, patriotic songs, silence/tribute to martyrs, and community service.',
      historyTe: '1947 ఆగస్టు 15న ఎందరో వీరుల త్యాగాల ఫలితంగా భారతదేశం స్వాతంత్ర్యం పొందిన చారిత్రక దినం.',
      whyTe: 'స్వాతంత్ర్య సమరయోధులను స్మరించుకుని దేశ ఐక్యత, అభివృద్ధి పట్ల బాధ్యతను గుర్తుచేసుకోవడానికి జరుపుకుంటారు.',
      todoTe: 'జెండా వందనం, వీరుల చరిత్ర తెలుసుకోవడం, మొక్కలు నాటడం/సేవా కార్యక్రమాలు చేయడం.',
      famousTe: 'ఎర్రకోటపై ప్రసంగం, త్రివర్ణ దీపాలంకరణ మరియు దేశభక్తి ఉత్సవాలకు ప్రసిద్ధి.',
      ritualsTe: 'జాతీయ పతాకావిష్కరణ, జనగణమన, దేశభక్తి గీతాలు, అమరవీరులకు నివాళి.'
    },
    gandhi_jayanti: {
      historyEn: 'Honors the birth anniversary of Mahatma Gandhi (2 October 1869) — leader of India’s non-violent independence movement — also observed globally as the International Day of Non-Violence.',
      whyEn: 'To reflect on truth (Satya), non-violence (Ahimsa), simplicity, cleanliness (Swachhata), and compassionate service.',
      todoEn: 'Participate in neighborhood cleanliness drives, practice mindful non-violent communication, read Gandhi’s teachings, and encourage local handloom/khadi crafts.',
      famousEn: 'Global peace prayers, Raj Ghat tributes, Swachhata initiatives, and soulful bhajans like "Vaishnava Jan To".',
      ritualsEn: 'Spinning/khadi remembrance, interfaith prayer meetings, floral tributes, community cleanliness volunteering.',
      historyTe: 'అహింసా మార్గంలో భారత స్వాతంత్ర్యానికి నాయకత్వం వహించిన జాతిపిత మహాత్మా గాంధీ జయంతి (అక్టోబర్ 2).',
      whyTe: 'సత్యం, అహింస, నిరాడంబరత, పరిశుభ్రత (స్వచ్ఛత) మరియు సేవాభావాన్ని ఆచరించడానికి జరుపుకుంటారు.',
      todoTe: 'పరిసరాల పరిశుభ్రత కార్యక్రమాలలో పాల్గొనడం, శాంతి-అహింసా విలువలను పాటించడం, ఖాదీ చేనేతను ప్రోత్సహించడం.',
      famousTe: 'రాజ్‌ఘాట్ నివాళులు, సర్వమత ప్రార్థనలు మరియు స్వచ్ఛ భారత్ కార్యక్రమాలకు ప్రసిద్ధి.',
      ritualsTe: 'పూలమాలల నివాళి, "వైష్ణవ జన తో" భజనలు, శాంతి ప్రార్థనలు, శ్రమదానం.'
    }
  };

  /* Helper to look up or synthesize rich 5-section festival info for ANY festival */
  window.getStructuredFestivalDetails = (fObj, isTe) => {
    const key = fObj.key || '';
    const g = key && FEST_DETAIL_GUIDE[key] ? FEST_DETAIL_GUIDE[key] : null;
    if (g) {
      return {
        history: isTe ? (g.historyTe || g.historyEn) : g.historyEn,
        why: isTe ? (g.whyTe || g.whyEn) : g.whyEn,
        todo: isTe ? (g.todoTe || g.todoEn) : g.todoEn,
        famous: isTe ? (g.famousTe || g.famousEn) : g.famousEn,
        rituals: isTe ? (g.ritualsTe || g.ritualsEn) : g.ritualsEn
      };
    }
    // Synthesize cleanly from existing story / teStory / desc
    const paras = (isTe && Array.isArray(fObj.teStory) && fObj.teStory.length)
      ? fObj.teStory
      : (Array.isArray(fObj.story) && fObj.story.length ? fObj.story : [fObj.desc || '']);
    const joined = paras.filter(Boolean).join(' ');
    const isNat = fObj.category === 'national';
    return {
      history: paras[0] || fObj.desc || (isTe ? 'సాంప్రదాయ & చారిత్రక ప్రాధాన్యత గల పర్వదినం.' : 'A traditional observance celebrated with cultural and historical reverence.'),
      why: paras[1] || fObj.desc || (isTe
        ? (isNat ? 'సమాజ ఐక్యత, విలువలు మరియు జాతీయ స్ఫూర్తిని స్మరించుకోవడానికి జరుపుకుంటారు.' : 'ధర్మం, కృతజ్ఞత మరియు కుటుంబ శ్రేయస్సు కోసం జరుపుకుంటారు.')
        : (isNat ? 'Observed to honor shared values, unity, and cultural remembrance.' : 'Celebrated to invoke blessings, gratitude, harmony, and spiritual reflection.')),
      todo: isTe
        ? (isNat ? 'శాంతియుతంగా వేడుకలలో పాల్గొని, కుటుంబం-సమాజంతో శుభాకాంక్షలు పంచుకోండి.' : 'ఇంటిని శుభ్రం చేసి, తలస్నానం, దీపారాధన, ఇష్టదైవ ప్రార్థన మరియు సాత్విక ఆహారం/దానధర్మాలు చేయండి.')
        : (isNat ? 'Participate respectfully in community gatherings, prayers, or educational events with family.' : 'Clean the home, take a morning bath, wear clean/traditional attire, light a lamp, and practice kindness & charity.'),
      famous: fObj.desc || joined.slice(0, 140) || (isTe ? 'భక్తి, సంప్రదాయం మరియు కుటుంబ కలయికకు ప్రసిద్ధి.' : 'Known for heartfelt devotion, festive gatherings, and cherished traditions.'),
      rituals: paras[2] || (isTe
        ? (isNat ? 'సామూహిక ప్రార్థనలు, నివాళి మరియు శుభాకాంక్షల మార్పిడి.' : 'గణపతి స్మరణ, అష్టోత్తరం/స్తోత్ర పారాయణం, నైవేద్యం మరియు మంగళ హారతి.')
        : (isNat ? 'Community prayers, commemorative tributes, and joyful greetings.' : 'Ganesha invocation, deity worship/archana, sacred hymn recitation, festive naivedyam, and lamp harathi.'))
    };
  };

  /* =========================================================================
   * 2. AUTHENTIC 8-KOOTA (36-GUNA) VIVAHA PONTANA ENGINE
   * ========================================================================= */
  // Varna hierarchy by Rashi index (0=Mesha .. 11=Meena):
  // 3=Brahmin (Karkataka, Vrishchika, Meena), 2=Kshatriya (Mesha, Simha, Dhanu),
  // 1=Vaishya (Vrishabha, Kanya, Makara), 0=Shudra (Mithuna, Tula, Kumbha)
  const RASHI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3];
  const VARNA_NAMES_EN = ['Shudra (Service)', 'Vaishya (Trade/Craft)', 'Kshatriya (Action/Lead)', 'Brahmin (Wisdom/Guide)'];
  const VARNA_NAMES_TE = ['శూద్ర వర్ణం (సేవ)', 'వైశ్య వర్ణం (వ్యాపారం)', 'క్షత్రియ వర్ణం (నాయకత్వం)', 'బ్రాహ్మణ వర్ణం (జ్ఞానం)'];

  // Vashya groups: 0=Chatushpada (Quadruped), 1=Manava (Human), 2=Jalachara (Water), 3=Vanachara (Leo/Wild), 4=Keeta (Scorpio/Insect)
  const RASHI_VASHYA = [0, 0, 1, 2, 3, 1, 1, 4, 0, 2, 1, 2]; // simplified standard (Sag/Cap first/second half averaged)
  const VASHYA_NAMES_EN = ['Chatushpada (Quadruped)', 'Manava (Human)', 'Jalachara (Aquatic)', 'Vanachara (Lion)', 'Keeta (Insect)'];
  const VASHYA_NAMES_TE = ['చతుష్పాద', 'మానవ (ద్విపద)', 'జలచర', 'వనచర', 'కీటక'];
  // Vashya compatibility score matrix [r1][r2]
  const VASHYA_MATRIX = [
    [2, 0.5, 1, 0, 1],
    [0.5, 2, 0.5, 0, 0],
    [1, 0.5, 2, 1, 1],
    [0, 0, 1, 2, 0],
    [1, 0, 1, 0, 2]
  ];

  // Yoni 14x14 friendship buckets (0=Horse..13=Lion)
  const YONI_ENEMIES = [[0,8],[1,13],[2,11],[3,12],[4,10],[5,6],[7,9]]; // bitter enemies = 0
  const YONI_NAMES_EN = ['Ashwa (Horse)','Gaja (Elephant)','Mesha (Sheep)','Sarpa (Serpent)','Shwana (Dog)','Marjala (Cat)','Mushika (Rat)','Go (Cow)','Mahisha (Buffalo)','Vyaghra (Tiger)','Mriga (Deer)','Vanara (Monkey)','Nakula (Mongoose)','Simha (Lion)'];
  const YONI_NAMES_TE = ['అశ్వం','గజం','మేషం','సర్పం','శ్వానం','మార్జాలం','మూషికం','గోవు','మహిషం','వ్యాఘ్రం','మృగం','వానరం','నకులం','సింహం'];
  function calcYoniScore(y1, y2) {
    if (y1 === y2) return 4;
    for (const [a, b] of YONI_ENEMIES) {
      if ((y1 === a && y2 === b) || (y1 === b && y2 === a)) return 0;
    }
    if ((y1 + y2) % 3 === 0) return 3;
    if ((y1 + y2) % 2 === 0) return 2;
    return 1;
  }

  // Planetary friendship for Graha Maitri (index 0=Sun,1=Moon,2=Mars,3=Merc,4=Jup,5=Ven,6=Sat)
  const RASHI_LORD_ID = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
  const LORD_NAME_EN = ['Surya (Sun)', 'Chandra (Moon)', 'Kuja (Mars)', 'Budha (Mercury)', 'Guru (Jupiter)', 'Shukra (Venus)', 'Shani (Saturn)'];
  const LORD_NAME_TE = ['రవి (సూర్యుడు)', 'చంద్రుడు', 'కుజుడు', 'బుధుడు', 'గురువు', 'శుక్రుడు', 'శని'];
  // 1=Friend, 0=Neutral, -1=Enemy
  const PLANET_REL = [
    [ 1,  1,  1,  0,  1, -1, -1], // Sun
    [ 1,  1,  0,  1,  0,  0,  0], // Moon
    [ 1,  1,  1, -1,  1,  0,  0], // Mars
    [ 1, -1,  0,  1,  0,  1,  0], // Merc
    [ 1,  1,  1, -1,  1, -1,  0], // Jup
    [-1, -1,  0,  1,  0,  1,  1], // Ven
    [-1, -1, -1,  1,  0,  1,  1]  // Sat
  ];
  function calcMaitriScore(r1, r2) {
    const l1 = RASHI_LORD_ID[r1], l2 = RASHI_LORD_ID[r2];
    if (l1 === l2) return 5;
    const a = PLANET_REL[l1][l2], b = PLANET_REL[l2][l1];
    if (a === 1 && b === 1) return 5;
    if ((a === 1 && b === 0) || (a === 0 && b === 1)) return 4;
    if (a === 0 && b === 0) return 3;
    if ((a === 1 && b === -1) || (a === -1 && b === 1)) return 1;
    if ((a === 0 && b === -1) || (a === -1 && b === 0)) return 0.5;
    return 0;
  }

  // Standard Nakshatra arrays (length 27)
  const NAK_GANA_ARR = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0];
  const NAK_NADI_ARR = [0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2];
  const NAK_YONI_ARR = [0,1,2,3,3,4,5,6,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
  const GANAS_EN = ['Deva Gana', 'Manushya Gana', 'Rakshasa Gana'];
  const GANAS_TE = ['దేవ గణం', 'మనుష్య గణం', 'రాక్షస గణం'];
  const NADIS_EN = ['Aadi Nadi (Vata)', 'Madhya Nadi (Pitta)', 'Antya Nadi (Kapha)'];
  const NADIS_TE = ['ఆది నాడి (వాత)', 'మధ్య నాడి (పిత్త)', 'అంత్య నాడి (కఫ)'];

  function calcGanaScore(g1, g2) {
    if (g1 === g2) return 6;
    if ((g1 === 0 && g2 === 1) || (g1 === 1 && g2 === 0)) return g1 === 0 ? 6 : 5;
    if ((g1 === 0 && g2 === 2) || (g1 === 2 && g2 === 0)) return 1;
    return 0; // Manushya + Rakshasa
  }

  function calcTaraScore(n1, n2) {
    const fwd = (((n2 - n1 + 27) % 27) + 1) % 9;
    const rev = (((n1 - n2 + 27) % 27) + 1) % 9;
    const bad = (t) => (t === 3 || t === 5 || t === 7);
    const b1 = bad(fwd), b2 = bad(rev);
    if (!b1 && !b2) return 3;
    if (!b1 || !b2) return 1.5;
    return 0;
  }

  window.computeAshtakootaDetailed = (c1, c2, isTe) => {
    const r1 = c1.rashiIdx, r2 = c2.rashiIdx;
    const n1 = c1.nakIdx, n2 = c2.nakIdx;

    // 1. Varna (1)
    const v1 = RASHI_VARNA[r1], v2 = RASHI_VARNA[r2];
    const varnaPts = v1 >= v2 ? 1 : 0;

    // 2. Vashya (2)
    const va1 = RASHI_VASHYA[r1], va2 = RASHI_VASHYA[r2];
    const vashyaPts = VASHYA_MATRIX[va1][va2];

    // 3. Tara (3)
    const taraPts = calcTaraScore(n1, n2);

    // 4. Yoni (4)
    const yo1 = NAK_YONI_ARR[n1], yo2 = NAK_YONI_ARR[n2];
    const yoniPts = calcYoniScore(yo1, yo2);

    // 5. Graha Maitri (5)
    const maitriPts = calcMaitriScore(r1, r2);

    // 6. Gana (6)
    const gn1 = NAK_GANA_ARR[n1], gn2 = NAK_GANA_ARR[n2];
    const ganaPts = calcGanaScore(gn1, gn2);

    // 7. Bhakoot (7)
    const diff = ((r2 - r1 + 12) % 12) + 1;
    const invDiff = ((r1 - r2 + 12) % 12) + 1;
    const badBhakoot = (diff === 6 || diff === 8 || diff === 2 || diff === 12 || diff === 5 || diff === 9) &&
                       (diff !== 1 && diff !== 7 && diff !== 3 && diff !== 4 && diff !== 10 && diff !== 11);
    const sameLord = RASHI_LORD_ID[r1] === RASHI_LORD_ID[r2];
    const bhakootPts = (!badBhakoot || sameLord) ? 7 : 0;

    // 8. Nadi (8)
    const nd1 = NAK_NADI_ARR[n1], nd2 = NAK_NADI_ARR[n2];
    const sameRashiDiffNak = (r1 === r2 && n1 !== n2);
    const nadiPts = (nd1 !== nd2) ? 8 : (sameRashiDiffNak ? 8 : 0);

    const kootas = [
      {
        id: 'varna', nameEn: '1. Varna Koota', nameTe: '1. వర్ణ కూటం', score: varnaPts, max: 1,
        pair: isTe ? `${VARNA_NAMES_TE[v1]} • ${VARNA_NAMES_TE[v2]}` : `${VARNA_NAMES_EN[v1]} • ${VARNA_NAMES_EN[v2]}`,
        matchedText: isTe
          ? 'ఆధ్యాత్మిక దృక్పథం, గౌరవం మరియు అహంకార సమతుల్యత బాగుంటాయి. పరస్పర అవగాహన సులభంగా కలుగుతుంది.'
          : 'Strong mutual respect, aligned life goals, and healthy spiritual/ego balance between both partners.',
        unmatchedText: isTe
          ? 'ఆలోచనా విధానం లేదా అహం విషయంలో చిన్న భేదాలు రావచ్చు; కానీ మొత్తం స్కోరు ఎక్కువగా ఉంటే ఇది పెద్ద దోషం కాదు. సహనం, సంభాషణ సహాయపడుతుంది.'
          : 'Minor differences in pride or work-ethic approach may appear. Not a serious flaw if overall score is good—humility and open dialogue resolve it easily.'
      },
      {
        id: 'vashya', nameEn: '2. Vashya Koota', nameTe: '2. వశ్య కూటం', score: vashyaPts, max: 2,
        pair: isTe ? `${VASHYA_NAMES_TE[va1]} • ${VASHYA_NAMES_TE[va2]}` : `${VASHYA_NAMES_EN[va1]} • ${VASHYA_NAMES_EN[va2]}`,
        matchedText: isTe
          ? 'పరస్పర ఆకర్షణ, స్నేహం మరియు భావోద్వేగ అనుబంధం బలంగా ఉంటాయి; ఒకరినొకరు సులభంగా అర్థం చేసుకుంటారు.'
          : 'Natural magnetic pull, emotional warmth, and effortless cooperation—neither dominates; both adjust smoothly.',
        unmatchedText: isTe
          ? 'తక్కువ పాయింట్లు ఉంటే అలవాట్లు, అభిప్రాయాలలో సర్దుబాటుకు కొంత సమయం పడుతుంది. గౌరవపూర్వక సంభాషణ కీలకం.'
          : 'Lower points mean mutual adjustment in habits and control takes conscious effort. Respecting each other’s space builds lasting harmony.'
      },
      {
        id: 'tara', nameEn: '3. Tara (Dina) Koota', nameTe: '3. తారా (దిన) కూటం', score: taraPts, max: 3,
        pair: isTe ? `${c1.nakshatra.split('(')[0].trim()} ↔ ${c2.nakshatra.split('(')[0].trim()}` : `${c1.nakshatra.split('(')[0].trim()} ↔ ${c2.nakshatra.split('(')[0].trim()}`,
        matchedText: isTe
          ? 'జన్మ నక్షత్రాల అనుకూలత వల్ల ఆరోగ్యం, ఆయుష్షు, అదృష్టం మరియు కష్టకాలంలో పరస్పర అండదండలు శుభప్రదంగా ఉంటాయి.'
          : 'Favorable birth-star rhythm brings health resilience, longevity, shared luck, and mutual support through ups and downs.',
        unmatchedText: isTe
          ? 'పాక్షికం లేదా తక్కువ స్కోరు ఉన్నప్పుడు ఆరోగ్యం, ఒత్తిడి విషయంలో జాగ్రత్త వహించాలి. పెద్దల సలహా, నక్షత్ర శాంతి/దానాలు సూచిస్తారు.'
          : 'Partial/low score suggests being attentive to stress, travel safety, and health routines. Traditional remedies (Daanam/archana) and calm planning help.'
      },
      {
        id: 'yoni', nameEn: '4. Yoni Koota', nameTe: '4. యోని కూటం', score: yoniPts, max: 4,
        pair: isTe ? `${YONI_NAMES_TE[yo1]} • ${YONI_NAMES_TE[yo2]}` : `${YONI_NAMES_EN[yo1]} • ${YONI_NAMES_EN[yo2]}`,
        matchedText: isTe
          ? 'మానసిక-శారీరక సాన్నిహిత్యం, సహజ స్వభావ అనుకూలత మరియు సంతృప్తికరమైన దాంపత్య జీవితాన్ని సూచిస్తుంది.'
          : 'Deep instinctive rapport, physical/emotional compatibility, and natural comfort in day-to-day living.',
        unmatchedText: isTe
          ? 'సహజ అలవాట్లు, భావవ్యక్తీకరణలో భిన్నత్వం ఉండవచ్చు. ఓపిక, పరస్పర గౌరవంతో ఈ అಂತರాన్ని సులభంగా పూడ్చవచ్చు.'
          : 'Contrasting instincts or affection styles may require patience and honest communication to stay closely connected.'
      },
      {
        id: 'maitri', nameEn: '5. Graha Maitri', nameTe: '5. గ్రహ మైత్రి', score: maitriPts, max: 5,
        pair: isTe ? `${LORD_NAME_TE[RASHI_LORD_ID[r1]]} • ${LORD_NAME_TE[RASHI_LORD_ID[r2]]}` : `${LORD_NAME_EN[RASHI_LORD_ID[r1]]} • ${LORD_NAME_EN[RASHI_LORD_ID[r2]]}`,
        matchedText: isTe
          ? 'ఇద్దరి రాశ్యాధిపతుల మధ్య స్నేహం ఉండటం వల్ల మానసిక సాంగత్యం, ఆలోచనా ఏకీభావం మరియు దీర్ఘకాలిక బంధం బలంగా ఉంటాయి.'
          : 'Strong mental friendship—both Rashi lords harmonize well, enabling easy communication, shared values, and lasting companionship.',
        unmatchedText: isTe
          ? 'రాశ్యాధిపతుల శత్రుత్వం వల్ల చిన్న విషయాల్లో అభిప్రాయ భేదాలు తలెత్తవచ్చు. వాదనలకు బదులు సమస్యపై దృష్టి పెట్టడం మేలు.'
          : 'Friction between Rashi lords can create differing communication styles or misunderstandings. Active listening and empathy bridge the gap.'
      },
      {
        id: 'gana', nameEn: '6. Gana Koota', nameTe: '6. గణ కూటం', score: ganaPts, max: 6,
        pair: isTe ? `${GANAS_TE[gn1]} • ${GANAS_TE[gn2]}` : `${GANAS_EN[gn1]} • ${GANAS_EN[gn2]}`,
        matchedText: isTe
          ? 'స్వభావం (దేవ/మనుష్య/రాక్షస) చక్కగా సరిపోవడం వల్ల ప్రతిస్పందించే తీరు, కుటుంబ వాతావరణం సామరస్యంగా ఉంటాయి.'
          : 'Well-matched temperaments—both react similarly under stress and share compatible expectations at home.',
        unmatchedText: isTe
          ? 'గణ దోషం (ఉదా: దేవ–రాక్షస లేదా మనుష్య–రాక్షస) వల్ల ఆవేశం/సున్నితత్వంలో వ్యత్యాసం ఉండవచ్చు. గ్రహ మైత్రి, భకూట్ బాగుంటే పరిహారంతో సరిపోతుంది.'
          : 'Temperament mismatch (e.g., gentle vs fiery reactions under stress). Often softened when Graha Maitri & Bhakoot score high, plus patience.'
      },
      {
        id: 'bhakoot', nameEn: '7. Bhakoot (Rashi) Koota', nameTe: '7. భకూట్ (రాశి) కూటం', score: bhakootPts, max: 7,
        pair: `${diff}/${invDiff} ${sameLord && badBhakoot ? (isTe ? '(అధిపతి ఒకే గ్రహం — దోష భంగం)' : '(Same Lord — Cancelled)') : ''}`.trim(),
        matchedText: isTe
          ? 'కుటుంబ సౌఖ్యం, ఆర్థిక అభివృద్ధి, సంతాన శుభాలు మరియు భావోద్వేగ ప్రవాహం అద్భుతంగా ఉంటాయి.'
          : 'Excellent family prosperity, steady emotional bond, financial harmony, and mutual growth as a household.',
        unmatchedText: isTe
          ? '6/8 (షడాష్టకం), 2/12 లేదా 5/9 భకూట్ దోషం: ఆర్థిక లేదా భావోద్వేగ హెచ్చుతగ్గులను సూచిస్తుంది. గ్రహ మైత్రి బాగుంటే దోష భంగం అవుతుంది — జ్యోతిష్యుల సలహా తీసుకోండి.'
          : 'Bhakoot Dosha (6/8, 2/12, or 5/9 axis): signals possible financial or emotional adjustments. Strong Graha Maitri or Navamsa check can cancel/mitigate this—consult a Siddhanti.'
      },
      {
        id: 'nadi', nameEn: '8. Nadi Koota', nameTe: '8. నాడి కూటం', score: nadiPts, max: 8,
        pair: isTe ? `${NADIS_TE[nd1]} • ${NADIS_TE[nd2]}` : `${NADIS_EN[nd1]} • ${NADIS_EN[nd2]}`,
        matchedText: isTe
          ? 'అత్యధిక ప్రాధాన్యత గల కూటం (8 పాయింట్లు). ఆరోగ్య సమతుల్యత, వంశపారంపర్య శక్తి మరియు సంతాన క్షేమం శుభప్రదంగా ఉంటాయి.'
          : 'Highest-weight Koota (8 pts). Different Nadis represent complementary constitutions (Vata/Pitta/Kapha), favoring good health and progeny well-being.',
        unmatchedText: isTe
          ? 'నాడి దోషం (ఒకే నాడి): ఇద్దరి శారీరక-ఆరోగ్య తత్వం ఒకేలా ఉండటం వల్ల జాగ్రత్త అవసరం. వేర్వేరు పాదాలు/నక్షత్రాలు ఉంటే పరిహారం లేదా సిద్ధాంతి సలహా తప్పనిసరి.'
          : 'Nadi Dosha (same Nadi): indicates overlapping constitutions. Traditional charts check cancellations (different Rashi/Pada/Nakshatra) and advise consulting a qualified Siddhanti.'
      }
    ];

    const total = kootas.reduce((s, k) => s + k.score, 0);
    return { total, max: 36, kootas };
  };

  /* =========================================================================
   * 3. ZERO-KNOWLEDGE BEGINNER'S GUIDE TO VEDIC JYOTHISHYAM (EN & TE)
   * ========================================================================= */
  window.renderJyothishyamGuideContent = (filterCat = 'ALL', query = '') => {
    const isTe = (typeof currentLang !== 'undefined' && currentLang === 'te');
    const q = (query || '').trim().toLowerCase();

    const sections = [
      {
        cat: 'BASICS', icon: 'crystal.svg',
        titleEn: 'What is Vedic Jyothishyam?', titleTe: 'వైదిక జ్యోతిష్యం అంటే ఏమిటి?',
        badgeEn: 'Start Here', badgeTe: 'ఇక్కడి నుండి ప్రారంభించండి',
        bodyEn: '“Jyoti” means light and “Ish” means lord — Jyothishyam literally means the Science of Light. It is a Vedic mirror that maps the exact positions of the Sun, Moon, and planets at the moment and place of your birth (a Janma Kundali). It does NOT force your fate; think of it like a weather forecast — it shows sunny seasons to build boldly and rainy seasons to carry an umbrella!',
        bodyTe: '“జ్యోతి” అంటే వెలుగు. మీరు పుట్టిన ఖచ్చితమైన సమయం, ప్రదేశంలో సూర్యుడు, చంద్రుడు మరియు గ్రహాల స్థితిని చూపే వైదిక దర్పణమే జన్మ కుండలి. ఇది భవిష్యత్తును బలవంతంగా నిర్ణయించదు — వాతావరణ సూచనలాగా ఎప్పుడు ముందుకు సాగాలి, ఎప్పుడు జాగ్రత్తగా ఉండాలో తెలియజేస్తుంది.'
      },
      {
        cat: 'BASICS', icon: 'globe.svg',
        titleEn: 'How to Read the South Indian Chart', titleTe: 'దక్షిణ భారత రాశి చక్రాన్ని ఎలా చదవాలి?',
        badgeEn: 'Chart Reading', badgeTe: 'చక్ర పఠనం',
        bodyEn: 'In Telugu/South Indian astrology, the 12 boxes represent FIXED Zodiac Signs (Rashis) going clockwise starting with Aries (Mesha) at the second box from top-left. Look for “As” or “Lagna” — that is your House 1 (Self). Count clockwise from Lagna to find House 2 (Money), House 3 (Siblings), all the way to House 12!',
        bodyTe: 'దక్షిణ భారత/తెలుగు రాశి చక్రంలో 12 గదులు స్థిరంగా ఉంటాయి. పై వరుసలో రెండవ గది మేష రాశి నుండి సవ్యదిశలో (Clockwise) తిరుగుతాయి. “లగ్నం / As” ఉన్న గదిని 1వ భావంగా (మీ స్వభావం) తీసుకుని, అక్కడి నుండి సవ్యదిశలో 2 నుండి 12 భావాలను లెక్కించాలి.'
      },
      {
        cat: 'PILLARS', icon: 'sun.svg',
        titleEn: 'The Big 3: Lagna, Moon Sign & Sun Sign', titleTe: 'ముఖ్యమైన 3 స్తంభాలు: లగ్నం, చంద్ర రాశి, సూర్య రాశి',
        badgeEn: 'Core Trio', badgeTe: 'ప్రధాన త్రితయం',
        bodyEn: '1) Janma Lagna (Ascendant) = the eastern horizon at your birth time (changes every ~2 hrs). It governs your body, personality style & all 12 Houses.  2) Chandra Rashi (Moon Sign) = where the Moon sat (changes every ~2.25 days). This is what Telugu Rashi Phalalu & matching use — it shows your mind, feelings & habits!  3) Surya Rashi (Sun Sign) = your core confidence & soul purpose (changes every ~30 days).',
        bodyTe: '1) జన్మ లగ్నం = మీరు పుట్టిన సమయంలో తూర్పున ఉదయించిన రాశి (~2 గంటలకోసారి మారుతుంది) — ఇది శరీరం, జీవన శైలిని చూపుతుంది.  2) చంద్ర రాశి (జన్మ రాశి) = మనస్సు, ఆలోచనలు, భావోద్వేగాలను చూపుతుంది — తెలుగు రాశి ఫలాలు దీని ఆధారంగానే చెబుతారు!  3) సూర్య రాశి = ఆత్మబలం, ఆత్మవిశ్వాసాన్ని సూచిస్తుంది.'
      },
      {
        cat: 'RASHIS', icon: 'sparkles.svg',
        titleEn: 'The 12 Rashis (Zodiac Signs) — Quick Guide', titleTe: '12 రాశులు — సులభ పరిచయం',
        badgeEn: '12 Signs', badgeTe: '12 రాశులు',
        bodyEn: '• Mesha (Aries, Fire, Mars): Bold, starter  • Vrishabha (Taurus, Earth, Venus): Steady, patient  • Mithuna (Gemini, Air, Mercury): Curious, expressive  • Karkataka (Cancer, Water, Moon): Caring, intuitive  • Simha (Leo, Fire, Sun): Confident, warm leader  • Kanya (Virgo, Earth, Mercury): Detailed, analytical  • Tula (Libra, Air, Venus): Balanced, fair  • Vrishchika (Scorpio, Water, Mars): Intense, resilient  • Dhanu (Sagittarius, Fire, Jupiter): Wise, adventurous  • Makara (Capricorn, Earth, Saturn): Disciplined, ambitious  • Kumbha (Aquarius, Air, Saturn): Innovative, humanitarian  • Meena (Pisces, Water, Jupiter): Compassionate, spiritual.',
        bodyTe: '• మేషం (అగ్ని, కుజుడు): ధైర్యం  • వృషభం (భూమి, శుక్రుడు): సహనం  • మిథునం (వాయువు, బుధుడు): చురుకుదనం  • కర్కాటకం (జలం, చంద్రుడు): మమకారం  • సింహం (అగ్ని, రవి): నాయకత్వం  • కన్య (భూమి, బుధుడు): విశ్లేషణ  • తుల (వాయువు, శుక్రుడు): సమతుల్యత  • వృశ్చికం (జలం, కుజుడు): పట్టుదల  • ధనుస్సు (అగ్ని, గురువు): జ్ఞానం  • మకరం (భూమి, శని): క్రమశిక్షణ  • కుంభం (వాయువు, శని): కొత్త ఆలోచనలు  • మీనం (జలం, గురువు): కరుణ, ఆధ్యాత్మికత.'
      },
      {
        cat: 'PILLARS', icon: 'moon.svg',
        titleEn: '27 Nakshatras & 4 Padas (Birth Stars)', titleTe: '27 నక్షత్రాలు & 4 పాదాలు',
        badgeEn: 'Stars', badgeTe: 'నక్షత్రాలు',
        bodyEn: 'Each 30° Rashi is divided into smaller 13°20′ star zones called Nakshatras (27 in total, from Ashwini to Revati). Each Nakshatra has 4 Padas (quarters of 3°20′) — traditionally used to pick auspicious starting sounds for baby names, calculate Tarabalam (daily luck!), and determine your starting Vimshottari Dasha life chapter.',
        bodyTe: 'ప్రతి 30° రాశిని చిన్న నక్షత్ర భాగాలుగా (మొత్తం 27 — అశ్విని నుండి రేవతి వరకు) విభజించారు. ప్రతి నక్షత్రానికి 4 పాదాలు ఉంటాయి. ఇవి శిశువు నామకరణ అక్షరం, తారాబలం (రోజువారీ అనుకూలత) మరియు మీ మొదటి మహాదశను నిర్ణయిస్తాయి.'
      },
      {
        cat: 'PLANETS', icon: 'sun.svg',
        titleEn: 'The 9 Navagrahas (Planets in Everyday Terms)', titleTe: 'నవగ్రహాలు — సాధారణ భాషలో అర్థం',
        badgeEn: '9 Grahas', badgeTe: '9 గ్రహాలు',
        bodyEn: '• Surya (Sun): Vitality, father, leadership  • Chandra (Moon): Mind, mother, emotions  • Kuja (Mars): Energy, courage, action  • Budha (Mercury): Speech, logic, business  • Guru (Jupiter): Wisdom, teachers, blessings  • Shukra (Venus): Love, arts, comfort, marriage  • Shani (Saturn): Discipline, karma, patience  • Rahu: Ambition, tech, breakthroughs, sudden shifts  • Ketu: Intuition, detachment, inner spirituality.',
        bodyTe: '• రవి (సూర్యుడు): ఆరోగ్యం, నాయకత్వం  • చంద్రుడు: మనస్సు, తల్లి, భావోద్వేగం  • కుజుడు: ధైర్యం, శక్తి  • బుధుడు: బుద్ధి, వ్యాపారం, వాక్కు  • గురువు: జ్ఞానం, గురువు, శుభం  • శుక్రుడు: ప్రేమ, కళలు, దాంపత్యం  • శని: క్రమశిక్షణ, కర్మఫలం, సహనం  • రాహువు: ఆకాంక్ష, సాంకేతికత, ఆకస్మిక మార్పులు  • కేతువు: ఆధ్యాత్మికత, అంతర్జ్ఞానం.'
      },
      {
        cat: 'HOUSES', icon: 'home.svg',
        titleEn: 'The 12 Bhavas (Life Houses)', titleTe: '12 భావాలు (జీవిత రంగాలు)',
        badgeEn: 'Houses', badgeTe: 'భావాలు',
        bodyEn: 'H1: Self & Health  •  H2: Money, Family & Speech  •  H3: Courage, Siblings & Effort  •  H4: Home, Mother & Peace  •  H5: Education, Creativity & Children  •  H6: Daily Work, Routine & Healing  •  H7: Marriage & Partnerships  •  H8: Deep Transformation & Research  •  H9: Luck, Dharma & Higher Learning  •  H10: Career, Status & Reputation  •  H11: Gains, Income & Friends  •  H12: Rest, Foreign Travel & Spirituality.',
        bodyTe: 'H1: వ్యక్తిత్వం/ఆరోగ్యం  •  H2: ధనం/కుటుంబం/వాక్కు  •  H3: ధైర్యం/సోదరులు  •  H4: ఇల్లు/తల్లి/సుఖం  •  H5: విద్య/సృజనాత్మకత/సంతానం  •  H6: ఉద్యోగం/ఆరోగ్య శ్రద్ధ  •  H7: వివాహం/భాగస్వామ్యం  •  H8: మార్పులు/పరిశోధన  •  H9: అదృష్టం/ధర్మం  •  H10: వృత్తి/కీర్తి  •  H11: లాభం/మిత్రులు  •  H12: విశ్రాంతి/విదేశీ యానం/ఆధ్యాత్మికత.'
      },
      {
        cat: 'TIME', icon: 'clock.svg',
        titleEn: 'Vimshottari Dasha, Gochara & Sade Sati', titleTe: 'వింశోత్తరి దశ, గోచారం & ఏలినాటి శని',
        badgeEn: 'Timing', badgeTe: 'కాల గణన',
        bodyEn: '• Dasha = Your personal "Life Chapters" (120-year cycle). Whichever planet runs your active Mahadasha highlights its house topics.  • Gochara = Live sky transits ("today’s weather") interacting with your natal Moon sign.  • Sade Sati (7.5 yrs) = Saturn transiting near your Moon sign. It is NOT a curse — it is a master teacher period rewarding patience, honesty, and hard work!',
        bodyTe: '• దశ = మీ జీవితంలోని ప్రధాన “అధ్యాయాలు” (120 సంవత్సరాల చక్రం). ప్రస్తుతం నడుస్తున్న దశాధిపతి ఆ భావ ఫలితాలను ఇస్తాడు.  • గోచారం = నేటి ఆకాశంలో గ్రహాల సంచారం (వాతావరణంలాంటిది).  • ఏలినాటి శని (7.5 ఏళ్లు) = భయపడాల్సిన శాపం కాదు; సహనం, నిజాయితీ, కష్టపడి పనిచేసేవారికి బలమైన పునాది వేసే పరిణతి కాలం!'
      },
      {
        cat: 'MATCHING', icon: 'ring.svg',
        titleEn: 'Vivaha Pontana (36 Gunas) Explained Simply', titleTe: 'వివాహ పొంతన (36 గుణాలు) సులభంగా',
        badgeEn: 'Marriage', badgeTe: 'వివాహ పొంతన',
        bodyEn: 'Ashtakoota checks 8 dimensions totaling 36 points: Varna (1 — respect), Vashya (2 — mutual pull), Tara (3 — luck/health), Yoni (4 — closeness), Graha Maitri (5 — mental friendship), Gana (6 — temperament), Bhakoot (7 — family prosperity), and Nadi (8 — health/progeny). 18+ is traditionally acceptable, 24–36 is great. Even low Nadi/Bhakoot scores often have valid Vedic cancellations (Dosha Bhanga), so never panic — always look at the full chart with trust and respect!',
        bodyTe: 'అష్టకూటలో 8 అంశాలు (మొత్తం 36 పాయింట్లు): వర్ణం (1), వశ్యం (2), తార (3), యోని (4), గ్రహ మైత్రి (5), గణం (6), భకూట్ (7), నాడి (8). 18+ సాధారణంగా ఆమోదయోగ్యం, 24–36 అత్యుత్తమం. నాడి లేదా భకూట్ తక్కువ ఉన్నా కొన్నిసార్లు దోష భంగం ఉంటుంది — పూర్తి జాతకాన్ని ప్రశాంతంగా పరిశీలించాలి.'
      },
      {
        cat: 'BASICS', icon: 'diya.svg',
        titleEn: 'Healthy Mindset: Guidance, Not Fear', titleTe: 'సరైన దృక్పథం: భయం కాదు, మార్గదర్శకం',
        badgeEn: 'Wisdom', badgeTe: 'సద్వివేకం',
        bodyEn: 'Vedic wisdom emphasizes Purushartha (your conscious effort, kindness, and smart choices). Jyothishyam helps you pick calmer moments, understand your strengths, and approach tough phases with patience — never use charts to create anxiety or judge others rigidly.',
        bodyTe: 'వైదిక జ్ఞానం పురుషార్థాన్ని (మీ స్వంత ప్రయత్నం, మంచి ప్రవర్తన, వివేకం) ఎప్పుడూ ముందుంచుతుంది. జ్యోతిష్యం భయపెట్టడానికి కాదు — మీ బలాలు తెలుసుకోవడానికి, కష్టకాలాన్ని సహనంతో దాటడానికి ఒక వెలుగులా ఉపయోగపడుతుంది.'
      }
    ];

    const filtered = sections.filter(s => {
      const catOk = filterCat === 'ALL' || s.cat === filterCat;
      if (!catOk) return false;
      if (!q) return true;
      return `${s.titleEn} ${s.titleTe} ${s.bodyEn} ${s.bodyTe} ${s.badgeEn}`.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      return `<div class="p-5 rounded-2xl bg-white/5 border border-white/10 text-center text-xs text-slate-400">${isTe ? 'సరిపోయే అంశం కనుగొనబడలేదు.' : 'No guide topics matched your filter.'}</div>`;
    }

    return filtered.map(s => `
      <div class="pt-kpi-tile p-4 rounded-2xl bg-white/5 border border-white/10 border-l-[3px] border-l-amber-400/70 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-8 h-8 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <img src="./assets/icons/${s.icon}" alt="" class="w-4 h-4" />
            </span>
            <h3 class="text-sm font-extrabold text-white leading-snug">${isTe ? s.titleTe : s.titleEn}</h3>
          </div>
          <span class="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 whitespace-nowrap shrink-0">${isTe ? s.badgeTe : s.badgeEn}</span>
        </div>
        <p class="text-xs text-slate-200 leading-relaxed whitespace-pre-line">${isTe ? s.bodyTe : s.bodyEn}</p>
      </div>
    `).join('');
  };
})();
