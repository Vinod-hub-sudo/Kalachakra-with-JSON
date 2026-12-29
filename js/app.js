try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
const CORRIDOR_TRAINS = {"TPTY": [{"no": "20701", "name": "Secunderabad–Tirupati Vande Bharat", "origin": "SC", "dep": "06:00", "arr": "14:15", "dur": "08h 15m", "days": "Except Tue", "classes": "CC EC"}, {"no": "17406", "name": "Krishna Express", "origin": "SC / CHZ", "dep": "06:05", "arr": "21:15", "dur": "15h 10m", "days": "Daily", "classes": "3A SL CC 2S"}, {"no": "17652", "name": "Kacheguda–Chengalpattu Exp", "origin": "KCG", "dep": "17:00", "arr": "04:45+1", "dur": "11h 45m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "17069", "name": "Hyderabad–Kanyakumari Exp", "origin": "HYB / SC / CHZ", "dep": "17:10", "arr": "06:10+1", "dur": "13h 00m", "days": "Wed", "classes": "1A 2A 3A SL"}, {"no": "12734", "name": "Narayanadri SF Express", "origin": "SC", "dep": "18:25", "arr": "06:25+1", "dur": "12h 00m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12764", "name": "Padmavati SF Express", "origin": "SC", "dep": "18:40", "arr": "06:55+1", "dur": "12h 15m", "days": "M T W F S", "classes": "1A 2A 3A SL"}, {"no": "07424", "name": "SC–Charlapalli–Tirupati Spl", "origin": "SC / CHZ", "dep": "20:00", "arr": "08:30+1", "dur": "12h 30m", "days": "Thu", "classes": "2A 3A SL"}, {"no": "12797", "name": "Venkatadri SF Express", "origin": "KCG", "dep": "20:05", "arr": "07:55+1", "dur": "11h 50m", "days": "Daily", "classes": "1A 2A 3A SL"}], "BZA": [{"no": "20707", "name": "SC–Visakhapatnam Vande Bharat", "origin": "SC", "dep": "05:05", "arr": "09:20", "dur": "04h 15m", "days": "Except Thu", "classes": "CC EC"}, {"no": "07471", "name": "Hyderabad–Charlapalli–BZA Spl", "origin": "HYB / SC / CHZ", "dep": "06:40", "arr": "13:15", "dur": "06h 35m", "days": "Mon Wed", "classes": "2A 3A SL"}, {"no": "17202", "name": "Golconda Express", "origin": "SC / CHZ", "dep": "12:30", "arr": "19:20", "dur": "06h 50m", "days": "Daily", "classes": "CC 2S"}, {"no": "12748", "name": "Palnadu SF Express", "origin": "SC", "dep": "14:15", "arr": "19:15", "dur": "05h 00m", "days": "Daily", "classes": "CC 2S"}, {"no": "12704", "name": "Falaknuma SF Express", "origin": "SC", "dep": "15:55", "arr": "21:05", "dur": "05h 10m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12714", "name": "Satavahana SF Express", "origin": "SC / CHZ", "dep": "16:25", "arr": "21:55", "dur": "05h 30m", "days": "Daily", "classes": "CC 2S 3E"}, {"no": "12738", "name": "Goutami SF Express", "origin": "SC / CHZ", "dep": "21:15", "arr": "02:35+1", "dur": "05h 20m", "days": "Daily", "classes": "1A 2A 3A SL"}], "VSKP": [{"no": "12806", "name": "Janmabhoomi SF Express", "origin": "SC / CHZ", "dep": "07:10", "arr": "19:45", "dur": "12h 35m", "days": "Daily", "classes": "CC 2S 3E"}, {"no": "20834", "name": "SC–Visakhapatnam Vande Bharat", "origin": "SC", "dep": "15:00", "arr": "23:30", "dur": "08h 30m", "days": "Except Sun", "classes": "CC EC"}, {"no": "17016", "name": "Visakha Express", "origin": "SC / CHZ", "dep": "16:50", "arr": "07:35+1", "dur": "14h 45m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "12728", "name": "Godavari SF Express", "origin": "HYB / SC", "dep": "17:15", "arr": "05:50+1", "dur": "12h 35m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "18520", "name": "LTT–Visakhapatnam Express", "origin": "SC / CHZ", "dep": "20:40", "arr": "09:40+1", "dur": "13h 00m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "07810", "name": "Kacheguda–CHZ–VSKP Special", "origin": "KCG / CHZ", "dep": "20:45", "arr": "09:30+1", "dur": "12h 45m", "days": "Fri", "classes": "2A 3A SL"}], "KRNT": [{"no": "17023", "name": "Tungabhadra Express", "origin": "SC / KCG", "dep": "07:30", "arr": "12:15", "dur": "04h 45m", "days": "Daily", "classes": "CC 2S"}, {"no": "12785", "name": "Kacheguda–Mysuru SF Express", "origin": "KCG", "dep": "19:05", "arr": "23:10", "dur": "04h 05m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17603", "name": "KCG–Yelahanka Prashanti Nilayam", "origin": "KCG", "dep": "21:05", "arr": "01:15+1", "dur": "04h 10m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17250", "name": "SC–Machilipatnam (via MRK)", "origin": "SC / CHZ", "dep": "21:30", "arr": "04:45+1", "dur": "07h 15m", "days": "Daily", "classes": "2A 3A SL"}], "KZJ": [{"no": "17011", "name": "Hyderabad–Sirpur Kaghaznagar", "origin": "HYB / SC / CHZ", "dep": "05:10", "arr": "07:35", "dur": "02h 25m", "days": "Daily", "classes": "CC 2S"}, {"no": "12757", "name": "SC–CHZ–Kaghaznagar SF Exp", "origin": "SC / CHZ", "dep": "08:20", "arr": "10:35", "dur": "02h 15m", "days": "Daily", "classes": "CC 2S"}, {"no": "17233", "name": "Bhagyanagar Express", "origin": "SC / CHZ", "dep": "15:35", "arr": "18:10", "dur": "02h 35m", "days": "Daily", "classes": "CC 2S 3E"}, {"no": "07755", "name": "SC–CHZ–Warangal MEMU", "origin": "SC / CHZ", "dep": "17:45", "arr": "20:10", "dur": "02h 25m", "days": "Daily", "classes": "MEMU"}, {"no": "17034", "name": "SC–Bhadrachalam Road Exp", "origin": "SC / CHZ", "dep": "22:15", "arr": "05:30+1", "dur": "07h 15m", "days": "Daily", "classes": "2A 3A SL"}], "NZB": [{"no": "17661", "name": "Kacheguda–Nagarsol Express", "origin": "KCG", "dep": "04:50", "arr": "10:03", "dur": "05h 13m", "days": "Daily", "classes": "1A 2A 3A SL 2S"}, {"no": "20811", "name": "Visakhapatnam–Nanded SF Express", "origin": "CHZ", "dep": "07:00", "arr": "11:33", "dur": "04h 33m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "20809", "name": "Sambalpur–Nanded SF Express", "origin": "CHZ", "dep": "07:00", "arr": "11:33", "dur": "04h 33m", "days": "Tue Sat", "classes": "2A 3A SL"}, {"no": "17641", "name": "Kacheguda–Narkher Express", "origin": "KCG", "dep": "07:10", "arr": "11:03", "dur": "03h 53m", "days": "Except Mon", "classes": "2A 3A SL 2S"}, {"no": "17639", "name": "Kacheguda–Akola Express", "origin": "KCG", "dep": "07:10", "arr": "11:03", "dur": "03h 53m", "days": "Mon", "classes": "2A 3A SL 2S"}, {"no": "77605", "name": "Kacheguda–Bodhan / Nizamabad Passenger", "origin": "KCG", "dep": "13:10", "arr": "18:55", "dur": "05h 45m", "days": "Daily", "classes": "2S"}, {"no": "17058", "name": "Devagiri Express", "origin": "SC / HYB", "dep": "13:25", "arr": "16:28", "dur": "03h 03m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17020", "name": "Hyderabad–Hisar Express", "origin": "HYB", "dep": "15:10", "arr": "18:38", "dur": "03h 28m", "days": "Sat", "classes": "2A 3A SL"}, {"no": "17295", "name": "Kakinada Port–Hisar Express", "origin": "CHZ", "dep": "16:10", "arr": "20:05", "dur": "03h 55m", "days": "Tue", "classes": "2A 3A SL"}, {"no": "17064", "name": "Ajanta Express", "origin": "KCG / SC", "dep": "18:30", "arr": "21:58", "dur": "03h 28m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12787", "name": "Narsapur–Nagarsol SF Express", "origin": "CHZ", "dep": "19:25", "arr": "22:49", "dur": "03h 24m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "17241", "name": "Narsapur–Nagarsol Express", "origin": "CHZ", "dep": "19:25", "arr": "22:49", "dur": "03h 24m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "17405", "name": "Krishna Express", "origin": "CHZ", "dep": "20:25", "arr": "00:24+1", "dur": "03h 59m", "days": "Daily", "classes": "2A 3A SL 2S"}, {"no": "19559", "name": "Tirupati–Okha Weekly Express", "origin": "KCG", "dep": "20:55", "arr": "01:20+1", "dur": "04h 25m", "days": "Thu", "classes": "2A 3A SL"}, {"no": "17231", "name": "Narsapur–Nagarsol Express", "origin": "CHZ", "dep": "20:40", "arr": "00:59+1", "dur": "04h 19m", "days": "Fri", "classes": "2A 3A SL"}, {"no": "17663", "name": "Rachakonda–Nagarsol Express", "origin": "SC", "dep": "22:00", "arr": "02:15+1", "dur": "04h 15m", "days": "Daily", "classes": "2A 3A SL 2S"}, {"no": "17601", "name": "Kacheguda–Sri Ganganagar Express", "origin": "KCG", "dep": "22:00", "arr": "01:28+1", "dur": "03h 28m", "days": "Sat", "classes": "2A 3A SL"}, {"no": "16003", "name": "Chennai–Nagarsol Express", "origin": "KCG", "dep": "23:00", "arr": "03:28+1", "dur": "04h 28m", "days": "Sun", "classes": "2A 3A SL"}], "MAS": [{"no": "12604", "name": "Hyderabad–MGR Chennai Central SF", "origin": "HYB / SC", "dep": "16:45", "arr": "05:40+1", "dur": "12h 55m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17652", "name": "Kacheguda–Chengalpattu Exp", "origin": "KCG", "dep": "17:00", "arr": "07:45+1", "dur": "14h 45m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "12760", "name": "Charminar SF Express", "origin": "HYB / SC", "dep": "18:00", "arr": "07:50+1", "dur": "13h 50m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "07290", "name": "SC–CHZ–Chennai Egmore Spl", "origin": "SC / CHZ", "dep": "19:00", "arr": "09:15+1", "dur": "14h 15m", "days": "Sun Mon Fri", "classes": "2A 3A SL"}], "MDU": [{"no": "16734", "name": "Okha–Rameswaram Express", "origin": "KCG", "dep": "01:50", "arr": "15:10+1", "dur": "37h 20m", "days": "Thu", "classes": "2A 3A SL"}, {"no": "16353", "name": "Kacheguda–Nagercoil Express", "origin": "KCG", "dep": "15:45", "arr": "14:20+1", "dur": "22h 35m", "days": "Sun", "classes": "2A 3A SL"}, {"no": "17069", "name": "Hyderabad–Kanyakumari Exp", "origin": "HYB / SC / CHZ", "dep": "17:10", "arr": "16:45+1", "dur": "23h 35m", "days": "Wed", "classes": "1A 2A 3A SL"}, {"no": "07407", "name": "SC–CHZ–Velankanni Special", "origin": "SC / CHZ", "dep": "19:25", "arr": "17:30+1", "dur": "22h 05m", "days": "Tue", "classes": "2A 3A SL"}], "ERS": [{"no": "17230", "name": "Sabari Express", "origin": "SC / CHZ", "dep": "12:20", "arr": "12:55+1", "dur": "24h 35m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "07169", "name": "KCG–CHZ–Kottayam Sabarimala Spl", "origin": "KCG / CHZ", "dep": "12:30", "arr": "14:15+1", "dur": "25h 45m", "days": "Sun", "classes": "2A 3A SL"}, {"no": "07137", "name": "HYB–SC–CHZ–Kottayam Spl", "origin": "HYB / SC / CHZ", "dep": "12:45", "arr": "14:30+1", "dur": "25h 45m", "days": "Fri", "classes": "2A 3A SL"}, {"no": "20629", "name": "Sabari SF Express", "origin": "SC / CHZ", "dep": "14:25", "arr": "12:25+1", "dur": "22h 00m", "days": "Daily", "classes": "2A 3A SL"}], "SBC": [{"no": "20703", "name": "Kacheguda–Yesvantpur Vande Bharat", "origin": "KCG", "dep": "05:30", "arr": "14:00", "dur": "08h 30m", "days": "Except Wed", "classes": "CC EC"}, {"no": "12785", "name": "Kacheguda–Mysuru SF Express", "origin": "KCG", "dep": "19:05", "arr": "06:25+1", "dur": "11h 20m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12735", "name": "SC–CHZ–Yesvantpur Garib Rath", "origin": "SC / CHZ", "dep": "19:45", "arr": "07:40+1", "dur": "11h 55m", "days": "Sun Wed Fri", "classes": "3A"}, {"no": "07065", "name": "CHZ–SC–SMVB Bengaluru Spl", "origin": "CHZ / SC", "dep": "21:50", "arr": "09:30+1", "dur": "11h 40m", "days": "Mon", "classes": "2A 3A SL"}], "MAJN": [{"no": "17021", "name": "Hyderabad–Vasco-Da-Gama Exp", "origin": "HYB / SC", "dep": "09:20", "arr": "02:30+1", "dur": "17h 10m", "days": "Thu", "classes": "2A 3A SL"}, {"no": "17075", "name": "Charlapalli–SC–Belagavi Exp", "origin": "CHZ / SC", "dep": "16:00", "arr": "06:30+1", "dur": "14h 30m", "days": "Sat", "classes": "2A 3A SL"}, {"no": "17322", "name": "Jasidih–Vasco-Da-Gama (via Hubballi)", "origin": "CHZ / SC", "dep": "18:30", "arr": "08:40+1", "dur": "14h 10m", "days": "Tue", "classes": "2A 3A SL"}], "PUNE": [{"no": "18519", "name": "VSKP–CHZ–SC–Mumbai LTT Exp", "origin": "CHZ / SC", "dep": "12:20", "arr": "04:15+1", "dur": "15h 55m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "12702", "name": "Hussainsagar SF Express", "origin": "HYB", "dep": "14:50", "arr": "00:35+1", "dur": "09h 45m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17206", "name": "COA–CHZ–SC–Sainagar Shirdi Exp", "origin": "CHZ / SC", "dep": "15:05", "arr": "08:30+1", "dur": "17h 25m", "days": "Mon Wed Fri", "classes": "2A 3A SL"}, {"no": "17014", "name": "CHZ–SC–HYB–Hadapsar (Pune) Exp", "origin": "CHZ / SC / HYB", "dep": "19:50", "arr": "07:10+1", "dur": "11h 20m", "days": "Mon Wed Sat", "classes": "2A 3A SL"}], "SNSI": [{"no": "17206", "name": "Kakinada–CHZ–SC–Sainagar Shirdi", "origin": "CHZ / SC", "dep": "15:05", "arr": "08:30+1", "dur": "17h 25m", "days": "Mon Wed Fri", "classes": "2A 3A SL"}, {"no": "17208", "name": "Vijayawada–CHZ–SC–Shirdi Exp", "origin": "CHZ / SC", "dep": "15:05", "arr": "08:30+1", "dur": "17h 25m", "days": "Tue", "classes": "2A 3A SL"}, {"no": "17002", "name": "Secunderabad–Sainagar Shirdi Exp", "origin": "SC", "dep": "16:45", "arr": "09:10+1", "dur": "16h 25m", "days": "Fri Sun", "classes": "2A 3A SL"}, {"no": "17064", "name": "Ajanta Express (to Manmad/Kopargaon)", "origin": "SC", "dep": "18:55", "arr": "07:45+1", "dur": "12h 50m", "days": "Daily", "classes": "1A 2A 3A SL"}], "PURI": [{"no": "12704", "name": "Falaknuma SF Express (to BBS/KUR)", "origin": "SC", "dep": "15:55", "arr": "11:45+1", "dur": "19h 50m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17016", "name": "Visakha Express (to Bhubaneswar)", "origin": "SC / CHZ", "dep": "16:50", "arr": "15:25+1", "dur": "22h 35m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "18520", "name": "LTT–VSKP (Connects East Coast Exp)", "origin": "SC / CHZ", "dep": "20:40", "arr": "17:40+1", "dur": "21h 00m", "days": "Daily", "classes": "2A 3A SL"}], "BSB": [{"no": "22535", "name": "Rameswaram–Banaras SF Express", "origin": "SC", "dep": "07:20", "arr": "10:15+1", "dur": "26h 55m", "days": "Thu", "classes": "2A 3A SL"}, {"no": "12791", "name": "Secunderabad–Danapur SF Express", "origin": "SC", "dep": "09:25", "arr": "13:30+1", "dur": "28h 05m", "days": "Daily", "classes": "2A 3A SL"}, {"no": "15024", "name": "YPR–KCG–Gorakhpur (Ayodhya/BSB)", "origin": "KCG", "dep": "10:40", "arr": "15:15+1", "dur": "28h 35m", "days": "Fri", "classes": "2A 3A SL"}, {"no": "07091", "name": "HYB–SC–CHZ–Danapur Special", "origin": "HYB / SC / CHZ", "dep": "12:30", "arr": "18:00+1", "dur": "29h 30m", "days": "Sat", "classes": "2A 3A SL"}], "NDLS": [{"no": "12723", "name": "Telangana SF Express", "origin": "HYB / SC", "dep": "06:25", "arr": "07:40+1", "dur": "25h 15m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12649", "name": "Karnataka Sampark Kranti (via KCG)", "origin": "KCG", "dep": "08:10", "arr": "08:10+1", "dur": "24h 00m", "days": "Sun Mon Wed", "classes": "1A 2A 3A SL"}, {"no": "12437", "name": "Secunderabad–Hazrat Nizamuddin Rajdhani", "origin": "SC", "dep": "12:50", "arr": "10:25+1", "dur": "21h 35m", "days": "Wed", "classes": "1A 2A 3A"}, {"no": "12721", "name": "Dakshin SF Express", "origin": "HYB / SC", "dep": "23:25", "arr": "03:40+2", "dur": "28h 15m", "days": "Daily", "classes": "2A 3A SL"}], "ADI": [{"no": "22718", "name": "Secunderabad–Rajkot SF Express", "origin": "SC", "dep": "15:00", "arr": "13:45+1", "dur": "22h 45m", "days": "Wed Thu Sun", "classes": "2A 3A SL"}, {"no": "17018", "name": "Secunderabad–Rajkot Express", "origin": "SC", "dep": "15:15", "arr": "13:45+1", "dur": "22h 30m", "days": "Mon Tue Sat", "classes": "2A 3A SL"}, {"no": "20915", "name": "CHZ–SC–Indore Humsafar (via Ujjain)", "origin": "CHZ / SC", "dep": "20:45", "arr": "15:35+1", "dur": "18h 50m", "days": "Sun", "classes": "3A SL"}], "HYD": [{"no": "12703", "name": "Falaknuma SF Express", "origin": "HWH / VSKP / BZA", "dep": "04:10", "arr": "09:35 (SC)", "dur": "05h 25m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "17201", "name": "Golconda Express", "origin": "GNT / BZA / WL", "dep": "05:30", "arr": "13:45 (CHZ/SC)", "dur": "08h 15m", "days": "Daily", "classes": "CC 2S"}, {"no": "20708", "name": "Visakhapatnam–Secunderabad Vande Bharat", "origin": "VSKP / BZA", "dep": "05:45", "arr": "14:15 (SC)", "dur": "08h 30m", "days": "Except Thu", "classes": "CC EC"}, {"no": "12713", "name": "Satavahana SF Express", "origin": "BZA", "dep": "06:25", "arr": "11:55 (SC)", "dur": "05h 30m", "days": "Daily", "classes": "CC 2S 3E"}, {"no": "12727", "name": "Godavari SF Express", "origin": "VSKP / RJY / BZA", "dep": "17:20", "arr": "06:15+1 (HYB/SC)", "dur": "12h 55m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12798", "name": "Venkatadri SF Express", "origin": "CTR / TPTY / KRNT", "dep": "17:35", "arr": "06:20+1 (KCG)", "dur": "12h 45m", "days": "Daily", "classes": "1A 2A 3A SL"}, {"no": "12733", "name": "Narayanadri SF Express", "origin": "TPTY / NLR / GNT", "dep": "18:25", "arr": "06:35+1 (SC)", "dur": "12h 10m", "days": "Daily", "classes": "1A 2A 3A SL"}]};
    const CORRIDOR_BUSES = {"HWH": [{"op": "SBSTC / WBSTC Express & Volvo", "from": "Kolkata Esplanade / Howrah / Karunamoyee", "to": "Dakshineswar / Mayapur / Tarapith / Digha", "timings": "Every 30–60 mins (05:30 – 22:00)", "dur": "00h 45m – 05h 30m", "fare": "₹40 – ₹550"}, {"op": "Kolkata Metro + Local Feeder / Ferry", "from": "Esplanade / Dum Dum / Howrah", "to": "Kalighat / Dakshineswar / Nabadwip Ferry", "timings": "Every 10–15 mins (06:45 – 22:00)", "dur": "00h 20m – 01h 00m", "fare": "₹10 – ₹60"}],"TPTY": [{"op": "TGSRTC Garuda Plus / Lahari AC", "from": "MGBS / JBS / Miyapur (Hyd)", "to": "Tirupati Bus Stand (Alipiri)", "timings": "17:30, 18:45, 20:00, 21:15", "dur": "11h 30m", "fare": "₹1,150 – ₹1,650"}, {"op": "APSRTC Vennela / Amaravati AC", "from": "BHEL / Kukatpally / LB Nagar (Hyd)", "to": "Tirupati Central Bus Station", "timings": "18:00, 19:30, 20:30, 21:45", "dur": "11h 15m", "fare": "₹1,100 – ₹1,720"}, {"op": "AbhiBus Partner (Orange / IntrCity)", "from": "Gachibowli / Lakdikapul / LB Nagar", "to": "Tirupati / Renigunta Bypass", "timings": "18:15, 19:45, 21:00, 22:15", "dur": "11h 00m", "fare": "₹999 – ₹1,850"}, {"op": "APSRTC Sapthagiri Ghat Express", "from": "Tirupati RTC Bus Stand / Alipiri", "to": "Tirumala Hill Temple", "timings": "Every 5 mins (24x7)", "dur": "00h 45m", "fare": "₹90"}], "BZA": [{"op": "TGSRTC Garuda / Super Luxury", "from": "MGBS / KPHB / Dilsukhnagar (Hyd)", "to": "PNBS Vijayawada", "timings": "Every 30 mins (05:00 – 23:30)", "dur": "05h 30m", "fare": "₹520 – ₹890"}, {"op": "APSRTC Indra / Amaravati AC", "from": "Miyapur / Ameerpet / LB Nagar (Hyd)", "to": "Pandit Nehru Bus Station (PNBS)", "timings": "Every 20 mins (24x7)", "dur": "05h 15m", "fare": "₹550 – ₹950"}, {"op": "AbhiBus Partner (Morning Star / VKV)", "from": "Kukatpally / Paradise / LB Nagar", "to": "Benz Circle / PNBS Vijayawada", "timings": "06:30, 13:00, 21:30, 22:45", "dur": "05h 10m", "fare": "₹490 – ₹1,150"}], "VSKP": [{"op": "TGSRTC Rajdhani / Garuda Plus", "from": "MGBS / JBS / Uppal (Hyd)", "to": "Dwaraka Bus Complex (VSKP)", "timings": "16:30, 18:00, 19:30, 20:30", "dur": "12h 30m", "fare": "₹1,250 – ₹1,750"}, {"op": "APSRTC Night Rider / Vennela Sleeper", "from": "Patancheru / KPHB / LB Nagar", "to": "Maddilapalem / Dwaraka Nagar", "timings": "17:00, 18:30, 19:45, 21:00", "dur": "12h 15m", "fare": "₹1,200 – ₹1,890"}, {"op": "AbhiBus Partner (Sri Krishna / Kaveri)", "from": "Gachibowli / SR Nagar / Uppal", "to": "Simhachalam / NAD Junction", "timings": "17:30, 19:00, 20:15, 21:30", "dur": "12h 00m", "fare": "₹1,050 – ₹1,950"}], "KRNT": [{"op": "TGSRTC Srisailam Ghat Special", "from": "MGBS / JBS / Shamshabad (Hyd)", "to": "Srisailam / Kurnool / Nandyal", "timings": "04:30, 06:00, 08:30, 11:00, 14:00", "dur": "04h 30m – 05h 30m", "fare": "₹380 – ₹620"}, {"op": "APSRTC Super Luxury / Indra AC", "from": "MGBS / Aramghar (Hyd)", "to": "Kurnool / Nandyal / Mantralayam", "timings": "Every 45 mins (05:00 – 23:00)", "dur": "04h 00m – 05h 45m", "fare": "₹360 – ₹680"}, {"op": "AbhiBus Partner (Diwakar / SVR)", "from": "Kukatpally / Lakdikapul / Aramghar", "to": "Kurnool / Nandyal / Ahobilam", "timings": "07:00, 14:30, 21:30, 22:30", "dur": "04h 15m", "fare": "₹420 – ₹890"}], "KZJ": [{"op": "TGSRTC Yadadri / Warangal Non-Stop", "from": "JBS Secunderabad / Uppal X Roads", "to": "Yadagirigutta / Hanamkonda / Vemulawada", "timings": "Every 15 mins (04:30 – 22:30)", "dur": "01h 30m – 03h 15m", "fare": "₹110 – ₹340"}, {"op": "TGSRTC Garuda / Super Luxury (Bhadrachalam)", "from": "MGBS / JBS / Uppal (Hyd)", "to": "Bhadrachalam Temple Bus Stand", "timings": "06:30, 09:00, 20:30, 21:45", "dur": "06h 45m", "fare": "₹540 – ₹820"}, {"op": "AbhiBus Partner (TGSRTC & Private)", "from": "Uppal / LB Nagar / KPHB", "to": "Warangal / Kothagudem / Bhadrachalam", "timings": "07:00, 15:00, 21:30, 22:30", "dur": "03h 00m – 06h 30m", "fare": "₹350 – ₹850"}], "NZB": [{"op": "TGSRTC Express / Deluxe / Rajdhani", "from": "JBS Secunderabad / Suchitra / Medchal", "to": "Nizamabad / Basara / Nirmal", "timings": "Every 20 mins (05:00 – 22:00)", "dur": "03h 30m – 04h 30m", "fare": "₹280 – ₹490"}, {"op": "AbhiBus Partner (TGSRTC & MSRTC)", "from": "JBS / Kukatpally / Kompally", "to": "Nizamabad / Nanded / Adilabad", "timings": "06:30, 13:30, 21:00, 22:30", "dur": "03h 45m", "fare": "₹310 – ₹750"}], "MAS": [{"op": "APSRTC / SETC / TGSRTC Interstate AC", "from": "MGBS / Miyapur / LB Nagar (Hyd)", "to": "CMBT Koyambedu / Kilambakkam (Chennai)", "timings": "16:30, 18:00, 19:30, 20:30", "dur": "12h 30m", "fare": "₹1,250 – ₹1,950"}, {"op": "AbhiBus Partner (Orange / IntrCity / Jabbar)", "from": "Gachibowli / KPHB / LB Nagar", "to": "Koyambedu / Guindy / Kanchipuram", "timings": "17:00, 18:30, 19:45, 21:00", "dur": "12h 00m", "fare": "₹1,150 – ₹2,150"}], "MDU": [{"op": "AbhiBus Partner (Kallada / SPS / Orange)", "from": "Gachibowli / Lakdikapul / Shamshabad", "to": "Mattuthavani Madurai / Trichy", "timings": "14:00, 15:30, 17:00", "dur": "17h 30m", "fare": "₹1,850 – ₹2,850"}, {"op": "SETC / TNSTC Express (from Chennai/Bengaluru)", "from": "Chennai CMBT / Bengaluru Majestic", "to": "Madurai / Rameswaram / Kanyakumari", "timings": "Every 30 mins (24x7)", "dur": "08h 00m – 10h 30m", "fare": "₹650 – ₹1,250"}], "ERS": [{"op": "AbhiBus Partner (Kallada / Aeon / Atlas)", "from": "Gachibowli / KPHB / Shamshabad", "to": "Ernakulam Vyttila / Thrissur / Kottayam", "timings": "13:30, 15:00, 16:30", "dur": "19h 30m", "fare": "₹2,100 – ₹3,200"}, {"op": "Kerala RTC (KSRTC) Swift / Super Fast", "from": "Ernakulam / Thrissur / TVC Bus Stand", "to": "Guruvayur / Sabarimala Pamba / Chottanikkara", "timings": "Every 20 mins (04:00 – 22:30)", "dur": "01h 00m – 04h 30m", "fare": "₹90 – ₹380"}], "SBC": [{"op": "TGSRTC Garuda Plus / Vennela Sleeper", "from": "MGBS / JBS / Gachibowli / Shamshabad", "to": "Majestic / Hebbal / Silk Board (BLR)", "timings": "18:30, 19:45, 21:00, 22:15", "dur": "09h 30m", "fare": "₹1,050 – ₹1,650"}, {"op": "KSRTC Airavat Club Class / Ambari Utsav", "from": "MGBS / Miyapur / Aramghar (Hyd)", "to": "Kempegowda Bus Station (Majestic)", "timings": "18:00, 19:30, 20:45, 22:00", "dur": "09h 15m", "fare": "₹1,150 – ₹1,850"}, {"op": "AbhiBus Partner (IntrCity / Orange / VRL)", "from": "KPHB / Gachibowli / Mehdipatnam", "to": "Yesvantpur / Majestic / Mysuru", "timings": "19:00, 20:30, 21:30, 22:45", "dur": "09h 00m", "fare": "₹950 – ₹1,950"}], "MAJN": [{"op": "AbhiBus Partner (VRL / SRS / Sugama)", "from": "Gachibowli / KPHB / Aramghar (Hyd)", "to": "Hubballi / Udupi / Mangaluru / Hampi", "timings": "16:30, 18:00, 19:30", "dur": "13h 30m – 16h 00m", "fare": "₹1,450 – ₹2,400"}, {"op": "KSRTC Rajahamsa / Airavat", "from": "Bengaluru Majestic / Hubballi", "to": "Kollur / Kukke Subramanya / Dharmasthala / Gokarna", "timings": "06:30, 09:00, 21:30, 22:30", "dur": "06h 30m – 08h 30m", "fare": "₹580 – ₹1,150"}], "PUNE": [{"op": "TGSRTC Lahari / Garuda Plus", "from": "MGBS / Miyapur / KPHB / BHEL (Hyd)", "to": "Swargate / Wakad / Sangamwadi (Pune)", "timings": "18:00, 19:30, 20:30, 21:30", "dur": "09h 45m", "fare": "₹1,050 – ₹1,600"}, {"op": "AbhiBus Partner (VRL / Orange / IntrCity)", "from": "Gachibowli / Kukatpally / Patancheru", "to": "Pune / Solapur / Kolhapur / Pandharpur", "timings": "18:30, 20:00, 21:15, 22:30", "dur": "09h 30m", "fare": "₹950 – ₹1,850"}], "SNSI": [{"op": "TGSRTC Garuda Plus / Rajdhani (Shirdi)", "from": "MGBS / JBS / Miyapur / BHEL (Hyd)", "to": "Sainagar Shirdi Bus Stand", "timings": "16:30, 18:00, 19:15", "dur": "12h 00m", "fare": "₹1,150 – ₹1,680"}, {"op": "AbhiBus Partner (Orange / VRL / Hans)", "from": "Gachibowli / KPHB / Patancheru", "to": "Shirdi / Nashik / Aurangabad", "timings": "17:00, 18:30, 20:00", "dur": "11h 45m", "fare": "₹1,050 – ₹1,890"}], "PURI": [{"op": "OSRTC / AbhiBus Partner (to Berhampur/BBS)", "from": "Visakhapatnam / Hyd (via VSKP)", "to": "Bhubaneswar Baramunda / Puri", "timings": "17:30, 19:00, 20:30", "dur": "07h 30m (from VSKP)", "fare": "₹750 – ₹1,350"}, {"op": "OSRTC / Mo Bus Direct Shuttle", "from": "Bhubaneswar Baramunda / Master Canteen", "to": "Puri Gundicha / Jagannath Temple", "timings": "Every 15 mins (05:00 – 22:00)", "dur": "01h 30m", "fare": "₹70 – ₹150"}], "BSB": [{"op": "UPSRTC Janrath / Shatabdi AC", "from": "Varanasi Cantt / Prayagraj / Lucknow", "to": "Ayodhya Dham / Chitrakoot / Vindhyachal", "timings": "Every 30 mins (05:00 – 22:00)", "dur": "02h 30m – 04h 30m", "fare": "₹240 – ₹580"}, {"op": "AbhiBus Partner (Gajraj / IntrCity)", "from": "Varanasi / Prayagraj / Gorakhpur", "to": "Ayodhya / Mathura / Gaya", "timings": "06:30, 14:00, 21:30", "dur": "04h 00m – 08h 00m", "fare": "₹450 – ₹1,150"}], "NDLS": [{"op": "UPSRTC / HRTC / UTC Volvo & Ordinary", "from": "Delhi ISBT Kashmere Gate / Anand Vihar", "to": "Haridwar / Rishikesh / Mathura / Katra", "timings": "Every 20 mins (24x7)", "dur": "03h 00m – 12h 00m", "fare": "₹280 – ₹1,450"}, {"op": "AbhiBus Partner (IntrCity / Zingbus)", "from": "Delhi Majnu Ka Tila / RK Ashram", "to": "Manali / Shimla / Amritsar / Khatu Shyam", "timings": "18:30, 20:00, 21:30, 22:30", "dur": "06h 00m – 12h 30m", "fare": "₹699 – ₹1,650"}], "ADI": [{"op": "GSRTC / RSRTC Volvo & Sleeper", "from": "Ahmedabad Geeta Mandir / Udaipur / Indore", "to": "Somnath / Dwarka / Ambaji / Ujjain / Pushkar", "timings": "Every 45 mins (05:00 – 23:30)", "dur": "03h 00m – 08h 30m", "fare": "₹260 – ₹980"}, {"op": "AbhiBus Partner (Patel / Chartered Bus)", "from": "Ahmedabad Paldi / Indore Vijay Nagar", "to": "Dwarka / Nathdwara / Ujjain / Omkareshwar", "timings": "07:00, 14:00, 21:30, 22:30", "dur": "02h 30m – 08h 00m", "fare": "₹320 – ₹1,250"}], "HYD": [{"op": "APSRTC Amaravati / Indra AC", "from": "PNBS Vijayawada / Guntur", "to": "MGBS / LB Nagar / KPHB (Hyd)", "timings": "Every 20 mins (24x7)", "dur": "05h 15m", "fare": "₹550 – ₹950"}, {"op": "TGSRTC Garuda Plus / Rajdhani", "from": "Tirupati / Visakhapatnam / Warangal", "to": "MGBS / JBS Secunderabad", "timings": "Every 30 mins (05:00 – 23:30)", "dur": "03h 00m – 12h 00m", "fare": "₹320 – ₹1,650"}, {"op": "AbhiBus Partner (Morning Star / Orange)", "from": "Vijayawada / Vizag / Tirupati / Bengaluru", "to": "Lakdikapul / Ameerpet / Secunderabad", "timings": "18:00, 20:00, 21:30, 22:30", "dur": "05h 10m – 11h 30m", "fare": "₹490 – ₹1,850"}]};
    let BASE_TEMPLES = [];
    let templesLoadedPromise = null;
    window.ensureTemplesLoaded = async () => {
      if (BASE_TEMPLES.length > 0) return BASE_TEMPLES;
      if (templesLoadedPromise) return templesLoadedPromise;
      templesLoadedPromise = fetch('./data/temples.json')
        .then(r => {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(data => {
          if (Array.isArray(data)) {
            BASE_TEMPLES = data;
            try { localStorage.setItem('panchtattva_temples_meta_v1', JSON.stringify({ count: data.length, ts: Date.now() })); } catch (e) {}
          }
          return BASE_TEMPLES;
        })
        .catch(err => {
          console.warn('Could not load data/temples.json:', err);
          return BASE_TEMPLES;
        });
      return templesLoadedPromise;
    };
    const RASHI_PHALALU = [{"rashiEn": "Mesha (Aries)", "rashiTe": "మేష రాశి", "rashiHi": "मेष राशि", "lord": "Kuja (Mars)", "daily": {"en": "High energy and initiative today; favorable for resolving pending work tasks and family discussions. Avoid impulsive spending in the evening.", "te": "నేడు ఉత్సాహం, ఆత్మవిశ్వాసం పెరుగుతాయి. పెండింగ్ పనులు పూర్తవుతాయి. సాయంత్రం అనవసర ఖర్చులను నియంత్రించండి.", "hi": "आज ऊर्जा और आत्मविश्वास बढ़ेगा। लंबित कार्य पूरे होंगे। शाम को अनावश्यक खर्चों से बचें।"}, "monthly": {"en": "Career recognition and steady financial inflow mark this month. Mid-month brings auspicious family travel; guard against minor heat or fatigue.", "te": "ఈ నెల ఉద్యోగ, వ్యాపారాలలో గుర్తింపు లభిస్తుంది. ఆదాయ మార్గాలు మెరుగుపడతాయి. మధ్యభాగంలో శుభప్రయాణాలు ఉంటాయి.", "hi": "इस माह कार्यक्षेत्र में मान-सम्मान और धन लाभ के योग हैं। माह के मध्य में शुभ यात्रा संभव है।"}, "quarterly": {"en": "Strong quarter for skill upgrades, property planning, and clearing old debts. Collaborative projects yield measurable progress.", "te": "ఈ త్రైమాసికంలో నూతన నైపుణ్యాలు, గృహ/భూ సంబంధిత ప్రణాళికలు ఫలిస్తాయి. పాత బాకీలు తీరుతాయి.", "hi": "यह तिमाही नए कौशल सीखने, संपत्ति योजना और पुराने ऋण चुकाने के लिए अत्यंत अनुकूल है।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Jupiter's supportive transit brings career elevation, spiritual pilgrimage, and household prosperity; perform Subrahmanya & Hanuman Archana on Tuesdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): గురు బలం వల్ల వృత్తిలో ఉన్నతి, తీర్థయాత్రలు మరియు గృహ సౌఖ్యం కలుగుతాయి. మంగళవారం సుబ్రహ్మణ్య/హనుమాన్ అర్చన శుభప్రదం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): गुरु के शुभ गोचर से पदोन्नति, तीर्थयात्रा और पारिवारिक समृद्धि मिलेगी। मंगलवार को हनुमान जी की आराधना करें।"}}, {"rashiEn": "Vrishabha (Taurus)", "rashiTe": "వృషభ రాశి", "rashiHi": "वृषभ राशि", "lord": "Shukra (Venus)", "daily": {"en": "Harmonious domestic atmosphere and steady focus. Good day for financial review, artistic pursuits, and temple visits.", "te": "కుటుంబంలో ఆనందకర వాతావరణం ఉంటుంది. ఆర్థిక ప్రణాళికలు, దైవ దర్శనాలకు అనుకూలమైన రోజు.", "hi": "परिवार में सुखद वातावरण रहेगा। आर्थिक समीक्षा और देव दर्शन के लिए आज का दिन शुभ है।"}, "monthly": {"en": "Gains through long-term investments and supportive elders. Communications with distant relatives bring happy news.", "te": "దీర్ఘకాలిక పెట్టుబడుల ద్వారా లాభాలు, పెద్దల ఆశీస్సులు లభిస్తాయి. బంధువుల నుండి శుభవార్తలు వింటారు.", "hi": "दीर्घकालिक निवेश से लाभ और बड़ों का आशीर्वाद मिलेगा। रिश्तेदारों से शुभ समाचार प्राप्त होगा।"}, "quarterly": {"en": "Stability strengthens across finances and home life. Ideal window for vehicle or home upgrades and family celebrations.", "te": "ఆర్థిక స్థిరత్వం బలపడుతుంది. గృహోపకరణాలు లేదా వాహన కొనుగోలుకు అనుకూల త్రైమాసికం.", "hi": "आर्थिक स्थिरता मजबूत होगी। वाहन या घर की सुख-सुविधाओं में वृद्धि के योग हैं।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): A year of wealth accumulation, melodious family events, and steady career authority; recite Sri Suktam on Fridays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): ధన సంచయం, కుటుంబంలో శుభకార్యాలు మరియు వృత్తి స్థిరత్వం లభిస్తాయి. శుక్రవారం శ్రీసూక్త పారాయణం శుభకరం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): धन संचय, पारिवारिक मांगलिक कार्य और कार्यक्षेत्र में स्थायित्व का वर्ष है। शुक्रवार को श्रीसूक्त का पाठ करें।"}}, {"rashiEn": "Mithuna (Gemini)", "rashiTe": "మిథున రాశి", "rashiHi": "मिथुन राशि", "lord": "Budha (Mercury)", "daily": {"en": "Sharp intellect and persuasive communication open new doors today. Ideal for interviews, technical problem-solving, and learning.", "te": "నేడు మీ వాక్చాతుర్యం, మేధస్సుతో క్లిష్ట సమస్యలను సులభంగా పరిష్కరిస్తారు. ఇంటర్వ్యూలు, నూతన అధ్యయనాలకు అత్యంత అనుకూలం.", "hi": "आज आपकी बुद्धि और संवाद कौशल से कठिन कार्य भी सिद्ध होंगे। साक्षात्कार और अध्ययन के लिए उत्तम दिन है।"}, "monthly": {"en": "Networking and analytical projects flourish this month. Unexpected travel or a new responsibility enhances your visibility.", "te": "ఈ నెల వృత్తిపరమైన పరిచయాలు పెరుగుతాయి. నూతన బాధ్యతల ద్వారా మీ ప్రతిభకు తగిన గుర్తింపు లభిస్తుంది.", "hi": "इस माह नए संपर्क बनेंगे और नई जिम्मेदारियों से आपकी प्रतिष्ठा बढ़ेगी।"}, "quarterly": {"en": "High momentum for certifications, career transitions, and financial diversification. Keep sleep and eye rest balanced.", "te": "సర్టిఫికేషన్లు, కెరీర్ పురోగతి మరియు పొదుపు ప్రణాళికలకు ఈ త్రైమాసికం అద్భుతంగా ఉంటుంది.", "hi": "प्रमाणन, करियर उन्नति और बचत योजनाओं के लिए यह तिमाही अत्यंत फलदायी है।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Expansive growth in knowledge, technology/cloud careers, and family milestones; offer Tulasi Archana to Lord Vishnu on Wednesdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): జ్ఞానం, వృత్తిపరమైన ఉన్నతి మరియు సంతాన/కుటుంబ అభివృద్ధి విశేషంగా ఉంటాయి. బుధవారం విష్ణు సహస్రనామ పారాయణం శుభప్రదం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): ज्ञान, करियर उन्नति और पारिवारिक खुशियों में वृद्धि होगी। बुधवार को विष्णु सहस्रनाम का पाठ करें।"}}, {"rashiEn": "Karkataka (Cancer)", "rashiTe": "కర్కాటక రాశి", "rashiHi": "कर्क राशि", "lord": "Chandra (Moon)", "daily": {"en": "Emotional clarity and intuitive decisions favor home and financial matters. Stay hydrated and prioritize peaceful evening routines.", "te": "మనస్సు ప్రశాంతంగా ఉంటుంది. కుటుంబ విషయాలలో తీసుకునే నిర్ణయాలు సత్ఫలితాలను ఇస్తాయి.", "hi": "मन शांत रहेगा और पारिवारिक मामलों में लिए गए निर्णय लाभदायक सिद्ध होंगे।"}, "monthly": {"en": "Support from mother/elders and steady domestic comfort. Second half brings resolution to a lingering workplace concern.", "te": "మాతృమూర్తి, పెద్దల ఆశీస్సులు లభిస్తాయి. నెల రెండవ భాగంలో వృత్తిపరమైన ఆందోళనలు తొలగిపోతాయి.", "hi": "माता व बड़ों का सहयोग मिलेगा। माह के उत्तरार्ध में कार्यक्षेत्र की चिंताएं दूर होंगी।"}, "quarterly": {"en": "A nurturing quarter for real-estate planning, savings, and spiritual retreats. Avoid overthinking minor delays.", "te": "గృహ, ఆస్తి ప్రణాళికలు మరియు ఆధ్యాత్మిక యాత్రలకు ఈ త్రైమాసికం అనుకూలం.", "hi": "संपत्ति योजना, बचत और आध्यात्मिक यात्राओं के लिए यह तिमाही अनुकूल है।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Jupiter's grace brings domestic harmony, career stability, and sacred river/temple visits; perform Shiva Abhishekam on Mondays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): గురు అనుగ్రహంతో గృహ శాంతి, ఉద్యోగ స్థిరత్వం మరియు పుణ్యక్షేత్ర దర్శనాలు కలుగుతాయి. సోమవారం శివాభిషేకం శుభప్రదం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): गुरु कृपा से गृह सुख, करियर में स्थिरता और तीर्थ दर्शन के योग हैं। सोमवार को शिव अभिषेक करें।"}}, {"rashiEn": "Simha (Leo)", "rashiTe": "సింహ రాశి", "rashiHi": "सिंह राशि", "lord": "Surya (Sun)", "daily": {"en": "Leadership qualities shine today; seniors appreciate your clarity. Avoid rigid arguments and share credit generously.", "te": "నేడు మీ నాయకత్వ లక్షణాలు ప్రకాశిస్తాయి. ఉన్నతాధికారుల ప్రశంసలు పొందుతారు.", "hi": "आज आपके नेतृत्व गुणों की सराहना होगी। वरिष्ठ अधिकारियों का सहयोग मिलेगा।"}, "monthly": {"en": "Strong month for public recognition, promotions, and government/administrative clearances. Keep expenses disciplined.", "te": "ఈ నెల పదోన్నతులు, ప్రభుత్వ/పరిపాలనా పనులలో విజయం లభిస్తుంది. ఖర్చులలో నియంత్రణ అవసరం.", "hi": "इस माह पदोन्नति और प्रशासनिक कार्यों में सफलता मिलेगी। खर्चों पर नियंत्रण रखें।"}, "quarterly": {"en": "Momentum builds in career authority and ancestral/family matters. Regular morning Surya Namaskar boosts vitality.", "te": "వృత్తిలో అధికార యోగం, పితృ సంబంధిత వ్యవహారాలలో అనుకూలత పెరుగుతాయి.", "hi": "कार्यक्षेत्र में अधिकार बढ़ेंगे और पैतृक मामलों में अनुकूलता रहेगी।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Respect, leadership growth, and pilgrimage opportunities rise; chant Aditya Hridayam on Sundays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): సమాజంలో గౌరవం, వృత్తి ఉన్నతి మరియు తీర్థయాత్రా యోగం ఉన్నాయి. ఆదివారం ఆదిత్య హృదయం పఠించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): मान-सम्मान, नेतृत्व वृद्धि और तीर्थयात्रा के योग हैं। रविवार को आदित्य हृदय स्तोत्र का पाठ करें।"}}, {"rashiEn": "Kanya (Virgo)", "rashiTe": "కన్యా రాశి", "rashiHi": "कन्या राशि", "lord": "Budha (Mercury)", "daily": {"en": "Attention to detail brings success in audits, documentation, and technical tasks. A pleasant surprise arrives from a friend.", "te": "సూక్ష్మ పరిశీలనతో పనులను విజయవంతంగా పూర్తి చేస్తారు. మిత్రుల ద్వారా శుభవార్త అందుతుంది.", "hi": "बारीकी से किए गए कार्यों में सफलता मिलेगी। मित्रों से शुभ समाचार प्राप्त होगा।"}, "monthly": {"en": "Financial inflows improve through disciplined budgeting. Health and daily routines stabilize positively.", "te": "క్రమశిక్షణతో కూడిన ఆర్థిక ప్రణాళిక వల్ల ధన లాభం కలుగుతుంది. ఆరోగ్యం మెరుగుపడుతుంది.", "hi": "अनुशासित बजट से धन लाभ होगा और स्वास्थ्य में सुधार आएगा।"}, "quarterly": {"en": "Productive quarter for career specialization, clearing pending paperwork, and strengthening family bonds.", "te": "వృత్తి నైపుణ్యం పెరుగుతుంది. పెండింగ్ పనులు పూర్తయి కుటుంబ బంధాలు బలపడతాయి.", "hi": "करियर विशेषज्ञता और लंबित कार्यों को पूरा करने के लिए यह तिमाही उत्तम है।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Steady prosperity, debt reduction, and spiritual contentment; offer green gram / Tulasi prayers on Wednesdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): ఆర్థిక అభివృద్ధి, రుణ విముక్తి మరియు ఆధ్యాత్మిక తృప్తి లభిస్తాయి. బుధవారం శ్రీమహావిష్ణువును ఆరాధించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): आर्थिक उन्नति, ऋण मुक्ति और आध्यात्मिक संतोष मिलेगा। बुधवार को भगवान विष्णु की पूजा करें।"}}, {"rashiEn": "Tula (Libra)", "rashiTe": "తులా రాశి", "rashiHi": "तुला राशि", "lord": "Shukra (Venus)", "daily": {"en": "Balanced partnerships and diplomacy bring harmony at work and home. Favorable for creative planning and social gatherings.", "te": "సమతుల్య నిర్ణయాలతో ఇంటా బయటా సామరస్యం నెలకొంటుంది. శుభకార్య చర్చలకు అనుకూలం.", "hi": "संतुलित निर्णयों से घर और कार्यस्थल पर सामंजस्य बना रहेगा।"}, "monthly": {"en": "Collaborative ventures and spouse/partner support bring joy. Watch discretionary luxury spending mid-month.", "te": "భాగస్వామ్య వ్యవహారాలు, జీవిత భాగస్వామి సహకారంతో విజయం సాధిస్తారు.", "hi": "साझेदारी के कार्यों और जीवनसाथी के सहयोग से सफलता मिलेगी।"}, "quarterly": {"en": "New professional alliances and long-distance travel open rewarding prospects.", "te": "నూతన వృత్తి ఒప్పందాలు మరియు దూర ప్రయాణాలు లాభదాయకంగా ఉంటాయి.", "hi": "नए व्यावसायिक गठजोड़ और लंबी यात्राएं लाभदायक सिद्ध होंगी।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Auspicious family ceremonies, career elevation, and artistic fulfillment; worship Goddess Mahalakshmi on Fridays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): కుటుంబంలో శుభకార్యాలు, వృత్తిలో పురోగతి కలుగుతాయి. శుక్రవారం మహాలక్ష్మి అష్టోత్తరం పఠించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): परिवार में मांगलिक कार्य और करियर में उन्नति होगी। शुक्रवार को माँ लक्ष्मी की आराधना करें।"}}, {"rashiEn": "Vrischika (Scorpio)", "rashiTe": "వృశ్చిక రాశి", "rashiHi": "वृश्चिक राशि", "lord": "Kuja (Mars)", "daily": {"en": "Deep focus and resilience help you overcome obstacles effortlessly. Trust your research and avoid hasty reactions.", "te": "మీ పట్టుదల, ఏకాగ్రతతో అడ్డంకులను అధిగమిస్తారు. తొందరపాటు నిర్ణయాలకు దూరంగా ఉండండి.", "hi": "आपकी एकाग्रता और दृढ़ संकल्प से बाधाएं दूर होंगी। जल्दबाजी में निर्णय न लें।"}, "monthly": {"en": "Strong month for strategic breakthroughs, hidden gains, and spiritual sadhana. Take care of rest and hydration.", "te": "వ్యూహాత్మక విజయాలకు, ఆధ్యాత్మిక సాధనకు ఈ నెల ఎంతో అనుకూలంగా ఉంటుంది.", "hi": "रणनीतिक सफलता और आध्यात्मिक साधना के लिए यह माह अनुकूल है।"}, "quarterly": {"en": "Transformative progress in career responsibilities and financial discipline; ancestral blessings protect your path.", "te": "వృత్తి బాధ్యతలలో నూతన మార్పులు, ఆర్థిక క్రమశిక్షణ ద్వారా ఉన్నతి సాధిస్తారు.", "hi": "करियर की जिम्मेदारियों में सकारात्मक बदलाव और आर्थिक अनुशासन से लाभ होगा।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Victory over rivals, property/asset growth, and sacred Jyotirlinga pilgrimage; worship Lord Narasimha & Kartikeya.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): శత్రు విజయం, స్థిరాస్తి వృద్ధి మరియు జ్యోతిర్లింగ దర్శన యోగం ఉన్నాయి. శ్రీ నృసింహ స్వామిని ఆరాధించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): विरोधियों पर विजय, संपत्ति वृद्धि और ज्योतिर्लिंग दर्शन के योग हैं। भगवान नृसिंह की उपासना करें।"}}, {"rashiEn": "Dhanus (Sagittarius)", "rashiTe": "ధనుస్సు రాశి", "rashiHi": "धनु राशि", "lord": "Guru (Jupiter)", "daily": {"en": "Optimism, mentorship, and auspicious news brighten your day. Favorable for teaching, travel planning, and temple darshan.", "te": "ఆశావాద దృక్పథం, పెద్దల మార్గదర్శకత్వంతో పనులు సానుకూలమవుతాయి. ఆలయ దర్శనం శుభప్రదం.", "hi": "आशावादी सोच और बड़ों के मार्गदर्शन से कार्य सफल होंगे। मंदिर दर्शन शुभ रहेगा।"}, "monthly": {"en": "Expansion in knowledge, career recognition, and joyful family gatherings define this month.", "te": "జ్ఞానాభివృద్ధి, వృత్తిలో గౌరవం మరియు కుటుంబ వేడుకలతో ఈ నెల ఆనందంగా సాగుతుంది.", "hi": "ज्ञान वृद्धि, कार्यक्षेत्र में सम्मान और पारिवारिक उत्सवों से यह माह सुखद रहेगा।"}, "quarterly": {"en": "Excellent quarter for higher learning, long-term financial growth, and pilgrimages.", "te": "ఉన్నత విద్య, దీర్ఘకాలిక ఆర్థిక వృద్ధి మరియు తీర్థయాత్రలకు ఉత్తమ త్రైమాసికం.", "hi": "उच्च शिक्षा, दीर्घकालिक आर्थिक विकास और तीर्थयात्रा के लिए उत्तम तिमाही।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Guru's blessings bring wisdom, prosperity, children's progress, and spiritual fulfillment; worship Sri Dakshinamurthy / Raghavendra Swamy on Thursdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): గురు అనుగ్రహంతో ఐశ్వర్యం, సంతాన అభివృద్ధి మరియు ఆధ్యాత్మిక ఉన్నతి కలుగుతాయి. గురువారం దక్షిణామూర్తి/రాఘవేంద్ర స్వామిని పూజించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): गुरु की कृपा से समृद्धि, संतान प्रगति और आध्यात्मिक उन्नति होगी। गुरुवार को गुरु आराधना करें।"}}, {"rashiEn": "Makara (Capricorn)", "rashiTe": "మకర రాశి", "rashiHi": "मकर राशि", "lord": "Shani (Saturn)", "daily": {"en": "Disciplined effort yields tangible results today. Stay patient with colleagues and review long-term goals calmly.", "te": "క్రమశిక్షణతో కూడిన శ్రమకు నేడు తగిన ఫలితం లభిస్తుంది. సహనంతో వ్యవహరించండి.", "hi": "अनुशासित परिश्रम का आज सार्थक परिणाम मिलेगा। धैर्य बनाए रखें।"}, "monthly": {"en": "Steady consolidation in career and savings; relief from Sade Sati pressures brings renewed confidence.", "te": "ఉద్యోగం, పొదుపులో స్థిరత్వం పెరుగుతుంది. మానసిక ఒత్తిడులు తగ్గి ఆత్మవిశ్వాసం కలుగుతుంది.", "hi": "करियर और बचत में स्थिरता आएगी। पुराने तनाव कम होने से आत्मविश्वास बढ़ेगा।"}, "quarterly": {"en": "Rewarding quarter for structured projects, real-estate planning, and family responsibilities.", "te": "ప్రణాళికాబద్ధమైన ప్రాజెక్టులు, గృహ బాధ్యతలలో విజయం సాధిస్తారు.", "hi": "सुनियोजित परियोजनाओं और पारिवारिक जिम्मेदारियों में सफलता मिलेगी।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Freedom from prolonged delays, steady wealth rise, and career authority; light sesame oil lamp for Hanuman / Shiva on Saturdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): దీర్ఘకాలిక ఆటంకాలు తొలగి ఆర్థిక, వృత్తిపరమైన ఉన్నతి కలుగుతుంది. శనివారం హనుమాన్/శివ ఆరాధన శుభప్రదం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): लंबे समय से रुके कार्य पूरे होंगे और आर्थिक उन्नति होगी। शनिवार को हनुमान जी और शिव जी की पूजा करें।"}}, {"rashiEn": "Kumbha (Aquarius)", "rashiTe": "కుంభ రాశి", "rashiHi": "कुंभ राशि", "lord": "Shani (Saturn)", "daily": {"en": "Innovative ideas and community support bring positive momentum. Good day for technology, networking, and charity.", "te": "నూతన ఆలోచనలు, మిత్రుల సహకారంతో పనులు వేగంగా పూర్తవుతాయి. దానధర్మాలు శుభప్రదం.", "hi": "नए विचारों और मित्रों के सहयोग से कार्य गति पकड़ेंगे। दान-पुण्य शुभ रहेगा।"}, "monthly": {"en": "Income flow improves while spiritual discipline keeps your mind centered. Avoid overcommitting your schedule.", "te": "ఆదాయం మెరుగుపడుతుంది. ఆధ్యాత్మిక క్రమశిక్షణ వల్ల మనశ్శాంతి లభిస్తుంది.", "hi": "आय में सुधार होगा और आध्यात्मिक अनुशासन से मानसिक शांति मिलेगी।"}, "quarterly": {"en": "Progress in technical leadership, financial reserves, and harmonious family decisions.", "te": "వృత్తి నాయకత్వం, ఆర్థిక నిల్వలు మరియు కుటుంబ నిర్ణయాలలో పురోగతి ఉంటుంది.", "hi": "तकनीकी नेतृत्व, आर्थिक बचत और पारिवारिक निर्णयों में प्रगति होगी।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Hard work matures into lasting stability, foreign/distant connections, and spiritual wisdom; chant Rudram & Hanuman Chalisa.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): కష్టానికి తగిన ప్రతిఫలం, స్థిరత్వం మరియు దూర ప్రాంత లాభాలు కలుగుతాయి. రుద్రాభిషేకం, హనుమాన్ చాలీసా పఠించండి.", "hi": "श्री पराभव नाम संवत्सर (2026–27): परिश्रम से स्थायी सफलता, दूरस्थ संपर्क और आध्यात्मिक ज्ञान प्राप्त होगा। रुद्राभिषेक व हनुमान चालीसा का पाठ करें।"}}, {"rashiEn": "Meena (Pisces)", "rashiTe": "మీన రాశి", "rashiHi": "मीन राशि", "lord": "Guru (Jupiter)", "daily": {"en": "Intuition, creativity, and compassion guide you well today. Favorable for spiritual reading, family peace, and wise financial choices.", "te": "నేడు మీ అంతర్దృష్టి, సృజనాత్మకత సత్ఫలితాలను ఇస్తాయి. కుటుంబ శాంతి, దైవ చింతన పెరుగుతాయి.", "hi": "आज आपकी अंतर्दृष्टि और रचनात्मकता से लाभ होगा। परिवार में शांति रहेगी।"}, "monthly": {"en": "Supportive mentors and steady progress in creative or advisory roles. Prioritize balanced diet and rest.", "te": "గురువులు, పెద్దల సహకారం లభిస్తుంది. వృత్తిలో నిలకడైన పురోగతి ఉంటుంది.", "hi": "गुरुजनों का सहयोग मिलेगा और कार्यक्षेत्र में निरंतर प्रगति होगी।"}, "quarterly": {"en": "A meaningful quarter for spiritual pilgrimages, skill mastery, and strengthening household savings.", "te": "పుణ్యక్షేత్ర దర్శనాలు, నైపుణ్యాభివృద్ధి మరియు పొదుపు పెరుగుదలకు అనుకూల త్రైమాసికం.", "hi": "तीर्थयात्रा, कौशल विकास और बचत बढ़ाने के लिए यह तिमाही अत्यंत शुभ है।"}, "yearly": {"en": "Sri Parabhava Nama Samvatsaram (2026–27): Spiritual elevation, graceful handling of responsibilities, and family blessings; worship Lord Vishnu & Guru Dattatreya on Thursdays.", "te": "శ్రీ పరాభవ నామ సంవత్సరం (2026–27): ఆధ్యాత్మిక ఉన్నతి, బాధ్యతల నిర్వహణలో విజయం మరియు కుటుంబ సౌఖ్యం లభిస్తాయి. గురువారం దత్తాత్రేయ/విష్ణు ఆరాధన శుభప్రదం.", "hi": "श्री पराभव नाम संवत्सर (2026–27): आध्यात्मिक उन्नति, जिम्मेदारियों में सफलता और पारिवारिक सुख मिलेगा। गुरुवार को भगवान विष्णु व दत्तात्रेय की पूजा करें।"}}];
    const FESTIVALS = [{"date": "2026-01-14", "te": "భోగి పండుగ (Bhogi Panduga)", "en": "Bhogi Panduga — First Day of Sankranti", "desc": "Dawn Bhogi Mantalu bonfire, Gobbemmalu rangoli & evening Regi Pallu blessings for children.", "story": ["Origin & Meaning: Bhogi marks the final day of the sacred Dhanurmasam and the Sun's transition into Uttarayanam. The word 'Bhogi' derives from 'Bhoga' (prosperity and abundance), thanking Lord Indra—the Vedic deity of rain and clouds—for bountiful harvests.", "Puranic Legend (Andal & Vamana Avatar): In Vaishnava tradition, Bhogi celebrates the divine marriage of Goda Devi (Andal) with Lord Ranganatha after her 30-day Thiruppavai vrata. In the evening, families perform 'Bhogi Pallu'—pouring jujube berries (Regi Pallu), sugarcane pieces, flowers, and coins over young children to invoke the protective grace of Lord Narayana, who appeared as the young Vamana (Badari Narayana) amidst jujube groves.", "Traditional Observances: At dawn, households light 'Bhogi Mantalu' bonfires using dried wood and cow-dung cakes to discard old negativity and welcome fresh solar warmth, followed by decorating courtyards with colorful Muggulu and cow-dung Gobbemmalu."], "teStory": ["ఆవిర్భావం & అర్థం: భోగి పండుగ ధనుర్మాసపు ముగింపును మరియు సూర్యుని ఉత్తరాయణ ప్రవేశాన్ని సూచిస్తుంది. వర్షాధిపతి ఇంద్రుడికి మరియు పంటల సమృద్ధికి కృతజ్ఞతగా భోగి జరుపుకుంటారు.", "పురాణ గాథ: వైష్ణవ సంప్రదాయంలో గోదాదేవి (ఆండాళ్) తిరుప్పావై వ్రతానంతరం శ్రీ రంగనాథునితో జరిగిన దివ్య కల్యాణాన్ని భోగిగా భావిస్తారు. సాయంత్రం చిన్నారులపై రేగుపళ్లు, చెరకు ముక్కలు, పూలు పోసి భోగిపళ్లు వేస్తారు.", "ఆచారాలు: తెల్లవారుజామున భోగి మంటలు వేసి, ముగ్గులు, గొబ్బెమ్మలతో వాకిళ్లను అలంకరిస్తారు."], "hiStory": ["उत्पत्ति एवं महत्व: भोगी पर्व धनुर्मास के समापन और सूर्य के उत्तरायण होने का प्रतीक है। वर्षा व समृद्धि के देवता इंद्र को धन्यवाद दिया जाता है।", "पौराणिक प्रसंग: वैष्णव परंपरा में गोदादेवी (अंडाल) के तिरुप्पावै व्रत के पूर्ण होने और संध्या को बच्चों पर बेर व गन्ने के टुकड़ों से भोगी पल्लू की परंपरा निभाई जाती है।", "परंपराएं: प्रातः भोगी की अग्नि प्रज्वलित कर रंगोली और गोबर के गोब्बेम्मलु से आंगन सजाया जाता है।"], "emoji": "🔥"}, {"date": "2026-01-15", "te": "మకర సంక్రాంతి (Makara Sankranti)", "en": "Makara Sankranti — Pedda Panduga", "desc": "Sun enters Makara Rashi; Uttarayanam Punya Kalam, Ariselu & Gangireddulu.", "story": ["Astronomical & Puranic Significance: Makara Sankranti celebrates the Sun God (Surya Bhagavan) entering Makara Rashi (Capricorn), initiating the six-month auspicious northward journey known as Uttarayanam—considered the daytime of the Devas.", "Story of Surya & Shani and Bhishma Pitamaha: According to the Puranas, on this day Surya visits the house of his son Shani (ruler of Makara Rashi), forgiving past estrangement and symbolizing harmony between father and son. In the Mahabharata, grandsire Bhishma Pitamaha—who possessed the boon of Ichcha Mrityu (death at will)—waited on his bed of arrows specifically for Uttarayanam to dawn on Makara Sankranti before departing his mortal body to attain Moksha.", "Telugu Cultural Celebrations: Known as 'Pedda Panduga', families prepare Ariselu, Sakinalu, Bobbatlu, and Til-Gud sweets, welcome Haridasulu singing Hari keertans, decorate Gangireddulu (ceremonial bulls), and fly kites to absorb healing morning sunlight."], "teStory": ["ఖగోళ & పురాణ విశేషం: సూర్యుడు మకర రాశిలోకి ప్రవేశించే పుణ్యకాలమే మకర సంక్రాంతి. ఇక్కడి నుండి ఉత్తరాయణ పుణ్యకాలం ప్రారంభమవుతుంది.", "సూర్య – శని & భీష్మ కథ: ఈ రోజు సూర్యభగవానుడు తన కుమారుడైన శని ఇంటికి వస్తాడని పురాణ కథనం. భీష్మ పితామహుడు ఉత్తరాయణ పుణ్యకాలం కోసం అంపశయ్యపై నిరీక్షించి సంక్రాంతి వేళ తనువు చాలించాడని మహాభారతం చెబుతోంది.", "తెలుగు సంప్రదాయం: పెద్ద పండుగగా జరుపుకునే సంక్రాంతి వేళ అరిసెలు, పిండివంటలు, గంగిరెద్దుల సందడి ప్రత్యేక ఆకర్షణ."], "hiStory": ["खगोलीय व पौराणिक महत्व: सूर्य के मकर राशि में प्रवेश करने पर मकर संक्रांति मनाई जाती है और यहीं से उत्तरायण पुण्यकाल आरंभ होता है।", "सूर्य-शनि व भीष्म कथा: मान्यता है कि इस दिन सूर्यदेव अपने पुत्र शनि के घर आते हैं। महाभारत में भीष्म पितामह ने उत्तरायण की प्रतीक्षा कर इसी पुण्यकाल में देह त्याग किया था।", "उत्सव: तेलुगु क्षेत्रों में इसे 'पेद्दा पंडुगा' (बड़ा पर्व) के रूप में पारंपरिक व्यंजनों के साथ मनाया जाता है।"], "emoji": "☀️"}, {"date": "2026-01-16", "te": "కనుమ పండుగ (Kanuma Panduga)", "en": "Kanuma — Cattle & Harvest Gratitude Festival", "desc": "Worship of Gomata, farm cattle & Govardhana Puja on the third day of Sankranti.", "story": ["Puranic Story of Govardhana Giri: Kanuma honors cattle, agriculture, and the natural ecosystem that sustains human life. It is deeply linked to Lord Sri Krishna lifting Mount Govardhana on his little finger for seven days to shelter the villagers and cows of Gokulam from Indra's torrential rains, teaching reverence for nature and livestock.", "Observances in Telugu Households: Farmers bathe and adorn cows and bulls with turmeric, kumkum, bells, and marigold garlands, feeding them Pongal and sweet rice. In rural Andhra Pradesh and Telangana, traditional 'Prabhala Teertham' temple processions and family gatherings take place."], "teStory": ["కృతజ్ఞతా పండుగ: సంక్రాంతి మరుసటి రోజు కనుమ పండుగ. వ్యవసాయ పనులలో రైతుకు అండగా నిలిచే గోవులకు, ఎద్దులకు కృతజ్ఞత తెలిపే రోజు.", "ఆచారాలు: గోపూజ చేసి, పసుపు కుంకుమలతో అలంకరించి, నైవేద్యం సమర్పిస్తారు. కనుమ రోజు ప్రయాణాలు చేయకుండా కుటుంబ సభ్యులతో కలిసి వేడుక చేసుకుంటారు."], "hiStory": ["कृतज्ञता पर्व: संक्रांति के अगले दिन कनुमा पर्व में कृषि व परिवार की सेवा करने वाले गोधन व बैलों के प्रति कृतज्ञता व्यक्त की जाती है।", "परंपराएं: गोपूजा कर उन्हें सजाया जाता है और परिवार के साथ उत्सव मनाया जाता है।"], "emoji": "🎉"}, {"date": "2026-01-23", "te": "వసంత పంచమి (Vasant Panchami / Sri Panchami)", "en": "Vasant Panchami — Saraswati Puja & Aksharabhyasam", "desc": "Magha Shukla Panchami worship of Goddess Saraswati & initiation of learning.", "story": ["Manifestation of Goddess Saraswati: Celebrated on Magha Shukla Panchami, Vasant Panchami marks the arrival of spring and the manifestation of Goddess Saraswati—the deity of knowledge, music, arts, and speech—emerging from Lord Brahma's creation with her Veena, sacred scriptures, and swan.", "Aksharabhyasam Tradition: Across Basara Gnana Saraswati Temple, Wargal, and Telugu homes, parents perform 'Aksharabhyasam'—guiding young children to write 'Om Namah Shivaya' or 'Sri Saraswatyai Namah' on a plate of raw rice, invoking lifelong wisdom."], "teStory": ["సరస్వతీ దేవి ఆవిర్భావం: మాఘ శుద్ధ పంచమి నాడు జరుపుకునే వసంత పంచమి వసంత రుతువు ఆగమనానికి మరియు జ్ఞాన, కళా, వాగ్దేవి సరస్వతీ ఆవిర్భావానికి ప్రతీక.", "అక్షరాభ్యాసం: బాసర జ్ఞాన సరస్వతీ ఆలయం, వర్గల్ మరియు తెలుగు ఇళ్లలో చిన్నారులకు బియ్యంలో అక్షరాభ్యాసం జరిపిస్తారు.", "ఆచారాలు: అమ్మవారికి పసుపు రంగు వస్త్రాలు, పుష్పాలు, ప్రసాదాలు సమర్పించి విద్యాబుద్ధులు ప్రసాదించమని ప్రార్థిస్తారు."], "hiStory": ["मां सरस्वती का प्राकट्य: माघ शुक्ल पंचमी को वसंत पंचमी मनाई जाती है, जो ज्ञान, कला, संगीत और वाणी की देवी सरस्वती के प्राकट्य का पावन दिन है।", "अक्षराभ्यास: बासर, वर्गल व घरों में बच्चों का अक्षराभ्यास कराकर विद्या व बुद्धि का आशीर्वाद लिया जाता है।"], "emoji": "📖"}, {"date": "2026-01-25", "te": "రథ సప్తమి (Ratha Saptami)", "en": "Ratha Saptami — Surya Jayanti", "desc": "Birthday of Surya Bhagavan; ceremonial bath with 7 Jilledu leaves.", "story": ["Surya Jayanti Legend: Falling on Magha Shukla Saptami, Ratha Saptami commemorates the birth of Surya Bhagavan to Sage Kashyapa and Aditi, and the day Surya turned his seven-horse golden chariot (driven by Aruna) toward the Northern Hemisphere.", "Arka Patra Snanam Ritual: Devotees take a sacred sunrise bath placing seven Jilledu (Calotropis / Arka) leaves and Regi berries on their head, shoulders, knees, and feet while chanting 'Sapta Sapta Maha Sapta', praying for vitality, eyesight, and freedom from ailments. At Tirumala, Lord Malayappa Swamy rides seven different Vahanams from dawn to night."], "teStory": ["సూర్య జయంతి: మాఘ శుద్ధ సప్తమిని రథసప్తమి లేదా సూర్య జయంతిగా జరుపుకుంటారు. సూర్యుడు ఏడు గుర్రాల రథంపై ఉత్తర దిశగా పయనించే పుణ్యదినం.", "ఆచారాలు: ఉదయాన్నే జిల్లేడు ఆకులు, రేగు ఆకులు తలపై ఉంచుకుని స్నానం చేసి, ఆరుబయట పొంగలి చేసి సూర్యభగవానునికి నివేదిస్తారు."], "hiStory": ["सूर्य जयंती: माघ शुक्ल सप्तमी को रथसप्तमी के रूप में सूर्यदेव की आराधना की जाती है।", "परंपराएं: प्रातः स्नान कर सूर्यदेव को अर्घ्य व नैवेद्य अर्पित किया जाता है।"], "emoji": "🌅"}, {"date": "2026-02-15", "te": "మహా శివరాత్రి (Maha Shivaratri)", "en": "Maha Shivaratri — Lingodbhava & Shiva-Parvati Kalyanam", "desc": "Magha Bahula Chaturdashi night-long Jagaram, Bilva Archana & Rudrabhishekam.", "story": ["Lingodbhava Puranic Legend: On Magha Bahula Chaturdashi at midnight (Lingodbhava Kala), Lord Shiva manifested as an infinite, radiant column of fire (Jyotirlinga) to resolve a dispute of supremacy between Lord Brahma and Lord Vishnu, revealing the boundless nature of Supreme Consciousness.", "Samudra Manthan & Shiva-Parvati Marriage: Shivaratri also celebrates the night Lord Shiva swallowed the deadly Halahala poison emerging from the churning of the ocean (Samudra Manthan) to save the universe, holding it in His throat (Neelakantha), as well as the sacred wedding night of Shiva and Goddess Parvati.", "Four-Praharam Worship: Devotees observe strict fasting, night-long Jagaram (vigil), chanting of 'Om Namah Shivaya' and Sri Rudram, and Abhishekam with milk, curd, honey, ghee, sugar, and Bilva leaves across Srisailam, Vemulawada, Srikalahasti, and Kashi."], "teStory": ["మహాశివరాత్రి: మాఘ బహుళ చతుర్దశి రాత్రి పరమశివుడు లింగోద్భవ రూపంలో ఆవిర్భవించిన పవిత్ర రాత్రి.", "జాగరణ & అభిషేకం: రోజంతా ఉపవాసం ఉండి రాత్రి నాలుగు యామాలలో రుద్రాభిషేకం, బిల్వార్చన చేస్తూ శివనామ స్మరణతో జాగరణ చేస్తారు."], "hiStory": ["महाशिवरात्रि: माघ कृष्ण चतुर्दशी की पावन रात्रि में भगवान शिव के लिंगोद्भव रूप का पूजन व रात्रि जागरण किया जाता है।"], "emoji": "🪔"}, {"date": "2026-03-03", "te": "హోళీ పౌర్ణమి (Holi & Kamadahana Pournami)", "en": "Holi Pournami — Triumph of Prahlada & Spring Colors", "desc": "Phalguna Pournami Holika Dahan & joyful celebration of divine devotion.", "story": ["Legend of Bhakta Prahlada & Holika: Demon king Hiranyakashipu enlisted his sister Holika—who possessed a fire-proof shawl—to sit in a blazing pyre with young Prahlada on her lap. By the grace of Lord Narayana, whom Prahlada chanted unceasingly, the shawl flew onto Prahlada, reducing Holika to ashes and proving that supreme devotion conquers all evil.", "Radha-Krishna Vasantotsavam: In Vrindavan and across India, Holi also celebrates the eternal playful love of Radha and Krishna in spring, marking the transition of seasons with natural colors and community harmony."], "teStory": ["హోళీ & కామదహనం: వసంత ఆగమన వేడుకగా కామదహనం మరియు రంగుల హోళీ పండుగను ఆనందంగా జరుపుకుంటారు.", "పురాణ కథ: భక్తుడైన ప్రహ్లాదుని రక్షణ మరియు అధర్మంపై ధర్మ విజయాన్ని ఈ పండుగ స్ఫూర్తిగా నిలుపుతుంది."], "hiStory": ["होली व होलिका दहन: वसंत के स्वागत और भक्त प्रह्लाद की रक्षा व धर्म की विजय के प्रतीक रूप में होली मनाई जाती है।"], "emoji": "🎉"}, {"date": "2026-03-19", "te": "శ్రీ పరాభవ నామ ఉగాది (Ugadi — Telugu New Year)", "en": "Ugadi — Telugu & Kannada New Year", "desc": "Chaitra Shuddha Padyami; Ugadi Pachadi (Shadruchulu) & Panchanga Shravanam.", "story": ["Creation of the Universe (Yugadi): 'Ugadi' (Yuga + Adi) marks the beginning of a new cosmic age on Chaitra Shuddha Padyami, the exact moment Lord Brahma commenced the creation of the universe, time, planets, and constellations.", "Philosophy of Ugadi Pachadi (Six Tastes): Families begin the year by tasting 'Ugadi Pachadi' made of six symbolic ingredients representing all emotions of life: Neem flowers (bitterness/sadness), Jaggery (sweetness/joy), Raw Mango (tanginess/surprises), Tamarind (sourness/challenges), Salt (fear/zest), and Pepper/Chili (anger).", "Panchanga Shravanam: In the evening, families and temples gather for 'Panchanga Shravanam', listening to the Siddhanti read the annual planetary almanac, rainfall forecast, and Rashi Phalalu for the new year."], "teStory": ["తెలుగు నూతన సంవత్సరం (ఉగాది): చైత్ర శుద్ధ పాడ్యమి నాడు శ్రీ పరాభవ నామ సంవత్సర ఉగాది వేడుకలు ఘనంగా జరుగుతాయి.", "ఉగాది పచ్చడి: తీపి, పులుపు, కారం, చేదు, వగరు, ఉప్పు ఆరు రుచుల సమ్మేళనమైన ఉగాది పచ్చడి జీవితంలోని కష్టసుఖాలను సమభావంతో స్వీకరించాలని బోధిస్తుంది."], "hiStory": ["युगादि (तेलुगु नववर्ष): चैत्र शुक्ल प्रतिपदा को पराभव नाम संवत्सर के युगादि पर्व पर नीम-गुड़ का प्रसाद ग्रहण कर नववर्ष का स्वागत किया जाता है।"], "emoji": "✨"}, {"date": "2026-03-27", "te": "శ్రీరామ నవమి (Sri Rama Navami)", "en": "Sri Rama Navami — Birth & Celestial Wedding of Sri Rama", "desc": "Chaitra Shuddha Navami Sita Rama Kalyanam, Panakam & Vadapappu.", "story": ["Avatara of Maryada Purushottama: Celebrated on Chaitra Shuddha Navami in Punarvasu Nakshatra at Abhijit Muhurtham (noon), Sri Rama Navami marks the birth of Lord Sri Rama to King Dasharatha and Queen Kausalya in Ayodhya to vanquish Ravana and uphold Dharma.", "Sita Rama Kalyanam at Bhadrachalam & Vontimitta: In Telugu tradition, Sri Rama Navami is celebrated as the celestial wedding anniversary (Kalyanotsavam) of Sri Sita and Rama. At Bhadrachalam and Vontimitta, priests perform the sacred wedding with pearl Talambralu, while devotees distribute cooling Panakam (jaggery-pepper drink), Vadapappu (soaked moong dal), and Chalimidi."], "teStory": ["శ్రీరామ నవమి: చైత్ర శుద్ధ నవమి నాడు మధ్యాహ్నం అభిజిత్ లగ్నంలో అయోధ్యలో శ్రీరామచంద్రుడు జన్మించిన పవిత్ర తిథి.", "సీతారాముల కల్యాణం: ఆలయాలలో సీతారాముల కల్యాణ మహోత్సవం, వడపప్పు, పానకం, కోసంబరి ప్రసాదాల పంపిణీ జరుగుతుంది."], "hiStory": ["श्रीराम नवमी: चैत्र शुक्ल नवमी को मर्यादा पुरुषोत्तम भगवान श्रीराम के जन्मोत्सव पर भजन, पूजन व उत्सव मनाए जाते हैं।"], "emoji": "🪔"}, {"date": "2026-04-02", "te": "హనుమాన్ జయంతి (Chaitra Hanuman Purnima)", "en": "Hanuman Purnima — Chaitra Purnima & Deeksha Start", "desc": "Chaitra Purnima (North Hanuman Jayanti) & start of 41-day Telugu Hanuman Deeksha (Telugu Jayanti: 12 May 2026).", "story": ["Birth of Vayuputra Hanuman: Celebrated on Chaitra Pournami (and Vaishakha Bahula Dashami in Telugu states), this sacred day honors the birth of Lord Hanuman to Mata Anjana and Kesari with the blessings of Vayu Deva and Lord Shiva.", "Significance of Sindhooram: Devi Sita once explained to Hanuman that she applied vermilion (Sindhooram) in her hair parting for Lord Rama's long life; out of boundless devotion, Hanuman covered His entire body in Sindhooram. Devotees offer Sindhooram, betel leaf garlands (Aakupuja), and Vadamala while reciting Hanuman Chalisa and Sundarakanda."], "teStory": ["వాయుపుత్ర హనుమంతుని ఆవిర్భావం: చైత్ర పౌర్ణమి (మరియు తెలుగు సంప్రదాయంలో వైశాఖ బహుళ దశమి) నాడు అంజనాదేవి, కేసరి దంపతులకు వాయుదేవుని మరియు పరమశివుని అనుగ్రహంతో చిరంజీవి శ్రీ ఆంజనేయ స్వామి జన్మించారు.", "సిందూర ప్రాశస్త్యం: శ్రీరామచంద్రుని దీర్ఘాయుష్షు కోసం సీతమ్మ నుదుట సిందూరం ధరించడం చూసి, అపారమైన భక్తితో హనుమంతుడు తన శరీరమంతా సిందూరం పూసుకున్నారు. అందుకే హనుమాన్ జయంతి నాడు సిందూర అర్చన విశేష ఫలితాన్ని ఇస్తుంది.", "ఆచారాలు & పారాయణం: భక్తులు ఉదయాన్నే ఆంజనేయ స్వామి ఆలయాలలో సిందూర పూజ, తమలపాకుల ఆకుపూజ, వడమాల సమర్పించి హనుమాన్ చాలీసా మరియు సుందరకాండ పారాయణం చేస్తారు."], "hiStory": ["पर्व का महत्व: హనుమాన్ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🙏"}, {"date": "2026-04-20", "te": "అక్షయ తృతీయ (Akshaya Tritiya)", "en": "Akshaya Tritiya — Eternal Prosperity & Chandanotsavam", "desc": "Vaishakha Shuddha Tritiya; Simhachalam Nijaroopa Darshanam & Parasurama Jayanti.", "story": ["Meaning of 'Akshaya' (Imperishable): Falling on Vaishakha Shuddha Tritiya when both the Sun and Moon are at their peak exaltation, any charity, japa, homam, or auspicious beginning undertaken on this day yields imperishable ('Akshaya') merit.", "Multiple Puranic Milestones: Akshaya Tritiya marks the birth of Lord Parasurama (6th avatar of Vishnu), the descent of Goddess Ganga to Earth, the gifting of the inexhaustible Akshaya Patra by Surya to the Pandavas during exile, and the day Lord Krishna blessed his childhood friend Sudama with limitless prosperity from a handful of beaten rice (Atukulu).", "Simhachalam Chandanotsavam: On this sole day of the year, the sandalwood paste covering Sri Varaha Lakshmi Narasimha Swamy at Simhachalam is removed for 12 hours of Nijaroopa Darshanam."], "teStory": ["అక్షయ తృతీయ: వైశాఖ శుద్ధ తదియ నాడు చేసే దానం, జపం, పూజ మరియు శుభకార్యాలు అక్షయ ఫలితాలను ఇస్తాయని శాస్త్ర వచనం.", "పురాణ కథ: కృతయుగ ఆరంభం, గంగావతరణం మరియు కుచేలునికి శ్రీకృష్ణుడు అఖండ సంపదను ప్రసాదించిన రోజుగా ప్రసిద్ధి."], "hiStory": ["अक्षय तृतीया: वैशाख शुक्ल तृतीया को किए गए दान, जप व शुभ कर्म का फल कभी क्षय नहीं होता।"], "emoji": "✨"}, {"date": "2026-05-01", "te": "నృసింహ జయంతి (Sri Narasimha Jayanti)", "en": "Sri Narasimha Jayanti — Appearance of Ugra Narasimha", "desc": "Vaishakha Shuddha Chaturdashi twilight worship of Prahlada Varada Narasimha.", "story": ["Manifestation from the Pillar: At twilight (Godhuli Vela) on Vaishakha Shuddha Chaturdashi in Swati Nakshatra, when tyrant Hiranyakashipu struck a palace pillar asking 'Is your Hari inside this pillar?', Lord Maha Vishnu burst forth in the awe-inspiring half-man, half-lion form of Sri Narasimha to protect young Prahlada without violating Brahma's boons.", "Worship at Yadadri & Ahobilam: Devotees fast until sunset and offer Panakam, Vadapappu, and Narasimha Kavacham prayers across Yadadri, Ahobilam, Simhachalam, and Mangalagiri."], "teStory": ["స్తంభోద్భవ పురాణ గాథ: వైశాఖ శుద్ధ చతుర్దశి సంధ్యా సమయంలో (గోధూళి వేళ) స్వాతి నక్షత్రంలో హిరణ్యకశిపుడు 'నీ హరి ఈ స్తంభంలో ఉన్నాడా?' అని గదతో కొట్టగా, భక్త ప్రహ్లాదుని రక్షించడానికి శ్రీమహావిష్ణువు సగం నరుడు, సగం సింహ రూపంలో శ్రీ ఉగ్ర నృసింహ స్వామిగా ఆవిర్భవించారు.", "యాదాద్రి & అహోబిలం విశేషం: బ్రహ్మదేవుని వరాలకు భంగం కలగకుండా సంధ్యా సమయంలో, గడపపై, తన వాడి గోళ్లతో హిరణ్యకశిపుని సంహరించి ప్రహ్లాదునికి అభయమిచ్చారు.", "వ్రత ఆచారాలు: భక్తులు సాయంత్రం వరకు ఉపవాసం ఉండి నృసింహ కవచం, లక్ష్మీ నృసింహ కరావలంబ స్తోత్రం పఠించి పానకం, వడపప్పు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: నృసింహ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🔥"}, {"date": "2026-07-16", "te": "తొలి ఏకాదశి (Toli Ekadashi / Shayani Ekadashi)", "en": "Toli Ekadashi — Beginning of Chaturmasya Vratam", "desc": "Ashadha Shuddha Ekadashi; Lord Vishnu enters Yoga Nidra & Pelala Pindi naivedyam.", "story": ["Yoga Nidra & Chaturmasya: Celebrated on Ashadha Shuddha Ekadashi, Toli Ekadashi marks the day Lord Maha Vishnu enters cosmic Yoga Nidra on Adi Sesha in the Milk Ocean (Ksheera Sagara) for four months until Utthana Ekadashi in Kartika Masam, inaugurating the sacred Chaturmasya Vratam.", "Telugu Tradition of Pelala Pindi: In Telangana and Andhra Pradesh, Toli Ekadashi is the very first major festival of the Telugu calendar year after Ugadi. Households fast and offer 'Pelala Pindi' (roasted jowar/corn flour mixed with jaggery and cardamom), symbolizing warmth and immunity at the onset of the monsoon."], "teStory": ["చాతుర్మాస్య వ్రత ఆరంభం: ఆషాఢ శుద్ధ ఏకాదశిని తొలి ఏకాదశి లేదా శయన ఏకాదశి అంటారు. ఈ రోజు నుండి శ్రీమహావిష్ణువు క్షీరసాగరంలో ఆదిశేషునిపై నాలుగు నెలల పాటు (కార్తీక శుద్ధ ఉత్థాన ఏకాదశి వరకు) యోగనిద్రలోకి వెళ్తారు.", "తెలుగు సంప్రదాయంలో మొదటి పండుగ: ఉగాది తర్వాత తెలుగు సంవత్సరంలో వచ్చే మొట్టమొదటి పెద్ద పండుగ తొలి ఏకాదశి. వర్షాకాల ఆరంభంలో ఆరోగ్యానికి మేలు చేసే పేలాల పిండి (జొన్న పేలాలను బెల్లం, యాలకులతో కలిపిన ప్రసాదం) స్వామికి నివేదిస్తారు.", "ఆచారాలు: భక్తులు ఏకాదశి ఉపవాసం ఆచరించి, విష్ణు సహస్రనామ పారాయణం మరియు తులసీ పూజ నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: తొలి ఏకాదశి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "📿"}, {"date": "2026-07-29", "te": "గురు పూర్ణిమ (Guru Purnima / Vyasa Purnima)", "en": "Guru Purnima — Tribute to Maharshi Veda Vyasa", "desc": "Ashadha Pournami worship of Adi Guru Veda Vyasa & spiritual teachers.", "story": ["Birth of Maharshi Krishna Dvaipayana Vyasa: Ashadha Pournami honors the birth of Sage Veda Vyasa, who classified the eternal Vedas into four (Rig, Yajur, Sama, Atharva), authored the Mahabharata, Srimad Bhagavatam, and 18 Puranas, and established the Guru-Shishya Parampara.", "Shirdi & Sringeri Celebrations: Millions of devotees visit Shirdi Sai Baba Samadhi Mandir, Sringeri Sharada Peetham, and Mantralayam to offer Paduka Puja and seek their Guru's grace."], "teStory": ["వేదవ్యాస మహర్షి జయంతి: ఆషాఢ పౌర్ణమి నాడు సత్యవతీ పరాశర మహర్షులకు జన్మించిన కృష్ణ ద్వైపాయన వేదవ్యాస మహర్షి జయంతిని గురు పూర్ణిమ (వ్యాస పూర్ణిమ)గా జరుపుకుంటారు.", "సనాతన వాఙ్మయ ప్రదాత: వ్యాస మహర్షి వేదాలను నాలుగు భాగాలుగా (ఋగ్, యజుర్, సామ, అధర్వణ) విభజించి, మహాభారతం, శ్రీమద్భాగవతం, బ్రహ్మసూత్రాలు మరియు అష్టాదశ పురాణాలను లోకానికి అందించారు.", "గురు పూజోత్సవం: షిర్డీ సాయిబాబా మందిరాలు, శృంగేరి, మంత్రాలయం మరియు ఆశ్రమాలలో భక్తులు తమ ఆధ్యాత్మిక గురువులకు పాదుకా పూజ, గురు వందనం సమర్పిస్తారు."], "hiStory": ["पर्व का महत्व: గురు పూర్ణిమ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🌕"}, {"date": "2026-08-02", "te": "తెలంగాణ బోనాలు (Telangana Ashadha Bonalu)", "en": "Telangana Bonalu — Mahankali Jatara", "desc": "Traditional Bonam pot offering to Goddess Mahankali across Hyderabad & Secunderabad.", "story": ["Historical Origin (1813 AD): Bonalu ('Bhojanamu' — sacred feast) originated in the early 19th century when a devastating plague struck the twin cities of Hyderabad and Secunderabad. Military battalion soldiers stationed at Ujjain prayed to Goddess Mahankali, vowing to install her idol and offer Bonam upon returning safely; upon their return, the plague subsided.", "Cultural Rituals (Ghatam, Pothuraju & Rangam): Women carry decorated brass or clay pots filled with cooked rice, jaggery, curd, and neem leaves topped with a lit lamp on their heads to Ujjaini Mahankali (Secunderabad), Golconda Jagadambika, and Lal Darwaza temples, accompanied by Pothuraju dances and the prophetic 'Rangam' oracle."], "teStory": ["చారిత్రక నేపథ్యం (1813): హైదరాబాద్, సికింద్రాబాద్ జంట నగరాలలో భయంకరమైన ప్లేగు వ్యాధి ప్రబలినప్పుడు, ఉజ్జయినిలో ఉన్న సైనిక దళం అమ్మవారికి మొక్కుకుని తిరిగి వచ్చి ఉజ్జయిని మహంకాళి ఆలయాన్ని ప్రతిష్ఠించి బోనాలు సమర్పించడంతో వ్యాధి శాంతించిందని చరిత్ర చెబుతోంది.", "బోనం & రంగం విశిష్టత: 'బోనం' అంటే భోజనం. మహిళలు కొత్త మట్టి లేదా ఇత్తడి కుండలలో అన్నం, బెల్లం, పెరుగు వండి, పసుపు కుంకుమలు, వేపాకులతో అలంకరించి, పైన దీపం వెలిగించి తలపై పెట్టుకుని ఊరేగింపుగా ఆలయాలకు వెళ్లి అమ్మవారికి సమర్పిస్తారు.", "పోతురాజు & ఘటాలు: ఉజ్జయిని మహంకాళి, గోల్కొండ జగదాంబిక, లాల్ దర్వాజా ఆలయాలలో పోతురాజుల నృత్యాలు మరియు మరుసటి రోజు 'రంగం' (భవిష్యవాణి) అత్యంత వైభవంగా జరుగుతాయి."], "hiStory": ["पर्व का महत्व: తెలంగాణ బోనాలు एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🛕"}, {"date": "2026-08-17", "te": "నాగ పంచమి (Naga Panchami)", "en": "Naga Panchami — Worship of Ananta, Vasuki & Subrahmanya", "desc": "Shravana Shuddha Panchami milk & turmeric offerings at Valmikam (ant-hills).", "story": ["Puranic Legend of Takshaka & Janamejaya: Celebrated on Shravana Shuddha Panchami, Naga Panchami commemorates the day Sage Astika halted King Janamejaya's Sarpa Satra (serpent sacrifice), saving the Naga race, and also marks Lord Krishna's victory over the venomous serpent Kaliya in the Yamuna River.", "Subrahmanya & Naga Devata Grace: Devotees offer cow milk, turmeric, kumkum, and soaked pulses at sacred ant-hills and Naga shrines (like Kukke Subramanya and Mannarasala) for family health and progeny."], "teStory": ["పురాణ గాథ: శ్రావణ శుద్ధ పంచమి నాడు జనమేజయ మహారాజు తలపెట్టిన సర్పయాగాన్ని ఆస్తీక మహర్షి ఆపి నాగజాతిని రక్షించిన పుణ్యదినం. అలాగే శ్రీకృష్ణుడు యమునా నదిలో కాళీయుని మదమణచి అభయమిచ్చిన రోజుగా కూడా ప్రసిద్ధి.", "సుబ్రహ్మణ్య & నాగదేవత ఆరాధన: భూగర్భ జలాలకు, సంతాన సౌభాగ్యాలకు అధిపతులైన అనంత, వాసుకి, తక్షక, కర్కోటక తదితర నాగదేవతలను మరియు శ్రీ సుబ్రహ్మణ్య స్వామిని ఈ రోజు పూజిస్తారు.", "ఆచారాలు: భక్తులు పుట్ట వద్దకు వెళ్లి ఆవుపాలు, పసుపు, కుంకుమ, చలిమిడి, చిమ్మిలి సమర్పించి కుటుంబ ఆరోగ్యం కోసం ప్రార్థిస్తారు."], "hiStory": ["पर्व का महत्व: నాగ పంచమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🪔"}, {"date": "2026-08-21", "te": "వరలక్ష్మీ వ్రతం (Varalakshmi Vratam)", "en": "Varalakshmi Vratam — Shravana Friday Lakshmi Puja", "desc": "Auspicious Shravana Friday Kalasha Puja invoking Ashta Lakshmi.", "story": ["Story of Charumathi Devi: Narrated by Lord Shiva to Goddess Parvati in the Bhavishyottara Purana, Goddess Mahalakshmi appeared in the dream of a virtuous woman named Charumathi in Kundinapura, instructing her to perform Varalakshmi Vratam on the Friday preceding Shravana Pournami. Worshipping Varalakshmi grants the combined blessings of all eight forms of Lakshmi (Ashta Lakshmi).", "Kalasha & Toram Rituals: Married women establish a decorated Kalasham with coconut, mango leaves, and a silver/brass Lakshmi face, tying a nine-knotted sacred thread (Toram) on their right wrist and offering nine varieties of Naivedyam."], "teStory": ["చారుమతి వ్రత కథ: భవిష్యోత్తర పురాణం ప్రకారం, కుండినపురంలో నివసించే సాధ్వి చారుమతి కలలో శ్రీ మహాలక్ష్మీ దేవి సాక్షాత్కరించి, శ్రావణ పౌర్ణమికి ముందు వచ్చే శుక్రవారం వరలక్ష్మీ వ్రతం ఆచరిస్తే అష్టలక్ష్ముల అనుగ్రహం లభిస్తుందని ఉపదేశించారు.", "అష్టలక్ష్మీ వైభవం: ఆదిలక్ష్మి, ధాన్యలక్ష్మి, ధైర్యలక్ష్మి, గజలక్ష్మి, సంతానలక్ష్మి, విజయలక్ష్మి, విద్యాలక్ష్మి, ధనలక్ష్మి అనే ఎనిమిది రూపాల శక్తిని ఒకే కలశంలో ఆవాహన చేసి పూజిస్తారు.", "కలశ & తోర పూజ: ముత్తయిదువులు కలశ స్థాపన చేసి, తొమ్మిది ముడుల పసుపు తోరం కుడిచేతికి కట్టుకుని తొమ్మిది రకాల పిండివంటలు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: వరలక్ష్మీ వ్రతం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🪔"}, {"date": "2026-08-28", "te": "రాఖీ పౌర్ణమి & శ్రావణ పూర్ణిమ (Raksha Bandhan & Hayagriva Jayanti)", "en": "Raksha Bandhan & Jandhyala Purnima", "desc": "Shravana Pournami Upakarma, Hayagriva Jayanti & sibling bond festival.", "story": ["Sacred Thread & Puranic Legends: On Shravana Pournami, Goddess Lakshmi tied a sacred protective thread (Raksha) on King Bali's wrist to request Lord Vishnu's return from Sutala, and Draupadi tore a strip of her silk sari to bandage Lord Krishna's bleeding finger—to which Krishna responded by protecting her honor in the Kaurava court.", "Upakarma (Jandhyala Purnima): Vedic scholars also perform annual Upakarma and Yajnopavita renewal on this day alongside Sri Hayagriva Jayanti."], "teStory": ["పురాణ ప్రాశస్త్యం: శ్రావణ పౌర్ణమి నాడు బలిచక్రవర్తి వద్ద ఉన్న శ్రీమహావిష్ణువును వైకుంఠానికి తీసుకురావడానికి లక్ష్మీదేవి బలికి రక్షాబంధనం కట్టిందని, అలాగే శ్రీకృష్ణుని చేతికి గాయమైనప్పుడు ద్రౌపది తన చీర కొంగును చింపి కట్టగా, కృష్ణుడు ఆమెకు రక్షణగా నిలిచాడని పురాణాలు చెబుతున్నాయి.", "జంధ్యాల పూర్ణిమ & హయగ్రీవ జయంతి: వేద పండితులు, బ్రాహ్మణులు ఈ రోజున వార్షిక ఉపాకర్మ నిర్వహించి నూతన యజ్ఞోపవీత ధారణ చేస్తారు. జ్ఞాన స్వరూపుడైన శ్రీ హయగ్రీవ స్వామి అవతరించిన రోజు కూడా ఇదే.", "ఆచారాలు: సోదరీమణులు తమ సోదరుల క్షేమం కోరుతూ రాఖీ కట్టి ఆశీస్సులు అందుకుంటారు."], "hiStory": ["पर्व का महत्व: రాఖీ పౌర్ణమి & శ్రావణ పూర్ణిమ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🌕"}, {"date": "2026-09-04", "te": "శ్రీకృష్ణాష్టమి (Sri Krishna Janmashtami)", "en": "Sri Krishna Janmashtami — Gokulashtami", "desc": "Shravana Bahula Ashtami midnight Rohini Nakshatra birth of Bala Krishna.", "story": ["Midnight Avatara in Mathura: Born at midnight on Shravana Bahula Ashtami under Rohini Nakshatra inside King Kamsa's prison in Mathura to Devaki and Vasudeva, Lord Sri Krishna manifested in His four-armed Vishnu form before assuming the form of an infant whom Vasudeva carried across the parted Yamuna River to Nanda and Yashoda in Gokulam.", "Utlotsavam & Bala Gopala Worship: Devotees fast until midnight, draw tiny baby Krishna footprints with rice flour leading into the puja room, offer butter, Avalakki (beaten rice), and milk sweets, and celebrate Utlotsavam (Dahi Handi)."], "teStory": ["శ్రీకృష్ణావతార గాథ: శ్రావణ బహుళ అష్టమి అర్ధరాత్రి రోహిణి నక్షత్రంలో మధుర కారాగారంలో దేవకీ వసుదేవులకు శ్రీమహావిష్ణువు పూర్ణావతారంగా శ్రీకృష్ణుడు జన్మించారు. వసుదేవుడు యమునా నదిని దాటి బాలకృష్ణుని గోకులంలోని నందయశోదలకు అప్పగించారు.", "గోకులాష్టమి & ఉట్ల పండుగ: ఇళ్లలో బియ్యపు పిండితో చిన్ని కృష్ణుని పాదముద్రలు వేసి, పూజా మందిరంలోకి ఆహ్వానిస్తూ వెన్న, పాలు, అటుకులు, పెరుగు నివేదిస్తారు.", "ఆచారాలు: భక్తులు రోజంతా ఉపవాసం ఉండి అర్ధరాత్రి కృష్ణ జన్మాష్టమి పూజ, భగవద్గీత పారాయణం మరియు మరుసటి రోజు ఉట్ల పండుగ వేడుకలు జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: శ్రీకృష్ణాష్టమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🎉"}, {"date": "2026-09-14", "te": "వినాయక చవితి (Vinayaka Chavithi)", "en": "Vinayaka Chavithi — Ganesh Chaturthi", "desc": "Bhadrapada Shuddha Chaturthi clay Ganesha Puja & 21 Patri Archana.", "story": ["Creation & Re-Birth of Gajanana: Celebrated on Bhadrapada Shuddha Chaturthi, Goddess Parvati sculpted a boy from fragrant sandalwood-turmeric paste and breathed life into him to guard her chamber. When Lord Shiva restored his head with that of an elephant, He appointed him 'Ganapati'—leader of the Ganas and Vighnaharta, worshipped first before every auspicious undertaking.", "Syamantaka Mani Katha & 21 Patri Puja: Devotees install eco-friendly clay idols (Matti Vinayakudu), perform Ekavimshati (21 sacred leaves) Puja, offer Kudumulu and Undrallu, and listen to the Syamantaka Mani story to ward off false accusations (Neela Apavada)."], "teStory": ["గజాననుని ఆవిర్భావం: భాద్రపద శుద్ధ చవితి నాడు పార్వతీదేవి నలుగుపిండితో బాలుడిని సృష్టించి ప్రాణం పోసింది. అనంతరం పరమశివుని అనుగ్రహంతో గజముఖుడిగా పునర్జన్మ పొంది సమస్త గణాలకు అధిపతిగా, ప్రథమ పూజ్యుడైన విఘ్నేశ్వరునిగా నిలిచారు.", "శమంతక మణి కథ & ఏకవింశతి పత్ర పూజ: చవితి నాడు చంద్రుని చూడటం వల్ల కలిగే నీలాపనిందల నివారణకు శమంతక మణి కథ వింటారు. ప్రకృతిలోని 21 రకాల పవిత్ర పత్రాలతో మట్టి వినాయకుడిని పూజించడం ఆరోగ్యానికి, పర్యావరణానికి ప్రతీక.", "నైవేద్యం: స్వామికి ఎంతో ప్రీతిపాత్రమైన ఉండ్రాళ్లు, కుడుములు, మోదకాలు, గరిక నివేదించి భక్తితో పూజిస్తారు."], "hiStory": ["पर्व का महत्व: వినాయక చవితి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🪔"}, {"date": "2026-10-10", "te": "బతుకమ్మ & దేవీ నవరాత్రులు (Bathukamma & Sharad Navaratri)", "en": "Engili Pula Bathukamma (Sharad Navaratri Begins Oct 11)", "desc": "Mahalaya Amavasya (Petramasa) opens Telangana's 9-day Bathukamma; Sharad Navaratri starts next day.", "story": ["Puranic Origin of Bathukamma: Bathukamma ('Mother Goddess Come Alive') celebrates Goddess Gauri as the patron deity of womanhood and nature in Telangana. According to legend, after Goddess Durga slayed Mahishasura following a fierce nine-day battle, she fell into deep exhaustion on Ashwayuja Padyami; women sang soulful songs around towering concentric floral stacks of Gunugu, Tangedu, and Chamanti flowers praying 'Bathukamma Bathuku' (Awaken, O Mother!).", "Nine Nights of Shakti: Simultaneously begins Sharad Navaratri (Devi Navaratrulu), worshipping Goddess Durga across nine Alankarams—Balatripurasundari, Gayatri, Annapoorna, Lalita, Saraswati, Mahalakshmi, Durga, Mahishasuramardini, and Raja Rajeshwari."], "teStory": ["బతుకమ్మ ఆవిర్భావ గాథ: మహిషాసురుని సంహరించిన తర్వాత అలసటతో సొమ్మసిల్లిన జగన్మాతను మేల్కొల్పడానికి మహిళలు తంగేడు, గునుగు, చామంతి పూలతో గోపురంగా బతుకమ్మను పేర్చి 'బతుకమ్మ బతుకు' అంటూ పాటలు పాడుతూ ఆడారని తెలంగాణ జానపద పురాణం చెబుతోంది.", "దేవీ శరన్నవరాత్రులు ప్రారంభం: ఆశ్వయుజ శుద్ధ పాడ్యమి నాడు కలశ స్థాపనతో తొమ్మిది రోజుల శరన్నవరాత్రి ఉత్సవాలు మొదలవుతాయి. బాలాత్రిపురసుందరి నుండి రాజరాజేశ్వరి దేవి వరకు తొమ్మిది అలంకారాలలో అమ్మవారిని ఆరాధిస్తారు.", "ఆచారాలు: మొదటి రోజు ఎంగిలి పూల బతుకమ్మతో ప్రారంభమై తొమ్మిది రోజుల పాటు మహిళలు సాయంత్రం వేళల్లో ఆటపాటలతో ప్రకృతిని, గౌరీదేవిని పూజిస్తారు."], "hiStory": ["पर्व का महत्व: బతుకమ్మ & దేవీ నవరాత్రులు एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🌑"}, {"date": "2026-10-18", "te": "సద్దుల బతుకమ్మ & దుర్గాష్టమి (Saddula Bathukamma & Durgashtami)", "en": "Saddula Bathukamma & Maha Durgashtami", "desc": "Grand 9th-day Bathukamma immersion with five varieties of Saddulu prasadam.", "story": ["Grand Finale of Bathukamma: Celebrated on Durgashtami (Ashwayuja Shuddha Ashtami), women craft magnificent seven-tiered floral Bathukammas, dance in rhythmic circles clapping in unison until dusk, and immerse them in lakes and rivers while sharing 'Saddulu'—five seasoned rice dishes (curd, tamarind, lemon, sesame, and coconut rice) and Maleeda."], "teStory": ["సద్దుల బతుకమ్మ వైభవం: ఆశ్వయుజ శుద్ధ అష్టమి (మహా దుర్గాష్టమి) నాడు తొమ్మిది రోజుల బతుకమ్మ వేడుకలకు ముగింపుగా సద్దుల బతుకమ్మను అత్యంత వైభవంగా జరుపుకుంటారు.", "ఐదు రకాల సద్దులు: గౌరీదేవికి నివేదించడానికి పెరుగన్నం, చింతపండు పులిహోర, నిమ్మకాయ అన్నం, నువ్వుల అన్నం, కొబ్బరి అన్నం అనే ఐదు రకాల సద్దులు మరియు మలీద ముద్దలు తయారు చేస్తారు.", "నిమజ్జనం: సాయంత్రం చెరువులు, నదుల వద్దకు ఊరేగింపుగా వెళ్లి బతుకమ్మలను జలనిమజ్జనం చేసి, వాయినాలు ఇచ్చిపుచ్చుకుంటారు."], "hiStory": ["पर्व का महत्व: సద్దుల బతుకమ్మ & దుర్గాష్టమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🎉"}, {"date": "2026-10-20", "te": "విజయదశమి / దసరా (Vijaya Dashami — Dasara)", "en": "Vijaya Dashami — Triumph of Dharma & Shami Puja", "desc": "Ashwayuja Shuddha Dashami Shami Vriksha Puja, Ayudha Puja & Pala Pitta darshan.", "story": ["Triumph of Durga & Sri Rama: Vijaya Dashami marks the dual victory of Goddess Chamundeshwari/Durga over Mahishasura and Lord Sri Rama's triumph over Ravana in Lanka, symbolizing the eternal victory of Dharma over Adharma.", "Shami Vriksha & Pandava Weapons Legend: During their one-year Agyatavasa (incognito exile), the Pandavas concealed their celestial weapons inside a Shami (Jammi) tree. On Vijaya Dashami, Arjuna retrieved the weapons and defeated the Kaurava army at Virata's kingdom. Telugu families worship the Jammi tree chanting 'Shami Shamayate Papam', exchange Jammi leaves as 'Bangaram' (gold), and spot the auspicious Pala Pitta (Indian Roller bird)."], "teStory": ["ధర్మ విజయం: ఆశ్వయుజ శుద్ధ దశమి నాడు చాముండేశ్వరి దేవి మహిషాసురుని సంహరించిన రోజు మరియు శ్రీరామచంద్రుడు రావణునిపై విజయం సాధించిన పవిత్ర దినం.", "శమీ వృక్షం & పాండవుల ఆయుధ పూజ: అజ్ఞాతవాసంలో పాండవులు తమ దివ్యాస్త్రాలను జమ్మి చెట్టుపై దాచి, విజయదశమి నాడు తిరిగి తీసుకుని కౌరవ సైన్యాన్ని జయించారు. 'శమీ శమయతే పాపం' అంటూ జమ్మి చెట్టుకు పూజ చేసి జమ్మి ఆకులను బంగారంగా పెద్దలకు ఇచ్చి ఆశీస్సులు పొందుతారు.", "ఆచారాలు: ఆయుధ పూజ, వాహన పూజ, సరస్వతీ పూజ మరియు శుభసూచకమైన పాలపిట్ట దర్శనం ఈ రోజు ప్రత్యేకతలు."], "hiStory": ["पर्व का महत्व: విజయదశమి / దసరా एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "✨"}, {"date": "2026-11-08", "te": "దీపావళి అమావాస్య (Deepavali & Kedareswara Vratam)", "en": "Deepavali — Festival of Lights & Dhanalakshmi Puja", "desc": "Ashwayuja Amavasya Naraka Chaturdashi victory, Lakshmi Puja & Kedareswara Vratam.", "story": ["Victory over Narakasura & Return to Ayodhya: Deepavali celebrates Lord Sri Krishna and Satyabhama vanquishing the tyrannical demon Narakasura (Naraka Chaturdashi) and the triumphant return of Lord Sri Rama, Sita, and Lakshmana to Ayodhya after 14 years of exile, when citizens lit rows of ghee lamps (Deepavali) across the kingdom.", "Lakshmi Puja & Kedareswara Vratam: In the evening of Ashwayuja Amavasya, Telugu households light clay diyas, perform Dhanalakshmi Puja, and observe the sacred Kedareswara Swamy Vratam—honoring the Ardhanareeswara union of Shiva and Parvati."], "teStory": ["నరకాసుర వధ & అయోధ్య ఆగమనం: లోకకంటకుడైన నరకాసురుని శ్రీకృష్ణ సత్యభామలు సంహరించిన నరక చతుర్దశి మరుసటి రోజు అమావాస్య నాడు, 14 ఏళ్ల వనవాసం ముగించుకుని శ్రీరాముడు సీతాలక్ష్మణులతో అయోధ్యకు తిరిగి వచ్చిన ఆనందంలో ప్రజలు దీపాల వరుసలతో స్వాగతం పలికారు.", "ధనలక్ష్మీ పూజ & కేదారేశ్వర వ్రతం: ఆశ్వయుజ అమావాస్య సాయంత్రం తెలుగు ఇళ్లలో మట్టి ప్రమిదలలో దీపాలు వెలిగించి ధనలక్ష్మీ పూజ, మరియు శివపార్వతుల అర్ధనారీశ్వర తత్వాన్ని స్మరిస్తూ కేదారేశ్వర స్వామి వ్రతం ఆచరిస్తారు.", "ఆచారాలు: తెల్లవారుజామున అభ్యంగన స్నానం, సాయంత్రం దీపారాధన, మిఠాయిల పంపిణీతో చీకటిపై వెలుగు విజయాన్ని జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: దీపావళి అమావాస్య एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🪔"}, {"date": "2026-11-20", "te": "ఉత్థాన ఏకాదశి (Utthana / Prabodhini Ekadashi)", "en": "Utthana Ekadashi — Awakening of Lord Maha Vishnu", "desc": "Devutthana / Utthana Ekadashi (Vaishnava sunrise observance may fall Nov 20–21); Chaturmasya concludes.", "story": ["Cosmic Awakening of Lord Vishnu: Falling on Kartika Shuddha Ekadashi, Utthana (Prabodhini) Ekadashi marks the moment Lord Maha Vishnu awakens from His four-month Yoga Nidra, concluding the sacred Chaturmasya Vratam and reopening the auspicious season for weddings and housewarmings.", "Ksheerabdi Dwadashi & Tulasi Kalyanam: Devotees observe Ekadashi fasting and prepare for Tulasi-Damodara Kalyanam, lighting lamps around the sacred Tulasi Brindavanam."], "teStory": ["శ్రీమహావిష్ణువు యోగనిద్ర విరమణ: కార్తీక శుద్ధ ఏకాదశిని ఉత్థాన ఏకాదశి లేదా ప్రబోధిని ఏకాదశి అంటారు. ఆషాఢ తొలి ఏకాదశి నాడు యోగనిద్రలోకి వెళ్లిన శ్రీమహావిష్ణువు ఈ రోజు మేల్కొనడంతో చాతుర్మాస్య వ్రతం సమాప్తమవుతుంది.", "శుభ ముహూర్తాల ప్రారంభం: ఈ రోజు నుండి వివాహాలు, గృహప్రవేశాలు వంటి సమస్త శుభకార్యాలకు మళ్లీ శుభకాలం ప్రారంభమవుతుంది.", "తులసీ కల్యాణం: మరుసటి రోజు క్షీరాబ్ది ద్వాదశి సందర్భంగా తులసీ బృందావనం వద్ద దీపాలు వెలిగించి తులసీ దామోదర కల్యాణం నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: ఉత్థాన ఏకాదశి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "📿"}, {"date": "2026-11-24", "te": "కార్తీక పౌర్ణమి (Kartika Pournami & Jwala Toranam)", "en": "Kartika Pournami — 365-Wick Deepam & Tripurantaka Vijayam", "desc": "Holiest full moon of Kartika Masam; 365-wick lamp, Jwala Toranam & Karthika Deepam.", "story": ["Tripurasura Samharam & Hari-Hara Unity: Celebrated on Kartika Pournami when the Moon is in Krittika Nakshatra, this day commemorates Lord Shiva destroying the three flying demon citadels of Tripurasura with a single arrow—celebrated as 'Jwala Toranam' where a burning arch of dried grass is lit at Shiva temple entrances and devotees walk beneath it.", "365-Wick Deepotsavam: Because Kartika Masam is equally sacred to both Lord Shiva and Lord Maha Vishnu, devotees take pre-dawn river baths, light 365 cotton wicks (one for each day of the year) in cow ghee inside gooseberry (Usirikaya) or clay lamps, and float lamps on rivers."], "teStory": ["త్రిపురాసుర సంహారం & జ్వాలా తోరణం: కార్తీక పౌర్ణమి నాడు పరమశివుడు త్రిపురాసురుల మూడు పురాలను ఒకే బాణంతో సంహరించిన విజయానికి గుర్తుగా శివాలయాల ఎదుట ఎండుగడ్డితో జ్వాలా తోరణం వెలిగించి, స్వామివారి పల్లకీని దాని కింద నుండి ఊరేగిస్తారు.", "365 ఒత్తుల దీపోత్సవం: హరిహరులిద్దరికీ అత్యంత ప్రీతిపాత్రమైన కార్తీక పౌర్ణమి నాడు భక్తులు వేకువజామున నదీ స్నానం చేసి, సంవత్సరంలోని 365 రోజులకు ప్రతీకగా ఆవునెయ్యితో 365 ఒత్తుల దీపాన్ని ఉసిరికాయ లేదా మట్టి ప్రమిదలో వెలిగిస్తారు.", "ఆచారాలు: సత్యనారాయణ స్వామి వ్రతం, కేదారేశ్వర పూజ మరియు నదులలో దీపదానం విశేష పుణ్యఫలాన్ని ఇస్తాయి."], "hiStory": ["पर्व का महत्व: కార్తీక పౌర్ణమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🌕"}, {"date": "2026-12-20", "te": "వైకుంఠ ఏకాదశి (Vaikuntha / Mukkoti Ekadashi)", "en": "Vaikuntha Ekadashi — Uttara Dwara Darshanam", "desc": "Margashira Shuddha Ekadashi opening of Vaikuntha Dwaram at Tirumala & Vishnu temples.", "story": ["Legend of Mura & Goddess Ekadashi: According to the Padma Purana, when the demon Mura threatened the Devas, a radiant feminine energy (Yogamaya) emerged from Lord Vishnu's body on Margashira Shuddha Ekadashi and reduced Mura to ashes. Pleased, Lord Vishnu named her 'Ekadashi' and granted that anyone who fasts and has darshan on this day enters Vaikuntham.", "Uttara Dwara Darshanam: At Tirumala, Srirangam, Bhadrachalam, and Yadadri, the northern gateway ('Vaikuntha Dwaram') opens early in the morning, allowing devotees to circumambulate the inner sanctum."], "teStory": ["ముక్కోటి ఏకాదశి పురాణ గాథ: పద్మ పురాణం ప్రకారం, మురాసురుడనే రాక్షసుని సంహరించడానికి శ్రీమహావిష్ణువు శరీరం నుండి ఆవిర్భవించిన యోగమాయ శక్తికి 'ఏకాదశి' అని నామకరణం చేసి, ఈ రోజు ఉపవాసంతో దర్శించుకునే భక్తులకు వైకుంఠ ప్రాప్తి కలుగుతుందని వరం ఇచ్చారు.", "ఉత్తర ద్వార దర్శనం: మార్గశిర శుద్ధ ఏకాదశి నాడు తిరుమల, శ్రీరంగం, భద్రాచలం, యాదాద్రి ఆలయాలలో తెల్లవారుజామున ఉత్తర ద్వారం (వైకుంఠ ద్వారం) తెరిచి భక్తులకు దర్శనం కల్పిస్తారు.", "ఆచారాలు: భక్తులు ఉపవాసం, విష్ణు సహస్రనామ స్తోత్ర పారాయణం మరియు తిరుప్పావై పాశురాలతో స్వామిని ఆరాధిస్తారు."], "hiStory": ["पर्व का महत्व: వైకుంఠ ఏకాదశి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "🛕"}, {"date": "2027-01-15", "te": "మకర సంక్రాంతి 2027 (Makara Sankranti 2027)", "en": "Makara Sankranti — Uttarayanam Punya Kalam", "desc": "Sun enters Makara Rashi; Pedda Panduga harvest celebration.", "story": ["Astronomical & Puranic Significance: Makara Sankranti marks Surya Bhagavan's entry into Makara Rashi and the dawn of Uttarayanam, honoring harvest abundance, Bhishma Pitamaha's Moksha, and family gatherings across Andhra Pradesh and Telangana."], "teStory": ["ఉత్తరాయణ పుణ్యకాలం: సూర్యభగవానుడు ధనుస్సు రాశి నుండి మకర రాశిలోకి ప్రవేశించే పుణ్యకాలమే మకర సంక్రాంతి. ఇక్కడి నుండి దేవతల పగలు అయిన ఆరు నెలల ఉత్తరాయణ పుణ్యకాలం ప్రారంభమవుతుంది.", "సూర్య – శని & భీష్మ పితామహ కథ: ఈ రోజు సూర్యుడు తన కుమారుడు శని ఇంటికి వస్తాడని పురాణ కథనం. మహాభారతంలో అంపశయ్యపై ఉన్న భీష్మ పితామహుడు ఉత్తరాయణ పుణ్యకాలం కోసం వేచి ఉండి సంక్రాంతి వేళ మోక్షం పొందారు.", "తెలుగు సంప్రదాయం: పెద్ద పండుగగా జరుపుకునే సంక్రాంతి వేళ ముగ్గులు, గొబ్బెమ్మలు, అరిసెలు, సకినాలు, బొబ్బట్లు, హరిదాసుల కీర్తనలు మరియు గంగిరెద్దుల సందడితో ప్రతి ఇల్లు కళకళలాడుతుంది."], "hiStory": ["पर्व का महत्व: మకర సంక్రాంతి 2027 एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"], "emoji": "☀️"}];
    // 1. Service Worker & Install
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
          reg.update();
          const params = new URLSearchParams(window.location.search || '');
          const reqTab = (params.get('tab') || (window.location.hash || '').replace(/^#/, '')).trim();
          if (reqTab && typeof VALID_TABS !== 'undefined' && VALID_TABS.includes(reqTab) && typeof window.switchTab === 'function') {
            window.switchTab(reqTab, false, false);
          }
        }).catch(() => {});
      });
      let _ptSwReloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (_ptSwReloading) return;
        _ptSwReloading = true;
        window.location.reload();
      });
    }
    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault(); deferredPrompt = e; installBtn.classList.remove('hidden');
    });
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; installBtn.classList.add('hidden');
    });

    // 2. Language State (Default EN, zero Telugu mixing in EN mode!)
    let currentLang = 'en';
    try {
      const savedL = localStorage.getItem('panchtattva_lang') || localStorage.getItem('kalachakra_lang_v15');
      if (savedL && ['en', 'te'].includes(savedL)) currentLang = savedL;
    } catch (e) {}

    const UI_STR = {
      en: {
        sub: 'World Clock • Panchangam • Jyothishyam • Sacred Temples',
        obs: '● SOLAR & LUNAR OBSERVATORY',
        sunrise: 'Sunrise', daylight: 'Daylight Span', sunset: 'Sunset', noon: 'Noon',
        globalTz: 'Global Timezones',
        clock: 'Clock', panchangam: 'Panchangam', jyothishyam: 'Jyothishyam',
        temples: 'Temples', festivals: 'Festivals',
        mantras: 'Mantras & Harathi',
        panchangTitle: 'Sri Parabhava Nama Samvatsaram',
        kalaVibhagam: 'Kala Vibhagam (Auspicious & Rahu Kalam)',
        tarabalam: 'Quick Tarabalam (Janma Nakshatra)',
        jyHeading: 'Janma Kundali, Rashi Chart & Personality',
        jySub: 'Enter Date, Time & Place of Birth for Lagna Kundali Chart, Navagraha Sthiti, Janma Rashi, Nakshatra Pada, Gana, Yoni, Nadi & Detailed Nature Analysis.',
        jyName: 'Full Name', jyPlace: 'Birth Place', jyDob: 'Date of Birth', jyTob: 'Time of Birth',
        calcBtn: '🔮 Generate Full Janma Kundali, Chart & Personality',
        rashiHeading: 'Rashi Phalalu (Daily • Monthly • Quarterly • Yearly)',
        matchTitle: '💑 Vivaha Pontana (36 Gunas Ashtakoota)',
        partnerDob: 'Partner Date of Birth', matchBtn: 'Check Compatibility',
        templeHeading: 'Sacred Temples of India',
        calHint: 'Tap any date below to inspect its complete Panchangam, Festivals & Puranic Story',
        festListTitle: 'Complete Pandugalu & Vratams (Full Puranic Stories)'
      },
      te: {
        sub: 'ప్రపంచ గడియారం • పంచాంగం • జ్యోతిష్యం • క్షేత్ర దర్శిని',
        obs: '● సూర్య చంద్ర వేధశాల',
        sunrise: 'సూర్యోదయం', daylight: 'పగటి సమయం', sunset: 'సూర్యాస్తమయం', noon: 'మధ్యాహ్నం',
        globalTz: 'ప్రపంచ సమయ మండలాలు',
        clock: 'గడియారం', panchangam: 'పంచాంగం', jyothishyam: 'జ్యోతిష్యం',
        temples: 'ఆలయాలు', festivals: 'పండుగలు',
        mantras: 'మంత్రాలు & హారతి',
        panchangTitle: 'శ్రీ పరాభవ నామ సంవత్సరం',
        kalaVibhagam: 'కాల విభాగం (శుభ & రాహు కాలం)',
        tarabalam: 'జన్మ తారాబలం',
        jyHeading: 'జన్మ కుండలి, రాశి చక్రం & స్వభావ విశ్లేషణ',
        jySub: 'జన్మ తేదీ, సమయం మరియు స్థలం నమోదు చేసి లగ్న కుండలి, గ్రహ స్థితి, రాశి, నక్షత్ర పాదం, గణం, యోని, నాడి మరియు వ్యక్తిత్వ వివరాలను తెలుసుకోండి.',
        jyName: 'పూర్తి పేరు', jyPlace: 'జన్మ స్థలం', jyDob: 'జన్మ తేదీ', jyTob: 'జన్మ సమయం',
        calcBtn: '🔮 పూర్తి జన్మ కుండలి, చార్ట్ & వ్యక్తిత్వ ఫలాలు చూడండి',
        rashiHeading: 'రాశి ఫలాలు (రోజువారీ • మాస • త్రైమాసిక • వార్షిక)',
        matchTitle: '💑 వివాహ పొంతన (36 గుణాల అష్టకూటమి)',
        partnerDob: 'భాగస్వామి జన్మ తేదీ', matchBtn: 'పొంతన పరిశీలించండి',
        templeHeading: 'భారతీయ పవిత్ర ఆలయాలు',
        calHint: 'ఏదైనా తేదీని తాకి ఆ రోజు పూర్తి పంచాంగం, పండుగ & పురాణ కథను చదవండి',
        festListTitle: 'సంపూర్ణ తెలుగు పండుగలు & వ్రతాలు (పూర్తి పురాణ కథలతో)'
      },
      hi: {
        sub: 'विश्व घड़ी • पंचांग • ज्योतिष • भारतीय मंदिर दर्शन',
        obs: '● सूर्य एवं चंद्र वेधशाला',
        sunrise: 'सूर्योदय', daylight: 'दिन की अवधि', sunset: 'सूर्यास्त', noon: 'मध्याह्न',
        globalTz: 'विश्व समय क्षेत्र',
        clock: 'घड़ी', panchangam: 'पंचांग', jyothishyam: 'ज्योतिष',
        temples: 'मंदिर', festivals: 'त्योहार',
        panchangTitle: 'श्री पराभव नाम संवत्सर',
        kalaVibhagam: 'काल विभाग (शुभ एवं राहु काल)',
        tarabalam: 'जन्म ताराबल',
        jyHeading: 'जन्म कुंडली, लग्न चक्र एवं स्वभाव विश्लेषण',
        jySub: 'जन्म तिथि, समय और स्थान दर्ज करें और लग्न कुंडली, ग्रह स्थिति, राशि, नक्षत्र पद, गण, योनि, नाड़ी और व्यक्तित्व विश्लेषण देखें।',
        jyName: 'पूरा नाम', jyPlace: 'जन्म स्थान', jyDob: 'जन्म तिथि', jyTob: 'जन्म समय',
        calcBtn: '🔮 संपूर्ण जन्म कुंडली, चक्र और व्यक्तित्व देखें',
        rashiHeading: 'राशिफल (दैनिक • मासिक • त्रैमासिक • वार्षिक)',
        matchTitle: '💑 विवाह मिलान (36 गुण अष्टकूट)',
        partnerDob: 'जीवनसाथी की जन्म तिथि', matchBtn: 'मिलान जांचें',
        templeHeading: 'भारत के पवित्र मंदिर',
        calHint: 'किसी भी तिथि पर टैप करके संपूर्ण पंचांग और पौराणिक कथा पढ़ें',
        festListTitle: 'संपूर्ण पर्व एवं व्रत (विस्तृत पौराणिक कथाओं सहित)'
      }
    };

    
    const PLACE_NAMES_I18N = {
      'Secunderabad': { te: 'సికింద్రాబాద్', hi: 'सिकंदराबाद' },
      'Macha Bolarum': { te: 'మచ్చ బొల్లారం', hi: 'मच्छा बोलारम' },
      'Macha Bolarum, Secunderabad': { te: 'మచ్చ బొల్లారం, సికింద్రాబాద్', hi: 'मच्छा बोलारम, सिकंदराबाद' },
      'Bolarum, Secunderabad': { te: 'బొల్లారం, సికింద్రాబాద్', hi: 'बोलारम, सिकंदराबाद' },
      'Macha Bolarum, Hyderabad': { te: 'మచ్చ బొల్లారం, హైదరాబాద్', hi: 'मच्छा बोलारम, हैदराबाद' },
      'Hyderabad': { te: 'హైదరాబాద్', hi: 'हैदराबाद' },
      'Secunderabad / Hyderabad': { te: 'సికింద్రాబాద్ / హైదరాబాద్', hi: 'सिकंदराबाद / हैदराबाद' },
      'Vijayawada': { te: 'విజయవాడ', hi: 'विजयवाड़ा' },
      'Visakhapatnam': { te: 'విశాఖపట్నం', hi: 'विशाखापत्तनम' },
      'Tirupati': { te: 'తిరుపతి', hi: 'तिरुपति' },
      'Warangal': { te: 'వరంగల్', hi: 'वारंगल' },
      'Warangal / Hanamkonda': { te: 'వరంగల్ / హన్మకొండ', hi: 'वारंगल / हनमकोंडा' },
      'Karimnagar': { te: 'కరీంనగర్', hi: 'करीमनगर' },
      'Nizamabad': { te: 'నిజామాబాద్', hi: 'निजामाबाद' },
      'Kurnool': { te: 'కర్నూలు', hi: 'कर्नूल' },
      'Guntur': { te: 'గుంటూరు', hi: 'गुंटूर' },
      'Rajahmundry': { te: 'రాజమండ్రి', hi: 'राजमुंदरी' },
      'Nellore': { te: 'నెల్లూరు', hi: 'नेल्लोर' },
      'Bengaluru': { te: 'బెంగళూరు', hi: 'बेंगलुरु' },
      'Chennai': { te: 'చెన్నై', hi: 'चेन्नई' },
      'Madurai': { te: 'మదురై', hi: 'मदुरै' },
      'Kochi': { te: 'కొచ్చి', hi: 'कोच्चि' },
      'Kochi / Ernakulam': { te: 'కొచ్చి / ఎర్నాకుళం', hi: 'कोच्चि / एर्नाकुलम' },
      'Mumbai': { te: 'ముంబై', hi: 'मुंबई' },
      'Pune': { te: 'పుణె', hi: 'पुणे' },
      'New Delhi': { te: 'న్యూఢిల్లీ', hi: 'नई दिल्ली' },
      'Kolkata': { te: 'కోల్‌కతా', hi: 'कोलकाता' },
      'Bhubaneswar': { te: 'భువనేశ్వర్', hi: 'भुवनेश्वर' },
      'Bhubaneswar / Puri': { te: 'భువనేశ్వర్ / పూరి', hi: 'भुवनेश्वर / पुरी' },
      'Varanasi': { te: 'వారణాసి', hi: 'वाराणसी' },
      'Ahmedabad': { te: 'అహ్మదాబాద్', hi: 'अहमदाबाद' },
      'Jaipur': { te: 'జైపుర్', hi: 'जयपुर' },
      'New York': { te: 'న్యూయార్క్', hi: 'न्यूयॉर्क' },
      'London': { te: 'లండన్', hi: 'लंदन' },
      'Dubai': { te: 'దుబాయ్', hi: 'दुबई' },
      'Riyadh': { te: 'రియాద్', hi: 'रियाद' },
      'Doha': { te: 'దోహా', hi: 'दोहा' },
      'Singapore': { te: 'సింగపూర్', hi: 'सिंगापुर' },
      'Tokyo': { te: 'టోక్యో', hi: 'टोक्यो' },
      'Seoul': { te: 'సియోల్', hi: 'सियोल' },
      'Paris': { te: 'పారిస్', hi: 'पेरिस' },
      'Frankfurt': { te: 'ఫ్రాంక్‌ఫర్ట్', hi: 'फ्रैंकफर्ट' },
      'Zurich': { te: 'జ్యూరిచ్', hi: 'ज्यूरिख' },
      'Chicago': { te: 'షికాగో', hi: 'शिकागो' },
      'Dallas': { te: 'డల్లాస్', hi: 'डलास' },
      'San Francisco': { te: 'శాన్ ఫ్రాన్సిస్కో', hi: 'सैन फ्रांसिस्को' },
      'Toronto': { te: 'టొరంటో', hi: 'टोरंटो' },
      'Sydney': { te: 'సిడ్నీ', hi: 'सिडनी' },
      'Melbourne': { te: 'మెల్‌బోర్న్', hi: 'मेलबर्न' },
            'Abu Dhabi': { te: 'అబుదాబి', hi: 'अबू धाबी' },
      'Kuwait City': { te: 'కువైట్ సిటీ', hi: 'कुवैत सिटी' },
      'Muscat': { te: 'మస్కట్', hi: 'मस्कट' },
      'Manama': { te: 'మనామా', hi: 'मनामा' },
      'Kuala Lumpur': { te: 'కౌలాలంపూర్', hi: 'कुआलालंपुर' },
      'Bangkok': { te: 'బ్యాంకాక్', hi: 'बैंकॉक' },
      'Hong Kong': { te: 'హాంకాంగ్', hi: 'हांगकांग' },
      'Shanghai': { te: 'షాంఘై', hi: 'शंघाई' },
      'Perth': { te: 'పెర్త్', hi: 'पर्थ' },
      'Auckland': { te: 'ఆక్లాండ్', hi: 'ऑकलैंड' },
      'Berlin': { te: 'బెర్లిన్', hi: 'बर्लिन' },
      'Amsterdam': { te: 'ఆమ్‌స్టర్‌డ్యామ్', hi: 'एम्स्टर्डम' },
      'Dublin': { te: 'డబ్లిన్', hi: 'डबलिन' },
      'Los Angeles': { te: 'లాస్ ఏంజిల్స్', hi: 'लॉस एंजिल्स' },
      'Seattle': { te: 'సియాటెల్', hi: 'सिएटल' },
      'Houston': { te: 'హ్యూస్టన్', hi: 'ह्यूस्टन' },
      'Boston': { te: 'బోస్టన్', hi: 'बोस्टन' },
      'Vancouver': { te: 'వాంకోవర్', hi: 'वैंकूवर' },
      'My GPS Location': { te: 'నా జీపీఎస్ స్థానం', hi: 'मेरा जीपीएस स्थान' }
    };

    
    function pureScriptText(teVal, hiVal, enVal) {
      if (currentLang === 'te') {
        return (teVal || '').replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim();
      }
      if (false) {
        return (hiVal || teVal || '').replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim();
      }
      return enVal || teVal || '';
    }

    function localizePlaceName(rawName) {
      if (!rawName) return '';
      if (currentLang === 'en') return rawName;
      if (PLACE_NAMES_I18N[rawName] && PLACE_NAMES_I18N[rawName][currentLang]) {
        return PLACE_NAMES_I18N[rawName][currentLang];
      }
      // Translate comma-separated segments if matched
      const parts = rawName.split(',').map(s => s.trim());
      if (parts.length > 1) {
        const mapped = parts.map(p => (PLACE_NAMES_I18N[p] && PLACE_NAMES_I18N[p][currentLang]) ? PLACE_NAMES_I18N[p][currentLang] : p);
        return mapped.join(', ');
      }
      return rawName;
    }

    
    
    const TE_PHRASE_MAP = [
      // Home Dashboard (#tab-home)
      ['World Clock • Panchangam • Jyothishyam • Sacred Temples', 'ప్రపంచ గడియారం • పంచాంగం • జ్యోతిష్యం • క్షేత్ర దర్శిని'],
      ['Loading live Tithi & Nakshatram...', 'ప్రస్తుత తిథి & నక్షత్రం లోడ్ అవుతోంది...'],
      ['Loading forecast for selected location...', 'ఎంచుకున్న ప్రదేశానికి వాతావరణ సమాచారం లోడ్ అవుతోంది...'],
      ["Loading today's Tithi, Nakshatram, Yoga & Karana...", 'నేటి తిథి, నక్షత్రం, యోగం & కరణం లోడ్ అవుతోంది...'],
      ['Personal Calendar • Vratams & Reminders', 'వ్యక్తిగత క్యాలెండర్ • వ్రతాలు & రిమైండర్లు'],
      ['Sacred Features & Discovery', 'పవిత్ర విభాగాలు & అన్వేషణ'],
      ['Rashi Phalalu, Jathakam & Kundali', 'రాశి ఫలాలు, జాతకం & కుండలి'],
      ['Darshan timings & routes nearby', 'సమీప ఆలయ దర్శన సమయాలు & మార్గాలు'],
      ['Vedic Sun &', 'వేద సూర్య &'],
      ['Moon Transit Arc', 'చంద్ర గమన పథం'],
      ['View Full Panchangam', 'పూర్తి పంచాంగం చూడండి'],
      ["Today's Panchangam", 'నేటి పంచాంగం'],
      ['Daily finance & vehicle logs', 'రోజువారీ ఆర్థిక & వాహన లాగ్‌లు'],
      ['Tracker Tools', 'ట్రాకర్ సాధనాలు'],
      ['Open Tools →', 'సాధనాలు తెరవండి →'],
      ['+ Expense / Income →', '+ ఖర్చు / ఆదాయం →'],
      ['+ Save Fuel Log →', '+ ఇంధన లాగ్ సేవ్ →'],
      ['Events & Festivals', 'కార్యక్రమాలు & పండుగలు'],
      ['Sacred Temples', 'పవిత్ర ఆలయాలు'],
      ['Money Tracker', 'ఆర్థిక ట్రాకర్'],
      ['Fuel Tracker', 'ఇంధన ట్రాకర్'],
      ['Live Weather', 'ప్రత్యక్ష వాతావరణం'],
      ['Avg Mileage:', 'సగటు మైలేజ్:'],
      ['Latest Fill:', 'చివరి నింపు:'],
      ['Tap to refresh weather', 'వాతావరణం రిఫ్రెష్ చేయడానికి నొక్కండి'],
      ['Scooty & Bike logs', 'స్కూటీ & బైక్ లాగ్‌లు'],
      ['Tap to add first fill', 'మొదటి ఇంధన లాగ్ జోడించడానికి నొక్కండి'],
      ['Madhyahna', 'మధ్యాహ్నం'],
      ['Humidity:', 'తేమ:'],
      ['Wind:', 'గాలి:'],
      ['Namaste', 'నమస్తే'],

      // Open-Meteo Environment, Elevation, AQI & 7-Day Hub
      ['ENVIRONMENT • ALTITUDE • AQI', 'వాతావరణం • ఎత్తు • వాయు నాణ్యత'],
      ['7-DAY FORECAST & RAIN', '7-రోజుల వాతావరణం & వర్ష సూచన'],
      ['AIR QUALITY & DUST', 'వాయు నాణ్యత & ధూళి'],
      ['Active location', 'ప్రస్తుత ప్రదేశం'],
      ['Feels Like', 'అనిపించే ఉష్ణోగ్రత'],
      ['Wind & Gusts', 'గాలి & వీచు వేగం'],
      ['Daylight / Sun', 'పగటి వెలుగు / సూర్యుడు'],
      ['Copernicus DEM', 'కోపర్నికస్ DEM'],
      ['UV Index', 'UV సూచిక'],
      ['Solar peak', 'సూర్య గరిష్టం'],
      ['Humidity', 'తేమ'],
      ['Elevation', 'ఎత్తు'],
      ['Pressure', 'వాయు పీడనం'],
      ['Visibility', 'దృశ్యమానత'],
      ['Cached 15m', '15 నిమి. క్యాష్'],
      ['Free non-commercial tier', 'ఉచిత నాన్-కమర్షియల్ ప్లాన్'],
      ['Loading…', 'లోడ్ అవుతోంది…'],
      ['Loading...', 'లోడ్ అవుతోంది...'],

      // Money, Balances, Debts, Visual Analytics & Fuel Tracker (#tab-money)
      ['Money & Mobility Ledger', 'ఆర్థిక & వాహన ఖాతా'],
      ['Bank & Cash balance • Debts • Access 125 fuel', 'బ్యాంక్ & నగదు నిల్వ • అప్పులు • ఇంధన లాగ్'],
      ['Set Current Balance (Auto-Adjusts Offset)', 'ప్రస్తుత నిల్వను సెట్ చేయండి (స్వయంగా సరిచేయబడుతుంది)'],
      ['Opening offset auto-calculated', 'ప్రారంభ తేడా స్వయంగా లెక్కించబడుతుంది'],
      ['Directly reflected in your Current Balance & Net Position', 'మీ ప్రస్తుత నిల్వ & నికర స్థితిలో నేరుగా ప్రతిబింబిస్తుంది'],
      ['Mini-tab per entry type • Bars, trend graph & 28-day heat map', 'రకం వారీగా మినీ-ట్యాబ్ • బార్స్, ట్రెండ్ గ్రాఫ్ & 28-రోజుల హీట్‌మ్యాప్'],
      ['Select bike/scooty company & model for reference mileage', 'రిఫరెన్స్ మైలేజ్ కోసం బైక్/స్కూటీ కంపెనీ & మోడల్ ఎంచుకోండి'],
      ['No fuel logs saved yet. Add a fill-up above to start tracking.', 'ఇంకా ఇంధన లాగ్‌లు సేవ్ చేయలేదు. ట్రాకింగ్ ప్రారంభించడానికి పైన జోడించండి.'],
      ['No entries found for the selected type.', 'ఎంచుకున్న రకానికి ఎంట్రీలు లేవు.'],
      ['No transactions in this period.', 'ఈ కాలంలో లావాదేవీలు లేవు.'],
      ['No debts given yet.', 'ఇంకా ఇచ్చిన అప్పులు లేవు.'],
      ['No payable debts yet.', 'ఇంకా చెల్లించాల్సిన అప్పులు లేవు.'],
      ['No 14-day activity yet', 'గత 14 రోజుల్లో కార్యకలాపాలు లేవు'],
      ['No entries in the last 14 days', 'గత 14 రోజుల్లో ఎంట్రీలు లేవు'],
      ['Tap any point to see date & amount', 'తేదీ & మొత్తం చూడడానికి ఏదైనా బిందువును నొక్కండి'],
      ['Activity Heat Map (28 Days)', 'కార్యకలాప హీట్‌మ్యాప్ (28 రోజులు)'],
      ['Trend Graph (Last 14 Days)', 'ట్రెండ్ గ్రాఫ్ (గత 14 రోజులు)'],
      ['Category Bars', 'వర్గాల వారీ బార్స్'],
      ['Visual Analytics & Heat Map', 'విజువల్ అనలిటిక్స్ & హీట్‌మ్యాప్'],
      ['Recent Entries (By Type)', 'ఇటీవలి ఎంట్రీలు (రకం వారీగా)'],
      ['1. Debt I Gave (To Receive)', '1. నేను ఇచ్చిన అప్పులు (రావాల్సినవి)'],
      ['2. Debt I Should Pay (Payable)', '2. నేను చెల్లించాల్సిన అప్పులు (చెల్లించాల్సినవి)'],
      ['Needs • Wants • Card • Fuel • Debt • SIP', 'అవసరాలు • కోరికలు • కార్డ్ • ఇంధనం • అప్పు • SIP'],
      ['Debts (Given & To Pay)', 'అప్పులు (ఇచ్చినవి & చెల్లించాల్సినవి)'],
      ['Given (To Receive)', 'ఇచ్చినవి (రావాల్సినవి)'],
      ['To Pay (Payable)', 'చెల్లించాల్సినవి (అప్పు)'],
      ['Date Given / Taken', 'ఇచ్చిన / తీసుకున్న తేదీ'],
      ['Account (Bank / Cash)', 'ఖాతా (బ్యాంక్ / నగదు)'],
      ['+ Save Debt Record', '+ అప్పు రికార్డు సేవ్ చేయండి'],
      ['Quick Entry (Paise-Exact)', 'త్వరిత ఎంట్రీ (ఖచ్చితమైన పైసలు)'],
      ['Edit Money Transaction', 'ఆర్థిక లావాదేవీ సవరించండి'],
      ['Edit Fuel Transaction', 'ఇంధన లావాదేవీ సవరించండి'],
      ['Save Fuel Transaction', 'ఇంధన లావాదేవీ సేవ్ చేయండి'],
      ['Full tank (auto-cut)', 'ఫుల్ ట్యాంక్ (ఆటో-కట్)'],
      ['Vehicle Mileage Tracker', 'వాహన మైలేజ్ ట్రాకర్'],
      ['Hyderabad Daily Fuel Rates', 'హైదరాబాద్ రోజువారీ ఇంధన ధరలు'],
      ['Hyderabad Retail (6 AM IST)', 'హైదరాబాద్ రిటైల్ (ఉ. 6 IST)'],
      ['Fuel Log History', 'ఇంధన లాగ్ చరిత్ర'],
      ['Save Balances', 'నిల్వలు సేవ్ చేయండి'],
      ['Save Changes', 'మార్పులు సేవ్ చేయండి'],
      ['Reset Logs', 'లాగ్‌లు రీసెట్'],
      ['Edit Rate', 'ధర సవరించు'],
      ['Edit Bank', 'బ్యాంక్ సవరించు'],
      ['Edit Cash', 'నగదు సవరించు'],
      ['Current Balance', 'ప్రస్తుత నిల్వ'],
      ['Bank Accounts (₹)', 'బ్యాంక్ ఖాతాలు (₹)'],
      ['Physical Cash (₹)', 'నగదు (₹)'],
      ['Bank Accounts', 'బ్యాంక్ ఖాతాలు'],
      ['Physical Cash', 'నగదు'],
      ['Bank + Cash', 'బ్యాంక్ + నగదు'],
      ['Net Position', 'నికర స్థితి'],
      ['(Excl. Inv., −CC)', '(పెట్టుబడులు మినహా, −CC)'],
      ['(Incl. Inv., −CC)', '(పెట్టుబడులతో కలిపి, −CC)'],
      ['Previous Balance', 'మునుపటి నిల్వ'],
      ['Total Income', 'మొత్తం ఆదాయం'],
      ['Total Expense', 'మొత్తం ఖర్చు'],
      ['All Transactions', 'అన్ని లావాదేవీలు'],
      ['This Week', 'ఈ వారం'],
      ['Latest km/L', 'తాజా km/L'],
      ['Rolling Avg', 'సగటు km/L'],
      ['Cost / km', 'ఖర్చు / km'],
      ['Full-tank exact', 'ఫుల్-ట్యాంక్ ఖచ్చితం'],
      ['Est. (partial)', 'అంచనా (పాక్షికం)'],
      ['Partial top-up', 'పాక్షిక నింపు'],
      ['Full tank', 'ఫుల్ ట్యాంక్'],
      ['1. Vehicle Type', '1. వాహన రకం'],
      ['per litre', 'లీటరుకు'],
      ['per kg', 'కిలోకు'],
      ['Mark Received', 'వసూలైందిగా గుర్తించు'],
      ['Mark Paid', 'చెల్లించినట్లు గుర్తించు'],
      ['Description / Title', 'వివరణ / శీర్షిక'],
      ['Odometer (km)', 'ఓడోమీటర్ (km)'],
      ['Amount (₹)', 'మొత్తం (₹)'],
      ['Rate (₹/L)', 'ధర (₹/L)'],
      ['No runs', 'ఇంకా లేవు'],
      ['Low → High', 'తక్కువ → ఎక్కువ'],
      ['Daily', 'రోజువారీ'],
      ['Weekly', 'వారపు'],
      ['Monthly', 'మాస'],
      ['Yearly', 'వార్షిక'],
      ['Income', 'ఆదాయం'],
      ['Expense', 'ఖర్చు'],
      ['Spend', 'ఖర్చు'],
      ['Credit Card', 'క్రెడిట్ కార్డ్'],
      ['Invested', 'పెట్టుబడి'],
      ['Investment', 'పెట్టుబడి'],
      ['Surplus', 'మిగులు'],
      ['Money', 'ఆర్థికం'],
      ['Analytics', 'విశ్లేషణ'],
      ['Fuel', 'ఇంధనం'],
      ['Petrol', 'పెట్రోల్'],
      ['Diesel', 'డీజిల్'],

      // Background Push Alert Box & Personal Events Modal
      ['Tap to receive event reminders even when phone is sleeping.', 'ఫోన్ స్లీప్‌లో ఉన్నా కార్యక్రమాల రిమైండర్లు పొందడానికి నొక్కండి.'],
      ['Enable Background Alerts', 'బ్యాక్‌గ్రౌండ్ అలర్ట్‌లను ప్రారంభించండి'],
      ['Manage birthdays, anniversaries & reminders', 'పుట్టినరోజులు, వార్షికోత్సవాలు & రిమైండర్లను నిర్వహించండి'],
      ['Select signed-in user...', 'సైన్ ఇన్ అయిన వినియోగదారుని ఎంచుకోండి...'],
      ['Personal Events', 'వ్యక్తిగత కార్యక్రమాలు'],
      ['Edit Personal Event', 'వ్యక్తిగత కార్యక్రమాన్ని సవరించండి'],
      ['Name / Event', 'పేరు / కార్యక్రమం'],
      ['+ Add Event', '+ కార్యక్రమం జోడించు'],
      ['Daily Notifications', 'రోజువారీ నోటిఫికేషన్లు'],
      ['Notes', 'గమనికలు'],
      ['← Home', '← హోమ్'],

      // Admin 2.0 Hub, INR Cost Estimator & Push Controls
      ['Admin 2.0 • Telemetry & Visuals', 'అడ్మిన్ 2.0 • టెలిమెట్రీ & విజువల్స్'],
      ['Live SW cache, trend sparklines & tab engagement', 'లైవ్ SW క్యాష్, ట్రెండ్ స్పార్క్‌లైన్లు & ట్యాబ్ వినియోగం'],
      ['Estimates use client telemetry + free-tier buffers. Verify actual invoices in Cloud Billing.', 'అంచనాలు క్లయింట్ టెలిమెట్రీపై ఆధారపడి ఉంటాయి. అసలు బిల్లులను క్లౌడ్ బిల్లింగ్‌లో చూడండి.'],
      ['Delivers a system notification to all signed-in devices when active or resumed.', 'సైన్ ఇన్ అయిన అన్ని పరికరాలకు సిస్టమ్ నోటిఫికేషన్ పంపుతుంది.'],
      ['Domain / Hosting Add-on (₹/mo)', 'డొమైన్ / హోస్టింగ్ అదనపు ఖర్చు (₹/నెల)'],
      ['External Paid APIs (₹/mo)', 'బాహ్య పెయిడ్ APIలు (₹/నెల)'],
      ['PUSH NOTIFICATION TO ALL DEVICES', 'అన్ని పరికరాలకు పుష్ నోటిఫికేషన్'],
      ['EXPORT SELECTED EVENTS TO USER', 'ఎంచుకున్న కార్యక్రమాలను వినియోగదారుకు పంపండి'],
      ['Export Selected Events', 'ఎంచుకున్న కార్యక్రమాలను పంపు'],
      ['USERS & GUESTS ACTIVITY', 'వినియోగదారులు & అతిథుల కార్యకలాపాలు'],
      ['Within Free Tier', 'ఉచిత పరిమితిలోనే'],
      ['₹ INR COST & RUNWAY', '₹ INR ఖర్చు & అంచనా'],
      ['Cache & Source Mix', 'క్యాష్ & సోర్స్ మిక్స్'],
      ['Tab Engagement Funnel', 'ట్యాబ్ వినియోగ ఫన్నెల్'],
      ['Activity Heatmap', 'కార్యకలాప హీట్‌మ్యాప్'],
      ['4 blocks × Sun–Sat', '4 భాగాలు × ఆది–శని'],
      ['Test only (my UID)', 'టెస్ట్ మాత్రమే (నా UID)'],
      ['Send Push', 'పుష్ పంపు'],
      ['Test Self', 'నాకు టెస్ట్'],
      ['Import JSON', 'JSON దిగుమతి'],
      ['Sync Lists', 'జాబితాలు సింక్'],
      ['Proj. / Month', 'నెల అంచనా'],
      ['Est. Today', 'నేటి అంచనా'],
      ['Headroom', 'మిగిలిన సామర్థ్యం'],
      ['Cache Hit', 'క్యాష్ హిట్'],
      ['Meteo', 'మెటియో'],
      ['Cities', 'నగరాలు'],
      ['Ready', 'సిద్ధం'],
      ['High', 'ఎక్కువ'],
      ['Low', 'తక్కువ'],

      // Common App Brand & Top Bar
      ['PanchTattva — World Clock, Panchangam, Jyothishyam & Temples', 'పంచతత్వ — ప్రపంచ గడియారం, పంచాంగం, జ్యోతిష్యం & ఆలయాలు'],
      ['PanchTattva Menu', 'పంచతత్వ మెనూ'],
      ['PanchTattva', 'పంచతత్వ'],
      ['Mantras & Quick Tools', 'మంత్రాలు & త్వరిత సాధనాలు'],
      ['New Update Available', 'కొత్త అప్‌డేట్ అందుబాటులో ఉంది'],
      ['Refresh', 'రిఫ్రెష్'],
      ['Sign In', 'సైన్ ఇన్'],
      ['Sign Out', 'సైన్ అవుట్'],
      ['Install', 'ఇన్‌స్టాల్'],

      // Welcome Gate Modal
      ['WELCOME TO PANCHTATTVA', 'పంచతత్వకు స్వాగతం'],
      ['Sign in with Gmail for Full Experience', 'పూర్తి అనుభవం కోసం జీమెయిల్‌తో సైన్ ఇన్ చేయండి'],
      ['Unlock the real usage of PanchTattva with your Gmail account—sync your private', 'మీ జీమెయిల్ ఖాతాతో సైన్ ఇన్ చేసి మీ వ్యక్తిగత'],
      ['Kundali profiles', 'కుండలి ప్రొఫైల్స్'],
      ['Birthdays & Personal Events calendar', 'పుట్టినరోజులు & వ్యక్తిగత కార్యక్రమాల క్యాలెండర్'],
      [', and receive', ', మరియు'],
      ['push notifications', 'నోటిఫికేషన్లు'],
      ['for daily Panchangam, festivals, Rahu Kalam & Muhurtham timings.', 'రోజువారీ పంచాంగం, పండుగలు, రాహుకాలం & ముహూర్త సమయాలను పొందండి.'],
      ['Private cloud backup per user across phone & desktop', 'ఫోన్ & డెస్క్‌టాప్‌లలో ప్రతి వినియోగదారుకు సురక్షిత క్లౌడ్ బ్యాకప్'],
      ['Dedicated Birthdays & Personal Events calendar in Menu', 'మెనూలో ప్రత్యేక పుట్టినరోజులు & వ్యక్తిగత కార్యక్రమాల క్యాలెండర్'],
      ['Push alerts for Panchangam, festivals & auspicious timings', 'పంచాంగం, పండుగలు & శుభ సమయాల హెచ్చరికలు'],
      ['Sign in with Gmail (Recommended)', 'జీమెయిల్‌తో సైన్ ఇన్ చేయండి (సిఫార్సు)'],
      ['Continue with Guest (Local Only)', 'అతిథిగా కొనసాగండి (లోకల్ మాత్రమే)'],

      // Navigation Drawer & Menu Headers
      ['Guest Mode (Local Only)', 'అతిథి మోడ్ (లోకల్ మాత్రమే)'],
      ['Sign in with Google to sync your private Kundali & Events', 'మీ వ్యక్తిగత కుండలి & కార్యక్రమాలను సింక్ చేయడానికి గూగుల్‌తో సైన్ ఇన్ చేయండి'],
      ['Sign in with Gmail for cloud sync & push alerts', 'క్లౌడ్ సింక్ & అలర్ట్‌ల కోసం జీమెయిల్‌తో సైన్ ఇన్ చేయండి'],
      ['Synced with Firebase Cloud', 'ఫైర్‌బేస్ క్లౌడ్‌తో సింక్ చేయబడింది'],
      ['Sign in with Google', 'గూగుల్‌తో సైన్ ఇన్ చేయండి'],
      ['Sign in with Gmail', 'జీమెయిల్‌తో సైన్ ఇన్ చేయండి'],
      ['CLOUD SYNC', 'క్లౌడ్ సింక్'],
      ['LOCAL', 'లోకల్'],
      ['DEVOTIONAL & SACRED TEXTS', 'భక్తి & స్తోత్ర గ్రంథాలు'],
      ['Devotional & Sacred Texts', 'భక్తి & స్తోత్ర గ్రంథాలు'],
      ['Admin Telemetry & Ops', 'అడ్మిన్ టెలిమెట్రీ & నిర్వహణ'],
      ['ADMIN', 'అడ్మిన్'],
      ['My Birthdays & Personal Events', 'నా పుట్టినరోజులు & వ్యక్తిగత కార్యక్రమాలు'],
      ['CALENDAR', 'క్యాలెండర్'],
      ['Mantras, Slokas & Harathi', 'మంత్రాలు, శ్లోకాలు & హారతి'],
      ['QUICK SHORTCUTS', 'త్వరిత విభాగాలు'],
      ['Quick Shortcuts', 'త్వరిత విభాగాలు'],
      ['World Clock & Sun/Moon Arc', 'ప్రపంచ గడియారం & సూర్యచంద్ర గమనం'],
      ["Today's Panchangam & Rahu Kalam", 'నేటి పంచాంగం & రాహు కాలం'],
      ['Sacred Temples & Yatra Planner', 'పవిత్ర ఆలయాలు & యాత్ర ప్రణాళిక'],
      ['50-Year Festivals & Moon Phase', '50-సంవత్సరాల పండుగలు & చంద్ర దశ'],
      ['Janma Kundali & Dasha', 'జన్మ కుండలి & మహాదశ'],
      ['App Settings & Preferences', 'యాప్ సెట్టింగ్స్ & ప్రాధాన్యతలు'],
      ['About App & How It Works', 'యాప్ గురించి & పనిచేసే విధానం'],
      ['© PanchTattva • By Vinod', '© పంచతత్వ • వినోద్'],

      // Clock Tab (#tab-clock)
      ['SOLAR & LUNAR OBSERVATORY', 'సూర్య చంద్ర వేధశాల'],
      ['NIGHT & LUNAR ARC TRACKER', 'రాత్రి & చంద్ర గమన పథం'],
      ['Nightfall', 'సూర్యాస్తమయం / రాత్రి'],
      ['Night Span', 'రాత్రి వ్యవధి'],
      ['Next Dawn', 'తదుపరి ఉదయం'],
      ['Night Window', 'రాత్రి సమయం'],
      ['Daylight (Sun Arc)', 'పగటి వెలుగు (సూర్య గమనం)'],
      ['GOLDEN HOUR & TWILIGHT WINDOWS', 'గోల్డెన్ అవర్ & సంధ్యా సమయాలు'],
      ['Morning Golden Hour', 'ఉదయ గోల్డెన్ అవర్'],
      ['Evening Golden Hour', 'సాయంత్ర గోల్డెన్ అవర్'],
      ['Dawn Blue Hour', 'ఉషః బ్లూ అవర్'],
      ['Dusk Blue Hour', 'సంధ్యా బ్లూ అవర్'],
      ['Syncing telemetry...', 'సమాచారం సింక్ అవుతోంది...'],
      ['Online • Ready', 'ఆన్‌లైన్ • సిద్ధంగా ఉంది'],
      ['Offline • Local Ephemeris', 'ఆఫ్‌లైన్ • స్థానిక గణితం'],
      ['Offline/Blocked • Diurnal Est.', 'ఆఫ్‌లైన్ • అంచనా ఉష్ణోగ్రత'],
      ['SUN & MOON CELESTIAL TELEMETRY', 'సూర్య & చంద్ర ఖగోళ వివరాలు'],
      ['Panchangam Milestones', 'పంచాంగ విశేషాలు'],
      ['Upcoming Milestones', 'రాబోయే విశేషాలు'],
      ['Upcoming Festival', 'రాబోయే పండుగ'],
      ['Next Pournami (Full Moon)', 'తదుపరి పౌర్ణమి'],
      ['Next Amavasya (New Moon)', 'తదుపరి అమావాస్య'],
      ['LIVE WORLD TIMEZONE OVERLAP', 'ప్రపంచ సమయ మండలాల సమన్వయం'],
      ['Day / Night Call Window', 'పగలు / రాత్రి సమయం'],
      ['Day/Call Window', 'పగటి సమయం'],
      ['Global Timezones', 'ప్రపంచ సమయ మండలాలు'],
      ['Select Indian City...', 'భారతీయ నగరాన్ని ఎంచుకోండి...'],
      ['+ Add World City (All Zones)', '+ ప్రపంచ నగరాన్ని చేర్చండి'],

      // Panchangam Tab (#tab-panchangam)
      ['Sri Parabhava Nama Samvatsaram', 'శ్రీ పరాభవ నామ సంవత్సరం'],
      ['Chitrapaksha (Lahiri) • Amanta', 'చిత్రపక్ష (లహిరి) • అమాంతం'],
      ['Sampradaya', 'సంప్రదాయం'],
      ['Lunar Month', 'చాంద్రమాసం'],
      ['Ayanamsha', 'అయనాంశం'],
      ['Smarta (Advaita)', 'స్మార్త (అద్వైత)'],
      ['Sri Vaishnava', 'శ్రీ వైష్ణవ'],
      ['Amanta (TS/AP)', 'అమాంతం (తెలుగు)'],
      ['Purnimanta (North)', 'పూర్ణిమాంతం (ఉత్తర)'],
      ['Lahiri (Drik)', 'లహిరి (దృక్)'],
      ['Surya Siddhanta', 'సూర్య సిద్ధాంతం'],
      ['Share daily Panchangam & Rahu Kalam as image', 'నేటి పంచాంగం & రాహుకాలం చిత్రాన్ని షేర్ చేయండి'],
      ['Share Panchangam Card', 'పంచాంగం కార్డు షేర్ చేయండి'],
      ['Kala Vibhagam (Auspicious & Rahu Kalam)', 'కాల విభాగం (శుభ & రాహు కాలం)'],
      ['TELUGU SHASTRA MUHURTHA NIRNAYAM', 'తెలుగు శాస్త్ర ముహూర్త నిర్ణయం'],
      ['Ritual & Event Suitability & Time Windows', 'ముహూర్త & శుభకార్య అనుకూలత & సమయాలు'],
      ['Ritual & Event Suitability', 'ముహూర్త & శుభకార్య అనుకూలత'],
      ['Quick Tarabalam (Janma Nakshatra)', 'జన్మ తారాబలం'],
      ['Checking...', 'పరిశీలిస్తోంది...'],

      // Jyothishyam Tab (#tab-jyothishyam)
      ['BRIHAT PARASHARA HORA SHASTRA • JANMA KUNDALI', 'బృహత్ పరాశర హోరా శాస్త్రం • జన్మ కుండలి'],
      ['Janma Kundali, Rashi Chart & Personality', 'జన్మ కుండలి, రాశి చక్రం & స్వభావ విశ్లేషణ'],
      ['Enter Date, Time & Place of Birth for Lagna Kundali Chart, Navagraha Sthiti, Janma Rashi, Nakshatra Pada, Gana, Yoni, Nadi & Detailed Nature Analysis.', 'జన్మ తేదీ, సమయం మరియు స్థలం నమోదు చేసి లగ్న కుండలి, గ్రహ స్థితి, రాశి, నక్షత్ర పాదం, గణం, యోని, నాడి మరియు వ్యక్తిత్వ వివరాలను తెలుసుకోండి.'],
      ['Full Name', 'పూర్తి పేరు'],
      ['Birth Place', 'జన్మ స్థలం'],
      ['Date of Birth', 'జన్మ తేదీ'],
      ['Time of Birth', 'జన్మ సమయం'],
      ['SAVED FAMILY PROFILES', 'సేవ్ చేసిన కుటుంబ ప్రొఫైల్స్'],
      ['+ Save Current', '+ ప్రస్తుత వివరాలు సేవ్ చేయండి'],
      ['No saved profiles yet — enter details above and tap + Save Current.', 'ఇంకా ప్రొఫైల్స్ సేవ్ చేయలేదు — పైన వివరాలు నమోదు చేసి + సేవ్ నొక్కండి.'],
      ['Sign in with Google or tap + Save Current to save private profiles.', 'వ్యక్తిగత ప్రొఫైల్స్ సేవ్ చేయడానికి గూగుల్‌తో సైన్ ఇన్ చేయండి లేదా + సేవ్ నొక్కండి.'],
      ['Generate Full Janma Kundali, Chart & Personality', 'పూర్తి జన్మ కుండలి, చార్ట్ & వ్యక్తిత్వ ఫలాలు చూడండి'],
      ['GOCHARA PHALITALU • RASHI PHALALU', 'గోచార ఫలితాలు • రాశి ఫలాలు'],
      ['Rashi Phalalu (Daily • Monthly • Quarterly • Yearly)', 'రాశి ఫలాలు (రోజువారీ • మాస • త్రైమాసిక • వార్షిక)'],
      ['Vivaha Pontana (36 Gunas Ashtakoota)', 'వివాహ పొంతన (36 గుణాల అష్టకూటమి)'],
      ['Partner Date of Birth', 'భాగస్వామి జన్మ తేదీ'],
      ['Check Compatibility', 'పొంతన పరిశీలించండి'],
      ['RASHI KUNDALI', 'రాశి కుండలి'],
      ['Surya Siddhanta Ayanamsha', 'సూర్య సిద్ధాంత అయనాంశం'],

      // Temples Tab & Modal (#tab-temples, #templeModal)
      ['KSHETRA DARSHINI • TEMPLE DIRECTORY', 'క్షేత్ర దర్శిని • దేవాలయాల సూచిక'],
      ['Sacred Temples of India', 'భారతీయ పవిత్ర ఆలయాలు'],
      ['Live GPS', 'లైవ్ జీపీఎస్'],
      ['Use GPS', 'జీపీఎస్ వాడండి'],
      ['All 4 Hyd Terminals', 'అన్ని 4 హైదరాబాద్ టెర్మినల్స్'],
      ['Secunderabad Jn (SC)', 'సికింద్రాబాద్ జంక్షన్ (SC)'],
      ['Hyderabad Deccan (HYB)', 'హైదరాబాద్ దక్కన్ (HYB)'],
      ['Kacheguda (KCG)', 'కాచిగూడ (KCG)'],
      ['Charlapalli Terminal (CHZ)', 'చర్లపల్లి టెర్మినల్ (CHZ)'],
      ['All States', 'అన్ని రాష్ట్రాలు'],
      ['All Districts', 'అన్ని జిల్లాలు'],
      ['All Mandals', 'అన్ని మండలాలు'],
      ['All Tiers', 'అన్ని ఆలయాలు'],
      ['Tier 1 (National)', 'స్థాయి 1 (ప్రముఖ క్షేత్రాలు)'],
      ['Tier 2 (Regional)', 'స్థాయి 2 (ప్రాంతీయ క్షేత్రాలు)'],
      ['Tier 3 (Heritage Gems)', 'స్థాయి 3 (చారిత్రక ఆలయాలు)'],
      ['Tier 3 (Local)', 'స్థాయి 3 (స్థానిక ఆలయాలు)'],
      ['Showing temples', 'ఆలయాలు చూపబడుతున్నాయి'],
      ['MULTI-TEMPLE YATRA PLANNER', 'బహుళ ఆలయ యాత్ర ప్రణాళిక'],
      ['Build Your Pilgrimage Route & Darshan Checklist', 'మీ తీర్థయాత్ర మార్గం & దర్శన జాబితాను రూపొందించండి'],
      ['Tap "+ Add to Yatra" on any temple card below to compute multi-stop route distance and Google Maps multi-stop navigation.', 'బహుళ ఆలయ యాత్ర మార్గం మరియు గూగుల్ మ్యాప్స్ నావిగేషన్ కోసం కింది ఆలయ కార్డులపై "+ యాత్ర" నొక్కండి.'],
      ['Open Multi-Stop Route ↗', 'బహుళ ఆలయ మార్గం తెరవండి ↗'],
      ['TEMPLE SUB-TAB • TRANSPARENT VIEW', 'ఆలయ పూర్తి వివరాలు'],
      ['Back to List', 'జాబితాకు తిరిగి వెళ్ళండి'],
      ['Darshan Guide ➔', 'దర్శన మార్గదర్శి ➔'],
      ['Darshan Timings:', 'దర్శన సమయాలు:'],
      ['Best Time to Visit:', 'దర్శనానికి ఉత్తమ సమయం:'],
      ['Best Time:', 'ఉత్తమ సమయం:'],
      ['Darshan & Dress-Code Tip:', 'దర్శనం & వస్త్రధారణ సూచన:'],
      ['Presiding Deity:', 'మూలవిరాట్ / దైవం:'],
      ['Temple History & Sthala Puranam', 'ఆలయ చరిత్ర & స్థల పురాణం'],
      ['History & Info', 'ఆలయ చరిత్ర & వివరాలు'],
      ['State RTC / AbhiBus', 'ఆర్టీసీ / అభిబస్ వివరాలు'],
      ['Road Map', 'రోడ్డు మార్గం'],
      ['Exact Gate Route ↗', 'ఆలయ ద్వారం మార్గం ↗'],
      ['Fix Gate Pin', 'ద్వారం పిన్ సరిచేయండి'],
      ['Pilgrim How-To-Reach Guide', 'యాత్రికుల ప్రయాణ మార్గదర్శి'],
      ['Suburban / MMTS Local Train', 'సబర్బన్ / MMTS లోకల్ రైలు'],
      ['Metro Rail / Rapid Transit', 'మెట్రో రైలు'],
      ['City Bus Services', 'సిటీ బస్సు సేవలు'],
      ['Auto / Ola / Uber / Rapido', 'ఆటో / ఓలా / ఉబర్ / రాపిడో'],
      ['Nearby Places', 'సమీప దర్శనీయ స్థలాలు'],
      ['Nearby:', 'సమీప ప్రదేశాలు:'],
      ['PRECISION TRAIN & CONFIRMTKT SEARCH', 'రైళ్లు & కన్ఫర్మ్‌టికెట్ శోధన'],
      ['Book on ConfirmTkt', 'కన్ఫర్మ్‌టికెట్‌లో బుక్ చేయండి'],
      ['Offline Timetable', 'ఆఫ్‌లైన్ రైలు సమయాలు'],
      ['Live API', 'లైవ్ సమాచారం'],
      ['All Operators', 'అన్ని బస్సు సర్వీసులు'],
      ['Any Time', 'ఏ సమయమైనా'],
      ['Show All Days', 'అన్ని రోజులు చూపండి'],
      ['Sort: Arrival', 'క్రమం: చేరుకునే సమయం'],
      ['Sort: Departure', 'క్రమం: బయలుదేరే సమయం'],
      ['Sort: Fastest', 'క్రమం: తక్కువ సమయం'],

      // Festivals Tab (#tab-festivals)
      ['Tap any date below to inspect its complete Panchangam, Festivals & Puranic Story', 'ఏదైనా తేదీని తాకి ఆ రోజు పూర్తి పంచాంగం, పండుగ & పురాణ కథను చదవండి'],
      ['All Days', 'అన్ని రోజులు'],
      ['Festivals', 'పండుగలు'],
      ['Ekadashi', 'ఏకాదశి'],
      ['Pournami', 'పౌర్ణమి'],
      ['Amavasya', 'అమావాస్య'],
      ['Pradosham', 'ప్రదోషం'],
      ['Complete Pandugalu & Vratams (Full Puranic Stories)', 'సంపూర్ణ తెలుగు పండుగలు & వ్రతాలు (పూర్తి పురాణ కథలతో)'],
      ['LUNAR PHASE & 2026–2075 FESTIVAL SEARCH', 'చంద్ర దశ & 2026–2075 పండుగల శోధన'],
      ['Loading lunar phase...', 'చంద్ర దశ వివరాలు లోడ్ అవుతున్నాయి...'],
      ['50-YEAR PANCHANGAM FESTIVAL ARCHIVE (2026–2075)', '50-సంవత్సరాల పంచాంగ పండుగల పట్టిక (2026–2075)'],
      ['Tap a Year Below to View Accurate Festival Dates', 'ఖచ్చితమైన పండుగ తేదీల కోసం కింది సంవత్సరాన్ని ఎంచుకోండి'],
      ['National Festivals', 'జాతీయ పండుగలు'],
      ['Religious & Vratams', 'ఆధ్యాత్మిక పండుగలు & వ్రతాలు'],
      ['SELECTED DATE PANCHANGAM', 'ఎంచుకున్న తేదీ పంచాంగం'],

      // Personal Events Sub-Tab (#tab-events)
      ['PERSONAL CALENDAR & EVENTS', 'వ్యక్తిగత క్యాలెండర్ & కార్యక్రమాలు'],
      ['My Birthdays & Personal Events Calendar', 'నా పుట్టినరోజులు & వ్యక్తిగత కార్యక్రమాల క్యాలెండర్'],
      ['Cloud Synced', 'క్లౌడ్ సింక్'],
      ['Local Only', 'లోకల్ మాత్రమే'],
      ['Private', 'వ్యక్తిగతం'],
      ['Time (Optional)', 'సమయం (ఐచ్ఛికం)'],
      ['Birthday (Annual)', 'పుట్టినరోజు (వార్షికం)'],
      ['Anniversary (Annual)', 'వివాహ వార్షికోత్సవం (వార్షికం)'],
      ['Personal Vratam / Puja', 'వ్యక్తిగత వ్రతం / పూజ'],
      ['Custom Event', 'ఇతర కార్యక్రమం'],
      ['+ Save to My Personal Calendar', '+ నా వ్యక్తిగత క్యాలెండర్‌లో సేవ్ చేయండి'],
      ['Update Event', 'కార్యక్రమాన్ని అప్‌డేట్ చేయండి'],
      ['Cancel', 'రద్దు చేయండి'],
      ['Personal Vratams & Custom Events', 'వ్యక్తిగత వ్రతాలు & ఇతర కార్యక్రమాలు'],
      ['Birthdays', 'పుట్టినరోజులు'],
      ['Anniversaries', 'వివాహ వార్షికోత్సవాలు'],
      ['Other Events', 'ఇతర కార్యక్రమాలు'],
      ['No birthdays or personal events saved yet. Add your family events above to track age, countdowns, and Janma Nakshatra.', 'ఇంకా పుట్టినరోజులు లేదా వ్యక్తిగత కార్యక్రమాలు సేవ్ చేయలేదు. వయస్సు, కౌంట్‌డౌన్ మరియు జన్మ నక్షత్రం తెలుసుకోవడానికి పైన జోడించండి.'],

      // Settings Sub-Tab (#tab-settings)
      ['APP SETTINGS & PREFERENCES', 'యాప్ సెట్టింగ్స్ & ప్రాధాన్యతలు'],
      ['Customize PanchTattva', 'పంచతత్వ యాప్ అనుకూలీకరణ'],
      ['Home', 'హోమ్'],
      ['Panchangam & Calculation Defaults', 'పంచాంగం & గణిత ప్రాధాన్యతలు'],
      ['Display, Clock & Accessibility', 'డిస్‌ప్లే, గడియారం & సౌలభ్యాలు'],
      ['24-Hour Time Format', '24-గంటల సమయ విధానం'],
      ['Elder Mode (Large Text)', 'పెద్దవారి మోడ్ (పెద్ద అక్షరాలు)'],
      ['Theme & Font Scale', 'థీమ్ & అక్షరాల పరిమాణం'],
      ['Theme', 'థీమ్'],
      ['A+ Font', 'అ+ అక్షరాలు'],
      ['Notifications & Alert Preferences', 'నోటిఫికేషన్లు & హెచ్చరిక ప్రాధాన్యతలు'],
      ['Daily Panchangam & Birthday Alerts', 'రోజువారీ పంచాంగం & పుట్టినరోజు అలర్ట్‌లు'],
      ['Rahu Kalam 10-Min Warning', 'రాహు కాలం 10 నిమిషాల ముందు హెచ్చరిక'],
      ['Abhijit Muhurtham Start Alert', 'అభిజిత్ ముహూర్తం ప్రారంభ హెచ్చరిక'],
      ['Quiet Hours (10:00 PM – 06:00 AM)', 'నిశ్శబ్ద సమయం (రాత్రి 10:00 – ఉదయం 06:00)'],
      ['Performance, Backup & Storage', 'వేగం, బ్యాకప్ & స్టోరేజ్'],
      ['Low-Data / Fast Mode (Skip Live Weather/OSRM)', 'తక్కువ డేటా / వేగవంతమైన మోడ్'],
      ['Export JSON Backup', 'JSON బ్యాకప్ డౌన్‌లోడ్'],
      ['Clear Weather/Route Cache', 'వాతావరణం / మార్గ క్యాష్ తొలగించు'],

      // About Sub-Tab (#tab-about)
      ['APP OVERVIEW & GUIDE', 'యాప్ పరిచయం & మార్గదర్శి'],
      ['About PanchTattva & How It Works', 'పంచతత్వ యాప్ గురించి & పనిచేసే విధానం'],
      ['How the App Works:', 'యాప్ పనిచేసే విధానం:'],
      ['Pick a date or location once—Clock, Panchangam, Temples, and Festivals stay synchronized locally in your browser with offline caching via Service Worker. Sign in with Gmail to sync your private Kundali profiles, Birthdays & Personal Events calendar, and Yatra routes to your private Firebase account.', 'ఒకసారి తేదీ లేదా ప్రదేశాన్ని ఎంచుకుంటే గడియారం, పంచాంగం, ఆలయాలు మరియు పండుగలు ఆఫ్‌లైన్ క్యాష్‌తో సమన్వయం అవుతాయి. జీమెయిల్‌తో సైన్ ఇన్ చేసి మీ వ్యక్తిగత కుండలి ప్రొఫైల్స్, పుట్టినరోజుల క్యాలెండర్ మరియు యాత్ర మార్గాలను క్లౌడ్‌లో భద్రపరుచుకోండి.'],
      ['World Clock & Solar/Lunar Arc', 'ప్రపంచ గడియారం & సూర్య/చంద్ర గమనం'],
      ['Tracks live IST & global timezones, solar/lunar arc progress, golden/blue hours, moon phase illumination, and local weather.', 'భారత & ప్రపంచ సమయ మండలాలు, సూర్య/చంద్ర గమన పథం, గోల్డెన్/బ్లూ అవర్స్, చంద్ర కళలు మరియు స్థానిక వాతావరణ వివరాలను చూపుతుంది.'],
      ['Panchangam & Muhurtham', 'పంచాంగం & ముహూర్త నిర్ణయం'],
      ['Computes Tithi, Nakshatram, Yogam, Karanam, Rahu Kalam, Amrutha Gadiyalu, and ritual suitability across Surya Siddhanta & Lahiri modes.', 'సూర్య సిద్ధాంత & దృక్ గణిత ప్రకారం తిథి, నక్షత్రం, యోగం, కరణం, రాహుకాలం, అమృత ఘడియలు మరియు శుభకార్య అనుకూలతను అందిస్తుంది.'],
      ['Jyothishyam & Kundali', 'జ్యోతిష్యం & జన్మ కుండలి'],
      ['Generates South Indian Rashi charts, 9-planet Gochara transits, Vimshottari Dasha, and Rashi Phalalu with private per-user saved profiles.', 'దక్షిణ భారత రాశి చక్రం, నవగ్రహ గోచార స్థితి, వింశోత్తరి మహాదశ మరియు రాశి ఫలాలను వ్యక్తిగత ప్రొఫైల్స్‌తో అందిస్తుంది.'],
      ['Sacred Temples & Yatra', 'పవిత్ర ఆలయాలు & యాత్ర ప్రణాళిక'],
      ['Filters shrines by state, district, and mandal, computes live OSRM road distances, finds nearest rail stations, and builds multi-stop Yatra routes.', 'రాష్ట్రం, జిల్లా, మండలం వారీగా ఆలయాలు, రోడ్డు దూరాలు, సమీప రైల్వే స్టేషన్లు మరియు బహుళ ఆలయ యాత్ర మార్గాన్ని చూపుతుంది.'],
      ['50-Year Festivals & Personal Calendar', '50-సంవత్సరాల పండుగలు & వ్యక్తిగత క్యాలెండర్'],
      ['Explores 2026–2075 festivals with Puranic stories, plus a separate private Birthdays & Personal Events calendar in the Menu.', '2026–2075 పండుగలు, పురాణ కథలు మరియు మెనూలో ప్రత్యేక పుట్టినరోజులు & వ్యక్తిగత కార్యక్రమాల క్యాలెండర్‌ను అందిస్తుంది.'],

      // Admin Sub-Tab (#tab-admin)
      ['ADMIN OBSERVABILITY & OPS', 'అడ్మిన్ పర్యవేక్షణ & నిర్వహణ'],
      ['App Usage, API Calls & Response Latency', 'యాప్ వినియోగం, API కాల్స్ & ప్రతిస్పందన సమయం'],
      ['Verified Admin:', 'ధృవీకరించబడిన అడ్మిన్:'],
      ['Calls Today', 'నేటి కాల్స్'],
      ['Avg Response', 'సగటు సమయం'],
      ['Feature Actions', 'వినియోగ చర్యలు'],
      ['FREE TIER QUOTA & REMAINING CALLS', 'ఉచిత కోటా & మిగిలిన కాల్స్'],
      ['Spark / Free Plans', 'ఉచిత ప్లాన్‌లు'],
      ["TODAY'S CALLS BY HOUR (LOCAL)", 'నేటి గంటవారీ కాల్స్'],
      ['FIREBASE & CLOUD API LATENCY', 'ఫైర్‌బేస్ & క్లౌడ్ API వేగం'],
      ['Calls • Avg ms • Last ms', 'కాల్స్ • సగటు ms • చివరి ms'],
      ['MOST-USED APP FEATURES', 'ఎక్కువగా ఉపయోగించిన విభాగాలు'],
      ['Reset Counters', 'కౌంటర్లు రీసెట్ చేయండి'],
      ['GLOBAL APP ANNOUNCEMENT (FIREBASE)', 'గ్లోబల్ యాప్ ప్రకటన (ఫైర్‌బేస్)'],
      ['Publish', 'ప్రచురించు'],
      ['Stored at', 'నిల్వ స్థానం'],
      ['Clear Banner', 'ప్రకటన తొలగించు'],
      ['RTDB Usage ↗', 'RTDB వినియోగం ↗'],
      ['Auth Users ↗', 'వినియోగదారులు ↗'],
      ['Cloud APIs ↗', 'క్లౌడ్ APIలు ↗'],

      // Mantras Grantham Sub-Tab (#tab-mantras)
      ['SACRED DEVOTIONAL GRANTHAM', 'పవిత్ర భక్తి స్తోత్ర గ్రంథం'],
      ['Deity Slokas, Keertanas, Stories, Hummings & Harathis', 'దేవతా శ్లోకాలు, కీర్తనలు, పురాణ కథలు, నామ జపం & హారతులు'],
      ['Browse complete devotional texts segregated by Deity and category.', 'దేవతలు మరియు విభాగాల వారీగా సంపూర్ణ భక్తి గ్రంథాలను చదవండి.'],
      ['Slokas & Stotrams', 'శ్లోకాలు & స్తోత్రాలు'],
      ['Songs & Keertanas', 'పాటలు & కీర్తనలు'],
      ['Sacred Stories', 'పవిత్ర కథలు'],
      ['Nama Japa / Hummings', 'నామ జపం / స్మరణ'],
      ['Harathis', 'హారతులు'],

      // Common UI Words & Dates
      ['Selected Location', 'ఎంచుకున్న ప్రదేశం'],
      ['Selected date:', 'ఎంచుకున్న తేదీ:'],
      ['No personal events on this day.', 'ఈ రోజున వ్యక్తిగత కార్యక్రమాలు లేవు.'],
      ['Rashi Lord:', 'రాశ్యాధిపతి:'],
      ['Up to ', 'వరకు: '],
      ['(till morning)', '(ఉదయం వరకు)'],
      ['(till tomorrow morning)', '(రేపు ఉదయం వరకు)'],
      ['(till afternoon)', '(మధ్యాహ్నం వరకు)'],
      ['(till evening)', '(సాయంత్రం వరకు)'],
      ['(till night)', '(రాత్రి వరకు)'],
      ['then ', ' • తదుపరి: '],
      ['Today', 'నేడు'],
      ['Tomorrow', 'రేపు'],
      ['Yesterday', 'నిన్న'],
      ['Clear', 'తొలగించు'],
      ['All', 'అన్నీ'],
      ['Date', 'తేదీ']
    ];

    const TE_WORD_MAP = {
      'PanchTattva': 'పంచతత్వ',
      'Menu': 'మెనూ',
      'Clock': 'గడియారం',
      'Panchangam': 'పంచాంగం',
      'Jyothishyam': 'జ్యోతిష్యం',
      'Temples': 'ఆలయాలు',
      'Festivals': 'పండుగలు',
      'Settings': 'సెట్టింగ్స్',
      'About': 'గురించి',
      'Admin': 'అడ్మిన్',
      'Events': 'కార్యక్రమాలు',
      'Birthdays': 'పుట్టినరోజులు',
      'Anniversaries': 'వార్షికోత్సవాలు',
      'Mantras': 'మంత్రాలు',
      'Slokas': 'శ్లోకాలు',
      'Harathi': 'హారతి',
      'Harathis': 'హారతులు',
      'Sunrise': 'సూర్యోదయం',
      'Sunset': 'సూర్యాస్తమయం',
      'Noon': 'మధ్యాహ్నం',
      'Midnight': 'అర్ధరాత్రి',
      'Daylight': 'పగటి సమయం',
      'Nightfall': 'రాత్రి సమయం',
      'Tithi': 'తిథి',
      'Nakshatram': 'నక్షత్రం',
      'Nakshatra': 'నక్షత్రం',
      'Yogam': 'యోగం',
      'Karanam': 'కరణం',
      'Rashi': 'రాశి',
      'Lagna': 'లగ్నం',
      'Paksha': 'పక్షం',
      'Masam': 'మాసం',
      'Amanta': 'అమాంతం',
      'Purnimanta': 'పూర్ణిమాంతం',
      'Smarta': 'స్మార్త',
      'Vaishnava': 'వైష్ణవ',
      'Lahiri': 'లహిరి',
      'Surya': 'సూర్య',
      'Siddhanta': 'సిద్ధాంతం',
      'Ekadashi': 'ఏకాదశి',
      'Pournami': 'పౌర్ణమి',
      'Amavasya': 'అమావాస్య',
      'Pradosham': 'ప్రదోషం',
      'Chavithi': 'చవితి',
      'Ashtami': 'అష్టమి',
      'Navami': 'నవమి',
      'Dashami': 'దశమి',
      'Dwadashi': 'ద్వాదశి',
      'Trayodashi': 'త్రయోదశి',
      'Chaturdashi': 'చతుర్దశి',
      'Padyami': 'పాడ్యమి',
      'Vidiya': 'విదియ',
      'Tadiya': 'తదియ',
      'Panchami': 'పంచమి',
      'Shashthi': 'షష్ఠి',
      'Saptami': 'సప్తమి',
      'Shukla': 'శుక్ల',
      'Krishna': 'బహుళ',
      'January': 'జనవరి',
      'February': 'ఫిబ్రవరి',
      'March': 'మార్చి',
      'April': 'ఏప్రిల్',
      'May': 'మే',
      'June': 'జూన్',
      'July': 'జూలై',
      'August': 'ఆగస్టు',
      'September': 'సెప్టెంబర్',
      'October': 'అక్టోబర్',
      'November': 'నవంబర్',
      'December': 'డిసెంబర్',
      'Sunday': 'ఆదివారం',
      'Monday': 'సోమవారం',
      'Tuesday': 'మంగళవారం',
      'Wednesday': 'బుధవారం',
      'Thursday': 'గురువారం',
      'Friday': 'శుక్రవారం',
      'Saturday': 'శనివారం',
      'Sun': 'ఆది',
      'Mon': 'సోమ',
      'Tue': 'మంగళ',
      'Wed': 'బుధ',
      'Thu': 'గురు',
      'Fri': 'శుక్ర',
      'Sat': 'శని',
      'Age': 'వయస్సు',
      'Turning': 'రాబోయే వయస్సు',
      'days': 'రోజులు',
      'day': 'రోజు',
      'yrs': 'సం.',
      'yr': 'సం.',
      'mo': 'నెలలు',
      'Home': 'హోమ్',
      'Guest': 'అతిథి',
      'Local': 'లోకల్',
      'Cloud': 'క్లౌడ్',
      'Synced': 'సింక్ అయింది',
      'Private': 'వ్యక్తిగతం',
      'Save': 'సేవ్',
      'Edit': 'సవరించు',
      'Delete': 'తొలగించు',
      'Cancel': 'రద్దు',
      'Close': 'మూసివేయి',
      'Refresh': 'రిఫ్రెష్',
      'Clear': 'తొలగించు',
      'Search': 'వెతకండి',
      'All': 'అన్నీ',
      'Today': 'నేడు',
      'Tomorrow': 'రేపు',
      'Yesterday': 'నిన్న',
      'Districts': 'జిల్లాలు',
      'Mandals': 'మండలాలు',
      'States': 'రాష్ట్రాలు',
      'Telangana': 'తెలంగాణ',
      'Andhra': 'ఆంధ్ర',
      'Pradesh': 'ప్రదేశ్',
      'Tamil': 'తమిళ',
      'Nadu': 'నాడు',
      'Karnataka': 'కర్ణాటక',
      'Kerala': 'కేరళ',
      'Maharashtra': 'మహారాష్ట్ర',
      'Odisha': 'ఒడిశా',
      'Gujarat': 'గుజరాత్',
      'Rajasthan': 'రాజస్థాన్',
      'Uttar': 'ఉత్తర',
      'Uttarakhand': 'ఉత్తరాఖండ్',
      'Madhya': 'మధ్య',
      'West': 'పశ్చిమ',
      'Bengal': 'బెంగాల్',
      'Assam': 'అస్సాం',
      'Bihar': 'బీహార్',
      'Jharkhand': 'జార్ఖండ్',
      'Punjab': 'పంజాబ్',
      'Himachal': 'హిమాచల్',
      'Chhattisgarh': 'ఛత్తీస్‌గఢ్',
      'Kashmir': 'కశ్మీర్',
      'Hyderabad': 'హైదరాబాద్',
      'Secunderabad': 'సికింద్రాబాద్',
      'Macha': 'మచ్చ',
      'Bolarum': 'బొల్లారం',
      'Vijayawada': 'విజయవాడ',
      'Visakhapatnam': 'విశాఖపట్నం',
      'Tirupati': 'తిరుపతి',
      'Tirumala': 'తిరుమల',
      'Warangal': 'వరంగల్',
      'Karimnagar': 'కరీంనగర్',
      'Nizamabad': 'నిజామాబాద్',
      'Khammam': 'ఖమ్మం',
      'Yadagirigutta': 'యాదగిరిగుట్ట',
      'Bhadrachalam': 'భద్రాచలం',
      'Bengaluru': 'బెంగళూరు',
      'Chennai': 'చెన్నై',
      'Mumbai': 'ముంబై',
      'Delhi': 'ఢిల్లీ',
      'Kolkata': 'కోల్‌కతా',
      'Varanasi': 'వారణాసి',
      'Ayodhya': 'అయోధ్య',
      'Puri': 'పూరి',
      'Shirdi': 'షిర్డీ',
      'Srisailam': 'శ్రీశైలం',
      'Nandyal': 'నంద్యాల',
      'Kurnool': 'కర్నూలు',
      'Guntur': 'గుంటూరు',
      'Nellore': 'నెల్లూరు',
      'Anantapur': 'అనంతపురం',
      'Kadapa': 'కడప',
      'Rajahmundry': 'రాజమండ్రి',
      'Kakinada': 'కాకినాడ',
      'Eluru': 'ఏలూరు',
      'Bhimavaram': 'భీమవరం',
      'Srikakulam': 'శ్రీకాకుళం',
      'Vizianagaram': 'విజయనగరం',
      'Ongole': 'ఒంగోలు',
      'Chittoor': 'చిత్తూరు',
      'Srikalahasti': 'శ్రీకాళహస్తి',
      'Basar': 'బాసర',
      'Vemulawada': 'వేములవాడ',
      'Alampur': 'ఆలంపూర్',
      'Native': 'జాతకుడు',
      'Guru': 'గురువు',
      'Shani': 'శని',
      'Rahu': 'రాహువు',
      'Ketu': 'కేతువు',
      'Chandra': 'చంద్రుడు',
      'Kuja': 'కుజుడు',
      'Budha': 'బుధుడు',
      'Shukra': 'శుక్రుడు',
      'Balance': 'నిల్వ',
      'Bank': 'బ్యాంక్',
      'Cash': 'నగదు',
      'Category': 'వర్గం',
      'Account': 'ఖాతా',
      'Type': 'రకం',
      'Title': 'శీర్షిక',
      'Amount': 'మొత్తం',
      'Pending': 'పెండింగ్',
      'Settled': 'పరిష్కరించబడింది',
      'Paid': 'చెల్లించబడింది',
      'Received': 'స్వీకరించబడింది',
      'Undo': 'వెనక్కి',
      'Week': 'వారం',
      'Month': 'నెల',
      'Year': 'సంవత్సరం',
      'Entries': 'ఎంట్రీలు',
      'Entry': 'ఎంట్రీ',
      'Logs': 'లాగ్‌లు',
      'Log': 'లాగ్',
      'Fills': 'నింపులు',
      'Fill': 'నింపు',
      'Cloud': 'క్లౌడ్',
      'Dew': 'మంచుబిందువు',
      'Rain': 'వర్షం',
      'Wind': 'గాలి',
      'Peak': 'గరిష్టం',
      'Tools': 'సాధనాలు',
      'Tool': 'సాధనం',
      'Views': 'వీక్షణలు',
      'Yes': 'అవును',
      'No': 'కాదు',
      'Saved': 'ఆదా',
      'Total': 'మొత్తం',
      'Latest': 'తాజా',
      'Avg': 'సగటు',
      'Cost': 'ఖర్చు',
      'Error': 'లోపం',
      'Updated': 'అప్‌డేట్ అయింది',
      'Loading': 'లోడ్ అవుతోంది',
      'Offline': 'ఆఫ్‌లైన్',
      'Online': 'ఆన్‌లైన్',
      'Debt': 'అప్పు',
      'Debts': 'అప్పులు',
      'Scooty': 'స్కూటీ',
      'Bike': 'బైక్',
      'Car': 'కారు',
      'Quarterly': 'త్రైమాసిక'
    };

    const TE_PHRASE_MAP_SORTED = [...TE_PHRASE_MAP]
      .sort((a, b) => b[0].length - a[0].length)
      .map(([en, te]) => [en, te, /^[A-Za-z]+$/.test(en) ? new RegExp(`\\b${en}\\b`, 'g') : null]);

    function translateTextToTelugu(str) {
      if (!str || currentLang !== 'te') return str;
      let out = str;
      for (const [en, te, wordRe] of TE_PHRASE_MAP_SORTED) {
        if (!out.includes(en)) continue;
        out = wordRe ? out.replace(wordRe, te) : out.split(en).join(te);
      }
      // Strip English parenthetical glosses while preserving numeric values (time, degrees, km, counts)
      out = out.replace(/\s*\([A-Za-z0-9\s\-–—/&.,']+\)/g, (m) => {
        if (/^\s*\([0-9.:°%+\-–\s]+(?:AM|PM|km|కి\.మీ)?\)\s*$/i.test(m)) return m;
        return '';
      });
      // Translate remaining standalone English words via TE_WORD_MAP (skip emails/URLs)
      out = out.replace(/(?:https?:\/\/\S+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})|\b([A-Za-z][A-Za-z']*)\b/g, (match, word) => {
        if (!word) return match;
        if (TE_WORD_MAP[word]) return TE_WORD_MAP[word];
        const cap = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        if (TE_WORD_MAP[cap]) return TE_WORD_MAP[cap];
        return word;
      });
      out = out
        .replace(/\bTrains\s*\((\d+)\)/g, 'రైళ్లు ($1)')
        .replace(/\bShowing\s+(\d+)\s+of\s+(\d+)\s+temples.*/gi, 'మొత్తం $2 ఆలయాలలో $1 చూపబడుతున్నాయి')
        .replace(/\bfrom railhead\b/gi, 'రైల్వే స్టేషన్ నుండి')
        .replace(/\bkm away\b/gi, 'కి.మీ దూరం')
        .replace(/\bIn\s+(\d+)\s+రోజులు\b/g, '$1 రోజుల్లో')
        .replace(/\bIn\s+(\d+)\s+రోజు\b/g, '$1 రోజులో');
      return out.replace(/\s{2,}/g, ' ').trim();
    }

    let isApplyingTeluguDom = false;
    let ptTeluguObserver = null;
    const ptEnTextNodeMap = new WeakMap();
    const ptEnTextNodes = new Set();

    function shouldSkipTeluguNode(parent) {
      if (!parent) return true;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE') return true;
      if (parent.closest('#langSwitcher')) return true;
      if (parent.closest('[data-i18n]')) return true;
      return false;
    }

    function snapshotEnglishDom() {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (shouldSkipTeluguNode(parent)) continue;
        if (!ptEnTextNodeMap.has(node) && node.nodeValue && node.nodeValue.trim()) {
          ptEnTextNodeMap.set(node, node.nodeValue);
          ptEnTextNodes.add(node);
        }
      }
      document.querySelectorAll('option, optgroup').forEach(el => {
        if (el.closest('#langSwitcher')) return;
        if (el.tagName === 'OPTION' && !el.dataset.ptEnOpt) {
          el.dataset.ptEnOpt = el.text;
        }
        if (el.tagName === 'OPTGROUP' && !el.dataset.ptEnOg) {
          el.dataset.ptEnOg = el.label || '';
        }
      });
      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
        if (inp.closest('[data-i18n-placeholder]')) return;
        if (!inp.dataset.ptEnPlaceholder) {
          inp.dataset.ptEnPlaceholder = inp.getAttribute('placeholder') || '';
        }
      });
    }

    function restoreEnglishDomImmediate() {
      isApplyingTeluguDom = true;
      try {
        for (const node of ptEnTextNodes) {
          if (!node.isConnected) {
            ptEnTextNodes.delete(node);
            continue;
          }
          const origEn = ptEnTextNodeMap.get(node);
          if (origEn !== undefined && node.nodeValue !== origEn) {
            node.nodeValue = origEn;
          }
        }
        document.querySelectorAll('option[data-pt-en-opt]').forEach(opt => {
          opt.text = opt.dataset.ptEnOpt;
          delete opt.dataset.ptCuratedLang;
        });
        document.querySelectorAll('optgroup[data-pt-en-og]').forEach(og => {
          og.label = og.dataset.ptEnOg;
        });
        document.querySelectorAll('[data-pt-en-placeholder]').forEach(inp => {
          inp.setAttribute('placeholder', inp.dataset.ptEnPlaceholder);
        });
      } finally {
        isApplyingTeluguDom = false;
      }
    }

    function enforcePureTeluguDom() {
      if (isApplyingTeluguDom) return;
      if (currentLang !== 'te') {
        restoreEnglishDomImmediate();
        return;
      }
      isApplyingTeluguDom = true;
      try {
        snapshotEnglishDom();
        if (typeof localizeSelectsAndAdminTab === 'function') {
          localizeSelectsAndAdminTab();
        }
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          const parent = node.parentElement;
          if (shouldSkipTeluguNode(parent)) continue;
          const orig = node.nodeValue || '';
          if (/[A-Za-z]/.test(orig)) {
            const translated = translateTextToTelugu(orig);
            if (translated && translated !== orig) {
              node.nodeValue = translated;
            }
          }
        }
        document.querySelectorAll('option').forEach(opt => {
          if (opt.closest('#langSwitcher')) return;
          if (opt.dataset.ptCuratedLang === 'te') return;
          const orig = opt.dataset.ptEnOpt || opt.text || '';
          if (/[A-Za-z]/.test(orig)) {
            const nextVal = translateTextToTelugu(orig);
            if (nextVal && opt.text !== nextVal) {
              opt.text = nextVal;
            }
          }
        });
        document.querySelectorAll('optgroup').forEach(og => {
          if (og.closest('#langSwitcher')) return;
          const orig = og.dataset.ptEnOg || og.label || '';
          if (/[A-Za-z]/.test(orig)) {
            const nextLbl = translateTextToTelugu(orig);
            if (nextLbl && og.label !== nextLbl) {
              og.label = nextLbl;
            }
          }
        });
        document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
          if (inp.closest('[data-i18n-placeholder]')) return;
          const ph = inp.dataset.ptEnPlaceholder || inp.getAttribute('placeholder') || '';
          if (/[A-Za-z]/.test(ph)) {
            inp.setAttribute('placeholder', translateTextToTelugu(ph));
          }
        });
      } finally {
        isApplyingTeluguDom = false;
      }
    }
    window.applyTeluguDomPass = () => {
      if (currentLang === 'te') {
        ensureTeluguMutationObserver();
        enforcePureTeluguDom();
      }
    };

    function ensureTeluguMutationObserver() {
      if (ptTeluguObserver || typeof MutationObserver === 'undefined') return;
      let timer = null;
      ptTeluguObserver = new MutationObserver(() => {
        if (currentLang !== 'te' || isApplyingTeluguDom) return;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          enforcePureTeluguDom();
        }, 40);
      });
      if (document.body) {
        ptTeluguObserver.observe(document.body, { childList: true, subtree: true });
      }
    }

    function translateUiChromeForLanguage() {
      const isTe = currentLang === 'te';
      if (isTe) {
        ensureTeluguMutationObserver();
        enforcePureTeluguDom();
        setTimeout(enforcePureTeluguDom, 50);
      } else {
        restoreEnglishDomImmediate();
      }
    }

    window.setAppLanguage = (lang) => {
      currentLang = (lang === 'te' || lang === 'తెలుగు') ? 'te' : 'en';
      try {
        localStorage.setItem('panchtattva_lang', currentLang);
        localStorage.setItem('kalachakra_lang_v15', currentLang);
      } catch (e) {}
      const sw = document.getElementById('langSwitcher');
      if (sw) sw.value = currentLang;

      if (currentLang === 'en') {
        restoreEnglishDomImmediate();
      }

      const d = UI_STR[currentLang];
      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt('appSubtitle', d.sub);
      setTxt('obsBadge', d.obs);
      setTxt('lblSunrise', d.sunrise);
      setTxt('lblDaylight', d.daylight);
      setTxt('lblSunset', d.sunset);
      setTxt('svgNoonLbl', d.noon);
      setTxt('lblGlobalTz', d.globalTz);
      setTxt('nav-lbl-clock', d.clock);
      setTxt('nav-lbl-panchangam', d.panchangam);
      setTxt('nav-lbl-jyothishyam', d.jyothishyam);
      setTxt('nav-lbl-temples', d.temples);
      setTxt('nav-lbl-festivals', d.festivals);
      setTxt('panchangTitle', d.panchangTitle);
      setTxt('lblKalaVibhagam', d.kalaVibhagam);
      setTxt('lblTarabalam', d.tarabalam);
      setTxt('jyHeading', d.jyHeading);
      setTxt('jySubDesc', d.jySub);
      setTxt('lblJyName', d.jyName);
      setTxt('lblJyPlace', d.jyPlace);
      setTxt('lblJyDob', d.jyDob);
      setTxt('lblJyTob', d.jyTob);
      setTxt('calcJathakamBtn', d.calcBtn);
      setTxt('rashiPhalaluHeading', d.rashiHeading);
      setTxt('lblMatchTitle', d.matchTitle);
      setTxt('lblPartnerDob', d.partnerDob);
      setTxt('calcMatchBtn', d.matchBtn);
      setTxt('templeTotalHeading', d.templeHeading);
      setTxt('calHintText', d.calHint);
      setTxt('lblFestivalList', d.festListTitle);

      if (typeof updateAuthUiState === 'function') updateAuthUiState(window.PT_AUTH_USER);
      if (typeof renderSavedJyProfiles === 'function') renderSavedJyProfiles();
      if (typeof renderJathakam === 'function') renderJathakam();
      if (typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
      if (typeof renderPersonalCalendar === 'function') renderPersonalCalendar();
      if (typeof renderPersonalEventsList === 'function') renderPersonalEventsList();
      if (typeof renderDeityMantrasTab === 'function') renderDeityMantrasTab();
      if (typeof syncSettingsUi === 'function') syncSettingsUi();
      if (typeof renderAll === 'function') renderAll();
      if (typeof localizeSelectsAndAdminTab === 'function') localizeSelectsAndAdminTab();

      if (currentLang === 'te') {
        ensureTeluguMutationObserver();
        enforcePureTeluguDom();
        if (typeof updateJumpToBottomBanner === 'function') updateJumpToBottomBanner();
        setTimeout(() => {
          enforcePureTeluguDom();
          if (typeof updateJumpToBottomBanner === 'function') updateJumpToBottomBanner();
        }, 60);
        setTimeout(enforcePureTeluguDom, 250);
      } else {
        restoreEnglishDomImmediate();
        if (typeof updateJumpToBottomBanner === 'function') updateJumpToBottomBanner();
        setTimeout(() => {
          restoreEnglishDomImmediate();
          if (typeof localizeSelectsAndAdminTab === 'function') localizeSelectsAndAdminTab();
          if (typeof updateJumpToBottomBanner === 'function') updateJumpToBottomBanner();
        }, 60);
      }
    };

    (function ensureFreshStartOnHomeTab() {
      try {
        const params = new URLSearchParams(window.location.search || '');
        const reqTab = (params.get('tab') || (window.location.hash || '').replace(/^#/, '')).trim();
        const deepTabs = ['home', 'clock', 'panchangam', 'jyothishyam', 'temples', 'festivals', 'events', 'settings', 'about', 'admin', 'mantras', 'money'];
        if (deepTabs.includes(reqTab) && (params.has('tab') || (window.location.hash && reqTab !== 'home'))) {
          localStorage.setItem('panchtattva_active_tab', reqTab);
          window.addEventListener('DOMContentLoaded', () => {
            if (typeof switchTab === 'function') switchTab(reqTab, false, true);
          });
          setTimeout(() => {
            if (typeof switchTab === 'function') switchTab(reqTab, false, true);
          }, 120);
          return;
        }
        var navEntries = (window.performance && performance.getEntriesByType) ? performance.getEntriesByType('navigation') : [];
        var isReload = (navEntries.length && navEntries[0].type === 'reload') || (window.performance && performance.navigation && performance.navigation.type === 1);
        if (!isReload) {
          localStorage.setItem('panchtattva_active_tab', 'home');
          sessionStorage.removeItem('panchtattva_scroll_home');
          localStorage.removeItem('panchtattva_scroll_home');
          if (window.location.hash) history.replaceState(null, '', '#home');
          window.scrollTo(0, 0);
        }
      } catch (e) {}
    })();
    
    const VALID_TABS = ['home', 'clock', 'panchangam', 'jyothishyam', 'temples', 'festivals', 'events', 'settings', 'about', 'admin', 'mantras', 'money'];
    const ptTabStack = ['home'];
    let ptHandlingPop = false;

    function pushPtTabHistory(tabId) {
      if (!window.history || !window.history.pushState) return;
      try {
        window.history.pushState({ ptTab: tabId, ptGuard: true }, '', '#' + tabId);
      } catch (e) {}
    }

    (function initPtBackGuard() {
      if (!window.history || !window.history.pushState) return;
      try {
        window.history.replaceState({ ptTab: 'home', ptGuard: true }, '', window.location.hash || '#home');
        window.history.pushState({ ptTab: 'home', ptGuard: true }, '', window.location.hash || '#home');
      } catch (e) {}
    })();

    window.addEventListener('popstate', () => {
      if (ptHandlingPop) return;
      ptHandlingPop = true;
      try {
        const dr = document.getElementById('ptNavDrawer');
        if (dr && !dr.classList.contains('-translate-x-full')) {
          closeDrawerUiSilently();
          pushPtTabHistory(ptTabStack[ptTabStack.length - 1] || 'home');
          return;
        }
        if (ptTabStack.length > 1) {
          ptTabStack.pop();
          const prevTab = ptTabStack[ptTabStack.length - 1] || 'home';
          window.switchTab(prevTab, false, true);
          pushPtTabHistory(prevTab);
        } else {
          window.switchTab('home', false, true);
          pushPtTabHistory('home');
        }
      } finally {
        setTimeout(() => { ptHandlingPop = false; }, 30);
      }
    });
    window.switchTab = (tabId, skipScroll = false, fromPopState = false) => {
      if (tabId === 'temples' && BASE_TEMPLES.length === 0) {
        const cont = document.getElementById('templeListContainer');
        if (cont) cont.innerHTML = '<div class="glass rounded-2xl p-5 text-center text-xs text-amber-200">🛕 Loading Sacred Temples Directory...</div>';
        ensureTemplesLoaded().then(() => renderTemples());
      }
      if (!VALID_TABS.includes(tabId)) tabId = 'home';
      if (tabId === 'money' && typeof window.renderMoneyHub === 'function') setTimeout(window.renderMoneyHub, 40);
      try { localStorage.setItem('panchtattva_active_tab', tabId); } catch (e) {}
      if (!fromPopState) {
        if (ptTabStack[ptTabStack.length - 1] !== tabId) {
          ptTabStack.push(tabId);
          if (ptTabStack.length > 30) ptTabStack.shift();
        }
        pushPtTabHistory(tabId);
      }
      VALID_TABS.forEach(t => {
        const el = document.getElementById('tab-' + t);
        if (el) el.classList.toggle('hidden', t !== tabId);
      });
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.tab === tabId;
        btn.classList.toggle('text-amber-400', active);
        btn.classList.toggle('text-slate-400', !active);
      });
      if (tabId === 'home' && typeof window.renderHomeDashboard === 'function') window.renderHomeDashboard();
      if (tabId === 'panchangam' && typeof renderAll === 'function') renderAll();
      if (tabId === 'temples' && typeof renderTemples === 'function') renderTemples();
      if (tabId === 'jyothishyam') {
        if (typeof renderSavedJyProfiles === 'function') renderSavedJyProfiles();
        if (typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
        if (typeof renderJathakam === 'function') renderJathakam();
      }
      if (typeof recordPtFeatureUsage === 'function') {
        recordPtFeatureUsage('Tab: ' + tabId);
      }
      if (tabId === 'events') {
        if (typeof renderPersonalCalendar === 'function') renderPersonalCalendar();
        if (typeof renderPersonalEventsList === 'function') renderPersonalEventsList();
      }
      if (tabId === 'settings') {
        if (typeof syncSettingsUi === 'function') syncSettingsUi();
      }
      if (tabId === 'admin') {
        if (typeof renderAdminDashboard === 'function') renderAdminDashboard();
      }
      if (!skipScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      if (typeof updateJumpToBottomBanner === 'function') setTimeout(updateJumpToBottomBanner, 80);
    };

    function getActualContentBottomScrollTop() {
      const mainEl = document.querySelector('main');
      const navEl = document.querySelector('nav[role="tablist"]');
      const navH = navEl ? navEl.getBoundingClientRect().height : 56;
      if (mainEl) {
        const visibleSection = Array.from(mainEl.querySelectorAll('section')).find(s => !s.classList.contains('hidden'));
        const anchorEl = visibleSection || mainEl;
        const rect = anchorEl.getBoundingClientRect();
        const absBottom = rect.bottom + (window.scrollY || window.pageYOffset || 0);
        const desired = Math.max(0, Math.round(absBottom - window.innerHeight + navH + 14));
        const docMax = Math.max(0, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight);
        return Math.min(docMax, desired);
      }
      return Math.max(0, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight);
    }

    window.scrollToPageBottom = () => {
      const target = getActualContentBottomScrollTop();
      window.scrollTo({ top: target, behavior: 'smooth' });
      setTimeout(updateJumpToBottomBanner, 320);
    };

    window.scrollToPageTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(updateJumpToBottomBanner, 320);
    };

    window.handleFloatingScrollClick = () => {
      const btn = document.getElementById('scrollNavBtn');
      if (btn && btn.dataset.mode === 'top') {
        window.scrollToPageTop();
      } else {
        window.scrollToPageBottom();
      }
    };

    function updateJumpToBottomBanner() {
      const banner = document.getElementById('jumpToBottomBanner');
      const btn = document.getElementById('scrollNavBtn');
      const iconEl = document.getElementById('scrollNavIcon');
      const labelEl = document.getElementById('scrollNavLabel');
      if (!banner || !btn) return;

      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const bottomTarget = getActualContentBottomScrollTop();
      const docMax = Math.max(0, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight);
      const effectiveBottom = Math.min(docMax, bottomTarget);

      if (effectiveBottom < 80) {
        banner.classList.add('opacity-0', 'pointer-events-none');
        return;
      }
      banner.classList.remove('opacity-0', 'pointer-events-none');

      const atBottom = scrollTop >= Math.max(0, effectiveBottom - 48);
      if (atBottom) {
        btn.dataset.mode = 'top';
        btn.setAttribute('aria-label', 'Go to Top');
        if (iconEl) iconEl.textContent = '⬆';
        if (labelEl) labelEl.textContent = currentLang === 'te' ? 'పైకి వెళ్ళండి' : 'Go to Top';
      } else {
        btn.dataset.mode = 'bottom';
        btn.setAttribute('aria-label', 'Jump to Bottom');
        if (iconEl) iconEl.textContent = '⬇';
        if (labelEl) labelEl.textContent = currentLang === 'te' ? 'క్రిందికి వెళ్ళండి' : 'Jump to Bottom';
      }
    }
    window.addEventListener('scroll', updateJumpToBottomBanner, { passive: true });
    window.addEventListener('resize', updateJumpToBottomBanner, { passive: true });

    // 3. World Clock & Accurate Sun Arc Engine
    let cities = [
      { name: 'Macha Bolarum', tz: 'Asia/Kolkata', lat: 17.5318, lon: 78.5112, label: 'IST • Home' },
      { name: 'New York', tz: 'America/New_York', lat: 40.7128, lon: -74.0060, label: 'EST/EDT' },
      { name: 'London', tz: 'Europe/London', lat: 51.5074, lon: -0.1278, label: 'GMT/BST' },
      { name: 'Dubai', tz: 'Asia/Dubai', lat: 25.2048, lon: 55.2708, label: 'GST • UTC+4' },
      { name: 'Tokyo', tz: 'Asia/Tokyo', lat: 35.6762, lon: 139.6503, label: 'JST • UTC+9' },
      { name: 'Sydney', tz: 'Australia/Sydney', lat: -33.8688, lon: 151.2093, label: 'AEDT' }
    ];
    let selectedCityIndex = 0;

    const datePicker = document.getElementById('datePicker');
    const nowInit = new Date();
    const todayStr = `${nowInit.getFullYear()}-${String(nowInit.getMonth()+1).padStart(2,'0')}-${String(nowInit.getDate()).padStart(2,'0')}`;
    datePicker.value = todayStr;
    let selectedDate = new Date(todayStr + 'T12:00:00');
    let calViewYear = selectedDate.getFullYear(), calViewMonth = selectedDate.getMonth();

    function getTzOffsetMinutes(dateObj, tz) {
      try {
        const utcDate = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0));
        const tzString = utcDate.toLocaleString('en-US', { timeZone: tz, timeZoneName: 'shortOffset' });
        const match = tzString.match(/GMT([+-]\d+)(?::(\d+))?/);
        if (match) {
          const hrs = parseInt(match[1], 10);
          const mins = parseInt(match[2] || '0', 10);
          return hrs * 60 + (hrs < 0 ? -mins : mins);
        }
      } catch (e) {}
      if (tz === 'Asia/Kolkata') return 330;
      return 0;
    }

    function getCityWeekday(dateObj, tz) {
      try {
        const wk = new Intl.DateTimeFormat('en-US', { timeZone: tz || 'Asia/Kolkata', weekday: 'short' }).format(dateObj);
        const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
        if (wk in map) return map[wk];
      } catch (e) {}
      return dateObj.getDay();
    }

    function calcSunTimes(date, lat, lon, tz) {
      // Traditional Surya Siddhanta / Vakya Ganita (Tangirala Lineage • Sri Venkatrama & Co)
      // Uses tropical (Sayana) solar declination for accurate horizon times, and Siddhanta Chara + Bhujantara.
      const start = new Date(date.getFullYear(), 0, 0);
      const dayOfYear = Math.floor((date - start) / 86400000);
      const rad = Math.PI / 180, deg = 180 / Math.PI;
      const jd = getJulianDay(new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 0, 0)));
      const sunSid = getSuryaSiddhantaSunLon(jd);
      const sunTrop = sunSid + getSuryaSiddhantaAyanamsha(jd);
      // Solar declination requires Sayana (tropical) longitude — using sidereal shifts seasons by ~24 days
      const sinDecl = Math.sin(23.44 * rad) * Math.sin(sunTrop * rad);
      const decl = Math.asin(Math.max(-0.3978, Math.min(0.3978, sinDecl)));
      // Traditional Siddhantic Suryodaya/Suryastamaya horizon
      const cosH = (Math.cos(90.58 * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
      const ha = Math.acos(Math.max(-1, Math.min(1, cosH))) * deg;

      // Bhujantara + Udayantara (traditional solar equation of time)
      const gamma = (2 * Math.PI / 365.25636) * (dayOfYear - 1);
      const bhujantara = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));

      const sunriseUTC = 720 - 4 * (lon + ha) - bhujantara;
      const sunsetUTC = 720 - 4 * (lon - ha) - bhujantara;
      const noonUTC = 720 - 4 * lon - bhujantara;
      const offsetMin = getTzOffsetMinutes(date, tz);

      const formatMin = (m) => {
        let total = (Math.round(m + offsetMin) + 1440) % 1440;
        const h24 = Math.floor(total / 60), min = total % 60;
        return {
          h24, min, total,
          str24: `${String(h24).padStart(2,'0')}:${String(min).padStart(2,'0')}`,
          str12: `${String(h24%12||12).padStart(2,'0')}:${String(min).padStart(2,'0')} ${h24>=12?'PM':'AM'}`
        };
      };
      let riseM = sunriseUTC, setM = sunsetUTC, noonM = noonUTC;
      if (currentAyanamshaMode === 'lahiri') {
        const day0 = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
        const from = new Date(day0 - getTzOffsetMinutes(date, tz) * 60000);
        const obs = new Astronomy.Observer(lat, lon, 0);
        const rise = Astronomy.SearchRiseSet('Sun', obs, 1, from, 1);
        const set = rise && Astronomy.SearchRiseSet('Sun', obs, -1, rise, 1);
        if (rise && set) {
          riseM = (rise.date - day0) / 60000;
          setM = (set.date - day0) / 60000;
          noonM = (riseM + setM) / 2;
        }
      }
      const sr = formatMin(riseM), ss = formatMin(setM), nn = formatMin(noonM);
      const spanMin = (ss.total - sr.total + 1440) % 1440;
      return { sr, ss, nn, spanStr: `${Math.floor(spanMin/60)}h ${spanMin%60}m`, spanMin };
    }

    function getSeasonalFallbackTemp(lat, monthIdx) {
      const isWinter = [10, 11, 0, 1].includes(monthIdx);
      const isSummer = [3, 4, 5].includes(monthIdx);
      if (lat > 30) return isWinter ? 6 : isSummer ? 22 : 15;
      if (lat > 23) return isWinter ? 19 : isSummer ? 36 : 27;
      return isWinter ? 24 : isSummer ? 34 : 28;
    }

    const cityTempCache = {};
    function getDiurnalFallbackTemp(lat, lon, tz) {
      const now = new Date();
      const absLat = Math.abs(lat);
      const m = now.getMonth();
      const isWinter = [10, 11, 0, 1].includes(m);
      const isSummer = [3, 4, 5].includes(m);
      let baseMean = 26, swing = 5.5;
      if (absLat > 35) { baseMean = isWinter ? 6 : isSummer ? 22 : 14; swing = 4.5; }
      else if (absLat > 23) { baseMean = isWinter ? 19 : isSummer ? 34 : 26; swing = 6.5; }
      else { baseMean = isWinter ? 23.5 : isSummer ? 33 : 27.5; swing = 5.5; }

      let localHr = now.getHours() + now.getMinutes() / 60;
      try {
        if (tz) {
          const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(now).split(':');
          localHr = parseInt(parts[0], 10) + parseInt(parts[1], 10) / 60;
        }
      } catch (e) {}
      // Coolest around 05:00 AM, warmest around 14:30 PM
      const phase = ((localHr - 14.5) / 24) * 2 * Math.PI;
      const est = Math.round((baseMean + swing * Math.cos(phase)) * 10) / 10;
      return est.toFixed(1);
    }

    function describeWeatherCondition(weatherCode, tempNum) {
      const isTe = currentLang === 'te';
      if (typeof weatherCode === 'number' && !Number.isNaN(weatherCode)) {
        if (weatherCode === 0) return { icon: '☀️', text: isTe ? 'నిర్మల ఆకాశం' : 'Clear Sky' };
        if ([1, 2].includes(weatherCode)) return { icon: '⛅', text: isTe ? 'పాక్షిక మేఘావృతం' : 'Partly Cloudy' };
        if (weatherCode === 3) return { icon: '☁️', text: isTe ? 'మేఘావృతం' : 'Cloudy' };
        if ([45, 48].includes(weatherCode)) return { icon: '🌫️', text: isTe ? 'పొగమంచు' : 'Misty / Foggy' };
        if ([51, 53, 55, 56, 57].includes(weatherCode)) return { icon: '🌦️', text: isTe ? 'చిరుజల్లులు' : 'Drizzle' };
        if ([61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) return { icon: '🌧️', text: isTe ? 'వర్షం' : 'Rain' };
        if ([95, 96, 99].includes(weatherCode)) return { icon: '⛈️', text: isTe ? 'ఉరుములతో వర్షం' : 'Thunderstorm' };
      }
      if (typeof tempNum === 'number') {
        if (tempNum >= 33) return { icon: '🔥', text: isTe ? 'ఎండ / వేడి' : 'Hot & Sunny' };
        if (tempNum >= 26) return { icon: '🌤️', text: isTe ? 'వెచ్చని వాతావరణం' : 'Warm & Clear' };
        if (tempNum >= 18) return { icon: '⛅', text: isTe ? 'ఆహ్లాదకరం' : 'Pleasant / Mild' };
        return { icon: '❄️', text: isTe ? 'చల్లని వాతావరణం' : 'Cool' };
      }
      return { icon: '🌤️', text: isTe ? 'నిర్మల ఆకాశం' : 'Clear Sky' };
    }

    const cityWeatherCodeCache = {};
    function storeUnifiedTemp(lat, lon, tempNum, weatherCode = null) {
      if (typeof tempNum !== 'number' || Number.isNaN(tempNum)) return;
      const rounded = Math.round(tempNum * 10) / 10;
      const strVal = `${rounded.toFixed(1)}°C`;
      cityTempCache[`${lat},${lon}`] = strVal;
      cityTempCache[`${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`] = strVal;
      if (typeof weatherCode === 'number') {
        cityWeatherCodeCache[`${lat},${lon}`] = weatherCode;
        cityWeatherCodeCache[`${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`] = weatherCode;
      }
      if (typeof liveTempCache !== 'undefined' && typeof getCoordTempKey === 'function') {
        const wInfo = describeWeatherCondition(weatherCode, rounded);
        liveTempCache[getCoordTempKey(lat, lon)] = {
          temp: rounded,
          icon: wInfo.icon,
          cond: wInfo.text,
          live: true
        };
      }
    }

    async function fetchSingleWttrFallback(pt) {
      try {
        const res = await fetch(`https://wttr.in/${Number(pt.lat).toFixed(3)},${Number(pt.lon).toFixed(3)}?format=j1`, { cache: 'no-store' });
        if (!res.ok) return false;
        const j = await res.json();
        const tC = parseFloat(j?.current_condition?.[0]?.temp_C);
        if (!Number.isNaN(tC)) {
          storeUnifiedTemp(pt.lat, pt.lon, tC, null);
          return true;
        }
      } catch (e) {}
      return false;
    }

    const PT_WEATHER_TTL_MS = 30 * 60 * 1000;
    const PT_WEATHER_COOLDOWN_KEY = 'panchtattva_openmeteo_429_until';
    const PT_WEATHER_COOLDOWN_MS = 5 * 60 * 1000;
    const PT_WEATHER_PT_CACHE_KEY = 'panchtattva_weather_pts_v1';

    function ptGetOpenMeteoCooldownSec() {
      try {
        const until = Number(localStorage.getItem(PT_WEATHER_COOLDOWN_KEY) || '0');
        const rem = Math.ceil((until - Date.now()) / 1000);
        return rem > 0 ? rem : 0;
      } catch (e) { return 0; }
    }
    function ptSetOpenMeteoCooldown(ms = PT_WEATHER_COOLDOWN_MS) {
      try { localStorage.setItem(PT_WEATHER_COOLDOWN_KEY, String(Date.now() + ms)); } catch (e) {}
    }
    function ptClearOpenMeteoCooldown() {
      try { localStorage.removeItem(PT_WEATHER_COOLDOWN_KEY); } catch (e) {}
    }
    function ptLoadWeatherPtCache() {
      try { return JSON.parse(localStorage.getItem(PT_WEATHER_PT_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
    }
    function ptGetCachedWeatherPt(lat, lon) {
      const k = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
      const entry = ptLoadWeatherPtCache()[k];
      if (!entry || typeof entry.temp !== 'number') return null;
      return entry;
    }
    function ptSaveCachedWeatherPt(lat, lon, temp, wCode = null) {
      try {
        const k = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
        const map = ptLoadWeatherPtCache();
        map[k] = { temp: Math.round(Number(temp) * 10) / 10, wCode: wCode ?? null, ts: Date.now() };
        const keys = Object.keys(map);
        if (keys.length > 120) {
          keys.sort((a, b) => (map[a].ts || 0) - (map[b].ts || 0)).slice(0, keys.length - 120).forEach(old => delete map[old]);
        }
        localStorage.setItem(PT_WEATHER_PT_CACHE_KEY, JSON.stringify(map));
      } catch (e) {}
    }
    window.ptGetOpenMeteoCooldownSec = ptGetOpenMeteoCooldownSec;
    window.ptSetOpenMeteoCooldown = ptSetOpenMeteoCooldown;
    window.ptClearOpenMeteoCooldown = ptClearOpenMeteoCooldown;
    window.ptGetCachedWeatherPt = ptGetCachedWeatherPt;
    window.ptSaveCachedWeatherPt = ptSaveCachedWeatherPt;

    // Immediately hydrate city caches from persistent 30m cache on boot
    (function hydrateWeatherFromCache() {
      const map = ptLoadWeatherPtCache();
      Object.entries(map).forEach(([k, v]) => {
        if (v && typeof v.temp === 'number') {
          cityTempCache[k] = `${v.temp.toFixed(1)}°C`;
          if (v.wCode !== null && v.wCode !== undefined) cityWeatherCodeCache[k] = v.wCode;
        }
      });
    })();

    async function fetchBatchTemperatures(coordsList, force = false) {
      if (!coordsList.length) return false;
      let anyLive = false;
      const now = Date.now();
      const stale = [];
      coordsList.forEach((pt) => {
        const cached = ptGetCachedWeatherPt(pt.lat, pt.lon);
        if (cached) {
          storeUnifiedTemp(pt.lat, pt.lon, cached.temp, cached.wCode);
          if (!force && (now - (cached.ts || 0)) < PT_WEATHER_TTL_MS) {
            anyLive = true;
            return;
          }
        }
        stale.push(pt);
      });
      if (!stale.length) return anyLive;
      if (!force && ptGetOpenMeteoCooldownSec() > 0) return anyLive;

      const chunkSize = 10;
      const chunks = [];
      for (let i = 0; i < stale.length; i += chunkSize) {
        chunks.push(stale.slice(i, i + chunkSize));
      }
      for (const chunk of chunks) {
        if (ptGetOpenMeteoCooldownSec() > 0) break;
        const lats = chunk.map(p => Number(p.lat).toFixed(4)).join(',');
        const lons = chunk.map(p => Number(p.lon).toFixed(4)).join(',');
        try {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code&forecast_days=1&timezone=auto`;
          const res = await fetch(url);
          if (res.status === 429) {
            ptSetOpenMeteoCooldown();
            break;
          }
          if (!res.ok) continue;
          ptClearOpenMeteoCooldown();
          const data = await res.json();
          const arr = Array.isArray(data) ? data : [data];
          chunk.forEach((pt, idx) => {
            const item = arr[idx];
            const temp = item?.current?.temperature_2m;
            const wCode = item?.current?.weather_code ?? null;
            if (typeof temp === 'number' && !Number.isNaN(temp)) {
              storeUnifiedTemp(pt.lat, pt.lon, temp, wCode);
              ptSaveCachedWeatherPt(pt.lat, pt.lon, temp, wCode);
              anyLive = true;
            }
          });
        } catch (e) {}
      }
      return anyLive;
    }

    async function fetchCityTemperatures(force = false) {
      const uniquePts = [];
      const seen = new Set();
      (cities || []).forEach(c => {
        const k = `${Number(c.lat).toFixed(2)},${Number(c.lon).toFixed(2)}`;
        if (!seen.has(k)) { seen.add(k); uniquePts.push({ lat: c.lat, lon: c.lon }); }
      });
      if (typeof userOrigin !== 'undefined' && userOrigin) {
        const k = `${Number(userOrigin.lat).toFixed(2)},${Number(userOrigin.lon).toFixed(2)}`;
        if (!seen.has(k)) { seen.add(k); uniquePts.push({ lat: userOrigin.lat, lon: userOrigin.lon }); }
      }

      if (!uniquePts.length) return;
      let gotLive = await fetchBatchTemperatures(uniquePts, force);
      if (!gotLive && uniquePts.length && !ptGetCachedWeatherPt(uniquePts[0].lat, uniquePts[0].lon)) {
        // Secondary live fallback via wttr.in only when no cached value exists
        gotLive = await fetchSingleWttrFallback(uniquePts[0]);
      }
      lastWeatherSyncStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      const syncBadge = document.getElementById('weatherSyncBadge');
      if (syncBadge) {
        syncBadge.textContent = ptGetOpenMeteoCooldownSec() > 0
          ? `Rate-Limited • Cached`
          : (gotLive ? `Live Sync • ${lastWeatherSyncStr}` : `Offline/Blocked • Diurnal Est.`);
      }
      if (typeof refreshAllLiveTempBadges === 'function') refreshAllLiveTempBadges();
      tickClocks();
      const tTab = document.getElementById('tab-temples');
      if (tTab && !tTab.classList.contains('hidden') && typeof renderTemples === 'function') renderTemples();
    }

    function getCityTempLabel(c) {
      const exactKey = `${c.lat},${c.lon}`;
      const roundKey = `${Number(c.lat).toFixed(2)},${Number(c.lon).toFixed(2)}`;
      const wCode = cityWeatherCodeCache[exactKey] ?? cityWeatherCodeCache[roundKey] ?? null;
      const cachedStr = cityTempCache[exactKey] || cityTempCache[roundKey];
      if (cachedStr) {
        const numVal = parseFloat(cachedStr);
        const cond = describeWeatherCondition(wCode, numVal);
        return `${cond.icon} ${cachedStr} • ${cond.text}`;
      }
      if (typeof liveTempCache !== 'undefined' && liveTempCache[roundKey]?.live) {
        const numVal = liveTempCache[roundKey].temp;
        const cond = describeWeatherCondition(wCode, numVal);
        return `${cond.icon} ${numVal.toFixed(1)}°C • ${cond.text}`;
      }
      const estStr = getDiurnalFallbackTemp(c.lat, c.lon, c.tz);
      const cond = describeWeatherCondition(null, parseFloat(estStr));
      return `${cond.icon} ~${estStr}°C • ${cond.text}`;
    }

    window.deleteCity = (e, idx) => {
      e.stopPropagation();
      if (cities.length <= 1) return;
      cities.splice(idx, 1);
      if (selectedCityIndex >= cities.length) selectedCityIndex = 0;
      else if (selectedCityIndex > idx) selectedCityIndex--;
      if (typeof fetchLocalOsmTemplesForOrigin === "function") fetchLocalOsmTemplesForOrigin();
      tickClocks();
      renderAll();
    };

    window.pickCity = (idx) => { selectedCityIndex = idx; const c = cities[idx]; if (c) { userOrigin = { lat: c.lat, lon: c.lon, name: c.name, cityCode: detectNearestHubCode(c.lat, c.lon) }; const o1 = document.getElementById('originLabel');
      if (o1) o1.textContent = c.name;
      if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
      } tickClocks(); renderAll(); };

    window.handleAddCity = (val) => {
      if (!val) return;
      const [name, tz, lat, lon] = val.split('|');
      const existing = cities.findIndex(c => c.name === name);
      if (existing >= 0) {
        selectedCityIndex = existing;
      } else {
        cities.unshift({ name, tz, lat: parseFloat(lat), lon: parseFloat(lon), label: tz.split('/')[1] || tz });
        selectedCityIndex = 0;
      }
      document.getElementById('addCitySelect').value = '';
      fetchCityTemperatures();
      tickClocks();
      renderAll();
    };

    
    function getRelativeDayTag(nowDate, tz) {
      const isTe = currentLang === 'te';
      const isHi = false;
      const lblToday = isTe ? 'నేడు' : isHi ? 'आज' : 'Today';
      const lblYesterday = isTe ? 'నిన్న' : isHi ? 'कल (बीता)' : 'Yesterday';
      const lblTomorrow = isTe ? 'రేపు' : isHi ? 'कल (आगामी)' : 'Tomorrow';
      try {
        const tzYmd = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate);
        const homeYmd = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(nowDate);
        if (tzYmd === homeYmd) return lblToday;
        const diff = Math.round((Date.parse(tzYmd + 'T00:00:00Z') - Date.parse(homeYmd + 'T00:00:00Z')) / 86400000);
        if (diff === -1) return lblYesterday;
        if (diff === 1) return lblTomorrow;
        return diff > 0 ? `+${diff}d` : `${diff}d`;
      } catch (e) {
        return lblToday;
      }
    }

    function updateSkyAndLunarArcs(activeCity, nowDate, sun, curMin) {
      const solarSvg = document.getElementById('solarSvg');
      const lunarSvg = document.getElementById('lunarSvg');
      const lunarDot = document.getElementById('moonDot');
      const lunarHalo = document.getElementById('moonHalo');
      const lunarArc = document.getElementById('lunarProgressArc');
      if (!sun || !sun.ss || !sun.sr) return;

      const srMin = sun.sr.total;
      const ssMin = sun.ss.total;
      const isNight = curMin >= ssMin || curMin < srMin;

      if (solarSvg) solarSvg.style.display = isNight ? 'none' : 'block';
      if (lunarSvg) lunarSvg.style.display = isNight ? 'block' : 'none';

      const nextDay = new Date(selectedDate.getTime() + 86400000);
      const nextSun = calcSunTimes(nextDay, activeCity.lat, activeCity.lon, activeCity.tz);

      let nightStartMin = ssMin;
      let nextDawnMin = (nextSun && nextSun.sr) ? nextSun.sr.total + 1440 : srMin + 1440;
      if (nextDawnMin <= nightStartMin) nextDawnMin += 1440;

      const totalNightMins = Math.max(60, nextDawnMin - nightStartMin);
      const spanHours = Math.floor(totalNightMins / 60);
      const spanRemMins = Math.round(totalNightMins % 60);

      const elNightStartSvg = document.getElementById('svgNightStart');
      const elNextSrSvg = document.getElementById('svgNextSunrise');
      const elCardNightStart = document.getElementById('cardNightStart');
      const elCardNightSpan = document.getElementById('cardNightSpan');
      const elCardNextSr = document.getElementById('cardNextSunrise');
      const elStatusPill = document.getElementById('nightStatusPill');

      if (elNightStartSvg) elNightStartSvg.textContent = sun.ss.str24;
      if (elNextSrSvg) elNextSrSvg.textContent = (nextSun && nextSun.sr) ? nextSun.sr.str24 : sun.sr.str24;
      if (elCardNightStart) elCardNightStart.textContent = sun.ss.str12;
      if (elCardNightSpan) elCardNightSpan.textContent = `${spanHours}h ${String(spanRemMins).padStart(2, '0')}m`;
      if (elCardNextSr) elCardNextSr.textContent = (nextSun && nextSun.sr) ? nextSun.sr.str12 : sun.sr.str12;

      let adjCurMin = curMin;
      if (adjCurMin < nightStartMin) adjCurMin += 1440;
      const progress = Math.max(0.02, Math.min(0.98, (adjCurMin - nightStartMin) / totalNightMins));

      if (elStatusPill) {
        const isTeLoc = currentLang === 'te';
        elStatusPill.textContent = isNight
          ? (isTeLoc ? `చంద్ర గమనం • ${Math.round(progress * 100)}%` : `Lunar Active • ${Math.round(progress * 100)}%`)
          : (isTeLoc ? 'పగటి వెలుగు (సూర్య గమనం)' : 'Daylight (Sun Arc)');
      }

      if (lunarDot && lunarHalo) {
        const lx = (1 - progress) * (1 - progress) * 32 + 2 * (1 - progress) * progress * 180 + progress * progress * 328;
        const ly = (1 - progress) * (1 - progress) * 108 + 2 * (1 - progress) * progress * (-12) + progress * progress * 108;
        lunarDot.setAttribute('cx', lx.toFixed(1));
        lunarDot.setAttribute('cy', ly.toFixed(1));
        lunarHalo.setAttribute('cx', lx.toFixed(1));
        lunarHalo.setAttribute('cy', ly.toFixed(1));
      }
      if (lunarArc && lunarArc.getTotalLength) {
        const len = lunarArc.getTotalLength();
        lunarArc.style.strokeDasharray = len;
        lunarArc.style.strokeDashoffset = (len * (1 - progress)).toFixed(1);
      }
    }


    // --- ENHANCEMENTS: GOLDEN HOUR, WORLD OVERLAP, FAMILY PROFILES, GOCHARA, YATRA & VRATAM FILTER ---
    let lastWeatherSyncStr = '';
    function formatMin12(m) {
      const t = (Math.round(m) + 1440) % 1440;
      const h = Math.floor(t / 60), min = t % 60;
      return `${String(h % 12 || 12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
    }

    function updateGoldenHourAndOverlap(now, activeCity, sun) {
      const mgEl = document.getElementById('cardMorningGolden');
      const egEl = document.getElementById('cardEveningGolden');
      const dbEl = document.getElementById('cardDawnBlue');
      const dkEl = document.getElementById('cardDuskBlue');
      if (mgEl) mgEl.textContent = `${formatMin12(sun.sr.total)} – ${formatMin12(sun.sr.total + 55)}`;
      if (egEl) egEl.textContent = `${formatMin12(sun.ss.total - 55)} – ${formatMin12(sun.ss.total)}`;
      if (dbEl) dbEl.textContent = `${formatMin12(sun.sr.total - 32)} – ${formatMin12(sun.sr.total - 5)}`;
      if (dkEl) dkEl.textContent = `${formatMin12(sun.ss.total + 5)} – ${formatMin12(sun.ss.total + 32)}`;

      const syncEl = document.getElementById('weatherSyncBadge');
      if (syncEl) {
        syncEl.textContent = lastWeatherSyncStr
          ? `Live Sync • ${lastWeatherSyncStr}`
          : (navigator.onLine ? 'Online • Ready' : 'Offline • Local Ephemeris');
      }

      const stripEl = document.getElementById('worldOverlapStrip');
      if (stripEl) {
        stripEl.innerHTML = cities.map((c, idx) => {
          const cParts = new Date(now.toLocaleString('en-US', { timeZone: c.tz }));
          const hr = cParts.getHours() + cParts.getMinutes() / 60;
          const pct = Math.max(2, Math.min(98, (hr / 24) * 100));
          const isWork = hr >= 9 && hr <= 20;
          const tStr = now.toLocaleTimeString('en-US', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', hour12: true });
          return `
            <div onclick="pickCity(${idx})" class="cursor-pointer p-2 rounded-xl bg-white/5 hover:bg-white/10 space-y-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-semibold text-white truncate">${localizePlaceName(c.name)}</span>
                <span class="font-mono ${isWork ? 'text-emerald-300' : 'text-indigo-300'}">${tStr} • ${isWork ? (currentLang === 'te' ? 'పగటి సమయం' : 'Day/Call Window') : (currentLang === 'te' ? 'రాత్రి' : 'Night')}</span>
              </div>
              <div class="h-1.5 rounded-full bg-slate-900 overflow-hidden relative">
                <div class="absolute inset-y-0 left-[37.5%] right-[16.6%] bg-emerald-500/25"></div>
                <div class="h-full bg-gradient-to-r from-indigo-400 via-amber-400 to-sky-400 rounded-full" style="width:${pct.toFixed(1)}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Per-User Saved Family Kundali Profiles (Clean empty state per user; synced with Firebase /users/{uid}/kundaliProfiles)
    function getActiveUserScopeKey() {
      return (window.PT_AUTH_USER && window.PT_AUTH_USER.uid) ? window.PT_AUTH_USER.uid : 'guest';
    }

    function getScopedStorageKey(base) {
      return `${base}_${getActiveUserScopeKey()}`;
    }

    function getSavedJyProfiles() {
      try {
        const raw = localStorage.getItem(getScopedStorageKey('panchtattva_jy_profiles_v2'));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
      return [];
    }

    function persistSavedJyProfiles(list) {
      try { localStorage.setItem(getScopedStorageKey('panchtattva_jy_profiles_v2'), JSON.stringify(list)); } catch (e) {}
      if (typeof syncUserNodeToFirebase === 'function') {
        syncUserNodeToFirebase('kundaliProfiles', list);
      }
    }

    function renderSavedJyProfiles() {
      const bar = document.getElementById('savedJyProfilesBar');
      if (!bar) return;
      const list = getSavedJyProfiles();
      if (!list.length) {
        const isSignedIn = Boolean(window.PT_AUTH_USER);
        bar.innerHTML = `<span class="text-[10px] text-slate-400">${isSignedIn ? 'No saved profiles yet — enter details above and tap + Save Current.' : 'Sign in with Google or tap + Save Current to save private profiles.'}</span>`;
        return;
      }
      bar.innerHTML = list.map(p => `
        <div class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-amber-500/25 border border-white/15 text-[11px] text-amber-200 font-semibold">
          <button type="button" onclick="loadJyProfile('${p.id}')" class="truncate max-w-[120px]">👤 ${escapeHtml(p.name)}</button>
          <button type="button" onclick="deleteJyProfile('${p.id}')" title="Delete profile" class="text-[10px] text-rose-300 hover:text-rose-200 ml-0.5">✕</button>
        </div>
      `).join('');
    }

    window.deleteJyProfile = (id) => {
      const list = getSavedJyProfiles().filter(x => x.id !== id);
      persistSavedJyProfiles(list); if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage('Kundali Profile Saved');
      renderSavedJyProfiles();
    };

    window.loadJyProfile = (id) => {
      const p = getSavedJyProfiles().find(x => x.id === id);
      if (!p) return;
      if (document.getElementById('jyName')) document.getElementById('jyName').value = p.name;
      if (document.getElementById('jyDob')) document.getElementById('jyDob').value = p.dob;
      if (document.getElementById('jyTob')) document.getElementById('jyTob').value = p.tob;
      if (document.getElementById('jyPlace')) document.getElementById('jyPlace').value = p.place;
      renderJathakam();
      renderAll();
    };

    window.saveCurrentJyProfile = () => {
      const name = (document.getElementById('jyName')?.value || '').trim();
      const dob = document.getElementById('jyDob')?.value || '1995-10-15';
      const tob = document.getElementById('jyTob')?.value || '08:30';
      const place = document.getElementById('jyPlace')?.value || '17.3850|78.4867|Hyderabad / Secunderabad';
      if (!name) return;
      const list = getSavedJyProfiles();
      const idx = list.findIndex(x => x.name.toLowerCase() === name.toLowerCase());
      const entry = { id: idx >= 0 ? list[idx].id : 'prof_' + Date.now(), name, dob, tob, place };
      if (idx >= 0) list[idx] = entry;
      else list.push(entry);
      persistSavedJyProfiles(list);
      renderSavedJyProfiles();
    };


    const GOCHARA_SHANI_PHASE_DETAILS = {
      8: {
        tagEn: '⚠️ Ashtama Shani (8th House Transit)',
        tagTe: '⚠️ అష్టమ శని (8వ స్థాన సంచారం)',
        eventEn: 'Unexpected delays, sudden workload shifts, heightened scrutiny, and the need for disciplined health, financial, and travel pacing.',
        eventTe: 'అనూహ్య ఆటంకాలు, పని ఒత్తిడి, ఆరోగ్య మరియు ఆర్థిక విషయాలలో జాగ్రత్త, ఓర్పు అవసరమయ్యే కాలం.',
        mindEn: 'Personality becomes more guarded, introspective, and serious. You may feel tested by delays or misunderstandings, pushing you to drop superficial habits and rely on patience, humility, and steady routine.',
        mindTe: 'మనస్తత్వం గంభీరంగా, లోతుగా ఆలోచించే విధంగా మారుతుంది. ఆలస్యాల వల్ల సహన పరీక్ష ఎదురైనా, క్రమశిక్షణ మరియు ఆధ్యాత్మిక నిబ్బరం పెరుగుతాయి.'
      },
      4: {
        tagEn: '⚠️ Ardhashtama Shani (4th House Transit)',
        tagTe: '⚠️ అర్ధాష్టమ శని (4వ స్థాన సంచారం)',
        eventEn: 'Changes around home, family responsibilities, property/vehicle maintenance, or workplace restructuring.',
        eventTe: 'గృహ, కుటుంబ బాధ్యతలు, వాహన/ఆస్తి విషయాలు లేదా ఉద్యోగ మార్పులపై దృష్టి పెరిగే కాలం.',
        mindEn: 'Personality turns inward toward emotional security and domestic duty. You may feel heavier mental responsibility at home and seek quiet stability over social excitement.',
        mindTe: 'కుటుంబ భద్రత, ఇంటి బాధ్యతలపై మనస్సు ఎక్కువగా కేంద్రీకృతమవుతుంది; ప్రశాంతత కోసం ప్రయత్నిస్తారు.'
      },
      12: {
        tagEn: '🌙 Elinaati Shani — Phase 1 (12th House Rising)',
        tagTe: '🌙 ఏలినాటి శని — మొదటి దశ (12వ స్థానం)',
        eventEn: 'Rising expenses, sleep/routine adjustments, distant travel or relocation planning, and pruning non-essential commitments.',
        eventTe: 'ఖర్చుల పెరుగుదల, దూర ప్రయాణాలు, నిద్ర/దినచర్యలో మార్పులు మరియు అనవసర విషయాలను వదిలించుకునే దశ.',
        mindEn: 'Personality becomes reflective and slightly detached from noisy distractions, encouraging behind-the-scenes preparation and spiritual grounding.',
        mindTe: 'అంతర్ముఖ ఆలోచనలు పెరిగి, భవిష్యత్తు కోసం నిశ్శబ్దంగా ప్రణాళికలు వేసుకునే స్వభావం కనిపిస్తుంది.'
      },
      1: {
        tagEn: '🔥 Elinaati Shani — Phase 2 Peak (Janma Shani • 1st House)',
        tagTe: '🔥 ఏలినాటి శని — రెండవ దశ (జన్మ శని • 1వ స్థానం)',
        eventEn: 'Direct personal accountability, identity reinvention, stamina management, and major life decisions.',
        eventTe: 'వ్యక్తిగత బాధ్యతలు, ఆత్మపరిశీలన, ఆరోగ్య సంరక్షణ మరియు జీవితంలో కీలక నిర్ణయాలు తీసుకునే దశ.',
        mindEn: 'Personality becomes highly pragmatic, resilient, and self-reliant. Ego softens into maturity as you learn to pace energy and take full ownership of your path.',
        mindTe: 'వ్యక్తిత్వంలో పరిణతి, కఠిన శ్రమకు సిద్ధపడే తత్వం మరియు ఆత్మవిశ్వాసం బలపడతాయి.'
      },
      2: {
        tagEn: '⚖️ Elinaati Shani — Phase 3 Setting (2nd House)',
        tagTe: '⚖️ ఏలినాటి శని — మూడవ దశ (2వ స్థానం)',
        eventEn: 'Focus on savings discipline, family finances, measured speech, and consolidating hard-earned gains.',
        eventTe: 'పొదుపు, కుటుంబ ఆర్థిక క్రమశిక్షణ, ఆచితూచి మాట్లాడటం మరియు కష్టానికి ఫలితం అందుకునే దశ.',
        mindEn: 'Personality becomes cautious with words and money, valuing practical security, truthfulness, and long-term family stability.',
        mindTe: 'మాటలలో, ఆర్థిక వ్యవహారాలలో జాగ్రత్త మరియు కుటుంబ స్థిరత్వంపై దృష్టి పెరుగుతుంది.'
      },
      10: {
        tagEn: '🏔️ Dashama / Kantaka Shani (10th House Karma Transit)',
        tagTe: '🏔️ దశమ శని (10వ స్థాన కర్మ సంచారం)',
        eventEn: 'Heavy professional responsibility, leadership accountability, and slow-but-durable career advancement (not Ashtama Shani).',
        eventTe: 'వృత్తి, ఉద్యోగ బాధ్యతలు పెరిగి కఠోర శ్రమ ద్వారా స్థిరమైన పురోగతి లభించే దశ (ప్రస్తుతం అష్టమ శని కాదు).',
        mindEn: 'Personality becomes duty-bound, methodical, and results-driven. You prefer structured execution over shortcuts and earn lasting respect through persistence.',
        mindTe: 'కర్తవ్యనిష్ఠ, క్రమశిక్షణ మరియు పట్టుదలతో పనులు పూర్తి చేసే తత్వం పెరిగి ఉన్నత గుర్తింపు లభిస్తుంది.'
      }
    };

    function getAllPlanetsGocharaDetails(rashiIdx, dateObj, isTe) {
      const city = cities[selectedCityIndex] || cities[0];
      const pRef = getPanchangam(dateObj, city.tz);
      const jd = getJulianDay(dateObj);
      const ssP = getSuryaSiddhantaPlanets(jd);
      const rArr = isTe ? RASHIS_TE : RASHIS_EN;

      const planets = [
        {
          key: 'shani',
          name: isTe ? 'శని (Saturn)' : 'Shani (Saturn)',
          signIdx: Math.floor(ssP.satLon / 30),
          goodHouses: [3, 6, 11]
        },
        {
          key: 'guru',
          name: isTe ? 'గురువు (Jupiter)' : 'Guru (Jupiter)',
          signIdx: Math.floor(ssP.jupLon / 30),
          goodHouses: [2, 5, 7, 9, 11]
        },
        {
          key: 'rahu',
          name: isTe ? 'రాహువు (Rahu)' : 'Rahu (North Node)',
          signIdx: Math.floor(ssP.rahuLon / 30),
          goodHouses: [3, 6, 10, 11]
        },
        {
          key: 'ketu',
          name: isTe ? 'కేతువు (Ketu)' : 'Ketu (South Node)',
          signIdx: Math.floor(ssP.ketuLon / 30),
          goodHouses: [3, 6, 9, 11]
        },
        {
          key: 'surya',
          name: isTe ? 'రవి (Sun)' : 'Surya (Sun)',
          signIdx: pRef.sunRashiIdx,
          goodHouses: [3, 6, 10, 11]
        },
        {
          key: 'chandra',
          name: isTe ? 'చంద్రుడు (Moon)' : 'Chandra (Moon)',
          signIdx: pRef.rashiIdx,
          goodHouses: [1, 3, 6, 7, 10, 11]
        },
        {
          key: 'kuja',
          name: isTe ? 'కుజుడు (Mars)' : 'Kuja (Mars)',
          signIdx: Math.floor(ssP.marsLon / 30),
          goodHouses: [3, 6, 11]
        },
        {
          key: 'budha',
          name: isTe ? 'బుధుడు (Mercury)' : 'Budha (Mercury)',
          signIdx: Math.floor(ssP.mercLon / 30),
          goodHouses: [2, 4, 6, 8, 10, 11]
        },
        {
          key: 'shukra',
          name: isTe ? 'శుక్రుడు (Venus)' : 'Shukra (Venus)',
          signIdx: Math.floor(ssP.venLon / 30),
          goodHouses: [1, 2, 3, 4, 5, 8, 9, 11, 12]
        }
      ];

      return planets.map(pl => {
        const house = ((pl.signIdx - rashiIdx + 12) % 12) + 1;
        const signName = rArr[pl.signIdx];
        const isFavorable = pl.goodHouses.includes(house);

        if (pl.key === 'shani' && GOCHARA_SHANI_PHASE_DETAILS[house]) {
          const sp = GOCHARA_SHANI_PHASE_DETAILS[house];
          return {
            ...pl,
            house,
            signName,
            isFavorable: false,
            phaseBadge: isTe ? sp.tagTe : sp.tagEn,
            whatHappens: isTe ? sp.eventTe : sp.eventEn,
            personalityShift: isTe ? sp.mindTe : sp.mindEn
          };
        }

        const houseThemes = {
          1:  { en: 'Self-focus, vitality, personal image, and new initiatives.', te: 'ఆత్మవిశ్వాసం, ఆరోగ్యం, వ్యక్తిగత నిర్ణయాలు మరియు కొత్త ఆలోచనలు.' },
          2:  { en: 'Finances, family conversations, savings, and speech impact.', te: 'ధన వ్యవహారాలు, కుటుంబ చర్చలు, పొదుపు మరియు వాక్ ప్రభావం.' },
          3:  { en: 'Courage, short trips, sibling/peer support, and skill execution.', te: 'ధైర్యం, చిన్న ప్రయాణాలు, మిత్రుల సహకారం మరియు పనితనం.' },
          4:  { en: 'Home comfort, motherly care, property/vehicle matters, and inner peace.', te: 'గృహ సౌఖ్యం, మాతృ ఆశీర్వాదం, ఆస్తి/వాహన విషయాలు మరియు మనశ్శాంతి.' },
          5:  { en: 'Creativity, learning, children, romance, and strategic intellect.', te: 'సృజనాత్మకత, విద్య, సంతాన అభివృద్ధి మరియు విచక్షణా జ్ఞానం.' },
          6:  { en: 'Overcoming rivals, daily work discipline, service, and health routines.', te: 'పోటీని జయించడం, వృత్తి క్రమశిక్షణ, సేవ మరియు ఆరోగ్య జాగ్రత్తలు.' },
          7:  { en: 'Partnerships, marriage harmony, public dealings, and agreements.', te: 'వైవాహిక సామరస్యం, వ్యాపార భాగస్వామ్యాలు మరియు ప్రజా సంబంధాలు.' },
          8:  { en: 'Sudden changes, deep research, hidden stress, and cautious pacing.', te: 'ఆకస్మిక మార్పులు, పరిశోధన, ఒత్తిడి నియంత్రణ మరియు జాగ్రత్త.' },
          9:  { en: 'Fortune, higher wisdom, mentors/father, dharma, and pilgrimages.', te: 'అదృష్టం, ధర్మ చింతన, గురు/పితృ ఆశీర్వాదం మరియు తీర్థయాత్రలు.' },
          10: { en: 'Career visibility, authority, professional duties, and achievements.', te: 'వృత్తి ఉన్నతి, బాధ్యతలు, అధికారం మరియు ఉద్యోగ/వ్యాపార విజయాలు.' },
          11: { en: 'Income gains, fulfilled desires, social networks, and elder support.', te: 'ఆదాయ వృద్ధి, కోరికల సిద్ధి, మిత్రుల సహకారం మరియు లాభాలు.' },
          12: { en: 'Expenses, spiritual retreat, foreign/distant links, and letting go.', te: 'ఖర్చులు, ఆధ్యాత్మిక చింతన, దూర ప్రాంత సంబంధాలు మరియు విశ్రాంతి.' }
        };

        const personalityByPlanet = {
          shani: {
            favEn: 'Steady, patient, realistic, and disciplined—builds lasting results step by step.',
            favTe: 'సహనం, క్రమశిక్షణ మరియు వాస్తవిక దృక్పథంతో స్థిరమైన ఫలితాలు సాధిస్తారు.',
            cautEn: 'More serious, cautious, and duty-focused; benefits from patience and structured routines.',
            cautTe: 'గంభీరంగా, బాధ్యతాయుతంగా వ్యవహరిస్తారు; సహనం, క్రమశిక్షణతో ముందుకు సాగాలి.'
          },
          guru: {
            favEn: 'Optimistic, generous, wise, and growth-minded—attracts guidance and ethical clarity.',
            favTe: 'ఆశావాదం, జ్ఞాన తృష్ణ మరియు ఉదార స్వభావంతో పెద్దల మార్గదర్శకత్వం పొందుతారు.',
            cautEn: 'Reflective and philosophical; watch over-optimism or unnecessary spending while focusing on learning.',
            cautTe: 'ఆత్మపరిశీలన పెరుగుతుంది; అనవసర ఖర్చులు తగ్గించి జ్ఞాన సాధనపై దృష్టి పెడతారు.'
          },
          rahu: {
            favEn: 'Ambitious, innovative, bold, and unconventional—quick to spot emerging opportunities.',
            favTe: 'ఉన్నత ఆశయాలు, కొత్త ఆలోచనలు మరియు వినూత్న అవకాశాలను అందిపుచ్చుకునే తత్వం పెరుగుతుంది.',
            cautEn: 'Restless, intensely driven, or experimental; stay grounded and verify details before big leaps.',
            cautTe: 'మనస్సు వేగంగా, ఆత్రుతగా కదులుతుంది; తొందరపాటు నిర్ణయాలకు దూరంగా ఉండి విచక్షణతో వ్యవహరించాలి.'
          },
          ketu: {
            favEn: 'Detached, analytical, intuitive, and spiritually focused—cuts through distractions cleanly.',
            favTe: 'నిర్మలమైన ఆలోచన, లోతైన విశ్లేషణ మరియు ఆధ్యాత్మిక ఏకాగ్రత బలపడతాయి.',
            cautEn: 'Introspective, minimalist, or aloof from routine chatter; favors quiet focus over social noise.',
            cautTe: 'అంతర్ముఖులై నిశ్శబ్దంగా ఆలోచిస్తారు; అనవసర వివాదాలకు దూరంగా ఉంటారు.'
          },
          surya: {
            favEn: 'Confident, decisive, dignified, and leadership-oriented.',
            favTe: 'ఆత్మవిశ్వాసం, నాయకత్వ లక్షణాలు మరియు స్పష్టమైన నిర్ణయాధికారం కనిపిస్తాయి.',
            cautEn: 'More self-protective or sensitive to authority; balance pride with calm diplomacy.',
            cautTe: 'ఆత్మగౌరవం పట్ల సున్నితంగా ఉంటారు; సహనంతో వ్యవహరించడం మేలు.'
          },
          chandra: {
            favEn: 'Emotionally balanced, adaptable, receptive, and socially harmonious.',
            favTe: 'మనస్సు ప్రశాంతంగా, ఉత్సాహంగా ఉండి అందరితో కలుపుగోలుగా వ్యవహరిస్తారు.',
            cautEn: 'More emotionally sensitive or reflective (especially in H8 Ashtama Chandra); avoid rushed reactions.',
            cautTe: 'భావోద్వేగాలు ఎక్కువగా ఉంటాయి (ముఖ్యంగా అష్టమ చంద్రునిలో); ప్రశాంతంగా నిర్ణయాలు తీసుకోవాలి.'
          },
          kuja: {
            favEn: 'Energetic, courageous, proactive, and quick to execute tasks.',
            favTe: 'ఉత్సాహం, ధైర్యం మరియు పనులను వేగంగా పూర్తి చేసే చురుకుదనం పెరుగుతాయి.',
            cautEn: 'Assertive or impatient; channel high energy into disciplined work and avoid heated arguments.',
            cautTe: 'ఆవేశం, తొందరపాటు పెరిగే అవకాశం ఉంది; శక్తిని నిర్మాణాత్మక పనులపై పెట్టాలి.'
          },
          budha: {
            favEn: 'Articulate, witty, analytical, and sharp in planning and communication.',
            favTe: 'వాక్చాతుర్యం, విశ్లేషణాత్మక బుద్ధి మరియు ప్రణాళికా నైపుణ్యం మెరుగుపడతాయి.',
            cautEn: 'Over-analytical or mentally busy; double-check messages, contracts, and financial details.',
            cautTe: 'ఆలోచనలు ఎక్కువగా ఉంటాయి; ముఖ్యమైన పత్రాలు, ఆర్థిక విషయాలను ఒకటికి రెండుసార్లు సరిచూసుకోవాలి.'
          },
          shukra: {
            favEn: 'Warm, appreciative, artistic, and harmony-seeking in relationships.',
            favTe: 'మృదుస్వభావం, కళాభిరుచి మరియు కుటుంబ, మిత్రులతో ఆనందకర అనుబంధం పెరుగుతాయి.',
            cautEn: 'Comfort-seeking or emotionally indulgent; keep discretionary spending and expectations balanced.',
            cautTe: 'సౌకర్యాలపై ఆసక్తి పెరుగుతుంది; ఖర్చులు, అంచనాలను సమతుల్యంగా ఉంచుకోవాలి.'
          }
        };

        const th = houseThemes[house];
        const pb = personalityByPlanet[pl.key];
        const phaseBadge = isFavorable
          ? (isTe ? `✅ శుభ గోచారం (H${house})` : `✅ Supportive Transit (H${house})`)
          : (isTe ? `⚖️ జాగ్రత్త / పరిశీలన (H${house})` : `⚖️ Mindful Transit (H${house})`);

        return {
          ...pl,
          house,
          signName,
          isFavorable,
          phaseBadge,
          whatHappens: isTe ? th.te : th.en,
          personalityShift: isFavorable ? (isTe ? pb.favTe : pb.favEn) : (isTe ? pb.cautTe : pb.cautEn)
        };
      });
    }

    function buildGocharaTransitHtml(rashiIdx, personLabel = '') {
      const isTe = currentLang === 'te';
      const rArr = isTe ? RASHIS_TE : RASHIS_EN;
      const targetRashiName = rArr[rashiIdx] || '';
      const allGochara = getAllPlanetsGocharaDetails(rashiIdx, selectedDate, isTe);
      const shaniItem = allGochara.find(x => x.key === 'shani');
      const headerTitle = personLabel
        ? (isTe ? `${personLabel} (${targetRashiName}) — నవగ్రహ గోచార & స్వభావ విశ్లేషణ` : `${personLabel} (${targetRashiName}) — 9-Planet Gochara & Personality`)
        : (isTe ? `${targetRashiName} — నవగ్రహ గోచార & స్వభావ విశ్లేషణ` : `${targetRashiName} — 9-Planet Gochara & Personality`);

      const cardsHtml = allGochara.map(g => `
        <div class="p-2.5 rounded-xl bg-black/35 border ${g.key === 'shani' ? 'border-amber-400/45' : (g.isFavorable ? 'border-emerald-400/25' : 'border-white/10')} space-y-1">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <span class="font-bold text-amber-200">${g.name}</span>
              <span class="text-slate-400 text-[10px] ml-1">• ${g.signName} (H${g.house})</span>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${g.isFavorable ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-200'}">${g.phaseBadge}</span>
          </div>
          <div class="text-[11px] text-slate-200 leading-snug"><strong class="text-sky-300">${isTe ? 'ఈ దశలో జరిగే ఫలితాలు:' : 'What Happens in This Phase:'}</strong> ${g.whatHappens}</div>
          <div class="text-[11px] text-slate-300 leading-snug"><strong class="text-purple-300">${isTe ? 'వ్యక్తిత్వం & ప్రవర్తన:' : 'Personality & Behavior:'}</strong> ${g.personalityShift}</div>
        </div>
      `).join('');

      return `
        <div class="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-400/30 space-y-2.5 text-[11px]">
          <div class="flex items-center justify-between gap-2 flex-wrap border-b border-white/10 pb-2">
            <span class="font-bold text-indigo-200">🌌 ${headerTitle} (${datePicker.value})</span>
          </div>
          ${shaniItem ? `
            <div class="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 space-y-1">
              <div class="font-bold text-amber-300 text-xs">${shaniItem.phaseBadge} — ${shaniItem.signName}</div>
              <div class="text-slate-100 leading-snug">${shaniItem.whatHappens}</div>
              <div class="text-amber-100/90 leading-snug"><strong>${isTe ? 'మానసిక స్థితి:' : 'Mindset:'}</strong> ${shaniItem.personalityShift}</div>
            </div>
          ` : ''}
          <div class="space-y-2">${cardsHtml}</div>
        </div>
      `;
    }

    // Multi-Temple Yatra Route Planner (Scoped per signed-in user)
    let yatraStopIds = [];
    function loadScopedYatraStops() {
      try {
        const savedY = JSON.parse(localStorage.getItem(getScopedStorageKey('panchtattva_yatra_ids_v2')) || '[]');
        yatraStopIds = Array.isArray(savedY) ? savedY : [];
      } catch (e) { yatraStopIds = []; }
    }
    loadScopedYatraStops();

    function persistScopedYatraStops() {
      try { localStorage.setItem(getScopedStorageKey('panchtattva_yatra_ids_v2'), JSON.stringify(yatraStopIds)); } catch (e) {}
      if (typeof syncUserNodeToFirebase === 'function') {
        syncUserNodeToFirebase('yatraStops', yatraStopIds);
      }
    }

    window.toggleYatraStop = (templeId) => {
      const idx = yatraStopIds.indexOf(templeId);
      if (idx >= 0) yatraStopIds.splice(idx, 1);
      else if (yatraStopIds.length < 6) yatraStopIds.push(templeId);
      persistScopedYatraStops(); if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage('Yatra Stop Toggled');
      renderYatraPlanner();
      renderTemples();
    };

    window.clearYatraStops = () => {
      yatraStopIds = [];
      persistScopedYatraStops();
      renderYatraPlanner();
      renderTemples();
    };

    function renderYatraPlanner() {
      const body = document.getElementById('yatraPlannerBody');
      if (!body) return;
      const stops = yatraStopIds.map(id => BASE_TEMPLES.find(t => t.id === id)).filter(Boolean);
      if (!stops.length) {
        body.innerHTML = `<p class="text-[11px] text-slate-400">Tap <strong class="text-amber-300">+ Yatra</strong> on up to 6 temples below to build an ordered pilgrimage route with total distance and multi-stop Google Maps navigation.</p>`;
        return;
      }
      let prevLat = userOrigin.lat, prevLon = userOrigin.lon, totalKm = 0;
      const legsHtml = stops.map((st, idx) => {
        const legKm = estimateTempleRoadKm(prevLat, prevLon, st);
        totalKm += legKm;
        prevLat = st.lat; prevLon = st.lon;
        return `
          <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 text-[11px]">
            <div class="min-w-0 truncate">
              <span class="font-mono text-amber-300 font-bold">#${idx + 1}</span>
              <span class="text-white font-semibold ml-1">${st.name}</span>
              <span class="text-slate-400 text-[10px] ml-1">(+${legKm} km)</span>
            </div>
            <button type="button" onclick="toggleYatraStop('${st.id}')" class="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 shrink-0">✕</button>
          </div>
        `;
      }).join('');

      const dest = stops[stops.length - 1];
      const waypts = stops.slice(0, -1).map(s => `${s.lat},${s.lon}`).join('|');
      const destParam = encodeURIComponent(dest.googlePlaceName || `${dest.name}, ${dest.district || ''}, ${dest.state || 'India'}`);
      const destPidParam = dest.googlePlaceId ? `&destination_place_id=${encodeURIComponent(dest.googlePlaceId)}` : '';
      const wpNames = stops.slice(0, -1).map(s => s.googlePlaceName || `${s.name}, ${s.state || 'India'}`).join('|');
      const wpPidList = stops.slice(0, -1).map(s => s.googlePlaceId || '').filter(Boolean);
      const wpPidParam = (wpPidList.length === stops.length - 1 && wpPidList.length > 0) ? `&waypoint_place_ids=${encodeURIComponent(wpPidList.join('|'))}` : '';
      const multiMapUrl = `https://www.google.com/maps/dir/?api=1&origin=${userOrigin.lat},${userOrigin.lon}&destination=${destParam}${destPidParam}${wpNames ? '&waypoints=' + encodeURIComponent(wpNames) : ''}${wpPidParam}&travelmode=driving`;

      body.innerHTML = `
        <div class="space-y-1.5">
          ${legsHtml}
          <div class="flex items-center justify-between pt-1.5 border-t border-white/10 text-[11px]">
            <span class="text-emerald-300 font-bold">Total Route (${stops.length} shrines): ~${totalKm} km</span>
            <a href="${multiMapUrl}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-xl bg-emerald-500 text-slate-950 font-bold text-[11px]">🗺️ Open Multi-Stop Route ↗</a>
          </div>
        </div>
      `;
    }

    function getTempleFieldTips(t) {
      const id = (t.id || '').toLowerCase();
      const name = (t.name || '').toLowerCase();
      const state = t.state || '';
      if (id === 't_0_sri_venkateswara_swa' || (name.includes('tirumala') && !name.includes('dwaraka'))) {
        return 'TTD Tirumala rules: Traditional attire mandatory (Dhoti/Kurta for men; Saree/Salwar with dupatta for women). Free Sarva Darshan tokens and ₹300 Special Entry Darshan tickets are issued via TTD.';
      }
      if (state === 'Kerala' && (t.tier === 'TIER1' || name.includes('padmanabhaswamy') || name.includes('guruvayur') || name.includes('vadakkunnathan'))) {
        return 'Traditional Kerala temple dress code applies at major Kshetras (Mundu/Dhoti for men; Saree/Long skirt & blouse for women). General darshan is free.';
      }
      if (name.includes('srisailam') || name.includes('ahobilam') || name.includes('yadadri') || name.includes('simhachalam')) {
        return 'Hill/ghat shrine: General Sarva Darshan is available; optional Sparsha/Abhishekam seva tickets can be booked at the temple counter or official Devasthanam portal.';
      }
      return 'General Sarva Darshan is open to all devotees; modest attire is recommended. Check local temple counter timings for special Abhishekam or Archana sevas.';
    }

    // Calendar Vratam Filter
    let activeCalVratFilter = 'ALL';
    window.setCalVratFilter = (mode) => {
      activeCalVratFilter = mode;
      document.querySelectorAll('.calvrat-chip').forEach(btn => {
        const active = btn.dataset.calvrat === mode;
        btn.className = `calvrat-chip px-2 py-0.5 rounded-full text-[10px] shrink-0 ${active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}`;
      });
      renderCalendar();
      if (currentLang === "te") enforcePureTeluguDom();
    };


    const INDIA_DIVISIONS = {"Telangana": {"Medchal-Malkajgiri": {"Alwal": ["Macha Bolarum - 133", "Alwal - 132", "Venkatapuram - 134"], "Malkajgiri": ["Malkajgiri - 136", "Gautam Nagar - 137", "Neredmet - 135"], "Quthbullapur": ["Jeedimetla - 129", "Suraram - 128", "Chintal - 130"], "Kukatpally": ["Kukatpally - 114", "Allwyn Colony - 115", "Moosapet - 116"]}, "Hyderabad": {"Secunderabad": ["Trimulgherry - 131", "Bolarum / Cantonment", "Addagutta - 147", "Metuguda - 144", "Sitaphalmandi - 145"], "Khairatabad": ["Jubilee Hills - 91", "Banjara Hills - 92", "Khairatabad - 93", "Somajiguda - 94"], "Amberpet": ["Amberpet - 22", "Kachiguda - 24", "Golnaka - 23"], "Charminar": ["Charminar - 54", "Falaknuma - 57", "Pathergatti - 52"], "Nampally": ["Nampally - 75", "Goshamahal - 76", "Malakpet - 25"]}, "Yadadri Bhuvanagiri": {"Yadagirigutta": ["Yadadri Hilltop", "Raigir", "Vangapally"], "Bhongir": ["Bhongir Town", "Bommalaramaram", "Bibinagar"]}, "Hanamkonda": {"Hanamkonda": ["Hanamkonda Central", "Subedari", "Kazipet"], "Mulugu": ["Ramappa / Palampet", "Venkatapur", "Laknavaram"]}, "Warangal": {"Warangal": ["Warangal Fort", "Bhadrakali Bund", "Matwada"]}, "Bhadradri Kothagudem": {"Bhadrachalam": ["Bhadrachalam Town", "Parnasala", "Dummugudem"]}, "Rajanna Sircilla": {"Vemulawada": ["Vemulawada Town", "Konaraopeta", "Boinpalli"]}, "Nirmal": {"Basar": ["Basar Saraswati Kshetra", "Mudhole", "Tanoor"]}, "Jogulamba Gadwal": {"Alampur": ["Alampur Town", "Undavelli / Sangamam", "Beechupally"]}, "Jagtial": {"Jagtial": ["Kondagattu Ghat", "Dharmapuri", "Mallial"]}, "Jayashankar Bhupalpally": {"Mahadevpur": ["Kaleshwaram Sangamam", "Mahadevpur Town"]}, "Siddipet": {"Komuravelli": ["Komuravelli Mallanna", "Wargal Saraswati"]}, "Rangareddy": {"Moinabad": ["Chilkur", "Moinabad Town"], "Hayathnagar": ["Sanghi Nagar", "Ramoji Corridor", "Abdullapurmet"]}}, "Andhra Pradesh": {"Tirupati": {"Tirumala": ["Tirumala Hilltop", "Papavinasam / Akasa Ganga", "Silathoranam"], "Tirupati Urban": ["Tirupati Central", "Tiruchanur", "Kapila Theertham"], "Srikalahasti": ["Srikalahasti Town", "Bharadwaja Theertham"]}, "Nandyal": {"Srisailam": ["Srisailam Hilltop", "Pathala Ganga", "Sakshi Ganapati"], "Mahanandi": ["Mahanandi Kshetra", "Nandyal Town"], "Ahobilam": ["Lower Ahobilam", "Upper Ahobilam"]}, "Vijayawada": {"Vijayawada Central": ["Indrakeeladri Hill", "One Town / Bhavani Island", "Benz Circle"]}, "Visakhapatnam": {"Pendurthi / Simhachalam": ["Simhagiri Hilltop", "Pendurthi", "Gopalapatnam"], "Visakhapatnam Urban": ["RK Beach / Kailasagiri", "Rushikonda", "MVP Colony"]}, "Kakinada": {"Annavaram": ["Ratnagiri Hilltop", "Annavaram Town"], "Pithapuram": ["Pithapuram Shakti Peetha", "Pada Gaya"]}, "Konaseema": {"Draksharama": ["Draksharama Pancharama", "Kotipalli"], "Antarvedi": ["Antarvedi Sangamam", "Narasapur / Palakollu"]}, "Eluru": {"Dwaraka Tirumala": ["Chinna Tirupati Hill", "Bhimadole"]}, "Guntur": {"Mangalagiri": ["Mangalagiri Hilltop", "Tenali"]}, "Palnadu": {"Amaravati": ["Amaravati Riverfront", "Dharanikota"]}, "West Godavari": {"Bhimavaram": ["Bhimavaram Town", "Undi"]}, "Srikakulam": {"Arasavalli": ["Arasavalli Surya Kshetra", "Srikurmam"]}, "Nellore": {"Nellore": ["Nellore Pennar Bank", "Kavali"]}, "Anantapur": {"Guntakal": ["Kasapuram", "Gooty"]}, "Kurnool": {"Mantralayam": ["Mantralayam Tungabhadra", "Yemmiganur"]}, "Sri Sathya Sai": {"Lepakshi": ["Lepakshi Heritage", "Hindupur", "Puttaparthi"]}, "Chittoor": {"Kanipakam": ["Kanipakam Temple", "Chittoor Town"]}}, "Tamil Nadu": {"Madurai": {"Madurai North": ["Meenakshi Temple Ward", "Goripalayam", "Thirumalai Nayak"]}, "Ramanathapuram": {"Rameswaram": ["Rameswaram Island", "Dhanushkodi"]}, "Tiruchirappalli": {"Srirangam": ["Srirangam Island", "Thiruvanaikaval", "Rockfort"]}, "Thanjavur": {"Thanjavur": ["Big Temple Ward", "Kumbakonam", "Swamimalai"]}, "Tiruvannamalai": {"Tiruvannamalai": ["Arunachaleswarar Girivalam", "Chengam"]}, "Cuddalore": {"Chidambaram": ["Thillai Nataraja Ward", "Bhuvanagiri"]}, "Kanchipuram": {"Kanchipuram": ["Ekambareswarar / Kamakshi Ward", "Varadaraja Perumal"]}, "Dindigul": {"Palani": ["Palani Hilltop", "Kodaikanal"]}, "Thoothukudi": {"Tiruchendur": ["Tiruchendur Seashore", "Tuticorin"]}, "Chennai": {"Mylapore": ["Mylapore Tank", "Triplicane", "Adyar"]}, "Tirunelveli": {"Tirunelveli": ["Nellaiappar Ward", "Palayamkottai"]}, "Kanyakumari": {"Kanyakumari": ["Triveni Sangamam", "Suchindram", "Nagercoil"]}, "Mayiladuthurai": {"Sirkazhi": ["Vaitheeswaran Koil", "Thirukadaiyur"]}, "Karaikal": {"Thirunallar": ["Thirunallar Sani Kshetra", "Karaikal Town"]}, "Coimbatore": {"Coimbatore North": ["Marudhamalai", "Karamadai", "Gandhipuram"]}, "Virudhunagar": {"Srivilliputhur": ["Andal Temple Ward", "Rajapalayam"]}, "Chengalpattu": {"Mahabalipuram": ["Shore Temple Ward", "Thirukazhukundram"]}, "Ranipet": {"Sholinghur": ["Sholinghur Hill", "Arakkonam"]}, "Tiruvallur": {"Tiruttani": ["Tiruttani Hill", "Tiruvallur Town"]}}, "Karnataka": {"Vijayanagara": {"Hospet": ["Hampi Virupaksha", "Kamalapur", "Anjanadri"]}, "Udupi": {"Udupi": ["Car Street Krishna Matha", "Malpe"], "Kollur": ["Kollur Mookambika", "Byndoor"]}, "Dakshina Kannada": {"Kadaba": ["Kukke Subramanya", "Subrahmanya"], "Belthangady": ["Dharmasthala", "Ujire"], "Mangaluru": ["Kadri", "Kateel", "Hampankatta"]}, "Uttara Kannada": {"Bhatkal": ["Murudeshwar Coast", "Bhatkal"], "Kumta": ["Gokarna Mahabaleshwar", "Om Beach"], "Sirsi": ["Sirsi Town", "Banavasi"]}, "Mysuru": {"Mysuru": ["Chamundi Hills", "Mysore Palace", "Nanjangud"]}, "Chikkamagaluru": {"Sringeri": ["Sringeri Tunga Bank", "Horanadu", "Kalasa"]}, "Hassan": {"Belur": ["Belur Temple Ward", "Halebidu"]}, "Mandya": {"Srirangapatna": ["Srirangapatna Island", "Melukote"]}, "Bengaluru": {"Bengaluru North": ["Rajajinagar / ISKCON", "Malleshwaram", "Yesvantpur"], "Bengaluru South": ["Basavanagudi Bull Temple", "Jayanagar", "Lalbagh"]}, "Bagalkot": {"Badami": ["Badami Caves", "Pattadakal", "Aihole"]}, "Tumakuru": {"Tumakuru": ["Devarayanadurga", "Siddaganga"]}}, "Kerala": {"Thiruvananthapuram": {"Thiruvananthapuram": ["Fort / Padmanabhaswamy", "Attukal", "Varkala"]}, "Pathanamthitta": {"Ranni": ["Sabarimala / Pamba", "Nilakkal"], "Kozhencherry": ["Aranmula", "Thiruvalla"]}, "Thrissur": {"Chavakkad": ["Guruvayur", "Mammiyoor"], "Thrissur": ["Thekkinkadu Maidan", "Kodungallur", "Thiruvilwamala"]}, "Ernakulam": {"Kanayannur": ["Chottanikkara", "Tripunithura", "Ernakulam"]}, "Alappuzha": {"Ambalappuzha": ["Ambalappuzha", "Alleppey"], "Karthikappally": ["Mannarasala", "Haripad"]}, "Kollam": {"Kottarakkara": ["Kottarakkara", "Kollam"]}, "Wayanad": {"Mananthavady": ["Thirunelli", "Kalpetta"]}, "Kasaragod": {"Kasaragod": ["Ananthapura", "Bekal"]}, "Kannur": {"Taliparamba": ["Taliparamba", "Parassinikadavu", "Kannur"]}, "Malappuram": {"Tirur": ["Tirunavaya", "Kottakkal"]}}};
    const FEST_50YR = {"2026": [{"date": "2026-01-14", "key": "bhogi"}, {"date": "2026-01-15", "key": "sankranti"}, {"date": "2026-01-16", "key": "kanuma"}, {"date": "2026-01-23", "key": "vasant_panchami"}, {"date": "2026-01-25", "key": "ratha_saptami"}, {"date": "2026-01-26", "key": "republic_day"}, {"date": "2026-01-29", "key": "bhishma_ekadashi"}, {"date": "2026-02-15", "key": "maha_shivaratri"}, {"date": "2026-03-03", "key": "holi"}, {"date": "2026-03-19", "key": "ugadi"}, {"date": "2026-03-20", "key": "eid_ul_fitr"}, {"date": "2026-03-27", "key": "rama_navami"}, {"date": "2026-04-03", "key": "good_friday"}, {"date": "2026-04-20", "key": "akshaya_tritiya"}, {"date": "2026-05-01", "key": "narasimha_jayanti"}, {"date": "2026-05-12", "key": "hanuman_jayanti"}, {"date": "2026-05-27", "key": "bakrid_eid_al_adha"}, {"date": "2026-07-16", "key": "toli_ekadashi"}, {"date": "2026-07-29", "key": "guru_purnima"}, {"date": "2026-08-02", "key": "telangana_bonalu"}, {"date": "2026-08-15", "key": "independence_day"}, {"date": "2026-08-17", "key": "naga_panchami"}, {"date": "2026-08-21", "key": "varalakshmi"}, {"date": "2026-08-28", "key": "raksha_bandhan"}, {"date": "2026-09-04", "key": "janmashtami"}, {"date": "2026-09-14", "key": "vinayaka_chavithi"}, {"date": "2026-10-02", "key": "gandhi_jayanti"}, {"date": "2026-10-10", "key": "mahalaya_amavasya"}, {"date": "2026-10-10", "key": "bathukamma_start"}, {"date": "2026-10-18", "key": "saddula_bathukamma"}, {"date": "2026-10-20", "key": "vijaya_dashami"}, {"date": "2026-10-28", "key": "atla_tadde"}, {"date": "2026-11-08", "key": "deepavali"}, {"date": "2026-11-13", "key": "nagula_chavithi"}, {"date": "2026-11-20", "key": "utthana_ekadashi"}, {"date": "2026-11-24", "key": "karthika_pournami"}, {"date": "2026-12-15", "key": "subrahmanya_shashthi"}, {"date": "2026-12-16", "key": "dhanurmasam_begins"}, {"date": "2026-12-20", "key": "vaikuntha_ekadashi"}, {"date": "2026-12-23", "key": "datta_jayanti"}, {"date": "2026-12-25", "key": "christmas_day"}], "2027": [{"date": "2027-01-14", "key": "bhogi"}, {"date": "2027-01-15", "key": "sankranti"}, {"date": "2027-01-16", "key": "kanuma"}, {"date": "2027-01-26", "key": "republic_day"}, {"date": "2027-02-11", "key": "vasant_panchami"}, {"date": "2027-02-13", "key": "ratha_saptami"}, {"date": "2027-02-17", "key": "bhishma_ekadashi"}, {"date": "2027-03-06", "key": "maha_shivaratri"}, {"date": "2027-03-10", "key": "eid_ul_fitr"}, {"date": "2027-03-22", "key": "holi"}, {"date": "2027-03-26", "key": "good_friday"}, {"date": "2027-04-07", "key": "ugadi"}, {"date": "2027-04-15", "key": "rama_navami"}, {"date": "2027-05-09", "key": "akshaya_tritiya"}, {"date": "2027-05-17", "key": "bakrid_eid_al_adha"}, {"date": "2027-05-18", "key": "narasimha_jayanti"}, {"date": "2027-05-31", "key": "hanuman_jayanti"}, {"date": "2027-07-14", "key": "toli_ekadashi"}, {"date": "2027-07-18", "key": "guru_purnima"}, {"date": "2027-07-25", "key": "telangana_bonalu"}, {"date": "2027-08-06", "key": "naga_panchami"}, {"date": "2027-08-13", "key": "varalakshmi"}, {"date": "2027-08-15", "key": "independence_day"}, {"date": "2027-08-17", "key": "raksha_bandhan"}, {"date": "2027-08-24", "key": "janmashtami"}, {"date": "2027-09-04", "key": "vinayaka_chavithi"}, {"date": "2027-09-30", "key": "mahalaya_amavasya"}, {"date": "2027-09-30", "key": "bathukamma_start"}, {"date": "2027-10-02", "key": "gandhi_jayanti"}, {"date": "2027-10-07", "key": "saddula_bathukamma"}, {"date": "2027-10-09", "key": "vijaya_dashami"}, {"date": "2027-10-17", "key": "atla_tadde"}, {"date": "2027-10-29", "key": "deepavali"}, {"date": "2027-11-02", "key": "nagula_chavithi"}, {"date": "2027-11-10", "key": "utthana_ekadashi"}, {"date": "2027-11-14", "key": "karthika_pournami"}, {"date": "2027-12-04", "key": "subrahmanya_shashthi"}, {"date": "2027-12-09", "key": "vaikuntha_ekadashi"}, {"date": "2027-12-13", "key": "datta_jayanti"}, {"date": "2027-12-16", "key": "dhanurmasam_begins"}, {"date": "2027-12-25", "key": "christmas_day"}], "2028": [{"date": "2028-01-15", "key": "sankranti"}, {"date": "2028-01-26", "key": "republic_day"}, {"date": "2028-02-03", "key": "ratha_saptami"}, {"date": "2028-02-24", "key": "maha_shivaratri"}, {"date": "2028-02-27", "key": "eid_ul_fitr"}, {"date": "2028-03-11", "key": "holi"}, {"date": "2028-03-27", "key": "ugadi"}, {"date": "2028-04-04", "key": "rama_navami"}, {"date": "2028-04-14", "key": "good_friday"}, {"date": "2028-05-05", "key": "bakrid_eid_al_adha"}, {"date": "2028-05-19", "key": "hanuman_jayanti"}, {"date": "2028-08-04", "key": "varalakshmi"}, {"date": "2028-08-13", "key": "janmashtami"}, {"date": "2028-08-15", "key": "independence_day"}, {"date": "2028-08-23", "key": "vinayaka_chavithi"}, {"date": "2028-09-18", "key": "mahalaya_amavasya"}, {"date": "2028-09-28", "key": "vijaya_dashami"}, {"date": "2028-10-02", "key": "gandhi_jayanti"}, {"date": "2028-10-18", "key": "deepavali"}, {"date": "2028-10-21", "key": "nagula_chavithi"}, {"date": "2028-11-02", "key": "karthika_pournami"}, {"date": "2028-11-27", "key": "vaikuntha_ekadashi"}, {"date": "2028-12-25", "key": "christmas_day"}], "2029": [{"date": "2029-01-15", "key": "sankranti"}, {"date": "2029-01-22", "key": "ratha_saptami"}, {"date": "2029-01-26", "key": "republic_day"}, {"date": "2029-02-12", "key": "maha_shivaratri"}, {"date": "2029-02-15", "key": "eid_ul_fitr"}, {"date": "2029-02-28", "key": "holi"}, {"date": "2029-03-30", "key": "good_friday"}, {"date": "2029-04-14", "key": "ugadi"}, {"date": "2029-04-23", "key": "rama_navami"}, {"date": "2029-04-24", "key": "bakrid_eid_al_adha"}, {"date": "2029-06-06", "key": "hanuman_jayanti"}, {"date": "2029-08-15", "key": "independence_day"}, {"date": "2029-08-24", "key": "varalakshmi"}, {"date": "2029-09-01", "key": "janmashtami"}, {"date": "2029-10-02", "key": "gandhi_jayanti"}, {"date": "2029-10-07", "key": "mahalaya_amavasya"}, {"date": "2029-10-16", "key": "vijaya_dashami"}, {"date": "2029-11-06", "key": "deepavali"}, {"date": "2029-11-09", "key": "nagula_chavithi"}, {"date": "2029-11-21", "key": "karthika_pournami"}, {"date": "2029-12-16", "key": "vaikuntha_ekadashi"}, {"date": "2029-12-25", "key": "christmas_day"}], "2030": [{"date": "2030-01-15", "key": "sankranti"}, {"date": "2030-01-26", "key": "republic_day"}, {"date": "2030-02-04", "key": "eid_ul_fitr"}, {"date": "2030-02-09", "key": "ratha_saptami"}, {"date": "2030-03-03", "key": "maha_shivaratri"}, {"date": "2030-03-19", "key": "holi"}, {"date": "2030-04-03", "key": "ugadi"}, {"date": "2030-04-12", "key": "rama_navami"}, {"date": "2030-04-13", "key": "bakrid_eid_al_adha"}, {"date": "2030-04-19", "key": "good_friday"}, {"date": "2030-05-26", "key": "hanuman_jayanti"}, {"date": "2030-08-09", "key": "varalakshmi"}, {"date": "2030-08-15", "key": "independence_day"}, {"date": "2030-08-21", "key": "janmashtami"}, {"date": "2030-09-01", "key": "vinayaka_chavithi"}, {"date": "2030-09-27", "key": "mahalaya_amavasya"}, {"date": "2030-10-02", "key": "gandhi_jayanti"}, {"date": "2030-10-06", "key": "vijaya_dashami"}, {"date": "2030-10-26", "key": "deepavali"}, {"date": "2030-10-30", "key": "nagula_chavithi"}, {"date": "2030-11-10", "key": "karthika_pournami"}, {"date": "2030-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2030-12-25", "key": "christmas_day"}], "2031": [{"date": "2031-01-15", "key": "sankranti"}, {"date": "2031-01-25", "key": "eid_ul_fitr"}, {"date": "2031-01-26", "key": "republic_day"}, {"date": "2031-01-29", "key": "ratha_saptami"}, {"date": "2031-02-20", "key": "maha_shivaratri"}, {"date": "2031-03-09", "key": "holi"}, {"date": "2031-03-24", "key": "ugadi"}, {"date": "2031-04-01", "key": "rama_navami"}, {"date": "2031-04-03", "key": "bakrid_eid_al_adha"}, {"date": "2031-04-11", "key": "good_friday"}, {"date": "2031-05-16", "key": "hanuman_jayanti"}, {"date": "2031-08-01", "key": "varalakshmi"}, {"date": "2031-08-10", "key": "janmashtami"}, {"date": "2031-08-15", "key": "independence_day"}, {"date": "2031-09-20", "key": "vinayaka_chavithi"}, {"date": "2031-10-02", "key": "gandhi_jayanti"}, {"date": "2031-10-16", "key": "mahalaya_amavasya"}, {"date": "2031-10-25", "key": "vijaya_dashami"}, {"date": "2031-11-14", "key": "deepavali"}, {"date": "2031-11-18", "key": "nagula_chavithi"}, {"date": "2031-11-28", "key": "karthika_pournami"}, {"date": "2031-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2031-12-25", "key": "christmas_day"}], "2032": [{"date": "2032-01-14", "key": "eid_ul_fitr"}, {"date": "2032-01-15", "key": "sankranti"}, {"date": "2032-01-26", "key": "republic_day"}, {"date": "2032-02-17", "key": "ratha_saptami"}, {"date": "2032-03-10", "key": "maha_shivaratri"}, {"date": "2032-03-22", "key": "bakrid_eid_al_adha"}, {"date": "2032-03-26", "key": "good_friday"}, {"date": "2032-03-27", "key": "holi"}, {"date": "2032-04-19", "key": "rama_navami"}, {"date": "2032-06-03", "key": "hanuman_jayanti"}, {"date": "2032-08-15", "key": "independence_day"}, {"date": "2032-08-20", "key": "varalakshmi"}, {"date": "2032-08-28", "key": "janmashtami"}, {"date": "2032-09-09", "key": "vinayaka_chavithi"}, {"date": "2032-10-02", "key": "gandhi_jayanti"}, {"date": "2032-10-04", "key": "mahalaya_amavasya"}, {"date": "2032-10-14", "key": "vijaya_dashami"}, {"date": "2032-11-03", "key": "deepavali"}, {"date": "2032-11-07", "key": "nagula_chavithi"}, {"date": "2032-11-17", "key": "karthika_pournami"}, {"date": "2032-12-13", "key": "vaikuntha_ekadashi"}, {"date": "2032-12-25", "key": "christmas_day"}], "2033": [{"date": "2033-01-03", "key": "eid_ul_fitr"}, {"date": "2033-01-15", "key": "sankranti"}, {"date": "2033-01-26", "key": "republic_day"}, {"date": "2033-02-06", "key": "ratha_saptami"}, {"date": "2033-02-28", "key": "maha_shivaratri"}, {"date": "2033-03-12", "key": "bakrid_eid_al_adha"}, {"date": "2033-03-16", "key": "holi"}, {"date": "2033-03-31", "key": "ugadi"}, {"date": "2033-04-08", "key": "rama_navami"}, {"date": "2033-04-15", "key": "good_friday"}, {"date": "2033-05-24", "key": "hanuman_jayanti"}, {"date": "2033-08-15", "key": "independence_day"}, {"date": "2033-08-17", "key": "janmashtami"}, {"date": "2033-08-29", "key": "vinayaka_chavithi"}, {"date": "2033-09-23", "key": "mahalaya_amavasya"}, {"date": "2033-10-02", "key": "gandhi_jayanti"}, {"date": "2033-10-04", "key": "vijaya_dashami"}, {"date": "2033-10-23", "key": "deepavali"}, {"date": "2033-10-27", "key": "nagula_chavithi"}, {"date": "2033-11-06", "key": "karthika_pournami"}, {"date": "2033-12-02", "key": "vaikuntha_ekadashi"}, {"date": "2033-12-23", "key": "eid_ul_fitr"}, {"date": "2033-12-25", "key": "christmas_day"}], "2034": [{"date": "2034-01-15", "key": "sankranti"}, {"date": "2034-01-26", "key": "republic_day"}, {"date": "2034-01-26", "key": "ratha_saptami"}, {"date": "2034-02-18", "key": "maha_shivaratri"}, {"date": "2034-03-01", "key": "bakrid_eid_al_adha"}, {"date": "2034-03-05", "key": "holi"}, {"date": "2034-03-21", "key": "ugadi"}, {"date": "2034-03-28", "key": "rama_navami"}, {"date": "2034-04-07", "key": "good_friday"}, {"date": "2034-05-13", "key": "hanuman_jayanti"}, {"date": "2034-08-15", "key": "independence_day"}, {"date": "2034-08-25", "key": "varalakshmi"}, {"date": "2034-09-16", "key": "vinayaka_chavithi"}, {"date": "2034-10-02", "key": "gandhi_jayanti"}, {"date": "2034-10-12", "key": "mahalaya_amavasya"}, {"date": "2034-10-23", "key": "vijaya_dashami"}, {"date": "2034-11-11", "key": "deepavali"}, {"date": "2034-11-15", "key": "nagula_chavithi"}, {"date": "2034-12-12", "key": "eid_ul_fitr"}, {"date": "2034-12-25", "key": "christmas_day"}], "2035": [{"date": "2035-01-15", "key": "sankranti"}, {"date": "2035-01-26", "key": "republic_day"}, {"date": "2035-02-15", "key": "ratha_saptami"}, {"date": "2035-02-18", "key": "bakrid_eid_al_adha"}, {"date": "2035-03-08", "key": "maha_shivaratri"}, {"date": "2035-03-23", "key": "holi"}, {"date": "2035-03-23", "key": "good_friday"}, {"date": "2035-04-09", "key": "ugadi"}, {"date": "2035-04-16", "key": "rama_navami"}, {"date": "2035-06-01", "key": "hanuman_jayanti"}, {"date": "2035-08-15", "key": "independence_day"}, {"date": "2035-08-17", "key": "varalakshmi"}, {"date": "2035-08-26", "key": "janmashtami"}, {"date": "2035-09-05", "key": "vinayaka_chavithi"}, {"date": "2035-10-01", "key": "mahalaya_amavasya"}, {"date": "2035-10-02", "key": "gandhi_jayanti"}, {"date": "2035-10-12", "key": "vijaya_dashami"}, {"date": "2035-10-31", "key": "deepavali"}, {"date": "2035-11-04", "key": "nagula_chavithi"}, {"date": "2035-11-15", "key": "karthika_pournami"}, {"date": "2035-12-02", "key": "eid_ul_fitr"}, {"date": "2035-12-11", "key": "vaikuntha_ekadashi"}, {"date": "2035-12-25", "key": "christmas_day"}], "2036": [{"date": "2036-01-15", "key": "sankranti"}, {"date": "2036-01-26", "key": "republic_day"}, {"date": "2036-02-04", "key": "ratha_saptami"}, {"date": "2036-02-08", "key": "bakrid_eid_al_adha"}, {"date": "2036-02-26", "key": "maha_shivaratri"}, {"date": "2036-03-12", "key": "holi"}, {"date": "2036-03-28", "key": "ugadi"}, {"date": "2036-04-05", "key": "rama_navami"}, {"date": "2036-04-11", "key": "good_friday"}, {"date": "2036-05-21", "key": "hanuman_jayanti"}, {"date": "2036-08-15", "key": "independence_day"}, {"date": "2036-08-15", "key": "janmashtami"}, {"date": "2036-08-25", "key": "vinayaka_chavithi"}, {"date": "2036-09-20", "key": "mahalaya_amavasya"}, {"date": "2036-09-29", "key": "vijaya_dashami"}, {"date": "2036-10-02", "key": "gandhi_jayanti"}, {"date": "2036-10-19", "key": "deepavali"}, {"date": "2036-10-23", "key": "nagula_chavithi"}, {"date": "2036-11-20", "key": "eid_ul_fitr"}, {"date": "2036-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2036-12-25", "key": "christmas_day"}], "2037": [{"date": "2037-01-15", "key": "sankranti"}, {"date": "2037-01-24", "key": "ratha_saptami"}, {"date": "2037-01-26", "key": "republic_day"}, {"date": "2037-01-27", "key": "bakrid_eid_al_adha"}, {"date": "2037-02-14", "key": "maha_shivaratri"}, {"date": "2037-03-18", "key": "ugadi"}, {"date": "2037-03-26", "key": "rama_navami"}, {"date": "2037-04-03", "key": "good_friday"}, {"date": "2037-05-09", "key": "hanuman_jayanti"}, {"date": "2037-08-15", "key": "independence_day"}, {"date": "2037-08-21", "key": "varalakshmi"}, {"date": "2037-09-03", "key": "janmashtami"}, {"date": "2037-09-13", "key": "vinayaka_chavithi"}, {"date": "2037-10-02", "key": "gandhi_jayanti"}, {"date": "2037-10-09", "key": "mahalaya_amavasya"}, {"date": "2037-10-18", "key": "vijaya_dashami"}, {"date": "2037-11-07", "key": "deepavali"}, {"date": "2037-11-09", "key": "eid_ul_fitr"}, {"date": "2037-11-11", "key": "nagula_chavithi"}, {"date": "2037-11-22", "key": "karthika_pournami"}, {"date": "2037-12-18", "key": "vaikuntha_ekadashi"}, {"date": "2037-12-25", "key": "christmas_day"}], "2038": [{"date": "2038-01-15", "key": "sankranti"}, {"date": "2038-01-16", "key": "bakrid_eid_al_adha"}, {"date": "2038-01-26", "key": "republic_day"}, {"date": "2038-02-11", "key": "ratha_saptami"}, {"date": "2038-03-04", "key": "maha_shivaratri"}, {"date": "2038-03-21", "key": "holi"}, {"date": "2038-04-05", "key": "ugadi"}, {"date": "2038-04-14", "key": "rama_navami"}, {"date": "2038-04-23", "key": "good_friday"}, {"date": "2038-05-28", "key": "hanuman_jayanti"}, {"date": "2038-08-13", "key": "varalakshmi"}, {"date": "2038-08-15", "key": "independence_day"}, {"date": "2038-08-23", "key": "janmashtami"}, {"date": "2038-09-28", "key": "mahalaya_amavasya"}, {"date": "2038-10-02", "key": "gandhi_jayanti"}, {"date": "2038-10-07", "key": "vijaya_dashami"}, {"date": "2038-10-28", "key": "deepavali"}, {"date": "2038-10-30", "key": "eid_ul_fitr"}, {"date": "2038-10-31", "key": "nagula_chavithi"}, {"date": "2038-11-11", "key": "karthika_pournami"}, {"date": "2038-12-07", "key": "vaikuntha_ekadashi"}, {"date": "2038-12-25", "key": "christmas_day"}], "2039": [{"date": "2039-01-06", "key": "bakrid_eid_al_adha"}, {"date": "2039-01-15", "key": "sankranti"}, {"date": "2039-01-26", "key": "republic_day"}, {"date": "2039-01-31", "key": "ratha_saptami"}, {"date": "2039-02-22", "key": "maha_shivaratri"}, {"date": "2039-03-10", "key": "holi"}, {"date": "2039-03-25", "key": "ugadi"}, {"date": "2039-04-03", "key": "rama_navami"}, {"date": "2039-04-08", "key": "good_friday"}, {"date": "2039-05-17", "key": "hanuman_jayanti"}, {"date": "2039-08-12", "key": "janmashtami"}, {"date": "2039-08-15", "key": "independence_day"}, {"date": "2039-08-23", "key": "vinayaka_chavithi"}, {"date": "2039-09-18", "key": "mahalaya_amavasya"}, {"date": "2039-10-02", "key": "gandhi_jayanti"}, {"date": "2039-10-19", "key": "eid_ul_fitr"}, {"date": "2039-10-26", "key": "vijaya_dashami"}, {"date": "2039-11-16", "key": "deepavali"}, {"date": "2039-11-19", "key": "nagula_chavithi"}, {"date": "2039-11-30", "key": "karthika_pournami"}, {"date": "2039-12-25", "key": "christmas_day"}, {"date": "2039-12-26", "key": "vaikuntha_ekadashi"}, {"date": "2039-12-26", "key": "bakrid_eid_al_adha"}], "2040": [{"date": "2040-01-15", "key": "sankranti"}, {"date": "2040-01-26", "key": "republic_day"}, {"date": "2040-02-19", "key": "ratha_saptami"}, {"date": "2040-03-12", "key": "maha_shivaratri"}, {"date": "2040-03-28", "key": "holi"}, {"date": "2040-03-30", "key": "good_friday"}, {"date": "2040-04-12", "key": "ugadi"}, {"date": "2040-04-21", "key": "rama_navami"}, {"date": "2040-06-04", "key": "hanuman_jayanti"}, {"date": "2040-08-15", "key": "independence_day"}, {"date": "2040-08-29", "key": "janmashtami"}, {"date": "2040-09-10", "key": "vinayaka_chavithi"}, {"date": "2040-10-02", "key": "gandhi_jayanti"}, {"date": "2040-10-06", "key": "mahalaya_amavasya"}, {"date": "2040-10-08", "key": "eid_ul_fitr"}, {"date": "2040-10-15", "key": "vijaya_dashami"}, {"date": "2040-11-04", "key": "deepavali"}, {"date": "2040-11-08", "key": "nagula_chavithi"}, {"date": "2040-11-18", "key": "karthika_pournami"}, {"date": "2040-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2040-12-15", "key": "bakrid_eid_al_adha"}, {"date": "2040-12-25", "key": "christmas_day"}], "2041": [{"date": "2041-01-15", "key": "sankranti"}, {"date": "2041-01-26", "key": "republic_day"}, {"date": "2041-02-07", "key": "ratha_saptami"}, {"date": "2041-03-01", "key": "maha_shivaratri"}, {"date": "2041-03-17", "key": "holi"}, {"date": "2041-04-10", "key": "rama_navami"}, {"date": "2041-04-19", "key": "good_friday"}, {"date": "2041-05-25", "key": "hanuman_jayanti"}, {"date": "2041-08-09", "key": "varalakshmi"}, {"date": "2041-08-15", "key": "independence_day"}, {"date": "2041-08-19", "key": "janmashtami"}, {"date": "2041-08-31", "key": "vinayaka_chavithi"}, {"date": "2041-09-25", "key": "mahalaya_amavasya"}, {"date": "2041-09-27", "key": "eid_ul_fitr"}, {"date": "2041-10-02", "key": "gandhi_jayanti"}, {"date": "2041-10-05", "key": "vijaya_dashami"}, {"date": "2041-10-25", "key": "deepavali"}, {"date": "2041-10-29", "key": "nagula_chavithi"}, {"date": "2041-11-08", "key": "karthika_pournami"}, {"date": "2041-12-04", "key": "bakrid_eid_al_adha"}, {"date": "2041-12-25", "key": "christmas_day"}], "2042": [{"date": "2042-01-15", "key": "sankranti"}, {"date": "2042-01-26", "key": "republic_day"}, {"date": "2042-01-28", "key": "ratha_saptami"}, {"date": "2042-02-19", "key": "maha_shivaratri"}, {"date": "2042-03-06", "key": "holi"}, {"date": "2042-03-22", "key": "ugadi"}, {"date": "2042-03-30", "key": "rama_navami"}, {"date": "2042-04-04", "key": "good_friday"}, {"date": "2042-05-15", "key": "hanuman_jayanti"}, {"date": "2042-08-15", "key": "independence_day"}, {"date": "2042-08-29", "key": "varalakshmi"}, {"date": "2042-09-07", "key": "janmashtami"}, {"date": "2042-09-16", "key": "eid_ul_fitr"}, {"date": "2042-09-18", "key": "vinayaka_chavithi"}, {"date": "2042-10-02", "key": "gandhi_jayanti"}, {"date": "2042-10-14", "key": "mahalaya_amavasya"}, {"date": "2042-10-24", "key": "vijaya_dashami"}, {"date": "2042-11-12", "key": "deepavali"}, {"date": "2042-11-17", "key": "nagula_chavithi"}, {"date": "2042-11-23", "key": "bakrid_eid_al_adha"}, {"date": "2042-11-27", "key": "karthika_pournami"}, {"date": "2042-12-23", "key": "vaikuntha_ekadashi"}, {"date": "2042-12-25", "key": "christmas_day"}], "2043": [{"date": "2043-01-15", "key": "sankranti"}, {"date": "2043-01-26", "key": "republic_day"}, {"date": "2043-02-16", "key": "ratha_saptami"}, {"date": "2043-03-10", "key": "maha_shivaratri"}, {"date": "2043-03-25", "key": "holi"}, {"date": "2043-03-27", "key": "good_friday"}, {"date": "2043-04-10", "key": "ugadi"}, {"date": "2043-04-17", "key": "rama_navami"}, {"date": "2043-06-03", "key": "hanuman_jayanti"}, {"date": "2043-08-15", "key": "independence_day"}, {"date": "2043-09-06", "key": "eid_ul_fitr"}, {"date": "2043-09-07", "key": "vinayaka_chavithi"}, {"date": "2043-10-02", "key": "gandhi_jayanti"}, {"date": "2043-10-03", "key": "mahalaya_amavasya"}, {"date": "2043-10-13", "key": "vijaya_dashami"}, {"date": "2043-11-01", "key": "deepavali"}, {"date": "2043-11-06", "key": "nagula_chavithi"}, {"date": "2043-11-13", "key": "bakrid_eid_al_adha"}, {"date": "2043-12-12", "key": "vaikuntha_ekadashi"}, {"date": "2043-12-25", "key": "christmas_day"}], "2044": [{"date": "2044-01-15", "key": "sankranti"}, {"date": "2044-01-26", "key": "republic_day"}, {"date": "2044-02-06", "key": "ratha_saptami"}, {"date": "2044-02-27", "key": "maha_shivaratri"}, {"date": "2044-03-13", "key": "holi"}, {"date": "2044-03-30", "key": "ugadi"}, {"date": "2044-04-06", "key": "rama_navami"}, {"date": "2044-04-15", "key": "good_friday"}, {"date": "2044-05-22", "key": "hanuman_jayanti"}, {"date": "2044-08-05", "key": "varalakshmi"}, {"date": "2044-08-15", "key": "independence_day"}, {"date": "2044-08-16", "key": "janmashtami"}, {"date": "2044-08-25", "key": "eid_ul_fitr"}, {"date": "2044-08-26", "key": "vinayaka_chavithi"}, {"date": "2044-09-21", "key": "mahalaya_amavasya"}, {"date": "2044-10-01", "key": "vijaya_dashami"}, {"date": "2044-10-02", "key": "gandhi_jayanti"}, {"date": "2044-10-20", "key": "deepavali"}, {"date": "2044-10-25", "key": "nagula_chavithi"}, {"date": "2044-11-01", "key": "bakrid_eid_al_adha"}, {"date": "2044-11-05", "key": "karthika_pournami"}, {"date": "2044-12-01", "key": "vaikuntha_ekadashi"}, {"date": "2044-12-25", "key": "christmas_day"}], "2045": [{"date": "2045-01-15", "key": "sankranti"}, {"date": "2045-01-25", "key": "ratha_saptami"}, {"date": "2045-01-26", "key": "republic_day"}, {"date": "2045-02-15", "key": "maha_shivaratri"}, {"date": "2045-03-03", "key": "holi"}, {"date": "2045-03-19", "key": "ugadi"}, {"date": "2045-03-27", "key": "rama_navami"}, {"date": "2045-04-07", "key": "good_friday"}, {"date": "2045-05-11", "key": "hanuman_jayanti"}, {"date": "2045-08-14", "key": "eid_ul_fitr"}, {"date": "2045-08-15", "key": "independence_day"}, {"date": "2045-08-25", "key": "varalakshmi"}, {"date": "2045-09-04", "key": "janmashtami"}, {"date": "2045-09-14", "key": "vinayaka_chavithi"}, {"date": "2045-10-02", "key": "gandhi_jayanti"}, {"date": "2045-10-10", "key": "mahalaya_amavasya"}, {"date": "2045-10-20", "key": "vijaya_dashami"}, {"date": "2045-10-21", "key": "bakrid_eid_al_adha"}, {"date": "2045-11-08", "key": "deepavali"}, {"date": "2045-11-12", "key": "nagula_chavithi"}, {"date": "2045-11-24", "key": "karthika_pournami"}, {"date": "2045-12-20", "key": "vaikuntha_ekadashi"}, {"date": "2045-12-25", "key": "christmas_day"}], "2046": [{"date": "2046-01-15", "key": "sankranti"}, {"date": "2046-01-26", "key": "republic_day"}, {"date": "2046-02-13", "key": "ratha_saptami"}, {"date": "2046-03-06", "key": "maha_shivaratri"}, {"date": "2046-03-22", "key": "holi"}, {"date": "2046-03-23", "key": "good_friday"}, {"date": "2046-04-07", "key": "ugadi"}, {"date": "2046-04-15", "key": "rama_navami"}, {"date": "2046-05-30", "key": "hanuman_jayanti"}, {"date": "2046-08-04", "key": "eid_ul_fitr"}, {"date": "2046-08-15", "key": "independence_day"}, {"date": "2046-08-25", "key": "janmashtami"}, {"date": "2046-09-04", "key": "vinayaka_chavithi"}, {"date": "2046-09-30", "key": "mahalaya_amavasya"}, {"date": "2046-10-02", "key": "gandhi_jayanti"}, {"date": "2046-10-09", "key": "vijaya_dashami"}, {"date": "2046-10-11", "key": "bakrid_eid_al_adha"}, {"date": "2046-10-29", "key": "deepavali"}, {"date": "2046-11-13", "key": "karthika_pournami"}, {"date": "2046-12-09", "key": "vaikuntha_ekadashi"}, {"date": "2046-12-25", "key": "christmas_day"}], "2047": [{"date": "2047-01-15", "key": "sankranti"}, {"date": "2047-01-26", "key": "republic_day"}, {"date": "2047-02-02", "key": "ratha_saptami"}, {"date": "2047-02-23", "key": "maha_shivaratri"}, {"date": "2047-03-12", "key": "holi"}, {"date": "2047-03-27", "key": "ugadi"}, {"date": "2047-04-05", "key": "rama_navami"}, {"date": "2047-04-12", "key": "good_friday"}, {"date": "2047-05-19", "key": "hanuman_jayanti"}, {"date": "2047-07-24", "key": "eid_ul_fitr"}, {"date": "2047-08-02", "key": "varalakshmi"}, {"date": "2047-08-14", "key": "janmashtami"}, {"date": "2047-08-15", "key": "independence_day"}, {"date": "2047-09-19", "key": "mahalaya_amavasya"}, {"date": "2047-09-28", "key": "vijaya_dashami"}, {"date": "2047-09-30", "key": "bakrid_eid_al_adha"}, {"date": "2047-10-02", "key": "gandhi_jayanti"}, {"date": "2047-10-19", "key": "deepavali"}, {"date": "2047-10-22", "key": "nagula_chavithi"}, {"date": "2047-11-02", "key": "karthika_pournami"}, {"date": "2047-11-28", "key": "vaikuntha_ekadashi"}, {"date": "2047-12-25", "key": "christmas_day"}], "2048": [{"date": "2048-01-15", "key": "sankranti"}, {"date": "2048-01-22", "key": "ratha_saptami"}, {"date": "2048-01-26", "key": "republic_day"}, {"date": "2048-02-13", "key": "maha_shivaratri"}, {"date": "2048-02-29", "key": "holi"}, {"date": "2048-04-03", "key": "good_friday"}, {"date": "2048-04-14", "key": "ugadi"}, {"date": "2048-04-22", "key": "rama_navami"}, {"date": "2048-06-06", "key": "hanuman_jayanti"}, {"date": "2048-07-12", "key": "eid_ul_fitr"}, {"date": "2048-08-15", "key": "independence_day"}, {"date": "2048-08-21", "key": "varalakshmi"}, {"date": "2048-08-31", "key": "janmashtami"}, {"date": "2048-09-12", "key": "vinayaka_chavithi"}, {"date": "2048-09-18", "key": "bakrid_eid_al_adha"}, {"date": "2048-10-02", "key": "gandhi_jayanti"}, {"date": "2048-10-07", "key": "mahalaya_amavasya"}, {"date": "2048-10-16", "key": "vijaya_dashami"}, {"date": "2048-11-06", "key": "deepavali"}, {"date": "2048-11-09", "key": "nagula_chavithi"}, {"date": "2048-11-20", "key": "karthika_pournami"}, {"date": "2048-12-15", "key": "vaikuntha_ekadashi"}, {"date": "2048-12-25", "key": "christmas_day"}], "2049": [{"date": "2049-01-15", "key": "sankranti"}, {"date": "2049-01-26", "key": "republic_day"}, {"date": "2049-02-09", "key": "ratha_saptami"}, {"date": "2049-03-03", "key": "maha_shivaratri"}, {"date": "2049-03-19", "key": "holi"}, {"date": "2049-04-03", "key": "ugadi"}, {"date": "2049-04-11", "key": "rama_navami"}, {"date": "2049-04-16", "key": "good_friday"}, {"date": "2049-05-26", "key": "hanuman_jayanti"}, {"date": "2049-07-02", "key": "eid_ul_fitr"}, {"date": "2049-08-13", "key": "varalakshmi"}, {"date": "2049-08-15", "key": "independence_day"}, {"date": "2049-08-20", "key": "janmashtami"}, {"date": "2049-09-01", "key": "vinayaka_chavithi"}, {"date": "2049-09-08", "key": "bakrid_eid_al_adha"}, {"date": "2049-09-27", "key": "mahalaya_amavasya"}, {"date": "2049-10-02", "key": "gandhi_jayanti"}, {"date": "2049-10-06", "key": "vijaya_dashami"}, {"date": "2049-10-26", "key": "deepavali"}, {"date": "2049-10-30", "key": "nagula_chavithi"}, {"date": "2049-11-09", "key": "karthika_pournami"}, {"date": "2049-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2049-12-25", "key": "christmas_day"}], "2050": [{"date": "2050-01-15", "key": "sankranti"}, {"date": "2050-01-26", "key": "republic_day"}, {"date": "2050-01-29", "key": "ratha_saptami"}, {"date": "2050-02-20", "key": "maha_shivaratri"}, {"date": "2050-03-08", "key": "holi"}, {"date": "2050-03-23", "key": "ugadi"}, {"date": "2050-03-31", "key": "rama_navami"}, {"date": "2050-04-08", "key": "good_friday"}, {"date": "2050-05-16", "key": "hanuman_jayanti"}, {"date": "2050-06-21", "key": "eid_ul_fitr"}, {"date": "2050-08-10", "key": "janmashtami"}, {"date": "2050-08-15", "key": "independence_day"}, {"date": "2050-08-28", "key": "bakrid_eid_al_adha"}, {"date": "2050-09-20", "key": "vinayaka_chavithi"}, {"date": "2050-10-02", "key": "gandhi_jayanti"}, {"date": "2050-10-15", "key": "mahalaya_amavasya"}, {"date": "2050-10-25", "key": "vijaya_dashami"}, {"date": "2050-11-14", "key": "deepavali"}, {"date": "2050-11-18", "key": "nagula_chavithi"}, {"date": "2050-11-28", "key": "karthika_pournami"}, {"date": "2050-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2050-12-25", "key": "christmas_day"}], "2051": [{"date": "2051-01-15", "key": "sankranti"}, {"date": "2051-01-26", "key": "republic_day"}, {"date": "2051-02-17", "key": "ratha_saptami"}, {"date": "2051-03-11", "key": "maha_shivaratri"}, {"date": "2051-03-27", "key": "holi"}, {"date": "2051-03-31", "key": "good_friday"}, {"date": "2051-04-19", "key": "rama_navami"}, {"date": "2051-06-04", "key": "hanuman_jayanti"}, {"date": "2051-06-11", "key": "eid_ul_fitr"}, {"date": "2051-08-15", "key": "independence_day"}, {"date": "2051-08-18", "key": "varalakshmi"}, {"date": "2051-08-18", "key": "bakrid_eid_al_adha"}, {"date": "2051-08-29", "key": "janmashtami"}, {"date": "2051-09-09", "key": "vinayaka_chavithi"}, {"date": "2051-10-02", "key": "gandhi_jayanti"}, {"date": "2051-10-04", "key": "mahalaya_amavasya"}, {"date": "2051-10-15", "key": "vijaya_dashami"}, {"date": "2051-11-03", "key": "deepavali"}, {"date": "2051-11-07", "key": "nagula_chavithi"}, {"date": "2051-11-18", "key": "karthika_pournami"}, {"date": "2051-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2051-12-25", "key": "christmas_day"}], "2052": [{"date": "2052-01-16", "key": "sankranti"}, {"date": "2052-01-26", "key": "republic_day"}, {"date": "2052-02-07", "key": "ratha_saptami"}, {"date": "2052-02-29", "key": "maha_shivaratri"}, {"date": "2052-03-15", "key": "holi"}, {"date": "2052-03-31", "key": "ugadi"}, {"date": "2052-04-07", "key": "rama_navami"}, {"date": "2052-04-19", "key": "good_friday"}, {"date": "2052-05-24", "key": "hanuman_jayanti"}, {"date": "2052-05-30", "key": "eid_ul_fitr"}, {"date": "2052-08-06", "key": "bakrid_eid_al_adha"}, {"date": "2052-08-09", "key": "varalakshmi"}, {"date": "2052-08-15", "key": "independence_day"}, {"date": "2052-08-18", "key": "janmashtami"}, {"date": "2052-08-28", "key": "vinayaka_chavithi"}, {"date": "2052-09-22", "key": "mahalaya_amavasya"}, {"date": "2052-10-02", "key": "gandhi_jayanti"}, {"date": "2052-10-03", "key": "vijaya_dashami"}, {"date": "2052-10-22", "key": "deepavali"}, {"date": "2052-10-26", "key": "nagula_chavithi"}, {"date": "2052-11-06", "key": "karthika_pournami"}, {"date": "2052-12-02", "key": "vaikuntha_ekadashi"}, {"date": "2052-12-25", "key": "christmas_day"}], "2053": [{"date": "2053-01-15", "key": "sankranti"}, {"date": "2053-01-26", "key": "republic_day"}, {"date": "2053-01-27", "key": "ratha_saptami"}, {"date": "2053-02-17", "key": "maha_shivaratri"}, {"date": "2053-03-04", "key": "holi"}, {"date": "2053-03-21", "key": "ugadi"}, {"date": "2053-03-28", "key": "rama_navami"}, {"date": "2053-04-04", "key": "good_friday"}, {"date": "2053-05-13", "key": "hanuman_jayanti"}, {"date": "2053-05-19", "key": "eid_ul_fitr"}, {"date": "2053-07-26", "key": "bakrid_eid_al_adha"}, {"date": "2053-08-15", "key": "independence_day"}, {"date": "2053-08-29", "key": "varalakshmi"}, {"date": "2053-09-06", "key": "janmashtami"}, {"date": "2053-09-16", "key": "vinayaka_chavithi"}, {"date": "2053-10-02", "key": "gandhi_jayanti"}, {"date": "2053-10-11", "key": "mahalaya_amavasya"}, {"date": "2053-10-22", "key": "vijaya_dashami"}, {"date": "2053-11-10", "key": "deepavali"}, {"date": "2053-11-14", "key": "nagula_chavithi"}, {"date": "2053-12-21", "key": "vaikuntha_ekadashi"}, {"date": "2053-12-25", "key": "christmas_day"}], "2054": [{"date": "2054-01-15", "key": "sankranti"}, {"date": "2054-01-26", "key": "republic_day"}, {"date": "2054-02-15", "key": "ratha_saptami"}, {"date": "2054-03-08", "key": "maha_shivaratri"}, {"date": "2054-03-23", "key": "holi"}, {"date": "2054-03-27", "key": "good_friday"}, {"date": "2054-04-09", "key": "ugadi"}, {"date": "2054-04-16", "key": "rama_navami"}, {"date": "2054-05-09", "key": "eid_ul_fitr"}, {"date": "2054-06-01", "key": "hanuman_jayanti"}, {"date": "2054-07-16", "key": "bakrid_eid_al_adha"}, {"date": "2054-08-14", "key": "varalakshmi"}, {"date": "2054-08-15", "key": "independence_day"}, {"date": "2054-08-26", "key": "janmashtami"}, {"date": "2054-09-05", "key": "vinayaka_chavithi"}, {"date": "2054-10-01", "key": "mahalaya_amavasya"}, {"date": "2054-10-02", "key": "gandhi_jayanti"}, {"date": "2054-10-11", "key": "vijaya_dashami"}, {"date": "2054-10-30", "key": "deepavali"}, {"date": "2054-11-03", "key": "nagula_chavithi"}, {"date": "2054-11-15", "key": "karthika_pournami"}, {"date": "2054-12-11", "key": "vaikuntha_ekadashi"}, {"date": "2054-12-25", "key": "christmas_day"}], "2055": [{"date": "2055-01-15", "key": "sankranti"}, {"date": "2055-01-26", "key": "republic_day"}, {"date": "2055-02-04", "key": "ratha_saptami"}, {"date": "2055-02-25", "key": "maha_shivaratri"}, {"date": "2055-03-13", "key": "holi"}, {"date": "2055-03-29", "key": "ugadi"}, {"date": "2055-04-06", "key": "rama_navami"}, {"date": "2055-04-16", "key": "good_friday"}, {"date": "2055-04-28", "key": "eid_ul_fitr"}, {"date": "2055-05-21", "key": "hanuman_jayanti"}, {"date": "2055-07-05", "key": "bakrid_eid_al_adha"}, {"date": "2055-08-06", "key": "varalakshmi"}, {"date": "2055-08-15", "key": "independence_day"}, {"date": "2055-08-16", "key": "janmashtami"}, {"date": "2055-08-26", "key": "vinayaka_chavithi"}, {"date": "2055-09-21", "key": "mahalaya_amavasya"}, {"date": "2055-09-30", "key": "vijaya_dashami"}, {"date": "2055-10-02", "key": "gandhi_jayanti"}, {"date": "2055-10-20", "key": "deepavali"}, {"date": "2055-10-23", "key": "nagula_chavithi"}, {"date": "2055-11-04", "key": "karthika_pournami"}, {"date": "2055-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2055-12-25", "key": "christmas_day"}], "2056": [{"date": "2056-01-16", "key": "sankranti"}, {"date": "2056-01-24", "key": "ratha_saptami"}, {"date": "2056-01-26", "key": "republic_day"}, {"date": "2056-02-14", "key": "maha_shivaratri"}, {"date": "2056-03-17", "key": "ugadi"}, {"date": "2056-03-25", "key": "rama_navami"}, {"date": "2056-03-31", "key": "good_friday"}, {"date": "2056-04-16", "key": "eid_ul_fitr"}, {"date": "2056-06-07", "key": "hanuman_jayanti"}, {"date": "2056-06-23", "key": "bakrid_eid_al_adha"}, {"date": "2056-08-15", "key": "independence_day"}, {"date": "2056-08-25", "key": "varalakshmi"}, {"date": "2056-09-02", "key": "janmashtami"}, {"date": "2056-09-13", "key": "vinayaka_chavithi"}, {"date": "2056-10-02", "key": "gandhi_jayanti"}, {"date": "2056-10-09", "key": "mahalaya_amavasya"}, {"date": "2056-10-18", "key": "vijaya_dashami"}, {"date": "2056-11-07", "key": "deepavali"}, {"date": "2056-11-22", "key": "karthika_pournami"}, {"date": "2056-12-17", "key": "vaikuntha_ekadashi"}, {"date": "2056-12-25", "key": "christmas_day"}], "2057": [{"date": "2057-01-15", "key": "sankranti"}, {"date": "2057-01-26", "key": "republic_day"}, {"date": "2057-02-10", "key": "ratha_saptami"}, {"date": "2057-03-04", "key": "maha_shivaratri"}, {"date": "2057-04-05", "key": "ugadi"}, {"date": "2057-04-06", "key": "eid_ul_fitr"}, {"date": "2057-04-13", "key": "rama_navami"}, {"date": "2057-04-20", "key": "good_friday"}, {"date": "2057-05-27", "key": "hanuman_jayanti"}, {"date": "2057-06-13", "key": "bakrid_eid_al_adha"}, {"date": "2057-08-15", "key": "independence_day"}, {"date": "2057-08-22", "key": "janmashtami"}, {"date": "2057-09-03", "key": "vinayaka_chavithi"}, {"date": "2057-09-28", "key": "mahalaya_amavasya"}, {"date": "2057-10-02", "key": "gandhi_jayanti"}, {"date": "2057-10-07", "key": "vijaya_dashami"}, {"date": "2057-10-28", "key": "deepavali"}, {"date": "2057-10-31", "key": "nagula_chavithi"}, {"date": "2057-11-11", "key": "karthika_pournami"}, {"date": "2057-12-06", "key": "vaikuntha_ekadashi"}, {"date": "2057-12-25", "key": "christmas_day"}], "2058": [{"date": "2058-01-15", "key": "sankranti"}, {"date": "2058-01-26", "key": "republic_day"}, {"date": "2058-01-30", "key": "ratha_saptami"}, {"date": "2058-02-22", "key": "maha_shivaratri"}, {"date": "2058-03-10", "key": "holi"}, {"date": "2058-03-25", "key": "ugadi"}, {"date": "2058-03-26", "key": "eid_ul_fitr"}, {"date": "2058-04-02", "key": "rama_navami"}, {"date": "2058-04-12", "key": "good_friday"}, {"date": "2058-05-17", "key": "hanuman_jayanti"}, {"date": "2058-06-02", "key": "bakrid_eid_al_adha"}, {"date": "2058-08-02", "key": "varalakshmi"}, {"date": "2058-08-11", "key": "janmashtami"}, {"date": "2058-08-15", "key": "independence_day"}, {"date": "2058-08-23", "key": "vinayaka_chavithi"}, {"date": "2058-09-17", "key": "mahalaya_amavasya"}, {"date": "2058-09-27", "key": "vijaya_dashami"}, {"date": "2058-10-02", "key": "gandhi_jayanti"}, {"date": "2058-11-16", "key": "deepavali"}, {"date": "2058-11-19", "key": "nagula_chavithi"}, {"date": "2058-11-30", "key": "karthika_pournami"}, {"date": "2058-12-25", "key": "vaikuntha_ekadashi"}, {"date": "2058-12-25", "key": "christmas_day"}], "2059": [{"date": "2059-01-15", "key": "sankranti"}, {"date": "2059-01-26", "key": "republic_day"}, {"date": "2059-02-18", "key": "ratha_saptami"}, {"date": "2059-03-13", "key": "maha_shivaratri"}, {"date": "2059-03-15", "key": "eid_ul_fitr"}, {"date": "2059-03-28", "key": "good_friday"}, {"date": "2059-03-29", "key": "holi"}, {"date": "2059-04-13", "key": "ugadi"}, {"date": "2059-04-21", "key": "rama_navami"}, {"date": "2059-05-22", "key": "bakrid_eid_al_adha"}, {"date": "2059-06-05", "key": "hanuman_jayanti"}, {"date": "2059-08-15", "key": "independence_day"}, {"date": "2059-08-22", "key": "varalakshmi"}, {"date": "2059-08-30", "key": "janmashtami"}, {"date": "2059-09-11", "key": "vinayaka_chavithi"}, {"date": "2059-10-02", "key": "gandhi_jayanti"}, {"date": "2059-10-06", "key": "mahalaya_amavasya"}, {"date": "2059-10-16", "key": "vijaya_dashami"}, {"date": "2059-11-05", "key": "deepavali"}, {"date": "2059-11-09", "key": "nagula_chavithi"}, {"date": "2059-11-19", "key": "karthika_pournami"}, {"date": "2059-12-15", "key": "vaikuntha_ekadashi"}, {"date": "2059-12-25", "key": "christmas_day"}], "2060": [{"date": "2060-01-16", "key": "sankranti"}, {"date": "2060-01-26", "key": "republic_day"}, {"date": "2060-02-08", "key": "ratha_saptami"}, {"date": "2060-03-01", "key": "maha_shivaratri"}, {"date": "2060-03-04", "key": "eid_ul_fitr"}, {"date": "2060-03-17", "key": "holi"}, {"date": "2060-04-09", "key": "rama_navami"}, {"date": "2060-04-16", "key": "good_friday"}, {"date": "2060-05-11", "key": "bakrid_eid_al_adha"}, {"date": "2060-05-25", "key": "hanuman_jayanti"}, {"date": "2060-08-15", "key": "independence_day"}, {"date": "2060-08-19", "key": "janmashtami"}, {"date": "2060-08-30", "key": "vinayaka_chavithi"}, {"date": "2060-09-24", "key": "mahalaya_amavasya"}, {"date": "2060-10-02", "key": "gandhi_jayanti"}, {"date": "2060-10-05", "key": "vijaya_dashami"}, {"date": "2060-10-24", "key": "deepavali"}, {"date": "2060-10-28", "key": "nagula_chavithi"}, {"date": "2060-11-08", "key": "karthika_pournami"}, {"date": "2060-12-04", "key": "vaikuntha_ekadashi"}, {"date": "2060-12-25", "key": "christmas_day"}], "2061": [{"date": "2061-01-15", "key": "sankranti"}, {"date": "2061-01-26", "key": "republic_day"}, {"date": "2061-01-28", "key": "ratha_saptami"}, {"date": "2061-02-19", "key": "maha_shivaratri"}, {"date": "2061-02-21", "key": "eid_ul_fitr"}, {"date": "2061-03-06", "key": "holi"}, {"date": "2061-03-22", "key": "ugadi"}, {"date": "2061-03-29", "key": "rama_navami"}, {"date": "2061-04-08", "key": "good_friday"}, {"date": "2061-04-30", "key": "bakrid_eid_al_adha"}, {"date": "2061-05-15", "key": "hanuman_jayanti"}, {"date": "2061-08-15", "key": "independence_day"}, {"date": "2061-08-26", "key": "varalakshmi"}, {"date": "2061-09-07", "key": "janmashtami"}, {"date": "2061-09-17", "key": "vinayaka_chavithi"}, {"date": "2061-10-02", "key": "gandhi_jayanti"}, {"date": "2061-10-13", "key": "mahalaya_amavasya"}, {"date": "2061-10-24", "key": "vijaya_dashami"}, {"date": "2061-11-12", "key": "deepavali"}, {"date": "2061-11-16", "key": "nagula_chavithi"}, {"date": "2061-11-27", "key": "karthika_pournami"}, {"date": "2061-12-23", "key": "vaikuntha_ekadashi"}, {"date": "2061-12-25", "key": "christmas_day"}], "2062": [{"date": "2062-01-15", "key": "sankranti"}, {"date": "2062-01-26", "key": "republic_day"}, {"date": "2062-02-11", "key": "eid_ul_fitr"}, {"date": "2062-02-16", "key": "ratha_saptami"}, {"date": "2062-03-10", "key": "maha_shivaratri"}, {"date": "2062-03-24", "key": "good_friday"}, {"date": "2062-03-25", "key": "holi"}, {"date": "2062-04-10", "key": "ugadi"}, {"date": "2062-04-17", "key": "rama_navami"}, {"date": "2062-04-20", "key": "bakrid_eid_al_adha"}, {"date": "2062-06-02", "key": "hanuman_jayanti"}, {"date": "2062-08-15", "key": "independence_day"}, {"date": "2062-08-18", "key": "varalakshmi"}, {"date": "2062-08-28", "key": "janmashtami"}, {"date": "2062-09-07", "key": "vinayaka_chavithi"}, {"date": "2062-10-02", "key": "gandhi_jayanti"}, {"date": "2062-10-02", "key": "mahalaya_amavasya"}, {"date": "2062-10-13", "key": "vijaya_dashami"}, {"date": "2062-11-01", "key": "deepavali"}, {"date": "2062-11-05", "key": "nagula_chavithi"}, {"date": "2062-11-16", "key": "karthika_pournami"}, {"date": "2062-12-12", "key": "vaikuntha_ekadashi"}, {"date": "2062-12-25", "key": "christmas_day"}], "2063": [{"date": "2063-01-15", "key": "sankranti"}, {"date": "2063-01-26", "key": "republic_day"}, {"date": "2063-01-31", "key": "eid_ul_fitr"}, {"date": "2063-02-06", "key": "ratha_saptami"}, {"date": "2063-02-27", "key": "maha_shivaratri"}, {"date": "2063-03-14", "key": "holi"}, {"date": "2063-03-31", "key": "ugadi"}, {"date": "2063-04-07", "key": "rama_navami"}, {"date": "2063-04-09", "key": "bakrid_eid_al_adha"}, {"date": "2063-04-13", "key": "good_friday"}, {"date": "2063-05-23", "key": "hanuman_jayanti"}, {"date": "2063-08-15", "key": "independence_day"}, {"date": "2063-08-17", "key": "janmashtami"}, {"date": "2063-08-27", "key": "vinayaka_chavithi"}, {"date": "2063-09-22", "key": "mahalaya_amavasya"}, {"date": "2063-10-02", "key": "gandhi_jayanti"}, {"date": "2063-10-02", "key": "vijaya_dashami"}, {"date": "2063-10-21", "key": "deepavali"}, {"date": "2063-10-25", "key": "nagula_chavithi"}, {"date": "2063-11-06", "key": "karthika_pournami"}, {"date": "2063-12-01", "key": "vaikuntha_ekadashi"}, {"date": "2063-12-25", "key": "christmas_day"}], "2064": [{"date": "2064-01-16", "key": "sankranti"}, {"date": "2064-01-20", "key": "eid_ul_fitr"}, {"date": "2064-01-26", "key": "republic_day"}, {"date": "2064-01-26", "key": "ratha_saptami"}, {"date": "2064-02-16", "key": "maha_shivaratri"}, {"date": "2064-03-03", "key": "holi"}, {"date": "2064-03-19", "key": "ugadi"}, {"date": "2064-03-27", "key": "rama_navami"}, {"date": "2064-03-28", "key": "bakrid_eid_al_adha"}, {"date": "2064-04-04", "key": "good_friday"}, {"date": "2064-05-10", "key": "hanuman_jayanti"}, {"date": "2064-08-15", "key": "independence_day"}, {"date": "2064-08-22", "key": "varalakshmi"}, {"date": "2064-09-04", "key": "janmashtami"}, {"date": "2064-09-14", "key": "vinayaka_chavithi"}, {"date": "2064-10-02", "key": "gandhi_jayanti"}, {"date": "2064-10-10", "key": "mahalaya_amavasya"}, {"date": "2064-10-19", "key": "vijaya_dashami"}, {"date": "2064-11-08", "key": "deepavali"}, {"date": "2064-11-12", "key": "nagula_chavithi"}, {"date": "2064-11-24", "key": "karthika_pournami"}, {"date": "2064-12-19", "key": "vaikuntha_ekadashi"}, {"date": "2064-12-25", "key": "christmas_day"}], "2065": [{"date": "2065-01-09", "key": "eid_ul_fitr"}, {"date": "2065-01-15", "key": "sankranti"}, {"date": "2065-01-26", "key": "republic_day"}, {"date": "2065-02-12", "key": "ratha_saptami"}, {"date": "2065-03-06", "key": "maha_shivaratri"}, {"date": "2065-03-18", "key": "bakrid_eid_al_adha"}, {"date": "2065-03-22", "key": "holi"}, {"date": "2065-03-27", "key": "good_friday"}, {"date": "2065-04-06", "key": "ugadi"}, {"date": "2065-04-15", "key": "rama_navami"}, {"date": "2065-05-29", "key": "hanuman_jayanti"}, {"date": "2065-08-14", "key": "varalakshmi"}, {"date": "2065-08-15", "key": "independence_day"}, {"date": "2065-08-24", "key": "janmashtami"}, {"date": "2065-09-04", "key": "vinayaka_chavithi"}, {"date": "2065-09-30", "key": "mahalaya_amavasya"}, {"date": "2065-10-02", "key": "gandhi_jayanti"}, {"date": "2065-10-09", "key": "vijaya_dashami"}, {"date": "2065-10-29", "key": "deepavali"}, {"date": "2065-11-12", "key": "karthika_pournami"}, {"date": "2065-12-08", "key": "vaikuntha_ekadashi"}, {"date": "2065-12-25", "key": "christmas_day"}, {"date": "2065-12-29", "key": "eid_ul_fitr"}], "2066": [{"date": "2066-01-15", "key": "sankranti"}, {"date": "2066-01-26", "key": "republic_day"}, {"date": "2066-02-01", "key": "ratha_saptami"}, {"date": "2066-02-23", "key": "maha_shivaratri"}, {"date": "2066-03-07", "key": "bakrid_eid_al_adha"}, {"date": "2066-03-11", "key": "holi"}, {"date": "2066-03-26", "key": "ugadi"}, {"date": "2066-04-04", "key": "rama_navami"}, {"date": "2066-04-09", "key": "good_friday"}, {"date": "2066-05-18", "key": "hanuman_jayanti"}, {"date": "2066-08-13", "key": "janmashtami"}, {"date": "2066-08-15", "key": "independence_day"}, {"date": "2066-08-25", "key": "vinayaka_chavithi"}, {"date": "2066-09-19", "key": "mahalaya_amavasya"}, {"date": "2066-09-28", "key": "vijaya_dashami"}, {"date": "2066-10-02", "key": "gandhi_jayanti"}, {"date": "2066-10-19", "key": "deepavali"}, {"date": "2066-10-22", "key": "nagula_chavithi"}, {"date": "2066-11-02", "key": "karthika_pournami"}, {"date": "2066-11-27", "key": "vaikuntha_ekadashi"}, {"date": "2066-12-18", "key": "eid_ul_fitr"}, {"date": "2066-12-25", "key": "christmas_day"}], "2067": [{"date": "2067-01-15", "key": "sankranti"}, {"date": "2067-01-21", "key": "ratha_saptami"}, {"date": "2067-01-26", "key": "republic_day"}, {"date": "2067-02-13", "key": "maha_shivaratri"}, {"date": "2067-02-24", "key": "bakrid_eid_al_adha"}, {"date": "2067-03-01", "key": "holi"}, {"date": "2067-04-01", "key": "good_friday"}, {"date": "2067-04-14", "key": "ugadi"}, {"date": "2067-04-23", "key": "rama_navami"}, {"date": "2067-06-06", "key": "hanuman_jayanti"}, {"date": "2067-08-15", "key": "independence_day"}, {"date": "2067-09-01", "key": "janmashtami"}, {"date": "2067-09-12", "key": "vinayaka_chavithi"}, {"date": "2067-10-02", "key": "gandhi_jayanti"}, {"date": "2067-10-08", "key": "mahalaya_amavasya"}, {"date": "2067-11-06", "key": "deepavali"}, {"date": "2067-11-10", "key": "nagula_chavithi"}, {"date": "2067-12-08", "key": "eid_ul_fitr"}, {"date": "2067-12-16", "key": "vaikuntha_ekadashi"}, {"date": "2067-12-25", "key": "christmas_day"}], "2068": [{"date": "2068-01-16", "key": "sankranti"}, {"date": "2068-01-26", "key": "republic_day"}, {"date": "2068-02-09", "key": "ratha_saptami"}, {"date": "2068-02-14", "key": "bakrid_eid_al_adha"}, {"date": "2068-03-03", "key": "maha_shivaratri"}, {"date": "2068-03-18", "key": "holi"}, {"date": "2068-04-03", "key": "ugadi"}, {"date": "2068-04-11", "key": "rama_navami"}, {"date": "2068-04-20", "key": "good_friday"}, {"date": "2068-05-26", "key": "hanuman_jayanti"}, {"date": "2068-08-10", "key": "varalakshmi"}, {"date": "2068-08-15", "key": "independence_day"}, {"date": "2068-08-20", "key": "janmashtami"}, {"date": "2068-09-01", "key": "vinayaka_chavithi"}, {"date": "2068-09-26", "key": "mahalaya_amavasya"}, {"date": "2068-10-02", "key": "gandhi_jayanti"}, {"date": "2068-10-06", "key": "vijaya_dashami"}, {"date": "2068-10-26", "key": "deepavali"}, {"date": "2068-10-30", "key": "nagula_chavithi"}, {"date": "2068-11-09", "key": "karthika_pournami"}, {"date": "2068-11-26", "key": "eid_ul_fitr"}, {"date": "2068-12-05", "key": "vaikuntha_ekadashi"}, {"date": "2068-12-25", "key": "christmas_day"}], "2069": [{"date": "2069-01-15", "key": "sankranti"}, {"date": "2069-01-26", "key": "republic_day"}, {"date": "2069-01-29", "key": "ratha_saptami"}, {"date": "2069-02-02", "key": "bakrid_eid_al_adha"}, {"date": "2069-02-20", "key": "maha_shivaratri"}, {"date": "2069-03-07", "key": "holi"}, {"date": "2069-03-31", "key": "rama_navami"}, {"date": "2069-04-12", "key": "good_friday"}, {"date": "2069-05-16", "key": "hanuman_jayanti"}, {"date": "2069-08-15", "key": "independence_day"}, {"date": "2069-08-30", "key": "varalakshmi"}, {"date": "2069-09-08", "key": "janmashtami"}, {"date": "2069-09-19", "key": "vinayaka_chavithi"}, {"date": "2069-10-02", "key": "gandhi_jayanti"}, {"date": "2069-10-15", "key": "mahalaya_amavasya"}, {"date": "2069-10-25", "key": "vijaya_dashami"}, {"date": "2069-11-13", "key": "deepavali"}, {"date": "2069-11-16", "key": "eid_ul_fitr"}, {"date": "2069-11-18", "key": "nagula_chavithi"}, {"date": "2069-11-28", "key": "karthika_pournami"}, {"date": "2069-12-24", "key": "vaikuntha_ekadashi"}, {"date": "2069-12-25", "key": "christmas_day"}], "2070": [{"date": "2070-01-15", "key": "sankranti"}, {"date": "2070-01-23", "key": "bakrid_eid_al_adha"}, {"date": "2070-01-26", "key": "republic_day"}, {"date": "2070-02-17", "key": "ratha_saptami"}, {"date": "2070-03-11", "key": "maha_shivaratri"}, {"date": "2070-03-26", "key": "holi"}, {"date": "2070-03-28", "key": "good_friday"}, {"date": "2070-04-19", "key": "rama_navami"}, {"date": "2070-06-04", "key": "hanuman_jayanti"}, {"date": "2070-08-15", "key": "independence_day"}, {"date": "2070-08-29", "key": "janmashtami"}, {"date": "2070-09-08", "key": "vinayaka_chavithi"}, {"date": "2070-10-02", "key": "gandhi_jayanti"}, {"date": "2070-10-04", "key": "mahalaya_amavasya"}, {"date": "2070-10-14", "key": "vijaya_dashami"}, {"date": "2070-11-02", "key": "deepavali"}, {"date": "2070-11-05", "key": "eid_ul_fitr"}, {"date": "2070-11-07", "key": "nagula_chavithi"}, {"date": "2070-11-18", "key": "karthika_pournami"}, {"date": "2070-12-14", "key": "vaikuntha_ekadashi"}, {"date": "2070-12-25", "key": "christmas_day"}], "2071": [{"date": "2071-01-12", "key": "bakrid_eid_al_adha"}, {"date": "2071-01-15", "key": "sankranti"}, {"date": "2071-01-26", "key": "republic_day"}, {"date": "2071-02-07", "key": "ratha_saptami"}, {"date": "2071-02-28", "key": "maha_shivaratri"}, {"date": "2071-03-16", "key": "holi"}, {"date": "2071-04-01", "key": "ugadi"}, {"date": "2071-04-08", "key": "rama_navami"}, {"date": "2071-04-17", "key": "good_friday"}, {"date": "2071-05-24", "key": "hanuman_jayanti"}, {"date": "2071-08-07", "key": "varalakshmi"}, {"date": "2071-08-15", "key": "independence_day"}, {"date": "2071-08-19", "key": "janmashtami"}, {"date": "2071-08-28", "key": "vinayaka_chavithi"}, {"date": "2071-09-23", "key": "mahalaya_amavasya"}, {"date": "2071-10-02", "key": "gandhi_jayanti"}, {"date": "2071-10-03", "key": "vijaya_dashami"}, {"date": "2071-10-23", "key": "deepavali"}, {"date": "2071-10-25", "key": "eid_ul_fitr"}, {"date": "2071-10-27", "key": "nagula_chavithi"}, {"date": "2071-11-07", "key": "karthika_pournami"}, {"date": "2071-12-03", "key": "vaikuntha_ekadashi"}, {"date": "2071-12-25", "key": "christmas_day"}], "2072": [{"date": "2072-01-01", "key": "bakrid_eid_al_adha"}, {"date": "2072-01-16", "key": "sankranti"}, {"date": "2072-01-26", "key": "republic_day"}, {"date": "2072-01-27", "key": "ratha_saptami"}, {"date": "2072-02-17", "key": "maha_shivaratri"}, {"date": "2072-03-04", "key": "holi"}, {"date": "2072-03-20", "key": "ugadi"}, {"date": "2072-03-28", "key": "rama_navami"}, {"date": "2072-04-08", "key": "good_friday"}, {"date": "2072-05-12", "key": "hanuman_jayanti"}, {"date": "2072-08-15", "key": "independence_day"}, {"date": "2072-08-26", "key": "varalakshmi"}, {"date": "2072-09-06", "key": "janmashtami"}, {"date": "2072-09-15", "key": "vinayaka_chavithi"}, {"date": "2072-10-02", "key": "gandhi_jayanti"}, {"date": "2072-10-11", "key": "mahalaya_amavasya"}, {"date": "2072-10-14", "key": "eid_ul_fitr"}, {"date": "2072-10-21", "key": "vijaya_dashami"}, {"date": "2072-11-10", "key": "deepavali"}, {"date": "2072-11-13", "key": "nagula_chavithi"}, {"date": "2072-11-25", "key": "karthika_pournami"}, {"date": "2072-12-21", "key": "vaikuntha_ekadashi"}, {"date": "2072-12-21", "key": "bakrid_eid_al_adha"}, {"date": "2072-12-25", "key": "christmas_day"}], "2073": [{"date": "2073-01-15", "key": "sankranti"}, {"date": "2073-01-26", "key": "republic_day"}, {"date": "2073-02-14", "key": "ratha_saptami"}, {"date": "2073-03-07", "key": "maha_shivaratri"}, {"date": "2073-03-23", "key": "holi"}, {"date": "2073-03-24", "key": "good_friday"}, {"date": "2073-04-08", "key": "ugadi"}, {"date": "2073-04-16", "key": "rama_navami"}, {"date": "2073-05-31", "key": "hanuman_jayanti"}, {"date": "2073-08-15", "key": "independence_day"}, {"date": "2073-08-26", "key": "janmashtami"}, {"date": "2073-09-05", "key": "vinayaka_chavithi"}, {"date": "2073-10-01", "key": "mahalaya_amavasya"}, {"date": "2073-10-02", "key": "gandhi_jayanti"}, {"date": "2073-10-03", "key": "eid_ul_fitr"}, {"date": "2073-10-10", "key": "vijaya_dashami"}, {"date": "2073-10-30", "key": "deepavali"}, {"date": "2073-11-03", "key": "nagula_chavithi"}, {"date": "2073-11-14", "key": "karthika_pournami"}, {"date": "2073-12-10", "key": "vaikuntha_ekadashi"}, {"date": "2073-12-10", "key": "bakrid_eid_al_adha"}, {"date": "2073-12-25", "key": "christmas_day"}], "2074": [{"date": "2074-01-15", "key": "sankranti"}, {"date": "2074-01-26", "key": "republic_day"}, {"date": "2074-02-03", "key": "ratha_saptami"}, {"date": "2074-02-24", "key": "maha_shivaratri"}, {"date": "2074-03-13", "key": "holi"}, {"date": "2074-03-28", "key": "ugadi"}, {"date": "2074-04-06", "key": "rama_navami"}, {"date": "2074-04-13", "key": "good_friday"}, {"date": "2074-05-20", "key": "hanuman_jayanti"}, {"date": "2074-08-03", "key": "varalakshmi"}, {"date": "2074-08-15", "key": "independence_day"}, {"date": "2074-08-15", "key": "janmashtami"}, {"date": "2074-08-26", "key": "vinayaka_chavithi"}, {"date": "2074-09-21", "key": "mahalaya_amavasya"}, {"date": "2074-09-22", "key": "eid_ul_fitr"}, {"date": "2074-09-30", "key": "vijaya_dashami"}, {"date": "2074-10-02", "key": "gandhi_jayanti"}, {"date": "2074-10-20", "key": "deepavali"}, {"date": "2074-11-03", "key": "karthika_pournami"}, {"date": "2074-11-29", "key": "vaikuntha_ekadashi"}, {"date": "2074-11-29", "key": "bakrid_eid_al_adha"}, {"date": "2074-12-25", "key": "christmas_day"}], "2075": [{"date": "2075-01-15", "key": "sankranti"}, {"date": "2075-01-23", "key": "ratha_saptami"}, {"date": "2075-01-26", "key": "republic_day"}, {"date": "2075-02-14", "key": "maha_shivaratri"}, {"date": "2075-03-02", "key": "holi"}, {"date": "2075-03-17", "key": "ugadi"}, {"date": "2075-03-26", "key": "rama_navami"}, {"date": "2075-04-05", "key": "good_friday"}, {"date": "2075-06-08", "key": "hanuman_jayanti"}, {"date": "2075-08-15", "key": "independence_day"}, {"date": "2075-08-23", "key": "varalakshmi"}, {"date": "2075-09-02", "key": "janmashtami"}, {"date": "2075-09-12", "key": "eid_ul_fitr"}, {"date": "2075-09-14", "key": "vinayaka_chavithi"}, {"date": "2075-10-02", "key": "gandhi_jayanti"}, {"date": "2075-10-09", "key": "mahalaya_amavasya"}, {"date": "2075-10-19", "key": "vijaya_dashami"}, {"date": "2075-11-08", "key": "deepavali"}, {"date": "2075-11-12", "key": "nagula_chavithi"}, {"date": "2075-11-19", "key": "bakrid_eid_al_adha"}, {"date": "2075-11-22", "key": "karthika_pournami"}, {"date": "2075-12-18", "key": "vaikuntha_ekadashi"}, {"date": "2075-12-25", "key": "christmas_day"}]};
    
    (function populateRegionalTsApFestivalsAllYears() {
      for (let y = 2026; y <= 2075; y++) {
        const yStr = String(y);
        if (!FEST_50YR[yStr]) FEST_50YR[yStr] = [];
        const list = FEST_50YR[yStr];
        const addIfMissing = (dateStr, key) => {
          if (!dateStr) return;
          if (!list.some(x => x.key === key)) list.push({ date: dateStr, key });
        };
        const shiftIso = (iso, deltaDays) => {
          const d = new Date(iso + 'T12:00:00');
          d.setDate(d.getDate() + deltaDays);
          return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        };

        // Fixed solar & national/public holidays in every year
        addIfMissing(`${yStr}-01-14`, 'bhogi');
        addIfMissing(`${yStr}-01-15`, 'sankranti');
        addIfMissing(`${yStr}-01-16`, 'kanuma');
        addIfMissing(`${yStr}-01-26`, 'republic_day');
        addIfMissing(`${yStr}-08-15`, 'independence_day');
        addIfMissing(`${yStr}-10-02`, 'gandhi_jayanti');
        addIfMissing(`${yStr}-12-16`, 'dhanurmasam_begins');
        addIfMissing(`${yStr}-12-25`, 'christmas_day');

        // Derive lunar-anchored TS & AP festivals relative to existing anchors in that year
        const ratha = list.find(x => x.key === 'ratha_saptami')?.date;
        if (ratha) {
          addIfMissing(shiftIso(ratha, -2), 'vasant_panchami');
          addIfMissing(shiftIso(ratha, 4), 'bhishma_ekadashi');
          if (y % 2 === 0) addIfMissing(shiftIso(ratha, 8), 'sammakka_jatara');
        }
        const rama = list.find(x => x.key === 'rama_navami')?.date;
        if (rama) {
          addIfMissing(shiftIso(rama, 24), 'akshaya_tritiya');
          addIfMissing(shiftIso(rama, 35), 'narasimha_jayanti');
        }
        const vara = list.find(x => x.key === 'varalakshmi')?.date;
        if (vara) {
          addIfMissing(shiftIso(vara, -36), 'toli_ekadashi');
          addIfMissing(shiftIso(vara, -23), 'guru_purnima');
          addIfMissing(shiftIso(vara, -19), 'telangana_bonalu');
          addIfMissing(shiftIso(vara, -4), 'naga_panchami');
          addIfMissing(shiftIso(vara, 7), 'raksha_bandhan');
        }
        const dasara = list.find(x => x.key === 'vijaya_dashami')?.date;
        if (dasara) {
          addIfMissing(shiftIso(dasara, -9), 'bathukamma_start');
          addIfMissing(shiftIso(dasara, -2), 'saddula_bathukamma');
          addIfMissing(shiftIso(dasara, 8), 'atla_tadde');
        }
        const karthika = list.find(x => x.key === 'karthika_pournami')?.date;
        if (karthika) {
          addIfMissing(shiftIso(karthika, -4), 'utthana_ekadashi');
          addIfMissing(shiftIso(karthika, 21), 'subrahmanya_shashthi');
          addIfMissing(shiftIso(karthika, 29), 'datta_jayanti');
        }
        list.sort((a, b) => a.date.localeCompare(b.date));
      }
    })();

    const FEST_META = {"bhogi": {"emoji": "🔥", "te": "భోగి పండుగ (Bhogi Panduga)", "en": "Bhogi Panduga — First Day of Sankranti", "category": "religious", "desc": "Dawn Bhogi Mantalu bonfire, Gobbemmalu rangoli & evening Regi Pallu blessings.", "story": ["Bhogi marks the final day of Dhanurmasam and the Sun's transition into Uttarayanam, honoring Lord Indra and Andal's Thiruppavai vrata."], "teStory": ["భోగి పండుగ ధనుర్మాస ముగింపును మరియు ఉత్తరాయణ ఆగమనాన్ని సూచిస్తుంది."]}, "kanuma": {"emoji": "🐂", "te": "కనుమ పండుగ (Kanuma Panduga)", "en": "Kanuma — Cattle & Harvest Gratitude Festival", "category": "religious", "desc": "Worship of Gomata, farm cattle & Govardhana Puja on the third day of Sankranti.", "story": ["Kanuma honors Gomata and farm cattle, celebrating Lord Krishna's Govardhana Giri protection."], "teStory": ["సంక్రాంతి మరుసటి రోజు కనుమ పండుగ నాడు గోవులకు, ఎద్దులకు ప్రత్యేక పూజలు నిర్వహిస్తారు."]}, "vasant_panchami": {"emoji": "🎶", "te": "వసంత పంచమి (Vasant Panchami)", "en": "Vasant Panchami — Saraswati Puja & Aksharabhyasam", "category": "religious", "desc": "Magha Shukla Panchami worship of Goddess Saraswati & Aksharabhyasam at Basara.", "story": ["Celebrated on Magha Shukla Panchami honoring Goddess Saraswati, deity of learning, music, and wisdom."], "teStory": ["మాఘ శుద్ధ పంచమి నాడు బాసర జ్ఞాన సరస్వతీ ఆలయంలో మరియు ఇళ్లలో చిన్నారులకు అక్షరాభ్యాసం నిర్వహిస్తారు."]}, "bhishma_ekadashi": {"emoji": "📿", "te": "భీష్మ ఏకాదశి (Bhishma Ekadashi)", "en": "Bhishma Ekadashi — Vishnu Sahasranama Parayanam", "category": "religious", "desc": "Magha Shukla Ekadashi; sacred recitation of Sri Vishnu Sahasranama.", "story": ["On Magha Shukla Ekadashi, Bhishma Pitamaha imparted the thousand names of Lord Vishnu (Vishnu Sahasranama) to Yudhishthira."], "teStory": ["మాఘ శుద్ధ ఏకాదశి నాడు భీష్మ పితామహుడు ధర్మరాజుకు శ్రీ విష్ణు సహస్రనామ స్తోత్రాన్ని ఉపదేశించిన పుణ్యదినం."]}, "akshaya_tritiya": {"emoji": "🪙", "te": "అక్షయ తృతీయ (Akshaya Tritiya)", "en": "Akshaya Tritiya — Eternal Prosperity & Chandanotsavam", "category": "religious", "desc": "Vaishakha Shukla Tritiya; Simhachalam Nijaroopa Darshanam & auspicious charity.", "story": ["Vaishakha Shukla Tritiya brings imperishable merit for charity and marks Simhachalam Varaha Lakshmi Narasimha Swamy's annual Nijaroopa Darshanam."], "teStory": ["వైశాఖ శుద్ధ తదియ నాడు సింహాచలంలో శ్రీ వరాహ లక్ష్మీ నృసింహ స్వామి నిజరూప దర్శనం మరియు అక్షయ పుణ్యఫల దానాలు నిర్వహిస్తారు."]}, "narasimha_jayanti": {"emoji": "🦁", "te": "నృసింహ జయంతి (Sri Narasimha Jayanti)", "en": "Sri Narasimha Jayanti — Appearance of Ugra Narasimha", "category": "religious", "desc": "Vaishakha Shukla Chaturdashi twilight worship of Prahlada Varada Narasimha.", "story": ["At twilight on Vaishakha Shukla Chaturdashi, Lord Maha Vishnu manifested from a pillar as Sri Narasimha to protect Bhakta Prahlada."], "teStory": ["వైశాఖ శుద్ధ చతుర్దశి సంధ్యా సమయంలో భక్త ప్రహ్లాదుని రక్షణార్థం శ్రీమహావిష్ణువు స్తంభం నుండి శ్రీ నృసింహ స్వామిగా ఆవిర్భవించిన పవిత్ర దినం."]}, "toli_ekadashi": {"emoji": "🙏", "te": "తొలి ఏకాదశి (Toli Ekadashi)", "en": "Toli Ekadashi — Chaturmasya Vratam Begins", "category": "religious", "desc": "Ashadha Shukla Ekadashi; Lord Vishnu enters Yoga Nidra & Pelala Pindi naivedyam.", "story": ["Ashadha Shukla Ekadashi inaugurates Chaturmasya Vratam as Lord Vishnu enters Yoga Nidra; Telugu households offer Pelala Pindi."], "teStory": ["ఆషాఢ శుద్ధ ఏకాదశి నుండి చాతుర్మాస్య వ్రతం ప్రారంభమవుతుంది; తెలుగు ఇళ్లలో పేలాల పిండి నివేదిస్తారు."]}, "guru_purnima": {"emoji": "📖", "te": "గురు పూర్ణిమ (Guru Purnima)", "en": "Guru Purnima — Vyasa Purnima", "category": "religious", "desc": "Ashadha Pournami worship of Maharshi Veda Vyasa & spiritual Gurus.", "story": ["Ashadha Pournami celebrates the birth of Maharshi Veda Vyasa and honors spiritual teachers."], "teStory": ["ఆషాఢ పౌర్ణమి నాడు వేదవ్యాస మహర్షి జయంతి మరియు గురుపూజోత్సవం నిర్వహిస్తారు."]}, "telangana_bonalu": {"emoji": "🏺", "te": "తెలంగాణ బోనాలు (Telangana Bonalu)", "en": "Telangana Ashadha Bonalu — Mahankali Jatara", "category": "religious", "desc": "Multi-week Ashadha Masam festival across Golconda, Secunderabad (Ujjaini Mahankali), and Lal Darwaza temples.", "story": ["Women offer decorated Bonam pots of cooked rice, jaggery, and neem leaves to Goddess Mahankali across Secunderabad and Hyderabad."], "teStory": ["ఆషాఢ మాసంలో సికింద్రాబాద్ ఉజ్జయిని మహంకాళి, గోల్కొండ, లాల్ దర్వాజా ఆలయాలలో అమ్మవారికి భక్తిశ్రద్ధలతో బోనాలు సమర్పిస్తారు."]}, "naga_panchami": {"emoji": "🐍", "te": "నాగ పంచమి (Naga Panchami)", "en": "Naga Panchami — Naga Devata & Subrahmanya Puja", "category": "religious", "desc": "Shravana Shukla Panchami milk & turmeric offerings at Valmikam.", "story": ["Celebrated on Shravana Shukla Panchami honoring Naga Devatas and Lord Subrahmanya."], "teStory": ["శ్రావణ శుద్ధ పంచమి నాడు నాగదేవతలకు పాలు, పసుపు కుంకుమలతో పూజలు నిర్వహిస్తారు."]}, "raksha_bandhan": {"emoji": "🧵", "te": "రాఖీ పౌర్ణమి (Raksha Bandhan & Hayagriva Jayanti)", "en": "Raksha Bandhan & Jandhyala Purnima", "category": "religious", "desc": "Shravana Pournami Upakarma, Hayagriva Jayanti & sibling bond festival.", "story": ["Shravana Pournami celebrates sacred Raksha threads, Vedic Upakarma (Jandhyala Purnima), and Sri Hayagriva Jayanti."], "teStory": ["శ్రావణ పౌర్ణమి నాడు రాఖీ పండుగ, జంధ్యాల పూర్ణిమ (ఉపాకర్మ) మరియు హయగ్రీవ జయంతి జరుపుకుంటారు."]}, "bathukamma_start": {"emoji": "💐", "te": "ఎంగిలి పూల బతుకమ్మ & దేవీ నవరాత్రులు (Bathukamma Begins)", "en": "Engili Pula Bathukamma & Sharad Navaratri Begins", "category": "religious", "desc": "Mahalaya Amavasya (Petramasa) opens Telangana's 9-day Bathukamma; Sharad Navaratri starts next day (Padyami).", "story": ["Engili Pula Bathukamma begins on Mahalaya Amavasya (Petramasa) in Telangana, honoring Goddess Gauri. Sharad Navaratri Ghatasthapana starts the following day (Ashwayuja Shukla Padyami)."], "teStory": ["తెలంగాణలో మహాలయ అమావాస్య (పెత్రామాస) నాడు ఎంగిలి పూల బతుకమ్మతో 9 రోజుల బతుకమ్మ సంబరాలు ప్రారంభమవుతాయి; మరుసటి రోజు ఆశ్వయుజ శుద్ధ పాడ్యమి నుండి దేవీ శరన్నవరాత్రులు మొదలవుతాయి."]}, "saddula_bathukamma": {"emoji": "🌺", "te": "సద్దుల బతుకమ్మ & దుర్గాష్టమి (Saddula Bathukamma)", "en": "Saddula Bathukamma & Maha Durgashtami", "category": "religious", "desc": "Grand 9th-day Bathukamma immersion with five varieties of Saddulu prasadam.", "story": ["Grand finale of Bathukamma on Durgashtami with seven-tiered floral stacks, rhythmic dances, and five varieties of Saddulu."], "teStory": ["దుర్గాష్టమి నాడు సద్దుల బతుకమ్మ వేడుకలలో భాగంగా ఐదు రకాల సద్దులు నివేదించి చెరువులలో బతుకమ్మలను నిమజ్జనం చేస్తారు."]}, "atla_tadde": {"emoji": "🌕", "te": "అట్ల తద్ది (Atla Tadde)", "en": "Atla Tadde — Goddess Gauri Vratam", "category": "religious", "desc": "Ashwayuja Krishna Tritiya moonrise vrata & Atlu (dosa) naivedyam.", "story": ["Observed by Telugu women on Ashwayuja Krishna Tritiya for marital harmony and family well-being, breaking fast after moonrise."], "teStory": ["ఆశ్వయుజ బహుళ తదియ నాడు తెలుగు మహిళలు గౌరీ దేవిని పూజించి చంద్రోదయ దర్శనంతో అట్ల తద్ది వ్రతం ఆచరిస్తారు."]}, "utthana_ekadashi": {"emoji": "🪔", "te": "ఉత్థాన ఏకాదశి (Utthana Ekadashi)", "en": "Utthana / Prabodhini Ekadashi & Tulasi Kalyanam", "category": "religious", "desc": "Kartika Shukla Ekadashi end of Chaturmasya & Tulasi Brindavanam puja.", "story": ["Marks the awakening of Lord Maha Vishnu from Yoga Nidra on Kartika Shukla Ekadashi, concluding Chaturmasya Vratam."], "teStory": ["కార్తీక శుద్ధ ఏకాదశి నాడు శ్రీమహావిష్ణువు యోగనిద్ర నుండి మేల్కొనే పుణ్యదినం మరియు తులసీ కల్యాణ ప్రారంభం."]}, "sankranti": {"emoji": "🪁", "te": "మకర సంక్రాంతి (Makara Sankranti)", "en": "Makara Sankranti — Pedda Panduga", "category": "religious", "desc": "Sun enters Makara Rashi; Uttarayanam Punya Kalam, Ariselu, Haridasulu & harvest blessings.", "story": ["Astronomical & Puranic Significance: Makara Sankranti marks Surya Bhagavan entering Makara Rashi (Capricorn), beginning the six-month Uttarayanam northward journey.", "Surya, Shani & Bhishma Pitamaha: Surya visits his son Shani's house in Makara, symbolizing harmony; Bhishma Pitamaha awaited Uttarayanam before attaining Moksha.", "Telugu Cultural Celebrations: Celebrated as Pedda Panduga with muggulu, Ariselu, Til-Gud, and gratitude toward farmers and cattle."], "teStory": ["ఖగోళ & పురాణ విశేషం: సూర్యభగవానుడు మకర రాశిలోకి ప్రవేశించే పుణ్యకాలమే మకర సంక్రాంతి. ఇక్కడి నుండి దేవతల పగలు అయిన ఆరు నెలల ఉత్తరాయణ పుణ్యకాలం ప్రారంభమవుతుంది.", "సూర్య-శని & భీష్మ పితామహ కథ: ఈ రోజు సూర్యుడు తన కుమారుడు శని ఇంటికి వస్తాడని పురాణ కథనం. మహాభారతంలో అంపశయ్యపై ఉన్న భీష్మ పితామహుడు ఉత్తరాయణ పుణ్యకాలం కోసం వేచి ఉండి సంక్రాంతి వేళ మోక్షం పొందారు.", "తెలుగు సంస్కృతి: పెద్ద పండుగగా జరుపుకునే సంక్రాంతి వేళ అరిసెలు, సకినాలు, బొబ్బట్లు, నువ్వుల ఉండలు, హరిదాసుల కీర్తనలు, గంగిరెద్దుల సందడి మరియు గాలిపటాల వేడుకలు ఘనంగా జరుగుతాయి."], "hiStory": ["पर्व का महत्व: మకర సంక్రాంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "ratha_saptami": {"emoji": "☀️", "te": "రథ సప్తమి (Ratha Saptami)", "en": "Ratha Saptami — Surya Jayanti", "category": "religious", "desc": "Magha Shukla Saptami; sacred Jilledu leaf/Akshata bath and Surya Namaskaram.", "story": ["Origin & Meaning: Celebrated on Magha Shukla Saptami as Surya Bhagavan's sacred manifestation day guiding health, clarity, and vitality.", "Observances: Devotees place seven Calotropis (Jilledu) leaves and rice grains on the head and shoulders during morning abhyangana bath and chant Aditya Hridayam."], "teStory": ["సూర్య జయంతి విశేషం: మాఘ శుద్ధ సప్తమి నాడు కశ్యప ప్రజాపతి, అదితి దంపతులకు సూర్యభగవానుడు జన్మించి ఏడు గుర్రాల రథంపై ఉత్తర దిశగా పయనించిన పుణ్యదినం.", "అర్క పత్ర స్నానం: ఉదయాన్నే తల, భుజాలు, మోకాళ్లపై ఏడు జిల్లేడు ఆకులు, రేగు పళ్లు ఉంచుకుని స్నానం చేసి, ఆరుబయట పొంగలి వండి సూర్యునికి నివేదిస్తారు. తిరుమలలో మలయప్ప స్వామి ఏడు వాహనాలపై ఊరేగుతారు."], "hiStory": ["पर्व का महत्व: రథ సప్తమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "maha_shivaratri": {"emoji": "🔱", "te": "మహా శివరాత్రి (Maha Shivaratri)", "en": "Maha Shivaratri — Rudra Ratri", "category": "religious", "desc": "Magha Krishna Chaturdashi; four-yama Rudrabhishekam, Bilva archana & night jagarana.", "story": ["Puranic Significance: Marks the sacred union of Lord Shiva and Parvati Devi and the manifestation of the infinite Lingodbhava jyoti.", "Observances: Full-day fasting, four-prahar abhishekam with panchamritam and Bilva leaves, and night-long Shiva nama smarana."], "teStory": ["లింగోద్భవ పురాణ గాథ: మాఘ బహుళ చతుర్దశి అర్ధరాత్రి (లింగోద్భవ కాలం) పరమశివుడు ఆద్యంతాలు లేని జ్యోతిర్లింగ రూపంలో ఆవిర్భవించిన మహా పర్వదినం.", "హాలాహల పానం & శివపార్వతుల కల్యాణం: క్షీరసాగర మథనంలో వెలువడిన హాలాహల విషాన్ని లోక రక్షణార్థం శివుడు కంఠంలో దాచుకుని నీలకంఠుడైన రాత్రి, అలాగే శివపార్వతుల దివ్య కల్యాణం జరిగిన పవిత్ర రాత్రి.", "జాగరణ & రుద్రాభిషేకం: భక్తులు ఉపవాసం, రాత్రంతా జాగరణ, నాలుగు యామాలలో పంచామృత రుద్రాభిషేకం, బిల్వార్చన నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: మహా శివరాత్రి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "holi": {"emoji": "🌈", "te": "హోలీ పండుగ (Holi)", "en": "Holi — Kamadahanam & Rang Panchami", "category": "religious", "desc": "Phalguna Purnima celebration of devotion (Prahlada) and spring renewal.", "story": ["Puranic Legend: Celebrates Prahlada's unshakeable devotion to Lord Narayana and the triumph of truth over ego.", "Observances: Evening bonfire and joyous spring colors symbolizing warmth and renewal."], "teStory": ["భక్త ప్రహ్లాద & హోళికా దహనం: విష్ణుభక్తుడైన ప్రహ్లాదుని అగ్నిలో దహించబోయిన హోళిక అగ్నికి ఆహుతై, నారాయణ స్మరణతో ప్రహ్లాదుడు క్షేమంగా బయటపడిన ధర్మ విజయానికి ప్రతీక.", "వసంతోత్సవం: రాధాకృష్ణుల దివ్య ప్రేమకు, వసంత ఆగమనానికి గుర్తుగా సహజ రంగులతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: హోలీ పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "ugadi": {"emoji": "🥭", "te": "ఉగాది పండుగ (Ugadi)", "en": "Ugadi — Telugu & Kannada New Year", "category": "religious", "desc": "Chaitra Shukla Pratipada; Ugadi Pachadi (six tastes), Panchanga Sravanam & new Samvatsaram.", "story": ["Yugadi & New Samvatsaram: 'Yuga-adi' marks the dawn of a new lunar year cycle in the Chaitra Shukla Pratipada under the Amanta calendar.", "Ugadi Pachadi (Shad-Ruchulu): Neem buds, jaggery, tamarind, raw mango, salt, and chili represent life's sorrow, joy, tang, surprise, fear, and anger accepted with equanimity.", "Panchanga Sravanam: Families gather at temples and homes to listen to the year's Samvatsara, Rashi, and rainfall forecast."], "teStory": ["యుగాది & సృష్టి ఆరంభం: చైత్ర శుద్ధ పాడ్యమి నాడు బ్రహ్మదేవుడు సృష్టిని ప్రారంభించిన శుభ ముహూర్తమే ఉగాది. తెలుగు నూతన సంవత్సరం ఈ రోజుతో మొదలవుతుంది.", "ఉగాది పచ్చడి (షడ్రుచులు): వేపపువ్వు (చేదు), బెల్లం (తీపి), మామిడికాయ (వగరు), చింతపండు (పులుపు), ఉప్పు, మిరియాలు/కారం కలిపిన ఉగాది పచ్చడి జీవితంలోని కష్టసుఖాలను సమభావంతో స్వీకరించాలని బోధిస్తుంది.", "పంచాంగ శ్రవణం: సాయంత్రం ఆలయాలలో, ఇళ్లలో పండితుల ద్వారా నూతన సంవత్సర పంచాంగ శ్రవణం వింటారు."], "hiStory": ["पर्व का महत्व: ఉగాది పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "rama_navami": {"emoji": "🏹", "te": "శ్రీరామ నవమి (Sri Rama Navami)", "en": "Sri Rama Navami — Sita Rama Kalyanam", "category": "religious", "desc": "Chaitra Shukla Navami; birth of Maryada Purushottama Sri Rama, Panakam & Vadapappu.", "story": ["Sacred Birth: Lord Sri Rama was born on Chaitra Shukla Navami in Punarvasu Nakshatra to King Dasharatha and Queen Kausalya.", "Traditions: Sita Rama Kalyanam, Panakam (jaggery-pepper drink), Vadapappu (soaked moong dal), and Ramayana parayanam."], "teStory": ["శ్రీరామ జననం: చైత్ర శుద్ధ నవమి, పునర్వసు నక్షత్రం, అభిజిత్ లగ్నంలో అయోధ్యలో దశరథ కౌసల్యలకు శ్రీరామచంద్రుడు అవతరించిన పవిత్ర తిథి.", "సీతారామ కల్యాణం: భద్రాచలం, ఒంటిమిట్ట ఆలయాలలో ముత్యాల తలంబ్రాలతో సీతారాముల కల్యాణ మహోత్సవం, వడపప్పు, పానకం, చలిమిడి ప్రసాదాల పంపిణీ ఘనంగా జరుగుతాయి."], "hiStory": ["पर्व का महत्व: శ్రీరామ నవమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "hanuman_jayanti": {"emoji": "🐒", "te": "హనుమాన్ జయంతి (Hanuman Jayanti)", "en": "Hanuman Jayanti (Telugu Tradition)", "category": "religious", "desc": "Vaishakha Krishna Dashami; Sindoora archana, Vada mala & Hanuman Chalisa.", "story": ["Devotion & Strength: Reveres Sri Anjaneya Swamy—chiranjeevi, embodiment of bhakti, intellect, and selfless service to Sri Rama.", "Observances: Morning abhishekam, sindoora and betel-leaf mala offerings, and Sundara Kanda / Hanuman Chalisa recitation."], "teStory": ["వాయుపుత్ర హనుమంతుని జననం: అంజనాదేవి, కేసరి దంపతులకు జన్మించిన చిరంజీవి శ్రీ ఆంజనేయ స్వామి జయంతి.", "సిందూర అర్చన: శ్రీరాముని దీర్ఘాయుష్షు కోసం సీతమ్మ నుదుట సిందూరం ధరించడం చూసి, హనుమంతుడు ఒళ్లంతా సిందూరం పూసుకున్న భక్తి తత్వానికి గుర్తుగా సిందూర పూజ, తమలపాకుల ఆకుపూజ, వడమాల సమర్పిస్తారు."], "hiStory": ["पर्व का महत्व: హనుమాన్ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "varalakshmi": {"emoji": "🪷", "te": "వరలక్ష్మీ వ్రతం (Varalakshmi Vratam)", "en": "Varalakshmi Vratam — Shravana Shukravaram", "category": "religious", "desc": "Friday before Shravana Pournami (in 2026: Aug 21 Telugu Amanta; Aug 28 North/Drik Purnima Friday variant).", "story": ["Sacred Vratam: Observed on the Friday preceding Shravana Pournami to invoke Ashtalakshmi—Adilakshmi, Dhanya, Dhairya, Gaja, Santana, Vijaya, Vidya, and Dhana.", "Observances: Kalasha sthapana, nine-knotted sacred thread (Toramu) tying, and traditional naivedyam."], "teStory": ["చారుమతి వ్రత కథ: శ్రావణ పౌర్ణమికి ముందు వచ్చే శుక్రవారం వరలక్ష్మీ వ్రతం ఆచరిస్తే అష్టలక్ష్ముల అనుగ్రహం లభిస్తుందని పరమశివుడు పార్వతీదేవికి వివరించారు.", "కలశ & తోర పూజ: ముత్తయిదువులు కలశ స్థాపన చేసి తొమ్మిది ముడుల తోరం కట్టుకుని తొమ్మిది రకాల పిండివంటలు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: వరలక్ష్మీ వ్రతం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "janmashtami": {"emoji": "🦚", "te": "శ్రీకృష్ణాష్టమి (Krishna Janmashtami)", "en": "Sri Krishna Janmashtami (Gokulashtami)", "category": "religious", "desc": "Shravana Krishna Ashtami in Rohini; midnight Krishna puja & Gopashtami/Utla traditions.", "story": ["Divine Advent: Lord Sri Krishna appeared at midnight on Shravana Krishna Ashtami to restore Dharma and protect devotees.", "Observances: Fasting, Bhagavad Gita / Bhagavatam recitation, and midnight puja with butter/makhan offerings."], "teStory": ["శ్రీకృష్ణావతారం: శ్రావణ బహుళ అష్టమి అర్ధరాత్రి రోహిణి నక్షత్రంలో మధురలో దేవకీ వసుదేవులకు శ్రీకృష్ణుడు జన్మించిన పవిత్ర తిథి.", "ఉట్ల పండుగ: ఇళ్లలో చిన్ని కృష్ణుని పాదాలు వేసి వెన్న, అటుకులు, పాలు నివేదించి ఉట్ల పండుగ వేడుకలు జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: శ్రీకృష్ణాష్టమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vinayaka_chavithi": {"emoji": "🐘", "te": "వినాయక చవితి (Vinayaka Chavithi)", "en": "Vinayaka Chavithi (Ganesh Chaturthi)", "category": "religious", "desc": "Bhadrapada Shukla Chaturthi; clay Vinayaka puja, 21 Patri leaves & Undrallu/Kudumulu.", "story": ["Vighnaharta: Lord Vigneshwara is worshipped first before every auspicious undertaking to remove obstacles and bestow wisdom.", "Observances: Eco-friendly clay idol puja with Ekavimsati Patri (21 sacred leaves), modak/undrallu naivedyam, and immersion."], "teStory": ["విఘ్నేశ్వరుని ఆవిర్భావం: భాద్రపద శుద్ధ చవితి నాడు పార్వతీదేవి నలుగుపిండితో బాలుడిని సృష్టించి, శివుని అనుగ్రహంతో గజాననుడిగా గణాధిపత్యం పొందిన శుభదినం.", "ఏకవింశతి పత్ర పూజ: మట్టి వినాయకుడిని ప్రతిష్ఠించి 21 రకాల పత్రాలతో పూజించి ఉండ్రాళ్లు, కుడుములు నివేదిస్తారు."], "hiStory": ["पर्व का महत्व: వినాయక చవితి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "mahalaya_amavasya": {"emoji": "🌾", "te": "మహాలయ అమావాస్య (Mahalaya Amavasya)", "en": "Mahalaya Amavasya (Pitru Paksha Samapti)", "category": "religious", "desc": "Bhadrapada Amavasya; sacred Pitru Tarpanam, Shraddha & ancestral gratitude.", "story": ["Ancestral Gratitude: Marks the culmination of Pitru Paksha, honoring ancestors and elders with water libations (Tarpanam) and charity.", "Observances: Morning river/home tarpanam and annadanam before welcoming Devi Navaratri."], "teStory": ["పితృ పక్ష సమాప్తి: భాద్రపద అమావాస్య నాడు పితృదేవతలకు తర్పణాలు, శ్రాద్ధ విధులు, అన్నదానం నిర్వహించి పూర్వీకుల ఆశీస్సులు పొందుతారు."], "hiStory": ["पर्व का महत्व: మహాలయ అమావాస్య एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vijaya_dashami": {"emoji": "🏹", "te": "విజయదశమి / దసరా (Vijaya Dashami)", "en": "Vijaya Dashami (Dasara)", "category": "religious", "desc": "Ashwayuja Shukla Dashami; Devi triumph, Ayudha/Vidya puja & Shami Vriksha darshanam.", "story": ["Victory of Dharma: Marks Goddess Durga's victory over Mahishasura and Lord Rama's triumph, celebrated across Andhra & Telangana as Pedda Panduga.", "Observances: Ayudha/books/tools puja, Shami leaf exchange with elders, and evening Devi procession."], "teStory": ["ధర్మ విజయం: మహిషాసురునిపై దుర్గాదేవి మరియు రావణునిపై శ్రీరాముడు విజయం సాధించిన పవిత్ర దినం.", "శమీ పూజ & పాలపిట్ట: అజ్ఞాతవాసంలో పాండవులు ఆయుధాలు దాచిన జమ్మి చెట్టుకు 'శమీ శమయతే పాపం' అంటూ పూజ చేసి జమ్మి ఆకులను బంగారంగా పంచుకుంటారు."], "hiStory": ["पर्व का महत्व: విజయదశమి / దసరా एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "deepavali": {"emoji": "🪔", "te": "దీపావళి పండుగ (Deepavali)", "en": "Deepavali — Festival of Lamps", "category": "religious", "desc": "Ashwayuja Krishna Amavasya (following Naraka Chaturdashi); oil lamps & Lakshmi-Kubera puja.", "story": ["Light Over Darkness: Celebrates Naraka Chaturdashi triumph and evening Lakshmi-Ganesha-Kubera puja with rows of earthen oil lamps (Deepalu).", "Observances: Dawn oil bath, evening deeparadhana around home and courtyard, and family gatherings."], "teStory": ["నరకాసుర వధ & దీపోత్సవం: శ్రీకృష్ణ సత్యభామలు నరకాసురుని సంహరించిన నరక చతుర్దశి మరుసటి రోజు అమావాస్య సాయంత్రం ఇళ్లంతా దీపాలతో అలంకరించి ధనలక్ష్మీ పూజ, కేదారేశ్వర వ్రతం నిర్వహిస్తారు."], "hiStory": ["पर्व का महत्व: దీపావళి పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "nagula_chavithi": {"emoji": "🐍", "te": "నాగుల చవితి (Nagula Chavithi)", "en": "Nagula Chavithi — Naga Devata Puja", "category": "religious", "desc": "Karthika Shukla Chaturthi; milk/chalimidi/sesame offering at ant-hills & Naga shrines.", "story": ["Ecological & Puranic Harmony: Honors Naga Devatas—guardians of subterranean waters, fertility, and balance in nature.", "Observances: Offering milk, chalimidi, and chimili at sacred anthills or Nagendra shrines."], "teStory": ["నాగుల చవితి: కార్తీక శుద్ధ చవితి నాడు పుట్టలో పాలు, చలిమిడి, చిమ్మిలి సమర్పించి నాగేంద్ర స్వామిని ఆరాధిస్తారు."], "hiStory": ["पर्व का महत्व: నాగుల చవితి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "karthika_pournami": {"emoji": "🌕", "te": "కార్తీక పౌర్ణమి (Karthika Pournami)", "en": "Karthika Pournami & Deeparadhana", "category": "religious", "desc": "Karthika Shukla Purnima; 365 oil lamps, Karthika Deepam, Jwala Toranam & Shiva/Vishnu puja.", "story": ["Sacred Full Moon of Karthika: Considered one of the holiest Pournamis in Telugu tradition for lighting 365 wicks/lamps and temple deeparadhana.", "Observances: Evening lamp lighting at temples and river ghats, Satyanarayana Vratam, and Jwala Toranam."], "teStory": ["త్రిపురాసుర సంహారం & 365 ఒత్తుల దీపం: కార్తీక పౌర్ణమి నాడు పరమశివుడు త్రిపురాసురులను సంహరించిన సందర్భంగా శివాలయాలలో జ్వాలా తోరణం నిర్వహిస్తారు. భక్తులు ఉసిరికాయ లేదా మట్టి ప్రమిదలలో 365 ఒత్తుల దీపం వెలిగించి నదులలో దీపాలు వదులుతారు."], "hiStory": ["पर्व का महत्व: కార్తీక పౌర్ణమి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "vaikuntha_ekadashi": {"emoji": "🚪", "te": "వైకుంఠ ఏకాదశి (Vaikuntha Ekadashi)", "en": "Vaikuntha Ekadashi (Mukkoti Ekadashi)", "category": "religious", "desc": "Margashirsha Shukla Ekadashi; Uttara Dwaram (Vaikuntha Dwaram) darshan & Vishnu worship.", "story": ["Vaikuntha Dwaram: Revered in Vaishnava agamas as the day the celestial gateway to Vaikuntha opens for devotees.", "Observances: Early morning Uttara Dwaram darshan, fasting/upavasam, and Vishnu sahasranama / Tiruppavai chanting."], "teStory": ["ఉత్తర ద్వార దర్శనం: మార్గశిర శుద్ధ ఏకాదశి నాడు తిరుమల, శ్రీరంగం, భద్రాచలం, యాదాద్రి ఆలయాలలో ఉత్తర ద్వారం (వైకుంఠ ద్వారం) తెరిచి భక్తులకు దర్శనం కల్పిస్తారు."], "hiStory": ["पर्व का महत्व: వైకుంఠ ఏకాదశి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "republic_day": {"emoji": "🇮🇳", "te": "గణతంత్ర దినోత్సవం (Republic Day)", "en": "Republic Day of India", "category": "national", "desc": "Adoption of the Constitution of India on 26 January 1950.", "story": ["Constitutional Milestone: Commemorates January 26, 1950, when India's Constitution came into effect establishing a sovereign, socialist, secular, democratic republic."], "teStory": ["గణతంత్ర దినోత్సవం: 1950 జనవరి 26న భారత రాజ్యాంగం అమలులోకి వచ్చిన చారిత్రక దినోత్సవాన్ని జాతీయ పతాక వందనంతో ఘనంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: గణతంత్ర దినోత్సవం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "independence_day": {"emoji": "🇮🇳", "te": "స్వాతంత్ర్య దినోత్సవం (Independence Day)", "en": "Independence Day of India", "category": "national", "desc": "National celebration of India's independence on 15 August 1947.", "story": ["Freedom & Sovereignty: Marks August 15, 1947, honoring freedom fighters and celebrating India's sovereignty with flag hoisting and cultural programs."], "teStory": ["స్వాతంత్ర్య దినోత్సవం: 1947 ఆగస్టు 15న భారతదేశానికి స్వాతంత్ర్యం సిద్ధించిన శుభదినాన్ని దేశభక్తి గీతాలు, జాతీయ పతాకావిష్కరణతో జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: స్వాతంత్ర్య దినోత్సవం एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "gandhi_jayanti": {"emoji": "🕊️", "te": "గాంధీ జయంతి (Gandhi Jayanti)", "en": "Gandhi Jayanti — Birth Anniversary of Mahatma Gandhi", "category": "national", "desc": "2 October birth anniversary of Mahatma Gandhi celebrating truth, ahimsa & service.", "story": ["Truth & Non-Violence: Honors Mahatma Gandhi (born October 2, 1869) and his ideals of Satya, Ahimsa, Swadeshi, and community service."], "teStory": ["గాంధీ జయంతి: జాతిపిత మహాత్మా గాంధీ జన్మదినం (అక్టోబర్ 2) సందర్భంగా సత్యం, అహింస, స్వచ్ఛత ఆశయాలను స్మరించుకుంటారు."], "hiStory": ["पर्व का महत्व: గాంధీ జయంతి एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "good_friday": {"emoji": "✝️", "te": "గుడ్ ఫ్రైడే (Good Friday)", "en": "Good Friday (Public Holiday)", "category": "religious", "desc": "Christian public holiday commemorating the crucifixion and sacrificial love of Jesus Christ.", "story": ["Observance & Meaning: Observed on the Friday before Easter Sunday as a public holiday across India and worldwide.", "Reflection: A solemn day of prayer, meditation, and reflection on compassion, sacrifice, and forgiveness."], "teStory": ["గుడ్ ఫ్రైడే: ఏసుక్రీస్తు త్యాగం, కరుణ మరియు క్షమాగుణాన్ని స్మరించుకుంటూ ప్రార్థనలు, ఉపవాసాలతో ఆచరించే పవిత్ర దినం."], "hiStory": ["पर्व का महत्व: గుడ్ ఫ్రైడే एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "christmas_day": {"emoji": "🎄", "te": "క్రిస్మస్ పండుగ (Christmas Day)", "en": "Christmas Day (Public Holiday)", "category": "religious", "desc": "25 December public holiday celebrating the birth of Jesus Christ with peace, charity & family.", "story": ["Celebration & Spirit: Celebrated on December 25 every year as a national public holiday across India.", "Traditions: Carol singing, prayers, sharing gifts and sweets, and goodwill across communities."], "teStory": ["క్రిస్మస్ పండుగ: డిసెంబర్ 25న ఏసుక్రీస్తు జన్మదినాన్ని పురస్కరించుకుని చర్చిలలో ప్రత్యేక ప్రార్థనలు, క్యారల్స్, శాంతి మరియు ప్రేమ సందేశాలతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: క్రిస్మస్ పండుగ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "eid_ul_fitr": {"emoji": "🌙", "te": "రంజాన్ / ఈద్-ఉల్-ఫితర్ (Eid-ul-Fitr)", "en": "Eid-ul-Fitr / Ramzan (Public Holiday)", "category": "religious", "desc": "Public holiday marking the end of Ramadan fasting with Eid prayers, charity (Zakat) & festive greetings.", "story": ["Sacred Significance: Marks 1st Shawwal following the month of Ramadan fasting, self-discipline, and reflection.", "Traditions: Morning Eid namaz, giving Zakat-ul-Fitr / charity to those in need, and sharing festive meals with family and neighbors."], "teStory": ["రంజాన్ (ఈద్-ఉల్-ఫితర్): పవిత్ర రంజాన్ మాస ఉపవాస దీక్షల అనంతరం ఈద్గాలలో సామూహిక ప్రార్థనలు, దానధర్మాలు (జకాత్) మరియు షీర్ ఖుర్మాతో ఆనందంగా జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: రంజాన్ / ఈద్-ఉల్-ఫితర్ एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "bakrid_eid_al_adha": {"emoji": "🕌", "te": "బక్రీద్ / ఈద్-ఉల్-అదా (Bakrid / Eid-ul-Adha)", "en": "Bakrid / Eid-ul-Adha (Public Holiday)", "category": "religious", "desc": "Public holiday honoring Prophet Ibrahim's devotion, obedience, and sharing with the community.", "story": ["Heritage & Meaning: Observed on 10th Dhul Hijjah during the Hajj season, commemorating devotion and submission to God.", "Observances: Special morning prayers, charity, and sharing festive food with relatives and neighbors."], "teStory": ["బక్రీద్ (ఈద్-ఉల్-అదా): త్యాగనిరతి, దైవభక్తి మరియు దాతృత్వానికి ప్రతీకగా ప్రత్యేక ప్రార్థనలు, పంచుకునే సంప్రదాయంతో జరుపుకుంటారు."], "hiStory": ["पर्व का महत्व: బక్రీద్ / ఈద్-ఉల్-అదా एक पावन पारंपरिक उत्सव है।", "परंपराएं: श्रद्धालु पूजा-अर्चना, दान और मंगलकामनाओं के साथ यह पर्व मनाते हैं।"]}, "subrahmanya_shashthi": {"emoji": "🦚", "te": "సుబ్రహ్మణ్య షష్ఠి (Subrahmanya Shashthi)", "en": "Subrahmanya Shashthi — Skanda Shashthi", "category": "religious", "desc": "Margashira Shukla Shashthi; sacred worship of Lord Subrahmanya Swamy (Kartikeya) at Mopidevi, Kukke & Tiruttani.", "story": ["Victory of Devasenapati Kartikeya: Celebrated on Margashira Shukla Shashthi, honoring Lord Subrahmanya Swamy's triumph over Tarakasura and protection of devotees.", "Telugu Observances: Devotees visit Mopidevi, Biccavolu, and Kukke Subramanya temples, offering milk, panakam, and Subrahmanya Bhujangam prayers."], "teStory": ["సుబ్రహ్మణ్య షష్ఠి: మార్గశిర శుద్ధ షష్ఠి నాడు తారకాసురుని సంహరించిన దేవసేనాని శ్రీ సుబ్రహ్మణ్య స్వామిని మోపిదేవి, కుక్కే సుబ్రహ్మణ్య, తిరుత్తణి క్షేత్రాలలో భక్తులు ఆరాధిస్తారు."]}, "dhanurmasam_begins": {"emoji": "🌅", "te": "ధనుర్మాస ప్రారంభం (Dhanurmasam Begins)", "en": "Dhanussankramanam — Dhanurmasam Begins", "category": "religious", "desc": "Sun enters Dhanus Rashi; dawn Tiruppavai parayanam and Vishnu temple worship.", "story": ["Sacred Month of Devotion: Begins when Surya Bhagavan enters Dhanus Rashi (Sagittarius). Dedicated entirely to Lord Maha Vishnu and Andal's 30 Tiruppavai hymns at dawn."], "teStory": ["ధనుర్మాస వ్రతం: సూర్యుడు ధనుస్సు రాశిలోకి ప్రవేశించినప్పటి నుండి మకర సంక్రాంతి వరకు తెల్లవారుజామున గోదాదేవి తిరుప్పావై పాశురాలతో శ్రీ మహావిష్ణువును ఆరాధిస్తారు."]}, "datta_jayanti": {"emoji": "🔱", "te": "శ్రీ దత్త జయంతి (Sri Datta Jayanti)", "en": "Sri Datta Jayanti — Birth of Sri Dattatreya Swamy", "category": "religious", "desc": "Margashira Pournami birth anniversary of Trimurti Avatara Sri Dattatreya Swamy (Pithapuram & Ganagapur).", "story": ["Incarnation of Brahma, Vishnu & Maheshwara: Born on Margashira Pournami to Sage Atri and Mata Anasuya, Sri Dattatreya is revered as the Adi Guru across Pithapuram, Ganagapur, and Kuravapuram.", "Observances: Devotees recite Sri Guru Charitra, Dattatreya Vajra Kavacham, and perform Paduka Puja."], "teStory": ["శ్రీ దత్త జయంతి: మార్గశిర పౌర్ణమి నాడు అత్రి మహర్షి, అనసూయా దేవిలకు త్రిమూర్తి స్వరూపులుగా శ్రీ దత్తాత్రేయ స్వామి అవతరించిన పవిత్ర దినం."]}};

    function getMoonPhaseInfoFromTithi(tithiIdx, elongationDeg = null) {
      const elong = typeof elongationDeg === 'number' ? elongationDeg : ((tithiIdx + 0.5) * 12.0);
      // Illumination fraction from phase angle (pi - elongRad): 0.5 * (1 - cos(elongRad))
      const illumFrac = Math.max(0, Math.min(1, 0.5 * (1 - Math.cos(elong * Math.PI / 180))));
      const illumPct = Math.round(illumFrac * 100);

      if (tithiIdx === 14 || illumPct >= 99) {
        return { emoji: '🌕', labelEn: `Pournami (Full Moon • ${Math.max(99, illumPct)}%)`, labelTe: `పౌర్ణమి (పూర్ణ చంద్రుడు • ${Math.max(99, illumPct)}%)`, illum: 1.0, waxing: true, stage: 'Full Moon' };
      }
      if (tithiIdx === 29 || illumPct <= 1) {
        return { emoji: '🌑', labelEn: `Amavasya (New Moon • ${Math.min(1, illumPct)}%)`, labelTe: `అమావాస్య (అమావాస్య • ${Math.min(1, illumPct)}%)`, illum: 0.0, waxing: false, stage: 'New Moon' };
      }
      if (tithiIdx < 14) {
        const emoji = tithiIdx < 3 ? '🌒' : tithiIdx < 7 ? '🌓' : '🌔';
        const stage = tithiIdx < 6 ? 'Waxing Crescent' : (tithiIdx < 8 ? 'First Quarter' : 'Waxing Gibbous');
        return {
          emoji,
          labelEn: `Shukla Tithi ${tithiIdx + 1} (${illumPct}% Waxing)`,
          labelTe: `శుక్ల తిథి ${tithiIdx + 1} (${illumPct}% వృద్ధి)`,
          illum: illumFrac,
          waxing: true,
          stage
        };
      }
      const kDay = tithiIdx - 14;
      const emoji = kDay < 7 ? '🌖' : kDay < 11 ? '🌗' : '🌘';
      const stage = kDay < 6 ? 'Waning Gibbous' : (kDay < 8 ? 'Last Quarter' : 'Waning Crescent');
      return {
        emoji,
        labelEn: `Krishna Tithi ${kDay} (${illumPct}% Waning)`,
        labelTe: `కృష్ణ తిథి ${kDay} (${illumPct}% క్షీణత)`,
        illum: illumFrac,
        waxing: false,
        stage
      };
    }

    function updateMoonPhaseFromTithi(tithiIdx, elongationDeg = null) {
      const info = getMoonPhaseInfoFromTithi(tithiIdx, elongationDeg);
      const isTe = currentLang === 'te';
      const iconEl = document.getElementById('moonPhaseIcon');
      if (iconEl) iconEl.textContent = info.emoji;
      const badgeEl = document.getElementById('moonPhaseBadge');
      if (badgeEl) badgeEl.textContent = `${info.emoji} ${isTe ? info.labelTe : info.labelEn}`;

      const moonDot = document.getElementById('moonDot');
      const overlay = document.getElementById('moonPhaseOverlay');
      if (moonDot && overlay) {
        const cx = parseFloat(moonDot.getAttribute('cx') || '180');
        const cy = parseFloat(moonDot.getAttribute('cy') || '48');
        const r = parseFloat(moonDot.getAttribute('r') || '7.5');
        // Shade ONLY the unlit portion accurately:
        // Waxing (Shukla): lit on RIGHT, dark shadow on LEFT (sweep=1 goes left from top to bottom).
        // Waning (Krishna): lit on LEFT, dark shadow on RIGHT (sweep=0 goes right from top to bottom).
        if (tithiIdx === 14 || info.illum >= 0.99) {
          moonDot.setAttribute('fill', '#fef08a');
          overlay.setAttribute('d', '');
        } else if (tithiIdx === 29 || info.illum <= 0.01) {
          moonDot.setAttribute('fill', '#1e293b');
          overlay.setAttribute('d', '');
        } else if (info.waxing) {
          moonDot.setAttribute('fill', '#fef9c3');
          const darkFrac = 1 - info.illum;
          const rx = Math.max(0.4, Math.abs(1 - 2 * darkFrac) * r);
          const bulgeSweep = darkFrac > 0.5 ? 0 : 1;
          overlay.setAttribute('d', `M ${cx},${cy - r} A ${r},${r} 0 0,1 ${cx},${cy + r} A ${rx.toFixed(2)},${r} 0 0,${bulgeSweep} ${cx},${cy - r} Z`);
        } else {
          moonDot.setAttribute('fill', '#fef9c3');
          const darkFrac = 1 - info.illum;
          const rx = Math.max(0.4, Math.abs(1 - 2 * darkFrac) * r);
          const bulgeSweep = darkFrac > 0.5 ? 1 : 0;
          overlay.setAttribute('d', `M ${cx},${cy - r} A ${r},${r} 0 0,0 ${cx},${cy + r} A ${rx.toFixed(2)},${r} 0 0,${bulgeSweep} ${cx},${cy - r} Z`);
        }
      }
    }

    
    function syncLocationAcrossAllTabs(lat, lon, name, tz = 'Asia/Kolkata') {
      const cleanName = stripWardOrDivision(name) || name;
      userOrigin = {
        lat: Number(lat),
        lon: Number(lon),
        name: cleanName,
        cityCode: detectNearestHubCode(Number(lat), Number(lon))
      };
      // Also update or insert into `cities` so Clock & Panchangam use the exact same location
      const existingIdx = cities.findIndex(c => c.name.toLowerCase() === cleanName.toLowerCase());
      if (existingIdx !== -1) {
        selectedCityIndex = existingIdx;
      } else {
        const gpsSlot = cities.findIndex(c => c.label === 'Live GPS' || c.label === 'Selected Location');
        const entry = { name: cleanName, tz: tz || 'Asia/Kolkata', lat: Number(lat), lon: Number(lon), label: 'Selected Location' };
        if (gpsSlot !== -1) {
          cities[gpsSlot] = entry;
          selectedCityIndex = gpsSlot;
        } else {
          cities.unshift(entry);
          selectedCityIndex = 0;
        }
      }
      const o1 = document.getElementById('originLabel');
      if (o1) o1.textContent = cleanName;
      if (typeof fetchLiveNearestRailwayStationFromGps === 'function') {
        fetchLiveNearestRailwayStationFromGps(Number(lat), Number(lon)).then((st) => {
          if (st) {
            if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
            const mSel = document.getElementById('modalBoardingSelect');
            const activeId = document.getElementById('templeModal')?.dataset?.activeTempleId;
            if (mSel && activeId && typeof window.openTempleModal === 'function') {
              const focusMode = document.getElementById('templeModal')?.dataset?.activeFocus || 'trains';
              window.openTempleModal(activeId, focusMode);
            }
          }
        }).catch(() => {});
      }
      if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
      try {
        localStorage.setItem('panchtattva_shared_loc_v1', JSON.stringify({ lat: Number(lat), lon: Number(lon), name: cleanName, tz }));
      } catch (e) {}
      fetchCityTemperatures();
      if (typeof fetchOriginLiveTemp === 'function') fetchOriginLiveTemp();
      tickClocks();
      renderAll();
    }

    window.selectHomeIndiaCity = (val) => {
      if (!val) return;
      const [name, tz, latStr, lonStr] = val.split('|');
      const presetEl = document.getElementById('userLocationPreset');
      if (presetEl) {
        const matchOpt = Array.from(presetEl.options).find(o => o.value.toLowerCase().includes(name.toLowerCase()));
        if (matchOpt) presetEl.value = matchOpt.value;
      }
      syncLocationAcrossAllTabs(parseFloat(latStr), parseFloat(lonStr), name, tz || 'Asia/Kolkata');
    };

    let use24HourClock = false;
    try {
      use24HourClock = localStorage.getItem('panchtattva_24h_clock') === '1';
    } catch (e) {}

    window.toggleClockFormatSlider = (val) => {
      use24HourClock = String(val) === '1';
      try { localStorage.setItem('panchtattva_24h_clock', use24HourClock ? '1' : '0'); } catch (e) {}
      const lbl = document.getElementById('clockModeLabel');
      const lbl12 = document.getElementById('clockMode12Label');
      const sl = document.getElementById('clockFormatSlider');
      if (sl) sl.value = use24HourClock ? '1' : '0';
      if (lbl12) {
        lbl12.textContent = '12h';
        lbl12.className = use24HourClock ? 'text-[10px] font-mono text-slate-400' : 'text-[10px] font-mono text-amber-300 font-bold';
      }
      if (lbl) {
        lbl.textContent = '24h';
        lbl.className = use24HourClock ? 'text-[10px] font-mono text-amber-300 font-bold' : 'text-[10px] font-mono text-slate-400';
      }
      tickClocks();
    };

    const INDIAN_CITY_LANDMARKS = [
      { name: 'Bolarum, Secunderabad', lat: 17.5125, lon: 78.5110 },
      { name: 'Secunderabad', lat: 17.4948, lon: 78.5011 },
      { name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
      { name: 'Vijayawada', lat: 16.5062, lon: 80.6480 },
      { name: 'Visakhapatnam', lat: 17.6868, lon: 83.2185 },
      { name: 'Tirupati', lat: 13.6288, lon: 79.4192 },
      { name: 'Warangal', lat: 17.9689, lon: 79.5941 },
      { name: 'Bengaluru', lat: 12.9716, lon: 77.5946 },
      { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
      { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
      { name: 'New Delhi', lat: 28.6139, lon: 77.2090 }
    ];

    function findNearestKnownPlace(lat, lon) {
      let best = INDIAN_CITY_LANDMARKS[0];
      let bestD = Infinity;
      for (const item of INDIAN_CITY_LANDMARKS) {
        const d = haversineKm(lat, lon, item.lat, item.lon);
        if (d < bestD) { bestD = d; best = item; }
      }
      return best.name;
    }

    function stripWardOrDivision(str) {
      if (!str) return '';
      return str
        .replace(/\b(ward|division|div)\s*[-#:]*\s*\d+\b/gi, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/^[,\s-]+|[,\s-]+$/g, '')
        .trim();
    }

    async function resolvePlaceNameFromCoords(lat, lon) {
      const fallback = stripWardOrDivision(findNearestKnownPlace(lat, lon));
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=14&addressdetails=1`, {
          headers: { 'Accept': 'application/json' }
        });
        if (!res.ok) return fallback;
        const data = await res.json();
        const addr = data.address || {};
        const rawLoc = addr.suburb || addr.neighbourhood || addr.residential || addr.village || addr.town || addr.city_district || '';
        const rawCity = addr.city || addr.county || addr.state_district || '';
        const locality = stripWardOrDivision(rawLoc);
        const city = stripWardOrDivision(rawCity);
        if (locality && city && locality.toLowerCase() !== city.toLowerCase()) {
          return `${locality}, ${city}`;
        }
        return locality || city || fallback;
      } catch (e) {
        return fallback;
      }
    }

    window.useHomeGpsLocation = () => {
      const subEl = document.getElementById('heroCitySub');
      if (!navigator.geolocation) {
        if (subEl) subEl.textContent = 'GPS not supported on this browser';
        return;
      }
      if (subEl) subEl.textContent = 'Acquiring GPS & resolving exact place name...';
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = +pos.coords.latitude.toFixed(4);
          const lon = +pos.coords.longitude.toFixed(4);
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
          const [resolvedName] = await Promise.all([
            resolvePlaceNameFromCoords(lat, lon),
            fetchLiveNearestRailwayStationFromGps(lat, lon).catch(() => null)
          ]);
          syncLocationAcrossAllTabs(lat, lon, resolvedName, tz);
        },
        () => {
          if (subEl) subEl.textContent = 'GPS permission denied — select city from list';
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    function formatLocalizedDateShort(isoStr) {
      const d = new Date(isoStr + 'T12:00:00');
      if (currentLang === 'te') {
        const teMonths = ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'];
        return `${String(d.getDate()).padStart(2, '0')} ${teMonths[d.getMonth()]} ${d.getFullYear()}`;
      }
      if (false) {
        const hiMonths = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
        return `${String(d.getDate()).padStart(2, '0')} ${hiMonths[d.getMonth()]} ${d.getFullYear()}`;
      }
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    function findNextLunarMilestone(refDateObj, targetTithiIdx) {
      const isTe = currentLang === 'te';
      const isHi = false;
      const base = new Date(refDateObj.getFullYear(), refDateObj.getMonth(), refDateObj.getDate(), 12, 0, 0);
      for (let d = 0; d <= 32; d++) {
        const probe = new Date(base.getTime() + d * 86400000);
        const p = getPanchangam(probe, 'Asia/Kolkata');
        if (p.tithiIdx === targetTithiIdx) {
          const iso = `${probe.getFullYear()}-${String(probe.getMonth() + 1).padStart(2, '0')}-${String(probe.getDate()).padStart(2, '0')}`;
          const dp = formatLocalizedDateShort(iso);
          if (isTe) {
            return d === 0 ? `నేడు (${dp})` : d === 1 ? `రేపు (${dp})` : `${dp} (${d} రోజుల్లో)`;
          }
          if (isHi) {
            return d === 0 ? `आज (${dp})` : d === 1 ? `कल (${dp})` : `${dp} (${d} दिन में)`;
          }
          return d === 0 ? `Today (${dp})` : d === 1 ? `Tomorrow (${dp})` : `${dp} (in ${d}d)`;
        }
      }
      return '--';
    }

    function findNextUpcomingFestival(refDateObj) {
      const isTe = currentLang === 'te';
      const isHi = false;
      const isoRef = `${refDateObj.getFullYear()}-${String(refDateObj.getMonth() + 1).padStart(2, '0')}-${String(refDateObj.getDate()).padStart(2, '0')}`;
      const yr = refDateObj.getFullYear();
      const candidates = [
        ...(FEST_50YR[String(yr)] || []),
        ...(FEST_50YR[String(yr + 1)] || [])
      ].sort((a, b) => a.date.localeCompare(b.date));

      for (const item of candidates) {
        if (item.date >= isoRef) {
          const meta = FEST_META[item.key] || { te: item.key, en: item.key };
          const f = formatDateWithDay(item.date);
          const dp = formatLocalizedDateShort(item.date);
          const dayShort = isTe ? f.dayName.slice(0, 3) : isHi ? f.dayName.slice(0, 2) : f.dayName.slice(0, 3);
          const todayLbl = isTe ? 'నేడు' : isHi ? 'आज' : 'Today';
          return {
            name: pureScriptText(meta.te, meta.hi, meta.en),
            when: item.date === isoRef ? `${todayLbl} • ${dp}` : `${dp} (${dayShort})`
          };
        }
      }
      return { name: '--', when: '--' };
    }

    function updateCelestialTelemetry(nowDate, activeCity, panchang) {
      if (!panchang) return;
      const refDate = selectedDate || nowDate;
      const nextFest = findNextUpcomingFestival(refDate);
      const festNameEl = document.getElementById('celestialNextFestName');
      const festDateEl = document.getElementById('celestialNextFestDate');
      if (festNameEl) festNameEl.textContent = nextFest.name;
      if (festDateEl) festDateEl.textContent = nextFest.when;

      const nextFullEl = document.getElementById('celestialNextFull');
      if (nextFullEl) nextFullEl.textContent = findNextLunarMilestone(refDate, 14);

      const nextAmaEl = document.getElementById('celestialNextAmavasya');
      if (nextAmaEl) nextAmaEl.textContent = findNextLunarMilestone(refDate, 29);

      const stageEl = document.getElementById('celestialPhaseName');
      if (stageEl) stageEl.textContent = currentLang === 'te' ? 'రాబోయే విశేషాలు' : 'Upcoming Milestones';
    }

    // Classical Telugu Muhurtha Shastra & Vakya / Surya Siddhanta (Tangirala Lineage • Venkatrama & Co) Event Evaluator
    function getRecommendedTimeWindows(dateObj, activeCity) {
      const sun = calcSunTimes(dateObj, activeCity.lat, activeCity.lon, activeCity.tz);
      const span = (sun.ss.total - sun.sr.total + 1440) % 1440;
      const part = span / 8;
      const noon = sun.sr.total + span / 2;
      const dow = getCityWeekday(dateObj, activeCity.tz);

      // Identify forbidden Ashta-part slots (1-indexed 1..8) for Rahu Kalam & Yamagandam
      const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
      const yamaSlot = [5, 4, 3, 2, 1, 7, 6][dow];
      const gulikaSlot = [7, 6, 5, 4, 3, 2, 1][dow];

      const goodSlots = [];
      for (let s = 1; s <= 8; s++) {
        if (s !== rahuSlot && s !== yamaSlot) {
          goodSlots.push({ slot: s, start: sun.sr.total + (s - 1) * part, end: sun.sr.total + s * part });
        }
      }
      const abhijitStr = `${formatMin12(noon - 24)} – ${formatMin12(noon + 24)}`;
      const gulikaStr = `${formatMin12(sun.sr.total + (gulikaSlot - 1) * part)} – ${formatMin12(sun.sr.total + gulikaSlot * part)}`;
      const rahuStr = `${formatMin12(sun.sr.total + (rahuSlot - 1) * part)} – ${formatMin12(sun.sr.total + rahuSlot * part)}`;
      const primaryWindow = goodSlots[0] ? `${formatMin12(goodSlots[0].start)} – ${formatMin12(goodSlots[0].end)}` : abhijitStr;
      const secondaryWindow = goodSlots[1] ? `${formatMin12(goodSlots[1].start)} – ${formatMin12(goodSlots[1].end)}` : abhijitStr;

      return { primaryWindow, secondaryWindow, abhijitStr, gulikaStr, rahuStr };
    }

    function renderTeluguRitualSuitability(dateObj, panchang) {
      const gridEl = document.getElementById('teluguRitualSuitabilityGrid');
      const badgeEl = document.getElementById('muhurthamOverallBadge');
      const noteEl = document.getElementById('muhurthamShastraNote');
      if (!gridEl || !panchang) return;

      const activeCity = cities[selectedCityIndex] || cities[0];
      const win = getRecommendedTimeWindows(dateObj, activeCity);

      const dow = getCityWeekday(dateObj, activeCity.tz);
      const tIdx = panchang.tithiIdx;
      const tNum = (tIdx % 15) + 1;
      const isShukla = tIdx < 15;
      const nIdx = panchang.nakIdx;
      const sunRashi = panchang.sunRashiIdx;

      const isRikta = (tNum === 4 || tNum === 9 || tNum === 14);
      const isAmavasya = (tIdx === 29);
      const isAshtami = (tNum === 8);
      const isDhanurOrShunyaMasa = (sunRashi === 8 || sunRashi === 11);

      const dhruvaNak = [3, 11, 20, 25].includes(nIdx);
      const mriduNak = [4, 13, 16, 26].includes(nIdx);
      const kshipraNak = [0, 7, 12].includes(nIdx);
      const charaNak = [6, 14, 21, 22, 23].includes(nIdx);
      const avoidMajorCeremonyNak = [1, 8, 17, 18].includes(nIdx);

      const goodWeekday = [1, 3, 4, 5].includes(dow);
      const tithiClean = !isRikta && !isAmavasya && !isAshtami && tNum !== 1;

      const isTe = currentLang === 'te';

      const mHdr = gridEl.closest('.glass')?.querySelector('h3');
      if (mHdr) {
        mHdr.textContent = isTe
          ? 'ముహూర్త & శుభకార్య అనుకూలత & సమయాలు'
          : 'Ritual & Event Suitability & Time Windows';
      }

      // 1. Vivaham
      let marriageStatus = 'AVOID', marriageReason = '', marriageTime = '';
      if (isDhanurOrShunyaMasa) {
        marriageStatus = 'AVOID';
        marriageTime = isTe ? 'వివాహ ముహూర్తాలు నిషిద్ధం' : 'No wedding muhurtham';
        marriageReason = isTe
          ? (sunRashi === 8 ? 'ధనుర్మాసంలో వివాహ ముహూర్తాలు నిషిద్ధం; విష్ణు ఆరాధనకు ప్రశస్తం.' : 'మీన / శూన్య మాసంలో వివాహ, ఉపనయన కార్యక్రమాలు నిషిద్ధం.')
          : (sunRashi === 8 ? 'Dhanurmasam — Telugu tradition avoids weddings this month.' : 'Meena / Shunya Masam — Avoided for Vivaha per Telugu Panchangam.');
      } else if (!tithiClean || avoidMajorCeremonyNak) {
        marriageStatus = 'AVOID';
        marriageTime = isTe ? 'ప్రధాన వివాహానికి అనుకూలం కాదు' : 'Not recommended for weddings';
        marriageReason = isTe
          ? `తిథి (${panchang.tithi}) లేదా నక్షత్రం (${panchang.nakshatra}) వివాహానికి అనుకూలం కాదు.`
          : `Tithi (${panchang.tithi}) or Nakshatra (${panchang.nakshatra}) is non-Vivaha.`;
      } else if ((dhruvaNak || mriduNak || [12, 14].includes(nIdx)) && goodWeekday) {
        marriageStatus = 'AUSPICIOUS';
        marriageTime = `${win.primaryWindow} (${isTe ? 'అభిజిత్' : 'Abhijit'}: ${win.abhijitStr})`;
        marriageReason = isTe
          ? `శుభ తిథి (${panchang.tithi}) + ${panchang.nakshatra} అనుకూలం; పురోహితుల నిర్దేశిత లగ్నంలో, రాహుకాలం (${win.rahuStr}) వర్జించి నిర్వహించండి.`
          : `Shubha Tithi (${panchang.tithi}) + ${panchang.nakshatra}; confirm exact Lagna with Purohit outside Rahu Kalam (${win.rahuStr}).`;
      } else {
        marriageStatus = 'MODERATE';
        marriageTime = `${win.primaryWindow} / ${win.abhijitStr}`;
        marriageReason = isTe
          ? `రాహుకాలం (${win.rahuStr}), దుర్ముహూర్తం వర్జించి ఈ శుభ సమయంలో పురోహితుల సలహాతో లగ్నం నిర్ణయించవచ్చు.`
          : `In this window (outside Rahu Kalam ${win.rahuStr}), confirm exact Lagna with a Siddhanti.`;
      }

      // 2. Nischitartham
      let engStatus = 'MODERATE', engReason = '', engTime = '';
      if (isAmavasya || isRikta || avoidMajorCeremonyNak) {
        engStatus = 'AVOID';
        engTime = isTe ? 'నిశ్చితార్థానికి వర్జ్యం' : 'Avoid engagement';
        engReason = isTe
          ? 'రిక్తా తిథులు, అమావాస్య లేదా భరణి/ఆశ్లేష/జ్యేష్ఠ/మూల నక్షత్రాలలో నిశ్చితార్థం నిషిద్ధం.'
          : 'Avoid engagement on Rikta Tithi, Amavasya, or Bharani/Ashlesha/Jyeshtha/Moola.';
      } else if (isShukla && tithiClean && (dhruvaNak || mriduNak || kshipraNak)) {
        engStatus = 'AUSPICIOUS';
        engTime = `${win.primaryWindow} / ${win.abhijitStr}`;
        engReason = isTe
          ? `శుక్ల పక్ష ${panchang.tithi} + ${panchang.nakshatra} తాంబూల/నిశ్చితార్థాలకు అనుకూలం; రాహుకాలం (${win.rahuStr}) మినహాయించండి.`
          : `Shukla Paksha ${panchang.tithi} + ${panchang.nakshatra} favors engagement; avoid Rahu Kalam (${win.rahuStr}).`;
      } else {
        engStatus = 'MODERATE';
        engTime = `${win.abhijitStr} / ${win.secondaryWindow}`;
        engReason = isTe
          ? `రాహుకాలం (${win.rahuStr}) మరియు యమగండం మినహాయించి ఈ సమయంలో నిర్వహించవచ్చు.`
          : `Favorable during Abhijit/day window excluding Rahu Kalam (${win.rahuStr}) & Yamagandam.`;
      }

      // 3. Gruhapravesham
      let gruhaStatus = 'AVOID', gruhaReason = '', gruhaTime = '';
      if (isDhanurOrShunyaMasa || isAmavasya || isRikta || avoidMajorCeremonyNak) {
        gruhaStatus = 'AVOID';
        gruhaTime = isTe ? 'గృహప్రవేశానికి నిషిద్ధం' : 'Avoid housewarming';
        gruhaReason = isTe
          ? (isDhanurOrShunyaMasa ? 'ధనుర్మాస / శూన్య మాసాలలో గృహప్రవేశం, వాస్తు హోమం నిషిద్ధం.' : `${panchang.tithi} / ${panchang.nakshatra} గృహప్రవేశానికి అనుకూలం కాదు.`)
          : (isDhanurOrShunyaMasa ? 'Dhanurmasam / Shunya Masam — Gruhapravesham is avoided.' : `Avoid housewarming on ${panchang.tithi} / ${panchang.nakshatra}.`);
      } else if (isShukla && (dhruvaNak || mriduNak || nIdx === 7 || nIdx === 12) && goodWeekday) {
        gruhaStatus = 'AUSPICIOUS';
        gruhaTime = `${win.primaryWindow} (${isTe ? 'ఉదయ శుభ వేళ' : 'Morning Window'})`;
        gruhaReason = isTe
          ? `${panchang.nakshatra} + ${panchang.tithi} వాస్తు పూజ, పాలు పొంగించడం, గృహప్రవేశానికి శుభప్రదం; రాహుకాలం (${win.rahuStr}) వద్దు.`
          : `${panchang.nakshatra} + ${panchang.tithi} favors Vastu Puja & Gruhapravesham; avoid Rahu Kalam (${win.rahuStr}).`;
      } else {
        gruhaStatus = 'MODERATE';
        gruhaTime = `${win.primaryWindow}`;
        gruhaReason = isTe
          ? `శుభ లగ్నంలో తాత్కాలిక/అద్దె గృహ ప్రవేశానికి ఈ సమయంలో పరిశీలించవచ్చు; నూతన గృహానికి రోహిణి/పుష్యమి/ఉత్తర/రేవతి శ్రేష్టం.`
          : `Consider in this window for temporary/rented entry; for new homes prefer Rohini/Pushya/Uttara/Revati.`;
      }

      // 4. New Beginnings
      let newStartStatus = 'MODERATE', newStartReason = '', newStartTime = '';
      if (isAmavasya || isRikta) {
        newStartStatus = 'AVOID';
        newStartTime = isTe ? 'కొత్త కార్యక్రమాలకు వర్జ్యం' : 'Avoid new launches';
        newStartReason = isTe
          ? `రిక్తా తిథి (${panchang.tithi}) లేదా అమావాస్య కొత్త వ్యాపార/కార్యారంభాలకు తగినది కాదు.`
          : `Rikta Tithi (${panchang.tithi}) or Amavasya is unsuitable for new ventures.`;
      } else if (isShukla && (kshipraNak || dhruvaNak || mriduNak)) {
        newStartStatus = 'AUSPICIOUS';
        newStartTime = `${win.primaryWindow} / ${win.abhijitStr}`;
        newStartReason = isTe
          ? `శుక్ల పక్ష ${panchang.tithi} + ${panchang.nakshatra} నూతన కార్యాలు, వ్యాపారం, అక్షరాభ్యాసానికి శుభం.`
          : `Shukla Paksha ${panchang.tithi} + ${panchang.nakshatra} favors new business & learning.`;
      } else {
        newStartStatus = 'MODERATE';
        newStartTime = `${win.abhijitStr} (${isTe ? 'గుళిక' : 'Gulika'}: ${win.gulikaStr})`;
        newStartReason = isTe
          ? `ఈ సమయంలో లేదా గుళిక కాలంలో ప్రారంభించవచ్చు; రాహుకాలం (${win.rahuStr}) తప్పక వర్జించాలి.`
          : `Suitable during this window or Gulika Kalam; strictly avoid Rahu Kalam (${win.rahuStr}).`;
      }

      // 5. Prayanam
      let travelStatus = 'MODERATE', travelReason = '', travelTime = '';
      if (isAmavasya || tNum === 14 || [1, 2, 8].includes(nIdx)) {
        travelStatus = 'AVOID';
        travelTime = isTe ? 'దూర ప్రయాణం వాయిదా మేలు' : 'Postpone long travel';
        travelReason = isTe
          ? 'చతుర్దశి/అమావాస్య లేదా భరణి/కృత్తిక/ఆశ్లేష నక్షత్రాలలో దూర ప్రయాణాలు వాయిదా వేయడం మంచిది.'
          : 'Chaturdashi/Amavasya or Bharani/Krittika/Ashlesha suggests postponing long journeys.';
      } else if (kshipraNak || charaNak || mriduNak) {
        travelStatus = 'AUSPICIOUS';
        travelTime = `${win.primaryWindow} / ${win.secondaryWindow}`;
        travelReason = isTe
          ? `${panchang.nakshatra} ప్రయాణాలు, తీర్థయాత్రలు మరియు వాహన కొనుగోలుకు శుభప్రదం (రాహుకాలం ${win.rahuStr} తప్పించి).`
          : `${panchang.nakshatra} favors travel, Yatra & vehicles (avoid Rahu Kalam ${win.rahuStr}).`;
      } else {
        travelStatus = 'MODERATE';
        travelTime = `${win.secondaryWindow} / ${win.abhijitStr}`;
        travelReason = isTe
          ? `సాధారణ ప్రయాణాలకు ఈ సమయం అనుకూలం; బయలుదేరే ముందు దిశ శూల & రాహుకాలం (${win.rahuStr}) చూడండి.`
          : `Good in this window for routine travel; check Disha Shoola & avoid Rahu Kalam (${win.rahuStr}).`;
      }

      const items = [
        { icon: '💍', title: isTe ? 'వివాహం' : 'Vivaham (Marriage)', status: marriageStatus, time: marriageTime, reason: marriageReason },
        { icon: '🤝', title: isTe ? 'నిశ్చితార్థం' : 'Nischitartham (Engagement)', status: engStatus, time: engTime, reason: engReason },
        { icon: '🏠', title: isTe ? 'గృహప్రవేశం' : 'Gruhapravesham (Housewarming)', status: gruhaStatus, time: gruhaTime, reason: gruhaReason },
        { icon: '🚀', title: isTe ? 'నూతన కార్యాలు & వ్యాపారం' : 'New Beginnings & Business', status: newStartStatus, time: newStartTime, reason: newStartReason },
        { icon: '🚆', title: isTe ? 'ప్రయాణం & యాత్ర' : 'Prayanam (Travel & Yatra)', status: travelStatus, time: travelTime, reason: travelReason }
      ];

      const goodCount = items.filter(i => i.status === 'AUSPICIOUS').length;
      if (badgeEl) {
        badgeEl.textContent = goodCount >= 3
          ? (isTe ? '✅ శుభ దినం' : '✅ Shubha Dinam')
          : goodCount >= 1
            ? (isTe ? '⚖️ మిశ్రమ / ఎంపిక' : '⚖️ Mixed / Selective')
            : (isTe ? '⚠️ వర్జ్యం / జాగ్రత్త' : '⚠️ Varjya / Avoid Major');
        badgeEl.className = `text-[10px] font-mono px-2 py-0.5 rounded-full border ${
          goodCount >= 3
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
            : goodCount >= 1
              ? 'bg-amber-500/20 text-amber-200 border-amber-400/30'
              : 'bg-rose-500/20 text-rose-300 border-rose-400/30'
        }`;
      }

      if (noteEl) {
        noteEl.textContent = isTe
          ? `తెలుగు ముహూర్త శాస్త్ర ప్రకారం (${panchang.teluguMonth}, ${panchang.paksha}, ${panchang.tithi}, ${panchang.nakshatra}) • రాహుకాలం: ${win.rahuStr} • అభిజిత్: ${win.abhijitStr}.`
          : `Evaluated per Telugu Muhurtha Shastra (${panchang.teluguMonth}, ${panchang.paksha}, ${panchang.tithi}, ${panchang.nakshatra}) • Rahu Kalam: ${win.rahuStr} • Abhijit: ${win.abhijitStr}.`;
      }

      gridEl.innerHTML = items.map(it => {
        const badgeCls = it.status === 'AUSPICIOUS'
          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
          : it.status === 'MODERATE'
            ? 'bg-amber-500/20 text-amber-200 border-amber-400/35'
            : 'bg-rose-500/20 text-rose-300 border-rose-400/35';
        const statusLbl = it.status === 'AUSPICIOUS'
          ? (isTe ? '✅ శుభం' : '✅ Auspicious')
          : it.status === 'MODERATE'
            ? (isTe ? '⚖️ ఎంపిక' : '⚖️ Selective')
            : (isTe ? '🚫 వర్జ్యం' : '🚫 Avoid');
        return `
          <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">${it.icon} ${it.title}</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeCls}">${statusLbl}</span>
            </div>
            <div class="text-[10px] font-mono text-sky-300">🕒 ${it.time}</div>
            <p class="text-[11px] text-slate-300 leading-snug">${it.reason}</p>
          </div>
        `;
      }).join('');
    }

    function populateLocationCascades() {
      const stSel = document.getElementById('stateFilter');
      const distSel = document.getElementById('districtFilter');
      const mandSel = document.getElementById('mandalFilter');
      if (!stSel || !distSel || !mandSel) return;

      const stVal = stSel.value;
      const prevDist = distSel.value;
      const prevMand = mandSel.value;

      const districts = new Set();
      BASE_TEMPLES.forEach(t => {
        if (stVal === 'ALL' || t.state === stVal) {
          if (t.district) districts.add(t.district);
        }
      });
      if (stVal !== 'ALL' && INDIA_DIVISIONS[stVal]) {
        Object.keys(INDIA_DIVISIONS[stVal]).forEach(d => districts.add(d));
      }
      const sortedDist = Array.from(districts).sort();
      distSel.innerHTML = `<option value="ALL">🏛️ All Districts (${sortedDist.length})</option>` +
        sortedDist.map(d => `<option value="${d}">${d}</option>`).join('');
      distSel.value = sortedDist.includes(prevDist) ? prevDist : 'ALL';

      const distVal = distSel.value;
      const mandals = new Set();
      BASE_TEMPLES.forEach(t => {
        if ((stVal === 'ALL' || t.state === stVal) && (distVal === 'ALL' || t.district === distVal)) {
          if (t.mandal) mandals.add(t.mandal);
        }
      });
      if (stVal !== 'ALL' && distVal !== 'ALL' && INDIA_DIVISIONS[stVal]?.[distVal]) {
        Object.keys(INDIA_DIVISIONS[stVal][distVal]).forEach(m => mandals.add(m));
      }
      const sortedMand = Array.from(mandals).sort();
      mandSel.innerHTML = `<option value="ALL">🌿 All Mandals (${sortedMand.length})</option>` +
        sortedMand.map(m => `<option value="${m}">${m}</option>`).join('');
      mandSel.value = sortedMand.includes(prevMand) ? prevMand : 'ALL';
      if (currentLang === 'te' && typeof window.applyTeluguDomPass === 'function') {
        window.applyTeluguDomPass();
      }
    }

    window.onStateFilterChange = () => {
      const distSel = document.getElementById('districtFilter');
      const mandSel = document.getElementById('mandalFilter');
      if (distSel) distSel.value = 'ALL';
      if (mandSel) mandSel.value = 'ALL';
      populateLocationCascades();
      renderTemples();
    };

    window.onDistrictFilterChange = () => {
      const mandSel = document.getElementById('mandalFilter');
      if (mandSel) mandSel.value = 'ALL';
      populateLocationCascades();
      renderTemples();
    };

    let selectedFiftyYear = 2026;

    window.selectFestivalYear = (yr) => {
      selectedFiftyYear = yr;
      renderFiftyYearArchive();
    };

    window.jumpToFestivalDate = (isoDate) => {
      if (!isoDate) return;
      datePicker.value = isoDate;
      selectedDate = new Date(isoDate + 'T12:00:00');
      calViewYear = selectedDate.getFullYear();
      calViewMonth = selectedDate.getMonth();
      if (calViewYear >= 2026 && calViewYear <= 2075) selectedFiftyYear = calViewYear;
      expandedFestivalDate = isoDate;
      renderAll();
      const card = document.getElementById('selectedDateDetailCard');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };


    function normalizeFestDedupKey(dateStr, fObj) {
      const teBase = (fObj.te || '').replace(/\s*\([^)]*\)/g, '').replace(/[&·•\-–—]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      return `${dateStr}|${teBase}`;
    }

    function getFestivalsForDate(isoStr) {
      const yrStr = (isoStr || '').slice(0, 4);
      const out = [];
      const seen = new Set();

      (ALL_FESTIVALS || []).forEach(f => {
        if (f.date === isoStr) {
          const keyId = normalizeFestDedupKey(f.date, f);
          if (!seen.has(keyId)) {
            seen.add(keyId);
            out.push(f);
          }
        }
      });

      const yrList = FEST_50YR[yrStr] || [];
      yrList.forEach(item => {
        if (item.date === isoStr) {
          const meta = FEST_META[item.key] || { te: item.key, en: item.key, category: 'religious', desc: '', story: [] };
          const cand = {
            date: item.date,
            te: meta.te,
            en: meta.en,
            category: meta.category || 'religious',
            desc: meta.desc || '',
            story: meta.story || [],
            teStory: meta.teStory,
            hiStory: meta.hiStory
          };
          const keyId = normalizeFestDedupKey(item.date, cand);
          if (!seen.has(keyId)) {
            seen.add(keyId);
            out.push(cand);
          }
        }
      });

      return out;
    }

    window.jumpCalendarYear = (yrVal) => {
      const yNum = parseInt(yrVal, 10);
      if (!isNaN(yNum) && yNum >= 2026 && yNum <= 2075) {
        calViewYear = yNum;
        selectedFiftyYear = yNum;
        renderCalendar();
        if (currentLang === "te") enforcePureTeluguDom();
        renderFiftyYearArchive();
      }
    };

    
    function formatFestivalDisplayTitle(rawStr) {
      if (!rawStr) return '';
      const cleaned = String(rawStr)
        .replace(/_/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return cleaned.replace(/(^|[\s(\u2014–-])([a-z])/g, (m, sep, ch) => sep + ch.toUpperCase());
    }

    function escapeFestHtml(s) {
      return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderFiftyYearArchive() {
      const btnGrid = document.getElementById('fiftyYearButtonsGrid');
      const panel = document.getElementById('fiftyYearFestivalsPanel');
      const titleEl = document.getElementById('fiftyYearTitle');
      const badgeEl = document.getElementById('fiftyYearCountBadge');
      if (!btnGrid || !panel) return;

      const years = [];
      for (let y = 2026; y <= 2075; y++) years.push(y);

      btnGrid.innerHTML = years.map(y => {
        const active = y === selectedFiftyYear;
        return `<button type="button" ${active ? 'data-active-yr="1"' : ''} onclick="selectFestivalYear(${y})" class="px-2.5 py-1 rounded-lg text-[11px] font-mono shrink-0 ${active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-200 hover:bg-white/15'}">${y}</button>`;
      }).join('');
      const actBtn = btnGrid.querySelector('[data-active-yr="1"]');
      if (actBtn && typeof actBtn.scrollIntoView === 'function') {
        try { actBtn.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {}
      }

      const list = FEST_50YR[String(selectedFiftyYear)] || [];
      if (titleEl) titleEl.textContent = `Festivals & Pandugalu in ${selectedFiftyYear} (${list.length} dates)`;
      if (badgeEl) badgeEl.textContent = String(selectedFiftyYear);

      panel.innerHTML = list.map(item => {
        const meta = FEST_META[item.key] || { te: item.key, en: item.key, category: 'religious' };
        const dtInfo = formatDateWithDay(item.date);
        const label = pureScriptText(meta.te, meta.hi, meta.en);
        const fEmoji = meta.emoji || (meta.category === 'national' ? '🇮🇳' : '🪔');
        return `
          <div onclick="jumpToFestivalDate('${item.date}')" class="cursor-pointer flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-white/5 to-orange-500/10 hover:from-amber-500/20 hover:to-orange-500/20 border border-amber-400/20 text-xs">
            <div class="min-w-0 truncate flex items-center gap-1.5">
              <span class="text-base shrink-0">${fEmoji}</span>
              <span class="font-sans font-bold text-white truncate">${escapeFestHtml(formatFestivalDisplayTitle(label))}</span>
            </div>
            <div class="text-right font-mono shrink-0">
              <span class="text-amber-300 font-bold">${item.date}</span>
              <span class="text-slate-400 text-[10px] ml-1">(${dtInfo.dayName.slice(0, 3)})</span>
            </div>
          </div>
        `;
      }).join('');
    }

    function tickClocks() {
      const now = new Date();
      const activeCity = cities[selectedCityIndex] || cities[0];
      const slEl = document.getElementById('clockFormatSlider');
      const mLblEl = document.getElementById('clockModeLabel');
      const mLbl12El = document.getElementById('clockMode12Label');
      if (slEl && String(slEl.value) !== (use24HourClock ? '1' : '0')) slEl.value = use24HourClock ? '1' : '0';
      if (mLbl12El) {
        mLbl12El.textContent = '12h';
        mLbl12El.className = use24HourClock ? 'text-[10px] font-mono text-slate-400' : 'text-[10px] font-mono text-amber-300 font-bold';
      }
      if (mLblEl) {
        mLblEl.textContent = '24h';
        mLblEl.className = use24HourClock ? 'text-[10px] font-mono text-amber-300 font-bold' : 'text-[10px] font-mono text-slate-400';
      }
      document.getElementById('heroTime').textContent = now.toLocaleTimeString(use24HourClock ? 'en-GB' : 'en-US', { timeZone: activeCity.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: !use24HourClock });
      document.getElementById('heroDate').textContent = now.toLocaleDateString('en-IN', { timeZone: activeCity.tz, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      const heroTempEl = document.getElementById('heroCityTemp');
      if (heroTempEl) heroTempEl.textContent = getCityTempLabel(activeCity);

      // Update Sun Dot position along Quadratic Bezier M 32 108 Q 180 -12 328 108
      const sun = calcSunTimes(selectedDate, activeCity.lat, activeCity.lon, activeCity.tz);
      const cityParts = new Date(now.toLocaleString('en-US', { timeZone: activeCity.tz }));
      const curMin = cityParts.getHours() * 60 + cityParts.getMinutes();
      const progress = Math.max(0.02, Math.min(0.98, (curMin - sun.sr.total) / Math.max(1, sun.spanMin)));
      const bx = (1 - progress) * (1 - progress) * 32 + 2 * (1 - progress) * progress * 180 + progress * progress * 328;
      const by = (1 - progress) * (1 - progress) * 108 + 2 * (1 - progress) * progress * (-12) + progress * progress * 108;
      const sunDot = document.getElementById('sunDot');
      const sunHalo = document.getElementById('sunHalo');
      if (sunDot) { sunDot.setAttribute('cx', bx.toFixed(1)); sunDot.setAttribute('cy', by.toFixed(1)); }
      if (sunHalo) { sunHalo.setAttribute('cx', bx.toFixed(1)); sunHalo.setAttribute('cy', by.toFixed(1)); }
      const dayTagEl = document.getElementById('heroDayRel');
      if (dayTagEl) dayTagEl.textContent = getRelativeDayTag(now, activeCity.tz);
      try { updateSkyAndLunarArcs(activeCity, now, sun, curMin); } catch (e) {}
      try { updateGoldenHourAndOverlap(now, activeCity, sun); } catch (e) {}
      try { const pNow = getPanchangam(now, activeCity.tz); updateMoonPhaseFromTithi(pNow.tithiIdx, ((pNow.moonSid - pNow.sunSid) % 360 + 360) % 360); updateCelestialTelemetry(now, activeCity, pNow); } catch (e) {}

      document.getElementById('cityList').innerHTML = cities.map((c, idx) => `
        <div onclick="pickCity(${idx})" class="${idx===selectedCityIndex?'gold-border bg-amber-500/10':'glass'} rounded-2xl p-3 cursor-pointer relative">
          <div class="flex items-center justify-between gap-1">
            <div class="text-xs font-bold text-white truncate">${localizePlaceName(c.name)}</div>
            ${cities.length > 1 ? `<button type="button" onclick="deleteCity(event, ${idx})" title="Remove city" class="w-5 h-5 rounded-full bg-white/10 hover:bg-rose-500/30 text-slate-300 hover:text-rose-200 text-[10px] flex items-center justify-center shrink-0">✕</button>` : ''}
          </div>
          <div class="flex items-center justify-between gap-1 mt-1"><span class="text-base font-mono font-bold text-amber-300">${now.toLocaleTimeString('en-US',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',hour12:true})}</span><span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300">${getRelativeDayTag(now, c.tz)}</span></div>
          <div class="mt-1.5 space-y-1">
            <div class="text-[10px] text-slate-400 truncate">${currentLang === 'te' ? c.label.replace('IST • Home', 'భారత సమయం • స్వస్థానం').replace('Selected Location', 'ఎంచుకున్న ప్రదేశం') : c.label}</div>
            <div class="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-rose-500/15 text-rose-200 leading-snug break-words">${getCityTempLabel(c)}</div>
          </div>
        </div>
      `).join('');
    }

    // 4. TRADITIONAL VAKYA / SURYA SIDDHANTA PANCHANGAM ENGINE (Tangirala Family Lineage • Sri Venkatrama & Co)
    const TITHIS_EN = ['Padyami','Vidiya','Tadiya','Chavithi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Pournami','Padyami','Vidiya','Tadiya','Chavithi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Amavasya'];
    const TITHIS_TE = ['పాడ్యమి','విదియ','తదియ','చవితి','పంచమి','షష్ఠి','సప్తమి','అష్టమి','నవమి','దశమి','ఏకాదశి','ద్వాదశి','త్రయోదశి','చతుర్దశి','పౌర్ణమి','పాడ్యమి','విదియ','తదియ','చవితి','పంచమి','షష్ఠి','సప్తమి','అష్టమి','నవమి','దశమి','ఏకాదశి','ద్వాదశి','త్రయోదశి','చతుర్దశి','అమావాస్య'];
    const TITHIS_HI = ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा','प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','अमावस्या'];

    const NAK_EN = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushyami','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Moola','Purvashadha','Uttarashadha','Shravanam','Dhanishtha','Shatabhisha','Purvabhadra','Uttarabhadra','Revati'];
    const NAK_TE = ['అశ్విని','భరణి','కృత్తిక','రోహిణి','మృగశిర','ఆర్ద్ర','పునర్వసు','పుష్యమి','ఆశ్లేష','మఖ','పుబ్బ','ఉత్తర','హస్త','చిత్త','స్వాతి','విశాఖ','అనూరాధ','జ్యేష్ఠ','మూల','పూర్వాషాఢ','ఉత్తరాషాఢ','శ్రవణం','ధనిష్ఠ','శతభిషం','పూర్వాభాద్ర','ఉత్తరాభాద్ర','రేవతి'];
    const NAK_HI = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];

    const YOGAS_EN = ['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shoola','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyan','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'];
    const YOGAS_TE = ['విష్కంభ','ప్రీతి','ఆయుష్మాన్','సౌభాగ్య','శోభన','అతిగండ','సుకర్మ','ధృతి','శూల','గండ','వృద్ధి','ధ్రువ','వ్యాఘాత','హర్షణ','వజ్ర','సిద్ధి','వ్యతీపాత','వరీయాన్','పరిఘ','శివ','సిద్ధ','సాధ్య','శుభ','శుక్ల','బ్రహ్మ','ఇంద్ర','వైధృతి'];

    const KARANAS_EN = ['Bava','Balava','Kaulava','Taitila','Garaja','Vanija','Vishti (Bhadra)','Kimstughna','Shakuni','Chatushpada','Naga'];
    const KARANAS_TE = ['బవ','బాలవ','కౌలవ','తైతిల','గరజ','వణిజ','విష్టి (భద్ర)','కింస్తుఘ్న','శకుని','చతుష్పాద','నాగ'];
    function getKaranaIdxFromHalf(halfIdx) {
      const idx = ((halfIdx % 60) + 60) % 60;
      if (idx === 0) return 7;  // Kimstughna (Shukla Padyami 1st half)
      if (idx === 57) return 8; // Shakuni (Krishna Chaturdashi 2nd half)
      if (idx === 58) return 9; // Chatushpada (Amavasya 1st half)
      if (idx === 59) return 10; // Naga (Amavasya 2nd half)
      return (idx - 1) % 7;
    }

    const RASHIS_EN = ['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karkataka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrischika (Scorpio)','Dhanus (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
    const RASHIS_TE = ['మేష రాశి','వృషభ రాశి','మిథున రాశి','కర్కాటక రాశి','సింహ రాశి','కన్యా రాశి','తులా రాశి','వృశ్చిక రాశి','ధనుస్సు రాశి','మకర రాశి','కుంభ రాశి','మీన రాశి'];
    const RASHIS_HI = ['मेष राशि','वृषभ राशि','मिथुन राशि','कर्क राशि','सिंह राशि','कन्या राशि','तुला राशि','वृश्चिक राशि','धनु राशि','मकर राशि','कुंभ राशि','मीन राशि'];

    const RASHI_LORDS = ['Kuja (Mars)','Shukra (Venus)','Budha (Mercury)','Chandra (Moon)','Surya (Sun)','Budha (Mercury)','Shukra (Venus)','Kuja (Mars)','Guru (Jupiter)','Shani (Saturn)','Shani (Saturn)','Guru (Jupiter)'];
    const RASHI_LORDS_TE = ['కుజుడు (మంగళ)','శుక్రుడు','బుధుడు','చంద్రుడు','రవి (సూర్యుడు)','బుధుడు','శుక్రుడు','కుజుడు (మంగళ)','గురువు','శని','శని','గురువు'];
    const VARAS_EN = ['Ravivaram (Sunday)','Somavaram (Monday)','Mangalavaram (Tuesday)','Budhavaram (Wednesday)','Guruvaram (Thursday)','Shukravaram (Friday)','Shanivaram (Saturday)'];
    const VARAS_TE = ['ఆదివారం (రవివారం)','సోమవారం','మంగళవారం','బుధవారం','గురువారం','శుక్రవారం','శనివారం'];
    // Classical 27-Nakshatra starting ghatis (out of 60 ghatis per Nakshatra; duration = 4 ghatis)
    const AMRUTHA_START_GHATIS = [42,48,54,52,38,35,54,44,56,54,44,42,45,44,38,38,34,38,44,48,44,34,34,42,40,48,54];
    const VARJYAM_START_GHATIS = [50,24,30,40,14,21,30,20,32,30,20,18,21,20,14,14,10,14,20,24,20,10,10,18,16,24,30];
    // 60-year Telugu Samvatsaram cycle (1987-88 = 0 Prabhava, 2025-26 = 38 Viswavasu, 2026-27 = 39 Parabhava, 2027-28 = 40 Plavanga)
    const SAMVATSARAMS_EN = [
      'Prabhava','Vibhava','Shukla','Pramodoota','Prajotpatti','Angirasa','Srimukha','Bhava','Yuva','Dhatu',
      'Ishwara','Bahudhanya','Pramadi','Vikrama','Vrisha','Chitrabhanu','Svabhanu','Tarana','Parthiva','Vyaya',
      'Sarvajitu','Sarvadhari','Virodhi','Vikriti','Khara','Nandana','Vijaya','Jaya','Manmatha','Durmukhi',
      'Hevilambi','Vilambi','Vikari','Sharvari','Plava','Shubhakritu','Shobhakritu','Krodhi','Viswavasu','Parabhava',
      'Plavanga','Kilaka','Saumya','Sadharana','Virodhikritu','Paridhavi','Pramadicha','Ananda','Rakshasa','Nala',
      'Pingala','Kalayukti','Siddharthi','Raudri','Durmati','Dundubhi','Rudhirodgari','Raktakshi','Krodhana','Akshaya'
    ];
    const SAMVATSARAMS_TE = [
      'ప్రభవ','విభవ','శుక్ల','ప్రమోదూత','ప్రజోత్పత్తి','ఆంగీరస','శ్రీముఖ','భవ','యువ','ధాత',
      'ఈశ్వర','బహుధాన్య','ప్రమాది','విక్రమ','వృష','చిత్రభాను','స్వభాను','తారణ','పార్థివ','వ్యయ',
      'సర్వజిత్తు','సర్వధారి','విరోధి','వికృతి','ఖర','నందన','విజయ','జయ','మన్మథ','దుర్ముఖి',
      'హేవిళంబి','విళంబి','వికారి','శార్వరి','ప్లవ','శుభకృతు','శోభకృతు','క్రోధి','విశ్వావసు','పరాభవ',
      'ప్లవంగ','కీలక','సౌమ్య','సాధారణ','విరోధికృతు','పరీధావి','ప్రమాదీచ','ఆనంద','రాక్షస','నళ',
      'పింగళ','కాళయుక్తి','సిద్ధార్థి','రౌద్రి','దుర్మతి','దుందుభి','రుధిరోద్గారి','రక్తాక్షి','క్రోధన','అక్షయ'
    ];
    function getSamvatsaramLabels(gregYear, gregMonth0, baseAmantaIdx, isTe) {
      const teluguStartYear = (gregMonth0 <= 3 && baseAmantaIdx >= 9) ? (gregYear - 1) : gregYear;
      const idx = ((teluguStartYear - 1987) % 60 + 60) % 60;
      return isTe ? `శ్రీ ${SAMVATSARAMS_TE[idx]} నామ సంవత్సరం` : `Sri ${SAMVATSARAMS_EN[idx]} Nama Samvatsaram`;
    }
    const MONTHS_EN = ['Chaitra Masam','Vaishakha Masam','Jyeshtha Masam','Ashadha Masam','Shravana Masam','Bhadrapada Masam','Ashwayuja Masam','Kartika Masam','Margashira Masam','Pushya Masam','Magha Masam','Phalguna Masam'];
    const MONTHS_TE = ['చైత్ర మాసం','వైశాఖ మాసం','జ్యేష్ఠ మాసం','ఆషాఢ మాసం','శ్రావణ మాసం','భాద్రపద మాసం','ఆశ్వయుజ మాసం','కార్తీక మాసం','మార్గశిర మాసం','పుష్య మాసం','మాఘ మాసం','ఫాల్గుణ మాసం'];

    function getJulianDay(dateObj) {
      let y = dateObj.getUTCFullYear();
      let m = dateObj.getUTCMonth() + 1;
      const d = dateObj.getUTCDate() + (dateObj.getUTCHours() + dateObj.getUTCMinutes() / 60 + dateObj.getUTCSeconds() / 3600) / 24;
      if (m <= 2) { y -= 1; m += 12; }
      const A = Math.floor(y / 100);
      const B = 2 - A + Math.floor(A / 4);
      return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
    }

    const SS_MAHAYUGA_DAYS = 1577917828.0;
    const SS_KALI_EPOCH_JD = 588465.28954; // Kali Yuga Epoch (Feb 17/18, 3102 BCE Ujjain midnight)

    let currentAyanamshaMode = 'lahiri';
    let currentSampradayaMode = 'smarta';
    let currentMasamMode = 'amanta';
    try {
      currentAyanamshaMode = localStorage.getItem('panchtattva_ayanamsha') || 'lahiri';
      currentSampradayaMode = localStorage.getItem('panchtattva_sampradaya') || 'smarta';
      currentMasamMode = localStorage.getItem('panchtattva_masam') || 'amanta';
    } catch (e) {}

    function getActiveAyanamsha(jd) {
      if (currentAyanamshaMode === 'surya') {
        const yearsSinceZeroAyan = (jd - 1903396.8) / 365.25875648;
        return yearsSinceZeroAyan * (54.0 / 3600.0) - 1.35;
      }
      // Chitrapaksha (Lahiri • Drik Siddhanta): 23°51'25.5" at J2000.0 + 50.288"/year
      const yearsFromJ2000 = (jd - 2451545.0) / 365.25;
      return 23.857083 + yearsFromJ2000 * (50.288 / 3600.0);
    }

    function getSuryaSiddhantaAyanamsha(jd) {
      return getActiveAyanamsha(jd);
    }

    // Drik (Lahiri) longitudes from Astronomy Engine (js/astronomy-engine.js)
    function getDrikLon(body, jd) {
      const t = Astronomy.MakeTime(new Date((jd - 2440587.5) * 86400000));
      const trop = body === 'Sun' ? Astronomy.SunPosition(t).elon : Astronomy.EclipticGeoMoon(t).lon;
      return ((trop - getActiveAyanamsha(jd)) % 360 + 360) % 360;
    }

    function getSuryaSiddhantaSunLon(jd) {
      if (currentAyanamshaMode === 'lahiri') return getDrikLon('Sun', jd);
      // True Surya Siddhanta Sphuta Ravi (Tangirala Family Lineage • Sri Venkatrama & Co)
      const ahargana = jd - SS_KALI_EPOCH_JD;
      const rad = Math.PI / 180.0;
      const sunMeanRaw = ((ahargana * (4320000.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const centuriesKali = ahargana / 36525.0;
      const raviBija = -0.0317 * centuriesKali;
      const sunMean = ((sunMeanRaw + raviBija) % 360.0 + 360.0) % 360.0;

      const raviMandocca = ((77.283333 + ahargana * (387.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const sunKendra = ((sunMean - raviMandocca) % 360.0 + 360.0) % 360.0;
      const sunEpicycle = 14.0 - (20.0 / 60.0) * Math.abs(Math.sin(sunKendra * rad));
      const sunManda = -Math.asin((sunEpicycle / 360.0) * Math.sin(sunKendra * rad)) * (180.0 / Math.PI);
      return ((sunMean + sunManda) % 360.0 + 360.0) % 360.0;
    }

    function getSuryaSiddhantaMoonLon(jd) {
      if (currentAyanamshaMode === 'lahiri') return getDrikLon('Moon', jd);
      // Classical Surya Siddhanta / Vakya: Manda + Bhujantara
      const ahargana = jd - SS_KALI_EPOCH_JD;
      const rad = Math.PI / 180.0;
      const sunMeanRaw = ((ahargana * (4320000.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const sunMean = ((sunMeanRaw - 0.0317 * (ahargana / 36525.0)) % 360.0 + 360.0) % 360.0;
      const raviMandocca = ((77.283333 + ahargana * (387.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const sunKendra = ((sunMean - raviMandocca) % 360.0 + 360.0) % 360.0;
      const sunEpicycle = 14.0 - (20.0 / 60.0) * Math.abs(Math.sin(sunKendra * rad));
      const sunManda = -Math.asin((sunEpicycle / 360.0) * Math.sin(sunKendra * rad)) * (180.0 / Math.PI);

      const moonMean = ((ahargana * (57753336.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const chandrocca = ((90.0 + ahargana * (488203.0 * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
      const moonKendra = ((moonMean - chandrocca) % 360.0 + 360.0) % 360.0;
      const moonEpicycle = 32.0 - (20.0 / 60.0) * Math.abs(Math.sin(moonKendra * rad));
      const moonManda = -Math.asin((moonEpicycle / 360.0) * Math.sin(moonKendra * rad)) * (180.0 / Math.PI);
      const bhujantaraMoon = sunManda * (13.176358 / 360.0);
      return ((moonMean + moonManda + bhujantaraMoon) % 360.0 + 360.0) % 360.0;
    }

    function getSuryaSiddhantaPlanets(jd) {
      const ahargana = jd - SS_KALI_EPOCH_JD;
      const rad = Math.PI / 180.0, deg = 180.0 / Math.PI;
      const sunMean = ((ahargana * (4320000.0 * 360.0 / SS_MAHAYUGA_DAYS) - 0.0317 * (ahargana / 36525.0)) % 360.0 + 360.0) % 360.0;
      const ayanDiff = currentAyanamshaMode === 'lahiri'
        ? (getActiveAyanamsha(jd) - ((jd - 1903396.8) / 365.25875648) * (54.0 / 3600.0))
        : 0.0;

      const calcTaraGraha = (bhagana, mandocca0, mandaParidhi, sighraParidhi, isInner) => {
        const planetMean = ((ahargana * (bhagana * 360.0 / SS_MAHAYUGA_DAYS)) % 360.0 + 360.0) % 360.0;
        const madhyama = isInner ? sunMean : planetMean;
        const sighrocca = isInner ? planetMean : sunMean;
        const mandaKendra = ((madhyama - mandocca0) % 360.0 + 360.0) % 360.0;
        const mandaPhala = -(mandaParidhi / 360.0) * deg * Math.sin(mandaKendra * rad);
        const mandaSphuta = ((madhyama + mandaPhala) % 360.0 + 360.0) % 360.0;
        const sighraKendra = ((sighrocca - mandaSphuta) % 360.0 + 360.0) % 360.0;
        const r = sighraParidhi / 360.0;
        const sighraPhala = Math.atan2(r * Math.sin(sighraKendra * rad), 1.0 + r * Math.cos(sighraKendra * rad)) * deg;
        return ((mandaSphuta + sighraPhala - ayanDiff) % 360.0 + 360.0) % 360.0;
      };

      const marsLon = calcTaraGraha(2296832.0, 130.0, 75.0, 235.0, false);
      const mercLon = calcTaraGraha(17937060.0, 220.0, 30.0, 133.0, true);
      const jupLon  = calcTaraGraha(364220.0, 171.0, 33.0, 70.0, false);
      const venLon  = calcTaraGraha(7022376.0, 80.0, 12.0, 262.0, true);
      const satLon  = calcTaraGraha(146568.0, 236.0, 49.0, 39.0, false);
      const rahuLon = ((180.0 - ahargana * (232238.0 * 360.0 / SS_MAHAYUGA_DAYS) - ayanDiff) % 360.0 + 360.0) % 360.0;
      const ketuLon = (rahuLon + 180.0) % 360.0;

      return { marsLon, mercLon, jupLon, venLon, satLon, rahuLon, ketuLon };
    }

    function getSiderealAscendant(jd, latDeg, lonDeg, ayanamsha) {
      const T = (jd - 2451545.0) / 36525.0;
      const rad = Math.PI / 180, deg = 180 / Math.PI;
      const gmst = ((280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T ** 3) / 38710000.0) % 360 + 360) % 360;
      const lst = ((gmst + lonDeg) % 360) * rad;
      const eps = 24.0 * rad;
      const lat = latDeg * rad;
      const tropAsc = (Math.atan2(Math.cos(lst), -(Math.sin(lst) * Math.cos(eps) + Math.tan(lat) * Math.sin(eps))) * deg + 360) % 360;
      return ((tropAsc - ayanamsha) % 360 + 360) % 360;
    }

    function describeDayPartClear(hour24, isNextDay, lang) {
      const isTe = lang === 'te';
      if (isNextDay) {
        if (hour24 < 12) return isTe ? 'రేపు ఉదయం వరకు' : 'till tomorrow morning';
        if (hour24 < 17) return isTe ? 'రేపు మధ్యాహ్నం వరకు' : 'till tomorrow afternoon';
        if (hour24 < 21) return isTe ? 'రేపు సాయంత్రం వరకు' : 'till tomorrow evening';
        return isTe ? 'రేపు రాత్రి వరకు' : 'till tomorrow night';
      }
      if (hour24 < 5) return isTe ? 'తెల్లవారుజాము వరకు' : 'till early morning';
      if (hour24 < 12) return isTe ? 'ఉదయం వరకు' : 'till morning';
      if (hour24 < 16) return isTe ? 'మధ్యాహ్నం వరకు' : 'till afternoon';
      if (hour24 < 20) return isTe ? 'సాయంత్రం వరకు' : 'till evening';
      return isTe ? 'రాత్రి వరకు' : 'till night';
    }

    function formatTransitionTime(targetUTC, remHours, tz) {
      const endUTC = new Date(targetUTC + remHours * 3600000);
      const timeStr = endUTC.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true });
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).formatToParts(endUTC);
      const hrVal = parseInt((parts.find(p => p.type === 'hour') || { value: '0' }).value, 10);
      const tzDate = new Date(endUTC.toLocaleString('en-US', { timeZone: tz }));
      const baseDate = new Date(new Date(targetUTC).toLocaleString('en-US', { timeZone: tz }));
      const isNextDay = tzDate.getDate() !== baseDate.getDate() || tzDate.getMonth() !== baseDate.getMonth() || tzDate.getFullYear() !== baseDate.getFullYear() || Math.floor((endUTC.getTime() - targetUTC) / 86400000) >= 1;
      const partPhrase = describeDayPartClear(hrVal, isNextDay, currentLang);
      return `${timeStr} (${partPhrase})`;
    }

    const __ptPanchMemo = new Map();
    function getPanchangam(dateObj, tz = 'Asia/Kolkata') {
      const minuteBucket = Math.floor(dateObj.getTime() / 60000);
      const memoKey = `${minuteBucket}|${tz}|${currentAyanamshaMode}|${currentSampradayaMode}|${currentMasamMode}|${currentLang}`;
      if (__ptPanchMemo.has(memoKey)) return __ptPanchMemo.get(memoKey);
      const targetUTC = dateObj.getTime();
      const jd = getJulianDay(dateObj);
      const ayan = getSuryaSiddhantaAyanamsha(jd);
      const sunSid = getSuryaSiddhantaSunLon(jd);
      const moonSid = getSuryaSiddhantaMoonLon(jd);

      const jdPlus = jd + (1 / 24);
      const sunRate = (((getSuryaSiddhantaSunLon(jdPlus) - sunSid) % 360 + 540) % 360) - 180;
      const moonRate = (((getSuryaSiddhantaMoonLon(jdPlus) - moonSid) % 360 + 540) % 360) - 180;

      const elongation = ((moonSid - sunSid) % 360 + 360) % 360;
      const tithiFloat = elongation / 12.0;
      let tithiIdx = Math.floor(tithiFloat);
      const remTithiDeg = (tithiIdx + 1) * 12.0 - elongation;
      const relRate = Math.max(0.35, moonRate - sunRate);

      // Exact root-finder (bisection over +/- 36h) for Tithi & Nakshatra boundaries
      const findCrossingHours = (phaseFn, targetBoundary, spanDeg, initHours) => {
        const unwrapDiff = (cur, target) => {
          let d = (target - cur) % 360.0;
          if (d < 0) d += 360.0;
          return d;
        };
        const baseVal = phaseFn(targetUTC);
        const targetDeg = (Math.floor(baseVal / spanDeg) + 1) * spanDeg;
        const f = (h) => {
          const val = phaseFn(targetUTC + h * 3600000);
          let diff = (val - targetDeg) % 360.0;
          if (diff > 180.0) diff -= 360.0;
          if (diff < -180.0) diff += 360.0;
          return diff;
        };
        let lo = Math.max(-36.0, initHours - 8.0);
        let hi = Math.min(36.0, initHours + 8.0);
        let fLo = f(lo), fHi = f(hi);
        if (fLo * fHi > 0) {
          lo = -36.0; hi = 36.0;
          fLo = f(lo); fHi = f(hi);
        }
        if (fLo * fHi > 0) return Math.max(0.05, initHours);
        for (let i = 0; i < 28; i++) {
          const mid = 0.5 * (lo + hi);
          const fMid = f(mid);
          if (fLo * fMid <= 0) { hi = mid; fHi = fMid; }
          else { lo = mid; fLo = fMid; }
        }
        return Math.max(0.02, 0.5 * (lo + hi));
      };

      const elongationAtMs = (ms) => {
        const jdM = getJulianDay(new Date(ms));
        return ((getSuryaSiddhantaMoonLon(jdM) - getSuryaSiddhantaSunLon(jdM)) % 360 + 360) % 360;
      };
      const moonSidAtMs = (ms) => {
        const jdM = getJulianDay(new Date(ms));
        return ((getSuryaSiddhantaMoonLon(jdM)) % 360 + 360) % 360;
      };

      const tithiRemHours = findCrossingHours(elongationAtMs, (tithiIdx + 1) * 12.0, 12.0, remTithiDeg / relRate);
      let tithiEndStr = formatTransitionTime(targetUTC, tithiRemHours, tz);

      const nakSpan = 360.0 / 27.0;
      const padaSpan = 360.0 / 108.0;
      let nakIdx = Math.floor(moonSid / nakSpan);
      let pada = Math.floor((moonSid % nakSpan) / padaSpan) + 1;
      const remNakDeg = (nakIdx + 1) * nakSpan - moonSid;
      const nakRemHours = findCrossingHours(moonSidAtMs, (nakIdx + 1) * nakSpan, nakSpan, remNakDeg / Math.max(0.45, moonRate));
      let nakEndStr = formatTransitionTime(targetUTC, nakRemHours, tz);

      let nextTithiIdx = (tithiIdx + 1) % 30;
      let nextNakIdx = (nakIdx + 1) % 27;

      // Sampradaya adjustment: Sri Vaishnava follows Arunodaya-Shuddha Tithi (96 mins before sunrise) vs Smarta Udaya/Aparahna Tithi
      let sampradayaNote = '';
      if (currentSampradayaMode === 'vaishnava') {
        const arunodayaElong = (((moonSid - 1.35) - (sunSid - 0.11)) % 360 + 360) % 360;
        const arunoTithi = Math.floor(arunodayaElong / 12.0);
        if (arunoTithi !== tithiIdx && (tithiIdx === 10 || tithiIdx === 25 || tithiIdx === 14 || tithiIdx === 29)) {
          sampradayaNote = currentLang === 'te' ? ' • శ్రీవైష్ణవ శుద్ధ తిథి నియమం' : ' • Sri Vaishnava Shuddha Rule';
        } else {
          sampradayaNote = currentLang === 'te' ? ' • పాంచరాత్ర/వైఖానస' : ' • Pancharatra/Vaikhanasa';
        }
      } else {
        sampradayaNote = currentLang === 'te' ? ' • స్మార్త ఉదయ తిథి' : ' • Smarta Udaya Rule';
      }

      const rashiIdx = Math.floor(moonSid / 30.0);
      const sunRashiIdx = Math.floor(sunSid / 30.0);

      // Compute exact current Nakshatra start/end for true Nakshatra-based Amrutha Gadiyalu & Varjyam
      const findPrevBoundaryHours = (phaseFn, targetDeg) => {
        const f = (h) => {
          let diff = (phaseFn(targetUTC + h * 3600000) - targetDeg) % 360.0;
          if (diff > 180.0) diff -= 360.0;
          if (diff < -180.0) diff += 360.0;
          return diff;
        };
        let lo = -36.0, hi = 0.0;
        let fLo = f(lo), fHi = f(hi);
        if (fLo * fHi > 0) return -12.0;
        for (let i = 0; i < 28; i++) {
          const mid = 0.5 * (lo + hi);
          const fMid = f(mid);
          if (fLo * fMid <= 0) { hi = mid; fHi = fMid; }
          else { lo = mid; fLo = fMid; }
        }
        return 0.5 * (lo + hi);
      };
      const nakStartMs = targetUTC + findPrevBoundaryHours(moonSidAtMs, nakIdx * nakSpan) * 3600000;
      const nakEndMs = targetUTC + nakRemHours * 3600000;
      const nakDurMs = Math.max(3600000 * 12, nakEndMs - nakStartMs);
      const fmtGhatiWindow = (startGhati) => {
        const sMs = nakStartMs + (startGhati / 60.0) * nakDurMs;
        const eMs = nakStartMs + ((startGhati + 4.0) / 60.0) * nakDurMs;
        const fTime = (ms) => new Date(ms).toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true });
        const dayKey = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
        const baseKey = dayKey(targetUTC);
        const sKey = dayKey(sMs), eKey = dayKey(eMs);
        const dayTag = (k) => {
          if (k === baseKey) return '';
          const dLabel = new Intl.DateTimeFormat(currentLang === 'te' ? 'te-IN' : 'en-IN', { timeZone: tz, day: 'numeric', month: 'short' }).format(new Date(k + 'T12:00:00Z'));
          return ` (${dLabel})`;
        };
        return `${fTime(sMs)}${sKey !== eKey ? dayTag(sKey) : ''} – ${fTime(eMs)}${dayTag(eKey)}`;
      };
      const amruthaStr = fmtGhatiWindow(AMRUTHA_START_GHATIS[nakIdx]);
      const varjyamStr = fmtGhatiWindow(VARJYAM_START_GHATIS[nakIdx]);

      const yogaLon = (moonSid + sunSid) % 360.0;
      const yogaIdx = Math.floor(yogaLon / nakSpan);
      const remYogaDeg = (yogaIdx + 1) * nakSpan - yogaLon;
      const yogaAtMs = (ms) => { const j = getJulianDay(new Date(ms)); return (getSuryaSiddhantaMoonLon(j) + getSuryaSiddhantaSunLon(j)) % 360; };
      const yogaEndStr = formatTransitionTime(targetUTC, findCrossingHours(yogaAtMs, (yogaIdx + 1) * nakSpan, nakSpan, remYogaDeg / Math.max(0.45, moonRate + sunRate)), tz);

      const karanaHalfIdx = Math.floor(elongation / 6.0);
      const karanaIdx = getKaranaIdxFromHalf(karanaHalfIdx);
      const nextKaranaIdx = getKaranaIdxFromHalf(karanaHalfIdx + 1);
      const remKaranaDeg = (karanaHalfIdx + 1) * 6.0 - elongation;
      const karanaEndStr = formatTransitionTime(targetUTC, findCrossingHours(elongationAtMs, (karanaHalfIdx + 1) * 6.0, 6.0, remKaranaDeg / relRate), tz);

      // True Amanta lunar month rule: named after the solar Rashi (0=Mesha..11=Meena)
      // in which the closing Amavasya of that lunar month occurs (with 2-step Newton refinement).
      let jdClosingAma = jd + ((360.0 - elongation) / 12.19075);
      for (let k = 0; k < 2; k++) {
        const sAma = getSuryaSiddhantaSunLon(jdClosingAma);
        const mAma = getSuryaSiddhantaMoonLon(jdClosingAma);
        const diffAma = (((mAma - sAma + 180.0) % 360.0 + 360.0) % 360.0) - 180.0;
        jdClosingAma -= diffAma / 12.19075;
      }
      const sunRashiAtClosingAma = Math.floor(getSuryaSiddhantaSunLon(jdClosingAma) / 30.0);
      const baseAmantaIdx = ((sunRashiAtClosingAma % 12) + 12) % 12;
      const amantaMonthIdx = currentMasamMode === 'purnimanta'
        ? ((tithiIdx >= 15 ? (baseAmantaIdx + 1) : baseAmantaIdx) % 12 + 12) % 12
        : baseAmantaIdx;
      const isTe = currentLang === 'te';

      const tArr = isTe ? TITHIS_TE : TITHIS_EN;
      const nArr = isTe ? NAK_TE : NAK_EN;
      const yArr = isTe ? YOGAS_TE : YOGAS_EN;
      const kArr = isTe ? KARANAS_TE : KARANAS_EN;
      const rArr = isTe ? RASHIS_TE : RASHIS_EN;
      const mArr = isTe ? MONTHS_TE : MONTHS_EN;

      const ayana = (sunSid >= 270.0 || sunSid < 90.0)
        ? (isTe ? 'ఉత్తరాయణం' : 'Uttarayanam')
        : (isTe ? 'దక్షిణాయణం' : 'Dakshinayanam');

      const paksha = tithiIdx < 15
        ? (isTe ? 'శుక్ల పక్షం' : 'Shukla Paksha')
        : (isTe ? 'బహుళ పక్షం' : 'Krishna Paksha');

      const cityDateParts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(dateObj).split('-').map(Number);
      const samvatsaram = getSamvatsaramLabels(cityDateParts[0], cityDateParts[1] - 1, baseAmantaIdx, isTe);
      const dowCity = getCityWeekday(dateObj, tz);
      const vara = isTe ? VARAS_TE[dowCity] : VARAS_EN[dowCity];

      const __pOut = {
        tithiIdx, tithi: tArr[tithiIdx], nextTithi: tArr[nextTithiIdx], tithiEndStr: tithiEndStr + sampradayaNote,
        paksha, vara, samvatsaram, baseAmantaIdx,
        nakIdx, nakshatra: `${nArr[nakIdx]} (${isTe ? 'పాదం' : 'Pada'} ${pada})`, nextNak: nArr[nextNakIdx], nakEndStr,
        pada, yoga: yArr[yogaIdx], nextYoga: yArr[(yogaIdx + 1) % 27], yogaEndStr,
        karana: kArr[karanaIdx], nextKarana: kArr[nextKaranaIdx], karanaEndStr,
        rashiIdx, rashi: rArr[rashiIdx], rashiLord: (isTe ? RASHI_LORDS_TE : RASHI_LORDS)[rashiIdx],
        sunRashi: rArr[sunRashiIdx], sunRashiIdx, moonSid, sunSid,
        moonDeg: moonSid.toFixed(2), sunDeg: sunSid.toFixed(2),
        teluguMonth: mArr[amantaMonthIdx], ayana,
        amruthaStr, varjyamStr
      };
      if (__ptPanchMemo.size > 400) __ptPanchMemo.clear();
      __ptPanchMemo.set(memoKey, __pOut);
      return __pOut;
    }

    function calcAmruthaGadiyalu(dateObj, srMin, ssMin, tz = 'Asia/Kolkata', panchangOpt = null) {
      if (panchangOpt && panchangOpt.amruthaStr) return panchangOpt.amruthaStr;
      try {
        const p = getPanchangam(dateObj, tz);
        if (p && p.amruthaStr) return p.amruthaStr;
      } catch (e) {}
      return '--';
    }

    function calcMuhurthams(date, srMin, ssMin, tz = 'Asia/Kolkata', panchangOpt = null) {
      const span = (ssMin - srMin + 1440) % 1440;
      const nightSpan = 1440 - span;
      const part = span / 8;
      const muhurtaLen = span / 15;
      const nightMuhLen = nightSpan / 15;
      const dow = getCityWeekday(date, tz);
      const fmtRange = (s, e) => {
        const f = (m) => { const t = (Math.round(m) + 1440) % 1440, h = Math.floor(t / 60), min = t % 60; return `${String(h%12||12).padStart(2,'0')}:${String(min).padStart(2,'0')} ${h>=12?'PM':'AM'}`; };
        return `${f(s)} – ${f(e)}`;
      };
      const noon = srMin + span / 2;
      const isTe = currentLang === 'te';
      // Classical Telugu Panchangam Durmuhurtham slots (15 daytime & 15 nighttime muhurtas, 0-indexed)
      const durSlotsByDow = [
        [{ n: false, i: 13 }],                       // Sunday: 14th daytime
        [{ n: false, i: 8 }, { n: false, i: 11 }],   // Monday: 9th & 12th daytime
        [{ n: false, i: 3 }, { n: true, i: 6 }],     // Tuesday: 4th daytime & 7th night
        [{ n: false, i: 7 }],                        // Wednesday: 8th daytime
        [{ n: false, i: 5 }, { n: false, i: 11 }],   // Thursday: 6th & 12th daytime
        [{ n: false, i: 3 }, { n: false, i: 8 }],    // Friday: 4th & 9th daytime
        [{ n: false, i: 0 }, { n: false, i: 1 }]     // Saturday: 1st & 2nd daytime
      ];
      const durStr = durSlotsByDow[dow]
        .map(s => s.n
          ? `${fmtRange(ssMin + s.i * nightMuhLen, ssMin + (s.i + 1) * nightMuhLen)} (${isTe ? 'రాత్రి' : 'Night'})`
          : fmtRange(srMin + s.i * muhurtaLen, srMin + (s.i + 1) * muhurtaLen))
        .join(' & ');

      const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
      const yamaSlot = [5, 4, 3, 2, 1, 7, 6][dow];
      const gulikaSlot = [7, 6, 5, 4, 3, 2, 1][dow];
      // Pick first daytime 1/8 window free of Rahu Kalam & Yamagandam for Subha Samayam
      let cleanSlot = 1;
      for (let s = 1; s <= 8; s++) {
        if (s !== rahuSlot && s !== yamaSlot) { cleanSlot = s; break; }
      }
      const subhaMorning = fmtRange(srMin + (cleanSlot - 1) * part, srMin + cleanSlot * part);
      const subhaAbhijit = fmtRange(noon - 24, noon + 24);
      const pRef = panchangOpt || (() => { try { return getPanchangam(date, tz); } catch (e) { return null; } })();
      const amruthaStr = (pRef && pRef.amruthaStr) ? pRef.amruthaStr : calcAmruthaGadiyalu(date, srMin, ssMin, tz, pRef);
      const varjyamStr = (pRef && pRef.varjyamStr) ? pRef.varjyamStr : '--';
      return [
        { name: isTe ? 'శుభ సమయం (Subha Samayam)' : 'Subha Samayam (Rahu/Yama-free)', time: `${subhaMorning} & ${subhaAbhijit}`, type: 'shubha' },
        { name: isTe ? 'బ్రహ్మ ముహూర్తం' : 'Brahma Muhurtham', time: fmtRange(srMin - 96, srMin - 48), type: 'shubha' },
        { name: isTe ? 'అభిజిత్ ముహూర్తం' : 'Abhijit Muhurtham', time: subhaAbhijit, type: 'shubha' },
        { name: isTe ? 'అమృత ఘడియలు (Amrutha Gadiyalu)' : 'Amrutha Gadiyalu (Nakshatra-based)', time: amruthaStr, type: 'shubha' },
        { name: isTe ? 'వర్జ్యం (Varjyam)' : 'Varjyam (Nakshatra-based Avoid)', time: varjyamStr, type: 'ashubha' },
        { name: isTe ? 'దుర్ముహూర్తం (Durmuhurtham)' : 'Durmuhurtham (Avoid New Starts)', time: durStr, type: 'ashubha' },
        { name: isTe ? 'యమగండం (Yamagandam)' : 'Yamagandam', time: fmtRange(srMin + (yamaSlot - 1) * part, srMin + yamaSlot * part), type: 'ashubha' },
        { name: isTe ? 'రాహు కాలం (Rahu Kalam)' : 'Rahu Kalam', time: fmtRange(srMin + (rahuSlot - 1) * part, srMin + rahuSlot * part), type: 'ashubha' },
        { name: isTe ? 'గుళిక కాలం' : 'Gulika Kalam', time: fmtRange(srMin + (gulikaSlot - 1) * part, srMin + gulikaSlot * part), type: 'neutral' }
      ];
    }

    // 5. FULL VEDIC JYOTHISHYAM: SOUTH INDIAN RASHI CHART SVG + NAVAGRAHAS + PERSONALITY NATURE
    const GANAS_EN = ['Deva Gana', 'Manushya Gana', 'Rakshasa Gana'];
    const GANAS_TE = ['దేవ గణం', 'మనుష్య గణం', 'రాక్షస గణం'];
    const NAK_GANA = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0];

    const NADIS_EN = ['Aadi Nadi (Vata)', 'Madhya Nadi (Pitta)', 'Antya Nadi (Kapha)'];
    const NADIS_TE = ['ఆది నాడి (వాత)', 'మధ్య నాడి (పిత్త)', 'అంత్య నాడి (కఫ)'];
    const NAK_NADI = [0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2];

    const YONIS_EN = ['Ashwa (Horse)','Gaja (Elephant)','Mesha (Sheep)','Sarpa (Serpent)','Shwana (Dog)','Marjala (Cat)','Mushika (Rat)','Go (Cow)','Mahisha (Buffalo)','Vyaghra (Tiger)','Mriga (Deer)','Vanara (Monkey)','Nakula (Mongoose)','Simha (Lion)'];
    const YONIS_TE = ['అశ్వ యోని','గజ యోని','మేష యోని','సర్ప యోని','శ్వాన యోని','మార్జాల యోని','మూషిక యోని','గో యోని','మహిష యోని','వ్యాఘ్ర యోని','మృగ యోని','వానర యోని','నకుల యోని','సింహ యోని'];
    const NAK_YONI = [0,1,2,3,3,4,5,6,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];

    const RASHI_PERSONALITY = [
      { // 0 Mesha
        element: 'Agni (Fire) • Chara (Movable)',
        natureEn: 'Bold, pioneering, decisive, and action-oriented. Naturally steps forward in crises, dislikes stagnation, and thrives in leadership, engineering, or independent ventures. Warm-hearted and protective toward family, though occasional impatience requires mindful calm.',
        natureTe: 'ధైర్యవంతులు, స్వతంత్ర భావాలు మరియు నాయకత్వ లక్షణాలు కలవారు. కష్టమైన పరిస్థితులలో ముందుండి నడిపిస్తారు. కుటుంబానికి అండగా నిలుస్తారు; తొందరపాటు తగ్గించుకుంటే అద్భుత విజయాలు సాధిస్తారు.',
        strengthsEn: 'Courage, Quick Initiative, Loyalty, Technical Drive',
        luckyEn: 'Tuesday • Red & Saffron • Coral (Pagadam)',
        luckyTe: 'మంగళవారం • ఎరుపు & కుంకుమ రంగు • పగడం'
      },
      { // 1 Vrishabha
        element: 'Prithvi (Earth) • Sthira (Fixed)',
        natureEn: 'Grounded, patient, dependable, and appreciative of beauty, music, and comfort. Possesses strong financial acumen and steady perseverance—once committed to a goal or relationship, remains unwaveringly loyal and builds lasting security.',
        natureTe: 'స్థిరమైన మనస్తత్వం, సహనం, కళాభిరుచి మరియు ఆర్థిక క్రమశిక్షణ కలవారు. ఒకసారి లక్ష్యాన్ని నిర్దేశించుకుంటే పట్టుదలతో పూర్తి చేస్తారు. కుటుంబ ప్రేమ, విశ్వసనీయత వీరి ప్రధాన బలం.',
        strengthsEn: 'Perseverance, Financial Wisdom, Reliability, Artistic Taste',
        luckyEn: 'Friday • White & Emerald • Diamond / Opal',
        luckyTe: 'శుక్రవారం • తెలుపు & ఆకుపచ్చ • వజ్రం / ఓపల్'
      },
      { // 2 Mithuna
        element: 'Vayu (Air) • Dwiswabhava (Dual)',
        natureEn: 'Intellectually sharp, articulate, curious, and adaptable. Excels at communication, problem-solving, software/analytical systems, and connecting people. Youthful spirit and versatile mind allow effortless multitasking across diverse interests.',
        natureTe: 'చురుకైన మేధస్సు, వాక్చాతుర్యం, విశ్లేషణాత్మక ఆలోచన మరియు నూతన విషయాలు నేర్చుకునే ఉత్సాహం కలవారు. సాంకేతిక, కమ్యూనికేషన్ రంగాలలో విశేష ప్రతిభ కనబరుస్తారు.',
        strengthsEn: 'Analytical Intellect, Eloquence, Adaptability, Wit',
        luckyEn: 'Wednesday • Green • Emerald (Pacha)',
        luckyTe: 'బుధవారం • ఆకుపచ్చ • పచ్చ (మరకతం)'
      },
      { // 3 Karkataka
        element: 'Jala (Water) • Chara (Movable)',
        natureEn: 'Deeply empathetic, intuitive, nurturing, and fiercely devoted to home and heritage. Possesses strong emotional intelligence and memory, often sensing unspoken feelings of loved ones while quietly working toward family prosperity.',
        natureTe: 'దయాగుణం, కుటుంబం పట్ల అపారమైన ప్రేమ, సున్నితమైన మనస్సు మరియు అంతర్దృష్టి కలవారు. ఇతరుల కష్టాలను అర్థం చేసుకుని ఆదుకుంటారు.',
        strengthsEn: 'Empathy, Intuition, Family Devotion, Resilience',
        luckyEn: 'Monday • Pearl White & Silver • Pearl (Muthyam)',
        luckyTe: 'సోమవారం • ముత్యపు తెలుపు & వెండి • ముత్యం'
      },
      { // 4 Simha
        element: 'Agni (Fire) • Sthira (Fixed)',
        natureEn: 'Dignified, generous, charismatic, and principled. Carries natural authority and self-respect, inspiring confidence in teams and family. Values honor, truth, and creative self-expression, shining brightest when given responsibility.',
        natureTe: 'ఆత్మగౌరవం, ఉదార స్వభావం, రాజసం మరియు సహజ నాయకత్వ లక్షణాలు కలవారు. సత్యం, ధర్మం పట్ల నిబద్ధతతో ఉండి అందరికీ ఆదర్శంగా నిలుస్తారు.',
        strengthsEn: 'Leadership, Generosity, Integrity, Confidence',
        luckyEn: 'Sunday • Gold & Ruby Red • Ruby (Manikyam)',
        luckyTe: 'ఆదివారం • బంగారు & ఎరుపు • మాణిక్యం'
      },
      { // 5 Kanya
        element: 'Prithvi (Earth) • Dwiswabhava (Dual)',
        natureEn: 'Methodical, observant, humble, and perfection-oriented. Naturally spots details others overlook, making them exceptional analysts, troubleshooters, planners, and advisors. Practical kindness shows through helpful actions.',
        natureTe: 'సూక్ష్మ పరిశీలన, క్రమశిక్షణ, వినయం మరియు సమయపాలన కలవారు. ఏ పనినైనా పరిపూర్ణంగా చేయాలని భావిస్తారు. విశ్లేషణ, ప్రణాళికా రచనలో దిట్టలు.',
        strengthsEn: 'Precision, Practical Wisdom, Service, Problem-Solving',
        luckyEn: 'Wednesday • Pastel Green • Emerald (Pacha)',
        luckyTe: 'బుధవారం • లేత ఆకుపచ్చ • పచ్చ (మరకతం)'
      },
      { // 6 Tula
        element: 'Vayu (Air) • Chara (Movable)',
        natureEn: 'Diplomatic, fair-minded, refined, and relationship-oriented. Seeks harmony, justice, and aesthetic balance in every sphere. Skilled mediator who brings people together with grace and thoughtful judgment.',
        natureTe: 'న్యాయబుద్ధి, సమతుల్యత, మృదుస్వభావం మరియు అందరినీ కలుపుకుపోయే గుణం కలవారు. వివాదాలను శాంతియుతంగా పరిష్కరించడంలో నేర్పరులు.',
        strengthsEn: 'Diplomacy, Fairness, Charm, Aesthetic Sense',
        luckyEn: 'Friday • Ivory & Sky Blue • Diamond / White Sapphire',
        luckyTe: 'శుక్రవారం • తెలుపు & ఆకాశ నీలం • వజ్రం / తెల్ల పుష్యరాగం'
      },
      { // 7 Vrischika
        element: 'Jala (Water) • Sthira (Fixed)',
        natureEn: 'Intense, determined, courageous, and deeply perceptive. Capable of profound focus and quiet transformation; never gives up easily when pursuing truth or protecting loved ones. Drawn toward research, spirituality, and mastery.',
        natureTe: 'అసాధారణ పట్టుదల, లోతైన పరిశోధనా దృష్టి, ధైర్యం మరియు ఆధ్యాత్మిక ఆసక్తి కలవారు. కష్టాలకు వెరవక లక్ష్య సాధన దిశగా ముందుకు సాగుతారు.',
        strengthsEn: 'Determination, Depth, Fearlessness, Loyalty',
        luckyEn: 'Tuesday • Maroon & Coral • Red Coral (Pagadam)',
        luckyTe: 'మంగళవారం • ముదురు ఎరుపు & పగడం • ఎర్ర పగడం'
      },
      { // 8 Dhanus
        element: 'Agni (Fire) • Dwiswabhava (Dual)',
        natureEn: 'Optimistic, philosophical, truthful, and freedom-loving. Driven by higher wisdom, dharma, teaching, and exploration. Honest and straightforward in speech, uplifting others with broad vision and spiritual faith.',
        natureTe: 'ఆశావాద దృక్పథం, ధార్మిక చింతన, జ్ఞాన తృష్ణ మరియు నిజాయితీ కలవారు. ఉన్నత ఆశయాలతో ఇతరులకు మార్గదర్శకులుగా నిలుస్తారు.',
        strengthsEn: 'Wisdom, Optimism, Honesty, Spiritual Vision',
        luckyEn: 'Thursday • Yellow & Gold • Yellow Sapphire (Pushyaragam)',
        luckyTe: 'గురువారం • పసుపు & బంగారు • కనక పుష్యరాగం'
      },
      { // 9 Makara
        element: 'Prithvi (Earth) • Chara (Movable)',
        natureEn: 'Disciplined, responsible, pragmatic, and enduring. Rises steadily through sustained hard work, integrity, and strategic patience—often achieving major authority and respect in the prime of life.',
        natureTe: 'కఠోర శ్రమ, బాధ్యతాయుత ప్రవర్తన, ఓర్పు మరియు వ్యూహాత్మక ఆలోచన కలవారు. జీవితంలో క్రమంగా ఉన్నత శిఖరాలను అధిరోహిస్తారు.',
        strengthsEn: 'Discipline, Endurance, Accountability, Strategy',
        luckyEn: 'Saturday • Royal Blue & Black • Blue Sapphire (Neelam)',
        luckyTe: 'శనివారం • నీలం & నలుపు • ఇంద్రనీలం'
      },
      { // 10 Kumbha
        element: 'Vayu (Air) • Sthira (Fixed)',
        natureEn: 'Original, humanitarian, independent, and forward-thinking. Values intellectual freedom, innovation, and social fairness. Calm observer who often pioneers unconventional solutions ahead of the crowd.',
        natureTe: 'స్వతంత్ర ఆలోచనలు, మానవతా దృక్పథం, సృజనాత్మకత మరియు సేవాభావం కలవారు. నూతన ఆవిష్కరణలు, సమాజ హితం పట్ల ఆసక్తి చూపుతారు.',
        strengthsEn: 'Innovation, Humanitarianism, Objectivity, Vision',
        luckyEn: 'Saturday • Electric Blue & Violet • Blue Sapphire / Amethyst',
        luckyTe: 'శనివారం • నీలం & వంకాయ రంగు • ఇంద్రనీలం / అమెథిస్ట్'
      },
      { // 11 Meena
        element: 'Jala (Water) • Dwiswabhava (Dual)',
        natureEn: 'Compassionate, imaginative, spiritual, and deeply wise. Blends artistic sensitivity with intuitive understanding of human nature. Devoted to family peace, devotion, and selfless service.',
        natureTe: 'కరుణ, ఆధ్యాత్మిక చింతన, సృజనాత్మకత మరియు నిస్వార్థ సేవాభావం కలవారు. శాంతియుత జీవనం, దైవభక్తి వీరి జీవితానికి బలం.',
        strengthsEn: 'Compassion, Creativity, Spiritual Depth, Grace',
        luckyEn: 'Thursday • Sea Green & Yellow • Yellow Sapphire (Pushyaragam)',
        luckyTe: 'గురువారం • లేత ఆకుపచ్చ & పసుపు • కనక పుష్యరాగం'
      }
    ];

    
    const VIMSHOTTARI_DASHA_ORDER = [
      { lordEn: 'Ketu', lordTe: 'కేతువు', years: 7,
        predEn: 'Spiritual introspection, detachment from non-essentials, inner clarity, research/analytical focus, and sudden course shifts.',
        predTe: 'ఆధ్యాత్మిక చింతన, అంతర్ముఖ పరిశీలన, పరిశోధన/విశ్లేషణ వైపు ఆసక్తి మరియు అనూహ్య మార్పులు కనిపిస్తాయి.' },
      { lordEn: 'Shukra (Venus)', lordTe: 'శుక్రుడు', years: 20,
        predEn: 'Focus on marriage/relationships, family comforts, arts, home/vehicle enhancements, financial ease, and creative fulfillment.',
        predTe: 'కుటుంబ సౌఖ్యం, వైవాహిక సామరస్యం, కళాభిరుచి, గృహ/వాహన వసతులు మరియు ఆర్థిక వృద్ధి ప్రధానంగా ఉంటాయి.' },
      { lordEn: 'Ravi (Sun)', lordTe: 'రవి (సూర్యుడు)', years: 6,
        predEn: 'Emphasis on authority, leadership, public recognition, father/mentor relations, vitality, and taking ownership.',
        predTe: 'నాయకత్వం, సమాజంలో గౌరవం, వృత్తిలో గుర్తింపు, పితృ/గురు సంబంధిత విషయాలు, ఆత్మవిశ్వాసం పెరుగుతాయి.' },
      { lordEn: 'Chandra (Moon)', lordTe: 'చంద్రుడు', years: 10,
        predEn: 'Emotional sensitivity, home/mother bond, travel/relocation, public connection, and fluctuations tied to mind & environment.',
        predTe: 'మనస్సు, మాతృ అనుబంధం, ప్రయాణాలు/స్థానచలనం, ప్రజాదరణ మరియు భావోద్వేగాల ప్రభావం ఎక్కువగా ఉంటుంది.' },
      { lordEn: 'Kuja (Mars)', lordTe: 'కుజుడు', years: 7,
        predEn: 'High drive, courage, technical execution, siblings/property/land matters, and decisiveness—watch temper & haste.',
        predTe: 'ధైర్యం, సాహసం, సాంకేతిక పనితనం, భూమి/ఆస్తి/సోదర విషయాలు ఉంటాయి; తొందరపాటు, కోపం తగ్గించుకోవాలి.' },
      { lordEn: 'Rahu', lordTe: 'రాహువు', years: 18,
        predEn: 'Ambitious leaps, unconventional/foreign/tech opportunities, rapid expansion, and intense worldly desires requiring grounded judgment.',
        predTe: 'ఉన్నత ఆశయాలు, విభిన్న/విదేశీ/సాంకేతిక అవకాశాలు, వేగవంతమైన మార్పులు ఉంటాయి; విచక్షణతో నిర్ణయాలు తీసుకోవాలి.' },
      { lordEn: 'Guru (Jupiter)', lordTe: 'గురువు (బృహస్పతి)', years: 16,
        predEn: 'Wisdom, higher learning, dharma, children (Santana) & family growth, mentorship, and auspicious financial/spiritual expansion.',
        predTe: 'జ్ఞానం, ఉన్నత విద్య, ధర్మచింతన, సంతాన/కుటుంబ అభివృద్ధి, గురు కృప మరియు ఆర్థిక/ఆధ్యాత్మిక ఉన్నతి లభిస్తాయి.' },
      { lordEn: 'Shani (Saturn)', lordTe: 'శని', years: 19,
        predEn: 'Disciplined hard work, long-term career building, accountability, patience, structural maturity, and steady rewards for effort.',
        predTe: 'కఠిన శ్రమ, క్రమశిక్షణ, వృత్తిలో స్థిరమైన బాధ్యతలు, ఓర్పు మరియు దీర్ఘకాలిక కృషికి తగిన ఫలితం లభిస్తుంది.' },
      { lordEn: 'Budha (Mercury)', lordTe: 'బుధుడు', years: 17,
        predEn: 'Analytical intellect, communication, coding/data/commerce/writing, skill acquisition, and business/career networking.',
        predTe: 'విశ్లేషణాత్మక బుద్ధి, వాక్చాతుర్యం, విద్య/నైపుణ్యాలు, వ్యాపార/వృత్తి నైపుణ్యం మరియు పరిచయాలు వృద్ధి చెందుతాయి.' }
    ];

    const BHAVA_MEANINGS = [
      { bhava: 1, nameEn: '1st Bhava — Lagna / Tanu', nameTe: '1వ భావం — లగ్నం / తనువు', karaka: 'Ravi / Lagna', themeEn: 'Selfhood, physical vitality, willpower, head/mind orientation, and life direction.', themeTe: 'ఆత్మబలం, శరీర దారుఢ్యం, వ్యక్తిత్వం మరియు జీవిత దిశ.' },
      { bhava: 2, nameEn: '2nd Bhava — Dhana / Vak', nameTe: '2వ భావం — ధన / వాక్ స్థానం', karaka: 'Guru', themeEn: 'Accumulated savings, family lineage, speech clarity, truthfulness, and food/nourishment.', themeTe: 'సంచిత ధనం, కుటుంబ వాతావరణం, వాక్ చాతుర్యం మరియు ఆహార సుఖం.' },
      { bhava: 3, nameEn: '3rd Bhava — Sahaja / Parakrama', nameTe: '3వ భావం — సహజ / పరాక్రమ స్థానం', karaka: 'Kuja', themeEn: 'Courage, initiative, siblings, communication skills, short journeys, and self-effort.', themeTe: 'ధైర్యం, సాహసం, తోబుట్టువులు, కమ్యూనికేషన్ మరియు స్వయం కృషి.' },
      { bhava: 4, nameEn: '4th Bhava — Sukha / Matru', nameTe: '4వ భావం — సుఖ / మాతృ స్థానం', karaka: 'Chandra', themeEn: 'Motherly warmth, emotional peace, home/property, vehicles, and inner contentment.', themeTe: 'మాతృ ఆశీర్వాదం, గృహ/భూమి/వాహన సుఖం మరియు మానసిక ప్రశాంతత.' },
      { bhava: 5, nameEn: '5th Bhava — Putra / Vidya', nameTe: '5వ భావం — పుత్ర / విద్యా స్థానం', karaka: 'Guru', themeEn: 'Intellect, wisdom, learning, creativity, children (Santana), and Purva Punya merit.', themeTe: 'విద్య, బుద్ధి కుశలత, సంతాన యోగం మరియు పూర్వజన్మ సుకృతం.' },
      { bhava: 6, nameEn: '6th Bhava — Ripu / Roga', nameTe: '6వ భావం — శత్రు / రోగ / రుణ స్థానం', karaka: 'Shani / Kuja', themeEn: 'Service discipline, overcoming competition/obstacles, daily routines, and health resilience.', themeTe: 'సేవా దృక్పథం, పోటీని జయించే శక్తి, ఆరోగ్య సంరక్షణ మరియు క్రమశిక్షణ.' },
      { bhava: 7, nameEn: '7th Bhava — Kalatra / Jaya', nameTe: '7వ భావం — కళత్ర / భాగస్వామ్య స్థానం', karaka: 'Shukra', themeEn: 'Marriage partnership, harmony in relationships, business alliances, and public dealings.', themeTe: 'వైవాహిక సౌఖ్యం, జీవిత భాగస్వామి సహకారం మరియు వ్యాపార భాగస్వామ్యాలు.' },
      { bhava: 8, nameEn: '8th Bhava — Ayush / Randhra', nameTe: '8వ భావం — ఆయుః / రంధ్ర స్థానం', karaka: 'Shani', themeEn: 'Longevity, deep research, hidden mysteries, sudden transformations, and inner resilience.', themeTe: 'దీర్ఘాయుష్షు, పరిశోధనాత్మక దృష్టి, ఆకస్మిక మార్పులు మరియు అంతర్గత బలం.' },
      { bhava: 9, nameEn: '9th Bhava — Bhagya / Pitru', nameTe: '9వ భావం — భాగ్య / పితృ / ధర్మ స్థానం', karaka: 'Guru / Ravi', themeEn: 'Fortune (Bhagyodaya), dharma, higher philosophy, gurus, father blessings, and long pilgrimages.', themeTe: 'అదృష్టం, ధర్మనిరతి, గురు కృప, పితృ ఆశీర్వాదం మరియు పుణ్యక్షేత్ర యాత్రలు.' },
      { bhava: 10, nameEn: '10th Bhava — Karma / Rajya', nameTe: '10వ భావం — కర్మ / రాజ్య / వృత్తి స్థానం', karaka: 'Ravi / Guru / Budha / Shani', themeEn: 'Profession, leadership, public standing, execution of duty, and career milestones.', themeTe: 'వృత్తి, ఉద్యోగ/వ్యాపార ఉన్నతి, కర్తవ్య నిర్వహణ మరియు సమాజంలో గౌరవం.' },
      { bhava: 11, nameEn: '11th Bhava — Labha / Aya', nameTe: '11వ భావం — లాభ / ఆదాయ స్థానం', karaka: 'Guru', themeEn: 'Income growth, gains from efforts, elder siblings, networks, and fulfillment of aspirations.', themeTe: 'ఆదాయ వృద్ధి, లాభాలు, మిత్ర/సమాజ సహకారం మరియు కోరికల సిద్ధి.' },
      { bhava: 12, nameEn: '12th Bhava — Vyaya / Moksha', nameTe: '12వ భావం — వ్యయ / మోక్ష స్థానం', karaka: 'Shani', themeEn: 'Charitable/purposeful expenditure, distant/foreign settings, quiet reflection, and spiritual detachment.', themeTe: 'శుభ వ్యయం, దూర ప్రదేశాలు, ధ్యానం మరియు ఆధ్యాత్మిక చింతన.' }
    ];

    function computeBirthChart(dobStr, tobStr, placeVal) {
      const [latStr, lonStr, placeName] = placeVal.split('|');
      const lat = parseFloat(latStr), lon = parseFloat(lonStr);
      const [y, m, d] = dobStr.split('-').map(Number);
      const [hh, mm] = tobStr.split(':').map(Number);
      const birthUTC = new Date(Date.UTC(y, m - 1, d, hh, mm, 0) - 5.5 * 3600000);
      const jd = getJulianDay(birthUTC);
      const ayan = getSuryaSiddhantaAyanamsha(jd);
      const p = getPanchangam(birthUTC, 'Asia/Kolkata');
      const ascSid = getSiderealAscendant(jd, lat, lon, ayan);
      const lagnaIdx = Math.floor(ascSid / 30.0);

      const ssPlanets = getSuryaSiddhantaPlanets(jd);
      const sunIdx = p.sunRashiIdx;
      const moonIdx = p.rashiIdx;
      const marsIdx = Math.floor(ssPlanets.marsLon / 30);
      const mercIdx = Math.floor(ssPlanets.mercLon / 30);
      const jupIdx = Math.floor(ssPlanets.jupLon / 30);
      const venIdx = Math.floor(ssPlanets.venLon / 30);
      const satIdx = Math.floor(ssPlanets.satLon / 30);
      const rahuIdx = Math.floor(ssPlanets.rahuLon / 30);
      const ketuIdx = Math.floor(ssPlanets.ketuLon / 30);

      const isTe = currentLang === 'te';
      const rArr = isTe ? RASHIS_TE : false ? RASHIS_HI : RASHIS_EN;

      const houses = Array.from({ length: 12 }, () => []);
      houses[lagnaIdx].push(isTe ? 'లగ్నం' : 'Asc');
      houses[sunIdx].push(isTe ? 'రవి' : 'Su');
      houses[moonIdx].push(isTe ? 'చంద్ర' : 'Mo');
      houses[marsIdx].push(isTe ? 'కుజ' : 'Ma');
      houses[mercIdx].push(isTe ? 'బుధ' : 'Me');
      houses[jupIdx].push(isTe ? 'గురు' : 'Ju');
      houses[venIdx].push(isTe ? 'శుక్ర' : 'Ve');
      houses[satIdx].push(isTe ? 'శని' : 'Sa');
      houses[rahuIdx].push(isTe ? 'రాహు' : 'Ra');
      houses[ketuIdx].push(isTe ? 'కేతు' : 'Ke');

      // Vimshottari Dasha starting Lord from Nakshatra index (0..26 -> mod 9)
      const dashaStartIdx = p.nakIdx % 9;
      const padaNum = (Math.floor(((p.moonSid % 360) / (360 / 27)) * 4) % 4) + 1;
      const nakSpanDeg = 360 / 27;
      const posInNakDeg = ((p.moonSid % 360) % nakSpanDeg);
      const remFraction = Math.max(0.05, Math.min(1, 1 - (posInNakDeg / nakSpanDeg)));
      const firstDasha = VIMSHOTTARI_DASHA_ORDER[dashaStartIdx];
      const balanceYears = +(firstDasha.years * remFraction).toFixed(1);

      const dashaTimeline = [];
      let runningYear = y;
      for (let i = 0; i < 9; i++) {
        const dItem = VIMSHOTTARI_DASHA_ORDER[(dashaStartIdx + i) % 9];
        const spanYrs = i === 0 ? Math.max(0.5, balanceYears) : dItem.years;
        const endYear = Math.round(runningYear + spanYrs);
        dashaTimeline.push({
          lord: isTe ? dItem.lordTe : dItem.lordEn,
          years: spanYrs,
          period: `${runningYear} – ${endYear}`,
          pred: isTe ? dItem.predTe : dItem.predEn
        });
        runningYear = endYear;
      }

      const grahaList = [
        { name: isTe ? 'లగ్నం (Ascendant)' : 'Lagna (Ascendant)', rashi: rArr[lagnaIdx], bhava: 1, role: isTe ? 'ఆత్మ, దేహబలం' : 'Self & Vitality' },
        { name: isTe ? 'రవి (Sun)' : 'Ravi (Sun)', rashi: rArr[sunIdx], bhava: ((sunIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'ఆత్మ, తండ్రి, గౌరవం' : 'Soul, Authority & Father' },
        { name: isTe ? 'చంద్ర (Moon)' : 'Chandra (Moon)', rashi: rArr[moonIdx], bhava: ((moonIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'మనస్సు, మాతృత్వం' : 'Mind, Emotions & Mother' },
        { name: isTe ? 'కుజ (Mars)' : 'Kuja (Mars)', rashi: rArr[marsIdx], bhava: ((marsIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'ధైర్యం, సోదరులు, శక్తి' : 'Courage, Drive & Siblings' },
        { name: isTe ? 'బుధ (Mercury)' : 'Budha (Mercury)', rashi: rArr[mercIdx], bhava: ((mercIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'బుద్ధి, విద్య, వాణిజ్యం' : 'Intellect, Speech & Commerce' },
        { name: isTe ? 'గురు (Jupiter)' : 'Guru (Jupiter)', rashi: rArr[jupIdx], bhava: ((jupIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'జ్ఞానం, సంతానం, ధనం' : 'Wisdom, Dharma & Wealth' },
        { name: isTe ? 'శుక్ర (Venus)' : 'Shukra (Venus)', rashi: rArr[venIdx], bhava: ((venIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'కళలు, కళత్రం, సుఖం' : 'Harmony, Arts & Marriage' },
        { name: isTe ? 'శని (Saturn)' : 'Shani (Saturn)', rashi: rArr[satIdx], bhava: ((satIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'కర్మ, క్రమశిక్షణ, దీర్ఘాయువు' : 'Karma, Discipline & Longevity' },
        { name: isTe ? 'రాహు / కేతు' : 'Rahu / Ketu', rashi: `${rArr[rahuIdx].split(' ')[0]} / ${rArr[ketuIdx].split(' ')[0]}`, bhava: ((rahuIdx - lagnaIdx + 12) % 12) + 1, role: isTe ? 'ఛాయా గ్రహాలు, ఆధ్యాత్మికత' : 'Shadow Nodes & Moksha' }
      ];

      const bhavaHighlights = BHAVA_MEANINGS.map(bm => {
        const signIdx = (lagnaIdx + bm.bhava - 1) % 12;
        const occupants = houses[signIdx].filter(x => x !== (isTe ? 'లగ్నం' : 'Asc'));
        return {
          bhava: bm.bhava,
          title: isTe ? bm.nameTe : bm.nameEn,
          sign: rArr[signIdx],
          occupants,
          desc: isTe ? bm.themeTe : bm.themeEn
        };
      });

      const moonPersonality = RASHI_PERSONALITY[p.rashiIdx] || RASHI_PERSONALITY[0];
      const lagnaPersonality = RASHI_PERSONALITY[lagnaIdx] || RASHI_PERSONALITY[0];

      return {
        placeName, rashi: p.rashi, rashiIdx: p.rashiIdx, rashiLord: p.rashiLord,
        sunRashi: p.sunRashi, nakIdx: p.nakIdx, nakshatra: p.nakshatra, padaNum,
        tithi: p.tithi, paksha: p.paksha, yoga: p.yoga, karana: p.karana,
        lagna: rArr[lagnaIdx], lagnaIdx, lagnaDeg: (ascSid % 30).toFixed(1),
        moonDeg: (p.moonSid % 30).toFixed(1),
        gana: (isTe ? GANAS_TE : GANAS_EN)[NAK_GANA[p.nakIdx]],
        nadi: (isTe ? NADIS_TE : NADIS_EN)[NAK_NADI[p.nakIdx]],
        yoni: (isTe ? YONIS_TE : YONIS_EN)[NAK_YONI[p.nakIdx]],
        houses,
        grahaList,
        bhavaHighlights,
        dashaTimeline,
        balanceYears,
        firstDashaName: isTe ? firstDasha.lordTe : firstDasha.lordEn,
        personality: {
          element: moonPersonality.element,
          natureEn: `${moonPersonality.natureEn} With ${rArr[lagnaIdx]} Lagna, outward demeanor blends ${lagnaPersonality.natureEn.toLowerCase()}`,
          natureTe: `${moonPersonality.natureTe} అలాగే ${rArr[lagnaIdx]} లగ్న ప్రభావం వల్ల బాహ్య వ్యవహారంలో ${lagnaPersonality.natureTe}`,
          strengthsEn: `${moonPersonality.strengthsEn} • Lagna Focus: ${lagnaPersonality.strengthsEn}`,
          strengthsTe: `ప్రధాన బలాలు: ${moonPersonality.strengthsTe} • లగ్న బలం: ${lagnaPersonality.strengthsTe}`,
          luckyEn: moonPersonality.luckyEn,
          luckyTe: moonPersonality.luckyTe
        }
      };
    }


    function buildSouthIndianChartHtml(chart) {
      // Standard South Indian 4x4 grid mapping:
      // [11 Meena] [0 Mesha] [1 Vrishabha] [2 Mithuna]
      // [10 Kumbha] [   CENTER BOX   ] [3 Karkataka]
      // [9 Makara]  [   KUNDALI      ] [4 Simha]
      // [8 Dhanus]  [7 Vrischika] [6 Tula] [5 Kanya]
      const shortSign = ['Mesha','Vrish','Mithu','Karka','Simha','Kanya','Tula','Vrisch','Dhanu','Makar','Kumbh','Meena'];
      const cell = (idx) => {
        const isLagna = idx === chart.lagnaIdx;
        const isMoon = idx === chart.rashiIdx;
        const items = chart.houses[idx].map(g => {
          const cls = (g === 'Asc' || g === 'లగ్నం') ? 'text-rose-300 font-bold' : (g === 'Mo' || g === 'చంద్ర') ? 'text-amber-300 font-bold' : 'text-sky-200';
          return `<span class="${cls}">${g}</span>`;
        }).join(' ');
        return `
          <div class="p-1.5 min-h-[62px] border border-amber-400/30 ${isLagna ? 'bg-rose-500/10' : isMoon ? 'bg-amber-500/10' : 'bg-slate-950/80'} flex flex-col justify-between">
            <div class="flex justify-between items-center text-[9px] text-slate-400 font-mono">
              <span>${shortSign[idx]}</span>
              ${isLagna ? '<span class="text-rose-400 font-bold">L</span>' : ''}
            </div>
            <div class="text-[11px] leading-tight flex flex-wrap gap-1 mt-1">${items || '<span class="text-slate-600">—</span>'}</div>
          </div>
        `;
      };

      return `
        <div class="grid grid-cols-4 border border-amber-400/40 rounded-xl overflow-hidden">
          ${cell(11)}${cell(0)}${cell(1)}${cell(2)}
          ${cell(10)}
          <div class="col-span-2 row-span-2 border border-amber-400/30 bg-amber-950/20 flex flex-col items-center justify-center p-2 text-center">
            <span class="text-[10px] uppercase tracking-wider text-amber-400 font-bold">RASHI KUNDALI</span>
            <span class="text-xs font-bold text-white mt-0.5">${chart.lagna.split(' ')[0]} Lagna</span>
            <span class="text-[11px] text-amber-200">${chart.rashi.split(' ')[0]} Rashi</span>
            <span class="text-[10px] text-slate-400 font-mono mt-0.5">${currentAyanamshaMode === 'surya' ? 'Surya Siddhanta Ayanamsha' : 'Chitrapaksha (Lahiri) Ayanamsha'}</span>
          </div>
          ${cell(3)}
          ${cell(9)}${cell(4)}
          ${cell(8)}${cell(7)}${cell(6)}${cell(5)}
        </div>
      `;
    }

    
    window.renderJathakam = () => {
      try {
      const name = (document.getElementById('jyName')?.value || '').trim() || 'Native';
      const dob = document.getElementById('jyDob')?.value || '1995-10-15';
      const tob = document.getElementById('jyTob')?.value || '08:30';
      const place = document.getElementById('jyPlace')?.value || '17.3850|78.4867|Hyderabad / Secunderabad';
      const chart = computeBirthChart(dob, tob, place);

      const userNak = document.getElementById('userNakshatra');
      if (userNak && userNak.options.length) userNak.value = chart.nakIdx;
      const rSel = document.getElementById('rashiPhalaluSelect');
      if (rSel) {
        if (!rSel.options.length && typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
        if (rSel.options.length) {
          rSel.value = chart.rashiIdx;
          if (typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
        }
        if (currentLang === "te") enforcePureTeluguDom();
      }

      const isTe = currentLang === 'te';
      const natTxt = isTe ? chart.personality.natureTe : chart.personality.natureEn;
      const strTxt = isTe ? chart.personality.strengthsTe : chart.personality.strengthsEn;
      const lckTxt = isTe ? chart.personality.luckyTe : chart.personality.luckyEn;

      const grahaRowsHtml = chart.grahaList.map(g => `
        <tr class="border-b border-white/10 last:border-b-0">
          <td class="py-1.5 pr-2 font-semibold text-amber-200">${g.name}</td>
          <td class="py-1.5 px-2 text-white">${g.rashi}</td>
          <td class="py-1.5 px-2 font-mono text-sky-300 text-center">H${g.bhava}</td>
          <td class="py-1.5 pl-2 text-slate-300 text-[11px]">${g.role}</td>
        </tr>
      `).join('');

      const dynInsights = computeDynamicGrahaDashaInsights(chart, isTe);
      const dashaItemsHtml = dynInsights.detailedDashas.map((dItem) => `
        <div class="p-3 rounded-xl ${dItem.isCurrent ? 'bg-amber-500/20 border-2 border-amber-400' : 'bg-white/5 border border-white/10'} space-y-1.5">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <span class="font-bold text-sm ${dItem.isCurrent ? 'text-amber-300' : 'text-white'}">${dItem.lord}</span>
              ${dItem.isCurrent ? `<span class="ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">${isTe ? '● ప్రస్తుతం నడుస్తున్న దశ' : '● ACTIVE NOW'}</span>` : ''}
            </div>
            <span class="text-[11px] font-mono font-bold text-sky-300">${dItem.period} (${dItem.years}y)</span>
          </div>
          <div class="text-[10px] font-bold text-amber-200">${dItem.areaBadge} • Bhava H${dItem.bhava}</div>
          <p class="text-[11px] text-slate-100 leading-relaxed">${dItem.logicalReason}</p>
        </div>
      `).join('');

      const liveGochara9Html = `
        <div class="p-3 rounded-xl bg-indigo-950/40 border border-indigo-400/35 space-y-2">
          <div class="text-xs font-bold text-indigo-300">🪐 ${isTe ? 'నేటి నవగ్రహ గోచార ఫలితాలు (ప్రస్తుత గ్రహ సంచార ప్రభావం)' : 'Live 9-Graha Gochara Impact (Current Transit Forecast)'}</div>
          <div class="grid grid-cols-1 gap-1.5">
            ${dynInsights.liveGrahas.map(lg => `
              <div class="p-2 rounded-lg bg-black/30 border border-white/10 flex items-center justify-between gap-2 text-[11px]">
                <div>
                  <span class="font-bold text-amber-200">${lg.name}</span>
                  <span class="text-slate-400 ml-1">(${lg.signName} • ${lg.role})</span>
                </div>
                <span class="text-[10px] font-semibold text-emerald-300 text-right">${lg.verdict}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const bhavaCardsHtml = chart.bhavaHighlights.map(bh => `
        <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-amber-200 text-[11px]">${bh.title}</span>
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-200">${bh.sign.split(' ')[0]}</span>
          </div>
          <p class="text-[11px] text-slate-300 leading-snug">${bh.desc}</p>
          ${bh.occupants.length ? `<div class="text-[10px] text-emerald-300 font-semibold">${isTe ? 'గ్రహ స్థితి' : 'Occupants'}: ${bh.occupants.join(', ')}</div>` : ''}
        </div>
      `).join('');

      document.getElementById('jathakamOutput').innerHTML = `
        <div class="glass gold-border rounded-2xl p-4 space-y-3.5 text-xs">
          <div class="border-b border-white/10 pb-2.5">
            <span class="text-[10px] uppercase text-emerald-300 font-bold">● SURYA SIDDHANTA & VAKYA GANITA (TANGIRALA LINEAGE) • JANMA KUNDALI</span>
            <h3 class="text-base font-bold text-white mt-0.5">${name} — ${chart.placeName}</h3>
            <p class="text-[11px] text-slate-400 font-mono">DOB: ${dob} • TOB: ${tob} IST • ${isTe ? 'పాదం' : 'Pada'} ${chart.padaNum}</p>
          </div>

          ${buildSouthIndianChartHtml(chart)}

          <div class="grid grid-cols-2 gap-2">
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'జన్మ రాశి (Moon Sign)' : 'Janma Rashi (Moon Sign)'}</div>
              <div class="font-bold text-amber-300 mt-0.5">${chart.rashi} (${chart.moonDeg}°)</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'జన్మ లగ్నం (Ascendant)' : 'Janma Lagna (Ascendant)'}</div>
              <div class="font-bold text-sky-300 mt-0.5">${chart.lagna} (${chart.lagnaDeg}°)</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5 col-span-2">
              <div class="text-[10px] text-slate-400">${isTe ? 'జన్మ నక్షత్రం & పాదం' : 'Janma Nakshatra & Pada'}</div>
              <div class="font-bold text-amber-200 mt-0.5">${chart.nakshatra} • ${isTe ? 'పాదం' : 'Pada'} ${chart.padaNum}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'సూర్య రాశి (Sun Sign)' : 'Surya Rashi (Sun Sign)'}</div>
              <div class="text-white font-semibold mt-0.5">${chart.sunRashi}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'రాశ్యాధిపతి' : 'Rashi Lord'}</div>
              <div class="text-white font-semibold mt-0.5">${chart.rashiLord}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'గణం & నాడి' : 'Gana & Nadi'}</div>
              <div class="text-white mt-0.5">${chart.gana} • ${chart.nadi}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">${isTe ? 'యోని & తిథి' : 'Yoni & Birth Tithi'}</div>
              <div class="text-white mt-0.5">${chart.yoni} • ${chart.tithi}</div>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-amber-950/30 border border-amber-400/30 space-y-2">
            <div class="text-xs font-bold text-amber-300">🌟 ${isTe ? 'వ్యక్తిత్వం, స్వభావం & జీవిత లక్షణాలు (పరాశర సిద్ధాంతం)' : 'Detailed Personality, Nature & Life Traits'}</div>
            <div class="text-[11px] text-sky-300 font-semibold">${isTe ? 'పంచభూత తత్వం' : 'Element & Quality'}: ${chart.personality.element}</div>
            <p class="text-xs text-slate-100 leading-relaxed">${natTxt}</p>
            <div class="text-[11px] text-emerald-300 pt-1 leading-relaxed">${strTxt}</div>
            <div class="text-[11px] text-amber-200 leading-relaxed">${lckTxt}</div>
          </div>

          <!-- NAVAGRAHA BHAVA TABLE -->
          ${buildNavagrahaAndBhavaGuideHtml(isTe)}
          <div class="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div class="text-xs font-bold text-sky-300">🪐 ${isTe ? 'నవగ్రహ స్థితి & భావ ఫలిత సూచిక' : 'Navagraha Sthiti & House (Bhava) Mapping'}</div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="border-b border-white/15 text-slate-400 text-[10px]">
                    <th class="py-1 pr-2">${isTe ? 'గ్రహం' : 'Graha'}</th>
                    <th class="py-1 px-2">${isTe ? 'రాశి' : 'Rashi'}</th>
                    <th class="py-1 px-2 text-center">${isTe ? 'భావం' : 'Bhava'}</th>
                    <th class="py-1 pl-2">${isTe ? 'కారకత్వం' : 'Signification'}</th>
                  </tr>
                </thead>
                <tbody>${grahaRowsHtml}</tbody>
              </table>
            </div>
          </div>

          ${liveGochara9Html}

          <!-- VIMSHOTTARI DASHA TIMELINE -->
          <div class="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-amber-300">⏳ ${isTe ? 'వింశోత్తరి మహాదశ క్రమం' : 'Vimshottari Mahadasha Timeline'}</span>
              <span class="text-[10px] font-mono text-emerald-300">${isTe ? 'జన్మ దశ శేషం' : 'Birth Balance'}: ${chart.balanceYears}y (${chart.firstDashaName})</span>
            </div>
            <div class="space-y-1.5">${dashaItemsHtml}</div>
          </div>

          <!-- 12 BHAVAS BREAKDOWN -->
          <div class="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div class="text-xs font-bold text-indigo-300">🏛️ ${isTe ? 'ద్వాదశ భావ విశ్లేషణ (12 Houses of Life)' : '12 Bhava (House) Life Analysis'}</div>
            <div class="grid grid-cols-1 gap-2">${bhavaCardsHtml}</div>
          </div>
        </div>
      `;
      } catch (err) {
        console.warn('Jyothishyam render fallback:', err);
        const outEl = document.getElementById('jathakamOutput');
        if (outEl) {
          outEl.innerHTML = `<div class="glass gold-border rounded-2xl p-4 text-xs text-amber-200">🔮 Janma Kundali ready — select your Date &amp; Time of Birth above and tap Generate.</div>`;
        }
      }
    };


    // 6. Rashi Phalalu & Vivaha Pontana
    let activeRashiPeriod = 'daily';
    window.setRashiPeriod = (period) => {
      activeRashiPeriod = period;
      document.querySelectorAll('.rperiod-btn').forEach(btn => {
        const active = btn.dataset.rperiod === period;
        btn.className = `rperiod-btn py-1.5 rounded-lg ${active ? 'bg-amber-500 text-slate-950' : 'text-slate-300'}`;
      });
      renderRashiPhalalu();
      if (currentLang === "te") enforcePureTeluguDom();
    };

    
    function computeDynamicPeriodPhalalu(rp, rashiIdx, period, dateObj, langKey) {
      const city = cities[selectedCityIndex] || cities[0];
      const probeUtc = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 6, 0, 0));
      const p = getPanchangam(probeUtc, city.tz);
      const jd = getJulianDay(probeUtc);
      const ssP = getSuryaSiddhantaPlanets(jd);

      const sunIdx = p.sunRashiIdx;
      const moonIdx = p.rashiIdx;
      const marsIdx = Math.floor(ssP.marsLon / 30);
      const mercIdx = Math.floor(ssP.mercLon / 30);
      const jupIdx = Math.floor(ssP.jupLon / 30);
      const venIdx = Math.floor(ssP.venLon / 30);
      const satIdx = Math.floor(ssP.satLon / 30);
      const rahuIdx = Math.floor(ssP.rahuLon / 30);

      const hSun  = ((sunIdx - rashiIdx + 12) % 12) + 1;
      const hMoon = ((moonIdx - rashiIdx + 12) % 12) + 1;
      const hMars = ((marsIdx - rashiIdx + 12) % 12) + 1;
      const hMerc = ((mercIdx - rashiIdx + 12) % 12) + 1;
      const hJup  = ((jupIdx - rashiIdx + 12) % 12) + 1;
      const hVen  = ((venIdx - rashiIdx + 12) % 12) + 1;
      const hSat  = ((satIdx - rashiIdx + 12) % 12) + 1;
      const hRahu = ((rahuIdx - rashiIdx + 12) % 12) + 1;

      // Tara Balam from each Rashi's middle Nakshatra (rashiIdx * 2.25)
      const rashiBaseNak = Math.floor(rashiIdx * 2.25) % 27;
      const taraNum = (((p.nakIdx - rashiBaseNak + 27) % 27) % 9) + 1;
      const taraNamesEn = ['Janma (Self-Focus)','Sampat (Wealth & Gain)','Vipat (Obstacle Alert)','Kshema (Comfort & Well-being)','Pratyak (Review & Patience)','Sadhana (Achievement)','Naidhana (Avoid Risk)','Mitra (Support & Harmony)','Parama Mitra (High Fortune)'];
      const taraNamesTe = ['జన్మ తార (ఆత్మపరిశీలన)','సంపత్ తార (ధన లాభం)','విపత్ తార (జాగ్రత్త అవసరం)','క్షేమ తార (సౌఖ్యం & శుభం)','ప్రత్యక్ తార (సహనం అవసరం)','సాధన తార (కార్యసిద్ధి)','నైధన తార (అప్రమత్తత)','మిత్ర తార (సహకారం & విజయం)','పరమ మిత్ర తార (అత్యంత శుభం)'];
      const taraFavorable = [2, 4, 6, 8, 9].includes(taraNum);

      const yearNum = dateObj.getFullYear();
      const monthIdx = dateObj.getMonth();
      const dayNum = dateObj.getDate();
      const dow = dateObj.getDay();
      const dStr = `${yearNum}-${String(monthIdx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;

      const moonGood = [1, 3, 6, 7, 10, 11].includes(hMoon);
      const jupGood  = [2, 5, 7, 9, 11].includes(hJup);
      const satGood  = [3, 6, 11].includes(hSat);
      const venGood  = [1, 2, 3, 4, 5, 8, 9, 11, 12].includes(hVen);
      const mercGood = [2, 4, 6, 8, 10, 11].includes(hMerc);
      const marsGood = [3, 6, 11].includes(hMars);

      const isTe = langKey === 'te';

      if (period === 'daily') {
        const weekdayAdviceEn = [
          'Sunday Surya energy highlights leadership, seniors, and family honor.',
          'Monday Chandra flow emphasizes domestic peace, hydration, and emotional balance.',
          'Tuesday Kuja vigor favors decisive action while avoiding heated debates.',
          'Wednesday Budha clarity boosts documentation, financial review, and communication.',
          'Thursday Guru grace supports elders, learning, dharma, and wise counsel.',
          'Friday Shukra harmony favors relationships, creative work, and household comforts.',
          'Saturday Shani discipline rewards patience, pending tasks, and service.'
        ][dow];
        const weekdayAdviceTe = [
          'ఆదివారం సూర్య బలం వల్ల పెద్దల సహకారం, వృత్తిలో గుర్తింపు లభిస్తాయి.',
          'సోమవారం చంద్ర ప్రభావం వల్ల కుటుంబ శాంతి, ప్రశాంత ఆలోచనలు కలుగుతాయి.',
          'మంగళవారం కుజ శక్తి వల్ల పనులలో వేగం ఉంటుంది; కోపం, తొందరపాటు తగ్గించుకోవాలి.',
          'బుధవారం బుధ బలం వల్ల ఆర్థిక లెక్కలు, చదువు, కమ్యూనికేషన్ పనులు విజయవంతమవుతాయి.',
          'గురువారం బృహస్పతి అనుగ్రహంతో దైవ చింతన, పెద్దల ఆశీస్సులు, శుభ నిర్ణయాలు ఫలిస్తాయి.',
          'శుక్రవారం శుక్ర బలం వల్ల కుటుంబ సౌఖ్యం, కళాత్మక పనులు, ఆర్థిక సంతృప్తి ఉంటాయి.',
          'శనివారం శని ప్రభావం వల్ల ఓర్పు, క్రమశిక్షణతో పెండింగ్ పనులు పూర్తి చేస్తారు.'
        ][dow];

        if (isTe) {
          const moonLine = moonGood
            ? `నేడు (${dStr}) చంద్రుడు మీ రాశి నుండి ${hMoon}వ స్థానమైన ${p.rashi}లో సంచరిస్తూ శుభబలాన్ని ఇస్తున్నాడు.`
            : hMoon === 8
              ? `నేడు (${dStr}) అష్టమ చంద్రుడు (${p.rashi} - 8వ స్థానం) మరియు ${p.tithi} కారణంగా కొత్త పెట్టుబడులు, ప్రయాణాలలో జాగ్రత్త అవసరం.`
              : `నేడు (${dStr}) చంద్రుడు మీ రాశి నుండి ${hMoon}వ స్థానమైన ${p.rashi}లో (${p.tithi}) సంచరిస్తున్నాడు.`;
          const taraLine = `నక్షత్ర బలం: ${p.nakshatra} మీకు ${taraNamesTe[taraNum - 1]} (${taraFavorable ? 'అనుకూల తారాబలం' : 'మధ్యమ తారాబలం'}).`;
          const grahaLine = `గోచార ప్రభావం: బుధుడు ${hMerc}వ స్థానం (${mercGood ? 'వాక్ & వృత్తి లాభం' : 'జాగ్రత్తగా వ్యవహరించాలి'}), శుక్రుడు ${hVen}వ స్థానం (${venGood ? 'కుటుంబ సుఖం' : 'ఖర్చుల నియంత్రణ'}), కుజుడు ${hMars}వ స్థానం (${marsGood ? 'కార్యజయం' : 'సహనం అవసరం'}). ${weekdayAdviceTe}`;
          return `${moonLine} ${taraLine} ${grahaLine}`;
        }

        const moonLine = moonGood
          ? `On ${dStr}, Chandra transits ${p.rashi} (House ${hMoon} from your Rashi) on ${p.tithi}, giving strong mental clarity and momentum.`
          : hMoon === 8
            ? `On ${dStr}, Ashtama Chandra in ${p.rashi} (House 8) with ${p.tithi} advises avoiding impulsive financial risks or arguments.`
            : `On ${dStr}, Chandra moves through ${p.rashi} (House ${hMoon} from your Rashi) on ${p.tithi}, calling for steady pacing.`;
        const taraLine = `Nakshatra Tara Balam: ${p.nakshatra} forms ${taraNamesEn[taraNum - 1]} (${taraFavorable ? 'Favorable Star' : 'Moderate Star'}).`;
        const grahaLine = `Daily Gochara: Budha in H${hMerc} (${mercGood ? 'sharp communication & work gains' : 'double-check details'}), Shukra in H${hVen} (${venGood ? 'domestic harmony' : 'mindful spending'}), Kuja in H${hMars} (${marsGood ? 'high execution energy' : 'avoid haste'}). ${weekdayAdviceEn}`;
        return `${moonLine} ${taraLine} ${grahaLine}`;
      }

      if (period === 'monthly') {
        const monthNamesEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        const monthNamesTe = ['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబర్','అక్టోబర్','నవంబర్','డిసెంబర్'];
        if (isTe) {
          return `${monthNamesTe[monthIdx]} ${yearNum} (${p.teluguMonth} • ${p.ayana}): రవి ${hSun}వ స్థానంలో, గురువు ${hJup}వ స్థానంలో (${jupGood ? 'ధన & వృత్తి వృద్ధి' : 'నిలకడైన కృషి'}), శని ${hSat}వ స్థానంలో (${satGood ? 'స్థిర విజయం' : 'క్రమశిక్షణ అవసరం'}) సంచరిస్తున్నారు. ఈ నెలలో ముఖ్య ఒప్పందాలు, కుటుంబ కార్యక్రమాలను శుభ ముహూర్తాలలో నిర్వహించండి.`;
        }
        return `${monthNamesEn[monthIdx]} ${yearNum} (${p.teluguMonth} • ${p.ayana}): Surya in H${hSun}, Guru in H${hJup} (${jupGood ? 'career & financial expansion' : 'steady consolidation'}), and Shani in H${hSat} (${satGood ? 'enduring gains' : 'structured effort'}) govern this month's outcomes.`;
      }

      if (period === 'quarterly') {
        const qNum = Math.floor(monthIdx / 3) + 1;
        if (isTe) {
          return `${yearNum} Q${qNum} త్రైమాసిక ఫలితాలు (${p.ayana}): గురువు ${hJup}వ స్థానం, శని ${hSat}వ స్థానం మరియు రాహువు ${hRahu}వ స్థాన సంచారాల వల్ల నూతన నైపుణ్యాలు, ఆర్థిక పొదుపు మరియు కుటుంబ బాధ్యతలలో స్పష్టమైన పురోగతి ఉంటుంది.`;
        }
        return `${yearNum} Q${qNum} Quarter (${p.ayana}): Transits of Guru (H${hJup}), Shani (H${hSat}), and Rahu (H${hRahu}) shape this 3-month window—prioritize skill upgrades, disciplined savings, and timely family milestones.`;
      }

      // Yearly
      const samvatsaraIdx = (((yearNum - 1987) % 60) + 60) % 60;
      const samvatsarasEn = ['Prabhava','Vibhava','Shukla','Pramoduta','Prajothpatti','Angirasa','Shrimukha','Bhava','Yuva','Dhata','Ishvara','Bahudhanya','Pramathi','Vikrama','Vrisha','Chitrabhanu','Subhanu','Tarana','Parthiva','Vyaya','Sarvajit','Sarvadhari','Virodhi','Vikriti','Khara','Nandana','Vijaya','Jaya','Manmatha','Durmukhi','Hemalambi','Vilambi','Vikari','Sharvari','Plava','Shubhakrit','Shobhakrit','Krodhi','Vishvavasu','Parabhava','Plavanga','Kilaka','Saumya','Sadharana','Virodhikrit','Paridhavi','Pramadi','Ananda','Rakshasa','Nala','Pingala','Kalayukti','Siddharthi','Raudra','Durmati','Dundubhi','Rudhirodgari','Raktakshi','Krodhana','Akshaya'];
      const samvatsarasTe = ['ప్రభవ','విభవ','శుక్ల','ప్రమోదూత','ప్రజోత్పత్తి','అంగీరస','శ్రీముఖ','భావ','యువ','ధాత','ఈశ్వర','బహుధాన్య','ప్రమాది','విక్రమ','వృష','చిత్రభాను','సుభాను','తారణ','పార్థివ','వ్యయ','సర్వజిత్తు','సర్వధారి','విరోధి','వికృతి','ఖర','నందన','విజయ','జయ','మన్మథ','దుర్ముఖి','హేవిళంబి','విళంబి','వికారి','శార్వరి','ప్లవ','శుభకృతు','శోభకృతు','క్రోధి','విశ్వావసు','పరాభవ','ప్లవంగ','కీలక','సౌమ్య','సాధారణ','విరోధికృతు','పరీధావి','ప్రమాది','ఆనంద','రాక్షస','నళ','పింగళ','కాళయుక్తి','సిద్ధార్థి','రౌద్ర','దుర్మతి','దుందుభి','రుధిరోద్గారి','రక్తాక్షి','క్రోధన','అక్షయ'];
      if (isTe) {
        return `${yearNum} శ్రీ ${samvatsarasTe[samvatsaraIdx]} నామ సంవత్సరం: బృహస్పతి ${hJup}వ స్థానంలో (${jupGood ? 'అనుకూల గురు బలం' : 'గురు ఆరాధన శుభం'}), శని ${hSat}వ స్థానంలో మరియు రాహువు ${hRahu}వ స్థానంలో సంచరిస్తున్నారు. ఈ ఏడాది వృత్తి, ఆర్థిక స్థిరత్వం మరియు తీర్థయాత్రలకు అనుకూల ఫలితాలు లభిస్తాయి.`;
      }
      return `${yearNum} Sri ${samvatsarasEn[samvatsaraIdx]} Nama Samvatsaram: Guru in H${hJup} (${jupGood ? 'highly supportive transit' : 'steady spiritual growth'}), Shani in H${hSat}, and Rahu in H${hRahu} define your annual arc across career, finances, and family.`;
    }

    window.renderRashiPhalalu = () => {
      const box = document.getElementById('rashiPhalaluContent');
      const sel = document.getElementById('rashiPhalaluSelect');
      if (!box || !sel) return;
      const prevIdx = sel.selectedIndex >= 0 ? sel.selectedIndex : 2;
      sel.innerHTML = RASHI_PHALALU.map((rp, idx) => {
        const label = currentLang === 'te' ? rp.rashiTe : false ? rp.rashiHi : rp.rashiEn;
        return `<option value="${idx}">${label}</option>`;
      }).join('');
      sel.selectedIndex = prevIdx;

      const rp = RASHI_PHALALU[prevIdx] || RASHI_PHALALU[0];
      const langKey = ['en', 'te'].includes(currentLang) ? currentLang : 'en';
      const baseText = computeDynamicPeriodPhalalu(rp, prevIdx, activeRashiPeriod, selectedDate, langKey);
      const rashiTitle = langKey === 'te' ? rp.rashiTe : (false ? rp.rashiHi : rp.rashiEn);
      const pers = RASHI_PERSONALITY[prevIdx] || RASHI_PERSONALITY[0];

      const careerNote = langKey === 'te'
        ? `వృత్తి & ఉద్యోగం (${activeRashiPeriod.toUpperCase()}): ${rp.lord} ఆధిపత్యం వల్ల బాధ్యతాయుత నిర్ణయాలు, క్రమశిక్షణతో పనిచేస్తే వృత్తిలో స్థిరత్వం లభిస్తుంది.`
        : false
        ? `करियर व कार्यक्षेत्र (${activeRashiPeriod.toUpperCase()}): ${rp.lord} के प्रभाव से योजनाबद्ध प्रयासों और अनुशासन से कार्य में स्थिरता व प्रगति मिलेगी।`
        : `Career & Work (${activeRashiPeriod.toUpperCase()}): Guided by ${rp.lord}, structured execution and timely follow-ups support steady professional progress.`;

      const financeNote = langKey === 'te'
        ? `ఆర్థికం & కుటుంబం: ఆదాయ వ్యయాలను సమతుల్యం చేసుకుంటూ పెద్దల సలహాతో ముందుకు సాగడం మంచిది.`
        : false
        ? `आर्थिक व परिवार: आय-व्यय में संतुलन रखें और बड़ों की सलाह से महत्वपूर्ण निर्णय लें।`
        : `Finance & Family: Balance cash flow carefully, avoid speculative haste, and value elder counsel at home.`;

      const healthRemedy = langKey === 'te'
        ? `ఆరోగ్యం & పరిహారం: ${(pers.luckyTe || pers.luckyEn)}`
        : false
        ? `स्वास्थ्य व उपाय: ${pers.luckyEn}`
        : `Health & Remedy: ${pers.luckyEn}`;

      box.innerHTML = `
        <div class="p-3.5 rounded-2xl bg-white/5 border border-amber-400/25 space-y-2.5">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-bold text-amber-300">${rashiTitle}</div>
              <div class="text-[10px] text-slate-400">${langKey === 'te' ? 'రాశ్యాధిపతి' : 'Rashi Lord'}: <strong class="text-slate-200">${rp.lord}</strong> • <span class="font-mono text-amber-200">${datePicker.value}</span></div>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 uppercase font-bold">${activeRashiPeriod}</span>
          </div>
          <p class="text-xs text-slate-100 leading-relaxed">${baseText}</p>
          <div class="grid grid-cols-1 gap-1.5 pt-1 border-t border-white/10 text-[11px]">
            <div class="p-2 rounded-xl bg-white/5 text-sky-200 leading-snug">${careerNote}</div>
            <div class="p-2 rounded-xl bg-white/5 text-emerald-200 leading-snug">${financeNote}</div>
            <div class="p-2 rounded-xl bg-amber-500/10 text-amber-200 leading-snug">${healthRemedy}</div>
          </div>
          ${buildGocharaTransitHtml(prevIdx)}
        </div>
      `;
    };


    window.renderCompatibility = () => {
      const c1 = computeBirthChart(document.getElementById('jyDob').value, document.getElementById('jyTob').value || '08:30', document.getElementById('jyPlace').value);
      const c2 = computeBirthChart(document.getElementById('partnerDob').value, '08:30', document.getElementById('jyPlace').value);
      const gunas = Math.min(36, (c1.nadi !== c2.nadi ? 8 : 0) + (c1.gana === c2.gana ? 6 : 4) + ([1,5,7,11].includes((c2.rashiIdx - c1.rashiIdx + 12) % 12) ? 0 : 7) + 12.5);
      document.getElementById('matchResultBox').innerHTML = `
        <div class="p-3 rounded-xl bg-white/5 border border-emerald-400/30 space-y-1">
          <div class="font-bold text-emerald-300">Ashtakoota Score: ${gunas} / 36 Gunas (${gunas >= 18 ? 'Compatible Match' : 'Consult Siddhanti'})</div>
          <div class="text-[11px] text-slate-300">Native: ${c1.rashi} (${c1.nakshatra.split('(')[0].trim()}) • Partner: ${c2.rashi} (${c2.nakshatra.split('(')[0].trim()})</div>
        </div>
      `;
    };

    // 7. Temples + Live GPS + Custom City Geocoding (Nominatim OpenStreetMap) + Sightseeing
    let userOrigin = { lat: 17.4344, lon: 78.5013, name: 'Secunderabad / Hyderabad', cityCode: 'HYD' };
    let activeTier = 'ALL';

    function haversineKm(lat1, lon1, lat2, lon2) {
      const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    const LIVE_OSRM_ROAD_KM_CACHE = {};
    const _osrmInFlightKeys = new Set();

    function getOsrmOriginKey(lat, lon) {
      return `${Number(lat).toFixed(4)},${Number(lon).toFixed(4)}`;
    }

    function estimateTempleRoadKm(lat1, lon1, t) {
      const tLat = Number(t?.gateLat ?? t?.lat);
      const tLon = Number(t?.gateLon ?? t?.lon);
      if (Number.isNaN(lat1) || Number.isNaN(lon1) || Number.isNaN(tLat) || Number.isNaN(tLon)) return 1;
      const oKey = getOsrmOriginKey(lat1, lon1);
      if (t?.id && LIVE_OSRM_ROAD_KM_CACHE[oKey] && typeof LIVE_OSRM_ROAD_KM_CACHE[oKey][t.id] === 'number') {
        return LIVE_OSRM_ROAD_KM_CACHE[oKey][t.id];
      }
      const straightKm = haversineKm(lat1, lon1, tLat, tLon);
      if (straightKm < 0.8) return 1;
      const isHill = /tirumala|srisailam|ahobilam|yadadri|simhachalam|sabarimala|kedarnath|badrinath|palani|tiruttani/i.test(`${t?.name || ''} ${t?.lastMile || ''}`);
      const factor = isHill ? 1.28 : 1.22;
      return Math.max(1, Math.round(straightKm * factor * 10) / 10);
    }

    window.syncRealTimeRoadDistances = async (lat1, lon1, candidateTemples) => {
      if (!Number.isFinite(Number(lat1)) || !Number.isFinite(Number(lon1)) || !Array.isArray(candidateTemples) || !candidateTemples.length) return;
      const oKey = getOsrmOriginKey(lat1, lon1);
      if (LIVE_OSRM_ROAD_KM_CACHE[oKey] || _osrmInFlightKeys.has(oKey)) return;
      _osrmInFlightKeys.add(oKey);
      try {
        const batch = candidateTemples.slice(0, 60);
        const coords = [`${Number(lon1).toFixed(6)},${Number(lat1).toFixed(6)}`]
          .concat(batch.map(t => `${Number(t.gateLon ?? t.lon).toFixed(6)},${Number(t.gateLat ?? t.lat).toFixed(6)}`));
        const url = `https://router.project-osrm.org/table/v1/driving/${coords.join(';')}?sources=0&annotations=distance`;
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        const row = data?.distances?.[0];
        if (!Array.isArray(row) || row.length < 2) return;
        const map = {};
        batch.forEach((t, idx) => {
          const meters = row[idx + 1];
          if (typeof meters === 'number' && Number.isFinite(meters) && meters > 0) {
            map[t.id] = Math.max(0.5, Math.round((meters / 1000) * 10) / 10);
          }
        });
        if (Object.keys(map).length > 0) {
          LIVE_OSRM_ROAD_KM_CACHE[oKey] = map;
          if (getOsrmOriginKey(userOrigin?.lat, userOrigin?.lon) === oKey) {
            if (typeof renderTemples === 'function') renderTemples();
            if (typeof renderYatraPlanner === 'function') renderYatraPlanner();
          }
        }
      } catch (e) {
      } finally {
        _osrmInFlightKeys.delete(oKey);
      }
    };

    function detectNearestHubCode(lat, lon) {
      const hubs = [
        { code: 'HYD', lat: 17.4344, lon: 78.5013 },
        { code: 'BZA', lat: 16.5062, lon: 80.6480 },
        { code: 'VSKP', lat: 17.6868, lon: 83.2185 },
        { code: 'TPTY', lat: 13.6288, lon: 79.4192 },
        { code: 'SBC', lat: 12.9716, lon: 77.5946 }
      ];
      let best = hubs[0], minD = 99999;
      for (const h of hubs) {
        const d = haversineKm(lat, lon, h.lat, h.lon);
        if (d < minD) { minD = d; best = h; }
      }
      return best.code;
    }

    function syncOriginLabels() {
      const o1 = document.getElementById('originLabel');
      if (o1) o1.textContent = userOrigin.name;
      if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
      fetchOriginLiveTemp();
      renderTemples();
      }

    window.changeUserOriginPreset = (val) => {
      if (!val) return;
      const [latS, lonS, name] = val.split('|');
      ['userLocationPreset'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.value !== val) el.value = val;
      });
      const msg = document.getElementById('gpsStatusMsg');
      if (msg) msg.textContent = '';
      syncLocationAcrossAllTabs(parseFloat(latS), parseFloat(lonS), name, 'Asia/Kolkata');
    };

    async function geocodeAndSetCity(cityQuery) {
      const q = (cityQuery || '').trim();
      if (!q) return;
      const msg = document.getElementById('gpsStatusMsg');
      if (msg) msg.textContent = `Searching "${q}"...`;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q + ', India')}`);
        const data = await res.json();
        if (data && data.length) {
          const lat = parseFloat(data[0].lat);
          const lon = parseFloat(data[0].lon);
          const disp = data[0].display_name.split(',')[0];
          if (msg) msg.textContent = `✓ Origin updated across all tabs to ${disp}`;
          syncLocationAcrossAllTabs(lat, lon, disp, 'Asia/Kolkata');
          return;
        }
      } catch (e) {}
      if (msg) msg.textContent = `Could not resolve "${q}". Check internet or pick from dropdown.`;
    }

    window.setCustomOriginCity = () => geocodeAndSetCity(document.getElementById('customOriginInput')?.value);
    window.triggerGps = () => {
      const msg = document.getElementById('gpsStatusMsg');
      if (!navigator.geolocation) {
        if (msg) msg.textContent = 'Geolocation not supported in this browser.';
        return;
      }
      if (msg) msg.textContent = '🛰️ Acquiring live GPS coordinates...';
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = +pos.coords.latitude.toFixed(4);
          const lon = +pos.coords.longitude.toFixed(4);
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
          const resolvedName = await resolvePlaceNameFromCoords(lat, lon);
          if (msg) msg.textContent = `✓ GPS locked across all tabs: ${resolvedName}`;
          syncLocationAcrossAllTabs(lat, lon, resolvedName, tz);
        },
        () => {
          if (msg) msg.textContent = '⚠️ Location permission blocked. Enable Location or type any city name.';
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    };

    window.setTierFilter = (tier) => {
      activeTier = tier;
      document.querySelectorAll('.tier-chip').forEach(c => {
        const active = c.dataset.tier === tier;
        c.className = `tier-chip px-2.5 py-1 rounded-full text-[11px] shrink-0 ${active ? 'bg-amber-500 text-slate-950 font-semibold' : 'bg-white/10 text-slate-200'}`;
      });
      renderTemples();
    };

    const CITY_STATION_HUBS = [
      { key: 'secunderabad|hyderabad', label: 'Hyderabad / Secunderabad', lat: 17.4344, lon: 78.5013, isHyd: true,
        allLabel: '🚆 All 4 Hyd Terminals',
        stations: [
          { code: 'SC', name: 'Secunderabad Jn (SC)' },
          { code: 'HYB', name: 'Hyderabad Deccan (HYB)' },
          { code: 'KCG', name: 'Kacheguda (KCG)' },
          { code: 'CHZ', name: 'Charlapalli Terminal (CHZ)' }
        ]
      },
      { key: 'visakhapatnam|vizag', label: 'Visakhapatnam', lat: 17.6868, lon: 83.2185,
        allLabel: '🚆 All Visakhapatnam Stations',
        stations: [
          { code: 'VSKP', name: 'Visakhapatnam Jn (VSKP)' },
          { code: 'DVD', name: 'Duvvada (DVD)' },
          { code: 'SCM', name: 'Simhachalam (SCM)' },
          { code: 'AKP', name: 'Anakapalle (AKP)' }
        ]
      },
      { key: 'vijayawada', label: 'Vijayawada', lat: 16.5062, lon: 80.6480,
        allLabel: '🚆 All Vijayawada Stations',
        stations: [
          { code: 'BZA', name: 'Vijayawada Jn (BZA)' },
          { code: 'GNT', name: 'Guntur Jn (GNT)' },
          { code: 'TEL', name: 'Tenali Jn (TEL)' },
          { code: 'RYP', name: 'Rayanapadu (RYP)' }
        ]
      },
      { key: 'tirupati', label: 'Tirupati', lat: 13.6288, lon: 79.4192,
        allLabel: '🚆 All Tirupati Stations',
        stations: [
          { code: 'TPTY', name: 'Tirupati Main (TPTY)' },
          { code: 'RU', name: 'Renigunta Jn (RU)' },
          { code: 'GDR', name: 'Gudur Jn (GDR)' },
          { code: 'PAK', name: 'Pakala Jn (PAK)' }
        ]
      },
      { key: 'warangal|hanamkonda|kazipet', label: 'Warangal / Hanamkonda', lat: 17.9689, lon: 79.5941,
        allLabel: '🚆 All Warangal / Kazipet Stations',
        stations: [
          { code: 'KZJ', name: 'Kazipet Jn (KZJ)' },
          { code: 'WL', name: 'Warangal (WL)' },
          { code: 'DKJ', name: 'Dornakal Jn (DKJ)' },
          { code: 'MABD', name: 'Mahbubabad (MABD)' }
        ]
      },
      { key: 'nizamabad', label: 'Nizamabad', lat: 18.6725, lon: 78.0941,
        allLabel: '🚆 All Nizamabad Stations',
        stations: [
          { code: 'NZB', name: 'Nizamabad Jn (NZB)' },
          { code: 'KMC', name: 'Kamareddy (KMC)' },
          { code: 'BSX', name: 'Basar (BSX)' },
          { code: 'MUE', name: 'Mudkhed Jn (MUE)' }
        ]
      },
      { key: 'karimnagar', label: 'Karimnagar', lat: 18.4386, lon: 79.1288,
        allLabel: '🚆 All Karimnagar Stations',
        stations: [
          { code: 'KRMR', name: 'Karimnagar (KRMR)' },
          { code: 'PDPL', name: 'Peddapalli Jn (PDPL)' },
          { code: 'RDM', name: 'Ramagundam (RDM)' },
          { code: 'KZJ', name: 'Kazipet Jn (KZJ)' }
        ]
      },
      { key: 'khammam', label: 'Khammam', lat: 17.2473, lon: 80.1514,
        allLabel: '🚆 All Khammam Stations',
        stations: [
          { code: 'KMT', name: 'Khammam (KMT)' },
          { code: 'DKJ', name: 'Dornakal Jn (DKJ)' },
          { code: 'BDCR', name: 'Bhadrachalam Road (BDCR)' },
          { code: 'MDR', name: 'Madhira (MDR)' }
        ]
      },
      { key: 'nellore', label: 'Nellore', lat: 14.4426, lon: 79.9865,
        allLabel: '🚆 All Nellore Stations',
        stations: [
          { code: 'NLR', name: 'Nellore (NLR)' },
          { code: 'GDR', name: 'Gudur Jn (GDR)' },
          { code: 'BTTR', name: 'Bitragunta (BTTR)' },
          { code: 'KVZ', name: 'Kavali (KVZ)' }
        ]
      },
      { key: 'kurnool', label: 'Kurnool', lat: 15.8281, lon: 78.0373,
        allLabel: '🚆 All Kurnool Stations',
        stations: [
          { code: 'KRNT', name: 'Kurnool City (KRNT)' },
          { code: 'DHNE', name: 'Dhone Jn (DHNE)' },
          { code: 'NDL', name: 'Nandyal Jn (NDL)' },
          { code: 'GTL', name: 'Guntakal Jn (GTL)' }
        ]
      },
      { key: 'rajahmundry', label: 'Rajahmundry', lat: 17.0005, lon: 81.8040,
        allLabel: '🚆 All Rajahmundry Stations',
        stations: [
          { code: 'RJY', name: 'Rajahmundry (RJY)' },
          { code: 'SLO', name: 'Samalkot Jn (SLO)' },
          { code: 'NDD', name: 'Nidadavolu Jn (NDD)' },
          { code: 'CCT', name: 'Kakinada Town (CCT)' }
        ]
      },
      { key: 'guntur', label: 'Guntur', lat: 16.3067, lon: 80.4365,
        allLabel: '🚆 All Guntur Stations',
        stations: [
          { code: 'GNT', name: 'Guntur Jn (GNT)' },
          { code: 'BZA', name: 'Vijayawada Jn (BZA)' },
          { code: 'TEL', name: 'Tenali Jn (TEL)' },
          { code: 'NRT', name: 'Narsaraopet (NRT)' }
        ]
      },
      { key: 'bengaluru|bangalore', label: 'Bengaluru', lat: 12.9716, lon: 77.5946,
        allLabel: '🚆 All Bengaluru Terminals',
        stations: [
          { code: 'SBC', name: 'KSR Bengaluru City Jn (SBC)' },
          { code: 'YPR', name: 'Yesvantpur Jn (YPR)' },
          { code: 'SMVB', name: 'SMVT Bengaluru (SMVB)' },
          { code: 'BNC', name: 'Bengaluru Cantt (BNC)' }
        ]
      },
      { key: 'mysuru|mysore', label: 'Mysuru', lat: 12.2958, lon: 76.6394,
        allLabel: '🚆 All Mysuru Stations',
        stations: [
          { code: 'MYS', name: 'Mysuru Jn (MYS)' },
          { code: 'MYA', name: 'Mandya (MYA)' },
          { code: 'NTW', name: 'Nanjangud Town (NTW)' },
          { code: 'SBC', name: 'KSR Bengaluru Jn (SBC)' }
        ]
      },
      { key: 'mangaluru|mangalore', label: 'Mangaluru', lat: 12.9141, lon: 74.8560,
        allLabel: '🚆 All Mangaluru Stations',
        stations: [
          { code: 'MAJN', name: 'Mangaluru Jn (MAJN)' },
          { code: 'MAQ', name: 'Mangaluru Central (MAQ)' },
          { code: 'SL', name: 'Surathkal (SL)' },
          { code: 'UD', name: 'Udupi (UD)' }
        ]
      },
      { key: 'hubballi|hubli', label: 'Hubballi', lat: 15.3647, lon: 75.1240,
        allLabel: '🚆 All Hubballi Stations',
        stations: [
          { code: 'UBL', name: 'SSS Hubballi Jn (UBL)' },
          { code: 'DWR', name: 'Dharwad (DWR)' },
          { code: 'GDG', name: 'Gadag Jn (GDG)' },
          { code: 'HPT', name: 'Hosapete Jn (HPT)' }
        ]
      },
      { key: 'udupi', label: 'Udupi', lat: 13.3409, lon: 74.7421,
        allLabel: '🚆 All Udupi Stations',
        stations: [
          { code: 'UD', name: 'Udupi (UD)' },
          { code: 'KUDA', name: 'Kundapura (KUDA)' },
          { code: 'BYNR', name: 'Byndoor Mookambika Rd (BYNR)' },
          { code: 'MAJN', name: 'Mangaluru Jn (MAJN)' }
        ]
      },
      { key: 'chennai', label: 'Chennai', lat: 13.0827, lon: 80.2707,
        allLabel: '🚆 All Chennai Terminals',
        stations: [
          { code: 'MAS', name: 'MGR Chennai Central (MAS)' },
          { code: 'MS', name: 'Chennai Egmore (MS)' },
          { code: 'TBM', name: 'Tambaram (TBM)' },
          { code: 'AJJ', name: 'Arakkonam Jn (AJJ)' }
        ]
      },
      { key: 'madurai', label: 'Madurai', lat: 9.9252, lon: 78.1198,
        allLabel: '🚆 All Madurai Stations',
        stations: [
          { code: 'MDU', name: 'Madurai Jn (MDU)' },
          { code: 'DG', name: 'Dindigul Jn (DG)' },
          { code: 'VPT', name: 'Virudhunagar Jn (VPT)' },
          { code: 'TPJ', name: 'Tiruchirappalli Jn (TPJ)' }
        ]
      },
      { key: 'coimbatore', label: 'Coimbatore', lat: 11.0168, lon: 76.9558,
        allLabel: '🚆 All Coimbatore Stations',
        stations: [
          { code: 'CBE', name: 'Coimbatore Jn (CBE)' },
          { code: 'PTJ', name: 'Podanur Jn (PTJ)' },
          { code: 'ED', name: 'Erode Jn (ED)' },
          { code: 'TUP', name: 'Tiruppur (TUP)' }
        ]
      },
      { key: 'tiruchirappalli|trichy', label: 'Tiruchirappalli', lat: 10.7905, lon: 78.7047,
        allLabel: '🚆 All Tiruchirappalli Stations',
        stations: [
          { code: 'TPJ', name: 'Tiruchirappalli Jn (TPJ)' },
          { code: 'SRGM', name: 'Srirangam (SRGM)' },
          { code: 'TJ', name: 'Thanjavur Jn (TJ)' },
          { code: 'KRR', name: 'Karur Jn (KRR)' }
        ]
      },
      { key: 'thanjavur', label: 'Thanjavur', lat: 10.7870, lon: 79.1378,
        allLabel: '🚆 All Thanjavur Stations',
        stations: [
          { code: 'TJ', name: 'Thanjavur Jn (TJ)' },
          { code: 'KMU', name: 'Kumbakonam (KMU)' },
          { code: 'TPJ', name: 'Tiruchirappalli Jn (TPJ)' },
          { code: 'MV', name: 'Mayiladuthurai Jn (MV)' }
        ]
      },
      { key: 'kochi|ernakulam', label: 'Kochi / Ernakulam', lat: 9.9312, lon: 76.2673,
        allLabel: '🚆 All Kochi / Ernakulam Stations',
        stations: [
          { code: 'ERS', name: 'Ernakulam Jn South (ERS)' },
          { code: 'ERN', name: 'Ernakulam Town North (ERN)' },
          { code: 'AWY', name: 'Aluva (AWY)' },
          { code: 'TCR', name: 'Thrissur (TCR)' }
        ]
      },
      { key: 'thiruvananthapuram|trivandrum', label: 'Thiruvananthapuram', lat: 8.5241, lon: 76.9366,
        allLabel: '🚆 All Thiruvananthapuram Stations',
        stations: [
          { code: 'TVC', name: 'Thiruvananthapuram Central (TVC)' },
          { code: 'KCVL', name: 'Kochuveli (KCVL)' },
          { code: 'QLN', name: 'Kollam Jn (QLN)' },
          { code: 'VAK', name: 'Varkala Sivagiri (VAK)' }
        ]
      },
      { key: 'thrissur', label: 'Thrissur', lat: 10.5276, lon: 76.2144,
        allLabel: '🚆 All Thrissur Stations',
        stations: [
          { code: 'TCR', name: 'Thrissur (TCR)' },
          { code: 'GUV', name: 'Guruvayur (GUV)' },
          { code: 'SRR', name: 'Shoranur Jn (SRR)' },
          { code: 'ERS', name: 'Ernakulam Jn (ERS)' }
        ]
      },
      { key: 'kozhikode|calicut', label: 'Kozhikode', lat: 11.2588, lon: 75.7804,
        allLabel: '🚆 All Kozhikode Stations',
        stations: [
          { code: 'CLT', name: 'Kozhikode Main (CLT)' },
          { code: 'TIR', name: 'Tirur (TIR)' },
          { code: 'SRR', name: 'Shoranur Jn (SRR)' },
          { code: 'CAN', name: 'Kannur (CAN)' }
        ]
      },
      { key: 'kottayam', label: 'Kottayam', lat: 9.5916, lon: 76.5222,
        allLabel: '🚆 All Kottayam Stations',
        stations: [
          { code: 'KTYM', name: 'Kottayam (KTYM)' },
          { code: 'CNGR', name: 'Chengannur (CNGR)' },
          { code: 'TRVL', name: 'Thiruvalla (TRVL)' },
          { code: 'ERS', name: 'Ernakulam Jn (ERS)' }
        ]
      },
      { key: 'pune', label: 'Pune', lat: 18.5204, lon: 73.8567,
        allLabel: '🚆 All Pune Stations',
        stations: [
          { code: 'PUNE', name: 'Pune Jn (PUNE)' },
          { code: 'SVJR', name: 'Shivajinagar (SVJR)' },
          { code: 'DD', name: 'Daund Jn (DD)' },
          { code: 'LNL', name: 'Lonavala (LNL)' }
        ]
      },
      { key: 'mumbai', label: 'Mumbai', lat: 19.0760, lon: 72.8777,
        allLabel: '🚆 All Mumbai Terminals',
        stations: [
          { code: 'CSMT', name: 'Mumbai CSMT (CSMT)' },
          { code: 'LTT', name: 'Lokmanya Tilak Terminus (LTT)' },
          { code: 'DR', name: 'Dadar Central/Western (DR)' },
          { code: 'KYN', name: 'Kalyan Jn (KYN)' }
        ]
      },
      { key: 'nagpur', label: 'Nagpur', lat: 21.1458, lon: 79.0882,
        allLabel: '🚆 All Nagpur Stations',
        stations: [
          { code: 'NGP', name: 'Nagpur Jn (NGP)' },
          { code: 'AJNI', name: 'Ajni (AJNI)' },
          { code: 'WR', name: 'Wardha Jn (WR)' },
          { code: 'G', name: 'Gondia Jn (G)' }
        ]
      },
      { key: 'nashik', label: 'Nashik', lat: 19.9975, lon: 73.7898,
        allLabel: '🚆 All Nashik Stations',
        stations: [
          { code: 'NK', name: 'Nashik Road (NK)' },
          { code: 'MMR', name: 'Manmad Jn (MMR)' },
          { code: 'IGP', name: 'Igatpuri (IGP)' },
          { code: 'CSN', name: 'Chalisgaon Jn (CSN)' }
        ]
      },
      { key: 'shirdi', label: 'Shirdi', lat: 19.7645, lon: 74.4762,
        allLabel: '🚆 All Shirdi Stations',
        stations: [
          { code: 'SNSI', name: 'Sainagar Shirdi (SNSI)' },
          { code: 'KPG', name: 'Kopargaon (KPG)' },
          { code: 'MMR', name: 'Manmad Jn (MMR)' },
          { code: 'BAP', name: 'Belapur (BAP)' }
        ]
      },
      { key: 'bhubaneswar|puri', label: 'Bhubaneswar / Puri', lat: 20.2961, lon: 85.8245,
        allLabel: '🚆 All BBS / Puri Stations',
        stations: [
          { code: 'BBS', name: 'Bhubaneswar (BBS)' },
          { code: 'PURI', name: 'Puri Terminus (PURI)' },
          { code: 'KUR', name: 'Khurda Road Jn (KUR)' },
          { code: 'CTC', name: 'Cuttack Jn (CTC)' }
        ]
      },
      { key: 'cuttack', label: 'Cuttack', lat: 20.4625, lon: 85.8830,
        allLabel: '🚆 All Cuttack Stations',
        stations: [
          { code: 'CTC', name: 'Cuttack Jn (CTC)' },
          { code: 'BBS', name: 'Bhubaneswar (BBS)' },
          { code: 'JJKR', name: 'Jajpur Keonjhar Rd (JJKR)' },
          { code: 'KUR', name: 'Khurda Road Jn (KUR)' }
        ]
      },
      { key: 'kolkata', label: 'Kolkata', lat: 22.5726, lon: 88.3639,
        allLabel: '🚆 All Kolkata Terminals',
        stations: [
          { code: 'HWH', name: 'Howrah Jn (HWH)' },
          { code: 'SDAH', name: 'Sealdah (SDAH)' },
          { code: 'KOAA', name: 'Kolkata Chitpur (KOAA)' },
          { code: 'SHM', name: 'Shalimar (SHM)' }
        ]
      },
      { key: 'varanasi', label: 'Varanasi', lat: 25.3176, lon: 82.9739,
        allLabel: '🚆 All Varanasi Stations',
        stations: [
          { code: 'BSB', name: 'Varanasi Jn Cantt (BSB)' },
          { code: 'BSBS', name: 'Banaras (BSBS)' },
          { code: 'DDU', name: 'Pt. DD Upadhyaya Jn (DDU)' },
          { code: 'PRYJ', name: 'Prayagraj Jn (PRYJ)' }
        ]
      },
      { key: 'ayodhya', label: 'Ayodhya', lat: 26.7922, lon: 82.1998,
        allLabel: '🚆 All Ayodhya Stations',
        stations: [
          { code: 'AY', name: 'Ayodhya Dham Jn (AY)' },
          { code: 'AYC', name: 'Ayodhya Cantt (AYC)' },
          { code: 'SLN', name: 'Sultanpur Jn (SLN)' },
          { code: 'LKO', name: 'Lucknow NR (LKO)' }
        ]
      },
      { key: 'prayagraj|allahabad', label: 'Prayagraj', lat: 25.4358, lon: 81.8463,
        allLabel: '🚆 All Prayagraj Stations',
        stations: [
          { code: 'PRYJ', name: 'Prayagraj Jn (PRYJ)' },
          { code: 'PRRB', name: 'Prayagraj Rambag (PRRB)' },
          { code: 'NYN', name: 'Naini Jn (NYN)' },
          { code: 'COI', name: 'Prayagraj Chheoki (COI)' }
        ]
      },
      { key: 'lucknow', label: 'Lucknow', lat: 26.8467, lon: 80.9462,
        allLabel: '🚆 All Lucknow Stations',
        stations: [
          { code: 'LKO', name: 'Lucknow Charbagh (LKO)' },
          { code: 'LJN', name: 'Lucknow Jn NER (LJN)' },
          { code: 'ASH', name: 'Aishbagh Jn (ASH)' },
          { code: 'CNB', name: 'Kanpur Central (CNB)' }
        ]
      },
      { key: 'delhi', label: 'New Delhi', lat: 28.6139, lon: 77.2090,
        allLabel: '🚆 All Delhi Terminals',
        stations: [
          { code: 'NDLS', name: 'New Delhi (NDLS)' },
          { code: 'NZM', name: 'Hazrat Nizamuddin (NZM)' },
          { code: 'DLI', name: 'Old Delhi Jn (DLI)' },
          { code: 'ANVT', name: 'Anand Vihar Terminal (ANVT)' }
        ]
      },
      { key: 'haridwar|rishikesh|dehradun', label: 'Haridwar / Rishikesh', lat: 29.9457, lon: 78.1642,
        allLabel: '🚆 All Haridwar / Uttarakhand Stations',
        stations: [
          { code: 'HW', name: 'Haridwar Jn (HW)' },
          { code: 'YNRK', name: 'Yog Nagari Rishikesh (YNRK)' },
          { code: 'DDN', name: 'Dehradun (DDN)' },
          { code: 'LRJ', name: 'Laksar Jn (LRJ)' }
        ]
      },
      { key: 'ahmedabad', label: 'Ahmedabad', lat: 23.0225, lon: 72.5714,
        allLabel: '🚆 All Ahmedabad Stations',
        stations: [
          { code: 'ADI', name: 'Ahmedabad Jn Kalupur (ADI)' },
          { code: 'SBIB', name: 'Sabarmati BG (SBIB)' },
          { code: 'BRC', name: 'Vadodara Jn (BRC)' },
          { code: 'ANND', name: 'Anand Jn (ANND)' }
        ]
      },
      { key: 'surat|vadodara|rajkot|dwarka', label: 'Gujarat Hub', lat: 22.3072, lon: 73.1812,
        allLabel: '🚆 All Gujarat Hub Stations',
        stations: [
          { code: 'BRC', name: 'Vadodara Jn (BRC)' },
          { code: 'ST', name: 'Surat (ST)' },
          { code: 'RJT', name: 'Rajkot Jn (RJT)' },
          { code: 'DWK', name: 'Dwarka (DWK)' }
        ]
      },
      { key: 'jaipur|udaipur|jodhpur|ajmer', label: 'Rajasthan Hub', lat: 26.9124, lon: 75.7873,
        allLabel: '🚆 All Rajasthan Hub Stations',
        stations: [
          { code: 'JP', name: 'Jaipur Jn (JP)' },
          { code: 'AII', name: 'Ajmer Jn (AII)' },
          { code: 'UDZ', name: 'Udaipur City (UDZ)' },
          { code: 'JU', name: 'Jodhpur Jn (JU)' }
        ]
      },
      { key: 'ujjain|indore|bhopal|jabalpur', label: 'Madhya Pradesh Hub', lat: 23.2599, lon: 77.4126,
        allLabel: '🚆 All MP Hub Stations',
        stations: [
          { code: 'UJN', name: 'Ujjain Jn (UJN)' },
          { code: 'INDB', name: 'Indore Jn (INDB)' },
          { code: 'BPL', name: 'Bhopal Jn (BPL)' },
          { code: 'RKMP', name: 'Rani Kamalapati (RKMP)' }
        ]
      },
      { key: 'patna|gaya|ranchi|guwahati', label: 'East India Hub', lat: 25.5941, lon: 85.1376,
        allLabel: '🚆 All East India Stations',
        stations: [
          { code: 'PNBE', name: 'Patna Jn (PNBE)' },
          { code: 'GAYA', name: 'Gaya Jn (GAYA)' },
          { code: 'RNC', name: 'Ranchi Jn (RNC)' },
          { code: 'GHY', name: 'Guwahati (GHY)' }
        ]
      },
      { key: 'amritsar|chandigarh|jammu|srinagar', label: 'North India Hub', lat: 31.6340, lon: 74.8723,
        allLabel: '🚆 All North India Stations',
        stations: [
          { code: 'ASR', name: 'Amritsar Jn (ASR)' },
          { code: 'CDG', name: 'Chandigarh Jn (CDG)' },
          { code: 'UMB', name: 'Ambala Cantt Jn (UMB)' },
          { code: 'JAT', name: 'Jammu Tawi (JAT)' }
        ]
      }
    ];

    function getActiveOriginStationHub() {
      const oName = (userOrigin?.name || '').toLowerCase();
      for (const hub of CITY_STATION_HUBS) {
        const keys = hub.key.split('|');
        if (keys.some(k => oName.includes(k))) return hub;
      }
      // Fallback: pick nearest station hub by coordinates so GPS or any custom city gets its nearest major junctions
      let bestHub = CITY_STATION_HUBS[0];
      let bestDist = Infinity;
      for (const hub of CITY_STATION_HUBS) {
        const d = haversineKm(userOrigin.lat, userOrigin.lon, hub.lat, hub.lon);
        if (d < bestDist) {
          bestDist = d;
          bestHub = hub;
        }
      }
      return bestHub;
    }

    function updateOriginTerminalsDropdown() {
      const termSel = document.getElementById('terminalSelect');
      if (!termSel) return;
      const hasCoords = typeof userOrigin?.lat === 'number' && typeof userOrigin?.lon === 'number';
      const nearSt = hasCoords ? getNearestRailwayStationInfo(userOrigin.lat, userOrigin.lon) : null;
      const majorHub = hasCoords ? getNearestMajorServiceHub(userOrigin.lat, userOrigin.lon) : { code: 'SC', name: 'Secunderabad Jn (SC)', distKm: 0 };

      const options = [];
      if (nearSt && nearSt.code) {
        options.push({ code: nearSt.code, name: `📍 ${nearSt.name} (Nearest • ~${nearSt.distKm} km)` });
      }
      if (!options.some(o => o.code === majorHub.code)) {
        options.push({ code: majorHub.code, name: `🚆 ${majorHub.name} (Nearest Major Hub • ~${majorHub.distKm} km)` });
      }
      options.push({ code: 'ALL', name: '🚆 All Corridors' });

      termSel.innerHTML = options.map(st => `<option value="${st.code}">${st.name}</option>`).join('');
      termSel.value = (nearSt && nearSt.code) ? nearSt.code : majorHub.code;
      termSel.dataset.prevVal = termSel.value;
    }

    const CITY_CORRIDOR_TRAINS = {
      "BZA": {
            "TPTY": [
                  {
                        "no": "12711",
                        "name": "Pinakini SF Express",
                        "origin": "BZA / TEL",
                        "dep": "06:10",
                        "arr": "11:45",
                        "dur": "05h 35m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "20805",
                        "name": "Visakhapatnam–New Delhi AP SF (via BZA/RU)",
                        "origin": "BZA / GNT",
                        "dep": "06:45",
                        "arr": "12:50",
                        "dur": "06h 05m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12734",
                        "name": "Narayanadri SF Express",
                        "origin": "BZA / GNT",
                        "dep": "00:25",
                        "arr": "06:25",
                        "dur": "06h 00m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "17406",
                        "name": "Krishna Express",
                        "origin": "BZA / TEL",
                        "dep": "13:10",
                        "arr": "21:15",
                        "dur": "08h 05m",
                        "days": "Daily",
                        "classes": "3A SL CC 2S"
                  },
                  {
                        "no": "17210",
                        "name": "Seshadri Express",
                        "origin": "BZA / TEL",
                        "dep": "22:30",
                        "arr": "04:55+1",
                        "dur": "06h 25m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "17488",
                        "name": "Tirumala Express",
                        "origin": "BZA / TEL",
                        "dep": "23:15",
                        "arr": "05:45+1",
                        "dur": "06h 30m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "VSKP": [
                  {
                        "no": "12718",
                        "name": "Ratnachal SF Express",
                        "origin": "BZA",
                        "dep": "06:15",
                        "arr": "12:05",
                        "dur": "05h 50m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "20707",
                        "name": "SC–Visakhapatnam Vande Bharat",
                        "origin": "BZA",
                        "dep": "09:25",
                        "arr": "13:35",
                        "dur": "04h 10m",
                        "days": "Except Thu",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12806",
                        "name": "Janmabhoomi SF Express",
                        "origin": "BZA / TEL",
                        "dep": "13:15",
                        "arr": "19:45",
                        "dur": "06h 30m",
                        "days": "Daily",
                        "classes": "CC 2S 3E"
                  },
                  {
                        "no": "17239",
                        "name": "Simhadri Express",
                        "origin": "GNT / BZA",
                        "dep": "08:00",
                        "arr": "15:10",
                        "dur": "07h 10m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "12728",
                        "name": "Godavari SF Express",
                        "origin": "BZA",
                        "dep": "23:20",
                        "arr": "05:50+1",
                        "dur": "06h 30m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "MAS": [
                  {
                        "no": "12711",
                        "name": "Pinakini SF Express",
                        "origin": "BZA / TEL",
                        "dep": "06:10",
                        "arr": "13:05",
                        "dur": "06h 55m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "12841",
                        "name": "Coromandel SF Express",
                        "origin": "BZA",
                        "dep": "10:00",
                        "arr": "16:50",
                        "dur": "06h 50m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12604",
                        "name": "Hyderabad–Chennai SF Express",
                        "origin": "GNT / TEL",
                        "dep": "22:30",
                        "arr": "05:40+1",
                        "dur": "07h 10m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "HYD": [
                  {
                        "no": "12713",
                        "name": "Satavahana SF Express",
                        "origin": "BZA",
                        "dep": "06:25",
                        "arr": "11:55 (SC)",
                        "dur": "05h 30m",
                        "days": "Daily",
                        "classes": "CC 2S 3E"
                  },
                  {
                        "no": "12747",
                        "name": "Palnadu SF Express",
                        "origin": "GNT / BZA",
                        "dep": "05:45",
                        "arr": "10:45 (SC)",
                        "dur": "05h 00m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "20708",
                        "name": "Visakhapatnam–SC Vande Bharat",
                        "origin": "BZA",
                        "dep": "10:00",
                        "arr": "14:15 (SC)",
                        "dur": "04h 15m",
                        "days": "Except Thu",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12703",
                        "name": "Falaknuma SF Express",
                        "origin": "BZA",
                        "dep": "04:10",
                        "arr": "09:35 (SC)",
                        "dur": "05h 25m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12727",
                        "name": "Godavari SF Express",
                        "origin": "BZA",
                        "dep": "00:15",
                        "arr": "06:15 (HYB/SC)",
                        "dur": "06h 00m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ]
      },
      "VSKP": {
            "TPTY": [
                  {
                        "no": "17488",
                        "name": "Tirumala Express",
                        "origin": "VSKP / DVD",
                        "dep": "14:00",
                        "arr": "05:45+1",
                        "dur": "15h 45m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "22708",
                        "name": "VSKP–Tirupati Double Decker",
                        "origin": "VSKP / DVD",
                        "dep": "22:50",
                        "arr": "11:25+1",
                        "dur": "12h 35m",
                        "days": "Wed Fri Sun",
                        "classes": "CC"
                  },
                  {
                        "no": "17250",
                        "name": "Sabari / Tirupati Link Express",
                        "origin": "VSKP / DVD",
                        "dep": "16:20",
                        "arr": "07:10+1",
                        "dur": "14h 50m",
                        "days": "Daily",
                        "classes": "2A 3A SL"
                  }
            ],
            "BZA": [
                  {
                        "no": "20708",
                        "name": "VSKP–Secunderabad Vande Bharat",
                        "origin": "VSKP",
                        "dep": "05:45",
                        "arr": "09:55",
                        "dur": "04h 10m",
                        "days": "Except Thu",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12805",
                        "name": "Janmabhoomi SF Express",
                        "origin": "VSKP / DVD",
                        "dep": "06:20",
                        "arr": "12:45",
                        "dur": "06h 25m",
                        "days": "Daily",
                        "classes": "CC 2S 3E"
                  },
                  {
                        "no": "12717",
                        "name": "Ratnachal SF Express",
                        "origin": "VSKP / DVD",
                        "dep": "12:55",
                        "arr": "19:00",
                        "dur": "06h 05m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "12727",
                        "name": "Godavari SF Express",
                        "origin": "VSKP / DVD",
                        "dep": "17:20",
                        "arr": "23:55",
                        "dur": "06h 35m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "PURI": [
                  {
                        "no": "18464",
                        "name": "Prashanti Express",
                        "origin": "VSKP",
                        "dep": "04:40",
                        "arr": "12:05 (BBS/PURI)",
                        "dur": "07h 25m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "20838",
                        "name": "Junagarh–Bhubaneswar SF",
                        "origin": "VSKP",
                        "dep": "08:30",
                        "arr": "15:10 (BBS)",
                        "dur": "06h 40m",
                        "days": "Daily",
                        "classes": "2A 3A SL"
                  },
                  {
                        "no": "12842",
                        "name": "Coromandel SF Express",
                        "origin": "VSKP",
                        "dep": "20:05",
                        "arr": "02:15+1 (BBS)",
                        "dur": "06h 10m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "HYD": [
                  {
                        "no": "20708",
                        "name": "VSKP–Secunderabad Vande Bharat",
                        "origin": "VSKP",
                        "dep": "05:45",
                        "arr": "14:15 (SC)",
                        "dur": "08h 30m",
                        "days": "Except Thu",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12805",
                        "name": "Janmabhoomi SF Express",
                        "origin": "VSKP / DVD",
                        "dep": "06:20",
                        "arr": "19:40 (SC/CHZ)",
                        "dur": "13h 20m",
                        "days": "Daily",
                        "classes": "CC 2S 3E"
                  },
                  {
                        "no": "12727",
                        "name": "Godavari SF Express",
                        "origin": "VSKP / DVD",
                        "dep": "17:20",
                        "arr": "06:15+1 (HYB/SC)",
                        "dur": "12h 55m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "17015",
                        "name": "Visakha Express",
                        "origin": "VSKP / DVD",
                        "dep": "16:55",
                        "arr": "07:30+1 (SC/CHZ)",
                        "dur": "14h 35m",
                        "days": "Daily",
                        "classes": "2A 3A SL"
                  }
            ]
      },
      "TPTY": {
            "HYD": [
                  {
                        "no": "20702",
                        "name": "Tirupati–Secunderabad Vande Bharat",
                        "origin": "TPTY",
                        "dep": "15:15",
                        "arr": "23:30 (SC)",
                        "dur": "08h 15m",
                        "days": "Except Tue",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12733",
                        "name": "Narayanadri SF Express",
                        "origin": "TPTY",
                        "dep": "18:25",
                        "arr": "06:35+1 (SC)",
                        "dur": "12h 10m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12798",
                        "name": "Venkatadri SF Express",
                        "origin": "TPTY",
                        "dep": "17:35",
                        "arr": "06:20+1 (KCG)",
                        "dur": "12h 45m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12763",
                        "name": "Padmavati SF Express",
                        "origin": "TPTY",
                        "dep": "17:00",
                        "arr": "05:30+1 (SC)",
                        "dur": "12h 30m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "BZA": [
                  {
                        "no": "12712",
                        "name": "Pinakini SF Express",
                        "origin": "RU / GDR",
                        "dep": "15:30",
                        "arr": "21:10 (BZA)",
                        "dur": "05h 40m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "17487",
                        "name": "Tirumala Express",
                        "origin": "TPTY / RU",
                        "dep": "20:30",
                        "arr": "03:45+1 (BZA)",
                        "dur": "07h 15m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "17209",
                        "name": "Seshadri Express",
                        "origin": "TPTY / RU",
                        "dep": "17:50",
                        "arr": "01:05+1 (BZA)",
                        "dur": "07h 15m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "MAS": [
                  {
                        "no": "16054",
                        "name": "Tirupati–Chennai Central Express",
                        "origin": "TPTY / RU",
                        "dep": "10:10",
                        "arr": "13:35 (MAS)",
                        "dur": "03h 25m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "16204",
                        "name": "Garudadri Express",
                        "origin": "TPTY / RU",
                        "dep": "16:25",
                        "arr": "19:50 (MAS)",
                        "dur": "03h 25m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  }
            ],
            "SBC": [
                  {
                        "no": "17210",
                        "name": "Seshadri Express",
                        "origin": "TPTY",
                        "dep": "05:15",
                        "arr": "12:15 (SBC)",
                        "dur": "07h 00m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "16526",
                        "name": "Kanyakumari–Bengaluru Express",
                        "origin": "TPTY",
                        "dep": "00:35",
                        "arr": "06:40 (SBC)",
                        "dur": "06h 05m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ]
      },
      "SBC": {
            "TPTY": [
                  {
                        "no": "17209",
                        "name": "Seshadri Express",
                        "origin": "SBC / KJM",
                        "dep": "11:20",
                        "arr": "17:40",
                        "dur": "06h 20m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12864",
                        "name": "SMVB Bengaluru–Howrah SF",
                        "origin": "SMVB / KJM",
                        "dep": "10:35",
                        "arr": "16:15 (RU)",
                        "dur": "05h 40m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "16525",
                        "name": "Bengaluru–Kanyakumari Island Exp",
                        "origin": "SBC / KJM",
                        "dep": "20:10",
                        "arr": "02:35+1",
                        "dur": "06h 25m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "HYD": [
                  {
                        "no": "20704",
                        "name": "Yesvantpur–Kacheguda Vande Bharat",
                        "origin": "YPR",
                        "dep": "14:45",
                        "arr": "23:15 (KCG)",
                        "dur": "08h 30m",
                        "days": "Except Wed",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12786",
                        "name": "Mysuru–Kacheguda SF Express",
                        "origin": "SBC / YPR",
                        "dep": "18:20",
                        "arr": "05:40+1 (KCG)",
                        "dur": "11h 20m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12736",
                        "name": "Yesvantpur–SC Garib Rath",
                        "origin": "YPR",
                        "dep": "16:15",
                        "arr": "04:10+1 (SC)",
                        "dur": "11h 55m",
                        "days": "Mon Thu Sat",
                        "classes": "3A"
                  }
            ],
            "MAS": [
                  {
                        "no": "20608",
                        "name": "Mysuru–Chennai Vande Bharat",
                        "origin": "SBC",
                        "dep": "14:50",
                        "arr": "19:20 (MAS)",
                        "dur": "04h 30m",
                        "days": "Except Wed",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12008",
                        "name": "Shatabdi Express",
                        "origin": "SBC",
                        "dep": "16:15",
                        "arr": "21:25 (MAS)",
                        "dur": "05h 10m",
                        "days": "Except Tue",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12658",
                        "name": "Bengaluru–Chennai Mail",
                        "origin": "SBC / KJM",
                        "dep": "22:40",
                        "arr": "04:30+1 (MAS)",
                        "dur": "05h 50m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "MAJN": [
                  {
                        "no": "16511",
                        "name": "KSR Bengaluru–Kannur Express",
                        "origin": "SBC / YPR",
                        "dep": "21:35",
                        "arr": "07:45+1 (MAJN)",
                        "dur": "10h 10m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "16595",
                        "name": "Panchaganga SF Express",
                        "origin": "SBC / YPR",
                        "dep": "18:50",
                        "arr": "04:30+1 (MAJN/UD)",
                        "dur": "09h 40m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ]
      },
      "MAS": {
            "TPTY": [
                  {
                        "no": "16053",
                        "name": "Chennai–Tirupati Express",
                        "origin": "MAS",
                        "dep": "14:15",
                        "arr": "17:45",
                        "dur": "03h 30m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "16203",
                        "name": "Garudadri Express",
                        "origin": "MAS",
                        "dep": "16:35",
                        "arr": "20:05",
                        "dur": "03h 30m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  },
                  {
                        "no": "22160",
                        "name": "Chennai–Mumbai CSMT SF (via RU)",
                        "origin": "MAS",
                        "dep": "13:25",
                        "arr": "15:35 (RU)",
                        "dur": "02h 10m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "HYD": [
                  {
                        "no": "12603",
                        "name": "MGR Chennai Central–Hyderabad SF",
                        "origin": "MAS",
                        "dep": "16:45",
                        "arr": "05:45+1 (SC/HYB)",
                        "dur": "13h 00m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12759",
                        "name": "Charminar SF Express",
                        "origin": "TBM / MS",
                        "dep": "18:10",
                        "arr": "08:00+1 (SC/HYB)",
                        "dur": "13h 50m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ],
            "MDU": [
                  {
                        "no": "20665",
                        "name": "Chennai Egmore–Tirunelveli Vande Bharat",
                        "origin": "MS / TBM",
                        "dep": "14:45",
                        "arr": "20:35 (MDU)",
                        "dur": "05h 50m",
                        "days": "Except Tue",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12637",
                        "name": "Pandian SF Express",
                        "origin": "MS / TBM",
                        "dep": "21:40",
                        "arr": "05:25+1 (MDU)",
                        "dur": "07h 45m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  },
                  {
                        "no": "12635",
                        "name": "Vaigai SF Express",
                        "origin": "MS / TBM",
                        "dep": "13:50",
                        "arr": "21:20 (MDU)",
                        "dur": "07h 30m",
                        "days": "Daily",
                        "classes": "CC 2S"
                  }
            ],
            "SBC": [
                  {
                        "no": "20607",
                        "name": "Chennai–Mysuru Vande Bharat",
                        "origin": "MAS",
                        "dep": "05:50",
                        "arr": "10:20 (SBC)",
                        "dur": "04h 30m",
                        "days": "Except Wed",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12007",
                        "name": "Shatabdi Express",
                        "origin": "MAS",
                        "dep": "06:00",
                        "arr": "10:50 (SBC)",
                        "dur": "04h 50m",
                        "days": "Except Tue",
                        "classes": "CC EC"
                  },
                  {
                        "no": "12657",
                        "name": "Chennai–Bengaluru Mail",
                        "origin": "MAS",
                        "dep": "22:50",
                        "arr": "04:40+1 (SBC)",
                        "dur": "05h 50m",
                        "days": "Daily",
                        "classes": "1A 2A 3A SL"
                  }
            ]
      }
};

    function depToMinutes(depStr) {
      const m = String(depStr || '').trim().match(/^(\d{1,2}):(\d{2})/);
      if (!m) return 9999;
      return (parseInt(m[1], 10) % 24) * 60 + parseInt(m[2], 10);
    }

    function sortTrainsChronologically(list) {
      return [...(list || [])].sort((a, b) => depToMinutes(a.dep) - depToMinutes(b.dep));
    }

    

    const REAL_ROUTE_TRAINS = {
      "NZB": {
        "TPTY": [
          {"no": "17406", "name": "Krishna Express", "origin": "NZB / KMC", "dep": "02:05", "arr": "21:40", "dur": "19h 35m", "days": "Daily", "classes": "1A 2A 3A SL"},
          {"no": "17418", "name": "Sainagar Shirdi–Tirupati Express", "origin": "NZB / KMC", "dep": "05:50", "arr": "22:50", "dur": "17h 00m", "days": "Thu", "classes": "1A 2A 3A SL"},
          {"no": "19560", "name": "Okha–Tirupati Weekly Express", "origin": "NZB / KMC", "dep": "06:00", "arr": "22:30", "dur": "16h 30m", "days": "Wed", "classes": "2A 3A SL"},
          {"no": "06182", "name": "Jaipur–Coimbatore Special (via RU)", "origin": "NZB / KMC", "dep": "06:00", "arr": "21:50 (RU)", "dur": "15h 50m", "days": "Tue", "classes": "2A 3A SL"},
          {"no": "12794", "name": "Rayalaseema SF Express", "origin": "NZB / KMC", "dep": "14:15", "arr": "06:15+1", "dur": "16h 00m", "days": "Daily", "classes": "1A 2A 3A SL"},
          {"no": "12766", "name": "Amravati–Tirupati Express", "origin": "NZB / KMC", "dep": "14:20", "arr": "06:25+1", "dur": "16h 05m", "days": "Mon Thu", "classes": "1A 2A 3A SL"},
          {"no": "16734", "name": "Okha–Rameswaram Express (via TPTY)", "origin": "NZB / KMC", "dep": "14:20", "arr": "04:55+1", "dur": "14h 35m", "days": "Wed", "classes": "2A 3A SL"},
          {"no": "17430", "name": "Akola–Tirupati Express", "origin": "NZB / KMC", "dep": "14:35", "arr": "06:25+1", "dur": "15h 50m", "days": "Sun", "classes": "2A 3A SL"},
          {"no": "17635", "name": "Hazur Sahib Nanded–Dharmavaram Exp", "origin": "NZB / KMC", "dep": "19:00", "arr": "12:10+1", "dur": "17h 10m", "days": "Fri", "classes": "2A 3A SL"},
          {"no": "17633", "name": "Nanded–Tiruchanur Express", "origin": "NZB / KMC", "dep": "19:00", "arr": "12:20+1 (TCNR)", "dur": "17h 20m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "16004", "name": "Nagarsol–Chennai Central Exp (via RU)", "origin": "NZB / KMC", "dep": "21:25", "arr": "12:35+1 (RU)", "dur": "15h 10m", "days": "Mon", "classes": "2A 3A SL"}
        ]
      },
      "VSKP": {
        "TPTY": [
          {"no": "20889", "name": "Tirupati Humsafar SF Express", "origin": "VSKP / DVD", "dep": "01:50", "arr": "13:55", "dur": "12h 05m", "days": "Sun", "classes": "3A"},
          {"no": "17479", "name": "Puri–Tirupati Express", "origin": "VSKP / DVD", "dep": "03:25", "arr": "20:05", "dur": "16h 40m", "days": "Daily", "classes": "1A 2A 3A 3E SL"},
          {"no": "22851", "name": "Santragachi–Mangaluru Vivek SF", "origin": "VSKP / DVD", "dep": "04:00", "arr": "15:55", "dur": "11h 55m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "22877", "name": "Howrah–Ernakulam Antyodaya Exp", "origin": "DVD", "dep": "04:40", "arr": "15:15 (RU)", "dur": "10h 35m", "days": "Sun", "classes": "2S GN"},
          {"no": "22817", "name": "Shalimar–Mysuru Weekly SF", "origin": "VSKP / DVD", "dep": "05:50", "arr": "18:20 (RU)", "dur": "12h 30m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "18567", "name": "Visakhapatnam–Kollam Weekly Exp", "origin": "VSKP / DVD", "dep": "07:20", "arr": "19:10 (RU)", "dur": "11h 50m", "days": "Thu", "classes": "2A 3A SL"},
          {"no": "12889", "name": "Tatanagar–SMVT Bengaluru SF Exp", "origin": "VSKP / DVD", "dep": "08:55", "arr": "20:55", "dur": "12h 00m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "12863", "name": "Howrah–SMVT Bengaluru SF Express", "origin": "VSKP / DVD", "dep": "12:30", "arr": "00:45+1", "dur": "12h 15m", "days": "Daily", "classes": "1A 2A 3A 3E SL"},
          {"no": "12254", "name": "Bhagalpur–SMVT Bengaluru Anga Exp", "origin": "VSKP / DVD", "dep": "13:15", "arr": "00:25+1 (RU)", "dur": "11h 10m", "days": "Sun", "classes": "2A 3A SL"},
          {"no": "18521", "name": "Visakhapatnam–Tirupati Express", "origin": "VSKP / DVD", "dep": "14:00", "arr": "04:10+1", "dur": "14h 10m", "days": "Daily", "classes": "1A 2A 3A 3E SL"},
          {"no": "12660", "name": "Shalimar–Kanniyakumari Gurudev SF", "origin": "VSKP / DVD", "dep": "14:40", "arr": "01:45+1", "dur": "11h 05m", "days": "Mon", "classes": "2A 3A SL"},
          {"no": "22504", "name": "Dibrugarh–Kanniyakumari Vivek SF", "origin": "VSKP / DVD", "dep": "15:50", "arr": "03:00+1 (RU)", "dur": "11h 10m", "days": "Daily", "classes": "2A 3A SL"},
          {"no": "20603", "name": "Visakhapatnam–SMVT Amrit Bharat Exp", "origin": "VSKP / DVD", "dep": "17:30", "arr": "06:30+1 (RU)", "dur": "13h 00m", "days": "Sun", "classes": "SL GN"},
          {"no": "22879", "name": "Bhubaneswar–Tirupati SF Express", "origin": "VSKP / DVD", "dep": "19:10", "arr": "08:30+1", "dur": "13h 20m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "22707", "name": "Visakhapatnam–Tirupati Double Decker", "origin": "VSKP / DVD", "dep": "23:00", "arr": "12:30+1", "dur": "13h 30m", "days": "T F S", "classes": "CC"}
        ],
        "BZA": [
          {"no": "12861", "name": "Howrah–SMVT Bengaluru SF Express", "origin": "VSKP / DVD", "dep": "01:25", "arr": "07:10", "dur": "05h 45m", "days": "Daily", "classes": "1A 2A 3A SL"},
          {"no": "20708", "name": "Visakhapatnam–Secunderabad Vande Bharat", "origin": "VSKP", "dep": "05:45", "arr": "11:15", "dur": "05h 30m", "days": "Except Thu", "classes": "CC EC"},
          {"no": "12739", "name": "Visakhapatnam–Secunderabad Garib Rath", "origin": "VSKP / DVD", "dep": "23:00", "arr": "05:10+1", "dur": "06h 10m", "days": "M W F", "classes": "3A"},
          {"no": "12727", "name": "Godavari SF Express", "origin": "VSKP / DVD", "dep": "17:20", "arr": "23:45", "dur": "06h 25m", "days": "Daily", "classes": "1A 2A 3A SL"},
          {"no": "12703", "name": "Falaknuma SF Express", "origin": "VSKP / DVD", "dep": "04:10", "arr": "10:15", "dur": "06h 05m", "days": "Daily", "classes": "1A 2A 3A SL"}
        ]
      },
      "SBC": {
        "TPTY": [
          {"no": "08638", "name": "SMVT Bengaluru–Hatia Special", "origin": "SMVB", "dep": "00:30", "arr": "07:35 (RU)", "dur": "07h 05m", "days": "Fri", "classes": "2A 3A SL"},
          {"no": "17424", "name": "Chikkamagaluru–Tirupati Express", "origin": "SMVB", "dep": "00:30", "arr": "07:50", "dur": "07h 20m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "22135", "name": "Mysuru–Renigunta Express", "origin": "SBC / YPR", "dep": "01:30", "arr": "08:00 (RU)", "dur": "06h 30m", "days": "Sat", "classes": "2A 3A SL"},
          {"no": "22818", "name": "Mysuru–Shalimar Weekly SF", "origin": "SBC / YPR", "dep": "02:10", "arr": "08:20 (RU)", "dur": "06h 10m", "days": "Mon", "classes": "2A 3A SL"},
          {"no": "22618", "name": "SMVT Bengaluru–Tirupati SF Express", "origin": "SMVB / SBC", "dep": "07:40", "arr": "13:25", "dur": "05h 45m", "days": "Daily", "classes": "CC 2S"},
          {"no": "12890", "name": "SMVT Bengaluru–Tatanagar SF Exp", "origin": "SMVB / YPR", "dep": "08:50", "arr": "14:10", "dur": "05h 20m", "days": "Mon", "classes": "2A 3A SL"},
          {"no": "12246", "name": "SMVT Bengaluru–Howrah Duronto Exp", "origin": "SMVB", "dep": "11:15", "arr": "16:35 (RU)", "dur": "05h 20m", "days": "Tue Sat", "classes": "1A 2A 3A"},
          {"no": "17209", "name": "SMVT Bengaluru–Kakinada Seshadri Exp", "origin": "SMVB / SBC", "dep": "11:30", "arr": "17:10", "dur": "05h 40m", "days": "Daily", "classes": "2A 3A SL"},
          {"no": "22834", "name": "SMVT Bengaluru–Howrah Humsafar SF", "origin": "SMVB / BNC", "dep": "16:40", "arr": "22:30 (RU)", "dur": "05h 50m", "days": "Tue", "classes": "3A"},
          {"no": "16219", "name": "Chamarajanagar–Tirupati Express", "origin": "SBC", "dep": "20:20", "arr": "04:05+1", "dur": "07h 45m", "days": "Daily", "classes": "1A 2A 3A SL"}
        ]
      },
      "MAS": {
        "TPTY": [
          {"no": "20677", "name": "MGR Chennai Central–Narasapur VB", "origin": "MAS", "dep": "05:30", "arr": "07:05 (RU)", "dur": "01h 35m", "days": "Daily", "classes": "CC EC"},
          {"no": "16057", "name": "Sapthagiri Express", "origin": "MAS", "dep": "06:30", "arr": "09:50", "dur": "03h 20m", "days": "Daily", "classes": "CC 2S"},
          {"no": "11064", "name": "Chennai Egmore–LTT Express", "origin": "MS", "dep": "06:35", "arr": "09:15 (RU)", "dur": "02h 40m", "days": "Daily", "classes": "2A 3A SL"},
          {"no": "16003", "name": "Chennai Central–Nagarsol Express", "origin": "MAS", "dep": "09:15", "arr": "11:35 (RU)", "dur": "02h 20m", "days": "Sun", "classes": "2A 3A SL"},
          {"no": "66069", "name": "Chennai Suburban–Tiruchanur MEMU", "origin": "MAS", "dep": "10:05", "arr": "13:45 (TCNR)", "dur": "03h 40m", "days": "Daily", "classes": "2S GN"},
          {"no": "16053", "name": "Chennai Central–Tirupati Express", "origin": "MAS", "dep": "14:40", "arr": "17:50", "dur": "03h 10m", "days": "Daily", "classes": "CC 2S"},
          {"no": "20919", "name": "MGR Chennai Central–Ekta Nagar SF", "origin": "MAS", "dep": "15:50", "arr": "18:05 (RU)", "dur": "02h 15m", "days": "Fri", "classes": "3A SL"},
          {"no": "16203", "name": "Chennai Central–Tirupati Express", "origin": "MAS", "dep": "16:35", "arr": "20:45", "dur": "04h 10m", "days": "Daily", "classes": "2A 3A SL"},
          {"no": "12164", "name": "Chennai Central–LTT SF Express", "origin": "MAS", "dep": "18:25", "arr": "20:45 (RU)", "dur": "02h 20m", "days": "Daily", "classes": "2A 3A SL"}
        ]
      }
    };

        function buildRichCorridorTrains(t, hub) {
      const codes = hub.stations.map(s => s.code);
      for (const stCode of codes) {
        if (REAL_ROUTE_TRAINS[stCode] && REAL_ROUTE_TRAINS[stCode][t.corridor]) {
          return sortTrainsChronologically(REAL_ROUTE_TRAINS[stCode][t.corridor]);
        }
        if (CITY_CORRIDOR_TRAINS[stCode] && CITY_CORRIDOR_TRAINS[stCode][t.corridor]) {
          return sortTrainsChronologically(CITY_CORRIDOR_TRAINS[stCode][t.corridor]);
        }
      }

      // If origin is near Secunderabad/Hyderabad or a Telangana/AP junction, synthesize direct/via-junction trains from CORRIDOR_TRAINS
      const primarySt = codes[0] || hub.label || 'SC';
      const destCode = resolveDestStationCodeForApi(t);
      const baseList = CORRIDOR_TRAINS[t.corridor] || CORRIDOR_TRAINS['BZA'] || [];
      if (baseList.length) {
        return sortTrainsChronologically(baseList.map(tr => ({
          ...tr,
          origin: `${primarySt} (via ${tr.origin})`,
          dest: destCode
        })));
      }
      return [];
    }



    
        const LOCAL_TRAINS_STORAGE_KEY = 'panchtattva_local_confirmtkt_trains_v1';
    const LOCAL_TRAINS_MAX_AGE_MS = 24 * 60 * 60 * 1000;

    function loadPersistedLocalTrainsMap() {
      try {
        const raw = localStorage.getItem(LOCAL_TRAINS_STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return {};
        const now = Date.now();
        const pruned = {};
        let dirty = false;
        for (const [k, entry] of Object.entries(parsed)) {
          if (entry && Array.isArray(entry.trains) && entry.trains.length && (!entry.savedAt || (now - entry.savedAt) <= LOCAL_TRAINS_MAX_AGE_MS)) {
            pruned[k] = entry;
          } else {
            dirty = true;
          }
        }
        if (dirty) {
          localStorage.setItem(LOCAL_TRAINS_STORAGE_KEY, JSON.stringify(pruned));
        }
        return pruned;
      } catch (e) {
        return {};
      }
    }

    function persistTrainsToLocalStorage(cacheKey, trainsList) {
      if (!cacheKey || !Array.isArray(trainsList) || !trainsList.length) return;
      try {
        const store = loadPersistedLocalTrainsMap();
        store[cacheKey] = {
          trains: trainsList.map(tr => ({ ...tr, _source: tr._source || 'local' })),
          savedAt: Date.now()
        };
        const keys = Object.keys(store);
        if (keys.length > 60) {
          keys.sort((a, b) => (store[a]?.savedAt || 0) - (store[b]?.savedAt || 0));
          keys.slice(0, keys.length - 60).forEach(oldK => delete store[oldK]);
        }
        localStorage.setItem(LOCAL_TRAINS_STORAGE_KEY, JSON.stringify(store));
      } catch (e) {}
    }

    function hydrateDynamicTrainsFromLocal() {
      const store = loadPersistedLocalTrainsMap();
      for (const [k, entry] of Object.entries(store)) {
        if (!dynamicTrainsCache.has(k) && Array.isArray(entry.trains) && entry.trains.length) {
          dynamicTrainsCache.set(k, entry.trains);
        }
      }
    }

    window.saveConfirmTktTrainsToLocal = (fromCode, toCode, dateIso, trainsInput) => {
      const cleanFrom = String(fromCode || '').trim().toUpperCase();
      const cleanTo = String(toCode || '').trim().toUpperCase();
      const cleanDate = String(dateIso || getJourneyDateIsoForTrains() || '').trim();
      if (!cleanFrom || !cleanTo || !Array.isArray(trainsInput) || !trainsInput.length) return [];
      const normalized = trainsInput
        .map(item => normalizeApiTrainItem(item, cleanFrom, cleanTo))
        .filter(Boolean);
      const listToStore = normalized.length ? normalized : trainsInput.map(tr => ({ ...tr, _source: 'local' }));
      const sorted = sortTrainsChronologically(listToStore);
      const cacheKey = `${cleanFrom}->${cleanTo}@${cleanDate}`;
      dynamicTrainsCache.set(cacheKey, sorted);
      persistTrainsToLocalStorage(cacheKey, sorted);
      return sorted;
    };

    hydrateDynamicTrainsFromLocal();

    // --- DYNAMIC TRAINS BETWEEN STATIONS ENGINE (WITH AUTOMATIC FALLBACK TO CORRIDOR_TRAINS) ---
    window.PANCHTATTVA_TRAINS_API_ENDPOINT = window.PANCHTATTVA_TRAINS_API_ENDPOINT || '';
    const dynamicTrainsCache = new Map();
    const dynamicTrainsInflight = new Set();

    function extractStationCode(raw) {
      if (!raw) return '';
      const paren = String(raw).match(/\(([A-Z]{2,5})\)/);
      if (paren) return paren[1];
      const tok = String(raw).trim().match(/^([A-Z]{2,5})\b/);
      return tok ? tok[1] : '';
    }

    function resolveOriginStationCodesForApi(hub) {
      const codes = (hub && Array.isArray(hub.stations) ? hub.stations.map(s => s.code) : []).filter(Boolean);
      const sel = document.getElementById('terminalSelect');
      if (sel && sel.value && sel.value !== 'ALL') {
        return [sel.value];
      }
      return codes.length ? codes : ['SC'];
    }

    function resolveDestStationCodeForApi(t) {
      const fromAlight = extractStationCode(t?.travelGuide?.alightStation);
      if (fromAlight && fromAlight.length >= 2) return fromAlight;
      return t?.corridor || 'TPTY';
    }

    function getJourneyDateIsoForTrains() {
      try {
        const dp = document.getElementById('datePicker');
        if (dp && dp.value) return dp.value;
      } catch (e) {}
      return new Date().toISOString().slice(0, 10);
    }

    function normalizeApiTrainItem(item, fallbackOrigin, fallbackDest) {
      if (!item || typeof item !== 'object') return null;
      const no = String(item.no || item.train_number || item.trainNumber || item.number || '').trim();
      const name = String(item.name || item.train_name || item.trainName || '').trim();
      const dep = String(item.dep || item.departure || item.from_time || item.src_departure_time || '').trim();
      const arr = String(item.arr || item.arrival || item.to_time || item.dest_arrival_time || '').trim();
      if (!no && !name) return null;
      return {
        no: no || 'LIVE',
        name: name || 'Express Train',
        origin: String(item.origin || item.from || item.from_station_code || fallbackOrigin || '').trim(),
        dest: String(item.dest || item.to || item.to_station_code || fallbackDest || '').trim(),
        dep: dep || '--:--',
        arr: arr || '--:--',
        dur: String(item.dur || item.duration || item.travel_time || '--').trim(),
        days: String(item.days || item.running_days || item.run_days || 'Check Date').trim(),
        classes: String(item.classes || item.available_classes || '2A 3A SL').trim(),
        _source: 'live'
      };
    }

    function buildStationLookupUrls(fromCode, toCode, dateIso) {
      const endpoint = (window.PANCHTATTVA_TRAINS_API_ENDPOINT || '').trim();
      if (!endpoint) return [];
      const [yyyy, mm, dd] = (dateIso || '').split('-');
      const ddmmyyyy = (yyyy && mm && dd) ? `${dd}-${mm}-${yyyy}` : dateIso;
      if (endpoint.includes('{from}') || endpoint.includes('{to}')) {
        return [
          endpoint
            .replace(/\{from\}/g, encodeURIComponent(fromCode))
            .replace(/\{to\}/g, encodeURIComponent(toCode))
            .replace(/\{date\}/g, encodeURIComponent(dateIso))
            .replace(/\{ddmmyyyy\}/g, encodeURIComponent(ddmmyyyy))
        ];
      }
      const sep = endpoint.includes('?') ? '&' : '?';
      return [`${endpoint}${sep}from=${encodeURIComponent(fromCode)}&to=${encodeURIComponent(toCode)}&date=${encodeURIComponent(dateIso)}&ddmmyyyy=${encodeURIComponent(ddmmyyyy)}`];
    }

    async function fetchDynamicTrainsBetweenStations(fromCodes, toCode, dateIso) {
      const endpoint = (window.PANCHTATTVA_TRAINS_API_ENDPOINT || '').trim();
      if (!endpoint || !fromCodes.length || !toCode) return null;

      const cacheKey = `${fromCodes.join(',')}->${toCode}@${dateIso}`;
      if (!dynamicTrainsCache.has(cacheKey)) {
        const persisted = loadPersistedLocalTrainsMap()[cacheKey];
        if (persisted && Array.isArray(persisted.trains) && persisted.trains.length) {
          dynamicTrainsCache.set(cacheKey, persisted.trains);
        }
      }
      if (dynamicTrainsCache.has(cacheKey)) {
        return dynamicTrainsCache.get(cacheKey);
      }
      if (dynamicTrainsInflight.has(cacheKey)) return null;
      dynamicTrainsInflight.add(cacheKey);

      try {
        const collected = [];
        const seenNos = new Set();

        for (const fCode of fromCodes) {
          const urls = buildStationLookupUrls(fCode, toCode, dateIso);
          for (const url of urls) {
            try {
              const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
              const timer = controller ? setTimeout(() => controller.abort(), 5500) : null;
              const resp = await fetch(url, {
                method: 'GET',
                headers: { 'Accept': 'application/json' },
                signal: controller ? controller.signal : undefined
              });
              if (timer) clearTimeout(timer);
              if (!resp || !resp.ok) continue;
              const payload = await resp.json();
              const rawList = Array.isArray(payload)
                ? payload
                : (Array.isArray(payload?.trains) ? payload.trains
                  : (Array.isArray(payload?.data) ? payload.data
                    : (Array.isArray(payload?.results) ? payload.results : [])));

              for (const rawItem of rawList) {
                const norm = normalizeApiTrainItem(rawItem, fCode, toCode);
                if (!norm) continue;
                const dedupKey = `${norm.no}|${norm.dep}|${norm.origin}`;
                if (!seenNos.has(dedupKey)) {
                  seenNos.add(dedupKey);
                  collected.push(norm);
                }
              }
            } catch (e) {
              // Network/timeout/CORS error handled by automatic CORRIDOR_TRAINS fallback
            }
          }
        }

        if (collected.length > 0) {
          const sortedLive = sortTrainsChronologically(collected);
          dynamicTrainsCache.set(cacheKey, sortedLive);
          persistTrainsToLocalStorage(cacheKey, sortedLive);
          return sortedLive;
        }
        return null;
      } finally {
        dynamicTrainsInflight.delete(cacheKey);
      }
    }

    
    // --- RUNNING DAYS FILTER FOR SELECTED JOURNEY DATE ---
    function getWeekdayIndexFromIso(dateIso) {
      if (!dateIso || typeof dateIso !== 'string') return new Date().getDay();
      const m = dateIso.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) {
        const parsed = new Date(dateIso);
        return Number.isNaN(parsed.getTime()) ? new Date().getDay() : parsed.getDay();
      }
      const y = parseInt(m[1], 10);
      const mo = parseInt(m[2], 10) - 1;
      const d = parseInt(m[3], 10);
      return new Date(Date.UTC(y, mo, d, 12, 0, 0)).getUTCDay();
    }

    function doesTrainRunOnWeekday(daysSpec, dow) {
      if (!daysSpec || typeof daysSpec !== 'string') return true;
      const raw = daysSpec.trim();
      if (!raw || /^(daily|all\s*days|check\s*date|n\/a|na)$/i.test(raw)) return true;

      const dayMatchers = [
        { idx: 0, re: /\b(sun|sunday|ఆది|ఆదివారం|रवि)\b/i },
        { idx: 1, re: /\b(mon|monday|సోమ|సోమవారం|सोम)\b/i },
        { idx: 2, re: /\b(tue|tues|tuesday|మంగళ|మంగళవారం|मंगल)\b/i },
        { idx: 3, re: /\b(wed|wednes|wednesday|బుధ|బుధవారం|बुध)\b/i },
        { idx: 4, re: /\b(thu|thur|thurs|thursday|గురు|గురువారం|गुरु)\b/i },
        { idx: 5, re: /\b(fri|friday|శుక్ర|శుక్రవారం|शुक्र)\b/i },
        { idx: 6, re: /\b(sat|satur|saturday|శని|శనివారం|शनि)\b/i }
      ];

      // Handle "Except <days>" or "Ex <days>"
      if (/^(except|ex)\b/i.test(raw)) {
        const excluded = new Set();
        for (const dm of dayMatchers) {
          if (dm.re.test(raw)) excluded.add(dm.idx);
        }
        if (excluded.size > 0) return !excluded.has(dow);
      }

      // Handle explicit weekday names (e.g., "Mon, Wed, Fri" or "Wednesday")
      const matchedExplicit = new Set();
      for (const dm of dayMatchers) {
        if (dm.re.test(raw)) matchedExplicit.add(dm.idx);
      }
      if (matchedExplicit.size > 0) return matchedExplicit.has(dow);

      // Handle standard 7-character IRCTC bitmask with underscores/dots/hyphens: e.g. "S_TW_FS" or "SMTW_FS"
      const mask7 = raw.toUpperCase().replace(/[^SMTWF_.-]/g, '');
      if (mask7.length === 7 && /^[SMTWF_.-]{7}$/.test(mask7)) {
        const activeChars = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        return mask7[dow] === activeChars[dow];
      }

      // Handle compact letter tokens like "M T W T F S S" or "MTWTFSS" or "M T W F S"
      const compact = raw.toUpperCase().replace(/[^A-Z]/g, '');
      if (compact.length >= 2 && compact.length <= 7 && /^[MTWFS]+$/.test(compact)) {
        const tokenMap = {
          'SUN': 0, 'SU': 0,
          'MON': 1, 'MO': 1, 'M': 1,
          'TUE': 2, 'TU': 2,
          'WED': 3, 'WE': 3, 'W': 3,
          'THU': 4, 'TH': 4,
          'FRI': 5, 'FR': 5, 'F': 5,
          'SAT': 6, 'SA': 6
        };
        const allowed = new Set();
        for (let i = 0; i < compact.length; i++) {
          const ch = compact[i];
          if (ch === 'T') {
            // In Indian Railways shorthand, T alone or followed by W/F is Tue/Thu; if both T appear, map both 2 & 4
            if (compact.indexOf('T') !== compact.lastIndexOf('T')) {
              allowed.add(2); allowed.add(4);
            } else {
              allowed.add(2);
            }
          } else if (ch === 'S') {
            if (compact.indexOf('S') !== compact.lastIndexOf('S')) {
              allowed.add(0); allowed.add(6);
            } else {
              allowed.add(6);
            }
          } else if (tokenMap[ch] !== undefined) {
            allowed.add(tokenMap[ch]);
          }
        }
        if (allowed.size > 0) return allowed.has(dow);
      }

      return true;
    }

    function filterTrainsBySelectedDate(list, dateIso) {
      const arr = Array.isArray(list) ? list : [];
      if (!arr.length) return arr;
      const dow = getWeekdayIndexFromIso(dateIso);
      const matching = arr.filter(tr => doesTrainRunOnWeekday(tr && tr.days, dow));
      return matching;
    }

    function getFallbackCorridorTrains(t, terminalFilter) {
      const hub = getActiveOriginStationHub();
      const stationCodes = hub.stations.map(s => s.code);
      let list = null;

      for (const stCode of stationCodes) {
        if (REAL_ROUTE_TRAINS[stCode] && REAL_ROUTE_TRAINS[stCode][t.corridor]) {
          list = REAL_ROUTE_TRAINS[stCode][t.corridor];
          break;
        }
        if (CITY_CORRIDOR_TRAINS[stCode] && CITY_CORRIDOR_TRAINS[stCode][t.corridor]) {
          list = CITY_CORRIDOR_TRAINS[stCode][t.corridor];
          break;
        }
      }

      if (!list && hub.isHyd && CORRIDOR_TRAINS[t.corridor]) {
        list = CORRIDOR_TRAINS[t.corridor];
      }

      if (!list) {
        list = buildRichCorridorTrains(t, hub);
      }

      const dateIso = getJourneyDateIsoForTrains();
      const dayFiltered = filterTrainsBySelectedDate(list, dateIso);
      const sorted = sortTrainsChronologically(dayFiltered);
      let filtered = sorted;
      if (terminalFilter && terminalFilter !== 'ALL') {
        const matched = sorted.filter(tr => tr.origin && tr.origin.includes(terminalFilter));
        if (matched.length) {
          filtered = sortTrainsChronologically(matched);
        } else {
          const nearestAvail = findNearestStationWithTrains(t, terminalFilter, dateIso, false);
          if (nearestAvail && nearestAvail.trains && nearestAvail.trains.length) {
            window._ptLastAutoJumpedStation = { from: terminalFilter, to: nearestAvail.code, name: nearestAvail.name, distKm: nearestAvail.distKm };
            filtered = nearestAvail.trains.map(tr => ({ ...tr, _jumpedFrom: terminalFilter, _effectiveStation: nearestAvail.code }));
          } else {
            filtered = sorted;
          }
        }
      }
      return filtered.map(tr => ({ ...tr, _source: 'fallback' }));
    }

    // --- ULTRA-USEFUL PILGRIM SEARCH & MULTI-MODAL TRANSIT ENGINE (V80) ---
    function classifyTrainServiceType(tr) {
      const hay = `${tr?.no || ''} ${tr?.name || ''} ${tr?.classes || ''}`.toLowerCase();
      if (/vande\s*bharat|207\d\d|208\d\d/.test(hay)) {
        return { code: 'VB', label: '⚡ Vande Bharat', badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/40' };
      }
      if (/rajdhani|1243\d|2269\d/.test(hay)) {
        return { code: 'RJ', label: '👑 Rajdhani', badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/40' };
      }
      if (/sf\s*exp|superfast|12\d\d\d|22\d\d\d/.test(hay)) {
        return { code: 'SF', label: '🚀 Superfast', badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' };
      }
      if (/spl|special|0\d{4}/.test(hay)) {
        return { code: 'SPL', label: '🎫 Special', badgeClass: 'bg-purple-500/20 text-purple-200 border-purple-400/40' };
      }
      return { code: 'EXP', label: '🚆 Mail / Express', badgeClass: 'bg-white/10 text-slate-200 border-white/15' };
    }

    function isOvernightTrain(tr) {
      return /\+1|\+2/i.test(String(tr?.arr || ''));
    }

    function filterAndRankPilgrimTrains(rawList, opts = {}) {
      const {
        dateIso = getJourneyDateIsoForTrains(),
        showAllDays = false,
        boardingCode = '',
        serviceFilter = 'ALL',
        timeWindow = 'ALL',
        sortBy = 'dep'
      } = opts;

      const base = Array.isArray(rawList) ? rawList : [];
      const dayFiltered = showAllDays ? [...base] : filterTrainsBySelectedDate(base, dateIso);

      const effectiveList = dayFiltered.map(tr => {
        const orig = String(tr?.origin || '').toUpperCase();
        const matchesBoard = !boardingCode || boardingCode === 'ALL' || orig.includes(boardingCode.toUpperCase());
        return { ...tr, _matchesBoard: matchesBoard };
      });

      const enriched = effectiveList.map(tr => {
        const svc = classifyTrainServiceType(tr);
        const depMins = depToMinutes(tr?.dep);
        const overnight = isOvernightTrain(tr);
        return { ...tr, _svc: svc, _depMins: depMins, _overnight: overnight };
      });

      const filtered = enriched.filter(tr => {
        if (serviceFilter && serviceFilter !== 'ALL') {
          if (serviceFilter === 'OVERNIGHT') {
            if (!tr._overnight) return false;
          } else if (tr._svc.code !== serviceFilter) {
            return false;
          }
        }
        if (timeWindow && timeWindow !== 'ALL' && tr._depMins < 9000) {
          const hr = Math.floor(tr._depMins / 60);
          if (timeWindow === 'MORNING' && (hr < 4 || hr >= 12)) return false;
          if (timeWindow === 'AFTERNOON' && (hr < 12 || hr >= 17)) return false;
          if (timeWindow === 'EVENING_NIGHT' && (hr < 17 && hr >= 4)) return false;
        }
        return true;
      });

      if (sortBy === 'arr') {
        return filtered.sort((a, b) => {
          const aPlus = /\+2/.test(a.arr || '') ? 2880 : (/\+1/.test(a.arr || '') ? 1440 : 0);
          const bPlus = /\+2/.test(b.arr || '') ? 2880 : (/\+1/.test(b.arr || '') ? 1440 : 0);
          return (aPlus + depToMinutes(a.arr)) - (bPlus + depToMinutes(b.arr));
        });
      }
      if (sortBy === 'dur') {
        const parseDur = (d) => {
          const m = String(d || '').match(/(\d+)h\s*(\d+)?m?/i);
          return m ? (parseInt(m[1], 10) * 60 + parseInt(m[2] || '0', 10)) : 9999;
        };
        return filtered.sort((a, b) => parseDur(a.dur) - parseDur(b.dur));
      }
      return filtered.sort((a, b) => a._depMins - b._depMins);
    }

    function buildPilgrimBusServices(t, distKm) {
      const baseCorridor = Array.isArray(CORRIDOR_BUSES[t.corridor]) && CORRIDOR_BUSES[t.corridor].length
        ? CORRIDOR_BUSES[t.corridor]
        : (CORRIDOR_BUSES['BZA'] || []);
      const originCity = localizePlaceName((userOrigin?.name || 'Secunderabad').split('/')[0].trim());
      const destTemple = getLocalizedTemple(t).displayName;

      const enhanced = baseCorridor.map((b, idx) => {
        const opLower = String(b.op || '').toLowerCase();
        const isGovtRtc = /tgsrtc|apsrtc|ksrtc|msrtc|setc|osrtc|upsrtc|kerala rtc/i.test(opLower);
        const isAc = /garuda|lahari|vennela|amaravati|volvo|scania|ac|airavat|rajdhani/i.test(opLower);
        const isGhat = /ghat|sapthagiri|srisailam/i.test(opLower);
        const category = isGovtRtc ? 'RTC' : 'PRIVATE';
        const comfort = isAc ? 'AC' : 'NONAC';
        const trackingTag = isGovtRtc
          ? '🛰️ Official RTC Live Bus Tracking & E-Ticket'
          : '📱 Live GPS Coach Tracker & Boarding Pass';
        const bookingPortal = /apsrtc/i.test(opLower)
          ? 'APSRTC Official Portal / AbhiBus'
          : /tgsrtc/i.test(opLower)
            ? 'TGSRTC Official Portal / AbhiBus'
            : 'AbhiBus / Operator Portal';

        return {
          ...b,
          _id: `${t.corridor}-bus-${idx}`,
          _category: category,
          _comfort: comfort,
          _isGhat: isGhat,
          _trackingTag: trackingTag,
          _bookingPortal: bookingPortal,
          _boardingNote: `Board near ${b.from}; confirm live boarding point & seat berth before departure.`
        };
      });

      if (distKm <= 45) {
        enhanced.unshift({
          op: `TGSRTC / APSRTC City & Feeder Bus (${originCity})`,
          from: `${originCity} Main Bus Stops / Metro Feeder`,
          to: `${destTemple} (${t.district || t.state})`,
          timings: 'Every 15–30 mins (05:30 – 22:00)',
          dur: `~${Math.max(20, Math.round(distKm * 2.2))} mins`,
          fare: `₹25 – ₹120`,
          _id: `${t.corridor}-city-feeder`,
          _category: 'RTC',
          _comfort: 'NONAC',
          _isGhat: false,
          _trackingTag: '🚌 Local City / Suburban Feeder Route',
          _bookingPortal: 'Current / Pass on Board',
          _boardingNote: `Ideal for ~${distKm} km local pilgrimage without intercity booking.`
        });
      }
      return enhanced;
    }

    window._ptTrainServiceFilter = window._ptTrainServiceFilter || 'ALL';
    window._ptTrainTimeWindow = window._ptTrainTimeWindow || 'ALL';
    window._ptTrainSortBy = window._ptTrainSortBy || 'dep';
    window._ptBusCategoryFilter = window._ptBusCategoryFilter || 'ALL';
    window._ptBusComfortFilter = window._ptBusComfortFilter || 'ALL';

    window.setTrainFilterState = (templeId, patch = {}) => {
      if (patch.serviceFilter !== undefined) window._ptTrainServiceFilter = patch.serviceFilter;
      if (patch.timeWindow !== undefined) window._ptTrainTimeWindow = patch.timeWindow;
      if (patch.sortBy !== undefined) window._ptTrainSortBy = patch.sortBy;
      window.openTempleModal(templeId, 'trains');
    };

    window.setBusFilterState = (templeId, patch = {}) => {
      if (patch.categoryFilter !== undefined) window._ptBusCategoryFilter = patch.categoryFilter;
      if (patch.comfortFilter !== undefined) window._ptBusComfortFilter = patch.comfortFilter;
      window.openTempleModal(templeId, 'buses');
    };
    

    function findNearestStationWithTrains(templeObj, requestedCode = '', dateIso = null, ignoreDate = false) {
      const toCode = (typeof resolveDestStationCodeForApi === 'function' ? resolveDestStationCodeForApi(templeObj) : (templeObj?.corridor || 'TPTY')) || 'TPTY';
      const corrList = (typeof CORRIDOR_TRAINS !== 'undefined' && CORRIDOR_TRAINS[toCode]) ? CORRIDOR_TRAINS[toCode] : [];
      const uLat = typeof userOrigin?.lat === 'number' ? userOrigin.lat : 17.5125;
      const uLon = typeof userOrigin?.lon === 'number' ? userOrigin.lon : 78.5110;

      const candidateCodes = [];
      const seen = new Set();
      const addCode = (c) => {
        const up = String(c || '').trim().toUpperCase();
        if (up && !seen.has(up)) { seen.add(up); candidateCodes.push(up); }
      };

      // Collect station codes that actually have train entries on this corridor
      corrList.forEach(tr => {
        String(tr?.origin || '').split(/[\/,]/).forEach(part => {
          const m = part.trim().match(/\b([A-Z]{2,5})\b/);
          if (m) addCode(m[1]);
        });
      });
      if (typeof MAJOR_SERVICE_HUBS !== 'undefined' && Array.isArray(MAJOR_SERVICE_HUBS)) {
        const sortedHubs = [...MAJOR_SERVICE_HUBS].sort((a, b) =>
          _distBetweenLatLon(uLat, uLon, a.lat, a.lon) - _distBetweenLatLon(uLat, uLon, b.lat, b.lon)
        );
        sortedHubs.forEach(h => addCode(h.code));
      }
      addCode('SC');

      const dIso = dateIso || (typeof getJourneyDateIsoForTrains === 'function' ? getJourneyDateIsoForTrains() : '');
      for (const code of candidateCodes) {
        const matching = corrList.filter(tr => {
          const orig = String(tr?.origin || '').toUpperCase();
          if (!orig.includes(code)) return false;
          if (ignoreDate || !dIso) return true;
          return filterTrainsBySelectedDate([tr], dIso).length > 0;
        });
        if (matching.length > 0) {
          const hubMeta = (typeof MAJOR_SERVICE_HUBS !== 'undefined' ? MAJOR_SERVICE_HUBS.find(h => h.code === code) : null);
          const distKm = hubMeta ? Math.round(_distBetweenLatLon(uLat, uLon, hubMeta.lat, hubMeta.lon) * 10) / 10 : null;
          return {
            code,
            name: hubMeta ? hubMeta.name : `${code} Station`,
            distKm,
            trains: sortTrainsChronologically(matching),
            jumped: Boolean(requestedCode && String(requestedCode).toUpperCase() !== code)
          };
        }
      }

      return {
        code: 'SC',
        name: 'Secunderabad Jn (SC)',
        distKm: null,
        trains: sortTrainsChronologically(corrList),
        jumped: Boolean(requestedCode && String(requestedCode).toUpperCase() !== 'SC')
      };
    }

    function getTrainsForTempleSync(t, terminalFilter) {
      const hub = getActiveOriginStationHub();
      const fromCodes = resolveOriginStationCodesForApi(hub);
      const toCode = resolveDestStationCodeForApi(t);
      const dateIso = getJourneyDateIsoForTrains();
      const cacheKey = `${fromCodes.join(',')}->${toCode}@${dateIso}`;

      if (dynamicTrainsCache.has(cacheKey)) {
        const cachedLive = filterTrainsBySelectedDate(dynamicTrainsCache.get(cacheKey), dateIso);
        if (terminalFilter && terminalFilter !== 'ALL') {
          const matched = cachedLive.filter(tr => tr.origin && tr.origin.includes(terminalFilter));
          return matched.length ? matched : cachedLive;
        }
        return cachedLive;
      }

      if ((window.PANCHTATTVA_TRAINS_API_ENDPOINT || '').trim() && typeof navigator !== 'undefined' && navigator.onLine !== false) {
        fetchDynamicTrainsBetweenStations(fromCodes, toCode, dateIso).then((liveList) => {
          if (liveList && liveList.length) {
            if (typeof renderTemples === 'function') renderTemples();
            const modal = document.getElementById('templeModal');
            if (modal && !modal.classList.contains('hidden') && modal.dataset.activeTempleId === t.id && modal.dataset.activeFocus === 'trains') {
              window.openTempleModal(t.id, 'trains');
            }
          }
        }).catch(() => {});
      }

      return getFallbackCorridorTrains(t, terminalFilter);
    }

    
    window._panchtattvaShowAllTrainDays = false;
    function getTrainsForTempleIgnoreDate(t, terminalFilter) {
      const hub = getActiveOriginStationHub();
      const stationCodes = hub.stations.map(s => s.code);
      let list = null;
      for (const stCode of stationCodes) {
        if (REAL_ROUTE_TRAINS[stCode] && REAL_ROUTE_TRAINS[stCode][t.corridor]) {
          list = REAL_ROUTE_TRAINS[stCode][t.corridor];
          break;
        }
        if (CITY_CORRIDOR_TRAINS[stCode] && CITY_CORRIDOR_TRAINS[stCode][t.corridor]) {
          list = CITY_CORRIDOR_TRAINS[stCode][t.corridor];
          break;
        }
      }
      if (!list && hub.isHyd && CORRIDOR_TRAINS[t.corridor]) {
        list = CORRIDOR_TRAINS[t.corridor];
      }
      if (!list) {
        list = buildRichCorridorTrains(t, hub);
      }
      const sorted = sortTrainsChronologically(list);
      if (!terminalFilter || terminalFilter === 'ALL') return sorted;
      const matched = sorted.filter(tr => tr.origin && tr.origin.includes(terminalFilter));
      if (matched.length) return sortTrainsChronologically(matched);
      const nearestAvail = findNearestStationWithTrains(t, terminalFilter, null, true);
      if (nearestAvail && nearestAvail.trains && nearestAvail.trains.length) {
        window._ptLastAutoJumpedStation = { from: terminalFilter, to: nearestAvail.code, name: nearestAvail.name, distKm: nearestAvail.distKm };
        return nearestAvail.trains.map(tr => ({ ...tr, _jumpedFrom: terminalFilter, _effectiveStation: nearestAvail.code }));
      }
      return sorted;
    }

    window.onModalTrainDateChange = (newIso, templeId) => {
      if (!newIso) return;
      const dpEl = document.getElementById('datePicker');
      if (dpEl) dpEl.value = newIso;
      if (typeof selectedDate !== 'undefined') {
        selectedDate = new Date(newIso + 'T12:00:00');
      }
      if (typeof renderAll === 'function') renderAll();
      if (typeof renderTemples === 'function') renderTemples();
      if (templeId) window.openTempleModal(templeId, 'trains');
    };

    window.toggleShowAllTrainDays = (templeId) => {
      window._panchtattvaShowAllTrainDays = !window._panchtattvaShowAllTrainDays;
      if (templeId) window.openTempleModal(templeId, 'trains');
    };

    
    // --- DIRECT CONFIRMTKT REDIRECT WITH BOARDING POINTS FOR SELECTED LOCATION ---
    const EXTRA_CITY_STATIONS = {
      'karimnagar': [
        { code: 'KRMR', name: 'Karimnagar (KRMR)' },
        { code: 'PDPL', name: 'Peddapalli Jn (PDPL)' },
        { code: 'JMKT', name: 'Jammikunta (JMKT)' },
        { code: 'WL', name: 'Warangal (WL) / Kazipet (KZJ)' }
      ],
      'warangal': [
        { code: 'WL', name: 'Warangal (WL)' },
        { code: 'KZJ', name: 'Kazipet Jn (KZJ)' },
        { code: 'KRMR', name: 'Karimnagar (KRMR)' }
      ],
      'nizamabad': [
        { code: 'NZB', name: 'Nizamabad Jn (NZB)' },
        { code: 'BSX', name: 'Basar (BSX)' },
        { code: 'KMC', name: 'Kamareddy (KMC)' }
      ],
      'vijayawada': [
        { code: 'BZA', name: 'Vijayawada Jn (BZA)' },
        { code: 'GNT', name: 'Guntur Jn (GNT)' },
        { code: 'EE', name: 'Eluru (EE)' }
      ],
      'visakhapatnam': [
        { code: 'VSKP', name: 'Visakhapatnam Jn (VSKP)' },
        { code: 'VZM', name: 'Vizianagaram Jn (VZM)' },
        { code: 'RJY', name: 'Rajahmundry (RJY)' }
      ],
      'tirupati': [
        { code: 'TPTY', name: 'Tirupati Main (TPTY)' },
        { code: 'RU', name: 'Renigunta Jn (RU)' },
        { code: 'KHT', name: 'Srikalahasti (KHT)' }
      ],
      'bengaluru': [
        { code: 'SBC', name: 'KSR Bengaluru City (SBC)' },
        { code: 'YPR', name: 'Yesvantpur Jn (YPR)' },
        { code: 'SMVB', name: 'SMVT Bengaluru (SMVB)' }
      ],
      'chennai': [
        { code: 'MAS', name: 'MGR Chennai Central (MAS)' },
        { code: 'MS', name: 'Chennai Egmore (MS)' },
        { code: 'TBM', name: 'Tambaram (TBM)' }
      ],
      'secunderabad': [
        { code: 'SC', name: 'Secunderabad Jn (SC)' },
        { code: 'HYB', name: 'Hyderabad Deccan (HYB)' },
        { code: 'KCG', name: 'Kacheguda (KCG)' },
        { code: 'CHZ', name: 'Charlapalli Terminal (CHZ)' }
      ]
    };

    
    const MAJOR_SERVICE_HUBS = [
      { code: 'SC',   name: 'Secunderabad Jn (SC)', lat: 17.4344, lon: 78.5013 },
      { code: 'HYB',  name: 'Hyderabad Deccan (HYB)', lat: 17.3924, lon: 78.4682 },
      { code: 'KCG',  name: 'Kacheguda (KCG)', lat: 17.3886, lon: 78.4969 },
      { code: 'CHZ',  name: 'Charlapalli Terminal (CHZ)', lat: 17.4565, lon: 78.6020 },
      { code: 'LPI',  name: 'Lingampalli (LPI)', lat: 17.4820, lon: 78.3204 },
      { code: 'BZA',  name: 'Vijayawada Jn (BZA)', lat: 16.5186, lon: 80.6199 },
      { code: 'KZJ',  name: 'Kazipet Jn (KZJ)', lat: 17.9682, lon: 79.5245 },
      { code: 'WL',   name: 'Warangal (WL)', lat: 17.9689, lon: 79.5941 },
      { code: 'KRMR', name: 'Karimnagar (KRMR)', lat: 18.4386, lon: 79.1288 },
      { code: 'NZB',  name: 'Nizamabad Jn (NZB)', lat: 18.6725, lon: 78.0941 },
      { code: 'KRNT', name: 'Kurnool City (KRNT)', lat: 15.8281, lon: 78.0373 },
      { code: 'TPTY', name: 'Tirupati (TPTY)', lat: 13.6288, lon: 79.4192 },
      { code: 'VSKP', name: 'Visakhapatnam (VSKP)', lat: 17.7210, lon: 83.2905 },
      { code: 'MAS',  name: 'MGR Chennai Central (MAS)', lat: 13.0827, lon: 80.2707 },
      { code: 'MDU',  name: 'Madurai Jn (MDU)', lat: 9.9252, lon: 78.1198 },
      { code: 'SBC',  name: 'KSR Bengaluru (SBC)', lat: 12.9716, lon: 77.5946 }
    ];

    if (window._ptGpsNearestStation && window._ptGpsNearestStation.code === 'BOL') { window._ptGpsNearestStation = null; }
    window._ptGpsNearestStation = window._ptGpsNearestStation || null;

    function _distBetweenLatLon(lat1, lon1, lat2, lon2) {
      return (typeof haversineKm === 'function')
        ? haversineKm(lat1, lon1, lat2, lon2)
        : Math.hypot((lat1 - lat2) * 111, (lon1 - lon2) * 105);
    }

    const KNOWN_STATION_CODES = {
      'bolarum': 'BMO',
      'bolarum bazar': 'BMO',
      'secunderabad': 'SC',
      'secunderabad jn': 'SC',
      'hyderabad': 'HYB',
      'hyderabad deccan': 'HYB',
      'kacheguda': 'KCG',
      'charlapalli': 'CHZ',
      'lingampalli': 'LPI',
      'medchal': 'MED',
      'kazipet': 'KZJ',
      'warangal': 'WL',
      'karimnagar': 'KRMR',
      'nizamabad': 'NZB',
      'basar': 'BSX',
      'miryalaguda': 'MRGA',
      'nalgonda': 'NLDA',
      'khammam': 'KMT',
      'bhadrachalam road': 'BDCR',
      'gadwal': 'GWD',
      'mahbubnagar': 'MBNR',
      'jadcherla': 'JCL',
      'tandur': 'TDU',
      'vikarabad': 'VKB',
      'vijayawada': 'BZA',
      'guntur': 'GNT',
      'tenali': 'TEL',
      'tirupati': 'TPTY',
      'tirupati main': 'TPTY',
      'renigunta': 'RU',
      'srikalahasti': 'KHT',
      'nellore': 'NLR',
      'ongole': 'OGL',
      'markapur road': 'MRK',
      'kurnool city': 'KRNT',
      'nandyal': 'NDL',
      'dhone': 'DHNE',
      'anantapur': 'ATP',
      'dharmavaram': 'DMM',
      'sri sathya sai prashanthi nilayam': 'SSPN',
      'kadapa': 'HX',
      'rajahmundry': 'RJY',
      'kakinada port': 'COA',
      'kakinada town': 'CCT',
      'eluru': 'EE',
      'bhimavaram town': 'BVRT',
      'visakhapatnam': 'VSKP',
      'simhachalam': 'SCMN',
      'vizianagaram': 'VZM',
      'srikakulam road': 'CHE',
      'palasa': 'PSA',
      'bengaluru': 'SBC',
      'ksr bengaluru': 'SBC',
      'bengaluru cant': 'BNC',
      'yesvantpur': 'YPR',
      'smvt bengaluru': 'SMVB',
      'mysuru': 'MYS',
      'hubballi': 'UBL',
      'belagavi': 'BGM',
      'mangaluru central': 'MAQ',
      'mangaluru jn': 'MAJN',
      'udupi': 'UD',
      'chennai central': 'MAS',
      'mgr chennai central': 'MAS',
      'chennai egmore': 'MS',
      'tambaram': 'TBM',
      'madurai': 'MDU',
      'rameswaram': 'RMM',
      'srirangam': 'SRGM',
      'tiruchirappalli': 'TPJ',
      'thanjavur': 'TJ',
      'kumbakonam': 'KMU',
      'tiruvannamalai': 'TNM',
      'chidambaram': 'CDM',
      'coimbatore': 'CBE',
      'kanyakumari': 'CAPE',
      'ernakulam town': 'ERN',
      'ernakulam jn': 'ERS',
      'thrissur': 'TCR',
      'guruvayur': 'GUV',
      'thiruvananthapuram central': 'TVC',
      'kottayam': 'KTYM',
      'mumbai central': 'MMCT',
      'chhatrapati shivaji maharaj terminus': 'CSMT',
      'lokmanya tilak terminus': 'LTT',
      'pune': 'PUNE',
      'hadapsar': 'HDP',
      'sainagar shirdi': 'SNSI',
      'nagpur': 'NGP',
      'nanded': 'NED',
      'puri': 'PURI',
      'bhubaneswar': 'BBS',
      'varanasi': 'BSB',
      'ayodhya cant': 'AYC',
      'prayagraj': 'PRYJ',
      'new delhi': 'NDLS',
      'hazrat nizamuddin': 'NZM',
      'ahmedabad': 'ADI',
      'jaipur': 'JP',
      'howrah': 'HWH',
      'kolkata': 'KOAA'
    };
    KNOWN_STATION_CODES['begumpet'] = 'BMO';

    function _makeStationCodeFromName(name) {
      const norm = String(name || '').toLowerCase().replace(/\b(railway|station|junction|jn|cantonment)\b/g, ' ').replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (KNOWN_STATION_CODES[norm]) return KNOWN_STATION_CODES[norm];
      const words = String(name || '').replace(/[^A-Za-z\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (!words.length) return 'STN';
      if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
      return (words[0][0] + words[1].slice(0, 2)).toUpperCase();
    }

    async function fetchLiveNearestRailwayStationFromGps(lat, lon) {
      if (typeof lat !== 'number' || typeof lon !== 'number' || Number.isNaN(lat) || Number.isNaN(lon)) return null;
      const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
      if (window._ptGpsNearestStation && window._ptGpsNearestStation._key === cacheKey) {
        return window._ptGpsNearestStation;
      }
      try {
        // Query OpenStreetMap Overpass for actual railway stations near GPS pin (within 15 km)
        const q = `[out:json][timeout:6];(node["railway"="station"](around:15000,${lat},${lon});way["railway"="station"](around:15000,${lat},${lon}););out center 15;`;
        const resp = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: 'data=' + encodeURIComponent(q)
        });
        if (resp.ok) {
          const data = await resp.json();
          let best = null;
          let bestDist = Infinity;
          for (const el of (data.elements || [])) {
            const tags = el.tags || {};
            const stName = (tags['name:en'] || tags.name || '').trim();
            if (!stName) continue;
            const sLat = el.lat ?? el.center?.lat;
            const sLon = el.lon ?? el.center?.lon;
            if (typeof sLat !== 'number' || typeof sLon !== 'number') continue;
            const d = _distBetweenLatLon(lat, lon, sLat, sLon);
            if (d < bestDist) {
              bestDist = d;
              const code = (tags['ref'] || tags['railway:ref'] || _makeStationCodeFromName(stName)).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'STN';
              best = {
                _key: cacheKey,
                code,
                name: stName.toLowerCase().includes('station') || stName.toLowerCase().includes('jn') ? `${stName} (${code})` : `${stName} Station (${code})`,
                rawName: stName,
                lat: sLat,
                lon: sLon,
                distKm: Math.round(d * 10) / 10,
                isLocalOnly: true
              };
            }
          }
          // If user origin or selected terminal is Bolarum, prefer Bolarum (BMO) as the primary station
          const originStr = `${userOrigin?.name || ''} ${document.getElementById('originLabel')?.textContent || ''}`.toLowerCase();
          if (originStr.includes('bolarum')) {
            const bmoDist = Math.round(_distBetweenLatLon(lat, lon, 17.5435, 78.5155) * 10) / 10;
            best = {
              _key: cacheKey,
              code: 'BMO',
              name: 'Bolarum (BMO)',
              rawName: 'Bolarum',
              lat: 17.5435,
              lon: 78.5155,
              distKm: bmoDist,
              isLocalOnly: false
            };
          }
          if (best) {
            window._ptGpsNearestStation = best;
            if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
            if (typeof renderTemples === 'function') renderTemples();
            return best;
          }
        }
      } catch (e) {}

      // Secondary Nominatim search for nearby railway station if Overpass is unreachable
      try {
        const nResp = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(`railway station near ${lat},${lon}`)}`, {
          headers: { 'Accept': 'application/json' }
        });
        if (nResp.ok) {
          const arr = await nResp.json();
          let best = null;
          let bestDist = Infinity;
          for (const item of (arr || [])) {
            const sLat = parseFloat(item.lat), sLon = parseFloat(item.lon);
            if (Number.isNaN(sLat) || Number.isNaN(sLon)) continue;
            const d = _distBetweenLatLon(lat, lon, sLat, sLon);
            if (d < bestDist) {
              bestDist = d;
              const stName = (item.name || (item.display_name || '').split(',')[0] || 'Nearest Railway Station').trim();
              const code = _makeStationCodeFromName(stName);
              best = {
                _key: cacheKey,
                code,
                name: `${stName} (${code})`,
                rawName: stName,
                lat: sLat,
                lon: sLon,
                distKm: Math.round(d * 10) / 10,
                isLocalOnly: true
              };
            }
          }
          if (best) {
            window._ptGpsNearestStation = best;
            if (typeof updateOriginTerminalsDropdown === 'function') updateOriginTerminalsDropdown();
            if (typeof renderTemples === 'function') renderTemples();
            return best;
          }
        }
      } catch (e) {}
      return null;
    }

    function getNearestMajorServiceHub(lat, lon, availStations = []) {
      let best = MAJOR_SERVICE_HUBS[0];
      let bestDist = Infinity;
      for (const hub of MAJOR_SERVICE_HUBS) {
        if (availStations.length && !availStations.includes(hub.code)) continue;
        const d = _distBetweenLatLon(lat, lon, hub.lat, hub.lon);
        if (d < bestDist) {
          bestDist = d;
          best = hub;
        }
      }
      return { ...best, distKm: Math.round(bestDist * 10) / 10 };
    }

    function getNearestRailwayStationInfo(lat, lon) {
      if (typeof lat !== 'number' || typeof lon !== 'number' || Number.isNaN(lat) || Number.isNaN(lon)) {
        return { code: 'SC', name: 'Secunderabad Jn (SC)', distKm: 0, isLocalOnly: false };
      }
      const originStr = `${userOrigin?.name || ''} ${document.getElementById('originLabel')?.textContent || ''}`.toLowerCase();
      if (originStr.includes('bolarum')) {
        const bmoDist = Math.round(_distBetweenLatLon(lat, lon, 17.5435, 78.5155) * 10) / 10;
        return { code: 'BMO', name: 'Bolarum (BMO)', rawName: 'Bolarum', lat: 17.5435, lon: 78.5155, distKm: bmoDist, isLocalOnly: false };
      }
      const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
      if (window._ptGpsNearestStation && window._ptGpsNearestStation._key === cacheKey) {
        const st = window._ptGpsNearestStation;
        const d = Math.round(_distBetweenLatLon(lat, lon, st.lat, st.lon) * 10) / 10;
        return { ...st, distKm: d };
      }
      // Trigger async live GPS station lookup and return closest known hub immediately
      fetchLiveNearestRailwayStationFromGps(lat, lon);
      return { ...getNearestMajorServiceHub(lat, lon), isLocalOnly: false };
    }

    function getAvailableTrainStationsForTemple(t) {
      const codes = new Set();
      const corrList = (typeof CORRIDOR_TRAINS !== 'undefined' && t?.corridor && CORRIDOR_TRAINS[t.corridor]) ? CORRIDOR_TRAINS[t.corridor] : [];
      corrList.forEach(tr => {
        String(tr.origin || '').split(/[\/,]/).forEach(part => {
          const m = part.trim().match(/\b([A-Z]{2,5})\b/);
          if (m) codes.add(m[1]);
        });
      });
      return Array.from(codes);
    }

    function getBoardingPointsForOrigin(templeObj = null) {
      const originName = (userOrigin?.name || '').trim();
      const hasCoords = typeof userOrigin?.lat === 'number' && typeof userOrigin?.lon === 'number';
      const nearestSt = hasCoords ? getNearestRailwayStationInfo(userOrigin.lat, userOrigin.lon) : null;
      const availStations = templeObj ? getAvailableTrainStationsForTemple(templeObj) : [];
      const majorHub = hasCoords
        ? getNearestMajorServiceHub(userOrigin.lat, userOrigin.lon, availStations)
        : { code: 'SC', name: 'Secunderabad Jn (SC)', distKm: 0 };

      const list = [];
      if (nearestSt && nearestSt.code) {
        const hasDirect = !availStations.length || availStations.includes(nearestSt.code);
        const suffix = hasDirect
          ? `Nearest • ~${nearestSt.distKm} km`
          : `Nearest • ~${nearestSt.distKm} km (No direct trains — use ${majorHub.name})`;
        list.push({
          code: nearestSt.code,
          name: `${nearestSt.name} (${suffix})`
        });
      }
      if (!list.some(item => item.code === majorHub.code)) {
        list.push({
          code: majorHub.code,
          name: `${majorHub.name} (Nearest Service Hub • ~${majorHub.distKm} km)`
        });
      }
      return list;
    }

    if (false) function _unusedLegacyBoarding() {
      const originName = (userOrigin?.name || '').trim();
      const lower = originName.toLowerCase();

      // Match exact/known city boarding list first (never fall back to SC unless origin is Hyderabad/Secunderabad)
      for (const [k, stList] of Object.entries(EXTRA_CITY_STATIONS)) {
        if (lower.includes(k)) {
          return stList;
        }
      }

      // Check CITY_STATION_HUBS by name match
      if (typeof CITY_STATION_HUBS !== 'undefined' && Array.isArray(CITY_STATION_HUBS)) {
        for (const hub of CITY_STATION_HUBS) {
          const keys = (hub.key || '').split('|').map(s => s.trim().toLowerCase()).filter(Boolean);
          if (keys.some(k => lower.includes(k)) && Array.isArray(hub.stations) && hub.stations.length) {
            return hub.stations.map(s => ({ code: s.code, name: `${s.name} (${s.code})` }));
          }
        }
      }

      // Dynamic city code for any custom or GPS city
      const words = originName.replace(/[^A-Za-z\s]/g, '').trim().split(/\s+/).filter(Boolean);
      const dynCode = words.length > 1
        ? (words[0][0] + words[1][0] + (words[1][1] || 'X')).toUpperCase()
        : ((originName.replace(/[^A-Za-z]/g, '').slice(0, 3) || 'SRC').toUpperCase());

      return [
        { code: dynCode, name: `${originName || 'Selected City'} Jn (${dynCode})` },
        { code: 'SC', name: 'Secunderabad Jn (SC — Connecting)' }
      ];
    }

    function resolveServiceStationCodeForConfirmTkt(code, templeObj = null) {
      const clean = String(code || '').trim().toUpperCase();
      if (clean && clean !== 'ALL') return clean;
      const hasCoords = typeof userOrigin?.lat === 'number' && typeof userOrigin?.lon === 'number';
      if (hasCoords) {
        const near = getNearestRailwayStationInfo(userOrigin.lat, userOrigin.lon);
        if (near && near.code) return near.code;
      }
      return 'SC';
    }

    function buildConfirmTktUrl(fromCode, toCode, dateIso, templeObj = null) {
      const effectiveFrom = resolveServiceStationCodeForConfirmTkt(fromCode, templeObj);
      const parts = (dateIso || '').split('-');
      const ddmmyyyy = parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : '05-12-2026';
      return `https://www.confirmtkt.com/rbooking/trains/from/${encodeURIComponent(effectiveFrom)}/to/${encodeURIComponent(toCode)}/${encodeURIComponent(ddmmyyyy)}`;
    }

    function buildConfirmTktSearchContext(t, overrideFrom = '') {
      const points = getBoardingPointsForOrigin(t);
      const toCode = (typeof resolveDestStationCodeForApi === 'function' ? resolveDestStationCodeForApi(t) : (t?.corridor || 'TPTY')) || 'TPTY';
      const nonSamePoint = points.find(p => p.code !== toCode);
      const preferredDefault = nonSamePoint?.code || points[0]?.code || 'SC';
      const fromCode = overrideFrom || window._panchtattvaSelectedBoarding?.[t?.id] || preferredDefault;
      const dateIso = (typeof getJourneyDateIsoForTrains === 'function' ? getJourneyDateIsoForTrains() : (document.getElementById('datePicker')?.value || '2026-12-05'));
      const url = buildConfirmTktUrl(fromCode, toCode, dateIso, t);
      const destStationName = (typeof getDestStationDisplayName === 'function' ? getDestStationDisplayName(t) : (t?.city || t?.name || toCode));
      return {
        points,
        fromCode,
        toCode,
        dateIso,
        url,
        destLabel: `${t?.name || ''} — ${destStationName} (${toCode})`
      };
    }

    window.onBoardingPointChange = (templeId, fromCode, dateIso) => {
      window._panchtattvaSelectedBoarding = window._panchtattvaSelectedBoarding || {};
      window._panchtattvaSelectedBoarding[templeId] = fromCode;
      const t = (BASE_TEMPLES || []).find(item => item.id === templeId);
      if (!t) return;
      const ctx = buildConfirmTktSearchContext(t, fromCode);
      if (dateIso) ctx.url = buildConfirmTktUrl(fromCode, ctx.toCode, dateIso);
      const previewEl = document.getElementById('confirmTktUrlPreview');
      if (previewEl) previewEl.textContent = ctx.url;
      const linkEl = document.getElementById('confirmTktGoBtn');
      if (linkEl) linkEl.href = ctx.url;
    };

    window.redirectToConfirmTktForTemple = (templeId, event) => {
      if (event) event.stopPropagation();
      const t = (BASE_TEMPLES || []).find(item => item.id === templeId);
      if (!t) {
        window.open('https://www.confirmtkt.com/rbooking/trains/from/SC/to/TPTY/04-12-2026', '_blank', 'noopener');
        return;
      }
      const dateInputVal = document.getElementById('modalTrainDateInput')?.value;
      const ctx = buildConfirmTktSearchContext(t);
      const finalUrl = dateInputVal ? buildConfirmTktUrl(ctx.fromCode, ctx.toCode, dateInputVal) : ctx.url;
      window.open(finalUrl, '_blank', 'noopener');
    };

    function getTrainsForTemple(t, terminalFilter) {
      return getTrainsForTempleSync(t, terminalFilter);
    }





    const STATE_I18N = {
      'Telangana': { te: 'తెలంగాణ', hi: 'तेलंगाना' },
      'Andhra Pradesh': { te: 'ఆంధ్రప్రదేశ్', hi: 'आंध्र प्रदेश' },
      'Tamil Nadu': { te: 'తమిళనాడు', hi: 'तमिलनाडु' },
      'Kerala': { te: 'కేరళ', hi: 'केरल' },
      'Karnataka': { te: 'కర్ణాటక', hi: 'कर्नाटक' },
      'Maharashtra': { te: 'మహారాష్ట్ర', hi: 'महाराष्ट्र' },
      'Odisha': { te: 'ఒడిశా', hi: 'ओडिशा' },
      'Uttar Pradesh': { te: 'ఉత్తరప్రదేశ్', hi: 'उत्तर प्रदेश' },
      'Uttarakhand': { te: 'ఉత్తరాఖండ్', hi: 'उत्तराखंड' },
      'Gujarat': { te: 'గుజరాత్', hi: 'गुजरात' },
      'Rajasthan': { te: 'రాజస్థాన్', hi: 'राजस्थान' },
      'Madhya Pradesh': { te: 'మధ్యప్రదేశ్', hi: 'मध्य प्रदेश' },
      'West Bengal': { te: 'పశ్చిమ బెంగాల్', hi: 'पश्चिम बंगाल' }
    };

    const DISTRICT_I18N = {
      'Hyderabad': { te: 'హైదరాబాద్', hi: 'हैदराबाद' },
      'Medchal-Malkajgiri': { te: 'మేడ్చల్-మల్కాజిగిరి', hi: 'मेड़चल-मल्काजगिरि' },
      'Rangareddy': { te: 'రంగారెడ్డి', hi: 'रंगारेड्डी' },
      'Tirupati': { te: 'తిరుపతి', hi: 'तिरुपति' },
      'Nandyal': { te: 'నంద్యాల', hi: 'नंद्याल' },
      'Vijayawada': { te: 'విజయవాడ', hi: 'विजयवाड़ा' },
      'Visakhapatnam': { te: 'విశాఖపట్నం', hi: 'विशाखापत्तनम' },
      'Kakinada': { te: 'కాకినాడ', hi: 'काकीनाडा' },
      'Guntur': { te: 'గుంటూరు', hi: 'गुंटूर' },
      'Nellore': { te: 'నెల్లూరు', hi: 'नेल्लोर' },
      'Warangal': { te: 'వరంగల్', hi: 'वारंगल' },
      'Hanamkonda': { te: 'హన్మకొండ', hi: 'हनमकोंडा' },
      'Bengaluru': { te: 'బెంగళూరు', hi: 'बेंगलुरु' },
      'Chennai': { te: 'చెన్నై', hi: 'चेन्नई' },
      'Madurai': { te: 'మదురై', hi: 'मदुरै' },
      'Mysuru': { te: 'మైసూరు', hi: 'मैसूरु' }
    };

    function localizeGeoLabel(val, dict) {
      if (!val) return '';
      if (currentLang === 'en') return val;
      if (dict && dict[val] && dict[val][currentLang]) return dict[val][currentLang];
      return localizePlaceName(val);
    }

    function getLocalizedTemple(t) {
      const stLoc = localizeGeoLabel(t.state, STATE_I18N);
      const distLoc = localizeGeoLabel(t.district, DISTRICT_I18N);
      const mandLoc = localizePlaceName(t.mandal || '');
      const locLine = [mandLoc ? (currentLang === 'te' ? mandLoc + ' మండలం' : false ? mandLoc + ' मंडल' : mandLoc + ' Mandal') : '', `${distLoc}, ${stLoc}`].filter(Boolean).join(' • ');

      if (currentLang === 'te') {
        const cleanTeName = pureScriptText(t.teluguName || t.name, '', '');
        return {
          displayName: cleanTeName || t.teluguName || t.name || 'Sacred Temple',
          deity: t.deity || 'Sacred Shrine',
          district: distLoc || t.district || '',
          subName: '',
          stateBadge: stLoc,
          locLine,
          bestTime: 'అక్టోబర్ నుండి మార్చి వరకు (దర్శనానికి అత్యంత అనుకూలం)',
          historyShort: (Array.isArray(t.teluguHistoryParagraphs) && t.teluguHistoryParagraphs.length)
            ? t.teluguHistoryParagraphs[0]
            : `స్థల పురాణం & విశేషాలు: ${stLoc} రాష్ట్రంలోని ${distLoc} జిల్లాలో కొలువైన ${cleanTeName || t.teluguName || ''} ఆలయం ఎంతో ప్రాచీనమైన పుణ్యక్షేత్రం.`,
          historyParagraphs: (Array.isArray(t.teluguHistoryParagraphs) && t.teluguHistoryParagraphs.length)
            ? t.teluguHistoryParagraphs
            : [
                `స్థల పురాణం & ఆవిర్భావం: ${stLoc} రాష్ట్రంలోని ${distLoc} జిల్లాలో కొలువైన ${cleanTeName || t.teluguName || ''} పవిత్ర క్షేత్రం ఇది.`,
                `నిత్య పూజలు & ఉత్సవాలు: ప్రతిరోజూ సుప్రభాతం, అభిషేకం, అర్చన, నైవేద్య సేవలు ఆగమ సంప్రదాయాల ప్రకారం జరుగుతాయి.`
              ]
        };
      }
      if (false) {
        const cleanHiName = pureScriptText(t.teluguName || t.name, '', '');
        return {
          displayName: cleanHiName || t.name,
          subName: '',
          stateBadge: stLoc,
          locLine,
          bestTime: 'अक्टूबर से मार्च तक (दर्शन के लिए उत्तम समय)',
          historyShort: `स्थल पुराण एवं विशेषताएं: ${stLoc} राज्य के ${distLoc} जिले में स्थित पावन मंदिर। आगम परंपरा के अनुसार नित्य पूजा व उत्सव संपन्न होते हैं।`,
          historyParagraphs: [
            `स्थल पुराण एवं महत्व: ${stLoc} राज्य के ${distLoc} जिले में स्थित यह पवित्र तीर्थस्थल श्रद्धालुओं को आशीर्वाद प्रदान करता है।`,
            `स्थापत्य एवं इतिहास: प्राचीन राजवंशों व भक्तों द्वारा निर्मित मंडप, गोपुरम व कुंड भारतीय मंदिर स्थापत्य की समृद्ध परंपरा को दर्शाते हैं।`,
            `नित्य सेवाएं: प्रतिदिन सुप्रभात, अभिषेक, अर्चना व नैवेद्य सेवाएं की जाती हैं।`
          ]
        };
      }
      return {
        displayName: t.name,
        subName: t.teluguName || '',
        stateBadge: t.state,
        locLine: `${t.mandal ? t.mandal + " Mandal • " : ""}${t.district}, ${t.state}`,
        bestTime: t.bestTimeToVisit || 'October to March',
        historyShort: t.historyParagraphs ? t.historyParagraphs[0] : t.history,
        historyParagraphs: t.historyParagraphs || [t.history]
      };
    }


    function getLocalCityTransportInfo(t, distKm) {
      const cityLabel = localizePlaceName(userOrigin.name.split('/')[0].trim());
      const distLoc = localizeGeoLabel(t.district, DISTRICT_I18N);
      if (currentLang === 'te') {
        return {
          metro: `${cityLabel} మెట్రో / సమీప స్టేషన్ + ఫీడర్ ఆటో (${distKm} కి.మీ దూరం)`,
          mmts: `${cityLabel} సబర్బన్ రైలు & రింగ్ రోడ్ కనెక్టివిటీ`,
          cityBus: `${cityLabel} సిటీ బస్సులు నేరుగా ${distLoc} ఆలయ మార్గంలో లభిస్తాయి`,
          autoCab: `ఆటో, క్యాబ్, బైక్ టాక్సీ (~${distKm} కి.మీ, 15–40 నిమిషాల ప్రయాణం)`
        };
      }
      if (false) {
        return {
          metro: `${cityLabel} मेट्रो / निकटतम स्टेशन + फीडर ऑटो (${distKm} किमी दूर)`,
          mmts: `${cityLabel} उपनगरीय रेल व रिंग रोड संपर्क`,
          cityBus: `${cityLabel} सिटी बसें ${distLoc} मंदिर मार्ग पर उपलब्ध`,
          autoCab: `ऑटो, कैब व बाइक टैक्सी (~${distKm} किमी, 15–40 मिनट)`
        };
      }
      if (t.cityTransit) return t.cityTransit;
      return {
        metro: `${cityLabel} Metro / Rapid Transit nearest station + feeder auto (${distKm} km from your location)`,
        mmts: `${cityLabel} Suburban / Local Rail & Ring Road connectivity`,
        cityBus: `${cityLabel} Municipal / City Express Bus routes directly to ${t.district} temple stop`,
        autoCab: `Local Auto-rickshaw, Ola, Uber & Rapido Bike-Taxi (~${distKm} km, 15–40 mins drive)`
      };
    }


    // =========================================================================
    // LIVE TEMPERATURE ENGINE (TEMPLES & SELECTED LOCATIONS)
    // =========================================================================
    const liveTempCache = {};
    const originLiveTemp = { temp: null, label: '--°C', live: false };

    function getWeatherBadgeInfo(code) {
      if (code === 0) return { icon: '☀️', text: 'Clear' };
      if ([1, 2].includes(code)) return { icon: '⛅', text: 'Partly Cloudy' };
      if (code === 3) return { icon: '☁️', text: 'Cloudy' };
      if ([45, 48].includes(code)) return { icon: '🌫️', text: 'Mist' };
      if ([51, 53, 55, 61, 63, 80].includes(code)) return { icon: '🌦️', text: 'Light Rain' };
      if ([65, 81, 82, 95, 96, 99].includes(code)) return { icon: '⛈️', text: 'Rain/Storm' };
      return { icon: '🌡️', text: 'Live' };
    }

    function getCoordTempKey(lat, lon) {
      return `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
    }

    function getFallbackTemp(lat, monthIdx) {
      return getDiurnalFallbackTemp(lat, 78.5, 'Asia/Kolkata');
    }

    async function fetchBatchOpenMeteo(points, force = false) {
      if (!points || !points.length) return;
      const now = Date.now();
      const stale = [];
      for (const pt of points) {
        const cached = typeof ptGetCachedWeatherPt === 'function' ? ptGetCachedWeatherPt(pt.lat, pt.lon) : null;
        if (cached) {
          const wInfo = getWeatherBadgeInfo(cached.wCode);
          liveTempCache[pt.key] = { temp: cached.temp, icon: wInfo.icon, cond: wInfo.text, live: true };
          if (!force && (now - (cached.ts || 0)) < PT_WEATHER_TTL_MS) continue;
        }
        stale.push(pt);
      }
      if (!stale.length || (!force && typeof ptGetOpenMeteoCooldownSec === 'function' && ptGetOpenMeteoCooldownSec() > 0)) {
        refreshAllLiveTempBadges();
        return;
      }
      const chunkSize = 15;
      for (let i = 0; i < stale.length; i += chunkSize) {
        if (typeof ptGetOpenMeteoCooldownSec === 'function' && ptGetOpenMeteoCooldownSec() > 0) break;
        const chunk = stale.slice(i, i + chunkSize);
        try {
          const lats = chunk.map(p => Number(p.lat).toFixed(4)).join(',');
          const lons = chunk.map(p => Number(p.lon).toFixed(4)).join(',');
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code&timezone=auto`;
          const res = await fetch(url);
          if (res.status === 429) {
            if (typeof ptSetOpenMeteoCooldown === 'function') ptSetOpenMeteoCooldown();
            break;
          }
          if (!res.ok) continue;
          if (typeof ptClearOpenMeteoCooldown === 'function') ptClearOpenMeteoCooldown();
          const data = await res.json();
          const arr = Array.isArray(data) ? data : [data];
          chunk.forEach((pt, idx) => {
            const cur = arr[idx]?.current;
            if (cur && typeof cur.temperature_2m === 'number') {
              const tVal = Math.round(cur.temperature_2m * 10) / 10;
              const wInfo = getWeatherBadgeInfo(cur.weather_code);
              liveTempCache[pt.key] = {
                temp: tVal,
                icon: wInfo.icon,
                cond: wInfo.text,
                live: true
              };
              if (typeof ptSaveCachedWeatherPt === 'function') ptSaveCachedWeatherPt(pt.lat, pt.lon, tVal, cur.weather_code);
            }
          });
        } catch (e) {}
      }
      refreshAllLiveTempBadges();
    }

    function formatCoordTempBadge(lat, lon) {
      const key = getCoordTempKey(lat, lon);
      const cached = liveTempCache[key];
      if (cached && cached.live) {
        return `${cached.icon} ${cached.temp}°C Live`;
      }
      return `🌡️ ~${getFallbackTemp(lat, new Date().getMonth())}°C`;
    }

    async function fetchOriginLiveTemp() {
      const key = getCoordTempKey(userOrigin.lat, userOrigin.lon);
      await fetchBatchOpenMeteo([{ lat: userOrigin.lat, lon: userOrigin.lon, key }]);
      const cached = liveTempCache[key];
      if (cached && cached.live) {
        originLiveTemp.temp = cached.temp;
        originLiveTemp.live = true;
        originLiveTemp.label = `${cached.icon} ${cached.temp}°C Live (${cached.cond})`;
      } else {
        originLiveTemp.live = false;
        originLiveTemp.label = `🌡️ ~${getFallbackTemp(userOrigin.lat, new Date().getMonth())}°C`;
      }
      refreshAllLiveTempBadges();
    }

    function refreshAllLiveTempBadges() {
      document.querySelectorAll('[data-live-temp-key]').forEach(el => {
        const k = el.getAttribute('data-live-temp-key');
        const lat = parseFloat(el.getAttribute('data-lat') || '17.43');
        const lon = parseFloat(el.getAttribute('data-lon') || '78.50');
        const cached = liveTempCache[k];
        if (cached && cached.live) {
          el.textContent = `${cached.icon} ${cached.temp}°C Live`;
        } else {
          el.textContent = `🌡️ ~${getFallbackTemp(lat, new Date().getMonth())}°C`;
        }
      });
      document.querySelectorAll('.origin-live-temp-badge').forEach(el => {
        const key = getCoordTempKey(userOrigin.lat, userOrigin.lon);
        const cached = liveTempCache[key];
        el.textContent = (cached && cached.live)
          ? `${cached.icon} ${cached.temp}°C Live (${cached.cond})`
          : `🌡️ ~${getFallbackTemp(userOrigin.lat, new Date().getMonth())}°C`;
      });
    }

    function fetchTempsForVisibleTemples(templesList) {
      const tTab = document.getElementById('tab-temples');
      if (!tTab || tTab.classList.contains('hidden')) return;
      const pts = templesList.map(t => ({
        lat: t.lat,
        lon: t.lon,
        key: getCoordTempKey(t.lat, t.lon)
      }));
      const uniquePts = [];
      const seen = new Set();
      for (const p of pts) {
        if (!seen.has(p.key)) {
          seen.add(p.key);
          uniquePts.push(p);
        }
      }
      fetchBatchOpenMeteo(uniquePts);
    }

    const TEMPLE_SEARCH_ALIASES = {
      tirupati: ['tirumala', 'venkateswara', 'balaji', 'govindaraja', 'padmavathi'],
      tirumala: ['tirupati', 'venkateswara', 'balaji'],
      balaji: ['venkateswara', 'tirumala', 'tirupati', 'chilkur'],
      shiva: ['mallikarjuna', 'lingam', 'eswara', 'eshwar', 'mahadeva', 'rudra', 'jyotirlinga', 'srisailam', 'kaleshwaram', 'vemulawada'],
      hanuman: ['anjaneya', 'maruti', 'kondagattu', 'karmanghat', 'kasapuram'],
      anjaneya: ['hanuman', 'maruti', 'kondagattu', 'karmanghat'],
      durga: ['kanaka', 'ammavaru', 'devi', 'bhadrakali', 'mahankali', 'meenakshi', 'kamakshi', 'mookambika'],
      narasimha: ['yadadri', 'simhachalam', 'ahobilam', 'mangalagiri', 'antarvedi', 'dharmapuri'],
      rama: ['bhadrachalam', 'ramachandra', 'ayodhya', 'rameswaram'],
      krishna: ['guruvayur', 'udupi', 'dwarka', 'janmashtami', 'parthasarathy'],
      saraswati: ['basara', 'wargal', 'sringeri'],
      ganesha: ['vinayaka', 'kanipakam', 'siddhivinayak', 'ganapati', 'pillayar'],
      vinayaka: ['ganesha', 'kanipakam', 'siddhivinayak', 'ganapati'],
      vizag: ['visakhapatnam', 'simhachalam'],
      hyd: ['hyderabad', 'secunderabad', 'bolarum', 'birla', 'chilkur', 'ujjaini', 'peddamma', 'karmanghat'],
      secunderabad: ['bolarum', 'alwal', 'ujjaini', 'hyderabad']
    };

    function matchesTempleMinimalQuery(t, rawQuery) {
      if (!rawQuery) return true;
      const hay = [
        t.name, t.teluguName, t.state, t.district, t.mandal, t.deity,
        t.lastMile, ...(t.nearby || [])
      ].filter(Boolean).join(' ').toLowerCase();

      // Tokenize query into minimal words (even 2-char prefixes like "ti", "sr", "ya", "si")
      const tokens = rawQuery.toLowerCase().split(/[\s,.-]+/).filter(Boolean);
      return tokens.every(tok => {
        if (hay.includes(tok)) return true;
        const aliases = TEMPLE_SEARCH_ALIASES[tok];
        if (aliases && aliases.some(a => hay.includes(a))) return true;
        // Prefix match on any word in haystack
        return hay.split(/[\s,().–-]+/).some(word => word.startsWith(tok));
      });
    }

    window.renderTemples = () => {
      const container = document.getElementById('templeListContainer');
      if (!container) return;
      const q = (document.getElementById('templeSearch')?.value || '').trim();
      populateLocationCascades();
      const stateVal = document.getElementById('stateFilter')?.value || 'ALL';
      const distVal = document.getElementById('districtFilter')?.value || 'ALL';
      const mandVal = document.getElementById('mandalFilter')?.value || 'ALL';
      const termVal = document.getElementById('terminalSelect')?.value || 'ALL';

      const filtered = BASE_TEMPLES.filter(t => {
        const starVal = Number(t.rating || 4.5);
        if (starVal <= 1) return false;
        const matchTier = activeTier === 'ALL' || t.tier === activeTier;
        const matchState = stateVal === 'ALL' || t.state === stateVal;
        const matchDist = distVal === 'ALL' || t.district === distVal;
        const matchMand = mandVal === 'ALL' || t.mandal === mandVal;
        const trains = getTrainsForTemple(t, termVal);
        const matchTerm = termVal === 'ALL' || trains.length > 0;
        const matchText = matchesTempleMinimalQuery(t, q);
        return matchTier && matchState && matchDist && matchMand && matchTerm && matchText;
      }).map(t => { const roadKm = estimateTempleRoadKm(userOrigin.lat, userOrigin.lon, t); return { ...t, distKm: roadKm }; })
        .sort((a, b) => a.distKm - b.distKm);
      if (typeof syncRealTimeRoadDistances === 'function' && filtered.length) {
        syncRealTimeRoadDistances(userOrigin.lat, userOrigin.lon, filtered);
      }

      document.getElementById('filteredCountText').textContent = `Showing ${filtered.length} of ${BASE_TEMPLES.length} temples (sorted nearest first)`;
      if (!filtered.length) {
        container.innerHTML = `<div class="glass rounded-2xl p-6 text-center text-xs text-slate-400">No temples match this filter. Try a shorter keyword or reset Mandal/District.</div>`;
        return;
      }

      const within20KmTemples = filtered
        .filter(t => t.distKm <= 25)
        .sort((a, b) => a.distKm - b.distKm);
      const isGpsActive = Boolean(document.getElementById('gpsStatusMsg')?.textContent?.includes('GPS locked'));
      const originBadgeText = isGpsActive
        ? (currentLang === 'te' ? `లైవ్ GPS (${userOrigin.name})` : `Live GPS (${userOrigin.name})`)
        : localizePlaceName(userOrigin.name);

      const localSectionBanner = `
        <div class="glass gold-border rounded-2xl p-4 space-y-3">
          <div class="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 font-bold">
                  📍 ${currentLang === 'te' ? 'మీ నగరంలోని ప్రసిద్ధ ఆలయాలు (25 కి.మీ)' : 'TOP-RATED FAMOUS TEMPLES IN YOUR CITY (25 KM)'}
                </span>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-200 border border-amber-400/30">
                  ${within20KmTemples.length} ${currentLang === 'te' ? 'ఆలయాలు' : 'found'}
                </span>
              </div>
              <h3 class="text-sm font-bold text-white mt-1.5">
                ${currentLang === 'te'
                  ? `${originBadgeText} నుండి 25 కి.మీ పరిధిలోని ప్రసిద్ధ దర్శనీయ ఆలయాలు`
                  : `Famous Temples within 25 km of ${originBadgeText}`}
              </h3>
              <p class="text-[11px] text-slate-400 mt-0.5">
                ${currentLang === 'te'
                  ? 'ఎంచుకున్న నగరం లేదా లైవ్ GPS ఆధారంగా సమీప దూరం క్రమంలో చూపబడుతున్నాయి'
                  : 'Sorted nearest-first from your selected city or live GPS location'}
              </p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="fetchLocalOsmTemplesForOrigin()" class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/35 hover:bg-sky-500/35">
                🔄 ${currentLang === 'te' ? 'మరిన్ని లోడ్ చేయండి' : 'Discover Nearby'}
              </button>
            </div>
          </div>

          ${within20KmTemples.length ? `
            <div class="grid grid-cols-1 gap-2 max-h-80 overflow-y-auto pr-1">
              ${within20KmTemples.map(lt => {
                const ltLoc = getLocalizedTemple(lt);
                const ltRouteUrl = buildTempleGateMapsUrl(lt);
                const hasPid = Boolean(lt.googlePlaceId || lt.placeId);
                return `
                  <div class="p-2.5 rounded-xl bg-white/5 hover:bg-amber-500/10 border border-white/10 flex items-center justify-between gap-2.5">
                    <button type="button" onclick="openTempleModal('${lt.id}', 'details')" class="text-left min-w-0 flex-1 space-y-0.5">
                      <div class="flex items-center gap-1.5">
                        <span class="font-bold text-xs text-amber-200 truncate">🛕 ${ltLoc.displayName || lt.name || 'Sacred Temple'}</span>
                        ${hasPid ? '<span class="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 shrink-0">Place ID</span>' : ''}
                      </div>
                      <div class="text-[10px] text-slate-300 truncate">${ltLoc.deity || lt.deity || 'Sacred Shrine'} • ${ltLoc.district || lt.district || lt.state || ''}</div>
                    </button>
                    <div class="flex items-center gap-1.5 shrink-0">
                      <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">${lt.distKm} km</span>
                      <a href="${ltRouteUrl}" target="_blank" rel="noopener" title="Navigate via Google Maps" class="px-2 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold">
                        🗺️ Go
                      </a>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center justify-between gap-2">
              <span>${currentLang === 'te' ? `${originBadgeText} నుండి 20 కి.మీ లోపు ఆలయాలు కనుగొనబడలేదు.` : `No indexed temples under 20 km of ${originBadgeText} yet.`}</span>
              <button type="button" onclick="fetchLocalOsmTemplesForOrigin()" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[10px] shrink-0">Scan Area</button>
            </div>
          `}
        </div>
      `;

      const visible = filtered.slice(0, Math.max(120, within20KmTemples.length + 60));
      container.innerHTML = localSectionBanner + visible.map(t => {
        const loc = getLocalizedTemple(t);
        const trains = getTrainsForTemple(t, termVal);
        const mapsDrive = buildTempleGateMapsUrl(t);
        const tierBadge = t.tier === 'TIER1' ? 'bg-amber-500/20 text-amber-300' : t.tier === 'TIER2' ? 'bg-purple-500/20 text-purple-300' : 'bg-emerald-500/20 text-emerald-300';
        const tierLabel = t.tier === 'TIER1' ? 'Tier 1' : t.tier === 'TIER2' ? 'Tier 2' : 'Tier 3';
        const isLocalCityTemple = t.distKm <= 45;
        const localTr = getLocalCityTransportInfo(t, t.distKm);
        const starRating = (t.rating || 4.6).toFixed(1);

        return `
          <div class="glass rounded-2xl p-4 space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">${loc.stateBadge}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded font-semibold ${tierBadge}">${tierLabel}</span>
                  <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-200 font-bold">⭐ ${starRating}</span>
                  <span class="text-[10px] font-mono text-sky-300 font-bold">${currentLang === 'te' ? `~${t.distKm} కి.మీ` : false ? `~${t.distKm} किमी` : `~${t.distKm} km away`}</span><span data-live-temp-key="${getCoordTempKey(t.lat, t.lon)}" data-lat="${t.lat}" data-lon="${t.lon}" class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-200 font-bold">${formatCoordTempBadge(t.lat, t.lon)}</span>
                  <button type="button" onclick="toggleYatraStop('${t.id}')" class="text-[10px] px-2 py-0.5 rounded font-bold ${yatraStopIds.includes(t.id) ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-amber-200 border border-amber-400/30'}">${yatraStopIds.includes(t.id) ? (currentLang === 'te' ? '✓ యాత్రలో ఉంది' : false ? '✓ यात्रा में' : '✓ In Yatra') : (currentLang === 'te' ? '+ యాత్ర' : false ? '+ यात्रा' : '+ Yatra')}</button>
                  ${isLocalCityTemple ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">${currentLang === 'te' ? 'స్థానిక నగరం' : false ? 'स्थानीय शहर' : 'Local City'}</span>` : ''}
                </div>
                <h3 class="text-sm font-bold text-white mt-1.5 leading-snug">${loc.displayName}</h3>
                <p class="text-[11px] text-slate-400">📍 ${loc.locLine}</p>
              </div>
            </div>

            <p class="text-xs text-slate-300 leading-relaxed">${loc.historyShort}</p>

            ${isLocalCityTemple ? `
              <div class="text-[11px] bg-white/5 rounded-xl p-2.5 text-slate-200 space-y-1">
                <div>🕒 <strong class="text-amber-300">${currentLang === 'te' ? 'దర్శన వేళలు:' : false ? 'दर्शन समय:' : 'Darshan Timings:'}</strong> ${t.timings}</div>
                <div>🌤️ <strong class="text-emerald-300">${currentLang === 'te' ? 'అనుకూల సమయం:' : false ? 'उत्तम समय:' : 'Best Time:'}</strong> ${loc.bestTime}</div>
                <div>🚇 <strong class="text-cyan-300">${currentLang === 'te' ? 'స్థానిక రవాణా:' : false ? 'स्थानीय परिवहन:' : 'Local City Transport:'}</strong> <span class="text-slate-300">${localTr.metro.split('(')[0].trim()} • ${currentLang === 'te' ? 'సిటీ బస్సు • ఆటో/క్యాబ్' : false ? 'सिटी बस • ऑटो/कैब' : 'City Bus • Auto/Cab'}</span></div>
              </div>
              <div class="text-[11px] text-slate-300 px-0.5">
                🧭 <strong class="text-emerald-300">Nearby:</strong> ${t.nearby.slice(0, 3).join(' • ')}
              </div>
              <div class="grid grid-cols-3 gap-1.5 pt-1">
                <button type="button" onclick="openTempleModal('${t.id}', 'details')" class="py-2 px-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-[11px]">
                  📜 History & Info
                </button>
                <button type="button" onclick="openTempleModal('${t.id}', 'citytransit')" class="py-2 px-2 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-bold text-[11px]">
                  🚇 City Transit
                </button>
                <a href="${getTemplePrimaryExternalLink(t, mapsDrive).href}" target="_blank" rel="noopener" class="py-2 px-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-semibold text-[11px] text-center">
                  ${getTemplePrimaryExternalLink(t, mapsDrive).label}
                </a>
              </div>
            ` : `
              <div class="text-[11px] bg-white/5 rounded-xl p-2.5 text-slate-200 space-y-1">
                <div>🕒 <strong class="text-amber-300">Darshan Timings:</strong> ${t.timings}</div>
                <div>🌤️ <strong class="text-emerald-300">Best Time:</strong> ${loc.bestTime}</div>
                <div>🚆 <strong class="text-sky-300">${t.travelGuide.directStatus}</strong> <span class="text-slate-400">(${t.travelGuide.onwardDistance})</span></div>
              </div>
              <div class="text-[11px] text-slate-300 px-0.5">
                🧭 <strong class="text-emerald-300">Nearby:</strong> ${t.nearby.slice(0, 3).join(' • ')}
              </div>
              <div class="grid grid-cols-2 gap-1.5 pt-1">
                <button type="button" onclick="openTempleModal('${t.id}', 'details')" class="py-2 px-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-[11px]">
                  📜 History & Info
                </button>
                <button type="button" onclick="openTempleModal('${t.id}', 'trains')" class="py-2 px-2 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 font-bold text-[11px]">
                  🎫 ConfirmTkt (${resolveDestStationCodeForApi(t)})
                </button>
                <button type="button" onclick="openTempleModal('${t.id}', 'buses')" class="py-2 px-2 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-200 font-bold text-[11px]">
                  🚌 State RTC / AbhiBus
                </button>
                <a href="${getTemplePrimaryExternalLink(t, mapsDrive).href}" target="_blank" rel="noopener" class="py-2 px-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-semibold text-[11px] text-center">
                  ${getTemplePrimaryExternalLink(t, mapsDrive).label}
                </a>
              </div>
            `}
          </div>
        `;
      }).join('');
      fetchTempsForVisibleTemples(visible);
      renderYatraPlanner();
      };

    window.openTempleModal = (id, focus = 'details') => {
      const _tProbe = (BASE_TEMPLES || []).find(x => x.id === id);
      if (_tProbe && !_tProbe.googlePlaceId && window.PT?.TempleGeoMod?.resolveTemplePlaceId) {
        window.PT.TempleGeoMod.resolveTemplePlaceId(_tProbe).then((pid) => {
          if (pid) {
            const modalOpen = document.getElementById('templeModal');
            if (modalOpen && !modalOpen.classList.contains('hidden') && modalOpen.dataset.activeTempleId === id) {
              window.openTempleModal(id, focus);
            }
          }
        }).catch(() => {});
      }
      const t = BASE_TEMPLES.find(x => x.id === id);
      if (!t) return;
      const modalEl = document.getElementById("templeModal");
      if (modalEl) { modalEl.dataset.activeTempleId = id; modalEl.dataset.activeFocus = focus; }

      const trains = getTrainsForTemple(t, 'ALL');
      const distKm = estimateTempleRoadKm(userOrigin.lat, userOrigin.lon, t);
      const isLocalCityTemple = distKm <= 45;
      const localTr = getLocalCityTransportInfo(t, distKm);
      const mapsDrive = buildTempleGateMapsUrl(t);
      const loc = getLocalizedTemple(t);

      const activeFocus = (focus === 'trains' || focus === 'buses' || focus === 'citytransit') ? focus : 'details';

      const hubInfo = getActiveOriginStationHub();
      const stationNamesStr = hubInfo.stations.map(s => s.name).join(', ');
      const tGuide = t.travelGuide || {};
      const alightStn = tGuide.alightStation || (t.corridor + ' Station');
      const localOptsArr = Array.isArray(tGuide.localTransportOptions) && tGuide.localTransportOptions.length
        ? tGuide.localTransportOptions
        : [t.lastMile || 'Local bus / auto / cab'];
      const onwardDistStr = tGuide.onwardDistance || (t.lastMile || `~${distKm} km`);
      const reachStationsGuide = `From ${userOrigin.name}, reach ${stationNamesStr} via local city buses, metro/MMTS (where available), auto-rickshaw, or cab/app-ride (${distKm > 45 ? 'allow 30–60 mins buffer before train departure' : 'local city transfer'}).`;
      const onwardToTempleGuide = `From ${alightStn}, reach ${loc.displayName} via ${localOptsArr.join(' • ')} (${onwardDistStr}; ${t.lastMile || ''}).`;

      const isLiveTrains = trains.some(tr => tr._source === 'live');
      const curTrainDateIso = getJourneyDateIsoForTrains();
      const curDayLabel = new Date(curTrainDateIso + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
      const showAllDays = Boolean(window._panchtattvaShowAllTrainDays);
      const trainModeBadge = isLiveTrains
        ? '<span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 font-bold" title="Fetched live from configured railway API">⚡ Live API</span>'
        : '<span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/35 font-semibold" title="Status indicator: Using built-in offline corridor timetable">📋 Offline Timetable</span>';
      const ctCtx = buildConfirmTktSearchContext(t);
      const boardingOptionsHtml = ctCtx.points.map(bp =>
        `<option value="${bp.code}" ${bp.code === ctCtx.fromCode ? 'selected' : ''}>${bp.name}</option>`
      ).join('');
      const allDayTrains = getTrainsForTempleIgnoreDate(t, 'ALL');
      const rankedTrains = filterAndRankPilgrimTrains(allDayTrains, {
        dateIso: ctCtx.dateIso,
        showAllDays,
        boardingCode: ctCtx.fromCode,
        serviceFilter: window._ptTrainServiceFilter || 'ALL',
        timeWindow: window._ptTrainTimeWindow || 'ALL',
        sortBy: window._ptTrainSortBy || 'dep'
      });

      const rawBuses = buildPilgrimBusServices(t, distKm);
      const busCat = window._ptBusCategoryFilter || 'ALL';
      const busComf = window._ptBusComfortFilter || 'ALL';
      const filteredBuses = rawBuses.filter(b => {
        if (busCat !== 'ALL' && b._category !== busCat) return false;
        if (busComf !== 'ALL' && b._comfort !== busComf) return false;
        return true;
      });
      const detailsHtml = `
        <div class="space-y-3">
          <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 space-y-1.5 text-xs">
            <div><strong class="text-amber-300">🕒 Darshan Timings:</strong> <span class="text-white font-semibold">${t.timings}</span></div>
            <div><strong class="text-emerald-300">🌤️ Best Time to Visit:</strong> <span class="text-slate-100">${loc.bestTime}</span></div>
            <div><strong class="text-amber-300">🙏 Presiding Deity:</strong> <span class="text-slate-200">${t.deity}</span></div>
            <div><strong class="text-cyan-300">🎒 Darshan & Dress-Code Tip:</strong> <span class="text-slate-200">${getTempleFieldTips(t)}</span></div>
          </div>
          <div class="p-3.5 rounded-2xl bg-amber-950/25 border border-amber-500/30 space-y-2.5">
            <h3 class="text-xs font-bold uppercase tracking-wider text-amber-300">📜 Temple History & Sthala Puranam</h3>
            ${loc.historyParagraphs.map(p => `<p class="text-xs text-slate-200 leading-relaxed">${p}</p>`).join('')}
          </div>
          <div class="p-3 rounded-2xl bg-emerald-950/35 border border-emerald-500/30 space-y-2">
            <h3 class="text-xs font-bold uppercase tracking-wider text-emerald-300">🧭 Nearby Places</h3>
            <ul class="space-y-1.5 text-xs text-slate-200">
              ${(t.nearby || []).map(pl => `<li>✦ ${pl}</li>`).join('')}
            </ul>
          </div>
          <div class="p-3 rounded-2xl bg-sky-950/35 border border-sky-400/30 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs font-bold uppercase tracking-wider text-sky-300">🛤️ Pilgrim How-To-Reach Guide</h3>
              <span class="text-[10px] font-mono text-amber-200">From ${localizePlaceName((userOrigin?.name || 'Origin').split('/')[0].trim())} (~${distKm} km)</span>
            </div>
            <p class="text-[11px] text-slate-200 leading-relaxed">${onwardToTempleGuide}</p>
            <div class="grid grid-cols-2 gap-1.5 pt-1">
              <button type="button" onclick="openTempleModal('${t.id}', 'trains')" class="py-1.5 px-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 font-bold text-[11px] text-center">🎫 Search Trains (${rankedTrains.length})</button>
              <button type="button" onclick="openTempleModal('${t.id}', 'buses')" class="py-1.5 px-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-200 font-bold text-[11px] text-center">🚌 RTC & Coach Buses (${rawBuses.length})</button>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <a href="${getTempleModalRouteLink(t, mapsDrive).href}" target="_blank" rel="noopener" class="py-2.5 px-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs text-center">${getTempleModalRouteLink(t, mapsDrive).label}</a>
            <button type="button" onclick="reportTempleGatePin('${t.id}')" class="py-2.5 px-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold text-xs text-center">📍 Fix Gate Pin</button>
          </div>
          <div id="gatePinReportStatus" class="text-[10px] text-slate-300"></div>
        </div>
      `;

      const cityTransitHtml = `
        <div class="space-y-3 text-xs">
          <div class="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-400/35 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-bold">🚇 LOCAL CITY TRANSIT (${userOrigin.name})</span>
              <span class="text-[11px] font-mono text-emerald-300">~${distKm} km away</span>
            </div>
            <p class="text-[11px] text-slate-300">Since you are currently in <strong class="text-white">${userOrigin.name}</strong>, use local metro, suburban rail, city buses, or cab/auto rather than long-distance trains:</p>
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div class="text-[11px] font-bold text-sky-300">🚇 Metro Rail / Rapid Transit</div>
              <div class="text-slate-200 leading-relaxed">${localTr.metro}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div class="text-[11px] font-bold text-amber-300">🚆 Suburban / MMTS Local Train</div>
              <div class="text-slate-200 leading-relaxed">${localTr.mmts}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div class="text-[11px] font-bold text-emerald-300">🚌 City Bus Services</div>
              <div class="text-slate-200 leading-relaxed">${localTr.cityBus}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div class="text-[11px] font-bold text-purple-300">🛺 Auto / Ola / Uber / Rapido</div>
              <div class="text-slate-200 leading-relaxed">${localTr.autoCab}</div>
            </div>
          </div>
          
        </div>
      `;

      const svcChips = [
        ['ALL', 'All Trains'],
        ['VB', '⚡ Vande Bharat'],
        ['SF', '🚀 Superfast'],
        ['EXP', '🚆 Express'],
        ['SPL', '🎫 Special'],
        ['OVERNIGHT', '🌙 Overnight']
      ].map(([code, lbl]) => {
        const active = (window._ptTrainServiceFilter || 'ALL') === code;
        return `<button type="button" onclick="setTrainFilterState('${t.id}', { serviceFilter: '${code}' })" class="px-2 py-1 rounded-full text-[10px] shrink-0 ${active ? 'bg-sky-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-200 hover:bg-white/15'}">${lbl}</button>`;
      }).join('');

      const winChips = [
        ['ALL', 'Any Time'],
        ['MORNING', '🌅 04–12h'],
        ['AFTERNOON', '☀️ 12–17h'],
        ['EVENING_NIGHT', '🌙 17–04h']
      ].map(([code, lbl]) => {
        const active = (window._ptTrainTimeWindow || 'ALL') === code;
        return `<button type="button" onclick="setTrainFilterState('${t.id}', { timeWindow: '${code}' })" class="px-2 py-0.5 rounded-lg text-[10px] shrink-0 ${active ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-300 hover:bg-white/15'}">${lbl}</button>`;
      }).join('');

      const trainsHtml = `
        <div class="space-y-3 text-xs">
          <div class="p-3 rounded-2xl bg-amber-500/10 border border-amber-400/35 space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">🎫 PRECISION TRAIN & CONFIRMTKT SEARCH</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">${ctCtx.fromCode} ➔ ${ctCtx.toCode}</span>
            </div>
            <div class="space-y-1">
              <label for="modalBoardingSelect" class="block text-[11px] font-bold text-sky-300">
                Boarding Station near ${userOrigin?.name || 'Selected Location'}:
              </label>
              <select id="modalBoardingSelect" onchange="onBoardingPointChange('${t.id}', this.value, document.getElementById('modalTrainDateInput')?.value)" class="w-full bg-slate-950 border border-sky-400/40 rounded-xl px-2.5 py-2 text-xs text-white font-semibold">
                ${boardingOptionsHtml}
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <label for="modalTrainDateInput" class="text-[11px] font-bold text-amber-200">🗓️ Journey Date:</label>
                <input id="modalTrainDateInput" type="date" value="${ctCtx.dateIso}" onchange="onModalTrainDateChange(this.value, '${t.id}')" class="bg-slate-950 border border-amber-400/40 rounded-lg px-2 py-1 text-[11px] text-amber-200 font-mono" />
              </div>
              <a id="confirmTktGoBtn" href="${ctCtx.url}" target="_blank" rel="noopener" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-xs shadow">
                🎫 Book on ConfirmTkt ↗
              </a>
            </div>
            <div class="pt-1 space-y-1.5 border-t border-white/10">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex gap-1 overflow-x-auto no-scrollbar">${svcChips}</div>
                <select aria-label="Sort trains" onchange="setTrainFilterState('${t.id}', { sortBy: this.value })" class="bg-slate-950 border border-white/15 rounded-lg px-2 py-1 text-[10px] text-sky-200 font-mono">
                  <option value="dep" ${(window._ptTrainSortBy || 'dep') === 'dep' ? 'selected' : ''}>Sort: Departure</option>
                  <option value="arr" ${(window._ptTrainSortBy || 'dep') === 'arr' ? 'selected' : ''}>Sort: Arrival</option>
                  <option value="dur" ${(window._ptTrainSortBy || 'dep') === 'dur' ? 'selected' : ''}>Sort: Fastest</option>
                </select>
              </div>
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex gap-1 overflow-x-auto no-scrollbar">${winChips}</div>
                <button type="button" onclick="window._panchtattvaShowAllTrainDays = !window._panchtattvaShowAllTrainDays; openTempleModal('${t.id}', 'trains');" class="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/15 text-[10px] font-mono text-amber-200">
                  ${showAllDays ? '🗓️ Filter By Date (' + curDayLabel.split(',')[0] + ')' : '📆 Show All Days (' + allDayTrains.length + ')'}
                </button>
              </div>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[10px] uppercase tracking-wider text-sky-300 font-bold">🚆 Matching Trains (${rankedTrains.length}) • ${showAllDays ? 'All Running Days' : curDayLabel}</span>
              ${trainModeBadge}
            </div>
            ${rankedTrains.length ? rankedTrains.map(tr => `
              <div class="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${tr._svc.badgeClass}">${tr._svc.label}</span>
                    <span class="font-bold text-white truncate">${tr.no ? tr.no + ' — ' : ''}${tr.name}</span>
                  </div>
                  <span class="text-[11px] font-mono font-bold text-amber-300 shrink-0">${tr.dep} ➔ ${tr.arr}</span>
                </div>
                <div class="flex items-center justify-between gap-2 text-[10px] text-slate-400 font-mono flex-wrap">
                  <span>From: <strong class="text-slate-200">${tr.origin}</strong></span>
                  <span>⏱ ${tr.dur || 'Direct'}</span>
                  <span>🗓 ${tr.days || 'Daily'}</span>
                  <span>💺 ${tr.classes || 'SL 3A 2A'}</span>
                </div>
              </div>
            `).join('') : '<div class="p-2.5 rounded-xl bg-slate-950/60 text-[11px] text-slate-300">No trains match this exact filter on ' + curDayLabel + '. Tap <strong>Show All Days</strong> or <strong>Any Time</strong> above, or use <strong>Book on ConfirmTkt</strong>.</div>'}
          </div>

          <div class="p-3 rounded-xl bg-sky-950/40 border border-sky-400/30 space-y-2">
            <div>
              <div class="text-[10px] uppercase tracking-wider text-sky-300 font-bold">Step 1 • Reaching Railhead From ${userOrigin.name}</div>
              <div class="text-slate-200 mt-0.5 leading-relaxed">${reachStationsGuide}</div>
            </div>
            <div class="pt-1.5 border-t border-white/10">
              <div class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Step 2 • Boarding & Alighting Hub</div>
              <div class="text-slate-200 mt-0.5 leading-relaxed">Board at <strong>${stationNamesStr}</strong> (${tGuide.directStatus || 'Corridor Hub'}) and alight at <strong>${alightStn}</strong>.</div>
            </div>
            <div class="pt-1.5 border-t border-white/10">
              <div class="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">Step 3 • Last-Mile Transfer to ${loc.displayName}</div>
              <div class="text-slate-200 mt-0.5 leading-relaxed">${onwardToTempleGuide}</div>
            </div>
          </div>
          
        </div>
      `;

      const busesHtml = `
        <div class="space-y-2.5 text-xs">
          <div class="p-3 rounded-2xl bg-purple-950/35 border border-purple-400/30 space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="text-[10px] uppercase tracking-wider text-purple-300 font-bold">🚌 RTC, GHAT & COACH SERVICES (${t.corridor})</span>
              <span class="text-[10px] font-mono text-emerald-300">${filteredBuses.length} options</span>
            </div>
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <div class="flex gap-1">
                ${[['ALL', 'All Operators'], ['RTC', '🏛️ Govt RTC'], ['PRIVATE', '🚐 Private/Partner']].map(([cKey, cLbl]) => `
                  <button type="button" onclick="setBusFilterState('${t.id}', { categoryFilter: '${cKey}' })" class="px-2 py-1 rounded-lg text-[10px] ${busCat === cKey ? 'bg-purple-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}">${cLbl}</button>
                `).join('')}
              </div>
              <div class="flex gap-1">
                ${[['ALL', 'All'], ['AC', '❄️ AC'], ['NONAC', '🪑 Non-AC']].map(([fKey, fLbl]) => `
                  <button type="button" onclick="setBusFilterState('${t.id}', { comfortFilter: '${fKey}' })" class="px-2 py-1 rounded-lg text-[10px] ${busComf === fKey ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}">${fLbl}</button>
                `).join('')}
              </div>
            </div>
            ${filteredBuses.length ? filteredBuses.map(b => `
              <div class="p-2.5 rounded-xl bg-slate-950/75 border border-white/10 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${b._category === 'RTC' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-purple-500/20 text-purple-200 border border-purple-400/30'}">${b._category === 'RTC' ? 'RTC' : 'COACH'}</span>
                    <span class="font-bold text-white truncate">${b.op}</span>
                  </div>
                  <span class="text-[11px] font-mono font-bold text-emerald-300 shrink-0">${b.fare || ''}</span>
                </div>
                <div class="text-[11px] text-slate-200">${b.from} ➔ <strong class="text-amber-200">${b.to}</strong></div>
                <div class="text-[10px] font-mono text-amber-200">🕒 ${b.timings} • ⏱ ${b.dur || ''}</div>
                <div class="flex items-center justify-between gap-2 pt-1 border-t border-white/10 text-[10px] text-slate-300 flex-wrap">
                  <span>${b._trackingTag}</span>
                  <span class="text-sky-300 font-semibold">${b._bookingPortal}</span>
                </div>
              </div>
            `).join('') : '<div class="p-2.5 rounded-xl bg-slate-950/60 text-[11px] text-slate-300">No buses match this filter. Tap <strong>All Operators</strong> or <strong>All</strong> above.</div>'}
          </div>
          
        </div>
      `;

      const modalTabs = `
        <div class="grid grid-cols-3 gap-1.5 my-2.5 text-[11px] font-bold">
          <button type="button" onclick="openTempleModal('${t.id}', 'details')" class="py-2 px-2 rounded-xl border ${activeFocus === 'details' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-white/5 text-amber-200 border-white/10'}">📜 History & Info</button>
          <button type="button" onclick="openTempleModal('${t.id}', 'trains')" class="py-2 px-2 rounded-xl border ${activeFocus === 'trains' ? 'bg-sky-500 text-slate-950 border-sky-400' : 'bg-white/5 text-sky-300 border-white/10'}">🎫 ConfirmTkt</button>
          <button type="button" onclick="openTempleModal('${t.id}', 'buses')" class="py-2 px-2 rounded-xl border ${activeFocus === 'buses' ? 'bg-purple-500 text-white border-purple-400' : 'bg-white/5 text-purple-200 border-white/10'}">🚌 Buses</button>
        </div>
      `;

      const tabBodyHtml = activeFocus === 'trains'
        ? trainsHtml
        : activeFocus === 'buses'
          ? busesHtml
          : (activeFocus === 'citytransit' && isLocalCityTemple ? cityTransitHtml : detailsHtml);

      document.getElementById('templeModalBody').innerHTML = `
        <div class="pr-8">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">${t.state} • ~${distKm} km</span>
            <span data-live-temp-key="${getCoordTempKey(t.lat, t.lon)}" data-lat="${t.lat}" data-lon="${t.lon}" class="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 font-bold">${formatCoordTempBadge(t.lat, t.lon)}</span>
          </div>
          <h2 class="text-lg font-bold text-white mt-1.5">${loc.displayName}</h2>
          <p class="text-xs text-slate-400">📍 ${t.district}, ${t.state}</p>
        </div>
        ${modalTabs}
        ${tabBodyHtml}
      `;
      fetchTempsForVisibleTemples([t]);
      const wasHidden = document.getElementById('templeModal').classList.contains('hidden');
      document.getElementById('templeModal').classList.remove('hidden');
      if (wasHidden && window.history && window.history.pushState) {
        try { window.history.pushState({ ptModal: id }, ''); } catch (e) {}
      }
    };
    window.closeTempleModal = (fromPopState = false) => {
      const m = document.getElementById('templeModal');
      if (!m || m.classList.contains('hidden')) return;
      m.classList.add('hidden');
      if (!fromPopState && window.history && window.history.state && window.history.state.ptModal) {
        try { window.history.back(); } catch (e) {}
      }
    };

    window.addEventListener('popstate', () => {
      const modal = document.getElementById('templeModal');
      if (modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        return;
      }
      const drawer = document.getElementById('ptNavDrawer');
      if (drawer && !drawer.classList.contains('-translate-x-full')) {
        if (typeof toggleNavDrawer === 'function') toggleNavDrawer(false, true);
      }
    });
    // 8. Festivals & Detailed Multi-Paragraph Puranic Stories
    const userNakSelect = document.getElementById('userNakshatra');
    NAK_EN.forEach((n, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${NAK_TE[idx]} (${n})`;
      userNakSelect.appendChild(opt);
    });
    try {
      const savedNak = localStorage.getItem('panchtattva_user_nakshatra');
      if (savedNak !== null && Number(savedNak) >= 0 && Number(savedNak) < 27) {
        userNakSelect.value = savedNak;
      }
    } catch (e) {}
    userNakSelect.addEventListener('change', () => {
      try { localStorage.setItem('panchtattva_user_nakshatra', userNakSelect.value); } catch (e) {}
    });

    
    const NATIONAL_FESTIVALS = [
      {
        date: "2026-01-26",
        category: "national",
        te: "భారత గణతంత్ర దినోత్సవం (Republic Day)",
        en: "Republic Day of India",
        desc: "Adoption of the Constitution of India on 26 January 1950; Kartavya Path Parade & Flag Hoisting.",
        story: [
          "Historical Significance: On January 26, 1950, the Constitution of India—drafted by the Constituent Assembly chaired by Dr. B. R. Ambedkar—came into force, transforming India into a sovereign, democratic republic. The date honors the 1930 Purna Swaraj (Complete Independence) declaration.",
          "National Celebrations: The President of India unfurls the Tiranga at Kartavya Path in New Delhi accompanied by a 21-gun salute, cultural tableaux from Indian states, and parades across state capitals, schools, and community centers."
        ]
      },
      {
        date: "2026-02-28",
        category: "national",
        te: "జాతీయ సైన్స్ దినోత్సవం (National Science Day)",
        en: "National Science Day (Raman Effect Discovery)",
        desc: "Commemorating Sir C. V. Raman's Nobel Prize-winning discovery of the Raman Effect in 1928.",
        story: [
          "Discovery of the Raman Effect: On February 28, 1928, Indian physicist Sir Chandrasekhara Venkata Raman announced the discovery of inelastic scattering of photons (the Raman Effect), earning him the 1930 Nobel Prize in Physics—the first Nobel Prize in science for Asia.",
          "Observances: Research institutions, ISRO centers, planetariums, and schools across India host science exhibitions, lectures, and innovation workshops."
        ]
      },
      {
        date: "2026-04-14",
        category: "national",
        te: "డాక్టర్ బి.ఆర్. అంబేద్కర్ జయంతి (Ambedkar Jayanti)",
        en: "Dr. B. R. Ambedkar Jayanti (Equality Day)",
        desc: "Birth anniversary of Bharat Ratna Dr. Bhimrao Ramji Ambedkar, Chief Architect of the Indian Constitution.",
        story: [
          "Life & Legacy: Born on April 14, 1891, Dr. B. R. Ambedkar was a jurist, economist, social reformer, and Chairman of the Constitution Drafting Committee who championed fundamental rights, social justice, and constitutional equality for every citizen.",
          "Observances: Observed nationwide as Equality Day with floral tributes at Chaitya Bhoomi (Mumbai), Sansad Bhavan (New Delhi), and Tank Bund (Hyderabad)."
        ]
      },
      {
        date: "2026-08-15",
        category: "national",
        te: "భారత స్వాతంత్ర్య దినోత్సవం (Independence Day)",
        en: "Independence Day of India",
        desc: "Commemorating India's independence on 15 August 1947; Red Fort Flag Hoisting & Jana Gana Mana.",
        story: [
          "Historic Dawn of Freedom: On August 15, 1947, India attained independence after centuries of struggle and sacrifice by countless freedom fighters, revolutionaries, and citizens across the nation.",
          "National Observances: The Prime Minister hoists the National Flag at the ramparts of the Red Fort in Delhi and addresses the nation, while schools, offices, and residential communities celebrate with flag hoisting, patriotic songs, and kite flying."
        ]
      },
      {
        date: "2026-09-05",
        category: "national",
        te: "ఉపాధ్యాయ దినోత్సవం (Teachers' Day)",
        en: "National Teachers' Day (Dr. Sarvepalli Radhakrishnan)",
        desc: "Honoring Bharat Ratna Dr. Sarvepalli Radhakrishnan and educators across India.",
        story: [
          "Tribute to a Philosopher-Statesman: Born on September 5, 1888 in Tiruttani, Dr. Sarvepalli Radhakrishnan was a renowned philosopher, teacher, and the second President of India who requested that his birthday be celebrated to honor all teachers.",
          "Observances: Students across India express gratitude to teachers and mentors through cultural tributes and academic recognitions."
        ]
      },
      {
        date: "2026-10-02",
        category: "national",
        te: "గాంధీ జయంతి (Gandhi Jayanti)",
        en: "Gandhi Jayanti (International Day of Non-Violence)",
        desc: "Birth anniversary of Mahatma Gandhi (Father of the Nation) & Lal Bahadur Shastri.",
        story: [
          "Legacy of Truth & Ahimsa: Born on October 2, 1869 in Porbandar, Mohandas Karamchand Gandhi led India's freedom movement through Satya (Truth) and Ahimsa (Non-Violence). Also commemorates former Prime Minister Lal Bahadur Shastri ('Jai Jawan Jai Kisan').",
          "Observances: Prayer meetings at Raj Ghat (New Delhi), Swachh Bharat cleanliness drives, and khadi/handloom tributes are held across the country."
        ]
      },
      {
        date: "2026-11-14",
        category: "national",
        te: "బాలల దినోత్సవం (Children's Day)",
        en: "Children's Day (Bal Diwas)",
        desc: "Celebrating childhood, education, and Pandit Jawaharlal Nehru's birth anniversary.",
        story: [
          "Significance: Celebrated on November 14 across India to honor children's rights, education, and welfare on the birth anniversary of India's first Prime Minister, Pandit Jawaharlal Nehru ('Chacha Nehru').",
          "Observances: Schools organize cultural programs, sports, and creative competitions for children nationwide."
        ]
      },
      {
        date: "2027-01-26",
        category: "national",
        te: "భారత గణతంత్ర దినోత్సవం 2027 (Republic Day 2027)",
        en: "Republic Day of India (2027)",
        desc: "78th Republic Day of India celebrating the Indian Constitution.",
        story: [
          "Historical Significance: Celebrates the enactment of the Constitution of India on January 26, 1950, with national flag hoisting and parades across India."
        ]
      }
    ];
    
    if (typeof NATIONAL_FESTIVALS !== 'undefined' && Array.isArray(NATIONAL_FESTIVALS)) {
      NATIONAL_FESTIVALS.forEach(n => {
        if (!n.teStory) {
          n.teStory = [
            `జాతీయ ప్రాధాన్యత: ${n.te || n.en} దేశవ్యాప్తంగా గౌరవప్రదంగా జరుపుకునే ముఖ్య దినోత్సవం.`,
            `వేడుకలు: పాఠశాలలు, సంస్థలు మరియు పౌరులు ఘనంగా స్మరించుకుని వేడుకలు నిర్వహిస్తారు.`
          ];
        }
        if (!n.hiStory) {
          n.hiStory = [
            `राष्ट्रीय महत्व: ${n.te || n.en} देशभर में सम्मान के साथ मनाया जाने वाला महत्वपूर्ण दिवस है।`,
            `आयोजन: विभिन्न संस्थानों और नागरिकों द्वारा श्रद्धा व हर्षोल्लास के साथ कार्यक्रम आयोजित किए जाते हैं।`
          ];
        }
      });
    }

    const ALL_FESTIVALS = [...FESTIVALS.map(f => ({ ...f, category: 'religious' })), ...NATIONAL_FESTIVALS]
      .sort((a, b) => a.date.localeCompare(b.date));

    let festivalFilterMode = 'ALL'; // 'ALL' | 'religious' | 'national'
    let expandedFestivalDate = null;

    function formatDateWithDay(isoStr) {
      const d = new Date(isoStr + 'T12:00:00');
      const locale = currentLang === 'te' ? 'te-IN' : 'en-IN';
      const dayName = d.toLocaleDateString(locale, { weekday: 'long' });
      const datePart = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      return { dayName, datePart, full: `${dayName}, ${datePart}` };
    }

    window.setFestivalFilter = (mode) => {
      festivalFilterMode = mode;
      renderFestivals();
    };

    let expandedFestivalKey = null;
    const makeFestivalKey = (f) => `${f.date}|${f.en || f.te || ''}`;

    window.toggleFestivalCard = (iso, festKey = null) => {
      const nextKey = festKey || iso;
      expandedFestivalKey = (expandedFestivalKey === nextKey) ? null : nextKey;
      expandedFestivalDate = (expandedFestivalKey === nextKey) ? iso : null;
      datePicker.value = iso;
      selectedDate = new Date(iso + 'T12:00:00');
      calViewYear = selectedDate.getFullYear();
      calViewMonth = selectedDate.getMonth();
      if (calViewYear >= 2026 && calViewYear <= 2075) selectedFiftyYear = calViewYear;
      renderCalendar();
      renderSelectedDateInspector();
      renderFestivals();
      if (currentLang === "te") enforcePureTeluguDom();
    };

    function buildFestivalStoryHtml(festList, isoDate, pObj) {
      const dtInfo = formatDateWithDay(isoDate);
      if (!festList.length) {
        const specialNote = pObj.tithiIdx === 14 ? '🌕 Pournami (Full Moon Vratam & Satyanarayana Puja)' :
                            pObj.tithiIdx === 29 ? '🌑 Amavasya (Pitru Tarpana & Sacred Observance)' :
                            (pObj.tithiIdx === 10 || pObj.tithiIdx === 25) ? '🪔 Ekadashi Vratam (Fasting & Maha Vishnu Archana)' :
                            (pObj.tithiIdx === 12 || pObj.tithiIdx === 27) ? '🔱 Pradosham (Evening Shiva Abhishekam)' :
                            'Regular Nitya Panchangam & Daily Puja Day';
        return `
          <div class="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
            <span class="text-amber-300 font-semibold">🪔 ${dtInfo.full}:</span> ${specialNote}
          </div>
        `;
      }
      return festList.map(f => {
        const fDt = formatDateWithDay(f.date);
        const isNat = f.category === 'national';
        const storyParas = (currentLang === 'te' && f.teStory) ? f.teStory : (f.story || [f.desc]);
        return `
          <div class="p-4 rounded-2xl ${isNat ? 'bg-sky-950/35 border border-sky-400/45' : 'bg-amber-950/30 border border-amber-400/40'} space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${isNat ? 'bg-sky-500/20 text-sky-300' : 'bg-amber-500/20 text-amber-300'} font-bold">
                  ${currentLang === 'te' ? (isNat ? '🇮🇳 జాతీయ పండుగ' : '🎉 పండుగ & వ్రతం') : (isNat ? '🇮🇳 NATIONAL FESTIVAL' : '🎉 RELIGIOUS FESTIVAL & VRATAM')}
                </span>
                <h4 class="text-base font-bold text-white mt-1">${escapeFestHtml(pureScriptText(f.te, f.hi, f.en))}</h4>
                ${currentLang === 'en' ? `<div class="text-xs text-amber-200">${escapeFestHtml(f.te)}</div>` : ''}
              </div>
              <div class="text-right shrink-0">
                <div class="text-[11px] font-mono px-2 py-1 rounded ${isNat ? 'bg-sky-400 text-slate-950' : 'bg-amber-500 text-slate-950'} font-bold">${fDt.datePart}</div>
                <div class="text-[11px] font-semibold text-emerald-300 mt-1">${fDt.dayName}</div>
              </div>
            </div>
            <div class="space-y-2 pt-2 border-t border-white/10">
              <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">📖 ${currentLang === 'te' ? (isNat ? 'చారిత్రక ప్రాధాన్యత & వేడుకలు' : 'పురాణ గాథ & సంప్రదాయ ఆచారాలు') : (isNat ? 'Historical Significance & Celebrations' : 'Puranic Origin, Legend & Traditional Observances')}</div>
              ${storyParas.map(para => {
                const parts = para.split(': ');
                if (parts.length > 1) {
                  return `<p class="text-xs text-slate-200 leading-relaxed"><strong class="text-amber-200">${escapeFestHtml(parts[0])}:</strong> ${escapeFestHtml(parts.slice(1).join(': '))}</p>`;
                }
                return `<p class="text-xs text-slate-200 leading-relaxed">${escapeFestHtml(para)}</p>`;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    function renderSelectedDateInspector() {
      const iso = datePicker.value;
      const city = cities[selectedCityIndex] || cities[0];
      const sun = calcSunTimes(selectedDate, city.lat, city.lon, city.tz);
      const p = getPanchangam(datePicker.value === todayStr ? new Date() : new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 1, 0, 0)), city.tz);
      const festsOnDate = getFestivalsForDate(iso);
      const dtInfo = formatDateWithDay(iso);

      const panchangFestBox = document.getElementById('panchangFestivalStoryBox');
      if (panchangFestBox) panchangFestBox.innerHTML = buildFestivalStoryHtml(festsOnDate, iso, p);

      const inspector = document.getElementById('selectedDateDetailCard');
      if (!inspector) return;
      inspector.innerHTML = `
        <div class="glass gold-border rounded-2xl p-4 space-y-3">
          <div class="flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <span class="text-[10px] uppercase tracking-wider text-sky-300 font-bold">🗓️ SELECTED DATE PANCHANGAM (${escapeFestHtml(city.name)})</span>
              <h3 class="text-sm font-bold text-white">${dtInfo.full}</h3>
              <p class="text-[11px] text-amber-200">${p.ayana} • ${p.teluguMonth} • ${p.paksha}</p>
            </div>
            <span class="text-xs font-mono px-2 py-1 rounded bg-white/10 text-amber-300">${iso}</span>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">Tithi</div>
              <div class="font-bold text-amber-200">${p.tithi}</div>
              <div class="text-[10px] font-mono text-sky-300">Up to ${p.tithiEndStr}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">Nakshatram</div>
              <div class="font-bold text-amber-200">${p.nakshatra}</div>
              <div class="text-[10px] font-mono text-sky-300">Up to ${p.nakEndStr}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">Yogam / Karanam</div>
              <div class="text-white">${p.yoga} • ${p.karana}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-white/5">
              <div class="text-[10px] text-slate-400">Chandra Rashi & Sunrise</div>
              <div class="text-white">${p.rashi} • 🌅 ${sun.sr.str12}</div>
            </div>
          </div>
          ${(() => {
            const mList = calcMuhurthams(selectedDate, sun.sr.total, sun.ss.total);
            const subha = mList[0];
            const durm = mList[3];
            const yama = mList[4];
            const rahu = mList[5];
            return `
              <div class="grid grid-cols-1 gap-1.5 text-[11px]">
                <div class="p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-between gap-2">
                  <span class="text-emerald-300 font-semibold">✨ ${subha.name}</span>
                  <span class="font-mono text-white">${subha.time}</span>
                </div>
                <div class="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25 flex items-center justify-between gap-2">
                  <span class="text-rose-300 font-semibold">⚠️ ${durm.name}</span>
                  <span class="font-mono text-rose-100">${durm.time}</span>
                </div>
                <div class="grid grid-cols-2 gap-1.5">
                  <div class="p-2 rounded-xl bg-amber-500/10 border border-amber-400/25">
                    <div class="text-[10px] text-amber-300 font-semibold">⏳ ${yama.name}</div>
                    <div class="font-mono text-white mt-0.5">${yama.time}</div>
                  </div>
                  <div class="p-2 rounded-xl bg-rose-500/10 border border-rose-400/25">
                    <div class="text-[10px] text-rose-300 font-semibold">🚫 ${rahu.name}</div>
                    <div class="font-mono text-white mt-0.5">${rahu.time}</div>
                  </div>
                </div>
              </div>
            `;
          })()}
          ${buildFestivalStoryHtml(festsOnDate, iso, p)}
        </div>
      `;
      if (currentLang === 'te') enforcePureTeluguDom();
    }

    const __ptCalTithiCache = {};

    window.shiftMonth = (delta) => {
      calViewMonth += delta;
      if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
      if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
      if (calViewYear < 2026) { calViewYear = 2026; calViewMonth = 0; }
      if (calViewYear > 2075) { calViewYear = 2075; calViewMonth = 11; }
      if (selectedFiftyYear !== calViewYear) {
        selectedFiftyYear = calViewYear;
        renderFiftyYearArchive();
      }
      renderCalendar();
      if (currentLang === "te") enforcePureTeluguDom();
    };

    function renderCalendar() {
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const mLbl = document.getElementById('calMonthLabel');
      if (mLbl) mLbl.textContent = monthNames[calViewMonth];
      const yJump = document.getElementById('calYearJump');
      if (yJump) {
        if (!yJump.options.length) {
          let opts = '';
          for (let yy = 2026; yy <= 2075; yy++) {
            opts += `<option value="${yy}">${yy}</option>`;
          }
          yJump.innerHTML = opts;
        }
        yJump.value = String(calViewYear);
      }
      const cacheKey = `${calViewYear}-${calViewMonth}`;
      const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
      if (!__ptCalTithiCache[cacheKey]) {
        const monthSets = {};
        for (let d = 1; d <= daysInMonth; d++) {
          const pMorning = getPanchangam(new Date(Date.UTC(calViewYear, calViewMonth, d, 1, 0, 0)));
          const pNoon = getPanchangam(new Date(Date.UTC(calViewYear, calViewMonth, d, 7, 0, 0)));
          const pEvening = getPanchangam(new Date(Date.UTC(calViewYear, calViewMonth, d, 13, 0, 0)));
          monthSets[d] = new Set([pMorning.tithiIdx, pNoon.tithiIdx, pEvening.tithiIdx]);
        }
        __ptCalTithiCache[cacheKey] = monthSets;
      }
      const monthSets = __ptCalTithiCache[cacheKey];
      const firstDay = new Date(calViewYear, calViewMonth, 1).getDay();
      let html = '';
      for (let i = 0; i < firstDay; i++) html += `<div></div>`;
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${calViewYear}-${String(calViewMonth + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        const dayTithis = monthSets[d];
        const hasTithi = (idx) => dayTithis.has(idx);
        const dayFests = getFestivalsForDate(iso);
        const fest = dayFests[0] || null;
        const dot = fest ? (fest.category === 'national' ? '🇮🇳' : '🎉') : hasTithi(14) ? '🌕' : hasTithi(29) ? '🌑' : (hasTithi(10) || hasTithi(25)) ? '🪔' : '';
        const isMatchVrat = activeCalVratFilter === 'ALL'
          || (activeCalVratFilter === 'FEST' && Boolean(fest))
          || (activeCalVratFilter === 'EKADASHI' && (hasTithi(10) || hasTithi(25)))
          || (activeCalVratFilter === 'POURNAMI' && hasTithi(14))
          || (activeCalVratFilter === 'AMAVASYA' && hasTithi(29))
          || (activeCalVratFilter === 'PRADOSHAM' && (hasTithi(12) || hasTithi(27)));
        const cellStyle = iso === datePicker.value
          ? 'bg-amber-500 text-slate-950 font-bold'
          : (activeCalVratFilter !== 'ALL' && isMatchVrat)
            ? 'bg-emerald-500/25 border border-emerald-400/50 text-white font-semibold'
            : (activeCalVratFilter !== 'ALL' && !isMatchVrat)
              ? 'bg-white/5 text-slate-500 opacity-50'
              : 'bg-white/5 text-slate-200';
        html += `<button type="button" onclick="selectCalDate('${iso}')" class="p-1.5 rounded-xl flex flex-col items-center justify-center ${cellStyle}"><span class="text-xs leading-tight">${d}</span><span class="text-[9px] h-3.5 flex items-center justify-center mt-0.5">${dot}</span></button>`;
      }
      document.getElementById('calendarGrid').innerHTML = html;
    }

    window.selectCalDate = (iso, scrollToDetail = true) => {
      datePicker.value = iso;
      selectedDate = new Date(iso + 'T12:00:00');
      calViewYear = selectedDate.getFullYear();
      calViewMonth = selectedDate.getMonth();
      if (calViewYear >= 2026 && calViewYear <= 2075) selectedFiftyYear = calViewYear;
      expandedFestivalDate = iso;
      renderAll();
      if (scrollToDetail) {
        setTimeout(() => document.getElementById('selectedDateDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
      }
    };

    window.jumpToTodayCalendar = () => {
      const now = new Date();
      const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      datePicker.value = iso;
      selectedDate = new Date(iso + 'T12:00:00');
      calViewYear = selectedDate.getFullYear();
      calViewMonth = selectedDate.getMonth();
      if (calViewYear >= 2026 && calViewYear <= 2075) selectedFiftyYear = calViewYear;
      expandedFestivalDate = iso;
      renderAll();
    };

    function renderFestivals() {
      const listEl = document.getElementById('festivalList');
      if (!listEl) return;

      const filterBar = `
        <div class="flex gap-1.5 pb-1 flex-wrap">
          <button type="button" onclick="setFestivalFilter('ALL')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${festivalFilterMode==='ALL'?'bg-amber-500 text-slate-950':'bg-white/10 text-slate-200'}">All (${ALL_FESTIVALS.length})</button>
          <button type="button" onclick="setFestivalFilter('religious')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${festivalFilterMode==='religious'?'bg-amber-500 text-slate-950':'bg-white/10 text-slate-200'}">🪔 Religious &amp; Vratams</button>
          <button type="button" onclick="setFestivalFilter('national')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${festivalFilterMode==='national'?'bg-sky-400 text-slate-950':'bg-white/10 text-slate-200'}">🇮🇳 National Festivals</button>
        </div>
      `;

      renderFiftyYearArchive();
      const fq = (document.getElementById('festivalSearchInput')?.value || '').trim().toLowerCase();
      const filteredFests = ALL_FESTIVALS.filter(f => {
        const matchCat = festivalFilterMode === 'ALL' || f.category === festivalFilterMode;
        const matchFq = !fq || (f.en && f.en.toLowerCase().includes(fq)) || (f.te && f.te.toLowerCase().includes(fq)) || (f.desc && f.desc.toLowerCase().includes(fq)) || (f.date && f.date.includes(fq));
        return matchCat && matchFq;
      });

      const cardsHtml = filteredFests.length ? filteredFests.map(f => {
        const fKey = makeFestivalKey(f);
        const safeAttrKey = escapeFestHtml(fKey).replace(/'/g, '&#39;');
        const isExpanded = expandedFestivalKey === fKey || (!expandedFestivalKey && expandedFestivalDate === f.date);
        const dtInfo = formatDateWithDay(f.date);
        const isNat = f.category === 'national';
        const storyParas = (currentLang === 'te' && f.teStory) ? f.teStory : (f.story || [f.desc]);
        return `
          <div onclick="toggleFestivalCard('${f.date}', '${safeAttrKey}')" class="p-3.5 rounded-2xl ${isExpanded ? (isNat ? 'bg-sky-500/15 border border-sky-400/50' : 'bg-amber-500/15 border border-amber-400/50') : 'bg-white/5 border border-white/10'} space-y-2 cursor-pointer transition">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded ${isNat ? 'bg-sky-500/20 text-sky-300' : 'bg-amber-500/20 text-amber-300'}">
                    ${isNat ? '🇮🇳 National' : '🪔 Festival'}
                  </span>
                  <span class="text-[11px] font-semibold text-emerald-300">${dtInfo.dayName}</span>
                </div>
                <div class="text-sm font-sans font-bold text-amber-100 leading-snug mt-1">${f.emoji || (isNat ? '🇮🇳' : '🪔')} ${escapeFestHtml(formatFestivalDisplayTitle(pureScriptText(f.te, f.hi, f.en)))}</div>
                ${currentLang === 'en' ? `<div class="text-xs text-slate-400">${escapeFestHtml(f.te)}</div>` : ''}
              </div>
              <div class="text-right shrink-0">
                <span class="text-[11px] font-mono px-2 py-1 rounded bg-white/10 text-amber-200 block">${dtInfo.datePart}</span>
                <span class="text-[10px] text-sky-300 font-semibold mt-1 block">${isExpanded ? (currentLang === 'te' ? '▲ వివరాలు దాచండి' : '▲ Hide Details') : (currentLang === 'te' ? '▼ వివరాలకు నొక్కండి' : '▼ Tap for Details')}</span>
              </div>
            </div>
            ${isExpanded ? `
              <div class="space-y-2 pt-2 border-t border-white/10">
                <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">📖 ${currentLang === 'te' ? (isNat ? 'ప్రాధాన్యత & వేడుకలు' : 'పురాణ గాథ & ఆచారాలు') : (isNat ? 'Significance & Celebrations' : 'Puranic Story & Observances')}</div>
                ${storyParas.map(para => {
                  const parts = para.split(': ');
                  if (parts.length > 1) {
                    return `<p class="text-xs text-slate-200 leading-relaxed"><strong class="text-amber-200">${escapeFestHtml(parts[0])}:</strong> ${escapeFestHtml(parts.slice(1).join(': '))}</p>`;
                  }
                  return `<p class="text-xs text-slate-200 leading-relaxed">${escapeFestHtml(para)}</p>`;
                }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('') : `<div class="p-4 rounded-2xl bg-white/5 border border-white/10 text-center text-xs text-slate-400">No featured festivals match "${escapeFestHtml(fq)}". Try the 2026–2075 archive search above.</div>`;

      listEl.innerHTML = filterBar + cardsHtml;
    }
// 9. Master Render Function
    let _ptRenderRaf = null;
    function scheduleRenderAll() {
      if (_ptRenderRaf) return;
      _ptRenderRaf = requestAnimationFrame(() => {
        _ptRenderRaf = null;
        _renderAllNow();
      });
    }
    function renderAll() {
      if (document.readyState === 'loading') {
        scheduleRenderAll();
        return;
      }
      _renderAllNow();
    }
    function _renderAllNow() {
      const city = cities[selectedCityIndex] || cities[0];
      const sun = calcSunTimes(selectedDate, city.lat, city.lon, city.tz);
      const isTodaySelected = datePicker.value === todayStr;
      const refMoment = isTodaySelected ? new Date() : new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 1, 0, 0));
      const panchang = getPanchangam(refMoment, city.tz);

      const selDateFmt = selectedDate.toLocaleDateString(currentLang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
      const dateTagTxt = isTodaySelected ? (currentLang === 'te' ? `నేడు • ${selDateFmt}` : `Today • ${selDateFmt}`) : `📅 ${selDateFmt}`;
      document.getElementById('heroCityName').textContent = localizePlaceName(city.name);
      document.getElementById('heroCitySub').textContent = `${dateTagTxt} • ${city.label} • ${city.lat.toFixed(2)}°N, ${city.lon.toFixed(2)}°E`;
      document.getElementById('svgSunrise').textContent = sun.sr.str24;
      document.getElementById('svgNoon').textContent = sun.nn.str24;
      document.getElementById('svgSunset').textContent = sun.ss.str24;
      document.getElementById('cardSunrise').textContent = sun.sr.str12;
      document.getElementById('cardSunset').textContent = sun.ss.str12;
      document.getElementById('cardDaylight').textContent = sun.spanStr;
      document.getElementById('muhurthamCityTag').textContent = localizePlaceName(city.name);

      const isTe = currentLang === 'te';
      const pTitleEl = document.getElementById('panchangTitle');
      if (pTitleEl && panchang.samvatsaram) pTitleEl.textContent = panchang.samvatsaram;
      const panchDateLabel = selectedDate.toLocaleDateString(isTe ? 'te-IN' : 'en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
      document.getElementById('panchangSub').textContent = `📅 ${panchDateLabel} • ${panchang.ayana} • ${panchang.teluguMonth} • ${panchang.paksha}`;
      const pillEl = document.getElementById('siddhantaTransparencyPill');
      if (pillEl) {
        const ayLbl = currentAyanamshaMode === 'surya' ? (isTe ? 'సూర్య సిద్ధాంతం' : 'Surya Siddhanta') : (isTe ? 'చిత్రపక్ష (లాహిరి / దృక్)' : 'Chitrapaksha (Lahiri)');
        const msLbl = currentMasamMode === 'purnimanta' ? (isTe ? 'పూర్ణిమాంతం' : 'Purnimanta') : (isTe ? 'అమాంతం' : 'Amanta');
        const smLbl = currentSampradayaMode === 'vaishnava' ? (isTe ? 'శ్రీ వైష్ణవం' : 'Sri Vaishnava') : (isTe ? 'స్మార్తం' : 'Smarta');
        pillEl.textContent = `🧭 ${ayLbl} • ${msLbl} • ${smLbl}`;
      }
      if (typeof renderPanchangMethodBriefs === 'function') renderPanchangMethodBriefs();
      updateMoonPhaseFromTithi(panchang.tithiIdx, ((panchang.moonSid - panchang.sunSid) % 360 + 360) % 360);
      updateCelestialTelemetry(new Date(), city, panchang);
      renderTeluguRitualSuitability(selectedDate, panchang);
      const tithiNumInPaksha = (panchang.tithiIdx % 15) + 1;
      const NAK_LORDS_EN = ['Ketu','Shukra','Surya','Chandra','Kuja','Rahu','Guru','Shani','Budha'];
      const NAK_LORDS_TE = ['కేతువు','శుక్రుడు','రవి','చంద్రుడు','కుజుడు','రాహువు','గురువు','శని','బుధుడు'];
      const nakLord = (isTe ? NAK_LORDS_TE : NAK_LORDS_EN)[panchang.nakIdx % 9];
      const nakGanaLbl = (isTe ? GANAS_TE : GANAS_EN)[NAK_GANA[panchang.nakIdx]];
      const DISHA_SHOOLA_EN = ['West (Avoid West travel)', 'East (Avoid East travel)', 'North (Avoid North travel)', 'North (Avoid North travel)', 'South (Avoid South travel)', 'West (Avoid West travel)', 'East (Avoid East travel)'];
      const DISHA_SHOOLA_TE = ['పడమర (పడమర ప్రయాణ శూల)', 'తూర్పు (తూర్పు ప్రయాణ శూల)', 'ఉత్తరం (ఉత్తర ప్రయాణ శూల)', 'ఉత్తరం (ఉత్తర ప్రయాణ శూల)', 'దక్షిణం (దక్షిణ ప్రయాణ శూల)', 'పడమర (పడమర ప్రయాణ శూల)', 'తూర్పు (తూర్పు ప్రయాణ శూల)'];
      const cityDow = getCityWeekday(selectedDate, city.tz);
      const dishaStr = (isTe ? DISHA_SHOOLA_TE : DISHA_SHOOLA_EN)[cityDow];
      const angas = [
        { label: isTe ? 'వారం (Vara)' : 'Vara (Weekday)', val: panchang.vara || (isTe ? VARAS_TE[cityDow] : VARAS_EN[cityDow]), timing: `🧭 ${dishaStr}` },
        { label: isTe ? `తిథి (${tithiNumInPaksha}/15)` : `Tithi (${tithiNumInPaksha}/15)`, val: `${panchang.paksha.split(' ')[0]} ${panchang.tithi}`, timing: `${isTe ? 'వరకు:' : 'Up to'} ${panchang.tithiEndStr}, ${isTe ? 'తదుపరి' : 'then'} ${panchang.nextTithi}` },
        { label: isTe ? 'నక్షత్రం' : 'Nakshatram', val: `${panchang.nakshatra} • ${nakLord}`, timing: `${isTe ? 'వరకు:' : 'Up to'} ${panchang.nakEndStr}, ${isTe ? 'తదుపరి' : 'then'} ${panchang.nextNak} (${nakGanaLbl})` },
        { label: isTe ? 'యోగం' : 'Yogam', val: panchang.yoga, timing: `${isTe ? 'వరకు:' : 'Up to'} ${panchang.yogaEndStr}, ${isTe ? 'తదుపరి' : 'then'} ${panchang.nextYoga}` },
        { label: isTe ? 'కరణం' : 'Karanam', val: panchang.karana, timing: `${isTe ? 'వరకు:' : 'Up to'} ${panchang.karanaEndStr}, ${isTe ? 'తదుపరి' : 'then'} ${panchang.nextKarana}` },
        { label: isTe ? 'చంద్ర రాశి' : 'Chandra Rashi (Moon Sign)', val: panchang.rashi, timing: `${isTe ? 'అధిపతి:' : 'Lord:'} ${panchang.rashiLord} (${panchang.moonDeg}°)` }
      ];
      document.getElementById('panchaAngasGrid').innerHTML = angas.map(a => `
        <div class="bg-white/5 rounded-xl px-3 py-2 space-y-0.5">
          <div class="flex items-center justify-between gap-2"><span class="text-xs text-slate-400">${a.label}</span><span class="text-xs font-bold text-amber-200 text-right">${a.val}</span></div>
          <div class="text-[11px] font-mono text-sky-300 text-right">⏱ ${a.timing}</div>
        </div>
      `).join('');
      const ktBox = document.getElementById('krishnaTithiExplainBox');
      if (ktBox && typeof renderKrishnaTithiExplanation === 'function') {
        ktBox.innerHTML = `<div class="p-3 rounded-xl bg-indigo-950/40 border border-indigo-400/30 text-xs text-slate-100 leading-relaxed">${renderKrishnaTithiExplanation(panchang)}</div>`;
      }
      const kalaBox = document.getElementById('kalaVratamSuitabilityBox');
      if (kalaBox) {
        const festsToday = getFestivalsForDate(datePicker.value);
        const tNum = (panchang.tithiIdx % 15) + 1;
        const vratTags = [];
        if (festsToday.length) festsToday.forEach(f => vratTags.push(escapeFestHtml(pureScriptText(f.te, f.hi, f.en))));
        if (tNum === 11) vratTags.push(isTe ? 'ఏకాదశి వ్రతం (ఉపవాసం & విష్ణు ఆరాధన)' : 'Ekadashi Vratam (Fasting & Vishnu Worship)');
        if (tNum === 13) vratTags.push(isTe ? 'ప్రదోష వ్రతం (సాయంత్రం శివారాధన)' : 'Pradosha Vratam (Evening Shiva Puja)');
        if (panchang.tithiIdx === 14) vratTags.push(isTe ? 'పౌర్ణమి వ్రతం & సత్యనారాయణ పూజ' : 'Pournami Vratam & Satyanarayana Puja');
        if (panchang.tithiIdx === 29) vratTags.push(isTe ? 'అమావాస్య పితృ తర్పణం' : 'Amavasya Pitru Tarpanam');
        if (panchang.tithiIdx === 18) vratTags.push(isTe ? 'సంకటహర చతుర్థి గణపతి పూజ' : 'Sankatahara Chaturthi Ganapati Puja');
        if (panchang.tithiIdx === 28) vratTags.push(isTe ? 'మాస శివరాత్రి' : 'Masa Shivaratri');
        if (!vratTags.length) vratTags.push(isTe ? 'నిత్య దేవతార్చన & సంధ్యా దీపారాధన' : 'Nitya Devatarchana & Sandhya Deeparadhana');

        const isRiktaOrAma = (tNum === 4 || tNum === 9 || tNum === 14 || panchang.tithiIdx === 29);
        const smallGoodFit = !isRiktaOrAma
          ? (isTe
            ? '✅ చిన్న శుభ కార్యాలు (కొత్త అధ్యయనం, పూజలు, దానధర్మాలు, సాధారణ ప్రయాణాలు) అభిజిత్ / అమృత ఘడియలలో ప్రారంభించవచ్చు.'
            : '✅ Favorable for small auspicious beginnings (study/learning, puja, charity, routine travel & purchases) during Abhijit or Amrutha Gadiyalu.')
          : (isTe
            ? '⚠️ రిక్తా తిథి / అమావాస్య: పెద్ద నూతన ప్రారంభాలు వాయిదా వేసి జపం, దానం, పితృ/దైవ ఆరాధనకు ప్రాధాన్యత ఇవ్వండి.'
            : '⚠️ Rikta Tithi / Amavasya: Postpone major new launches; ideal for japa, charity, and spiritual observances.');

        kalaBox.innerHTML = `
          <div class="font-bold text-amber-300 text-[11px] uppercase tracking-wider">🪔 ${isTe ? 'నేటి వ్రతాలు & శుభారంభ అనుకూలత' : "Today's Vratams & Small Auspicious Starts"}</div>
          <div class="text-white font-semibold">${vratTags.join(' • ')}</div>
          <div class="text-slate-200 text-[11px] leading-relaxed">${smallGoodFit}</div>
        `;
      }
      document.getElementById('muhurthamList').innerHTML = calcMuhurthams(selectedDate, sun.sr.total, sun.ss.total, city.tz, panchang).map(m => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/5">
          <span class="text-slate-200">${m.name}</span>
          <span class="font-mono text-[11px] px-2 py-0.5 rounded text-right ${m.type==='shubha'?'text-emerald-300 bg-emerald-500/15':m.type==='ashubha'?'text-rose-300 bg-rose-500/15':'text-amber-200 bg-amber-500/15'}">${m.time}</span>
        </div>
      `).join('');

      const janmaIdx = parseInt(userNakSelect.value || '0', 10);
      const count = ((panchang.nakIdx - janmaIdx + 27) % 27) + 1;
      const taraNum = ((count - 1) % 9) + 1;
      const taraDetails = [
        { en: '1. Janma Tara (Birth Star — Caution)', te: '1. జన్మ తార (జాగ్రత్త)', descEn: 'Moon transits your birth star group. Good for spiritual routines & self-care, but avoid risky surgery or major new launches without remedy.', descTe: 'మీ జన్మ నక్షత్ర సమూహం. నిత్య పూజలకు మంచిది, కానీ సాహసోపేత నిర్ణయాలు వాయిదా వేయడం మేలు.' },
        { en: '2. Sampat Tara (Wealth & Prosperity — Auspicious)', te: '2. సంపత్ తార (ధన & శుభ ఫలితం)', descEn: 'Highly favorable for financial decisions, investments, new beginnings, and important meetings.', descTe: 'ఆర్థిక విషయాలు, పెట్టుబడులు, కొత్త పనులు మరియు శుభ కార్యాలకు అత్యంత అనుకూలం.' },
        { en: '3. Vipat Tara (Obstacles — Caution)', te: '3. విపత్ తార (ఆటంకాలు — జాగ్రత్త)', descEn: 'Indicates potential delays or friction. Postpone long travel or major commitments if possible, or chant Vishnu/Shiva stotras.', descTe: 'పనులలో ఆటంకాలు, ఆలస్యం సూచిస్తుంది. ముఖ్య ప్రయాణాలు వాయిదా వేయడం లేదా దైవ ప్రార్థన చేయడం మంచిది.' },
        { en: '4. Kshema Tara (Well-being & Comfort — Good)', te: '4. క్షేమ తార (క్షేమం & సౌఖ్యం — మంచిది)', descEn: 'Supports health, peace of mind, family welfare, home tasks, and steady progress.', descTe: 'ఆరోగ్యం, కుటుంబ క్షేమం, గృహ కార్యక్రమాలు మరియు ప్రశాంతమైన పురోగతికి అనుకూలం.' },
        { en: '5. Pratyak Tara (Resistance — Hurdle)', te: '5. ప్రత్యక్ తార (ప్రతికూలత — జాగ్రత్త)', descEn: 'Minor opposition or misunderstandings may arise. Stick to routine tasks and avoid confrontations.', descTe: 'చిన్నపాటి అభిప్రాయభేదాలు లేదా ప్రతిబంధకాలు ఎదురుకావచ్చు; వాదనలకు దూరంగా ఉండండి.' },
        { en: '6. Sadhana Tara (Achievement — Very Auspicious)', te: '6. సాధన తార (కార్యసిద్ధి — శుభప్రదం)', descEn: 'Excellent for completing pending goals, exams, interviews, spiritual sadhana, and skill work.', descTe: 'పెండింగ్ పనులు పూర్తి చేయడానికి, పరీక్షలు, ఇంటర్వ్యూలు మరియు సాధనకు అద్భుతమైన రోజు.' },
        { en: '7. Naidhana Tara (Severe Caution — Avoid)', te: '7. నైధన తార (అత్యంత జాగ్రత్త — నిషిద్ధం)', descEn: 'Unfavorable for auspicious ceremonies, travel, or major contracts. Observe quiet prayer and charity.', descTe: 'శుభకార్యాలు, కొత్త ఒప్పందాలు, దూర ప్రయాణాలకు అనుకూలం కాదు; దానధర్మాలు, దైవస్మరణ శుభం.' },
        { en: '8. Mitra Tara (Friendship & Support — Good)', te: '8. మిత్ర తార (మిత్ర సహకారం — మంచిది)', descEn: 'Favorable for teamwork, family gatherings, networking, and seeking help from mentors/friends.', descTe: 'మిత్రులు, పెద్దల సహకారం లభిస్తుంది; సామాజిక, కుటుంబ కార్యక్రమాలకు అనుకూలం.' },
        { en: '9. Parama Mitra Tara (Supreme Ally — Best)', te: '9. పరమ మిత్ర తార (అత్యుత్తమ శుభ ఫలితం)', descEn: 'One of the best stars for auspicious events, temple darshan, signing agreements, and starting key projects.', descTe: 'అన్ని శుభకార్యాలు, ఆలయ దర్శనం, ముఖ్య ఒప్పందాలు మరియు నూతన ఆరంభాలకు అత్యుత్తమ తార.' }
      ];
      const td = taraDetails[taraNum - 1];
      const janmaName = isTe ? NAK_TE[janmaIdx] : NAK_EN[janmaIdx];
      const todayNakShort = panchang.nakshatra.split(' (')[0];
      document.getElementById('tarabalamResult').innerHTML = `
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-amber-300">${isTe ? td.te : td.en}</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-sky-300">Cycle ${taraNum}/9 • ${count}/27</span>
          </div>
          <div class="text-[10px] text-slate-400">${isTe ? `జన్మ నక్షత్రం: ${janmaName} ➔ నేటి నక్షత్రం: ${todayNakShort}` : `Janma Nakshatra: ${janmaName} ➔ Day Star: ${todayNakShort}`}</div>
          <p class="text-[11px] text-slate-200 leading-relaxed">${isTe ? td.descTe : td.descEn}</p>
        </div>
      `;

      renderCalendar();
      if (currentLang === "te") enforcePureTeluguDom();
      renderSelectedDateInspector();
      renderFestivals();
      const _tTab = document.getElementById('tab-temples');
      if (_tTab && !_tTab.classList.contains('hidden')) renderTemples();
      }

    ['input', 'change'].forEach(evtName => datePicker.addEventListener(evtName, () => {
      if (!datePicker.value) return;
      selectedDate = new Date(datePicker.value + 'T12:00:00');
      calViewYear = selectedDate.getFullYear();
      calViewMonth = selectedDate.getMonth();
      renderAll();
      if (typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
      if (currentLang === 'te') enforcePureTeluguDom();
    }));

        try {
setAppLanguage(currentLang);
    (function restoreLastActiveTabAndScroll() {
      let targetTab = 'home';
      let isReload = false;
      try {
        const params = new URLSearchParams(window.location.search || '');
        const reqTab = (params.get('tab') || (window.location.hash || '').replace('#', '')).trim();
        const navEntries = (window.performance && performance.getEntriesByType) ? performance.getEntriesByType('navigation') : [];
        isReload = (navEntries.length && navEntries[0].type === 'reload') || (window.performance && performance.navigation && performance.navigation.type === 1);
        const hashTab = (window.location.hash || '').replace('#', '').trim();
        const savedTab = localStorage.getItem('panchtattva_active_tab') || '';
        if (VALID_TABS.includes(reqTab) && (params.has('tab') || (window.location.hash && reqTab !== 'home'))) targetTab = reqTab;
        else if (isReload && VALID_TABS.includes(hashTab)) targetTab = hashTab;
        else if (isReload && VALID_TABS.includes(savedTab)) targetTab = savedTab;
      } catch (e) {}
      switchTab(targetTab, true);
      if (!isReload) {
        window.scrollTo(0, 0);
        return;
      }
      try {
        const savedY = parseInt(sessionStorage.getItem('panchtattva_scroll_' + targetTab) || localStorage.getItem('panchtattva_scroll_' + targetTab) || '0', 10);
        if (savedY > 0) {
          setTimeout(() => window.scrollTo(0, savedY), 80);
          setTimeout(() => window.scrollTo(0, savedY), 350);
        }
      } catch (e) {}
    })();

    } catch (e) { console.warn('Boot init warning:', e); }
    (function setupBackgroundStatePersistence() {
      const saveScrollPos = () => {
        try {
          const curTab = localStorage.getItem('panchtattva_active_tab') || 'home';
          const y = Math.round(window.scrollY || window.pageYOffset || 0);
          sessionStorage.setItem('panchtattva_scroll_' + curTab, String(y));
          localStorage.setItem('panchtattva_scroll_' + curTab, String(y));
        } catch (e) {}
      };
      window.addEventListener('scroll', saveScrollPos, { passive: true });
      window.addEventListener('pagehide', saveScrollPos);
      setTimeout(() => {
      if (typeof recordPtVisitorSession === 'function') recordPtVisitorSession('App Opened');
      if (typeof listenAdminBroadcastPush === 'function') listenAdminBroadcastPush();
    }, 1000);
    if (currentLang === 'te') {
      window.__ptTranslateSelectOptionsOnce = true;
      setTimeout(() => setAppLanguage('te'), 80);
    }
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          saveScrollPos();
        } else {
          try {
            const curTab = localStorage.getItem('panchtattva_active_tab') || 'home';
            const el = document.getElementById('tab-' + curTab);
            if (el && el.classList.contains('hidden')) switchTab(curTab, true);
          } catch (e) {}
        }
      });
    })();
    fetchCityTemperatures();
    tickClocks();
    setInterval(tickClocks, 1000);
    setInterval(fetchCityTemperatures, 30 * 60 * 1000);
    setInterval(() => {
      if (datePicker.value === todayStr) {
        const pTab = document.getElementById('tab-panchangam');
        const cTab = document.getElementById('tab-clock');
        if ((pTab && !pTab.classList.contains('hidden')) || (cTab && !cTab.classList.contains('hidden'))) {
          renderAll();
        }
      }
    }, 15000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        fetchCityTemperatures();
        if (typeof runScheduledSignedInPushCheck === 'function') runScheduledSignedInPushCheck();
        if (typeof runLiveMinuteAlertWatcher === 'function') runLiveMinuteAlertWatcher();
      }
    });

// =========================================================================
    // STORAGE VERSIONING, XSS ESCAPING, WEATHER CACHE & UI PREFERENCES
    // =========================================================================
    const PT_STORAGE_VERSION = 'v32.1';
    (function migratePanchTattvaStorage() {
      try {
        const ver = localStorage.getItem('panchtattva_schema_ver');
        if (ver !== PT_STORAGE_VERSION) {
          localStorage.setItem('panchtattva_schema_ver', PT_STORAGE_VERSION);
        }
      } catch (e) {}
    })();

    function escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    window.toggleAppTheme = () => {
      const isLight = document.body.classList.toggle('theme-light');
      try { localStorage.setItem('panchtattva_theme', isLight ? 'light' : 'dark'); } catch (e) {}
      const btn = document.getElementById('themeToggleBtn');
      if (btn) btn.textContent = isLight ? '🌙' : '☀️';
    };

    function updateFontScaleButtonLabel() {
      const isLg = document.body.classList.contains('te-font-lg');
      const isTe = currentLang === 'te';
      document.documentElement.style.fontSize = isLg ? '115%' : (typeof isElderMode !== 'undefined' && isElderMode ? '115%' : '');
      const btn = document.getElementById('fontScaleBtn');
      if (btn) {
        btn.textContent = isTe ? (isLg ? 'అ-' : 'అ+') : (isLg ? 'A-' : 'A+');
      }
    }

    window.toggleTeluguFontScale = () => {
      const isLg = document.body.classList.toggle('te-font-lg');
      try { localStorage.setItem('panchtattva_te_font', isLg ? 'lg' : 'std'); } catch (e) {}
      updateFontScaleButtonLabel();
    };

    // Restore saved theme, font scale & cached temperatures on startup
    (function restoreSavedPrefsAndCache() {
      try {
        if (localStorage.getItem('panchtattva_theme') === 'light') {
          document.body.classList.add('theme-light');
          const btn = document.getElementById('themeToggleBtn');
          if (btn) btn.textContent = '🌙';
        }
        if (localStorage.getItem('panchtattva_te_font') === 'lg') {
          document.body.classList.add('te-font-lg');
        }
        updateFontScaleButtonLabel();
        const cachedWeather = JSON.parse(localStorage.getItem('panchtattva_weather_cache_v1') || 'null');
        if (cachedWeather && cachedWeather.temps && (Date.now() - cachedWeather.ts) < 30 * 60 * 1000) {
          Object.assign(cityTempCache, cachedWeather.temps);
        }
      } catch (e) {}
    })();

    // Persist weather cache periodically
    setInterval(() => {
      try {
        if (typeof cityTempCache !== 'undefined' && Object.keys(cityTempCache).length > 0) {
          localStorage.setItem('panchtattva_weather_cache_v1', JSON.stringify({ ts: Date.now(), temps: cityTempCache }));
        }
      } catch (e) {}
    }, 30000);

    // Preload temples in background after initial paint so search/yatra stay responsive
    setTimeout(() => { if (typeof ensureTemplesLoaded === 'function') ensureTemplesLoaded(); }, 300);

// =========================================================================
    // OPTION A: WHATSAPP-FRIENDLY PANCHANGAM IMAGE CARD EXPORTER
    // =========================================================================
    window.sharePanchangamCardImage = async () => {
      try {
        const city = cities[selectedCityIndex] || cities[0];
        const sun = calcSunTimes(selectedDate, city.lat, city.lon, city.tz);
        const refMoment = datePicker.value === todayStr ? new Date() : new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 1, 0, 0));
        const p = getPanchangam(refMoment, city.tz);
        const muh = calcMuhurthams(selectedDate, sun.sr.total, sun.ss.total, city.tz, p);
        const brahmaItem = muh.find(m => m.name.includes('Brahma') || m.name.includes('బ్రహ్మ'));
        const abhijitItem = muh.find(m => m.name.includes('Abhijit') || m.name.includes('అభిజిత్'));
        const amruthaItem = muh.find(m => m.name.includes('Amrutha') || m.name.includes('అమృత'));
        const varjyamItem = muh.find(m => m.name.includes('Varjyam') || m.name.includes('వర్జ్యం'));
        const durmItem = muh.find(m => m.name.includes('Durmuhurtham') || m.name.includes('దుర్ముహూర్తం'));
        const rahuItem = muh.find(m => m.name.includes('Rahu') || m.name.includes('రాహు'));
        const yamaItem = muh.find(m => m.name.includes('Yamagandam') || m.name.includes('యమగండం'));
        const gulikaItem = muh.find(m => m.name.includes('Gulika') || m.name.includes('గుళిక'));
        const fests = getFestivalsForDate(datePicker.value);
        const dtInfo = formatDateWithDay(datePicker.value);
        const tNumShare = (p.tithiIdx % 15) + 1;
        const isKrishna = p.tithiIdx >= 15;
        const isTe = currentLang === 'te';
        const festTitle = fests.length
          ? pureScriptText(fests[0].te, fests[0].hi, fests[0].en)
          : (p.tithiIdx === 14 ? (isTe ? 'పౌర్ణమి వ్రతం' : 'Pournami Vratam') : p.tithiIdx === 29 ? (isTe ? 'అమావాస్య తర్పణం' : 'Amavasya Tarpana') : tNumShare === 11 ? (isTe ? 'ఏకాదశి వ్రతం' : 'Ekadashi Vratam') : tNumShare === 13 ? (isTe ? 'ప్రదోష వ్రతం' : 'Pradosha Vratam') : (isTe ? 'నిత్య పంచాంగం & దీపారాధన' : 'Nitya Panchangam & Deeparadhana'));

        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1720;
        const ctx = canvas.getContext('2d');

        // Rich Royal Cosmic & Temple Gold Background
        const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1720);
        bgGrad.addColorStop(0, '#070b1e');
        bgGrad.addColorStop(0.5, '#131b3a');
        bgGrad.addColorStop(1, '#090e24');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1080, 1720);

        // Decorative Mandala Glow in Top-Right
        const radGlow = ctx.createRadialGradient(900, 170, 20, 900, 170, 240);
        radGlow.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
        radGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = radGlow;
        ctx.beginPath();
        ctx.arc(900, 170, 240, 0, Math.PI * 2);
        ctx.fill();

        // Double Gold Ornamental Border
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 28, 1024, 1664);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(42, 42, 996, 1636);

        // Header Emblem & Title
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(106, 114, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#070b1e';
        ctx.font = 'bold 34px serif';
        ctx.fillText('ఓం', 82, 126);

        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText(isTe ? 'పంచతత్త్వ • దిన పంచాంగం' : 'PanchTattva • Daily Panchangam', 164, 112);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 26px sans-serif';
        ctx.fillText(`${localizePlaceName(city.name)}  •  ${dtInfo.full}`, 164, 152);

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(`${p.samvatsaram || 'Sri Parabhava Nama Samvatsaram'}  •  ${p.ayana}  •  ${p.teluguMonth}`, 70, 212);

        const wrapText = (text, x, y, maxW, lineH, maxLines = 2) => {
          const words = String(text).split(' ');
          let line = '';
          let lineCount = 0;
          for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            if (ctx.measureText(testLine).width > maxW && n > 0) {
              if (lineCount >= maxLines - 1) {
                const clipped = line.trim();
                ctx.fillText(clipped.length > 3 ? clipped.slice(0, -1) + '…' : clipped, x, y);
                return;
              }
              ctx.fillText(line.trim(), x, y);
              line = words[n] + ' ';
              y += lineH;
              lineCount++;
            } else {
              line = testLine;
            }
          }
          ctx.fillText(line.trim(), x, y);
        };

        const rows = [
          [isTe ? 'తిథి & పక్షం' : 'TITHI & PAKSHA', `${p.paksha} • ${p.tithi} (${isTe ? 'వరకు' : 'Ends'}: ${p.tithiEndStr})`],
          [isTe ? 'వారము & పక్ష వివరణ' : 'VARA & LUNAR PHASE', `${p.vara || ''} • ` + (isKrishna ? (isTe ? `కృష్ణ పక్షం (పౌర్ణమి తర్వాత ${p.tithiIdx - 14}వ రోజు)` : `Krishna Paksha (Waning Moon, Day ${p.tithiIdx - 14} after Pournami)`) : (isTe ? `శుక్ల పక్షం (${p.tithiIdx + 1}వ తిథి)` : `Shukla Paksha (Waxing Moon, Tithi ${p.tithiIdx + 1})`))],
          [isTe ? 'నక్షత్రం & పాదం' : 'NAKSHATRA & PADA', `${p.nakshatra} (${isTe ? 'వరకు' : 'Ends'}: ${p.nakEndStr})`],
          [isTe ? 'యోగం & కరణం' : 'YOGAM & KARANAM', `${isTe ? 'యోగం' : 'Yogam'}: ${p.yoga}  •  ${isTe ? 'కరణం' : 'Karanam'}: ${p.karana}`],
          [isTe ? 'చంద్ర రాశి & అధిపతి' : 'CHANDRA RASHI & LORD', `${p.rashi}  •  ${isTe ? 'అధిపతి' : 'Lord'}: ${p.rashiLord} (${p.moonDeg}°)`],
          [isTe ? 'సూర్యోదయం / సూర్యాస్తమయం' : 'SUNRISE / SUNSET / DAYLIGHT', `🌅 ${sun.sr.str12}   •   🌇 ${sun.ss.str12}   •   ${sun.spanStr}`],
          [isTe ? 'బ్రహ్మ & అభిజిత్ ముహూర్తం' : 'BRAHMA & ABHIJIT MUHURTHAM', `${isTe ? 'బ్రహ్మ' : 'Brahma'}: ${brahmaItem ? brahmaItem.time : '--'}   |   ${isTe ? 'అభిజిత్' : 'Abhijit'}: ${abhijitItem ? abhijitItem.time : '--'}`],
          [isTe ? 'అమృత ఘడియలు & వర్జ్యం' : 'AMRUTHA GADIYALU & VARJYAM', `${isTe ? 'అమృత' : 'Amrutha'}: ${amruthaItem ? amruthaItem.time : '--'}   |   ${isTe ? 'వర్జ్యం' : 'Varjyam'}: ${varjyamItem ? varjyamItem.time : '--'}`],
          [isTe ? 'రాహు కాలం & యమగండం' : 'RAHU KALAM & YAMAGANDAM', `⛔ ${isTe ? 'రాహు' : 'Rahu'}: ${rahuItem ? rahuItem.time : '--'}   |   ${isTe ? 'యమగండం' : 'Yama'}: ${yamaItem ? yamaItem.time : '--'}`],
          [isTe ? 'దుర్ముహూర్తం, గుళిక & విశేషం' : 'DURMUHURTHAM, GULIKA & FESTIVAL', `⚠️ ${durmItem ? durmItem.time : '--'}  |  ${isTe ? 'గుళిక' : 'Gulika'}: ${gulikaItem ? gulikaItem.time : '--'}  •  🪔 ${festTitle}`]
        ];

        let yPos = 266;
        rows.forEach(([k, v]) => {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
          ctx.fillRect(64, yPos - 28, 952, 122);
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(64, yPos - 28, 952, 122);

          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText(k, 88, yPos);

          ctx.fillStyle = '#f8fafc';
          ctx.font = '600 24px sans-serif';
          wrapText(v, 88, yPos + 38, 904, 30, 2);
          yPos += 138;
        });

        ctx.fillStyle = '#94a3b8';
        ctx.font = '21px sans-serif';
        const modeTxt = currentAyanamshaMode === 'surya' ? 'Surya Siddhanta' : 'Lahiri (Drik)';
        ctx.fillText(`PanchTattva • ${modeTxt} Almanac, Jyothishyam & Sacred Temples`, 64, 1660);

        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], `PanchTattva-${datePicker.value}.png`, { type: 'image/png' });
          if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ files: [file], title: `PanchTattva ${datePicker.value}` });
              return;
            } catch (e) {}
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `PanchTattva-${datePicker.value}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        }, 'image/png');
      } catch (e) {
        console.warn('Share card error:', e);
      }
    };

    // =========================================================================
    // OPTION C: CLOCK TAB AT-A-GLANCE & EKADASHI/FESTIVAL/RAHU KALAM ALERTS
    // =========================================================================
    let remindersEnabled = false;
    try { remindersEnabled = localStorage.getItem('panchtattva_reminders_on') === '1'; } catch (e) {}

    window.togglePanchTattvaReminders = async () => {
      if (!remindersEnabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      remindersEnabled = !remindersEnabled;
      try { localStorage.setItem('panchtattva_reminders_on', remindersEnabled ? '1' : '0'); } catch (e) {}
      updateClockGlanceAndReminders();
    };

    function findNextEkadashi(refDateObj) {
      const base = new Date(refDateObj.getFullYear(), refDateObj.getMonth(), refDateObj.getDate(), 12, 0, 0);
      for (let d = 0; d <= 20; d++) {
        const probe = new Date(base.getTime() + d * 86400000);
        const p = getPanchangam(probe, 'Asia/Kolkata');
        if (p.tithiIdx === 10 || p.tithiIdx === 25) {
          const iso = `${probe.getFullYear()}-${String(probe.getMonth() + 1).padStart(2, '0')}-${String(probe.getDate()).padStart(2, '0')}`;
          return { daysAway: d, dateStr: iso, paksha: p.paksha };
        }
      }
      return null;
    }

    function updateClockGlanceAndReminders() {
      const isTe = currentLang === 'te';
      const city = cities[selectedCityIndex] || cities[0];
      const now = new Date();
      const isTodaySel = datePicker.value === todayStr;
      const refDt = isTodaySel ? now : new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 1, 0, 0));
      const sun = calcSunTimes(selectedDate, city.lat, city.lon, city.tz);
      const p = getPanchangam(refDt, city.tz);
      const muh = calcMuhurthams(now, sun.sr.total, sun.ss.total);
      const rahuItem = muh.find(m => m.name.includes('Rahu') || m.name.includes('రాహు'));

      const gHdr = document.getElementById('glanceHdrTitle');
      if (gHdr) gHdr.textContent = isTe ? '⚡ నేటి ముఖ్య విశేషాలు • పంచాంగం & యాత్ర' : '⚡ TODAY AT A GLANCE • PANCHANGAM & YATRA';
      const gTithiLbl = document.getElementById('glanceTithiLbl');
      if (gTithiLbl) gTithiLbl.textContent = isTe ? 'తిథి & నక్షత్రం' : 'Tithi & Nakshatra';
      const gTithiVal = document.getElementById('glanceTithiVal');
      if (gTithiVal) gTithiVal.textContent = `${p.tithi} • ${p.nakshatra.split(' (')[0]}`;

      const gRahuLbl = document.getElementById('glanceRahuLbl');
      if (gRahuLbl) gRahuLbl.textContent = isTe ? 'రాహు కాలం' : 'Rahu Kalam';
      const gRahuVal = document.getElementById('glanceRahuVal');
      if (gRahuVal) gRahuVal.textContent = rahuItem ? rahuItem.time : '--';

      const amrStr = calcAmruthaGadiyalu(now, sun.sr.total, sun.ss.total);
      const gAmrLbl = document.getElementById('glanceAmruthaLbl');
      if (gAmrLbl) gAmrLbl.textContent = isTe ? 'అమృత ఘడియలు' : 'Amrutha Gadiyalu';
      const gAmrVal = document.getElementById('glanceAmruthaVal');
      if (gAmrVal) gAmrVal.textContent = amrStr;

      const bellBtn = document.getElementById('reminderBellBtn');
      if (bellBtn) {
        bellBtn.textContent = remindersEnabled
          ? (isTe ? '🔔 రిమైండర్లు: ఆన్' : '🔔 Reminders: On')
          : (isTe ? '🔔 రిమైండర్లు: ఆఫ్' : '🔔 Reminders: Off');
      }

      const ek = findNextEkadashi(now);
      const nextFest = findNextUpcomingFestival(now);
      const alertBanner = document.getElementById('upcomingAlertsBanner');
      if (alertBanner) {
        const ekText = ek
          ? (ek.daysAway === 0
            ? (isTe ? 'నేడు ఏకాదశి వ్రతం' : 'Ekadashi Vratam Today')
            : (isTe ? `తదుపరి ఏకాదశి: ${ek.dateStr} (${ek.daysAway} రోజుల్లో)` : `Next Ekadashi: ${ek.dateStr} (in ${ek.daysAway}d)`))
          : '';
        alertBanner.textContent = `🪔 ${nextFest.name} (${nextFest.when})  •  ${ekText}`;
      }

      if (remindersEnabled && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        const todayKey = `pt_notif_${todayStr}`;
        if (!sessionStorage.getItem(todayKey)) {
          sessionStorage.setItem(todayKey, '1');
          try {
            new Notification('PanchTattva Daily Panchangam', {
              body: `${p.tithi} • ${p.nakshatra} | Rahu Kalam: ${rahuItem ? rahuItem.time : '--'}`
            });
          } catch (e) {}
        }
      }
    }

    const _origTickClocks = tickClocks;
    tickClocks = function() {
      _origTickClocks();
      try { updateClockGlanceAndReminders(); } catch (e) {}
    };

(function restoreSharedLocationOnBoot() {
      try {
        const savedLoc = JSON.parse(localStorage.getItem('panchtattva_shared_loc_v1') || 'null');
        if (savedLoc && savedLoc.name && typeof savedLoc.lat === 'number' && typeof savedLoc.lon === 'number') {
          syncLocationAcrossAllTabs(savedLoc.lat, savedLoc.lon, savedLoc.name, savedLoc.tz || 'Asia/Kolkata');
        }
      } catch (e) {}
    })();


(function ensureBackgroundImageApplied() {
  function applyBg() {
    const isLight = document.body.classList.contains('theme-light');
    const overlay = isLight
      ? 'linear-gradient(180deg, rgba(255, 251, 235, 0.55) 0%, rgba(248, 250, 252, 0.65) 100%)'
      : 'linear-gradient(180deg, rgba(8, 12, 28, 0.34) 0%, rgba(10, 14, 30, 0.42) 55%, rgba(6, 9, 20, 0.50) 100%)';
    const imgUrl = 'url("bg-panchtattva.jpg")';
    document.documentElement.style.backgroundImage = `${overlay}, ${imgUrl}`;
    document.documentElement.style.backgroundSize = 'cover, cover';
    document.documentElement.style.backgroundPosition = 'center center, center center';
    document.documentElement.style.backgroundRepeat = 'no-repeat, no-repeat';
    document.documentElement.style.backgroundAttachment = 'fixed, fixed';
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyBg);
  } else {
    applyBg();
  }
  window.addEventListener('load', applyBg);
  const obs = new MutationObserver(applyBg);
  if (document.body) obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();



    // ==========================================================================
    // FEATURE ENHANCEMENTS: SW UPDATE, SMART GPS ALERTS, STOTRAM DRAWER,
    // MOON PHASE WIDGET & 2026–2075 FESTIVAL/VRATAM QUICK-SEARCH
    // ==========================================================================
    let _pendingSwReg = null;
    let _swUpdateApplying = false;

    function lockAppBehindUpdatePopup() {
      const modal = document.getElementById('swUpdateBanner');
      if (!modal) return;
      modal.classList.remove('hidden');
      document.documentElement.classList.add('overflow-hidden');
      document.body.classList.add('overflow-hidden');
    }

    function unlockAppAfterUpdatePopup() {
      const modal = document.getElementById('swUpdateBanner');
      if (modal) modal.classList.add('hidden');
      document.documentElement.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    }

    window.applyPendingServiceWorkerUpdate = async () => {
      if (_swUpdateApplying) return;
      _swUpdateApplying = true;
      const btn = document.getElementById('swUpdateActionBtn');
      const desc = document.getElementById('swUpdateDesc');
      if (btn) {
        btn.disabled = true;
        btn.textContent = '⏳ Updating App...';
      }
      if (desc) {
        desc.textContent = 'A new update is available. Ensure to update to use more features and bug fixes. Applying update now...';
      }
      try {
        if ('serviceWorker' in navigator) {
          const reg = _pendingSwReg || await navigator.serviceWorker.getRegistration();
          if (reg) {
            try { await reg.update(); } catch (e) {}
            if (reg.waiting) {
              reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
          }
        }
      } catch (e) {}
      setTimeout(() => {
        window.location.reload();
      }, 450);
    };

    (function wireServiceWorkerUpdateBanner() {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (_swUpdateApplying) {
          unlockAppAfterUpdatePopup();
          window.location.reload();
        }
      });
      navigator.serviceWorker.ready.then((reg) => {
        _pendingSwReg = reg;
        if (reg.waiting) {
          lockAppBehindUpdatePopup();
        }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              _pendingSwReg = reg;
              lockAppBehindUpdatePopup();
            }
          });
        });
      }).catch(() => {});
    })();

    // --- SMART GPS ALERTS ---
    const SMART_ALERT_DEFAULTS = {
      rahuStart: true,
      amrutha: true,
      vratam: true,
      sandhya: true
    };

    function getSmartAlertPrefs() {
      try {
        const saved = JSON.parse(localStorage.getItem('panchtattva_smart_alerts_v1') || 'null');
        return { ...SMART_ALERT_DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}) };
      } catch (e) {
        return { ...SMART_ALERT_DEFAULTS };
      }
    }

    window.toggleSmartAlertKey = (key) => {
      const prefs = getSmartAlertPrefs();
      prefs[key] = !prefs[key];
      try { localStorage.setItem('panchtattva_smart_alerts_v1', JSON.stringify(prefs)); } catch (e) {}
      if (prefs[key] && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try { Notification.requestPermission(); } catch (e) {}
      }
      renderSmartGpsAlerts();
    };

    function renderSmartGpsAlerts() {
      const grid = document.getElementById('smartAlertTogglesGrid');
      const sumEl = document.getElementById('smartAlertNextSummary');
      if (!grid) return;

      const isTe = currentLang === 'te';
      const city = cities[selectedCityIndex] || cities[0];
      const now = new Date();
      const sun = calcSunTimes(selectedDate, city.lat, city.lon, city.tz);
      const p = getPanchangam(selectedDate, city.tz);
      const muh = calcMuhurthams(selectedDate, sun.sr.total, sun.ss.total);
      const rahuItem = muh.find(m => m.name.includes('Rahu') || m.name.includes('రాహు'));
      const rahuStartStr = rahuItem ? (rahuItem.time.split('–')[0] || rahuItem.time).trim() : '--';
      const amrStr = calcAmruthaGadiyalu(selectedDate, sun.sr.total, sun.ss.total);
      const sandhyaStr = sun.ss.str12;
      const tNum = (p.tithiIdx % 15) + 1;
      const vratLabel = tNum === 11
        ? (isTe ? 'ఏకాదశి వ్రతం' : 'Ekadashi Vratam')
        : tNum === 13
          ? (isTe ? 'ప్రదోష వ్రతం' : 'Pradosha Vratam')
          : p.tithiIdx === 14
            ? (isTe ? 'పౌర్ణమి వ్రతం' : 'Pournami Vratam')
            : p.tithiIdx === 29
              ? (isTe ? 'అమావాస్య తర్పణం' : 'Amavasya Tarpana')
              : (isTe ? `${p.tithi} • నిత్య పూజ` : `${p.tithi} • Nitya Puja`);

      const prefs = getSmartAlertPrefs();
      const rows = [
        {
          key: 'rahuStart',
          icon: '⛔',
          title: isTe ? 'రాహు కాలం ప్రారంభం' : 'Rahu Kalam Start',
          timeStr: rahuStartStr
        },
        {
          key: 'amrutha',
          icon: '✨',
          title: isTe ? 'అమృత ఘడియలు' : 'Amrutha Gadiyalu',
          timeStr: amrStr
        },
        {
          key: 'vratam',
          icon: '🪔',
          title: isTe ? 'ఏకాదశి / ప్రదోషం / వ్రతం' : 'Ekadashi / Pradosham / Vratam',
          timeStr: vratLabel
        },
        {
          key: 'sandhya',
          icon: '🌇',
          title: isTe ? 'సంధ్యా దీపారాధన (సూర్యాస్తమయం)' : 'Sandhya Deeparadhana (Sunset)',
          timeStr: sandhyaStr
        }
      ];

      if (sumEl) {
        sumEl.textContent = `🌅 ${sun.sr.str12} • 🌇 ${sandhyaStr}`;
      }

      grid.innerHTML = rows.map(r => {
        const enabled = Boolean(prefs[r.key]);
        return `
          <button type="button" onclick="toggleSmartAlertKey('${r.key}')" class="w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left ${enabled ? 'bg-amber-500/15 border-amber-400/35 text-white' : 'bg-white/5 border-white/10 text-slate-400'}">
            <div class="min-w-0">
              <div class="font-bold text-xs">${r.icon} ${r.title}</div>
              <div class="text-[10px] font-mono text-amber-200 mt-0.5">${r.timeStr}</div>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${enabled ? 'bg-emerald-500/25 text-emerald-300 font-bold' : 'bg-white/10 text-slate-400'}">
              ${enabled ? (isTe ? 'ఆన్' : 'ON') : (isTe ? 'ఆఫ్' : 'OFF')}
            </span>
          </button>
        `;
      }).join('');
    }

    // --- MOON PHASE WIDGET + 2026–2075 FESTIVAL SEARCH ---
    function renderMoonPhaseWidget() {
      const emojiEl = document.getElementById('moonWidgetEmoji');
      const detailEl = document.getElementById('moonWidgetDetail');
      const illumEl = document.getElementById('moonWidgetIllum');
      if (!emojiEl || !detailEl) return;
      const city = cities[selectedCityIndex] || cities[0];
      const p = getPanchangam(selectedDate, city.tz);
      const elong = ((p.moonSid - p.sunSid) % 360 + 360) % 360;
      const info = getMoonPhaseInfoFromTithi(p.tithiIdx, elong);
      const pct = Math.round(info.illum * 100);
      emojiEl.textContent = info.emoji;
      detailEl.textContent = `${currentLang === 'te' ? info.labelTe : info.labelEn} • ${p.tithi} • ${p.nakshatra}`;
      if (illumEl) illumEl.textContent = `${pct}% ${info.waxing ? 'Waxing' : 'Waning'}`;
    }

    window.renderFiftyYearSearchResults = (rawQuery) => {
      const resBox = document.getElementById('fiftyYearSearchResults');
      if (!resBox) return;
      const qRaw = (rawQuery ?? document.getElementById('fiftyYearFestSearchInput')?.value ?? '').trim();
      const q = qRaw.toLowerCase();
      if (!q) {
        resBox.innerHTML = '';
        return;
      }
      const isTe = currentLang === 'te';
      const matches = [];
      let totalMatches = 0;
      for (let y = 2026; y <= 2075; y++) {
        const yList = FEST_50YR[String(y)] || [];
        for (const item of yList) {
          const meta = FEST_META[item.key] || { te: item.key, en: item.key, desc: '' };
          const hay = `${item.date} ${item.key} ${meta.en || ''} ${meta.te || ''} ${meta.desc || ''}`.toLowerCase();
          if (hay.includes(q)) {
            totalMatches++;
            if (matches.length < 25) {
              matches.push({
                date: item.date,
                emoji: meta.emoji || (meta.category === 'national' ? '🇮🇳' : '🪔'),
                label: (isTe ? meta.te : meta.en) || meta.en || item.key,
                desc: meta.desc || ''
              });
            }
          }
        }
      }
      if (!totalMatches) {
        const safeQ = escapeFestHtml(qRaw);
        resBox.innerHTML = `<div class="text-[11px] text-slate-400 p-2 rounded-xl bg-white/5">${isTe ? `2026–2075 మధ్య "${safeQ}" కు సరిపోలే పండుగ లేదా వ్రతం కనుగొనబడలేదు.` : `No matching festival or Vratam found across 2026–2075 for "${safeQ}".`}</div>`;
        return;
      }
      const rowsHtml = matches.map(m => {
        const safeDate = escapeFestHtml(m.date);
        const safeLabel = escapeFestHtml(m.label);
        const safeDesc = escapeFestHtml(m.desc);
        return `
        <div onclick="jumpToFestivalDate('${safeDate}')" class="cursor-pointer flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 hover:bg-indigo-500/20 border border-white/10 text-[11px]">
          <div class="flex items-center gap-2 min-w-0">
            <span class="shrink-0 text-sm leading-none">${m.emoji}</span>
            <div class="min-w-0">
              <div class="font-bold text-white truncate">${safeLabel}</div>
              ${m.desc ? `<div class="text-[10px] text-slate-400 truncate">${safeDesc}</div>` : ''}
            </div>
          </div>
          <span class="font-mono text-amber-300 font-bold shrink-0">${safeDate}</span>
        </div>
      `;
      }).join('');
      const capNotice = totalMatches > 25
        ? `<div class="text-[10px] text-amber-200/80 px-2 pt-1">${isTe ? `మొత్తం ${totalMatches} ఫలితాలలో మొదటి 25 చూపబడుతున్నాయి — మరింత ఖచ్చితంగా వెతకండి.` : `Showing first 25 of ${totalMatches} matches — refine your search to narrow down.`}</div>`
        : '';
      resBox.innerHTML = rowsHtml + capNotice;
    };

    const _origRenderAllForEnh = typeof renderAll === 'function' ? renderAll : null;
    if (_origRenderAllForEnh) {
      const _prevRenderAll = renderAll;
      renderAll = function() {
        _prevRenderAll();
        try { renderSmartGpsAlerts(); } catch (e) {}
        try { renderMoonPhaseWidget(); } catch (e) {}
      };
    }

    setTimeout(() => {
      
      try { renderSmartGpsAlerts(); } catch (e) {}
      try { renderMoonPhaseWidget(); } catch (e) {}
    }, 120);


    const DEITY_MANTRAS_LIBRARY = [{"id": "venkateswara", "nameEn": "Venkateswara & Vishnu", "nameTe": "శ్రీ వేంకటేశ్వర & విష్ణువు", "emoji": "🪷", "items": [{"cat": "SLOKA", "titleEn": "Sri Venkateswara Suprabhatham (Complete 29 Dawn Slokas)", "titleTe": "శ్రీ వేంకటేశ్వర సుప్రభాతం (సంపూర్ణ 29 ప్రాతః శ్లోకాలు)", "meaningEn": "Sacred dawn awakening verses invoking Lord Srinivasa, Goddess Padmavathi, Garuda, and the celestial assembly on Seshachalam.", "meaningTe": "తిరుమల శేషాద్రిపై శ్రీనివాసుడు, పద్మావతి అమ్మవారు, గరుత్మంతుడు మరియు దేవగణాలను మేల్కొలిపే ప్రాతః సుప్రభాత శ్లోకాలు.", "entries": [{"te": "కౌసల్యా సుప్రజా రామా పూర్వా సంధ్యా ప్రవర్తతే |\nఉత్తిష్ఠ నరశార్దూల కర్తవ్యం దైవమాహ్నికమ్ ॥ 1 ॥", "en": "Kausalya Supraja Rama Purva Sandhya Pravartate |\nUttishtha Narashardula Kartavyam Daivamahnikam || 1 || (O Rama, noble son of Kausalya, early dawn has arrived; arise, O lion among men, and perform sacred morning duties.)"}, {"te": "మాతా సమస్త జగతాం మధుకైటభారేః\nవక్షోవిహారిణి మనోహర దివ్యమూర్తే |\nశ్రీస్వామిని శ్రితజనప్రియ దానశీలే\nశ్రీవేంకటేశ దయితే తవ సుప్రభాతమ్ ॥ 2 ॥", "en": "Mata Samasta Jagatam Madhu-Kaitabhareh |\nVakshoviharini Manohara Divya-Murte |\nSri-Svamini Shrita-Jana-Priya Dana-Shile |\nSri-Venkatesha Dayite Tava Suprabhatam || 2 || (O Mother of all worlds, dwelling on the chest of the slayer of Madhu and Kaitabha, of charming divine form and generous nature dear to devotees—consort of Sri Venkatesha, auspicious dawn to You.)"}, {"te": "తవ సుప్రభాతమరవింద విలోచనే\nభవతు ప్రసన్నముఖచంద్ర విలోకనే |\nవిధౌ గజానన మహేశ్వర సిద్ధకామాః\nబాహంతరే మధుకరాః కలగాననాదాః ॥ 3 ॥", "en": "Tava Suprabhatam-Aravinda-Vilochane |\nBhavatu Prasanna-Mukha-Chandra-Vilokane |\nVidhau Gajananah Maheshvara Siddhakamah |\nBahantare Madhukarah Kala-Gananadah || 3 || (O lotus-eyed Mother with a serene moon-like face, auspicious dawn to You; at dawn Ganesha, Shiva, and realized souls await Your grace while bees hum sweet melodies outside.)"}, {"te": "కమలాకుచ చూచుక కుంకుమతో\nనియతారుణితాతుల నీలతనో |\nకమలాయత లోచన లోకపతే\nవిజయీభవ వేంకటశైలపతే ॥ 4 ॥", "en": "Kamala-Kucha Chuchuka Kumkumatoh |\nNiyatarunitatula Nilatano |\nKamalayata Lochana Lokapate |\nVijayibhava Venkatashailapate || 4 || (O dark-hued Lord tinted with kumkum from Kamala's embrace, wide lotus-eyed Lord of the worlds—be ever victorious, O Lord of Venkatachala.)"}, {"te": "చతురానన వేదపురాణ సురార్చిత\nమహేశ్వర మానస భద్రపద |\nజగదేక మహీపతి భూషణభూత\nవిజయీభవ వేంకటశైలపతే ॥ 5 ॥", "en": "Chaturanana Veda-Purana Surarchita |\nMaheshvara Manasa Bhadrapada |\nJagadeka Mahipati Bhushanabhuta |\nVijayibhava Venkatashailapate || 5 || (Worshipped by Brahma, the Vedas, Puranas, and celestials, dwelling in Maheshvara's serene mind and adorning the earth—be victorious, O Lord of Venkatachala.)"}, {"te": "సురనాథ శిరోమణి సిక్తజటా\nసరసిరుహోదర శోభనపాద |\nగిరిజాపతి పూజిత పద్మపదా\nవిజయీభవ వేంకటశైలపతే ॥ 6 ॥", "en": "Suranatha Shiromani Sikta-Jata |\nSarasiruhodara Shobhanapada |\nGirijapati Pujita Padmapada |\nVijayibhava Venkatashailapate || 6 || (With locks bathed by the crest-waters of Shiva, lotus-like soles worshipped by Parvati's consort—be victorious, O Lord of Venkatachala.)"}, {"te": "మధుకైటభ విద్విష వక్షస్థల\nమణిభూషిత శంఖ గదాంబుజభృత్ |\nకరుణారస సాగర కామదయా\nవిజయీభవ వేంకటశైలపతే ॥ 7 ॥", "en": "Madhu-Kaitabha Vidvisha Vakshasthala |\nManibhushita Shankha Gada-Ambujabhrit |\nKarunarasa Sagara Kamadaya |\nVijayibhava Venkatashailapate || 7 || (Adorned with jewels on the chest of the foe of Madhu and Kaitabha, bearing conch, mace, and lotus, ocean of compassion—be victorious, O Lord of Venkatachala.)"}, {"te": "అఖిలాండ జగత్పతి శక్తియుత\nప్రణతార్తి హరాయత దివ్యమతే |\nవిమలామల మూర్తి నిరంతరయా\nవిజయీభవ వేంకటశైలపతే ॥ 8 ॥", "en": "Akhilanda Jagatpati Shaktiyuta |\nPranatarti Harayata Divyamate |\nVimalamala Murti Nirantaraya |\nVijayibhava Venkatashailapate || 8 || (United with supreme Shakti as Lord of all universes, dispeller of devotees' distress with boundless divine wisdom—be victorious, O Lord of Venkatachala.)"}, {"te": "కలికల్మష నాశన కల్పతరో\nకమలాపతి కేశవ కారుణిక |\nకలితాఖిల భక్త మనోరథదా\nవిజయీభవ వేంకటశైలపతే ॥ 9 ॥", "en": "Kali-Kalmasha Nashana Kalpataro |\nKamalapati Keshava Karunika |\nKalitakhila Bhakta Manorathada |\nVijayibhava Venkatashailapate || 9 || (Wish-granting Kalpataru destroying the blemishes of Kali Yuga, compassionate Keshava, fulfiller of devotees' pure wishes—be victorious, O Lord of Venkatachala.)"}, {"te": "అమరేంద్ర విభూషణ మౌళిమణే\nకరుణామృత వర్షిణ నిత్యవిభో |\nసురసేవిత పంకజ పాదతలా\nవిజయీభవ వేంకటశైలపతే ॥ 10 ॥", "en": "Amarendra Vibhushana Maulimane |\nKarunamrita Varshina Nityavibho |\nSurasevita Pankaja Padatala |\nVijayibhava Venkatashailapate || 10 || (Crest-jewel of the immortals, showering nectar of compassion with eternal glory, with lotus feet served by devas—be victorious, O Lord of Venkatachala.)"}, {"te": "భవసాగర తారణ కరణమణి\nభయశోక వినాశన సుందరతను |\nభవతాప నివారణ భక్తనిధే\nవిజయీభవ వేంకటశైలపతే ॥ 11 ॥", "en": "Bhavasagara Tarana Karanamani |\nBhaya-Shoka Vinashana Sundaratanu |\nBhavatapa Nivarana Bhaktanidhe |\nVijayibhava Venkatashailapate || 11 || (Gem that ferries across the ocean of samsara, dispeller of fear and grief with radiant form, treasure of devotees—be victorious, O Lord of Venkatachala.)"}, {"te": "గరుడాసన గరుడధ్వజ గరుడగమన\nగరుడోపరి శోభిత దివ్యతను |\nగరుడాధిప శేఖర గౌరవదా\nవిజయీభవ వేంకటశైలపతే ॥ 12 ॥", "en": "Garudasana Garudadhvaja Garudagamana |\nGarudopari Shobhita Divyatanu |\nGarudadhipa Shekhara Gauravada |\nVijayibhava Venkatashailapate || 12 || (Seated on Garuda, with Garuda on Your banner and swift as Garuda, radiant in divine form—be victorious, O Lord of Venkatachala.)"}, {"te": "విధిశంకర విష్ణు మునీంద్రనుత\nవిబుధాధిప పూజిత పాదయుగ |\nవిపదాం గణఖండన విశ్వపతే\nవిజయీభవ వేంకటశైలపతే ॥ 13 ॥", "en": "Vidhi-Shankara Vishnu Munindranuta |\nVibudhadhipa Pujita Padayuga |\nVipadam Ganakhindana Vishvapate |\nVijayibhava Venkatashailapate || 13 || (Praised by Brahma, Shiva, Vishnu, and great sages, with feet worshipped by Indra, breaker of all calamities—be victorious, O Lord of Venkatachala.)"}, {"te": "మృదుపంకజ పాదసరోజయుగ\nమృదుభాషణ మంగళ మూర్తిమతే |\nమృదుచిత్త వినోదన మంగళదా\nవిజయీభవ వేంకటశైలపతే ॥ 14 ॥", "en": "Mridu-Pankaja Padasarojayuga |\nMridu-Bhashana Mangala Murtimate |\nMridu-Chitta Vinodana Mangalada |\nVijayibhava Venkatashailapate || 14 || (With soft lotus-like feet, gentle speech, auspicious form, and soothing grace for gentle hearts—be victorious, O Lord of Venkatachala.)"}, {"te": "శ్రుతిమస్తక భూషణ శోభితభృత్\nశ్రుతిశాస్త్ర పురాణ సువేద్యపద |\nశ్రుతిసార మహాత్మక శ్రేష్ఠగుణ\nవిజయీభవ వేంకటశైలపతే ॥ 15 ॥", "en": "Shruti-Mastaka Bhushana Shobhitabhrit |\nShruti-Shastra Purana Suvedyapada |\nShruti-Sara Mahatmaka Shreshthaguna |\nVijayibhava Venkatashailapate || 15 || (Crowning glory of the Upanishads, known through Vedas, shastras, and Puranas, embodiment of Vedic essence—be victorious, O Lord of Venkatachala.)"}, {"te": "జగదేక గురో జగదీశ ప్రభో\nజగదంతర భూత జగత్సవితః |\nజగదద్భుత వైభవ జాగృతయే\nవిజయీభవ వేంకటశైలపతే ॥ 16 ॥", "en": "Jagadeka Guro Jagadish Prabho |\nJagadantara Bhuta Jagatsavitah |\nJagadadbhuta Vaibhava Jagritaye |\nVijayibhava Venkatashailapate || 16 || (Sole Guru of the world, Lord of the universe, indwelling life-giver—awaken and be victorious, O Lord of Venkatachala.)"}, {"te": "ధరణీధర ధర్మధురీణ సదా\nధరణీతల మంగళ దీపకృతే |\nధరణీసుర సేవిత దివ్యపద\nవిజయీభవ వేంకటశైలపతే ॥ 17 ॥", "en": "Dharanidhara Dharmadhurina Sada |\nDharanitala Mangala Dipakrite |\nDharanisura Sevita Divyapada |\nVijayibhava Venkatashailapate || 17 || (Supporter of the earth and foremost upholder of Dharma, auspicious lamp on earth served by sages—be victorious, O Lord of Venkatachala.)"}, {"te": "పరమేశ్వర పాలక పద్మదళ\nపరమాత్మ పరాత్పర పద్మభవ |\nపరతత్త్వ నిరూపణ పావనకృత్\nవిజయీభవ వేంకటశైలపతే ॥ 18 ॥", "en": "Parameshvara Palaka Padmadala |\nParamatma Paratpara Padmabhava |\nParatattva Nirupana Pavanakrit |\nVijayibhava Venkatashailapate || 18 || (Supreme protector with petal-soft eyes, Paramatma beyond the highest, purifying teacher of supreme truth—be victorious, O Lord of Venkatachala.)"}, {"te": "సురపుంగవ వందిత పాదయుగ\nసురసింధు తరంగిత కేశశిఖ |\nసురమండలి మండిత దివ్యతను\nవిజయీభవ వేంకటశైలపతే ॥ 19 ॥", "en": "Surapungava Vandita Padayuga |\nSurasindhu Tarangita Keshashikha |\nSuramandali Mandita Divyatanu |\nVijayibhava Venkatashailapate || 19 || (Adored by the foremost devas, with locks like rippling celestial waters and form honored by host of immortals—be victorious, O Lord of Venkatachala.)"}, {"te": "సకలాగమ వేద్య సుపూజ్యపద\nసకలాఖిల లోక సుఖావహకృత్ |\nసకలేశ్వర సర్వహితైకపర\nవిజయీభవ వేంకటశైలపతే ॥ 20 ॥", "en": "Sakalagama Vedya Supujyapada |\nSakalakhila Loka Sukhavahakrit |\nSakaleshvara Sarvahitaikapara |\nVijayibhava Venkatashailapate || 20 || (Known through all Agamas, worthy of highest worship, bestower of joy across all worlds and devoted to universal good—be victorious, O Lord of Venkatachala.)"}, {"te": "అరుణోదయ కాల విశుద్ధమతే\nఅరుణాధర సుందర మందస్మిత |\nఅరుణారుణ లోచన అంబుజదృక్\nవిజయీభవ వేంకటశైలపతే ॥ 21 ॥", "en": "Arunodaya Kala Vishuddhamate |\nArunadhara Sundara Mandasmita |\nArunaruna Lochana Ambujadrik |\nVijayibhava Venkatashailapate || 21 || (Pure-minded at early dawn, with coral-tinted lips, gentle smile, and dawn-hued lotus eyes—be victorious, O Lord of Venkatachala.)"}, {"te": "శ్రితవత్సల శ్రీనిధి శేషగిరి\nశ్రితపాప వినాశన శోభనకృత్ |\nశ్రితలోక సుఖప్రద శీతలదృక్\nవిజయీభవ వేంకటశైలపతే ॥ 22 ॥", "en": "Shritavatsala Srinidhi Sheshagiri |\nShritapapa Vinashana Shobhanakrit |\nShritaloka Sukhaprada Shitaladrik |\nVijayibhava Venkatashailapate || 22 || (Affectionate to refugees, treasury of Sri on Sheshagiri, destroyer of sin and cool-eyed giver of joy—be victorious, O Lord of Venkatachala.)"}, {"te": "సురనాథ మహీధర శేషగిరి\nసురబృంద సురక్షిత పాదతల |\nసురవైరి విమర్దన సుందరదృక్\nవిజయీభవ వేంకటశైలపతే ॥ 23 ॥", "en": "Suranatha Mahidhara Sheshagiri |\nSurabrinda Surakshita Padatala |\nSuravairi Vimardana Sundaradrik |\nVijayibhava Venkatashailapate || 23 || (Lord of Sheshagiri, with lotus feet guarded by hosts of devas and graceful gaze subduing foes of the gods—be victorious, O Lord of Venkatachala.)"}, {"te": "మీనాకృతే కమఠకోల నృసింహ వర్ణిన్\nస్వామిన్ పరశ్వథ తపోధన రామచంద్ర |\nశేషాంశరామ యదునందన కల్కిరూప\nశ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 24 ॥", "en": "Minakrite Kamatha-Kola Nrisimha Varnin | Svamin Parashvatha Tapodhana Ramachandra | Sheshamsha-Rama Yadunandana Kalki-Rupa | Sri Venkatachalapate Tava Suprabhatam || 24 || (O Lord who assumed the forms of Matsya, Kurma, Varaha, Narasimha, Vamana, Parashurama, Sri Rama, Balarama, Sri Krishna, and Kalki—O Lord of Venkatachala, auspicious dawn to You.)"}, {"te": "ఏలాలవంగ ఘనసార సుగంధి తీర్థం\nదివ్యం వియత్సరితి హేమఘటేషు పూర్ణమ్ |\nధృత్వాద్య వైదిక శిఖామణయః ప్రహృష్టాః\nతిష్ఠంతి వేంకటపతే తవ సుప్రభాతమ్ ॥ 25 ॥", "en": "Ela-Lavanga Ghanasara Sugandhi Tirtham | Divyam Viyatsariti Hemaghateshu Purnam | Dhritvadya Vaidika Shikhamanayah Prahrishtah | Tishthanti Venkatapate Tava Suprabhatam || 25 || (Holding golden pots filled with sacred celestial waters scented with cardamom, cloves, and camphor, the foremost Vedic scholars stand joyfully awaiting You—O Lord of Venkata, auspicious dawn to You.)"}, {"te": "భాస్వానుదేతి వికచాని సరోరుహాణి\nసంపూరయంతి నినదైః కకుభో విహంగాః |\nశ్రీవైష్ణవాః సతత-మర్థిత మంగళాస్తే\nధామాశ్రయంతి తవ వేంకట సుప్రభాతమ్ ॥ 26 ॥", "en": "Bhasvanudeti Vikachani Saroruhani | Sampurayanti Ninadaih Kakubho Vihangah | Srivaishnavah Satatam-Arthita Mangalaste | Dhamashrayanti Tava Venkata Suprabhatam || 26 || (The Sun rises, lotuses bloom, birds fill all directions with sweet melodies, and Srivaishnava devotees ever praying for Your auspiciousness gather at Your abode—O Lord of Venkata, auspicious dawn to You.)"}, {"te": "బ్రహ్మాదయ-స్సురవరా-స్సమహర్షయస్తే\nసంతస్సనందన-ముఖాస్త్వథ యోగివర్యాః |\nధామాంతికే తవ హి మంగళవస్తుహస్తాః\nశ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 27 ॥", "en": "Brahmadayah Suravarah Samaharshayaste | Santah Sanandana-Mukhastvatha Yogivaryah | Dhamantike Tava Hi Mangala-Vastu-Hastah | Sri Venkatachalapate Tava Suprabhatam || 27 || (Lord Brahma and the celestials, great sages, and pure yogis led by Sanandana stand near Your sanctum holding auspicious offerings—O Lord of Venkatachala, auspicious dawn to You.)"}, {"te": "లక్ష్మీనివాస నిరవద్య గుణైక సింధో\nసంసారసాగర సముత్తరణైక సేతో |\nవేదాంత వేద్య నిజవైభవ భక్త భోగ్య\nశ్రీ వేంకటాచలపతే తవ సుప్రభాతమ్ ॥ 28 ॥", "en": "Lakshminivasa Niravadya Gunaika Sindho | Samsara-Sagara Samuttaranaika Seto | Vedanta-Vedya Nijavaibhava Bhakta-Bhogya | Sri Venkatachalapate Tava Suprabhatam || 28 || (O Abode of Goddess Lakshmi, ocean of spotless virtues, sole bridge across the ocean of worldly existence, whose glory is known through Vedanta and cherished by devotees—O Lord of Venkatachala, auspicious dawn to You.)"}, {"te": "ఇత్థం వృషాచలపతేరిహ సుప్రభాతం\nయే మానవాః ప్రతిదినం పఠితుం ప్రవృత్తాః |\nతేషాం ప్రభాత సమయే స్మృతిరంగభాజాం\nప్రజ్ఞాం పరార్థ సులభాం పరమాం ప్రసూతే ॥ 29 ॥", "en": "Ittham Vrishachalapateriha Suprabhatam | Ye Manavah Pratidinam Pathitum Pravrittah | Tesham Prabhata Samaye Smritirangabhajam | Prajnam Parartha Sulabham Paramam Prasute || 29 || (To those who recite this Suprabhatam of the Lord of Vrishachala every day at dawn, remembrance of the Lord awakens supreme spiritual wisdom that effortlessly leads to the highest goal.)"}]}, {"cat": "SLOKA", "titleEn": "Sri Vishnu Sahasranamam Dhyanam & Narayana Suktam Essence", "titleTe": "శ్రీ విష్ణు సహస్రనామ ధ్యాన శ్లోకాలు & నారాయణ సూక్త సారం", "meaningEn": "Meditation verses on Lord Vishnu's serene form, cosmic foundation, and victory of dharma.", "meaningTe": "క్షీరసాగర శయనుడైన శ్రీమహావిష్ణువు శాంతస్వరూపాన్ని, సర్వజగత్తుకు ఆధారమైన తత్వాన్ని స్మరించే ధ్యాన శ్లోకాలు.", "entries": [{"te": "శుక్లాంబరధరం విష్ణుం శశివర్ణం చతుర్భుజమ్ | ప్రసన్నవదనం ధ్యాయేత్ సర్వవిఘ్నోపశాంతయే ||", "en": "Shuklambharadharam Vishnum Shashivarnam Chaturbhujam | Prasanna-Vadanam Dhyayet Sarva-Vighnopashantaye ||"}, {"te": "శాంతాకారం భుజగశయనం పద్మనాభం సురేశమ్ | విశ్వాధారంగగనసదృశం మేఘవర్ణం శుభాంగమ్ ||", "en": "Shantakaram Bhujagashayanam Padmanabham Suresham | Vishvadharam Gagana-Sadrisham Megha-Varnam Shubhangam ||"}, {"te": "లక్ష్మీకాంతం కమలనయనం యోగిహృద్ధ్యానగమ్యమ్ | వందే విష్ణుం భవభయహరం సర్వలోకైకనాథమ్ ||", "en": "Lakshmikantam Kamalanayanam Yogi-Hrid-Dhyana-Gamyam | Vande Vishnum Bhava-Bhaya-Haram Sarva-Lokaika-Natham ||"}, {"te": "యత్ర యోగేశ్వరః కృష్ణో యత్ర పార్థో ధనుర్ధరః | తత్ర శ్రీర్విజయో భూతిర్ధ్రువా నీతిర్మతిర్మమ ||", "en": "Yatra Yogeshvarah Krishno Yatra Partho Dhanurdharah | Tatra Shrir-Vijayo Bhutir-Dhruva Nitir-Matir-Mama ||"}]}, {"cat": "POEM", "titleEn": "Annamacharya Keertanalu — Brahma Kadigina Padamu, Podagantimayya & Jo Achyutananda", "titleTe": "అన్నమాచార్య కీర్తనలు — బ్రహ్మ కడిగిన పాదము, పొడగంటిమయ్యా & జో అచ్యుతానంద", "meaningEn": "Full-stanza Telugu sankirtanas of Tallapaka Annamacharya celebrating Narayana's feet, Tirumala darshan, and child Krishna.", "meaningTe": "శ్రీమహావిష్ణువు దివ్య పాదమహిమను, తిరుమల శ్రీనివాసుని దర్శనాన్ని, బాలకృష్ణుని లీలను కొనియాడే అన్నమయ్య కీర్తనలు.", "entries": [{"te": "బ్రహ్మ కడిగిన పాదము బ్రహ్మము తానె నీ పాదము ||\nచెలగి వసుధ గొలిచిన నీ పాదము బలి తల మోపిన పాదము |\nతలకగ గగనము తన్నిన పాదము బలరిపు గాచిన పాదము ||", "en": "Brahma kadigina padamu brahmamu taane nee padamu — Your sacred foot washed by Brahma is Brahman itself; it measured the earth, rested atop Bali, touched the heavens, and protected Indra."}, {"te": "పొడగంటిమయ్యా మిమ్ము పురుషోత్తమా | కడు నిండు వేడుకతోడ కడలేని మహిమతో ||\nకమలాక్షు నీదు పాదకమలములే గొలువ | అమరకోటులు గూడి అపుడు వేడుకతో ||", "en": "Podagantimayya mimmu Purushottama — We behold You, O Supreme Purushottama, in full joy and boundless glory as crores of celestials adore Your lotus feet."}, {"te": "జో అచ్యుతానంద జోజో ముకుంద | రావె పరమానంద రామ గోవింద ||\nఅంగనల చెంతను ఆడుచునుండు | సంగతిగ మా యింట చక్కగనుండు ||", "en": "Jo Achyutananda Jojo Mukunda | Rave Paramananda Rama Govinda — Gentle lullaby to Achyuta, Mukunda, Rama, and Govinda."}]}, {"cat": "STORY", "titleEn": "Origin & History: Venkatachala Mahatmyam, Seshachalam & Srinivasa Kalyanam", "titleTe": "మూలం & చరిత్ర: వేంకటాచల మహాత్మ్యం, శేషాచలం & శ్రీనివాస కల్యాణం", "meaningEn": "Origin and Purana history of Tirumala Venkatachalam, Adisesha's penance, Lord Adi Varaha's grove, and Srinivasa-Padmavathi marriage.", "meaningTe": "ఆదిశేషుని తపస్సు, ఆదివరాహ క్షేత్ర చరిత్ర, శేషాచలంపై శ్రీనివాసుని ఆవిర్భావం, పద్మావతీ కల్యాణం మరియు కుబేర రుణ మహత్యం.", "entries": [{"te": "పురాణాల ప్రకారం వాయుదేవునికి, ఆదిశేషునికి మధ్య జరిగిన బలపరీక్షలో శేషాద్రి పర్వత భాగం వైకుంఠంలోని క్రీడాద్రిగా నిలిచింది. ఆదివరాహ స్వామి అనుమతితో శ్రీనివాసుడు ఇక్కడ వేంచేసి భక్తులకు వరాలిస్తున్నారు.", "en": "In Purana tradition, Seshachalam represents the sacred abode where Adisesha served as hill and Lord Adi Varaha granted Sri Srinivasa his shrine on the seven hills."}, {"te": "నారాయణవనంలో ఆకాశరాజు కుమార్తె పద్మావతీ దేవిని పరిణయమాడిన అనంతరం శ్రీనివాసుడు సప్తగిరులపై అర్చామూర్తిగా నిలిచారు; భక్తులు సమర్పించే కానుకలు ఆ దివ్య కల్యాణ సంప్రదాయానికి కొనసాగింపు.", "en": "After wedding Padmavathi Devi in Narayanavanam, Lord Srinivasa established his eternal presence on Tirumala hills to bless devotees in Kali Yuga."}]}, {"cat": "HUMMING", "titleEn": "Om Namo Venkatesaya & Govinda Nama Sankirtan", "titleTe": "ఓం నమో వేంకటేశాయ & గోవింద నామ సంకీర్తన", "meaningEn": "Rhythmic Ashtakshari and Govinda name chanting suited for calm mental focus.", "meaningTe": "ప్రశాంతమైన ధ్యానం, మనోనిగ్రహం కోసం జపించే ఓం నమో వేంకటేశాయ మరియు గోవింద నామ జపం.", "entries": [{"te": "ఓం నమో వేంకటేశాయ • ఓం నమో నారాయణాయ • ఓం నమో భగవతే వాసుదేవాయ ||", "en": "Om Namo Venkateshaya • Om Namo Narayanaya • Om Namo Bhagavate Vasudevaya ||"}, {"te": "గోవిందా హరి గోవిందా • గోకులానంద గోవిందా • ఆనంద నిలయ గోవిందా ||", "en": "Govinda Hari Govinda • Gokulananda Govinda • Ananda Nilaya Govinda ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Venkateswara Mangala Harathi (Full Verse)", "titleTe": "శ్రీ వేంకటేశ్వర మంగళ హారతి", "meaningEn": "Auspicious lamp-offering hymn sung at the conclusion of puja and sevas.", "meaningTe": "పూజ, సేవ ముగింపులో ఆలపించే సంపూర్ణ మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — శ్రీ వేంకటేశునకు శుభ మంగళం ||\nశేషాచల నిలయునకు, శ్రితజన పోషకునకు, పద్మావతీ రమణునకు మంగళం ||\nనీరాజనం సమర్పయామి — శ్రీ వేంకటేశ్వర స్వామినే నమః ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings forever to Lord Venkateswara, dweller of Seshachalam, protector of devotees, and consort of Padmavathi ||"}]}]}, {"id": "narasimha", "nameEn": "Sri Lakshmi Narasimha", "nameTe": "శ్రీ లక్ష్మీ నృసింహ స్వామి", "emoji": "🦁", "items": [{"cat": "SLOKA", "titleEn": "Ugram Veeram Maha Vishnum & Lakshmi Narasimha Karavalamba Stotram", "titleTe": "ఉగ్రం వీరం మహావిష్ణుం & లక్ష్మీ నృసింహ కరావలంబ స్తోత్రం", "meaningEn": "Protective invocations to Lord Narasimha for fearlessness, vitality, and spiritual refuge.", "meaningTe": "భయనివారణ, ఆత్మబలం, శరణాగతి కోసం పఠించే ఉగ్రవీర మంత్రం మరియు లక్ష్మీ నృసింహ కరావలంబ స్తోత్ర శ్లోకాలు.", "entries": [{"te": "ఉగ్రం వీరం మహావిష్ణుం జ్వలంతం సర్వతోముఖమ్ | నృసింహం భీషణం భద్రం మృత్యుమృత్యుం నమామ్యహమ్ ||", "en": "Ugram Veeram Maha-Vishnum Jvalantam Sarvatomukham | Nrisimham Bhishanam Bhadram Mrityu-Mrityum Namamyaham ||"}, {"te": "శ్రీమత్పయోనిధి నికేతన చక్రపాణే భోగీంద్రభోగ మణిరాజిత పుణ్యమూర్తే | యోగీశ శాశ్వత శరణ్య భవాబ్ధిపోత లక్ష్మీనృసింహ మమ దేహి కరావలంబమ్ ||", "en": "Srimat-Payonidhi Niketana Chakrapane Bhogindra-Bhoga Manirajita Punyamurte | Yogisha Shashvata Sharanya Bhavabdhi-Pota Lakshmi-Nrisimha Mama Dehi Karavalambam ||"}, {"te": "నారసింహ కరావలంబన స్తోత్రం పఠేద్భక్త్యా సదా నరః | సర్వపాప వినిర్ముక్తో విష్ణులోకం స గచ్ఛతి ||", "en": "Whoever recites the Narasimha Karavalamba Stotram with devotion attains peace, clarity, and liberation from fear."}]}, {"cat": "POEM", "titleEn": "Narasimha Kavacham & Prahlada Stuti Verses", "titleTe": "నృసింహ కవచం & ప్రహ్లాద స్తుతి పంక్తులు", "meaningEn": "Devotional verses honoring Prahlada's unwavering faith and Lord Narasimha's grace.", "meaningTe": "భక్త ప్రహ్లాదుని అచంచల భక్తిని, నృసింహ స్వామి కరుణను కీర్తించే స్తుతి పంక్తులు.", "entries": [{"te": "నృసింహ కవచం వక్ష్యే ప్రహ్లాదేనోదితం పురా | సర్వరక్షాకరం పుణ్యం సర్వోపద్రవ నాశనమ్ ||", "en": "Nrisimha Kavacham Vakshye Prahladenoditam Pura | Sarva-Rakshakaram Punyam Sarvopadrava Nashanam ||"}, {"te": "జయ నరసింహ శ్రీ నరసింహ జయ జయ నరసింహ దేవ | కరుణారస సాగర నరసింహ కలిమల సంహార నరసింహ ||", "en": "Jaya Narasimha Sri Narasimha Jaya Jaya Narasimha Deva — Ocean of compassion and dispeller of darkness."}]}, {"cat": "STORY", "titleEn": "Origin & History: Stambhodbhava Avatar, Yadadri, Ahobilam & Simhachalam", "titleTe": "మూలం & చరిత్ర: స్తంభోద్భవ అవతారం, యాదాద్రి, అహోబిలం & సింహాచలం", "meaningEn": "Origin of the Narasimha incarnation at twilight to protect Prahlada and sacred South Indian shrines (Yadadri, Ahobilam, Simhachalam).", "meaningTe": "ప్రహ్లాదుని రక్షించడానికి సంధ్యా సమయంలో స్తంభం నుండి ఆవిర్భవించిన కథ మరియు యాదాద్రి, అహోబిలం, సింహాచల క్షేత్ర చరిత్ర.", "entries": [{"te": "వైశాఖ శుద్ధ చతుర్దశి (నృసింహ జయంతి) సంధ్యా సమయంలో హిరణ్యకశిపుని సభలోని స్తంభం నుండి శ్రీమహావిష్ణువు నరసింహ రూపంలో ఆవిర్భవించి, బాలుడైన ప్రహ్లాదుని అనుగ్రహించారు.", "en": "On Vaishakha Shukla Chaturdashi at twilight, Lord Vishnu emerged from the pillar as Narasimha to protect devotee Prahlada and uphold dharma."}, {"te": "తెలంగాణలోని యాదాద్రి (యాదగిరిగుట్ట), ఆంధ్రప్రదేశ్‌లోని నవ నారసింహ క్షేత్రమైన అహోబిలం, మరియు విశాఖపట్నం వద్ద వరాహ లక్ష్మీనృసింహ క్షేత్రమైన సింహాచలం భక్తుల ఆరాధ్య పుణ్యక్షేత్రాలు.", "en": "Yadadri in Telangana, Nava Narasimha kshetra Ahobilam, and Simhachalam in Andhra Pradesh preserve ancient traditions of Narasimha worship."}]}, {"cat": "HUMMING", "titleEn": "Om Namo Bhagavate Narasimhaya Japa", "titleTe": "ఓం నమో భగవతే నారసింహాయ జపం", "meaningEn": "Courage-giving Narasimha mantra japa.", "meaningTe": "భయనివారణ, ఆత్మధైర్యం కోసం జపించే నృసింహ మంత్రం.", "entries": [{"te": "ఓం నమో భగవతే నారసింహాయ • జై లక్ష్మీ నృసింహ • జై యాదాద్రి నరసింహ ||", "en": "Om Namo Bhagavate Narasimhaya • Jai Lakshmi Nrisimha • Jai Yadadri Nrisimha ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Lakshmi Narasimha Mangala Harathi", "titleTe": "శ్రీ లక్ష్మీ నృసింహ మంగళ హారతి", "meaningEn": "Auspicious mangalam hymn to Lord Lakshmi Narasimha.", "meaningTe": "శ్రీ లక్ష్మీ నృసింహ స్వామికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — యాదాద్రి, అహోబిల లక్ష్మీ నృసింహునకు మంగళం ||\nనీరాజనం సమర్పయామి — శ్రీ లక్ష్మీ నరసింహ స్వామినే నమః ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Lakshmi Narasimha ||"}]}]}, {"id": "rama", "nameEn": "Sri Kodanda Rama", "nameTe": "శ్రీ సీతారామచంద్ర స్వామి", "emoji": "🏹", "items": [{"cat": "SLOKA", "titleEn": "Sri Rama Raksha Stotram & Nama Ramayanam Core Slokas", "titleTe": "శ్రీ రామ రక్షా స్తోత్రం & నామ రామాయణ శ్లోకాలు", "meaningEn": "Protective verses invoking Sri Kodanda Rama, Sita Devi, Lakshmana, and Hanuman.", "meaningTe": "శ్రీరామ రక్షా కవచ శ్లోకాలు మరియు నామ రామాయణ పంక్తులు.", "entries": [{"te": "శ్రీరామ రామ రామేతి రమే రామే మనోరమే | సహస్రనామ తత్తుల్యం రామనామ వరాననే ||", "en": "Sri Rama Rama Rameti Rame Rame Manorame | Sahasranama Tattulyam Rama-Nama Varanane ||"}, {"te": "అపదామపహర్తారం దాతారం సర్వసంపదామ్ | లోకాభిరామం శ్రీరామం భూయో భూయో నమామ్యహమ్ ||", "en": "Apadam-Apahartaram Dataram Sarva-Sampadam | Lokabhiramam Sri-Ramam Bhuyo Bhuyo Namamyaham ||"}, {"te": "రామాయ రామభద్రాయ రామచంద్రాయ వేధసే | రఘునాథాయ నాథాయ సీతాయాః పతయే నమః ||", "en": "Ramaya Ramabhadraya Ramachandraya Vedhase | Raghunathaya Nathaya Sitayah Pataye Namah ||"}]}, {"cat": "POEM", "titleEn": "Bhadrachala Ramadasu & Tyagaraja Keertanalu", "titleTe": "భద్రాచల రామదాసు & త్యాగరాజ కీర్తనలు", "meaningEn": "Classic Telugu compositions of Kancherla Gopanna (Ramadasu) and Saint Tyagaraja.", "meaningTe": "భక్త రామదాసు, త్యాగయ్య స్వామి వారి ప్రసిద్ధ రామభక్తి కీర్తనలు.", "entries": [{"te": "ఇక్ష్వాకు కుల తిలకా ఇకనైన పలుకరాదా | ఎక్కడి కరుణ నీకు ఎందులకు దాచితివో ||\nభక్తవత్సల బిరుదు పంచినట్టి నీకు | ఇత్తడి పడకైన ఇయ్యలేదా ||", "en": "Ikshvaku Kula Tilaka Ikanaina Palukarada — O jewel of the Ikshvaku dynasty, will You not answer now?"}, {"te": "పలుకే బంగారమాయెనా కోదండపాణి | పలుకే బంగారమాయెనా ||", "en": "Paluke Bangaramayena Kodandapani — Has Your speech become as precious as gold, O Kodandapani?"}]}, {"cat": "STORY", "titleEn": "Origin & History: Ikshvaku Lineage, Dharma & Bhadrachalam", "titleTe": "మూలం & చరిత్ర: ఇక్ష్వాకు వంశం, ధర్మమూర్తి & భద్రాచల క్షేత్రం", "meaningEn": "Origin of Sri Rama in the solar Ikshvaku dynasty on Chaitra Shukla Navami and Bhadrachalam's sacred history.", "meaningTe": "ఇక్ష్వాకు వంశంలో చైత్ర శుద్ధ నవమి నాడు శ్రీరాముని ఆవిర్భావం మరియు గోదావరి తీరంలోని భద్రాచల క్షేత్ర చరిత్ర.", "entries": [{"te": "దశరథ మహారాజు, కౌసల్యా దేవిలకు పునర్వసు నక్షత్రంలో చైత్ర శుద్ధ నవమి నాడు అవతరించిన శ్రీరాముడు సత్యవాక్పరిపాలన, ధర్మరక్షణకు ఆదర్శంగా నిలిచారు.", "en": "Born to King Dasharatha and Queen Kausalya on Chaitra Shukla Navami in Punarvasu Nakshatra, Sri Rama exemplified truth, duty, and righteousness."}, {"te": "గోదావరి తీరాన భద్రగిరిపై భద్రుని తపస్సుకు మెచ్చి సీతాలక్ష్మణ సమేతంగా వెలసిన శ్రీరామచంద్రునికి భక్త రామదాసు ఆలయ నిర్మాణం చేసి చరిత్రలో నిలిచారు.", "en": "On Bhadragiri beside the Godavari, Lord Rama blessed Sage Bhadra and became revered across Telugu lands through Bhadrachalam and Bhakta Ramadasu."}]}, {"cat": "HUMMING", "titleEn": "Sri Rama Jayam Taraka Nama Japa", "titleTe": "శ్రీ రామ జయం తారక నామ జపం", "meaningEn": "Uplifting Taraka mantra chanting.", "meaningTe": "తారక మంత్రమైన శ్రీరామ నామ జపం.", "entries": [{"te": "శ్రీ రామ జయం • జై జై రామ • శ్రీ సీతారామచంద్రాయ నమః ||", "en": "Sri Rama Jayam • Jai Jai Rama • Sri Sita Ramachandraya Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Sita Ramachandra Mangala Harathi", "titleTe": "సీతారామచంద్ర మంగళ హారతి", "meaningEn": "Auspicious mangalam verses to Sita Rama.", "meaningTe": "సీతారామచంద్ర స్వామికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — భద్రాద్రి సీతారామచంద్రునకు మంగళం ||\nనీరాజనం సమర్పయామి — శ్రీ సీతారామచంద్ర స్వామినే నమః ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Bhadradri Sita Ramachandra ||"}]}]}, {"id": "krishna", "nameEn": "Sri Krishna & Guruvayurappan", "nameTe": "శ్రీ కృష్ణుడు & గురువాయూరప్పన్", "emoji": "🦚", "items": [{"cat": "SLOKA", "titleEn": "Vasudeva Sutam Devam & Bhagavad Gita Core Slokas", "titleTe": "వసుదేవ సుతం దేవం & భగవద్గీత శ్లోకాలు", "meaningEn": "Classical invocations to Jagadguru Sri Krishna and timeless verses from Srimad Bhagavad Gita.", "meaningTe": "జగద్గురువు శ్రీకృష్ణ పరమాత్మను స్మరించే శ్లోకాలు మరియు భగవద్గీత ముఖ్య శ్లోకాలు.", "entries": [{"te": "వసుదేవ సుతం దేవం కంసచాణూరమర్దనమ్ | దేవకీ పరమానందం కృష్ణం వందే జగద్గురుమ్ ||", "en": "Vasudeva-Sutam Devam Kamsa-Chanura-Mardanam | Devaki-Paramanandam Krishnam Vande Jagadgurum ||"}, {"te": "కర్మణ్యేవాధికారస్తే మా ఫలేషు కదాచన | మా కర్మఫలహేతుర్భూర్మా తే సంగోఽస్త్వకర్మణి ||", "en": "Karmanyevadhikaraste Ma Phaleshu Kadachana | Ma Karma-Phala-Hetur-Bhur-Ma Te Sangostvakarmani ||"}, {"te": "యదా యదా హి ధర్మస్య గ్లానిర్భవతి భారత | అభ్యుత్థానమధర్మస్య తదాత్మానం సృజామ్యహమ్ ||", "en": "Yada Yada Hi Dharmasya Glanir-Bhavati Bharata | Abhyutthanam-Adharmasya Tadatmanam Srijamyaham ||"}]}, {"cat": "POEM", "titleEn": "Madhurashtakam (All Core Stanzas) & Bammera Potana Bhagavatam", "titleTe": "మధురాష్టకం & బమ్మెర పోతన భాగవత పద్యాలు", "meaningEn": "Vallabhacharya's Madhurashtakam celebrating Sri Krishna's sweetness and Potana's Telugu Bhagavatam.", "meaningTe": "శ్రీకృష్ణుని దివ్య మాధుర్యాన్ని వర్ణించే మధురాష్టకం మరియు పోతన భాగవత పద్య రత్నాలు.", "entries": [{"te": "అధరం మధురం వదనం మధురం నయనం మధురం హసితం మధురమ్ | హృదయం మధురం గమనం మధురం మధురాధిపతేరఖిలం మధురమ్ ||", "en": "Adharam Madhuram Vadanam Madhuram Nayanam Madhuram Hasitam Madhuram | Hridayam Madhuram Gamanam Madhuram Madhuradhipater-Akhilam Madhuram ||"}, {"te": "వచనం మధురం చరితం మధురం వసనం మధురం వలితం మధురమ్ | చలితం మధురం భ్రమితం మధురం మధురాధిపతేరఖిలం మధురమ్ ||", "en": "Vachanam Madhuram Charitam Madhuram Vasanam Madhuram Valitam Madhuram | Chalitam Madhuram Bhramitam Madhuram Madhuradhipater-Akhilam Madhuram ||"}, {"te": "కలడందురు దీనులయెడ కలడందురు పరమయోగి గణముల పాలన్ ||", "en": "He dwells wherever the humble call in sincere devotion — Bammera Potana's Srimad Bhagavatam."}]}, {"cat": "STORY", "titleEn": "Origin & History: Janmashtami, Gokula Leelas & Kurukshetra Geeta", "titleTe": "మూలం & చరిత్ర: కృష్ణాష్టమి, గోకుల లీలలు & కురుక్షేత్ర గీతోపదేశం", "meaningEn": "Birth of Sri Krishna on Shravana Bahula Ashtami in Rohini Nakshatra, childhood leelas, and Bhagavad Gita teachings.", "meaningTe": "శ్రావణ బహుళ అష్టమి రోహిణి నక్షత్రంలో శ్రీకృష్ణుని అవతారం, బాలలీలలు, గోవర్ధన గిరి ధారణ మరియు భగవద్గీత తత్వం.", "entries": [{"te": "మధురలో దేవకీ-వసుదేవులకు శ్రావణ బహుళ అష్టమి రోహిణి నక్షత్రంలో అవతరించిన శ్రీకృష్ణుడు గోకులంలో బాలలీలలతో భక్తులను ఆనందింపజేసి, కురుక్షేత్రంలో భగవద్గీత ద్వారా నిష్కామ కర్మయోగాన్ని బోధించారు.", "en": "Born to Devaki and Vasudeva on Krishna Janmashtami in Rohini Nakshatra, Sri Krishna delighted devotees with his leelas and taught selfless action in the Bhagavad Gita."}]}, {"cat": "HUMMING", "titleEn": "Om Namo Bhagavate Vasudevaya & Hare Krishna Japa", "titleTe": "ఓం నమో భగవతే వాసుదేవాయ & హరే కృష్ణ జపం", "meaningEn": "Dwadashakshari mantra and joyful Krishna sankirtan.", "meaningTe": "ద్వాదశాక్షరి మంత్రం మరియు కృష్ణ సంకీర్తన.", "entries": [{"te": "ఓం నమో భగవతే వాసుదేవాయ • హరే కృష్ణ హరే కృష్ణ కృష్ణ కృష్ణ హరే హరే • హరే రామ హరే రామ రామ రామ హరే హరే ||", "en": "Om Namo Bhagavate Vasudevaya • Hare Krishna Hare Krishna Krishna Krishna Hare Hare • Hare Rama Hare Rama Rama Rama Hare Hare ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Krishna Mangala Harathi", "titleTe": "శ్రీ కృష్ణ మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Lord Sri Krishna.", "meaningTe": "శ్రీకృష్ణ పరమాత్మకు సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — బృందావన కృష్ణునకు, గురువాయూరప్పకు మంగళం ||\nనీరాజనం సమర్పయామి — శ్రీ కృష్ణ పరబ్రహ్మణే నమః ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Krishna ||"}]}]}, {"id": "shiva", "nameEn": "Lord Shiva & Mallikarjuna", "nameTe": "శ్రీ పరమశివుడు & మల్లికార్జున స్వామి", "emoji": "🔱", "items": [{"cat": "SLOKA", "titleEn": "Mahamrityunjaya Mantra & Full Shiva Panchakshari Stotram (5 Verses)", "titleTe": "మహామృత్యుంజయ మంత్రం & సంపూర్ణ శివ పంచాక్షరి స్తోత్రం", "meaningEn": "Vedic Tryambakam invocation and all five verses of Adi Shankaracharya's Shiva Panchakshari Stotram.", "meaningTe": "త్రయంబక మహామృత్యుంజయ మంత్రం మరియు ఆదిశంకరుల ఐదు పంచాక్షరి శ్లోకాలు.", "entries": [{"te": "ఓం త్ర్యంబకం యజామహే సుగంధిం పుష్టివర్ధనమ్ | ఉర్వారుకమివ బంధనాన్ మృత్యోర్ముక్షీయ మామృతాత్ ||", "en": "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor-Mukshiya Ma-Amritat ||"}, {"te": "నాగేంద్రహారాయ త్రిలోచనాయ భస్మాంగరాగాయ మహేశ్వరాయ | నిత్యాయ శుద్ధాయ దిగంబరాయ తస్మై 'న' కారాయ నమః శివాయ ||", "en": "Nagendraharaya Trilochanaya Bhasmangaragaya Maheshvaraya | Nityaya Shuddhaya Digambaraya Tasmai 'Na' Karaya Namah Shivaya ||"}, {"te": "మందాకినీ సలిల చందన చర్చితాయ నందీశ్వర ప్రమథనాథ మహేశ్వరాయ | మందార పుష్ప బహుపుష్ప సుపూజితాయ తస్మై 'మ' కారాయ నమః శివాయ ||", "en": "Mandakini Salila Chandana Charchitaya Nandishvara Pramathanatha Maheshvaraya | Mandara Pushpa Bahupushpa Supujitaya Tasmai 'Ma' Karaya Namah Shivaya ||"}, {"te": "శివాయ గౌరీవదనాబ్జబృంద సూర్యాయ దక్షాధ్వరనాశకాయ | శ్రీనీలకంఠాయ వృషధ్వజాయ తస్మై 'శి' కారాయ నమః శివాయ ||", "en": "Shivaya Gaurivadanabja-Vrinda Suryaya Dakshadhvara-Nashakaya | Sri-Nilakanthaya Vrishadhvajaya Tasmai 'Shi' Karaya Namah Shivaya ||"}, {"te": "వశిష్ఠ కుంభోద్భవ గౌతమార్య మునీంద్ర దేవార్చిత శేఖరాయ | చంద్రార్క వైశ్వానర లోచనాయ తస్మై 'వ' కారాయ నమః శివాయ ||", "en": "Vashishtha Kumbhodbhava Gautama-Arya Munindra Devarchita Shekharaya | Chandrarka Vaishvanara Lochanaya Tasmai 'Va' Karaya Namah Shivaya ||"}, {"te": "యజ్ఞస్వరూపాయ జటాధరాయ పినాకహస్తాయ సనాతనాయ | దివ్యాయ దేవాయ దిగంబరాయ తస్మై 'య' కారాయ నమః శివాయ ||", "en": "Yajna-Svarupaya Jatadharaya Pinaka-Hastaya Satanataya | Divyaya Devaya Digambaraya Tasmai 'Ya' Karaya Namah Shivaya ||"}]}, {"cat": "POEM", "titleEn": "Lingashtakam & Bilvashtakam Devotional Verses", "titleTe": "లింగాష్టకం & బిల్వాష్టకం భక్తి శ్లోకాలు", "meaningEn": "Classical verses honoring the Jyotirlinga form and sacred three-leafed Bilva offering.", "meaningTe": "జ్యోతిర్లింగ స్వరూపాన్ని, త్రిదళ బిల్వార్చన మహత్యాన్ని కొనియాడే లింగాష్టక, బిల్వాష్టక పంక్తులు.", "entries": [{"te": "బ్రహ్మమురారి సురార్చిత లింగం నిర్మలభాసిత శోభిత లింగమ్ | జన్మజ దుఃఖ వినాశక లింగం తత్ప్రణమామి సదాశివ లింగమ్ ||", "en": "Brahma-Murari Surarchita Lingam Nirmala-Bhasita Shobhita Lingam | Janmaja Duhkha Vinashaka Lingam Tat-Pranamami Sadashiva Lingam ||"}, {"te": "త్రిదళం త్రిగుణాకారం త్రినేత్రం చ త్రియాయుధమ్ | త్రిజన్మ పాపసంహారకం ఏకబిల్వం శివార్పణమ్ ||", "en": "Tridalam Trigunakaram Trinetram Cha Triyayudham | Trijanma Papa-Samharakam Eka-Bilvam Shivarpannam ||"}, {"te": "అఖండ బిల్వపత్రం చ పూజితం నందికేశ్వరే | శుద్ధం హి పాపనాశనం తత్ప్రణమామి సదాశివ లింగమ్ ||", "en": "Akhanda Bilva-Patram Cha Pujitam Nandikeshvare | Shuddham Hi Papa-Nashanam Tat-Pranamami Sadashiva Lingam ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Samudra Manthanam (Neelakantha), Lingodbhava & Srisailam", "titleTe": "మూలం & చరిత్ర: క్షీరసాగర మథనం (నీలకంఠుడు), లింగోద్భవం & శ్రీశైలం", "meaningEn": "How Lord Shiva held Halahala to protect creation, manifested as the infinite pillar of light on Maha Shivaratri, and presides at Srisailam.", "meaningTe": "లోకరక్షణార్థం హాలాహలాన్ని కంఠంలో దాచుకున్న నీలకంఠుని త్యాగం, మహాశివరాత్రి లింగోద్భవ కథ మరియు శ్రీశైల మల్లికార్జున జ్యోతిర్లింగ క్షేత్ర చరిత్ర.", "entries": [{"te": "క్షీరసాగర మథనంలో ఉద్భవించిన హాలాహల విషం లోకాలను దహించకుండా పరమశివుడు తన కంఠంలో నిలిపి నీలకంఠుడిగా నిలిచారు.", "en": "When Halahala poison emerged during the churning of the cosmic ocean, Lord Shiva held it in his throat to protect all beings, becoming Neelakantha."}, {"te": "ద్వాదశ జ్యోతిర్లింగాలలో ఒకటైన శ్రీశైలంలో నంది పర్వతంపై భ్రమరాంబికా సమేత మల్లికార్జునునిగా వెలసిన స్వామి క్షేత్రం అత్యంత పవిత్రమైనది.", "en": "Revered among the twelve Jyotirlingas, Sri Mallikarjuna Swamy presides with Goddess Bhramaramba at Srisailam."}]}, {"cat": "HUMMING", "titleEn": "Om Namah Shivaya & Shambho Sadashiva Chanting", "titleTe": "ఓం నమః శివాయ & శంభో సదాశివ నామ జపం", "meaningEn": "Steady Panchakshari chant for inner stillness.", "meaningTe": "మనశ్శాంతి, అంతర్ముఖ ధ్యానం కోసం జపించే పంచాక్షరి మంత్రం.", "entries": [{"te": "ఓం నమః శివాయ • శివాయ నమః ఓం • శంభో శంకర • హర హర మహాదేవ ||", "en": "Om Namah Shivaya • Shivaya Namah Om • Shambho Shankara • Hara Hara Mahadeva ||"}]}, {"cat": "HARATHI", "titleEn": "Karpura Gauram & Shiva Mangala Harathi", "titleTe": "కర్పూర గౌరం & శివ మంగళ హారతి", "meaningEn": "Traditional camphor lamp invocation uniting Shiva and Parvati.", "meaningTe": "పార్వతీ పరమేశ్వరులకు సమర్పించే కర్పూర మంగళ హారతి.", "entries": [{"te": "కర్పూర గౌరం కరుణావతారం సంసారసారం భుజగేంద్రహారమ్ | సదా వసంతం హృదయారవిందే భవం భవానీసహితం నమామి ||\nజయ మంగళం నిత్య శుభ మంగళం — సాంబశివునకు శుభ మంగళం ||", "en": "Karpura Gauram Karunavataram Samsara-Saram Bhujagendraharm | Sada Vasantam Hridayaravinde Bhavam Bhavani-Sahitam Namami ||"}]}]}, {"id": "kanaka_durga_lalitha", "nameEn": "Kanaka Durga & Lalitha", "nameTe": "శ్రీ కనకదుర్గ & లలితా దేవి", "emoji": "🌺", "items": [{"cat": "SLOKA", "titleEn": "Sarva Mangala Mangalye & Sri Lalitha Dhyana Slokas", "titleTe": "సర్వ మంగళ మాంగళ్యే & శ్రీ లలితా ధ్యాన శ్లోకాలు", "meaningEn": "Invocations to Vijayawada Kanaka Durga, Srisailam Bhramaramba, and Sri Lalitha Tripurasundari.", "meaningTe": "ఇంద్రకీలాద్రి కనకదుర్గమ్మ, భ్రమరాంబికా మరియు శ్రీ లలితా త్రిపురసుందరీ అమ్మవారి ధ్యాన శ్లోకాలు.", "entries": [{"te": "సర్వ మంగళ మాంగళ్యే శివే సర్వార్థ సాధికే | శరణ్యే త్ర్యంబకే గౌరి నారాయణి నమోఽస్తు తే ||", "en": "Sarva Mangala Mangalye Shive Sarvartha Sadhike | Sharanye Tryambake Gauri Narayani Namostu Te ||"}, {"te": "యా దేవీ సర్వభూతేషు శక్తిరూపేణ సంస్థితా | నమస్తస్యై నమస్తస్యై నమస్తస్యై నమో నమః ||", "en": "Ya Devi Sarva-Bhuteshu Shakti-Rupena Samsthita | Namastasyai Namastasyai Namastasyai Namo Namah ||"}, {"te": "సిందూరారుణ విగ్రహాం త్రినయనాం మాణిక్యమౌళిస్ఫురత్ తారానాయక శేఖరాం స్మితముఖీం ఆపీనవక్షోరుహామ్ ||", "en": "Sinduraruna Vigraham Trinayanam Manikya-Mauli-Sphurat Tara-Nayaka Shekharam Smita-Mukhim Apina-Vakshoruham ||"}]}, {"cat": "POEM", "titleEn": "Aigiri Nandini (Mahishasura Mardini Stotram)", "titleTe": "అయిగిరి నందిని (మహిషాసుర మర్దిని స్తోత్రం)", "meaningEn": "Classical stotram celebrating Mother Adi Shakti vanquishing Mahishasura.", "meaningTe": "మహిషాసురుని సంహరించిన ఆదిశక్తి వైభవాన్ని కీర్తించే స్తోత్ర పంక్తులు.", "entries": [{"te": "అయి గిరినందిని నందితమేదిని విశ్వవినోదిని నందినుతే | గిరివరవింధ్యశిరోధినివాసిని విష్ణువిలాసిని జిష్ణునుతే ||", "en": "Ayi Giri-Nandini Nandita-Medini Vishva-Vinodini Nandinute | Giri-Vara-Vindhya-Shirodhi-Nivasini Vishnu-Vilasini Jishnunute ||"}, {"te": "భగవతి హే శితికంఠకుటుంబిని భూరికుటుంబిని భూరికృతే | జయ జయ హే మహిషాసురమర్దిని రమ్యకపర్దిని శైలసుతే ||", "en": "Bhagavati He Shiti-Kantha-Kutumbini Bhuri-Kutumbini Bhuri-Krite | Jaya Jaya He Mahishasura-Mardini Ramya-Kapardini Shaila-Sute ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Adi Shakti, Indrakeeladri Kanaka Durga & Dasara", "titleTe": "మూలం & చరిత్ర: ఆదిశక్తి, ఇంద్రకీలాద్రి కనకదుర్గమ్మ & దసరా వైభవం", "meaningEn": "Origin of Devi worship, Sage Indrakeela's penance beside River Krishna at Vijayawada, and Sharad Navaratri.", "meaningTe": "ఆదిశక్తి ఆవిర్భావ కథ, కృష్ణా నదీ తీరాన ఇంద్రకీలుని తపస్సుతో వెలసిన కనకదుర్గమ్మ చరిత్ర మరియు దసరా నవరాత్రి అలంకారాలు.", "entries": [{"te": "కృష్ణా నదీ తీరాన ఇంద్రకీలాద్రిపై స్వయంభువుగా వెలసిన శ్రీ కనకదుర్గా దేవి శరన్నవరాత్రులలో తొమ్మిది అలంకారాలలో భక్తులకు దర్శనమిస్తూ సర్వశుభాలను ప్రసాదిస్తారు.", "en": "Self-manifested on Indrakeeladri beside the Krishna river, Sri Kanaka Durga blesses devotees in nine sacred alankarams during Sharad Navaratri."}]}, {"cat": "HUMMING", "titleEn": "Om Dum Durgayai & Sri Matre Namah Japa", "titleTe": "ఓం దుం దుర్గాయై నమః & శ్రీ మాత్రే నమః జపం", "meaningEn": "Devotional chanting of Mother's auspicious names.", "meaningTe": "అమ్మవారి మంగళ నామాలను స్మరించే జపం.", "entries": [{"te": "ఓం దుం దుర్గాయై నమః • శ్రీ మాత్రే నమః • జై కనకదుర్గా ||", "en": "Om Dum Durgayai Namah • Sri Matre Namah • Jai Kanaka Durga ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Kanaka Durga & Lalitha Mangala Harathi", "titleTe": "శ్రీ కనకదుర్గ & లలితా మంగళ హారతి", "meaningEn": "Auspicious mangala harathi offered to Devi.", "meaningTe": "అమ్మవారికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — ఇంద్రకీలాద్రి కనకదుర్గమ్మకు మంగళం ||\nనీరాజనం సమర్పయామి — శ్రీ కనకదుర్గా దేవ్యై నమః ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Kanaka Durga ||"}]}]}, {"id": "mahalakshmi_padmavathi", "nameEn": "Mahalakshmi & Padmavathi", "nameTe": "శ్రీ మహాలక్ష్మి & పద్మావతి అమ్మవారు", "emoji": "🪙", "items": [{"cat": "SLOKA", "titleEn": "Mahalakshmi Ashtakam & Padmavathi Dhyana Slokas", "titleTe": "మహాలక్ష్మీ అష్టకం & శ్రీ పద్మావతి ధ్యాన శ్లోకాలు", "meaningEn": "Invocations to Ashtalakshmi and Tiruchanur Sri Padmavathi Devi for prosperity, peace, and grace.", "meaningTe": "అష్టలక్ష్ములను, తిరుచానూరు శ్రీ పద్మావతి అమ్మవారిని స్మరించే స్తోత్ర శ్లోకాలు.", "entries": [{"te": "నమస్తేఽస్తు మహామాయే శ్రీపీఠే సురపూజితే | శంఖచక్ర గదాహస్తే మహాలక్ష్మి నమోఽస్తు తే ||", "en": "Namastestu Mahamaye Sripithe Surapujite | Shankha-Chakra Gada-Haste Mahalakshmi Namostu Te ||"}, {"te": "పద్మాననే పద్మ ఊరు పద్మాక్షీ పద్మసంభవే | తన్మే భజసి పద్మాక్షీ యేన సౌఖ్యం లభామ్యహమ్ ||", "en": "Padmanane Padma-Uru Padmakshi Padmasambhave | Tanme Bhajasi Padmakshi Yena Saukhyam Labhamyaham ||"}]}, {"cat": "POEM", "titleEn": "Kanakadhara Stotram (Adi Shankaracharya)", "titleTe": "కనకధారా స్తోత్రం (ఆది శంకరాచార్యులు)", "meaningEn": "Hymn composed by Adi Shankaracharya invoking Goddess Mahalakshmi's grace.", "meaningTe": "ఆదిశంకరాచార్యుల కనకధారా స్తోత్ర పంక్తులు.", "entries": [{"te": "అంగనం హరేః పులకభూషణమాశ్రయంతీ భృంగాంగనా ముకుళతాం బ్రజతం తమాలమ్ | అంగీకృతాఖిల విభూతిరపాంగలీలా మాంగళ్యదాస్తు మమ మంగళదేవతాయాః ||", "en": "Anganam Hareh Pulaka-Bhushanam-Ashrayanti Bhringangana Mukulatam Brajatam Tamalam | Angikritakhila Vibhutir-Apanga-Lila Mangalyadastu Mama Mangala-Devatayah ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Padma Sarovaram, Tiruchanur & Varalakshmi Vratam", "titleTe": "మూలం & చరిత్ర: పద్మ సరోవరం, తిరుచానూరు & వరలక్ష్మీ వ్రతం", "meaningEn": "Origin of Sri Padmavathi on a golden lotus in Tiruchanur and the sacred tradition of Varalakshmi Vratam.", "meaningTe": "తిరుచానూరు పద్మ సరోవరంలో బంగారు కమలంపై అవతరించిన పద్మావతి అమ్మవారి చరిత్ర మరియు వరలక్ష్మీ వ్రత విశిష్టత.", "entries": [{"te": "తిరుచానూరు పద్మ సరోవరంలో బంగారు కమలంపై ఆవిర్భవించిన శ్రీ పద్మావతి అమ్మవారు భక్తుల కోర్కెలను తీరుస్తూ, శ్రావణ శుక్రవార వరలక్ష్మీ వ్రతంతో కుటుంబ సౌభాగ్యాన్ని ప్రసాదిస్తారు.", "en": "Emerging on a golden lotus in Tiruchanur's Padma Sarovaram, Sri Padmavathi Devi blesses devotees with harmony and grace."}]}, {"cat": "HUMMING", "titleEn": "Om Shreem Mahalakshmyai Namah Japa", "titleTe": "ఓం శ్రీం మహాలక్ష్మ్యై నమః జపం", "meaningEn": "Sacred Mahalakshmi mantra japa.", "meaningTe": "శ్రీ మహాలక్ష్మీ మంత్ర జపం.", "entries": [{"te": "ఓం శ్రీం హ్రీం శ్రీం కమలే కమలాలయే ప్రసీద ప్రసీద శ్రీం హ్రీం శ్రీం ఓం మహాలక్ష్మ్యై నమః ||", "en": "Om Shreem Hreem Shreem Kamale Kamalalaye Prasida Prasida Shreem Hreem Shreem Om Mahalakshmyai Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Mahalakshmi & Alamelumanga Mangala Harathi", "titleTe": "శ్రీ మహాలక్ష్మి & అలమేలుమంగ మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Goddess Mahalakshmi.", "meaningTe": "శ్రీ మహాలక్ష్మీ, అలమేలుమంగ అమ్మవారికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — అలమేలుమంగ పద్మావతి అమ్మవారికి మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Padmavathi Mahalakshmi ||"}]}]}, {"id": "saraswati", "nameEn": "Sri Gnana Saraswati", "nameTe": "శ్రీ జ్ఞాన సరస్వతి దేవి", "emoji": "📖", "items": [{"cat": "SLOKA", "titleEn": "Ya Kundendu Tushara Hara Dhavala & Vidyarambha Slokas", "titleTe": "యా కుందేందు తుషారహారధవళా & విద్యారంభ శ్లోకాలు", "meaningEn": "Invocations to Basara Gnana Saraswati and Sringeri Sharadamba for learning, speech, and wisdom.", "meaningTe": "బాసర జ్ఞాన సరస్వతి, శృంగేరి శారదాంబ అమ్మవారి అనుగ్రహం కోసం పఠించే విద్యా శ్లోకాలు.", "entries": [{"te": "యా కుందేందు తుషారహారధవళా యా శుభ్రవస్త్రాన్వితా యా వీణావరదండమండితకరా యా శ్వేతపద్మాసనా ||", "en": "Ya Kundendu Tushara-Hara-Dhavala Ya Shubhra-Vastranvita Ya Vina-Vara-Danda-Mandita-Kara Ya Shveta-Padmasana ||"}, {"te": "సరస్వతి నమస్తుభ్యం వరదే కామరూపిణి | విద్యారంభం కరిష్యామి సిద్ధిర్భవతు మే సదా ||", "en": "Sarasvati Namastubhyam Varade Kamarupini | Vidyarambham Karishyami Siddhir-Bhavatu Me Sada ||"}]}, {"cat": "POEM", "titleEn": "Saraswati Stotram & Vak-Shuddhi Verses", "titleTe": "సరస్వతీ స్తోత్రం & వాక్శుద్ధి పంక్తులు", "meaningEn": "Verses seeking clarity of intellect, music, and knowledge.", "meaningTe": "సంగీత, సాహిత్య, విద్యా వైదుష్యం కోసం ప్రార్థించే సరస్వతీ స్తుతి.", "entries": [{"te": "వీణాపుస్తక ధారిణీమభయదాం జాడ్యాంధకారాపహామ్ | హస్తే స్ఫాటికమాలికాం విదధతీం పద్మాసనే సంస్థితామ్ ||", "en": "Vina-Pustaka Dharinim-Abhayadam Jadyandhakarapaham | Haste Sphatika-Malikam Vidadhatim Padmasane Samsthitam ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Basara Godavari Kshetram & Aksharabhyasam", "titleTe": "మూలం & చరిత్ర: బాసర గోదావరి క్షేత్రం & అక్షరాభ్యాస సంప్రదాయం", "meaningEn": "How Sage Vyasa consecrated Sri Gnana Saraswati on the Godavari banks at Basara.", "meaningTe": "వేదవ్యాస మహర్షి గోదావరి తీరంలోని బాసరలో ప్రతిష్ఠించిన జ్ఞాన సరస్వతి క్షేత్ర చరిత్ర మరియు అక్షరాభ్యాస సంప్రదాయం.", "entries": [{"te": "గోదావరి నదీ తీరాన బాసరలో వేదవ్యాస మహర్షి ప్రతిష్ఠించిన శ్రీ జ్ఞాన సరస్వతీ దేవి సన్నిధిలో చిన్నారులకు అక్షరాభ్యాసం నిర్వహించడం తెలుగు రాష్ట్రాలలో విశేష సంప్రదాయం.", "en": "Consecrated by Sage Vyasa at Basara on the Godavari banks, Sri Gnana Saraswati is revered across Telangana and Andhra for Aksharabhyasam."}]}, {"cat": "HUMMING", "titleEn": "Om Aim Saraswatyai Namah Japa", "titleTe": "ఓం ఐం సరస్వత్యై నమః జపం", "meaningEn": "Chant before study, exams, or creative work.", "meaningTe": "అధ్యయనం, పరీక్షల ముందు జపించే సరస్వతీ మంత్రం.", "entries": [{"te": "ఓం ఐం మహాసరస్వత్యై నమః • ఓం వాగ్దేవ్యై నమః ||", "en": "Om Aim Mahasaraswatyai Namah • Om Vagdevyai Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Saraswati & Sharadamba Mangala Harathi", "titleTe": "శ్రీ సరస్వతి & శారదాంబ మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Goddess Saraswati.", "meaningTe": "జ్ఞాన సరస్వతీ దేవికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — బాసర జ్ఞాన సరస్వతీ అమ్మవారికి మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Gnana Saraswati ||"}]}]}, {"id": "grama_devatas", "nameEn": "Grama Devatas & Sammakka", "nameTe": "తెలంగాణ-ఆంధ్ర గ్రామదేవతలు & సమ్మక్క-సారక్క", "emoji": "🪘", "items": [{"cat": "SLOKA", "titleEn": "Mahankali, Maisamma, Pochamma, Yellamma & Peddamma Invocations", "titleTe": "మహంకాళి, మైసమ్మ, పోచమ్మ, ఎల్లమ్మ & పెద్దమ్మ ప్రార్థనలు", "meaningEn": "Protective invocations to the guardian mother deities of Telangana and Andhra Pradesh.", "meaningTe": "తెలంగాణ, ఆంధ్రప్రదేశ్ గ్రామాలను, కుటుంబాలను చల్లగా కాపాడే గ్రామదేవతల ప్రార్థన శ్లోకాలు.", "entries": [{"te": "ఓం శ్రీ ఉజ్జయినీ మహంకాళి దేవ్యై నమః • మైసమ్మ, పోచమ్మ, ఎల్లమ్మ, పెద్దమ్మ, ముత్యాలమ్మ, నూకాలమ్మ తల్లులకు వందనం ||", "en": "Om Sri Ujjaini Mahankali Devyai Namah • Salutations to Maisamma, Pochamma, Yellamma, Peddamma, Muthyalamma, and Nookalamma ||"}, {"te": "సర్వబాధా ప్రశమనం త్రైలోక్యస్యాఖిలేశ్వరి | ఏవమేవ త్వయా కార్యమస్మద్వైరి వినాశనమ్ ||", "en": "Sarva-Badha Prashamanam Trailokyasyakhileshvari | Evameva Tvaya Karyam-Asmad-Vairi Vinashanam ||"}]}, {"cat": "POEM", "titleEn": "Bonalu & Medaram Sammakka-Sarakka Folk Devotional Verses", "titleTe": "బోనాలు & మేడారం సమ్మక్క-సారక్క జానపద భక్తి పంక్తులు", "meaningEn": "Traditional Telangana devotional verses sung during Ashada Bonalu and Medaram Sammakka-Sarakka Jatara.", "meaningTe": "ఆషాఢ బోనాల జాతర మరియు మేడారం సమ్మక్క-సారక్క మహాజాతరలో భక్తులు ఆలపించే భక్తి పంక్తులు.", "entries": [{"te": "బంగారు బోనమెత్తి బారులు తీరినారు • ఉజ్జయినీ మహంకాళి తల్లి నీకు మొక్కులమ్మా ||", "en": "Carrying golden Bonam pots in devotion, devotees offer heartfelt prayers to Mother Ujjaini Mahankali."}, {"te": "మేడారం వనదేవతలు సమ్మక్క సారలమ్మ • భక్తుల పాలిట కల్పవల్లులు ||", "en": "Forest goddesses Sammakka and Saralamma of Medaram — eternal protectors of devotees."}]}, {"cat": "STORY", "titleEn": "Origin & History: Secunderabad Bonalu (1813) & Medaram Sammakka-Sarakka", "titleTe": "మూలం & చరిత్ర: సికింద్రాబాద్ బోనాలు (1813) & మేడారం సమ్మక్క-సారక్క జాతర", "meaningEn": "Origin of Telangana Bonalu in Hyderabad-Secunderabad and the tribal valor of Sammakka and Saralamma at Medaram.", "meaningTe": "హైదరాబాద్-సికింద్రాబాద్ బోనాల చరిత్ర (1813) మరియు మేడారం సమ్మక్క-సారక్క వీరగాథ, మహాజాతర విశేషాలు.", "entries": [{"te": "1813లో జంటనగరాలలో ప్రబలిన వ్యాధుల నివారణకు అమ్మవారికి మొక్కుకుని బోనాలు సమర్పించడంతో ప్రారంభమైన ఉజ్జయినీ మహంకాళి బోనాలు నేటికీ భక్తితో కొనసాగుతున్నాయి.", "en": "Ujjaini Mahankali Bonalu in Secunderabad-Hyderabad began with vows of gratitude and devotion in 1813 and remains a cherished festival."}, {"te": "మేడారం అడవులలో ధర్మం, ప్రజల రక్షణ కోసం పోరాడిన సమ్మక్క-సారక్కల త్యాగానికి గుర్తుగా మాఘ శుద్ధ పౌర్ణమి వేళ మేడారం మహాజాతర జరుగుతుంది.", "en": "The biennial Medaram Jatara honors tribal heroines Sammakka and Saralamma on Magha Shukla Purnima."}]}, {"cat": "HUMMING", "titleEn": "Jai Mahankali & Jai Sammakka-Sarakka Chanting", "titleTe": "జై మహంకాళి & జై సమ్మక్క-సారక్క నామ జపం", "meaningEn": "Devotional invocation of Grama Devatas.", "meaningTe": "గ్రామదేవతలను స్మరించే జప పంక్తులు.", "entries": [{"te": "జై ఉజ్జయినీ మహంకాళి • జై సమ్మక్క సారలమ్మ • జై పోచమ్మ తల్లి ||", "en": "Jai Ujjaini Mahankali • Jai Sammakka Saralamma • Jai Pochamma Talli ||"}]}, {"cat": "HARATHI", "titleEn": "Grama Devata & Sammakka-Sarakka Mangala Harathi", "titleTe": "గ్రామదేవతల & సమ్మక్క-సారక్క మంగళ హారతి", "meaningEn": "Auspicious mangala harathi for village and family well-being.", "meaningTe": "గ్రామ క్షేమం, కుటుంబ రక్షణ కోసం సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — మహంకాళి, సమ్మక్క-సారక్క తల్లులకు మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Mahankali and Sammakka-Sarakka ||"}]}]}, {"id": "ganesha", "nameEn": "Lord Ganesha (Vinayaka)", "nameTe": "శ్రీ మహాగణపతి (వినాయకుడు)", "emoji": "🐘", "items": [{"cat": "SLOKA", "titleEn": "Vakratunda Mahakaya & Sankata Nashana Ganesha Stotram", "titleTe": "వక్రతుండ మహాకాయ & సంకట నాశన గణేశ స్తోత్రం", "meaningEn": "Obstacle-removing invocations to Lord Ganesha and Kanipakam Varasiddhi Vinayaka.", "meaningTe": "విఘ్న నివారణ కోసం పఠించే గణపతి శ్లోకాలు మరియు సంకట నాశన గణేశ స్తోత్రం.", "entries": [{"te": "వక్రతుండ మహాకాయ సూర్యకోటి సమప్రభ | నిర్విఘ్నం కురు మే దేవ సర్వకార్యేషు సర్వదా ||", "en": "Vakratunda Mahakaya Surya-Koti Samaprabha | Nirvighnam Kuru Me Deva Sarva-Karyeshu Sarvada ||"}, {"te": "ప్రణమ్య శిరసా దేవం గౌరీపుత్రం వినాయకమ్ | భక్తావాసం స్మరేన్నిత్యం ఆయుష్కామార్థ సిద్ధయే ||", "en": "Pranamya Shirasa Devam Gauriputram Vinayakam | Bhaktavasam Smaren-Nityam Ayuh-Kamartha Siddhaye ||"}]}, {"cat": "POEM", "titleEn": "Ganesha Pancharatnam (Mudakaratta Modakam)", "titleTe": "గణేశ పంచరత్నం (ముదాకరాత్త మోదకం)", "meaningEn": "Adi Shankaracharya's joyful hymn to Lord Ganesha.", "meaningTe": "ఆదిశంకరులు రచించిన శ్రీ గణేశ పంచరత్న స్తోత్ర పంక్తులు.", "entries": [{"te": "ముదాకరాత్త మోదకం సదా విముక్తి సాధకమ్ | కలాధరావతంసకం విలాసిలోక రక్షకమ్ ||", "en": "Mudakaratta Modakam Sada Vimukti Sadhakam | Kaladharavatamsakam Vilasiloka Rakshakam ||"}, {"te": "అనాదితాపహారకం అచింత్యరూపమద్వయమ్ | భక్తి ప్రియం గణేశ్వరం వినాయకం నమామ్యహమ్ ||", "en": "Anaditapa-Harakam Achintya-Rupam-Advayam | Bhakti Priyam Ganeshvaram Vinayakam Namamyaham ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Prathama Pujya Boon & Kanipakam Vinayaka", "titleTe": "మూలం & చరిత్ర: ప్రథమ పూజ్య వరం & కాణిపాకం స్వయంభువు వినాయకుడు", "meaningEn": "How Lord Ganesha earned first worship in rituals and the sacred history of Kanipakam Varasiddhi Vinayaka.", "meaningTe": "సమస్త శుభకార్యాలలో తొలి పూజ అందుకునే వినాయకుని కథ మరియు కాణిపాకం స్వయంభువు వినాయక క్షేత్ర చరిత్ర.", "entries": [{"te": "తల్లిదండ్రులైన శివపార్వతులనే సమస్త విశ్వంగా భావించి ప్రదక్షిణ చేసిన వినాయకుడు ప్రథమ పూజ్య వరం పొందారు; కాణిపాకంలో బావిలో స్వయంభువుగా వెలసి భక్తుల సత్యప్రమాణాలకు సాక్షిగా నిలుస్తున్నారు.", "en": "Honoring Shiva and Parvati as the universe, Ganesha earned first worship in all rites and manifests as Swayambhu Varasiddhi Vinayaka at Kanipakam."}]}, {"cat": "HUMMING", "titleEn": "Om Gam Ganapataye Namah Japa", "titleTe": "ఓం గం గణపతయే నమః జపం", "meaningEn": "Focused mantra japa before starting any new task.", "meaningTe": "నూతన కార్యాలు ప్రారంభించే ముందు జపించే గణపతి మంత్రం.", "entries": [{"te": "ఓం గం గణపతయే నమః • శ్రీ మహాగణాధిపతయే నమః ||", "en": "Om Gam Ganapataye Namah • Sri Mahaganadhipataye Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Siddhi Vinayaka Mangala Harathi", "titleTe": "శ్రీ సిద్ధి వినాయక మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Lord Ganesha.", "meaningTe": "శ్రీ మహాగణపతికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — కాణిపాకం వరసిద్ధి వినాయకునకు మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Lord Ganesha ||"}]}]}, {"id": "subramanya", "nameEn": "Subramanya / Murugan", "nameTe": "శ్రీ సుబ్రహ్మణ్య స్వామి (మురుగన్)", "emoji": "🦚", "items": [{"cat": "SLOKA", "titleEn": "Shadananam Kumkuma Rakta Varnam & Subramanya Bhujangam", "titleTe": "షడాననం కుంకుమరక్తవర్ణం & సుబ్రహ్మణ్య భుజంగం", "meaningEn": "Invocations to Lord Subramanya of Mopidevi, Kukke Subramanya, Palani, Tiruchendur, and Tiruttani.", "meaningTe": "మోపిదేవి, కుక్కె సుబ్రహ్మణ్యం, పళని, తిరుచెందూర్, తిరుత్తణి క్షేత్రాల శ్రీ సుబ్రహ్మణ్య స్వామి శ్లోకాలు.", "entries": [{"te": "షడాననం కుంకుమరక్తవర్ణం మహామతిం దివ్యమయూరవాహనమ్ | రుద్రస్య సూనుం సురసైన్యనాథం గుహం సదా శరణమహం ప్రపద్యే ||", "en": "Shadananam Kumkuma-Rakta-Varnam Mahamatim Divya-Mayura-Vahanam | Rudrasya Sunum Sura-Sainya-Natham Guham Sada Sharanam-Aham Prapadye ||"}, {"te": "సదా బాలరూపాపి విఘ్నాద్రిహంత్రీ మహాదంతివక్త్రాపి పంచాస్యమాన్యా | విధీంద్రాదిమృగ్యా గణేశాభిధా మే విధత్తాం శ్రియం కాపి కల్యాణమూర్తిః ||", "en": "Subramanya Bhujangam invocation by Adi Shankaracharya seeking wisdom, courage, and protection."}]}, {"cat": "POEM", "titleEn": "Skanda Shashti Kavacham & Vel Muruga Verses", "titleTe": "స్కంద షష్ఠి కవచం & వేల్ మురుగ భక్తి పంక్తులు", "meaningEn": "Devotional praise of Lord Murugan's sacred Vel (lance) and six abodes (Arupadaiveedu).", "meaningTe": "షణ్ముఖుని శక్తి ఆయుధమైన వేల్ మహిమను, ఆరుపడైవీడు క్షేత్రాలను స్మరించే భక్తి పంక్తులు.", "entries": [{"te": "వల్లి దేవసేనా సమేత శ్రీ సుబ్రహ్మణ్య స్వామినే నమో నమః • వేల్ వేల్ మురుగా ||", "en": "Salutations to Sri Subramanya Swamy with Valli and Devasena • Vel Vel Muruga ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Kartikeya Birth, Skanda Shashti & Mopidevi-Kukke", "titleTe": "మూలం & చరిత్ర: కార్తికేయ ఆవిర్భావం, స్కంద షష్ఠి & మోపిదేవి-కుక్కె క్షేత్రాలు", "meaningEn": "Origin of Lord Subramanya nurtured by Krittika maidens, Skanda Shashti victory, and South Indian shrines.", "meaningTe": "కృత్తికా నక్షత్ర దేవతల వద్ద పెరిగి షణ్ముఖుడిగా అవతరించిన కథ, స్కంద షష్ఠి విశిష్టత మరియు మోపిదేవి, కుక్కె సుబ్రహ్మణ్య క్షేత్ర విశేషాలు.", "entries": [{"te": "మార్గశిర శుద్ధ షష్ఠి (సుబ్రహ్మణ్య షష్ఠి) నాడు దేవసేనాధిపతిగా అసురులను సంహరించి ధర్మాన్ని నిలబెట్టిన శ్రీ సుబ్రహ్మణ్య స్వామి మోపిదేవి, కుక్కె సుబ్రహ్మణ్యం వంటి క్షేత్రాలలో భక్తులకు అనుగ్రహిస్తున్నారు.", "en": "Observed on Margashira Shukla Shashti, Lord Subramanya is worshipped across South Indian shrines for courage, clarity, and well-being."}]}, {"cat": "HUMMING", "titleEn": "Om Saravanabhavaya Namah Japa", "titleTe": "ఓం శరవణభవాయ నమః జపం", "meaningEn": "Six-syllable Shadakshari mantra of Lord Subramanya.", "meaningTe": "సుబ్రహ్మణ్య షడక్షరీ మంత్ర జపం.", "entries": [{"te": "ఓం శరవణభవాయ నమః • ఓం శ్రీ సుబ్రహ్మణ్యాయ నమః ||", "en": "Om Saravanabhavaya Namah • Om Sri Subrahmanyaya Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Valli Devasena Subramanya Mangala Harathi", "titleTe": "శ్రీ వల్లి దేవసేనా సుబ్రహ్మణ్య మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Lord Subramanya.", "meaningTe": "శ్రీ సుబ్రహ్మణ్య స్వామికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — వల్లి దేవసేనా సమేత సుబ్రహ్మణ్యునకు మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Lord Subramanya ||"}]}]}, {"id": "ayyappa", "nameEn": "Sri Ayyappa Swamy", "nameTe": "శ్రీ అయ్యప్ప స్వామి (ధర్మశాస్తా)", "emoji": "🏔️", "items": [{"cat": "SLOKA", "titleEn": "Bhutanatha Sadananda & Harivarasanam (Full 8 Verses)", "titleTe": "భూతనాథ సదానంద & హరివరాసనం (సంపూర్ణ 8 శ్లోకాలు)", "meaningEn": "Sacred Sabarimala invocation and the full 8-stanza Harivarasanam closing hymn to Lord Ayyappa.", "meaningTe": "శబరిమల శ్రీ ధర్మశాస్తా అయ్యప్ప స్వామి ధ్యాన శ్లోకం మరియు సంపూర్ణ 8 హరివరాసన శ్లోకాలు.", "entries": [{"te": "భూతనాథ సదానంద సర్వభూత దయాపర | రక్ష రక్ష మహాబాహో శాస్త్రే తుభ్యం నమో నమః ||", "en": "Bhutanatha Sadananda Sarvabhuta Dayapara | Raksha Raksha Mahabaho Shastre Tubhyam Namo Namah ||"}, {"te": "1. హరివరాసనం విశ్వమోహనం హరిదధీశ్వరం ఆరాధ్యపాదుకమ్ |\nఅరివిమర్దనం నిత్యనర్తనం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "1. Harivarasanam Vishvamohanam Haridadhishvaram Aradhyapadukam | Arivimardanam Nityanartanam Hariharatmajam Devamashraye ||"}, {"te": "2. శరణ కీర్తన భక్త మానసం భరణ లోలుపం నర్తనాలసమ్ |\nఅరుణ భాసురం భూత నాయకం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "2. Sharana Kirtana Bhakta Manasam Bharana Lolupam Nartanalasam | Aruna Bhasuram Bhuta Nayakam Hariharatmajam Devamashraye ||"}, {"te": "3. ప్రణయ సత్యకం ప్రాణనాయకం ప్రణత కల్పకం సుప్రభాంచితమ్ |\nప్రణవ భాసురం శోభనాననం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "3. Pranaya Satyakam Prananayakam Pranata Kalpakam Suprabhanchitam | Pranava Bhasuram Shobhananam Hariharatmajam Devamashraye ||"}, {"te": "4. తురగ వాహనం సుందరాననం వరగదాయుధం వేదవర్ణితమ్ |\nగురుకృపాకరం కీర్తనప్రియం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "4. Turaga Vahanam Sundarananam Varagadayudham Vedavarnitam | Gurukripakaram Kirtanapriyam Hariharatmajam Devamashraye ||"}, {"te": "5. త్రిభువనార్చితం దేవతాత్మకం త్రినయనం ప్రభుం దివ్యదేశికమ్ |\nత్రిదశ పూజితం చింతకాంతకం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "5. Tribhuvanarchitam Devatatmakam Trinetram Prabhum Divyadeshikam | Tridasha Pujitam Chintakantakam Hariharatmajam Devamashraye ||"}, {"te": "6. భవభయాపహం భావుకావహం భువన మోహనం భూతిభూషణమ్ |\nధవళ వాహనం దివ్యవారణమ్ హరిహరాత్మజం దేవమాశ్రయే ||", "en": "6. Bhavabhayahapaham Bhavukavaham Bhuvana Mohanam Bhutibhushanam | Dhavala Vahanam Divyavaranam Hariharatmajam Devamashraye ||"}, {"te": "7. కళమృదుస్మితం సుందరాననం కళభ కోమలం గాత్రమోహనమ్ |\nకళభకేసరి వాజివాహనం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "7. Kalamridusmitam Sundarananam Kalabha Komalam Gatramohanam | Kalabhakesari Vajivahanam Hariharatmajam Devamashraye ||"}, {"te": "8. శ్రితజనప్రియం చింతకాంతకం శ్రుతివిభూషణం సాధుజీవనమ్ |\nశ్రుతిమనోహరం గీతలాలసం హరిహరాత్మజం దేవమాశ్రయే ||", "en": "8. Shritajanapriyam Chintakantakam Shrutivibhushanam Sadhujivanam | Shrutimanoharam Gitalalasam Hariharatmajam Devamashraye ||"}]}, {"cat": "POEM", "titleEn": "Pallikattu Sabarimalaikku & Swamy Sharanam Verses", "titleTe": "పల్లికట్టు శబరిమలకు & అయ్యప్ప శరణు ఘోష పంక్తులు", "meaningEn": "Devotional verses sung during Mandala-Makaravilakku vratham and Irumudi pilgrimage.", "meaningTe": "మండల దీక్ష, ఇరుముడి యాత్ర మరియు మకరజ్యోతి దర్శన వేళల్లో ఆలపించే భక్తి పంక్తులు.", "entries": [{"te": "స్వామియే శరణం అయ్యప్ప • హరిహర సుతనే శరణం అయ్యప్ప • పందళ రాజా శరణం అయ్యప్ప ||", "en": "Swamiye Sharanam Ayyappa • Harihara Sutane Sharanam Ayyappa • Pandala Raja Sharanam Ayyappa ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Manikanta of Pandalam, Puli Paal & Sabarimala Tatvamasi", "titleTe": "మూలం & చరిత్ర: పందళ మణికంఠుని కథ & శబరిమల 'తత్త్వమసి' సందేశం", "meaningEn": "How Manikanta fulfilled the quest for tigress milk and established Sabarimala's 18 sacred steps.", "meaningTe": "పందళ రాజుకు లభించిన మణికంఠుడు పులిపాలు తెచ్చి, శబరిమల పదునెట్టాంబడిపై కొలువై 'తత్త్వమసి' అనే అద్వైత సత్యాన్ని బోధించిన కథ.", "entries": [{"te": "హరిహర పుత్రుడైన మణికంఠుడు శబరిమలలో పదునెట్టాంబడి (18 మెట్లు) పై కొలువై, 'తత్త్వమసి' (నీవే అది) అనే మహావాక్యంతో సమస్త భక్తులలో దైవత్వాన్ని దర్శించే మార్గాన్ని చూపారు.", "en": "Enthroned above the 18 sacred steps at Sabarimala, Lord Ayyappa embodies 'Tat Tvam Asi'—seeing the divine in every fellow pilgrim."}]}, {"cat": "HUMMING", "titleEn": "Swamiye Sharanam Ayyappa Sharanu Ghosha", "titleTe": "స్వామియే శరణం అయ్యప్ప శరణు ఘోష", "meaningEn": "Rhythmic Sabarimala sharanu chant.", "meaningTe": "అయ్యప్ప శరణు ఘోష జపం.", "entries": [{"te": "స్వామియే శరణం అయ్యప్ప • శరణం అయ్యప్ప స్వామి శరణం అయ్యప్ప ||", "en": "Swamiye Sharanam Ayyappa • Sharanam Ayyappa Swami Sharanam Ayyappa ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Dharma Sastha Ayyappa Mangala Harathi", "titleTe": "శ్రీ ధర్మశాస్తా అయ్యప్ప మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Lord Ayyappa.", "meaningTe": "శబరిమల శ్రీ అయ్యప్ప స్వామికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — శబరిగిరి వాసుడు అయ్యప్ప స్వామికి మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Lord Ayyappa ||"}]}]}, {"id": "hanuman", "nameEn": "Sri Anjaneya (Hanuman)", "nameTe": "శ్రీ ఆంజనేయ స్వామి (హనుమంతుడు)", "emoji": "🐒", "items": [{"cat": "SLOKA", "titleEn": "Manojavam Marutatulyavegam & Buddhir Balam Yasho Dhairyam", "titleTe": "మనోజవం మారుతతుల్యవేగం & బుద్ధిర్బలం యశో ధైర్యం", "meaningEn": "Invocations to Sri Anjaneya of Kondagattu, Karmanghat, and Kasapuram for strength and intellect.", "meaningTe": "కొండగట్టు, కర్మన్‌ఘాట్, కసాపురం ఆంజనేయ స్వామి అనుగ్రహం కోసం పఠించే ధ్యాన శ్లోకాలు.", "entries": [{"te": "మనోజవం మారుతతుల్యవేగం జితేంద్రియం బుద్ధిమతాం వరిష్ఠమ్ | వాతాత్మజం వానరయూథముఖ్యం శ్రీరామదూతం శరణం ప్రపద్యే ||", "en": "Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham | Vatatmajam Vanarayutha-Mukhyam Sri-Ramadutam Sharanam Prapadye ||"}, {"te": "బుద్ధిర్బలం యశో ధైర్యం నిర్భయత్వమరోగతా | అజాడ్యం వాక్పటుత్వం చ హనుమత్స్మరణాద్భవేత్ ||", "en": "Buddhir-Balam Yasho Dhairyam Nirbhayatvam-Arogata | Ajadyam Vak-Patutvam Cha Hanumat-Smaranad-Bhavet ||"}]}, {"cat": "POEM", "titleEn": "Sri Hanuman Chalisa (Opening Doha, Opening Verses & Closing Doha)", "titleTe": "శ్రీ హనుమాన్ చాలీసా (ప్రారంభ దోహా, స్తోత్ర పంక్తులు & ముగింపు దోహా)", "meaningEn": "Goswami Tulsidas's beloved devotional hymn to Bajrangbali.", "meaningTe": "గోస్వామి తులసీదాసు రచించిన శ్రీ హనుమాన్ చాలీసా పవిత్ర పంక్తులు.", "entries": [{"te": "శ్రీగురు చరణ సరోజ రజ నిజ మన ముకుర సుధారి |\nబర్నఉ రఘుబర బిమల జసు జో దాయకు ఫల చారి ||", "en": "Shri Guru Charana Saroja Raja Nija Mana Mukura Sudhari | Barnau Raghubara Bimala Jasu Jo Dayaku Phala Chari ||"}, {"te": "జయ హనుమాన్ జ్ఞాన గుణ సాగర్ | జయ కపీశ తిహు లోక ఉజాగర్ ||\nరామదూత అతులిత బలధామా | అంజని పుత్ర పవనసుత నామా ||", "en": "Jaya Hanuman Jnana Guna Sagar | Jaya Kapisha Tihu Loka Ujagar || Ramaduta Atulita Baladhama | Anjani Putra Pavanasuta Nama ||"}, {"te": "పవన తనయ సంకట హరణ మంగళ మూరతి రూప్ |\nరామ లఖన సీతా సహిత హృదయ బసహు సుర భూప్ ||", "en": "Pavana Tanaya Sankata Harana Mangala Murati Rup | Rama Lakhana Sita Sahita Hridaya Basahu Sura Bhup ||"}]}, {"cat": "STORY", "titleEn": "Origin & History: Anjana-Kesari, Sundarakanda & Kondagattu-Karmanghat", "titleTe": "మూలం & చరిత్ర: అంజనా-కేసరి, సుందరకాండ & కొండగట్టు-కర్మన్‌ఘాట్ క్షేత్రాలు", "meaningEn": "Origin of Hanuman as Rudra's incarnation to Anjana and Kesari, Sundarakanda devotion, and Telangana shrines.", "meaningTe": "అంజనాదేవి-కేసరి కుమారునిగా రుద్రాంశతో అవతరించిన హనుమంతుని చరిత్ర, సుందరకాండ మహిమ మరియు కొండగట్టు, కర్మన్‌ఘాట్ ఆలయ విశేషాలు.", "entries": [{"te": "శ్రీరామ నామ స్మరణతో సముద్రాన్ని దాటి లంకలో సీతమ్మకు అభయమిచ్చి, సంజీవని పర్వతాన్ని తెచ్చిన చిరంజీవి శ్రీ ఆంజనేయుడు భక్తి, వినయం, శౌర్యానికి ప్రతీక.", "en": "Crossing the ocean with Rama's name and bringing the Sanjeevani mountain, Chiranjeevi Hanuman remains the eternal symbol of devotion and courage."}, {"te": "తెలంగాణలో కొండగట్టు, కర్మన్‌ఘాట్ వంటి ఆంజనేయ క్షేత్రాలలో శనివారాలు, హనుమత్ జయంతి విశేష పూజలు జరుగుతాయి.", "en": "Kondagattu and Karmanghat in Telangana are prominent centers of Anjaneya devotion."}]}, {"cat": "HUMMING", "titleEn": "Om Sri Hanumate Namah & Jai Bajrangbali Japa", "titleTe": "ఓం శ్రీ హనుమతే నమః & జై వీర హనుమాన్ జపం", "meaningEn": "Courage and focus chant.", "meaningTe": "ధైర్యం, రక్షణ కోసం జపించే హనుమత్ మంత్రం.", "entries": [{"te": "ఓం శ్రీ హనుమతే నమః • జై శ్రీరామ్ • జై వీర హనుమాన్ ||", "en": "Om Sri Hanumate Namah • Jai Sri Ram • Jai Veera Hanuman ||"}]}, {"cat": "HARATHI", "titleEn": "Sri Anjaneya Swamy Mangala Harathi", "titleTe": "శ్రీ ఆంజనేయ స్వామి మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Lord Hanuman.", "meaningTe": "శ్రీ ఆంజనేయ స్వామికి సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — అంజనీపుత్రుడైన ఆంజనేయ స్వామికి మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Sri Anjaneya Swamy ||"}]}]}, {"id": "navagrahas", "nameEn": "All 9 Navagrahas (Surya to Ketu)", "nameTe": "నవగ్రహాలు (సూర్యుడు నుండి కేతువు వరకు)", "emoji": "🪐", "items": [{"cat": "SLOKA", "titleEn": "Complete 9 Navagraha Mantras & Dhyana Slokas (1. Surya, 2. Chandra, 3. Mangala, 4. Budha, 5. Brihaspati/Guru, 6. Shukra, 7. Shani, 8. Rahu, 9. Ketu)", "titleTe": "సంపూర్ణ 9 నవగ్రహ మంత్రాలు & ధ్యాన శ్లోకాలు (సూర్య, చంద్ర, కుజ, బుధ, గురు, శుక్ర, శని, రాహు, కేతు)", "meaningEn": "All nine planetary mantras and traditional invocations—not just Surya—with Telugu and English text.", "meaningTe": "సూర్యుడితో పాటు చంద్ర, కుజ (అంగారక), బుధ, గురు (బృహస్పతి), శుక్ర, శని, రాహు, కేతువుల సంపూర్ణ మంత్రాలు.", "entries": [{"te": "సమష్టి నవగ్రహ మంత్రం: ఆదిత్యాయ చ సోమాయ మంగళాయ బుధాయ చ | గురు శుక్ర శనిభ్యశ్చ రాహవే కేతవే నమః ||", "en": "Combined Navagraha Mantra: Adityaya Cha Somaya Mangalaya Budhaya Cha | Guru Shukra Shanibhyashcha Rahave Ketave Namah ||"}, {"te": "1. సూర్యుడు (Surya — Sunday): ఓం హ్రాం హ్రీం హ్రౌం సః సూర్యాయ నమః | జపాకుసుమ సంకాశం కాశ్యపేయం మహాద్యుతిమ్ | తమోఽరిం సర్వపాపఘ్నం ప్రణతోస్మి దివాకరమ్ ||", "en": "1. Surya (Sunday): Om Hram Hrim Hraum Sah Suryaya Namah | Japakusuma Sankasham Kashyapeyam Mahadyutim | Tamorim Sarva-Papaghnam Pranatosmi Divakaram ||"}, {"te": "2. చంద్రుడు (Chandra / Soma — Monday): ఓం శ్రాం శ్రీం శ్రౌం సః చంద్రాయ నమః | దధిశంఖ తుషారాభం క్షీరోదార్ణవ సంభవమ్ | నమామి శశినం సోమం శంభోర్ముకుట భూషణమ్ ||", "en": "2. Chandra / Soma (Monday): Om Shram Shrim Shraum Sah Chandraya Namah | Dadhi-Shankha Tusharabham Kshirodarnava Sambhavam | Namami Shashinam Somam Shambhor-Mukuta Bhushanam ||"}, {"te": "3. కుజుడు / అంగారకుడు (Mangala — Tuesday): ఓం క్ర్రాం క్రీం క్రౌం సః భౌమాయ నమః | ధరణీ గర్భ సంభూతం విద్యుత్కాంతి సమప్రభమ్ | కుమారం శక్తిహస్తం తం మంగళం ప్రణమామ్యహమ్ ||", "en": "3. Mangala / Kuja (Tuesday): Om Kram Krim Kraum Sah Bhaumaya Namah | Dharani Garbha Sambhutam Vidyut-Kanti Samaprabham | Kumaram Shakti-Hastam Tam Mangalam Pranamamyaham ||"}, {"te": "4. బుధుడు (Budha — Wednesday): ఓం బ్రాం బ్రీం బ్రౌం సః బుధాయ నమః | ప్రియంగు కలికాశ్యామం రూపేణా ప్రతిమం బుధమ్ | సౌమ్యం సౌమ్యగుణోపేతం తం బుధం ప్రణమామ్యహమ్ ||", "en": "4. Budha (Wednesday): Om Bram Brim Braum Sah Budhaya Namah | Priyangu Kalika-Shyamam Rupena Apratimam Budham | Saumyam Saumya-Gunopetam Tam Budham Pranamamyaham ||"}, {"te": "5. గురువు / బృహస్పతి (Brihaspati — Thursday): ఓం గ్రాం గ్రీం గ్రౌం సః గురవే నమః | దేవానాం చ ఋషీణాం చ గురుం కాంచన సన్నిభమ్ | బుద్ధిభూతం త్రిలోకేశం తం నమామి బృహస్పతిమ్ ||", "en": "5. Brihaspati / Guru (Thursday): Om Gram Grim Graum Sah Gurave Namah | Devanam Cha Rishinam Cha Gurum Kanchana Sannibham | Buddhi-Bhutam Trilokesham Tam Namami Brihaspatim ||"}, {"te": "6. శుక్రుడు (Shukra — Friday): ఓం ద్రాం ద్రీం ద్రౌం సః శుక్రాయ నమః | హిమకుంద మృణాలాభం దైత్యానం పరమం గురుమ్ | సర్వశాస్త్ర ప్రవక్తారం భార్గవం ప్రణమామ్యహమ్ ||", "en": "6. Shukra (Friday): Om Dram Drim Draum Sah Shukraya Namah | Hima-Kunda Mrinalabham Daityanam Paramam Gurum | Sarva-Shastra Pravaktaram Bhargavam Pranamamyaham ||"}, {"te": "7. శని (Shani — Saturday): ఓం ప్రాం ప్రీం ప్రౌం సః శనైశ్చరాయ నమః | నీలాంజన సమాభాసం రవిపుత్రం యమాగ్రజమ్ | ఛాయామార్తాండ సంభూతం తం నమామి శనైశ్చరమ్ ||", "en": "7. Shani (Saturday): Om Pram Prim Praum Sah Shanaishcharaya Namah | Nilanjana Samabhasam Ravi-Putram Yamagrajam | Chhaya-Martanda Sambhutam Tam Namami Shanaishcharam ||"}, {"te": "8. రాహువు (Rahu): ఓం భ్రాం భ్రీం భ్రౌం సః రాహవే నమః | అర్ధకాయం మహావీర్యం చంద్రాదిత్య విమర్దనమ్ | సింహికా గర్భ సంభూతం తం రాహుం ప్రణమామ్యహమ్ ||", "en": "8. Rahu: Om Bhram Bhrim Bhraum Sah Rahave Namah | Ardha-Kayam Maha-Viryam Chandraditya Vimardanam | Simhika Garbha Sambhutam Tam Rahum Pranamamyaham ||"}, {"te": "9. కేతువు (Ketu): ఓం స్రాం స్రీం స్రౌం సః కేతవే నమః | పలాశ పుష్ప సంకాశం తారకా గ్రహ మస్తకమ్ | రౌద్రం రౌద్రాత్మకం ఘోరం తం కేతుం ప్రణమామ్యహమ్ ||", "en": "9. Ketu: Om Sram Srim Sraum Sah Ketave Namah | Palasha Pushpa Sankasham Taraka Graha Mastakam | Raudram Raudratmakam Ghoram Tam Ketum Pranamamyaham ||"}]}, {"cat": "POEM", "titleEn": "Navagraha Prarthana & Vara-Dana Verses", "titleTe": "నవగ్రహ ప్రార్థన & అనుగ్రహ స్తోత్ర పంక్తులు", "meaningEn": "Devotional verses praying for harmony, health, wisdom, and peace across all nine grahas.", "meaningTe": "నవగ్రహాల అనుగ్రహంతో ఆరోగ్యం, వివేకం, శాంతి సిద్ధించాలని కోరే స్తోత్ర పంక్తులు.", "entries": [{"te": "ఆరోగ్యం భాస్కరాదిచ్ఛేత్ ధనమిచ్ఛేత్ హుతాశనాత్ | జ్ఞానం మహేశ్వరాదిచ్ఛేత్ మోక్షమిచ్ఛేత్ జనార్దనాత్ ||", "en": "Health from Surya, prosperity from Agni, wisdom from Rudra, and liberation from Narayana."}]}, {"cat": "STORY", "titleEn": "Origin & History of the 9 Navagrahas & Sacred Kshetras", "titleTe": "నవగ్రహాల మూలం, పురాణ చరిత్ర & పుణ్యక్షేత్రాలు", "meaningEn": "Mythological origins and significance of Surya, Chandra, Mangala, Budha, Brihaspati, Shukra, Shani, Rahu, and Ketu.", "meaningTe": "సూర్య, చంద్ర, కుజ, బుధ, గురు, శుక్ర, శని, రాహు, కేతువుల ఆవిర్భావ కథలు మరియు వాటి ఆరాధనా ప్రాధాన్యత.", "entries": [{"te": "సూర్యుడు (అదితి-కశ్యపుల పుత్రుడు, అరసవల్లి), చంద్రుడు (క్షీరసాగర, సోమ), కుజుడు (భూదేవి పుత్రుడు), బుధుడు (చంద్ర-తారా పుత్రుడు), గురువు (అంగీరస పుత్రుడు, దేవగురువు), శుక్రుడు (భృగు పుత్రుడు, అసురగురువు), శని (సూర్య-ఛాయా పుత్రుడు, న్యాయదేవత), రాహు-కేతువులు (స్వర్భాను/సింహికా పుత్రులు, జ్ఞాన-వైరాగ్య సూచికలు).", "en": "Each of the nine Navagrahas has a distinct Puranic lineage and symbolic role—from Surya (vitality), Chandra (mind), Mangala (courage), Budha (intellect), Brihaspati (wisdom), Shukra (arts/harmony), and Shani (discipline/justice) to Rahu and Ketu (moksha/discernment)."}]}, {"cat": "HUMMING", "titleEn": "Navagraha Shanti & Graha Dosha Nivaran Chant", "titleTe": "నవగ్రహ శాంతి మంత్ర జపం", "meaningEn": "Peaceful chant invoking harmony across all nine planets.", "meaningTe": "నవగ్రహాల శాంతి, అనుకూలత కోసం జపించే మంత్రం.", "entries": [{"te": "ఓం నవగ్రహ దేవతాభ్యో నమః • సర్వగ్రహ శాంతిర్భవతు ||", "en": "Om Navagraha Devatabhyo Namah • Sarvagraha Shantir-Bhavatu ||"}]}, {"cat": "HARATHI", "titleEn": "Navagraha Devata Mangala Harathi", "titleTe": "నవగ్రహ దేవతల మంగళ హారతి", "meaningEn": "Auspicious mangala harathi offered to all nine Navagrahas.", "meaningTe": "నవగ్రహ దేవతలకు సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — సూర్యాది నవగ్రహ దేవతలకు శుభ మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to all nine Navagrahas starting with Surya ||"}]}]}, {"id": "raghavendra_datta", "nameEn": "Raghavendra & Dattatreya", "nameTe": "శ్రీ రాఘవేంద్ర & దత్తాత్రేయ స్వామి", "emoji": "🙏", "items": [{"cat": "SLOKA", "titleEn": "Guru Raghavendra Stotram & Sri Guru Dattatreya Slokas", "titleTe": "శ్రీ రాఘవేంద్ర స్తోత్రం & శ్రీ గురు దత్తాత్రేయ శ్లోకాలు", "meaningEn": "Invocations to Rayaru of Mantralayam and Lord Dattatreya (Pithapuram / Ganagapur).", "meaningTe": "మంత్రాలయ శ్రీ రాఘవేంద్ర స్వామిని మరియు పీఠికాపురం శ్రీపాద శ్రీవల్లభ దత్తాత్రేయ స్వామిని స్మరించే శ్లోకాలు.", "entries": [{"te": "పూజ్యాయ రాఘవేంద్రాయ సత్యధర్మరతాయ చ | భజతాం కల్పవృక్షాయ నమతాం కామధేనవే ||", "en": "Pujyaya Raghavendraya Satya-Dharma-Rataya Cha | Bhajatam Kalpa-Vrikshaya Namatam Kama-Dhenave ||"}, {"te": "దుర్వాదిధ్వాంతరవయే వైష్ణవేందీవరేందువే | శ్రీరాఘవేంద్ర గురవే నమోఽత్యంతదయాళవే ||", "en": "Durvadi-Dhvanta-Ravaye Vaishnavendivarenduve | Sri-Raghavendra Gurave Namotyanta-Dayalave ||"}, {"te": "గురుర్బ్రహ్మ గురుర్విష్ణుః గురుర్దేవో మహేశ్వరః | గురుస్సాక్షాత్ పరబ్రహ్మ తస్మై శ్రీగురవే నమః ||", "en": "Gurur-Brahma Gurur-Vishnuh Gurur-Devo Maheshvarah | Guruh-Sakshat Parabrahma Tasmai Sri-Gurave Namah ||"}]}, {"cat": "POEM", "titleEn": "Mantralaya Rayaru & Sripada Srivallabha Stuti", "titleTe": "మంత్రాలయ రాయరు & శ్రీపాద శ్రీవల్లభ స్తుతి", "meaningEn": "Devotional praise of Rayaru and Sri Dattatreya's first Kali Yuga incarnation at Pithapuram.", "meaningTe": "మంత్రాలయ రాయరు మరియు పీఠికాపురం శ్రీపాద శ్రీవల్లభ స్వామి కరుణను కీర్తించే స్తుతి.", "entries": [{"te": "దిగంబరా దిగంబరా శ్రీపాద వల్లభ దిగంబరా || నమ్మితిమి రాఘవేంద్ర గురురాయుని ||", "en": "Digambara Digambara Sripada Vallabha Digambara || We take refuge in Guru Raghavendra Rayaru."}]}, {"cat": "STORY", "titleEn": "Origin & History: Mantralaya Brindavanam & Pithapuram Sripada Srivallabha", "titleTe": "మూలం & చరిత్ర: మంత్రాలయ బృందావనం & పీఠికాపురం శ్రీపాద శ్రీవల్లభ చరిత్ర", "meaningEn": "Origin and sacred history of Mantralayam Brindavanam on the Tungabhadra and Pithapuram, birthplace of Sripada Srivallabha.", "meaningTe": "తుంగభద్రా తీరంలోని మంత్రాలయ బృందావన మహిమ మరియు పీఠికాపురంలో అవతరించిన శ్రీపాద శ్రీవల్లభ స్వామి చరిత్ర.", "entries": [{"te": "మంత్రాలయంలో సజీవ బృందావనంలో కొలువైన శ్రీ రాఘవేంద్ర స్వామి, మరియు పీఠికాపురంలో దత్తావతారంగా జన్మించిన శ్రీపాద శ్రీవల్లభ స్వామి భక్తులకు నిత్యం అభయమిస్తున్నారు.", "en": "Sri Raghavendra Swami at Mantralayam and Sri Dattatreya avatar Sripada Srivallabha at Pithapuram continue to bless seekers with wisdom and grace."}]}, {"cat": "HUMMING", "titleEn": "Om Sri Raghavendraya & Om Sri Gurudattaya Japa", "titleTe": "ఓం శ్రీ రాఘవేంద్రాయ & ఓం శ్రీ గురుదత్తాయ జపం", "meaningEn": "Thursday Guru smarana japa.", "meaningTe": "గురువారాలలో జపించే గురు మంత్రం.", "entries": [{"te": "ఓం శ్రీ రాఘవేంద్రాయ నమః • ఓం శ్రీ గురు దత్తాత్రేయాయ నమః ||", "en": "Om Sri Raghavendraya Namah • Om Sri Guru Dattatreyaya Namah ||"}]}, {"cat": "HARATHI", "titleEn": "Guru Raghavendra & Sripada Datta Mangala Harathi", "titleTe": "గురు రాఘవేంద్ర & శ్రీపాద దత్త మంగళ హారతి", "meaningEn": "Auspicious mangala harathi to Sadguru.", "meaningTe": "సద్గురువులకు సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — మంత్రాలయ రాఘవేంద్రునకు, శ్రీపాద వల్లభునకు మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Guru Raghavendra and Sri Dattatreya ||"}]}]}, {"id": "sai_baba", "nameEn": "Shirdi Sai Baba", "nameTe": "శిరిడీ సాయిబాబా", "emoji": "🪔", "items": [{"cat": "SLOKA", "titleEn": "Shirdi Sai Baba Dhyana Sloka & Guru Prayer", "titleTe": "శిరిడీ సాయిబాబా ధ్యాన శ్లోకం & గురు ప్రార్థన", "meaningEn": "Devotional meditation verse invoking Sai Baba of Shirdi as a compassionate guide.", "meaningTe": "భక్తులను కరుణతో కాపాడే శిరిడీ సాయిబాబాను సద్గురువుగా స్మరించే ధ్యాన శ్లోకం.", "entries": [{"te": "అనంత కోటి బ్రహ్మాండ నాయక రాజాధిరాజ యోగిరాజ పరబ్రహ్మ శ్రీ సచ్చిదానంద సద్గురు సాయినాథ మహారాజ్ కీ జై ||", "en": "Ananta Koti Brahmanda Nayaka Rajadhiraja Yogiraja Parabrahma Sri Satchidananda Sadguru Sainatha Maharaj Ki Jai ||"}, {"te": "ఓం శ్రీ సాయినాథాయ నమః • సదా సత్చిదానంద రూపాయ శ్రీ సాయినాథాయ నమః ||", "en": "Om Sri Sainathaya Namah • Sada Satchidananda Rupaya Sri Sainathaya Namah ||"}]}, {"cat": "POEM", "titleEn": "Shraddha-Saburi & Sai Baba Aarti Verses", "titleTe": "శ్రద్ధ-సబూరి & సాయిబాబా హారతి పంక్తులు", "meaningEn": "Traditional verses celebrating Baba's teachings of faith (Shraddha) and patience (Saburi).", "meaningTe": "శ్రద్ధ, సబూరి తత్వాన్ని, బాబా కరుణను చాటే భక్తి పంక్తులు.", "entries": [{"te": "శ్రద్ధా సబూరి — విశ్వాసం, ఓర్పు సద్గురు సాయి బోధనలు • సబ్కా మాలిక్ ఏక్ ||", "en": "Shraddha and Saburi (Faith and Patience) • Sabka Malik Ek (One Supreme Light dwells in all)."}]}, {"cat": "STORY", "titleEn": "Origin & History: Shirdi Dwarkamai, Sacred Dhuni & Udi Blessings", "titleTe": "మూలం & చరిత్ర: శిరిడీ ద్వారకామాయి, ధుని & విభూతి (ఉది) మహిమ", "meaningEn": "How Sai Baba lived at Shirdi's Dwarkamai, tended the sacred Dhuni fire, and guided devotees with simplicity.", "meaningTe": "శిరిడీ ద్వారకామాయిలో నిరంతరం ధుని వెలిగిస్తూ, ఉది ప్రసాదంతో భక్తుల కష్టాలను తీర్చిన సాయిబాబా చరిత్ర.", "entries": [{"te": "శిరిడీలోని ద్వారకామాయిలో నిరంతరం ధుని వెలిగిస్తూ, నిస్వార్థ సేవ, ప్రేమ, సహనమే నిజమైన భక్తి అని బోధించిన సద్గురువు శిరిడీ సాయిబాబా.", "en": "At Shirdi's Dwarkamai, Sai Baba tended the sacred Dhuni and taught that selfless service, truth, and patience lead to peace."}]}, {"cat": "HUMMING", "titleEn": "Om Sai Ram & Sri Sainathaya Namah Japa", "titleTe": "ఓం సాయి రామ్ & ఓం శ్రీ సాయినాథాయ నమః జపం", "meaningEn": "Peaceful repetitive chant for calm mind and inner strength.", "meaningTe": "మనశ్శాంతి కోసం జపించే ఓం సాయి రామ్ జపం.", "entries": [{"te": "ఓం సాయి రామ్ • ఓం శ్రీ సాయినాథాయ నమః • జై జై సాయి రామ్ ||", "en": "Om Sai Ram • Om Sri Sainathaya Namah • Jai Jai Sai Ram ||"}]}, {"cat": "HARATHI", "titleEn": "Shirdi Sai Baba Mangala Harathi", "titleTe": "శిరిడీ సాయిబాబా మంగళ హారతి", "meaningEn": "Auspicious lamp offering sung in devotion to Sadguru Sai Baba.", "meaningTe": "సద్గురు సాయిబాబాకు సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — శిరిడీ సాయిబాబాకు శుభ మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Shirdi Sai Baba ||"}]}]}, {"id": "sacred_rivers_tulasi", "nameEn": "Sacred Rivers, Tulasi & Govu", "nameTe": "పుణ్యనదులు, తులసీమాత & గోమాత", "emoji": "🌊", "items": [{"cat": "SLOKA", "titleEn": "Sapta Nadi Snana Sloka & Tulasi-Gomata Prarthana", "titleTe": "సప్త నదీ స్నాన శ్లోకం & తులసీ-గోమాత ప్రార్థన", "meaningEn": "Invocations to Ganga, Yamuna, Godavari, Saraswati, Narmada, Sindhu, Kaveri, Krishna, and Tulasi Devi.", "meaningTe": "గంగ, యమున, గోదావరి, కృష్ణ, కావేరి నదులను మరియు తులసీమాత, గోమాతలను స్మరించే శ్లోకాలు.", "entries": [{"te": "గంగే చ యమునే చైవ గోదావరి సరస్వతి | నర్మదే సింధు కావేరి జలేఽస్మిన్ సన్నిధిం కురు ||", "en": "Gange Cha Yamune Chaiva Godavari Sarasvati | Narmade Sindhu Kaveri Jalesmin Sannidhim Kuru ||"}, {"te": "యా దృష్టా నిఖిలాఘసంఘశమనీ స్పృష్టా వపుష్పావనీ | రోగాణామభివందితా నిరసనీ సిక్తాంతకత్రాసినీ || తులస్యై నమః ||", "en": "Salutation to sacred Tulasi Devi, purifier of home, health, and devotion."}]}, {"cat": "POEM", "titleEn": "Godavari & Krishna Pushkara Stuti Verses", "titleTe": "గోదావరి & కృష్ణా పుష్కర స్తుతి పంక్తులు", "meaningEn": "Hymns celebrating the life-giving rivers of Dakshinapatha.", "meaningTe": "దక్షిణ గంగ గోదావరి మరియు కృష్ణవేణి నదుల వైభవాన్ని కీర్తించే స్తుతి పంక్తులు.", "entries": [{"te": "జయ జయ గౌతమి గోదావరి • జయ జయ కృష్ణవేణి జీవనది ||", "en": "Victory and gratitude to sacred Gautami Godavari and Krishnaveni."}]}, {"cat": "STORY", "titleEn": "Origin & History: Pushkaralu, Kartika Tulasi Kalyanam & Nature Reverence", "titleTe": "మూలం & చరిత్ర: పుష్కరాలు, కార్తీక తులసీ కల్యాణం & ప్రకృతి ఆరాధన", "meaningEn": "Why Indian tradition reveres rivers, Tulasi plants, and cows as sacred sustainers of life.", "meaningTe": "జీవనదులకు పుష్కరాలు నిర్వహించడం, ప్రతి ఇంటా తులసి కోట వద్ద దీపం వెలిగించడం వెనుక ఉన్న ఆధ్యాత్మిక చరిత్ర.", "entries": [{"te": "బృహస్పతి ఒక్కో రాశిలో ప్రవేశించినప్పుడు ఆయా నదులకు పుష్కరాలు జరుపుకోవడం, క్షీరాబ్ది ద్వాదశి నాడు తులసీ కల్యాణం నిర్వహించడం ప్రకృతి కృతజ్ఞతకు ప్రతీకలు.", "en": "Pushkaralu river festivals and Tulasi Kalyanam celebrate reverence for water, ecology, and life-sustaining nature."}]}, {"cat": "HUMMING", "titleEn": "Om Sri Tulasyai & Sapta Nadi Smarana", "titleTe": "ఓం శ్రీ తులస్యై నమః & సప్త నదీ స్మరణ", "meaningEn": "Morning gratitude chant.", "meaningTe": "ఉదయ స్నాన, దీపారాధన వేళ స్మరించే పంక్తులు.", "entries": [{"te": "ఓం శ్రీ తులస్యై నమః • హర హర గంగే • జై గోదావరి మాతా ||", "en": "Om Sri Tulasyai Namah • Hara Hara Gange • Jai Godavari Mata ||"}]}, {"cat": "HARATHI", "titleEn": "Tulasi & Sacred Rivers Mangala Harathi", "titleTe": "తులసీ & పుణ్యనదుల మంగళ హారతి", "meaningEn": "Auspicious lamp offering at the Tulasi Brindavanam.", "meaningTe": "తులసి కోట వద్ద సమర్పించే మంగళ హారతి.", "entries": [{"te": "జయ మంగళం నిత్య శుభ మంగళం — తులసీమాతకు, సప్త పుణ్యనదులకు మంగళం ||", "en": "Jaya Mangalam Nitya Shubha Mangalam — Auspicious blessings to Tulasi Devi and the sacred rivers ||"}]}]}];

    let _selectedDeityId = 'venkateswara';
    let _selectedMantraSubCat = 'ALL';
    let _mantraFontScale = 0;
    const _loadedDeityJsonSet = new Set();

    window.adjustMantraFontSize = (delta) => {
      _mantraFontScale = Math.max(-1, Math.min(2, _mantraFontScale + delta));
      renderDeityMantrasTab();
    };

    function syncDeityGranthamToFirebase() {
      try {
        if (typeof ptFirebaseDb !== 'undefined' && ptFirebaseDb && window.PT_AUTH_USER && isPtAdminUser()) {
          const mapObj = {};
          DEITY_MANTRAS_LIBRARY.forEach(d => { mapObj[d.id] = d; });
          ptFirebaseDb.ref('config/deityGrantham').set({
            updatedAt: Date.now(),
            count: DEITY_MANTRAS_LIBRARY.length,
            deities: mapObj
          }).catch(() => {});
        }
      } catch (e) {}
    }

    (function loadDeityGranthamFromFirebase() {
      setTimeout(() => {
        try {
          if (typeof ptFirebaseDb !== 'undefined' && ptFirebaseDb) {
            ptFirebaseDb.ref('config/deityGrantham/deities').once('value', (snap) => {
              const remote = snap.val();
              if (remote && typeof remote === 'object') {
                Object.values(remote).forEach(rd => {
                  if (!rd || !rd.id) return;
                  const idxD = DEITY_MANTRAS_LIBRARY.findIndex(x => x.id === rd.id);
                  if (idxD >= 0) DEITY_MANTRAS_LIBRARY[idxD] = rd;
                  else DEITY_MANTRAS_LIBRARY.push(rd);
                });
                if (typeof renderDeityMantrasTab === 'function') renderDeityMantrasTab();
              }
              if (typeof isPtAdminUser === 'function' && isPtAdminUser()) if (typeof isPtAdminUser === 'function' && isPtAdminUser()) syncDeityGranthamToFirebase();
            }).catch(() => {});
          }
        } catch (e) {}
      }, 1500);
    })();

    async function tryLoadModularDeityJson(deityId) {
      if (_loadedDeityJsonSet.has(deityId)) return;
      _loadedDeityJsonSet.add(deityId);
      try {
        const res = await fetch(`./data/grantham/${deityId}.json`);
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.id && Array.isArray(data.items)) {
          const idxD = DEITY_MANTRAS_LIBRARY.findIndex(x => x.id === data.id);
          if (idxD >= 0) DEITY_MANTRAS_LIBRARY[idxD] = data;
          else DEITY_MANTRAS_LIBRARY.push(data);
          renderDeityMantrasTab();
        }
      } catch (e) {}
    }

    window.selectDeityGroup = (deityId) => {
      _selectedDeityId = deityId;
      tryLoadModularDeityJson(deityId);
      renderDeityMantrasTab();
    };

    window.setMantraSubCategory = (cat) => {
      _selectedMantraSubCat = cat;
      document.querySelectorAll('.mcat-pill').forEach(btn => {
        const active = btn.dataset.mcat === cat;
        btn.className = `mcat-pill px-3 py-1 rounded-full text-[11px] shrink-0 ${active ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}`;
      });
      renderDeityMantrasTab();
    };

    window.copyMantraText = async (encodedText) => {
      try {
        const txt = decodeURIComponent(encodedText);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
          alert('Copied devotional text (English & Telugu) to clipboard.');
        }
      } catch (e) {}
    };

    window.shareMantraText = async (title, encodedText) => {
      try {
        const txt = decodeURIComponent(encodedText);
        if (navigator.share) {
          await navigator.share({ title, text: txt });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(`${title}\n\n${txt}`);
          alert('Copied devotional text to clipboard.');
        }
      } catch (e) {}
    };

    function renderDeityMantrasTab() {
      const deityBar = document.getElementById('deitySelectorBar');
      const box = document.getElementById('fullMantraContentBox');
      if (!deityBar || !box) return;

      deityBar.innerHTML = DEITY_MANTRAS_LIBRARY.map(d => {
        const active = d.id === _selectedDeityId;
        const lbl = currentLang === 'te' ? `${d.nameTe} (${d.nameEn})` : `${d.nameEn} (${d.nameTe})`;
        return `
          <button type="button" onclick="selectDeityGroup('${d.id}')" class="p-2 rounded-2xl text-left border transition flex items-center gap-1.5 ${active ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-amber-200 font-bold shadow' : 'bg-white/5 text-amber-100 border-white/10 hover:bg-white/10'}">
            <span class="text-base shrink-0">${d.emoji}</span>
            <span class="text-[11px] font-telugu leading-tight line-clamp-2">${lbl}</span>
          </button>
        `;
      }).join('');

      const q = (document.getElementById('mantraSearchInput')?.value || '').trim().toLowerCase();
      let candidateItems = [];
      if (q) {
        DEITY_MANTRAS_LIBRARY.forEach(d => {
          (d.items || []).forEach(it => {
            candidateItems.push({ ...it, _deityLabel: `${d.emoji} ${d.nameEn} / ${d.nameTe}` });
          });
        });
      } else {
        const deity = DEITY_MANTRAS_LIBRARY.find(d => d.id === _selectedDeityId) || DEITY_MANTRAS_LIBRARY[0];
        candidateItems = (deity.items || []).map(it => ({ ...it, _deityLabel: '' }));
      }

      const filteredItems = candidateItems.filter(it => {
        const catOk = _selectedMantraSubCat === 'ALL' || it.cat === _selectedMantraSubCat;
        if (!catOk) return false;
        if (!q) return true;
        const entryTexts = (it.entries || []).flatMap(e => [e.te || '', e.en || '']);
        const hay = [it._deityLabel, it.titleEn, it.titleTe, it.meaningEn, it.meaningTe, ...entryTexts].join(' ').toLowerCase();
        return hay.includes(q);
      });

      if (!filteredItems.length) {
        box.innerHTML = `<div class="p-4 rounded-2xl bg-white/5 text-xs text-slate-300 text-center">No matching entries found. Tap <strong>All</strong> or clear search.</div>`;
        return;
      }

      const teSizeCls = _mantraFontScale <= -1 ? 'text-[11px]' : _mantraFontScale === 0 ? 'text-xs' : _mantraFontScale === 1 ? 'text-sm' : 'text-base';
      const enSizeCls = _mantraFontScale <= -1 ? 'text-[10px]' : _mantraFontScale === 0 ? 'text-[11px]' : _mantraFontScale === 1 ? 'text-xs' : 'text-sm';

      box.innerHTML = filteredItems.map(it => {
        const primaryTitle = currentLang === 'te' ? it.titleTe : it.titleEn;
        const secondaryTitle = currentLang === 'te' ? it.titleEn : it.titleTe;
        const catBadge = it.cat === 'SLOKA' ? '📜 Sloka / Stotram' : it.cat === 'POEM' ? '🎶 Song / Keertana' : it.cat === 'STORY' ? '📖 Origin & History' : it.cat === 'HUMMING' ? '🧘 Nama Japa' : '🪔 Mangala Harathi';
        const entries = it.entries || [];
        const plainLines = [
          `${it.titleEn} / ${it.titleTe}`,
          it.meaningEn || '',
          it.meaningTe || '',
          ...entries.flatMap(e => [e.te || '', e.en || ''])
        ].filter(Boolean).join('\n');
        const enc = encodeURIComponent(plainLines);
        const safeTitleAttr = (primaryTitle || '').replace(/'/g, '&#39;').replace(/"/g, '&quot;');

        return `
          <div class="p-4 rounded-2xl bg-black/35 border border-amber-400/25 space-y-2.5">
            <div class="flex items-start justify-between gap-2 pb-1.5 border-b border-white/10">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">${catBadge}</span>
                  ${it._deityLabel ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200">${it._deityLabel}</span>` : ''}
                </div>
                <h3 class="text-sm font-telugu font-bold text-white mt-1.5">${primaryTitle}</h3>
                ${secondaryTitle ? `<div class="text-[11px] text-amber-200/85">${secondaryTitle}</div>` : ''}
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="copyMantraText('${enc}')" title="Copy" class="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] text-amber-200 font-semibold">📋 Copy</button>
                <button type="button" onclick="shareMantraText('${safeTitleAttr}', '${enc}')" title="Share" class="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-[10px] text-amber-300 font-semibold">📤 Share</button>
              </div>
            </div>
            <div class="space-y-1 text-[11px] text-amber-100/90 italic leading-relaxed">
              ${it.meaningTe ? `<p class="font-telugu">తెలుగు: ${it.meaningTe}</p>` : ''}
              ${it.meaningEn ? `<p>English: ${it.meaningEn}</p>` : ''}
            </div>
            <div class="space-y-2.5 pt-1">
              ${entries.map(e => `
                <div class="p-2.5 rounded-xl bg-white/5 space-y-1">
                  ${e.te ? `<p class="${teSizeCls} font-telugu text-white leading-relaxed whitespace-pre-line">${e.te}</p>` : ''}
                  ${e.en ? `<p class="${enSizeCls} text-sky-200 leading-relaxed whitespace-pre-line">${e.en}</p>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }
    setTimeout(() => {
      try { renderDeityMantrasTab(); } catch (e) {}
    }, 80);


    const _osmFetchedKeys = new Set();
    window.fetchLocalOsmTemplesForOrigin = async () => {
      if (!userOrigin || typeof userOrigin.lat !== 'number') return;
      const key = `${userOrigin.lat.toFixed(2)},${userOrigin.lon.toFixed(2)}`;
      if (_osmFetchedKeys.has(key)) return;
      _osmFetchedKeys.add(key);
      try {
        const radiusMeters = 20000;
        const query = `[out:json][timeout:12];(node["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${userOrigin.lat},${userOrigin.lon});way["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${userOrigin.lat},${userOrigin.lon});relation["amenity"="place_of_worship"]["religion"="hindu"]["name"](around:${radiusMeters},${userOrigin.lat},${userOrigin.lon}););out center 80;`;
        const res = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          body: 'data=' + encodeURIComponent(query)
        });
        if (!res.ok) return;
        const data = await res.json();
        const elements = Array.isArray(data.elements) ? data.elements : [];
        const existingCoords = new Set(BASE_TEMPLES.map(t => `${Number(t.lat).toFixed(3)},${Number(t.lon).toFixed(3)}`));
        let added = 0;
        elements.forEach((el, idx) => {
          const tags = el.tags || {};
          const rawName = tags['name:en'] || tags.name || tags['name:te'];
          if (!rawName) return;
          const isNotableOsm = Boolean(tags.wikidata || tags.wikipedia || tags.heritage || tags.website || /temple|mandir|devasthanam|kshetram|peetham|math|ashram|swamy|amma|durga|venkateswara|shiva|hanuman|ganesh|krishna|rama|narasimha|subrahmanya|lakshmi|kali|jagannath|ayyappa/i.test(rawName));
          if (!isNotableOsm) return;
          const lat = el.lat || el.center?.lat;
          const lon = el.lon || el.center?.lon;
          if (!lat || !lon) return;
          const cKey = `${Number(lat).toFixed(3)},${Number(lon).toFixed(3)}`;
          if (existingCoords.has(cKey)) return;
          existingCoords.add(cKey);
          const id = `osm_${el.type}_${el.id || idx}`;
          if (BASE_TEMPLES.some(x => x.id === id)) return;
          BASE_TEMPLES.push({
            id,
            name: (tags['addr:suburb'] || tags['addr:city']) && !rawName.toLowerCase().includes((tags['addr:suburb'] || tags['addr:city']).toLowerCase())
              ? `${rawName} (${tags['addr:suburb'] || tags['addr:city']})`
              : rawName,
            teluguName: tags['name:te'] || rawName,
            state: tags['addr:state'] || 'Telangana',
            district: tags['addr:district'] || tags['addr:city'] || 'Hyderabad',
            mandal: tags['addr:suburb'] || tags['addr:city'] || 'Local',
            tier: 'TIER3',
            lat: Number(lat),
            lon: Number(lon),
            deity: tags.deity || 'Local Hindu Temple',
            timings: tags.opening_hours || '06:00 AM – 12:00 PM, 05:00 PM – 08:30 PM',
            corridor: userOrigin.cityCode || 'HYD',
            lastMile: `Local shrine in ${userOrigin.name}`,
            nearby: [userOrigin.name],
            historyParagraphs: [
              `Local Neighborhood Kshetra: ${rawName} is an active local Hindu temple serving devotees in ${userOrigin.name}.`,
              `Daily Worship: Morning Suprabhatam, Archana, and evening Deeparadhana are observed daily.`
            ],
            teluguHistoryParagraphs: [
              `స్థానిక ఆలయం: ${tags['name:te'] || rawName} — ${userOrigin.name} పరిసర భక్తులకు ఆధ్యాత్మిక కేంద్రంగా విలసిల్లుతున్న స్థానిక ఆలయం.`,
              `నిత్య పూజలు: ఉదయం అర్చన, అభిషేకం మరియు సాయంత్రం దీపారాధన నిత్యం నిర్వహించబడతాయి.`
            ],
            travelGuide: {
              directStatus: `Local Neighborhood Shrine (${userOrigin.name})`,
              isDirect: true,
              alightStation: userOrigin.name,
              onwardDistance: 'Local transfer',
              localTransportOptions: ['Local Auto / City Bus / Walk']
            },
            rating: 4.5
          });
          added++;
        });
        if (added > 0 && typeof renderTemples === 'function') {
          renderTemples();
        }
      } catch (e) {}
    };


    (function enrichAllFestivalsTeluguAndEmojis() {
      if (typeof ALL_FESTIVALS === 'undefined' || !Array.isArray(ALL_FESTIVALS)) return;
      ALL_FESTIVALS.forEach(f => {
        const hay = ((f.en || '') + ' ' + (f.te || '')).toLowerCase();
        for (const [k, meta] of Object.entries(FEST_META || {})) {
          const mEn = (meta.en || '').split('—')[0].trim().toLowerCase();
          if ((mEn && hay.includes(mEn)) || hay.includes(k.replace('_', ' '))) {
            if (meta.emoji && !f.emoji) f.emoji = meta.emoji;
            if (meta.teStory && meta.teStory.length >= 2) f.teStory = meta.teStory;
            break;
          }
        }
        if (!f.emoji) f.emoji = f.category === 'national' ? '🇮🇳' : '🪔';
      });
    })();


    function renderKrishnaTithiExplanation(p) {
      const isTe = currentLang === 'te';
      const isKrishna = p.tithiIdx >= 15;
      const kDay = isKrishna ? (p.tithiIdx - 14) : 0;
      if (isTe) {
        return isKrishna
          ? `🌙 <strong>కృష్ణ తిథి వివరణ (${p.tithi} — పౌర్ణమి తర్వాత ${kDay}వ రోజు):</strong> పౌర్ణమి తర్వాత అమావాస్య వైపు చంద్రుని వెలుతురు క్రమంగా తగ్గే కాలాన్ని <strong>కృష్ణ పక్షం / కృష్ణ తిథి</strong> అంటారు. ఈ సమయంలో అంతర్ముఖ ధ్యానం, జపం, పితృ తర్పణాలు, పాత పనుల పూర్తి మరియు క్రమశిక్షణకు ప్రాధాన్యత ఇస్తారు (ఉదాహరణకు కృష్ణ పక్ష ఏకాదశి, చతుర్దశి/మాస శివరాత్రి, అమావాస్య).`
          : `🌕 <strong>శుక్ల తిథి వివరణ (${p.tithi} — అమావాస్య తర్వాత ${p.tithiIdx + 1}వ తిథి):</strong> అమావాస్య నుండి పౌర్ణమి వైపు చంద్రుని కాంతి వృద్ధి చెందే కాలాన్ని <strong>శుక్ల పక్షం</strong> అంటారు. కొత్త పనులు, శుభకార్యాలు, వ్రతాలు, విద్యాారంభాలకు ఇది అనుకూలమైన చంద్ర వృద్ధి కాలం.`;
      }
      return isKrishna
        ? `🌙 <strong>Krishna Tithi Explained (${p.tithi} — Day ${kDay} after Pournami):</strong> <em>Krishna Paksha</em> is the waning lunar fortnight between Full Moon (Pournami) and New Moon (Amavasya) as Moon illumination decreases toward the Sun. Traditionally favored for inner reflection, mantra sadhana, completing pending tasks, ancestor/Shiva observances (like Krishna Ekadashi & Masa Shivaratri), and avoiding rash new commitments.`
        : `🌕 <strong>Shukla Tithi Explained (${p.tithi} — Tithi ${p.tithiIdx + 1} after Amavasya):</strong> <em>Shukla Paksha</em> is the waxing lunar fortnight from New Moon to Full Moon as Moon light grows, traditionally favored for new beginnings, auspicious rituals, learning, and outward expansion.`;
    }


    function buildComprehensivePanchangCardHtml(p, sun, activeCity) {
      const isTe = currentLang === 'te';
      const win = getRecommendedTimeWindows(selectedDate, activeCity);
      const amr = calcAmruthaGadiyalu(selectedDate, sun.sr.total, sun.ss.total, activeCity.tz, p);
      const ktNote = renderKrishnaTithiExplanation(p);
      const angas = [
        [isTe ? 'తిథి' : 'Tithi', `${p.paksha} • ${p.tithi}`, `${isTe ? 'ముగింపు' : 'Ends'}: ${p.tithiEndStr}`],
        [isTe ? 'నక్షత్రం & పాదం' : 'Nakshatra & Pada', p.nakshatra, `${isTe ? 'ముగింపు' : 'Ends'}: ${p.nakEndStr}`],
        [isTe ? 'యోగం' : 'Yoga', p.yoga, `${isTe ? 'ముగింపు' : 'Ends'}: ${p.yogaEndStr}`],
        [isTe ? 'కరణం' : 'Karana', p.karana, `${isTe ? 'ముగింపు' : 'Ends'}: ${p.karanaEndStr}`],
        [isTe ? 'చంద్ర రాశి' : 'Chandra Rashi', p.rashi, `${isTe ? 'రాశ్యాధిపతి' : 'Lord'}: ${p.rashiLord}`],
        [isTe ? 'సూర్యోదయం / సూర్యాస్తమయం' : 'Sunrise / Sunset', `${sun.sr.str12} • ${sun.ss.str12}`, `${isTe ? 'పగటి సమయం' : 'Daylight'}: ${sun.spanStr}`],
        [isTe ? 'రాహు కాలం' : 'Rahu Kalam', win.rahuStr, isTe ? 'నూతన కార్యాలు వర్జ్యం' : 'Avoid new launches'],
        [isTe ? 'అమృత ఘడియలు & అభిజిత్' : 'Amrutha & Abhijit', `${amr}`, `${isTe ? 'అభిజిత్' : 'Abhijit'}: ${win.abhijitStr}`]
      ];

      return `
        <div class="rounded-3xl bg-gradient-to-br from-amber-950/75 via-slate-900 to-indigo-950/75 border-2 border-amber-400/50 p-4 space-y-3 shadow-2xl">
          <div class="flex items-center justify-between gap-2 border-b border-amber-400/25 pb-2.5">
            <div>
              <div class="text-[10px] uppercase tracking-widest text-amber-300 font-bold">✦ PANCHTATTVA DAILY PANCHANGAM GRAPHIC CARD</div>
              <div class="text-sm font-telugu font-bold text-white mt-0.5">${p.ayana} • ${p.teluguMonth} • ${localizePlaceName(activeCity.name)}</div>
            </div>
            <span class="text-[11px] font-mono px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 font-bold">${datePicker.value}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${angas.map(([lbl, mainV, subV]) => `
              <div class="p-2.5 rounded-2xl bg-black/35 border border-white/10">
                <div class="text-[10px] uppercase tracking-wider text-amber-300/90 font-semibold">${lbl}</div>
                <div class="text-xs font-bold text-white mt-0.5">${mainV}</div>
                <div class="text-[10px] font-mono text-slate-300 mt-0.5">${subV}</div>
              </div>
            `).join('')}
          </div>
          <div class="p-3 rounded-2xl bg-indigo-950/45 border border-indigo-400/30 text-[11px] text-slate-100 leading-relaxed">
            ${ktNote}
          </div>
        </div>
      `;
    }


    function buildNavagrahaAndBhavaGuideHtml(isTe) {
      if (isTe) {
        return `
          <div class="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-400/35 space-y-2 text-[11px] text-slate-200 leading-relaxed">
            <div class="font-bold text-sky-300 text-xs">📘 నవగ్రహ స్థితి &amp; ద్వాదశ భావ (H1–H12) చక్రాన్ని సులభంగా అర్థం చేసుకోవడం ఎలా?</div>
            <div class="grid grid-cols-1 gap-1.5">
              <div>• <strong>1. లగ్నం (H1 — Ascendant):</strong> మీ జన్మ సమయానికి తూర్పు దిక్కున ఉదయించే రాశి. ఇదే మీ వ్యక్తిత్వం, ఆరోగ్యం మరియు జీవిత దిశకు పునాది.</div>
              <div>• <strong>2. కేంద్ర స్థానాలు (H1, H4, H7, H10):</strong> జీవితంలో ప్రధాన స్తంభాలు — H1 (దేహం/ఆత్మ), H4 (గృహం/తల్లి/వాహనం), H7 (వివాహం/భాగస్వామ్యం), H10 (ఉద్యోగం/వృత్తి/కీర్తి). ఈ భావాలలో ఉన్న గ్రహాలు ప్రత్యక్ష ఫలితాలను ఇస్తాయి.</div>
              <div>• <strong>3. త్రికోణ స్థానాలు (H1, H5, H9):</strong> అత్యంత శుభప్రదమైన లక్ష్మీ స్థానాలు — H5 (విద్య, బుద్ధి, సంతానం) మరియు H9 (అదృష్టం, ధర్మం, తండ్రి/గురు ఆశీస్సులు).</div>
              <div>• <strong>4. దుస్థానాలు (H6, H8, H12):</strong> సవాళ్లు మరియు పరీక్షా స్థానాలు — H6 (అప్పులు/రోగాలు/పోటీ), H8 (ఆకస్మిక మార్పులు/ఆరోగ్య జాగ్రత్త), H12 (ఖర్చులు/దూర ప్రయాణాలు/ఆధ్యాత్మికత).</div>
              <div>• <strong>5. గ్రహ కారకత్వాలు:</strong> రవి (అధికారం/ఆరోగ్యం), చంద్రుడు (మనస్సు), కుజుడు (ధైర్యం/భూమి), బుధుడు (విద్య/వ్యాపారం), గురువు (ధనం/సంతానం/జ్ఞానం), శుక్రుడు (వివాహం/సౌఖ్యం), శని (క్రమశిక్షణ/దీర్ఘకాలిక ఫలితం), రాహు-కేతువులు (ఆకస్మిక మార్పులు/వైరాగ్యం).</div>
            </div>
          </div>
        `;
      }
      return `
        <div class="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-400/35 space-y-2 text-[11px] text-slate-200 leading-relaxed">
          <div class="font-bold text-sky-300 text-xs">📘 How to Read Navagraha Sthiti &amp; House (Bhava H1–H12) Mapping</div>
          <div class="grid grid-cols-1 gap-1.5">
            <div>• <strong>Step 1 — Lagna (H1 Ascendant):</strong> The zodiac sign rising on the eastern horizon at your exact birth minute. Every house (H1–H12) is counted clockwise from Lagna.</div>
            <div>• <strong>Step 2 — Kendra Houses (H1, H4, H7, H10 — Pillars of Action):</strong> H1 (Self &amp; Health), H4 (Home, Mother &amp; Vehicles), H7 (Marriage &amp; Partnerships), H10 (Career, Status &amp; Karma). Planets here actively drive visible life events.</div>
            <div>• <strong>Step 3 — Trikona Houses (H1, H5, H9 — Houses of Fortune):</strong> H5 (Intellect, Creativity &amp; Children) and H9 (Luck, Dharma, Higher Learning &amp; Father/Guru blessings). Planets here protect and elevate your path.</div>
            <div>• <strong>Step 4 — Dusthana Houses (H6, H8, H12 — Effort &amp; Caution Zones):</strong> H6 (Competition, Debts &amp; Immunity), H8 (Sudden Shifts, Longevity &amp; Hidden Stress), H12 (Expenses, Distant Travel &amp; Spiritual Retreat). Planets here demand discipline and health/financial care.</div>
            <div>• <strong>Step 5 — Planet Significations:</strong> Sun (Authority/Vitality), Moon (Mind/Emotions), Mars (Courage/Property), Mercury (Intellect/Finance/IT), Jupiter (Wisdom/Wealth/Children), Venus (Marriage/Comforts), Saturn (Hard Work/Career Stability), Rahu/Ketu (Ambition/Karmic Shifts).</div>
          </div>
        </div>
      `;
    }

    function computeDynamicGrahaDashaInsights(chart, isTe) {
      const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const dobVal = document.getElementById('jyDob')?.value || '1995-10-15';
      const [by, bm, bd] = dobVal.split('-').map(Number);
      const birthDate = new Date(by, (bm || 1) - 1, bd || 1);
      const nowDate = new Date();

      // Map each Vimshottari Dasha lord to its exact Bhava in this native's chart
      const lordBhavaMap = {};
      (chart.grahaList || []).forEach(g => {
        if (g.name.includes('Ravi') || g.name.includes('రవి')) lordBhavaMap['Ravi'] = g.bhava;
        if (g.name.includes('Chandra') || g.name.includes('చంద్ర')) lordBhavaMap['Chandra'] = g.bhava;
        if (g.name.includes('Kuja') || g.name.includes('కుజ')) lordBhavaMap['Kuja'] = g.bhava;
        if (g.name.includes('Budha') || g.name.includes('బుధ')) lordBhavaMap['Budha'] = g.bhava;
        if (g.name.includes('Guru') || g.name.includes('గురు')) lordBhavaMap['Guru'] = g.bhava;
        if (g.name.includes('Shukra') || g.name.includes('శుక్ర')) lordBhavaMap['Shukra'] = g.bhava;
        if (g.name.includes('Shani') || g.name.includes('శని')) lordBhavaMap['Shani'] = g.bhava;
        if (g.name.includes('Rahu') || g.name.includes('రాహు')) {
          lordBhavaMap['Rahu'] = g.bhava;
          lordBhavaMap['Ketu'] = ((g.bhava + 5) % 12) + 1;
        }
      });

      // Build exact month-year spans from birth date using balanceYears + full Dasha years
      const dashaStartIdx = chart.nakIdx % 9;
      let cursorDate = new Date(birthDate.getTime());
      const detailedDashas = [];

      for (let i = 0; i < 9; i++) {
        const dBase = VIMSHOTTARI_DASHA_ORDER[(dashaStartIdx + i) % 9];
        const yrs = i === 0 ? Math.max(0.4, chart.balanceYears) : dBase.years;
        const startLabel = `${MONTHS_SHORT[cursorDate.getMonth()]} ${cursorDate.getFullYear()}`;
        const endDate = new Date(cursorDate.getTime() + yrs * 365.2425 * 86400000);
        const endLabel = `${MONTHS_SHORT[endDate.getMonth()]} ${endDate.getFullYear()}`;
        const isCurrent = nowDate >= cursorDate && nowDate <= endDate;

        const keyPrefix = dBase.lordEn.split(' ')[0];
        const bhava = lordBhavaMap[keyPrefix] || (((chart.lagnaIdx + i) % 12) + 1);
        const lordTitle = isTe ? dBase.lordTe : dBase.lordEn;

        // Logical domain impact & reason based on exact Bhava + Graha nature
        let areaBadge = '';
        let logicalReason = '';
        if (bhava === 6 || bhava === 8 || bhava === 12) {
          areaBadge = isTe ? '⚠️ ఆరోగ్యం, ఖర్చులు & ప్రయాణ జాగ్రత్త' : '⚠️ Health, Expenses & Travel Caution';
          logicalReason = isTe
            ? `${startLabel} నుండి ${endLabel} వరకు ${lordTitle} మహాదశ నడుస్తుంది. మీ కుండలిలో ${lordTitle} ${bhava}వ భావం (${bhava === 6 ? 'రోగ/రుణ స్థానం' : bhava === 8 ? 'ఆకస్మిక మార్పుల స్థానం' : 'వ్యయ/దూర ప్రయాణ స్థానం'})లో ఉండటం వల్ల ఈ కాలంలో అనవసర ఖర్చులు, ఆరోగ్య అలసట లేదా ప్రయాణాలలో జాగ్రత్త అవసరం. కారణం: ${bhava}వ భావ గ్రహ ప్రభావం వల్ల ఆదాయ-వ్యయాల సమతుల్యత మరియు ఆరోగ్య క్రమశిక్షణ ముఖ్యం.`
            : `From ${startLabel} till ${endLabel}, ${lordTitle} Mahadasha operates. Logically, because ${lordTitle} occupies House ${bhava} (${bhava === 6 ? 'House of Immunity, Debts & Daily Strain' : bhava === 8 ? 'House of Sudden Shifts & Deep Stress' : 'House of Expenditure & Distant Travel'}) from your ${chart.lagna} Lagna, you may face periodic health/fatigue checks, unexpected expenses, or travel-related delays. Guard health, avoid impulsive loans, and plan journeys carefully.`;
        } else if (bhava === 2 || bhava === 11) {
          areaBadge = isTe ? '💰 ధన వృద్ధి & ఆదాయ అవకాశాలు' : '💰 Financial Growth & Income Gains';
          logicalReason = isTe
            ? `${startLabel} నుండి ${endLabel} వరకు ${lordTitle} మహాదశ నడుస్తుంది. మీ కుండలిలో ${lordTitle} ${bhava}వ భావం (${bhava === 2 ? 'ధన/కుటుంబ స్థానం' : 'లాభ/ఆదాయ స్థానం'})లో ఉండటం వల్ల కొత్త ఆదాయ మార్గాలు, పొదుపు వృద్ధి మరియు కుటుంబ సౌఖ్యం కలుగుతాయి. కారణం: ${bhava}వ భావం నేరుగా సంపద మరియు లాభాలను నియంత్రిస్తుంది.`
            : `From ${startLabel} till ${endLabel}, ${lordTitle} Mahadasha is active. Because ${lordTitle} sits in House ${bhava} (${bhava === 2 ? 'Dhana Bhava — Accumulated Wealth & Family' : 'Labha Bhava — Income & Fulfillment of Goals'}), this phase logically favors salary/business gains, savings growth, and strong network support.`;
        } else if (bhava === 10 || bhava === 9 || bhava === 5) {
          areaBadge = isTe ? '🚀 కెరీర్ పురోగతి & శుభ అవకాశాలు' : '🚀 Career Elevation & Better Opportunities';
          logicalReason = isTe
            ? `${startLabel} నుండి ${endLabel} వరకు ${lordTitle} మహాదశ నడుస్తుంది. మీ కుండలిలో ${lordTitle} శుభప్రదమైన ${bhava}వ భావం (${bhava === 10 ? 'కర్మ/ఉద్యోగ స్థానం' : bhava === 9 ? 'భాగ్య/అదృష్ట స్థానం' : 'విద్యా/ప్రతిభా స్థానం'})లో ఉండటం వల్ల ఉద్యోగంలో ఉన్నతి, కొత్త బాధ్యతలు మరియు గుర్తింపు లభిస్తాయి. కారణం: ${bhava}వ భావ బలం వృత్తిపరమైన అభివృద్ధిని ఇస్తుంది.`
            : `From ${startLabel} till ${endLabel}, ${lordTitle} Mahadasha runs. Because ${lordTitle} occupies auspicious House ${bhava} (${bhava === 10 ? 'Karma Bhava — Career & Authority' : bhava === 9 ? 'Bhagya Bhava — Fortune & Mentorship' : 'Putra/Vidya Bhava — Skill & Recognition'}), this period logically brings stronger career opportunities, role elevation, and recognition for your expertise.`;
        } else {
          areaBadge = isTe ? '🏡 కుటుంబ స్థిరత్వం & గృహ/భాగస్వామ్య అభివృద్ధి' : '🏡 Domestic Stability, Home & Partnerships';
          logicalReason = isTe
            ? `${startLabel} నుండి ${endLabel} వరకు ${lordTitle} మహాదశ నడుస్తుంది. మీ కుండలిలో ${lordTitle} ${bhava}వ భావం (${bhava === 4 ? 'గృహ/మాతృ సుఖ స్థానం' : bhava === 7 ? 'వివాహ/భాగస్వామ్య స్థానం' : 'స్వయం కృషి స్థానం'})లో ఉండటం వల్ల గృహ/వాహన సౌకర్యాలు, కుటుంబ సామరస్యం పెరుగుతాయి. కారణం: ${bhava}వ భావం స్థిరత్వం మరియు అనుబంధాలను బలపరుస్తుంది.`
            : `From ${startLabel} till ${endLabel}, ${lordTitle} Mahadasha operates. With ${lordTitle} in House ${bhava} (${bhava === 4 ? 'Sukha Bhava — Home, Mother & Property' : bhava === 7 ? 'Kalatra Bhava — Marriage & Alliances' : 'Self-Effort & Vitality'}), this phase logically supports home upgrades, harmonious partnerships, and steady personal growth.`;
        }

        detailedDashas.push({
          lord: lordTitle,
          years: yrs,
          period: `${startLabel} – ${endLabel}`,
          bhava,
          isCurrent,
          areaBadge,
          logicalReason
        });
        cursorDate = endDate;
      }

      // Also build Current Live Gochara (Transit) Snapshot for ALL 9 Grahas relative to Native's Moon Rashi & Lagna
      const nowJd = getJulianDay(nowDate);
      const nowP = getPanchangam(nowDate, 'Asia/Kolkata');
      const nowSS = getSuryaSiddhantaPlanets(nowJd);
      const rArr = isTe ? RASHIS_TE : RASHIS_EN;
      const liveGrahas = [
        { name: isTe ? 'రవి (Sun)' : 'Surya (Sun)', signIdx: nowP.sunRashiIdx, role: isTe ? 'ఆరోగ్యం & అధికారం' : 'Vitality & Career' },
        { name: isTe ? 'చంద్రుడు (Moon)' : 'Chandra (Moon)', signIdx: nowP.rashiIdx, role: isTe ? 'మనస్సు & దినచర్య' : 'Mind & Daily Mood' },
        { name: isTe ? 'కుజుడు (Mars)' : 'Kuja (Mars)', signIdx: Math.floor(nowSS.marsLon / 30), role: isTe ? 'శక్తి & ప్రయాణ జాగ్రత్త' : 'Energy & Travel Care' },
        { name: isTe ? 'బుధుడు (Mercury)' : 'Budha (Mercury)', signIdx: Math.floor(nowSS.mercLon / 30), role: isTe ? 'ఆర్థికం & కమ్యూనికేషన్' : 'Finances & Speech' },
        { name: isTe ? 'గురువు (Jupiter)' : 'Guru (Jupiter)', signIdx: Math.floor(nowSS.jupLon / 30), role: isTe ? 'అదృష్టం & ధన వృద్ధి' : 'Fortune & Expansion' },
        { name: isTe ? 'శుక్రుడు (Venus)' : 'Shukra (Venus)', signIdx: Math.floor(nowSS.venLon / 30), role: isTe ? 'కుటుంబం & సౌఖ్యం' : 'Family & Comforts' },
        { name: isTe ? 'శని (Saturn)' : 'Shani (Saturn)', signIdx: Math.floor(nowSS.satLon / 30), role: isTe ? 'కర్మ & క్రమశిక్షణ' : 'Work & Discipline' },
        { name: isTe ? 'రాహువు (Rahu)' : 'Rahu (North Node)', signIdx: Math.floor(nowSS.rahuLon / 30), role: isTe ? 'ఆకస్మిక మార్పులు' : 'Sudden Shifts' },
        { name: isTe ? 'కేతువు (Ketu)' : 'Ketu (South Node)', signIdx: Math.floor(nowSS.ketuLon / 30), role: isTe ? 'ఆధ్యాత్మికత' : 'Detachment & Wisdom' }
      ].map(g => {
        const fromMoon = ((g.signIdx - chart.rashiIdx + 12) % 12) + 1;
        const isGood = [2, 3, 5, 6, 7, 9, 10, 11].includes(fromMoon);
        return {
          ...g,
          signName: rArr[g.signIdx],
          fromMoon,
          verdict: isTe
            ? (isGood ? `శుభ గోచారం (చంద్రుని నుండి ${fromMoon}వ ఇల్లు)` : `జాగ్రత్త అవసరం (చంద్రుని నుండి ${fromMoon}వ ఇల్లు — ఒత్తిడి/ఖర్చుల సూచన)`)
            : (isGood ? `Supportive Transit (H${fromMoon} from Moon)` : `Caution Window (H${fromMoon} from Moon — pace health & expenses)`)
        };
      });

      return { detailedDashas, liveGrahas };
    }


    function closeDrawerUiSilently() {
      const dr = document.getElementById('ptNavDrawer');
      const bd = document.getElementById('ptNavDrawerBackdrop');
      if (dr) dr.classList.add('-translate-x-full');
      if (bd) bd.classList.add('hidden');
    }

    window.toggleNavDrawer = (forceState, fromPopState = false) => {
      const dr = document.getElementById('ptNavDrawer');
      const bd = document.getElementById('ptNavDrawerBackdrop');
      if (!dr || !bd) return;
      const isClosed = dr.classList.contains('-translate-x-full');
      const shouldOpen = typeof forceState === 'boolean' ? forceState : isClosed;
      if (shouldOpen) {
        bd.classList.remove('hidden');
        dr.classList.remove('-translate-x-full');
        if (isClosed && !fromPopState && window.history && window.history.pushState) {
          try { window.history.pushState({ ptDrawer: true }, ''); } catch (e) {}
        }
      } else {
        closeDrawerUiSilently();
        if (!isClosed && !fromPopState && window.history && window.history.state && window.history.state.ptDrawer) {
          try { history.replaceState(null, '', window.location.hash || '#home'); } catch (e) {}
        }
      }
    };

    window.openDrawerFeature = (targetId) => {
      closeDrawerUiSilently();
      if (targetId === 'mantras') {
        if (ptTabStack[ptTabStack.length - 1] !== 'mantras') {
          ptTabStack.push('mantras');
          if (ptTabStack.length > 30) ptTabStack.shift();
        }
        pushPtTabHistory('mantras');
        VALID_TABS.forEach(t => {
          const el = document.getElementById('tab-' + t);
          if (el) el.classList.toggle('hidden', t !== 'mantras');
        });
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('text-amber-400'));
        if (typeof renderDeityMantrasTab === 'function') renderDeityMantrasTab();
        if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage('Tab: mantras');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (typeof window.switchTab === 'function') {
        window.switchTab(targetId);
      }
    };


    // =========================================================================
    // V77–V79 PRODUCTION UPGRADES: EXACT GATE PIN NAVIGATION, GEOFENCED PIN
    // VERIFICATION, SAMPRADAYA/MASAM/AYANAMSHA MODES, DESHA-KALA SANKALPAM,
    // ELDER MODE & OPT-IN 6:30 AM FESTIVAL DIGEST
    // =========================================================================
    function buildTempleGoogleSearchUrl(t) {
      const parts = [
        t?.name || '',
        t?.mandal || '',
        t?.district || '',
        t?.state || 'India'
      ].filter(Boolean);
      return `https://www.google.com/search?q=${encodeURIComponent(parts.join(', '))}`;
    }

    function getTemplePrimaryExternalLink(t, fallbackDriveUrl) {
      return {
        href: buildTempleGoogleSearchUrl(t),
        label: '🔍 Temple in Google ↗'
      };
    }

    function getTempleModalRouteLink(t, fallbackDriveUrl) {
      return {
        href: buildTempleGoogleSearchUrl(t),
        label: '🔍 Temple in Google ↗'
      };
    }

    function buildTempleGateMapsUrl(t) {
      const geoMod = window.PT && window.PT.TempleGeoMod;
      if (geoMod && typeof geoMod.buildPlaceIdMapsUrl === 'function') {
        return geoMod.buildPlaceIdMapsUrl(t, userOrigin?.lat, userOrigin?.lon);
      }
      const placeId = (t?.googlePlaceId || '').trim();
      const originPart = (userOrigin && Number.isFinite(Number(userOrigin.lat)) && Number.isFinite(Number(userOrigin.lon)))
        ? `&origin=${Number(userOrigin.lat).toFixed(6)},${Number(userOrigin.lon).toFixed(6)}`
        : '';
      if (placeId) {
        const label = encodeURIComponent(t?.googlePlaceName || t?.name || 'Temple');
        return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${label}&destination_place_id=${encodeURIComponent(placeId)}&travelmode=driving`;
      }
      const fallbackQuery = encodeURIComponent(`${t?.name || ''}, ${t?.district || ''}, ${t?.state || 'India'}`.replace(/^,\s*|,\s*$/g, '').trim());
      return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${fallbackQuery}&travelmode=driving`;
    }

    window.openTempleRouteByPlaceId = async (templeId) => {
      const temple = (BASE_TEMPLES || []).find((x) => x.id === templeId);
      if (!temple) return;
      const geoMod = window.PT && window.PT.TempleGeoMod;
      if (geoMod && typeof geoMod.resolveTemplePlaceId === 'function') {
        await geoMod.resolveTemplePlaceId(temple);
      }
      const url = buildTempleGateMapsUrl(temple);
      window.open(url, '_blank', 'noopener');
    };

    window.promptSetLocalPlacesKey = () => {
      const geoMod = window.PT && window.PT.TempleGeoMod;
      const existing = geoMod && typeof geoMod.getLocalPlacesApiKey === 'function' ? geoMod.getLocalPlacesApiKey() : '';
      const entered = window.prompt(
        'Enter your Google Places API (New) key (stored ONLY in this browser localStorage, never uploaded to GitHub). Leave blank to clear:',
        existing
      );
      if (entered === null) return;
      if (geoMod && typeof geoMod.setLocalPlacesApiKey === 'function') {
        geoMod.setLocalPlacesApiKey(entered);
      }
      const badge = document.getElementById('localPlacesKeyBadge');
      if (badge) {
        const hasKey = Boolean(entered.trim());
        badge.textContent = hasKey ? 'SET' : 'NONE';
        badge.className = `text-[10px] font-mono px-1.5 py-0.5 rounded ${hasKey ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}`;
      }
    };

    window.reportTempleGatePin = (templeId) => {
      const t = BASE_TEMPLES.find(x => x.id === templeId);
      const statusEl = document.getElementById('gatePinReportStatus');
      if (!t || !statusEl) return;
      if (!navigator.geolocation) {
        statusEl.innerHTML = '<span class="text-rose-300">GPS unavailable on this device.</span>';
        return;
      }
      statusEl.innerHTML = '<span class="text-sky-300">🛰️ Verifying GPS proximity to temple entrance (< 1.5 km, accuracy < 35m)...</span>';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const uLat = Number(pos.coords.latitude.toFixed(6));
          const uLon = Number(pos.coords.longitude.toFixed(6));
          const acc = Math.round(pos.coords.accuracy || 999);
          const distToCurated = haversineKm(uLat, uLon, Number(t.lat), Number(t.lon));
          if (distToCurated > 2 || acc > 50) {
            statusEl.innerHTML = `<span class="text-amber-300">⚠️ Geofence guard: You appear ~${distToCurated} km away (GPS ±${acc}m). Stand near the temple entrance gate (&lt; 1.5 km, accuracy &lt; 35m) to submit a verified gate pin.</span>`;
            return;
          }
          const payload = JSON.stringify({
            id: t.id,
            name: t.name,
            gateLat: uLat,
            gateLon: uLon,
            gpsAccuracyMeters: acc,
            geoPrecision: 'verified_gate',
            timestamp: new Date().toISOString()
          });
          statusEl.innerHTML = `
            <div class="p-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 space-y-1 text-emerald-200">
              <div>✅ <strong>Verified Gate Coordinates Captured:</strong> ${uLat}, ${uLon} (±${acc}m)</div>
              <div class="font-mono text-[9px] bg-slate-950/80 p-1.5 rounded break-all select-all">${payload}</div>
              <div class="text-[10px] text-slate-300">Copy this verified JSON snippet for maintainer review into <code>data/temples.json</code>.</div>
            </div>
          `;
        },
        () => {
          statusEl.innerHTML = '<span class="text-rose-300">GPS permission denied — enable location to verify gate coordinates.</span>';
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    const PANCHANG_METHOD_BRIEFS = {
      sampradaya: {
        smarta: '<strong>Smarta (Advaita):</strong> Followed across Telangana, Andhra Pradesh &amp; Karnataka; observes Ekadashi/Vratams when Dashami ends before Arunodaya (sunrise).',
        vaishnava: '<strong>Sri Vaishnava:</strong> Followed by Srivaishnava temples &amp; households (TN, AP, TS); strictly avoids Dashami-vedha and observes Ekadashi on the next Shuddha day.'
      },
      masam: {
        amanta: '<strong>Amanta (TS/AP/KA/MH):</strong> Lunar month ends on <em>Amavasya</em> (New Moon); standard across Telugu, Kannada &amp; Marathi calendars.',
        purnimanta: '<strong>Purnimanta (North India):</strong> Lunar month ends on <em>Pournami</em> (Full Moon); Krishna Paksha shifts one month name ahead.'
      },
      ayanamsha: {
        lahiri: '<strong>Lahiri / Chitrapaksha (Drik):</strong> Official Indian Govt (Rashtriya Panchang) sidereal reference anchored opposite Chitra star (180°) using modern astronomical positions.',
        surya: '<strong>Surya Siddhanta:</strong> Classical Sanskrit treatise calculation using traditional mean-motion planetary parameters followed by orthodox Panchangam makers.'
      }
    };
    const PANCHANG_METHOD_BRIEFS_TE = {
      sampradaya: {
        smarta: '<strong>స్మార్త (అద్వైత):</strong> తెలంగాణ, ఆంధ్రప్రదేశ్ &amp; కర్ణాటకలో ప్రచురితమైన సంప్రదాయం; అరుణోదయానికి ముందు దశమి ముగిస్తే ఆ రోజే ఏకాదశి వ్రతం పాటిస్తారు.',
        vaishnava: '<strong>శ్రీ వైష్ణవం:</strong> శ్రీ వైష్ణవ ఆలయాలు &amp; భక్తులు పాటించే నియమం; దశమి వేధను పూర్తిగా వర్జించి శుద్ధ ఏకాదశి నాడే ఉపవాసం చేస్తారు.'
      },
      masam: {
        amanta: '<strong>అమాంతం (TS/AP/KA/MH):</strong> <em>అమావాస్య</em>తో చాంద్రమాసం ముగుస్తుంది; తెలుగు, కన్నడ &amp; మరాఠీ పంచాంగాలలో ప్రామాణికం.',
        purnimanta: '<strong>పూర్ణిమాంతం (ఉత్తర భారతం):</strong> <em>పౌర్ణమి</em>తో మాసం ముగుస్తుంది; బహుళ పక్షం ఒక మాసం ముందుకు మారుతుంది.'
      },
      ayanamsha: {
        lahiri: '<strong>లాహిరి / చిత్రపక్ష (దృక్):</strong> భారత ప్రభుత్వ రాష్ట్రీయ పంచాంగ ప్రామాణికం; ఆధునిక ఖగోళ గణితంతో చిత్త నక్షత్రానికి 180° ఎదురుగా లెక్కించబడుతుంది.',
        surya: '<strong>సూర్య సిద్ధాంతం:</strong> సంప్రదాయ పంచాంగ కర్తలు అనుసరించే ప్రాచీన సంస్కృత సిద్ధాంత మధ్యమ-స్పష్ట గణిత విధానం.'
      }
    };

    function renderPanchangMethodBriefs(lastChangedGroup = null) {
      const src = currentLang === 'te' ? PANCHANG_METHOD_BRIEFS_TE : PANCHANG_METHOD_BRIEFS;
      const sText = src.sampradaya[currentSampradayaMode] || '';
      const mText = src.masam[currentMasamMode] || '';
      const aText = src.ayanamsha[currentAyanamshaMode] || '';

      const summaryHtml = `
        <div class="space-y-1">
          ${lastChangedGroup === 'sampradaya' ? `<div class="text-amber-200">${sText}</div>` : `<div>${sText}</div>`}
          ${lastChangedGroup === 'masam' ? `<div class="text-sky-200">${mText}</div>` : `<div>${mText}</div>`}
          ${lastChangedGroup === 'ayanamsha' ? `<div class="text-emerald-200">${aText}</div>` : `<div>${aText}</div>`}
        </div>
      `;

      const pBox = document.getElementById('panchangMethodBrief');
      if (pBox) pBox.innerHTML = summaryHtml;
      const stBox = document.getElementById('settingsMethodBrief');
      if (stBox) stBox.innerHTML = summaryHtml;
    }

    window.setSampradayaMode = (mode) => {
      currentSampradayaMode = mode === 'vaishnava' ? 'vaishnava' : 'smarta';
      try { localStorage.setItem('panchtattva_sampradaya', currentSampradayaMode); } catch (e) {}
      renderPanchangMethodBriefs('sampradaya');
      renderAll();
    };

    window.setMasamMode = (mode) => {
      currentMasamMode = mode === 'purnimanta' ? 'purnimanta' : 'amanta';
      try { localStorage.setItem('panchtattva_masam', currentMasamMode); } catch (e) {}
      renderPanchangMethodBriefs('masam');
      renderAll();
    };

    window.setAyanamshaMode = (mode) => {
      currentAyanamshaMode = mode === 'surya' ? 'surya' : 'lahiri';
      try { localStorage.setItem('panchtattva_ayanamsha', currentAyanamshaMode); } catch (e) {}
      renderPanchangMethodBriefs('ayanamsha');
      renderJathakam();
      renderAll();
    };



    // Elder Mode (Large Text & High-Contrast Touch Targets)
    let isElderMode = false;
    try { isElderMode = localStorage.getItem('panchtattva_elder_mode') === '1'; } catch (e) {}

    function applyElderModeState() {
      document.documentElement.style.fontSize = isElderMode ? '115%' : '';
      const badge = document.getElementById('elderModeBadge');
      if (badge) {
        badge.textContent = isElderMode ? 'ON' : 'OFF';
        badge.className = `text-[10px] font-mono px-1.5 py-0.5 rounded ${isElderMode ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}`;
      }
    }

    window.toggleElderMode = () => {
      isElderMode = !isElderMode;
      try { localStorage.setItem('panchtattva_elder_mode', isElderMode ? '1' : '0'); } catch (e) {}
      applyElderModeState();
    };

    // Opt-In 6:30 AM Festival Digest (Default OFF)
    let festivalDigestOptIn = false;
    try { festivalDigestOptIn = localStorage.getItem('panchtattva_digest_optin') === '1'; } catch (e) {}

    function applyFestivalDigestBadge() {
      const digestBadge = document.getElementById('festivalDigestBadge');
      if (digestBadge) {
        digestBadge.textContent = festivalDigestOptIn ? 'ON' : 'OFF';
        digestBadge.className = `text-[10px] font-mono px-1.5 py-0.5 rounded ${festivalDigestOptIn ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}`;
      }
    }

    window.toggleFestivalDigestOptIn = async () => {
      if (!festivalDigestOptIn && 'Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      festivalDigestOptIn = !festivalDigestOptIn;
      try { localStorage.setItem('panchtattva_digest_optin', festivalDigestOptIn ? '1' : '0'); } catch (e) {}
      applyFestivalDigestBadge();
        const lpBadge = document.getElementById('localPlacesKeyBadge');
        if (lpBadge && window.PT?.TempleGeoMod?.getLocalPlacesApiKey) {
          const hasK = Boolean(window.PT.TempleGeoMod.getLocalPlacesApiKey());
          lpBadge.textContent = hasK ? 'SET' : 'NONE';
          lpBadge.className = `text-[10px] font-mono px-1.5 py-0.5 rounded ${hasK ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}`;
        }
    };

    // Geofenced Temple Darshan Mode Banner (triggers when GPS is within 500m of a shrine)
    function updateGeofenceTempleBanner() {
      const banner = document.getElementById('geofenceTempleBanner');
      if (!banner || !Array.isArray(BASE_TEMPLES) || !BASE_TEMPLES.length) return;
      let nearest = null;
      let minAirKm = Infinity;
      for (const t of BASE_TEMPLES) {
        const d = haversineKm(userOrigin.lat, userOrigin.lon, Number(t.gateLat ?? t.lat), Number(t.gateLon ?? t.lon));
        if (d < minAirKm) { minAirKm = d; nearest = t; }
      }
      if (nearest && minAirKm <= 1) {
        banner.classList.remove('hidden');
        banner.innerHTML = `
          <div class="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-between gap-2 text-xs">
            <div>
              <div class="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">🛕 TEMPLE DARSHAN MODE ACTIVE</div>
              <div class="font-bold text-white">You are near ${nearest.name}</div>
            </div>
            <button type="button" onclick="openTempleModal('${nearest.id}', 'details')" class="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-[11px] shrink-0">Darshan Guide ➔</button>
          </div>
        `;
      } else {
        banner.classList.add('hidden');
      }
    }

    // Sync persisted V79 controls on boot
    setTimeout(() => {
      try {
        if (document.getElementById('sampradayaSelect')) document.getElementById('sampradayaSelect').value = currentSampradayaMode;
        if (document.getElementById('masamModeSelect')) document.getElementById('masamModeSelect').value = currentMasamMode;
        if (document.getElementById('ayanamshaModeSelect')) document.getElementById('ayanamshaModeSelect').value = currentAyanamshaMode;
        if (typeof renderPanchangMethodBriefs === 'function') renderPanchangMethodBriefs();
        if (typeof updateJumpToBottomBanner === 'function') updateJumpToBottomBanner();
        try {
          const savedShared = JSON.parse(localStorage.getItem('panchtattva_shared_loc_v1') || 'null');
          if (savedShared && typeof savedShared.lat === 'number' && typeof savedShared.lon === 'number' && savedShared.name) {
            userOrigin = { lat: savedShared.lat, lon: savedShared.lon, name: savedShared.name, cityCode: detectNearestHubCode(savedShared.lat, savedShared.lon) };
            const o1 = document.getElementById('originLabel');
            if (o1) o1.textContent = savedShared.name;
          }
        } catch (e) {}
        applyElderModeState();
        applyFestivalDigestBadge();
        updateGeofenceTempleBanner();
        if (typeof renderSavedJyProfiles === 'function') renderSavedJyProfiles();
        if (typeof renderRashiPhalalu === 'function') renderRashiPhalalu();
        if (typeof renderJathakam === 'function') renderJathakam();
        renderAll();
      } catch (e) {}
    }, 120);


    // =========================================================================
    // FIREBASE GOOGLE SIGN-IN, FAST AUTH CACHE, WELCOME POPUP, PERSONAL CAL & PUSH
    // =========================================================================
    const PT_FIREBASE_CONFIG = {
      apiKey: "AIzaSyAldpQyXqYC86z8fDvnaX-Jv-al-IvlIeo",
      authDomain: "panchtattva1510.firebaseapp.com",
      databaseURL: "https://panchtattva1510-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "panchtattva1510",
      storageBucket: "panchtattva1510.firebasestorage.app",
      messagingSenderId: "477727380017",
      appId: "1:477727380017:web:b0747210b3f55e0d2cfb10",
      measurementId: "G-7D5PN1G3RT"
    };

    // Hydrate cached auth hint immediately on startup (<50ms) so signed-in user badge shows without waiting ~8s
    let cachedAuthHint = null;
    try {
      const rawHint = localStorage.getItem('pt_last_auth_hint_v1');
      if (rawHint) cachedAuthHint = JSON.parse(rawHint);
    } catch (e) {}

    window.PT_AUTH_USER = cachedAuthHint || null;
    let ptFirebaseApp = null;
    let ptFirebaseAuth = null;
    let ptFirebaseDb = null;
    let ptUserDbRef = null;
    let guestDismissedWelcomeModal = false;

    try {
      if (typeof firebase !== 'undefined') {
        ptFirebaseApp = (firebase.apps && firebase.apps.length)
          ? firebase.app()
          : firebase.initializeApp(PT_FIREBASE_CONFIG);
        ptFirebaseAuth = firebase.auth();
        ptFirebaseDb = firebase.database();

        ptFirebaseAuth.getRedirectResult().catch(() => {});
        ptFirebaseAuth.onAuthStateChanged((user) => {
          if (user) {
            const authInfo = {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || (user.email ? user.email.split('@')[0] : 'User'),
              photoURL: user.photoURL || ''
            };
            window.PT_AUTH_USER = authInfo;
            try { localStorage.setItem('pt_last_auth_hint_v1', JSON.stringify(authInfo)); } catch (e) {}
            updateAuthUiState(authInfo);
            syncAdminRoleVisibility();
            attachUserDbListener(user.uid);
            // Enable alerts automatically for signed-in users on every device and record session immediately
            try {
              if (localStorage.getItem('pt_signed_in_push_v1') !== '0') {
                signedInPushEnabled = true;
                localStorage.setItem('pt_signed_in_push_v1', '1');
                if ('Notification' in window && Notification.permission === 'default') {
                  Notification.requestPermission().catch(() => {});
                }
              }
            } catch (e) {}
            updatePushAlertsBadge();
            if (typeof recordPtVisitorSession === 'function') {
              recordPtVisitorSession('Signed In (' + (authInfo.email || authInfo.displayName) + ')');
            }
            setTimeout(() => {
              if (typeof runScheduledSignedInPushCheck === 'function') runScheduledSignedInPushCheck();
              if (typeof runLiveMinuteAlertWatcher === 'function') runLiveMinuteAlertWatcher();
            }, 900);
          } else {
            window.PT_AUTH_USER = null;
            try { localStorage.removeItem('pt_last_auth_hint_v1'); } catch (e) {}
            detachUserDbListener();
            updateAuthUiState(null);
            syncAdminRoleVisibility();
          }
          if (typeof renderSavedJyProfiles === 'function') renderSavedJyProfiles();
          if (typeof renderPersonalCalendar === 'function') renderPersonalCalendar();
          if (typeof renderPersonalEventsList === 'function') renderPersonalEventsList();
          if (typeof syncSettingsUi === 'function') syncSettingsUi();
        });
      }
    } catch (e) {
      console.warn('Firebase init error:', e);
    }
    updateAuthUiState(window.PT_AUTH_USER);

    let pcalYear = selectedDate.getFullYear();
    let pcalMonth = selectedDate.getMonth();
    let pcalSelectedIso = datePicker.value || todayStr;

    let signedInPushEnabled = false;
    try {
      signedInPushEnabled = localStorage.getItem('pt_signed_in_push_v1') === '1';
    } catch (e) {}

    function getSavedPersonalEvents() {
      try {
        const raw = localStorage.getItem(getScopedStorageKey('panchtattva_personal_events_v1'));
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
      return [];
    }

    function persistPersonalEvents(list) {
      try { localStorage.setItem(getScopedStorageKey('panchtattva_personal_events_v1'), JSON.stringify(list)); } catch (e) {}
      syncUserNodeToFirebase('events', list);
    }

    function syncUserNodeToFirebase(nodeKey, value) {
      if (!ptFirebaseDb || !window.PT_AUTH_USER || !window.PT_AUTH_USER.uid) return;
      try {
        ptFirebaseDb.ref(`users/${window.PT_AUTH_USER.uid}/${nodeKey}`).set(value);
      } catch (e) {
        console.warn('Firebase write warning:', e);
      }
    }

    function updatePushAlertsBadge() {
      const b = document.getElementById('pushAlertsBadge');
      if (!b) return;
      const active = signedInPushEnabled && Boolean(window.PT_AUTH_USER);
      b.textContent = active ? 'ON' : (signedInPushEnabled ? 'SIGN IN' : 'OFF');
      b.className = active
        ? 'text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/25 text-emerald-300 font-bold'
        : 'text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300';
    }

    function updateAuthUiState(user) {
      const hdrBtn = document.getElementById('headerAuthBtn');
      const hdrLbl = document.getElementById('headerAuthLabel');
      const dTitle = document.getElementById('drawerUserTitle');
      const dSub = document.getElementById('drawerUserSub');
      const dPill = document.getElementById('drawerSyncPill');
      const dBtnTxt = document.getElementById('drawerGoogleAuthBtnTxt');
      const peBadge = document.getElementById('personalEventsSyncBadge');

      const hAv = document.getElementById('headerAuthAvatar');
      const hDot = document.getElementById('headerAuthDot');
      const dAv = document.getElementById('drawerUserAvatar');
      if (user) {
        const firstName = (user.displayName || user.email || 'User').split(' ')[0];
        if (user.photoURL) {
          if (hAv) { hAv.src = user.photoURL; hAv.classList.remove('hidden'); }
          if (hDot) hDot.classList.add('hidden');
          if (dAv) { dAv.src = user.photoURL; dAv.classList.remove('hidden'); }
        } else {
          if (hAv) hAv.classList.add('hidden');
          if (hDot) hDot.classList.remove('hidden');
          if (dAv) dAv.classList.add('hidden');
        }
        if (hdrLbl) hdrLbl.textContent = firstName;
        if (hdrBtn) {
          hdrBtn.title = `Signed in as ${user.email || firstName}`;
          hdrBtn.className = 'px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-[10px] sm:text-[11px] text-emerald-200 font-bold leading-tight shrink-0 inline-flex items-center justify-center gap-1.5 max-w-[76px] sm:max-w-[130px] overflow-hidden';
        }
        if (dTitle) dTitle.textContent = user.displayName || firstName;
        if (dSub) dSub.textContent = user.email || 'Synced with Firebase Cloud';
        if (dPill) {
          dPill.textContent = 'CLOUD SYNC';
          dPill.className = 'text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/25 text-emerald-300 font-bold shrink-0';
        }
        if (dBtnTxt) dBtnTxt.textContent = 'Sign Out';
        const dAuthBtn = document.getElementById('drawerGoogleAuthBtn');
        if (dAuthBtn) dAuthBtn.classList.add('hidden');
        const bSignOut = document.getElementById('drawerBottomSignOutBtn');
        if (bSignOut) bSignOut.classList.remove('hidden');
        if (peBadge) {
          peBadge.textContent = '☁️ Cloud Synced';
          peBadge.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35';
        }
      } else {
        if (hAv) hAv.classList.add('hidden');
        if (hDot) hDot.classList.remove('hidden');
        if (dAv) dAv.classList.add('hidden');
        if (hdrLbl) hdrLbl.textContent = 'Sign In';
        if (hdrBtn) {
          hdrBtn.title = 'Sign in with Google';
          hdrBtn.className = 'px-2 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-[10px] sm:text-[11px] text-emerald-200 font-bold leading-tight shrink-0 inline-flex items-center justify-center gap-1.5 max-w-[76px] sm:max-w-[130px] overflow-hidden';
        }
        if (dTitle) dTitle.textContent = 'Guest Mode (Local Only)';
        if (dSub) dSub.textContent = 'Sign in with Gmail for cloud sync & push alerts';
        if (dPill) {
          dPill.textContent = 'LOCAL';
          dPill.className = 'text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300 shrink-0';
        }
        if (dBtnTxt) dBtnTxt.textContent = 'Sign in with Gmail';
        const dAuthBtn = document.getElementById('drawerGoogleAuthBtn');
        if (dAuthBtn) dAuthBtn.classList.remove('hidden');
        const bSignOut = document.getElementById('drawerBottomSignOutBtn');
        if (bSignOut) bSignOut.classList.add('hidden');
        if (peBadge) {
          peBadge.textContent = 'Local Only';
          peBadge.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-300';
        }
      }
      updatePushAlertsBadge();
    }

    function maybeShowWelcomeGateModal() {
      const modal = document.getElementById('welcomeGateModal');
      if (!modal) return;
      if (window.PT_AUTH_USER || guestDismissedWelcomeModal) {
        modal.classList.add('hidden');
        return;
      }
      modal.classList.remove('hidden');
    }

    window.continueAsGuestModal = () => {
      guestDismissedWelcomeModal = true;
      const modal = document.getElementById('welcomeGateModal');
      if (modal) modal.classList.add('hidden');
    };

    window.signInFromWelcomeModal = async () => {
      guestDismissedWelcomeModal = true;
      const modal = document.getElementById('welcomeGateModal');
      if (modal) modal.classList.add('hidden');
      await window.handleHeaderAuthClick();
    };

    function detachUserDbListener() {
      if (ptUserDbRef) {
        try { ptUserDbRef.off(); } catch (e) {}
        ptUserDbRef = null;
      }
    }

    function attachUserDbListener(uid) {
      detachUserDbListener();
      if (!ptFirebaseDb || !uid) return;
      ptUserDbRef = ptFirebaseDb.ref(`users/${uid}`);
      ptUserDbRef.on('value', (snapshot) => {
        const val = snapshot.val() || {};
        const profiles = Array.isArray(val.kundaliProfiles) ? val.kundaliProfiles : (val.kundaliProfiles ? Object.values(val.kundaliProfiles) : []);
        const events = Array.isArray(val.events) ? val.events : (val.events ? Object.values(val.events) : []);
        const yatra = Array.isArray(val.yatraStops) ? val.yatraStops : (val.yatraStops ? Object.values(val.yatraStops) : []);

        try {
          localStorage.setItem(`panchtattva_jy_profiles_v2_${uid}`, JSON.stringify(profiles));
          localStorage.setItem(`panchtattva_personal_events_v1_${uid}`, JSON.stringify(events));
          localStorage.setItem(`panchtattva_yatra_ids_v2_${uid}`, JSON.stringify(yatra));
        } catch (e) {}

        yatraStopIds = yatra;
        renderSavedJyProfiles();
        renderPersonalCalendar();
        renderPersonalEventsList();
        renderYatraPlanner();
        renderCalendar();
        renderSelectedDateInspector();
        if (typeof renderTemples === 'function') renderTemples();
      }, (err) => {
        console.warn('Firebase read warning:', err);
      });
    }

    window.handleHeaderAuthClick = async () => {
      if (!ptFirebaseAuth) {
        alert('Firebase SDK is still initializing. Please try again in a moment.');
        return;
      }
      if (window.PT_AUTH_USER && ptFirebaseAuth.currentUser) {
        const ok = confirm(`Signed in as ${window.PT_AUTH_USER.displayName || window.PT_AUTH_USER.email}. Do you want to sign out?`);
        if (!ok) return;
        try {
          await ptFirebaseAuth.signOut();
          try { localStorage.removeItem('pt_last_auth_hint_v1'); } catch (e) {}
        } catch (e) {
          alert('Sign out error: ' + (e.message || e));
        }
        return;
      }
      try {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await ptFirebaseAuth.signInWithPopup(provider);
      } catch (e) {
        if (e && e.code === 'auth/popup-blocked') {
          try {
            const provider = new firebase.auth.GoogleAuthProvider();
            await ptFirebaseAuth.signInWithRedirect(provider);
          } catch (reErr) {
            alert('Google Sign-In failed: ' + (reErr.message || reErr));
          }
        } else if (e && e.code !== 'auth/popup-closed-by-user') {
          alert('Google Sign-In error: ' + (e.message || e));
        }
      }
    };

    // --- RICH MULTI-LINE PUSH NOTIFICATIONS FOR SIGNED-IN USERS ---
    let cachedNotifIconDataUrl = null;
    let cachedNotifBadgeDataUrl = null;

    function getCustomOmNotificationAssets() {
      if (cachedNotifIconDataUrl && cachedNotifBadgeDataUrl) {
        return { icon: cachedNotifIconDataUrl, badge: cachedNotifBadgeDataUrl };
      }
      try {
        // 192x192 rounded gold-orange icon for Android expanded notification
        const c1 = document.createElement('canvas');
        c1.width = 192; c1.height = 192;
        const g1 = c1.getContext('2d');
        const grad = g1.createLinearGradient(0, 0, 192, 192);
        grad.addColorStop(0, '#fbbf24');
        grad.addColorStop(1, '#ea580c');
        g1.fillStyle = grad;
        g1.beginPath();
        g1.roundRect(12, 12, 168, 168, 38);
        g1.fill();
        g1.fillStyle = '#090d1e';
        g1.font = 'bold 84px "Noto Sans Telugu", sans-serif';
        g1.textAlign = 'center';
        g1.textBaseline = 'middle';
        g1.fillText('ఓం', 96, 102);
        cachedNotifIconDataUrl = c1.toDataURL('image/png');

        // 72x72 monochrome alpha mask badge for Android status bar
        const c2 = document.createElement('canvas');
        c2.width = 72; c2.height = 72;
        const g2 = c2.getContext('2d');
        g2.clearRect(0, 0, 72, 72);
        g2.fillStyle = '#ffffff';
        g2.font = 'bold 46px "Noto Sans Telugu", sans-serif';
        g2.textAlign = 'center';
        g2.textBaseline = 'middle';
        g2.fillText('ఓం', 36, 40);
        cachedNotifBadgeDataUrl = c2.toDataURL('image/png');
      } catch (e) {}
      return {
        icon: cachedNotifIconDataUrl || './icon.svg',
        badge: cachedNotifBadgeDataUrl || './icon.svg'
      };
    }

    function renderPanchangamNotificationBannerImage(data) {
      try {
        const w = 720, h = 360;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // Deep cosmic night-gold gradient background
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#090e24');
        bg.addColorStop(0.55, '#131b3a');
        bg.addColorStop(1, '#1e1633');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Outer gold frame
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(10, 10, w - 20, h - 20, 22);
        ctx.stroke();

        // Top header bar
        ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
        ctx.beginPath();
        ctx.roundRect(22, 22, w - 44, 54, 14);
        ctx.fill();

        // Om badge
        const omGrad = ctx.createLinearGradient(32, 28, 74, 70);
        omGrad.addColorStop(0, '#fbbf24');
        omGrad.addColorStop(1, '#ea580c');
        ctx.fillStyle = omGrad;
        ctx.beginPath();
        ctx.roundRect(32, 28, 42, 42, 11);
        ctx.fill();
        ctx.fillStyle = '#090d1e';
        ctx.font = 'bold 22px "Noto Sans Telugu", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ఓం', 53, 56);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 20px Inter, sans-serif';
        ctx.fillText(`PanchTattva • ${data.masam} ${data.tithi}`, 86, 48);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '14px Inter, sans-serif';
        ctx.fillText(`${data.city}  •  ${data.dateStr}  •  ${data.moonLabel}`, 86, 68);

        // 2x2 Visual Cards for Core Timings
        const drawTile = (x, y, tw, th, borderCol, titleCol, title, line1, line2) => {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
          ctx.strokeStyle = borderCol;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(x, y, tw, th, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = titleCol;
          ctx.font = 'bold 13px Inter, sans-serif';
          ctx.fillText(title, x + 14, y + 24);

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 16px Inter, sans-serif';
          ctx.fillText(line1, x + 14, y + 48);

          ctx.fillStyle = '#94a3b8';
          ctx.font = '13px Inter, sans-serif';
          ctx.fillText(line2, x + 14, y + 70);
        };

        const cw = (w - 58) / 2;
        drawTile(22, 88, cw, 86, 'rgba(251,191,36,0.4)', '#fcd34d',
          '🪔 TITHI & NAKSHATRAM',
          `${data.paksha} ${data.tithi}`,
          `${data.nakshatra} • ${data.yogam}`
        );
        drawTile(36 + cw, 88, cw, 86, 'rgba(52,211,153,0.45)', '#6ee7b7',
          '✨ SUBHA & ABHIJIT MUHURTHAM',
          `Subha: ${data.subha}`,
          `Abhijit: ${data.abhijit}`
        );
        drawTile(22, 184, cw, 86, 'rgba(56,189,248,0.45)', '#7dd3fc',
          '🍯 AMRUTHA GADIYALU & SUN',
          `Amrutha: ${data.amrutha}`,
          `Sunrise ${data.sunrise} • Sunset ${data.sunset}`
        );
        drawTile(36 + cw, 184, cw, 86, 'rgba(251,113,133,0.45)', '#fda4af',
          '🚫 RAHU KALAM & CAUTION',
          `Rahu: ${data.rahu}`,
          `Yama: ${data.yama} • Durm: ${data.durm}`
        );

        // Bottom highlight strip (Festival / Personal Event / Tip)
        ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(22, 282, w - 44, 54, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#a7f3d0';
        ctx.font = 'bold 15px Inter, sans-serif';
        ctx.fillText(data.footerLine, 36, 314);

        return canvas.toDataURL('image/png');
      } catch (e) {
        return null;
      }
    }

    function buildDailyPanchangamPushSummary() {
      const activeCity = cities[selectedCityIndex] || cities[0];
      const now = new Date();
      const p = getPanchangam(now, activeCity.tz);
      const sun = calcSunTimes(now, activeCity.lat, activeCity.lon, activeCity.tz);
      const win = getRecommendedTimeWindows(now, activeCity);
      const amrutha = calcAmruthaGadiyalu(now, sun.sr.total, sun.ss.total);
      const mList = calcMuhurthams(now, sun.sr.total, sun.ss.total);
      const durm = mList[3] ? mList[3].time : '--';
      const yama = mList[4] ? mList[4].time : '--';
      const moonInfo = getMoonPhaseInfoFromTithi(p.tithiIdx, ((p.moonSid - p.sunSid) % 360 + 360) % 360);
      const isoToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      const fests = getFestivalsForDate(isoToday);
      const personalEvs = typeof getPersonalEventsForIsoDate === 'function' ? getPersonalEventsForIsoDate(isoToday) : [];

      const festStr = fests.length ? fests.map(f => pureScriptText(f.te, f.hi, f.en)).join(', ') : '';
      const peStr = personalEvs.length ? personalEvs.map(e => e.title).join(', ') : '';

      let footerLine = `🙏 Tap buttons below to open full Panchangam or 50-Year Festivals`;
      if (festStr && peStr) footerLine = `🪔 ${festStr}  •  🎂 ${peStr}`;
      else if (festStr) footerLine = `🪔 Today's Festival: ${festStr}`;
      else if (peStr) footerLine = `🎂 Personal Calendar: ${peStr}`;

      const bannerImage = renderPanchangamNotificationBannerImage({
        city: activeCity.name,
        dateStr: isoToday,
        masam: p.teluguMonth,
        paksha: p.paksha.split(' ')[0],
        tithi: p.tithi,
        nakshatra: p.nakshatra,
        yogam: `${p.yoga} Yogam`,
        moonLabel: `${moonInfo.emoji} ${moonInfo.stage}`,
        sunrise: sun.sr.str12,
        sunset: sun.ss.str12,
        subha: win.primaryWindow,
        abhijit: win.abhijitStr,
        amrutha,
        rahu: win.rahuStr,
        yama,
        durm,
        footerLine
      });

      const compactLines = [
        `✨ Subha: ${win.primaryWindow} • 🍯 Amrutha: ${amrutha}`,
        `🚫 Rahu Kalam: ${win.rahuStr} • 🌅 Sunrise: ${sun.sr.str12}`
      ];
      if (festStr) compactLines.push(`🪔 Festival: ${festStr}`);
      if (peStr) compactLines.push(`🎂 Personal Event: ${peStr}`);

      return {
        title: `🪔 ${p.teluguMonth} • ${p.tithi} (${p.nakshatra.split('(')[0].trim()})`,
        body: compactLines.join('\n'),
        image: bannerImage
      };
    }

    async function triggerBrowserPushNotification(title, body, tag = 'pt-panchangam', targetTab = 'panchangam', bannerImage = null) {
      if (!('Notification' in window)) return false;
      if (Notification.permission !== 'granted') return false;
      const assets = getCustomOmNotificationAssets();
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg && reg.showNotification) {
            const opts = {
              body,
              icon: assets.icon,
              badge: assets.badge,
              tag,
              renotify: true,
              data: { tab: targetTab },
              actions: [
                { action: 'open_panchangam', title: '🪔 Panchangam' },
                { action: 'open_festivals', title: '🗓️ Festivals' }
              ]
            };
            if (bannerImage) opts.image = bannerImage;
            await reg.showNotification(title, opts);
            return true;
          }
        }
      } catch (e) {}
      try {
        const n = new Notification(title, { body, icon: assets.icon, tag });
        n.onclick = () => { window.focus(); switchTab(targetTab); };
        return true;
      } catch (e) {
        return false;
      }
    }

    window.toggleSignedInPushAlerts = async () => {
      if (!window.PT_AUTH_USER) {
        alert('Push notifications for Panchangam, festivals & timings are available for signed-in users. Please sign in with Gmail first.');
        return;
      }
      if (!('Notification' in window)) {
        alert('Push notifications are not supported on this browser.');
        return;
      }
      if (!signedInPushEnabled) {
        let perm = Notification.permission;
        if (perm !== 'granted') {
          perm = await Notification.requestPermission();
        }
        if (perm !== 'granted') {
          alert('Notification permission was not granted.');
          return;
        }
        signedInPushEnabled = true;
        try { localStorage.setItem('pt_signed_in_push_v1', '1'); } catch (e) {}
        syncUserNodeToFirebase('pushAlertsEnabled', true);
        updatePushAlertsBadge();
        const msg = buildDailyPanchangamPushSummary();
        await triggerBrowserPushNotification(msg.title, msg.body, 'pt-enabled', 'panchangam', msg.image);
      } else {
        signedInPushEnabled = false;
        try { localStorage.setItem('pt_signed_in_push_v1', '0'); } catch (e) {}
        syncUserNodeToFirebase('pushAlertsEnabled', false);
        updatePushAlertsBadge();
      }
    };

    window.sendTestPushNotificationNow = async () => {
      if (!window.PT_AUTH_USER) {
        alert('Please sign in with Gmail to receive Panchangam, festival & timing alerts.');
        return;
      }
      if (!('Notification' in window)) {
        alert('Notifications are not supported in this browser.');
        return;
      }
      if (Notification.permission !== 'granted') {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
          alert('Please allow notifications in browser settings to test alerts.');
          return;
        }
      }
      const inp = document.getElementById('adminPushBroadcastInput');
      const customText = (inp && inp.value ? inp.value : '').trim();
      const msg = customText
        ? { title: '🪔 PanchTattva Test', body: customText, image: null }
        : buildDailyPanchangamPushSummary();
      const sent = await triggerBrowserPushNotification(msg.title, msg.body, 'pt-manual-alert', 'panchangam', msg.image);
      if (customText && sent && inp) inp.value = '';
      if (!sent) {
        alert(`${msg.title}\n\n${msg.body}`);
      }
    };

    function runScheduledSignedInPushCheck() {
      if (!signedInPushEnabled || !window.PT_AUTH_USER) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const now = new Date();
      const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const hr = now.getHours();
      const mins = now.getMinutes();
      // Exact 06:30 AM morning gate
      const isAfter630 = hr > 6 || (hr === 6 && mins >= 30);
      if (!isAfter630) return;
      const slotKey = `${ymd}-morning-0630`;
      const lastKey = localStorage.getItem('pt_last_push_slot_v1') || '';
      if (lastKey === slotKey) return;
      localStorage.setItem('pt_last_push_slot_v1', slotKey);
      const msg = buildDailyPanchangamPushSummary();
      triggerBrowserPushNotification(msg.title, msg.body, `pt-${slotKey}`, 'panchangam', msg.image);
    }

    // --- DEDICATED PERSONAL EVENTS CALENDAR (#tab-events) ---
    function getPersonalEventsForIsoDate(isoStr) {
      if (!isoStr) return [];
      const mmdd = isoStr.slice(5, 10);
      const list = getSavedPersonalEvents();
      return list.filter(ev => {
        if (!ev || !ev.date) return false;
        if (ev.category === 'birthday' || ev.category === 'anniversary') {
          return ev.date.slice(5, 10) === mmdd;
        }
        return ev.date === isoStr;
      });
    }

    window.shiftPersonalCalMonth = (delta) => {
      pcalMonth += delta;
      if (pcalMonth < 0) { pcalMonth = 11; pcalYear--; }
      if (pcalMonth > 11) { pcalMonth = 0; pcalYear++; }
      renderPersonalCalendar();
    };

    window.jumpPersonalCalYear = (yrVal) => {
      const yNum = parseInt(yrVal, 10);
      if (!isNaN(yNum)) {
        pcalYear = yNum;
        renderPersonalCalendar();
      }
    };

    window.jumpPersonalCalToday = () => {
      const t = new Date();
      pcalYear = t.getFullYear();
      pcalMonth = t.getMonth();
      pcalSelectedIso = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
      renderPersonalCalendar();
    };

    window.selectPersonalCalDate = (iso) => {
      pcalSelectedIso = iso;
      const peDateEl = document.getElementById('peDateInput');
      if (peDateEl) peDateEl.value = iso;
      renderPersonalCalendar();
    };

    function computeEventCountdownAndAge(ev, refIso = null) {
      const now = new Date();
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
      const [by, bm, bd] = (ev.date || '').split('-').map(Number);
      if (!by || !bm || !bd) return { daysText: '', ageText: '', turningText: '', diffDays: 99999 };

      const lang = (typeof currentLang === 'string' && currentLang) ? currentLang : 'en';
      const isTe = lang === 'te';
      const isHi = lang === 'hi';

      const isAnnual = (ev.category === 'birthday' || ev.category === 'anniversary');
      let targetDate;
      if (isAnnual) {
        targetDate = new Date(todayMid.getFullYear(), bm - 1, bd, 12, 0, 0);
        if (targetDate.getTime() < todayMid.getTime()) {
          targetDate = new Date(todayMid.getFullYear() + 1, bm - 1, bd, 12, 0, 0);
        }
      } else {
        targetDate = new Date(by, bm - 1, bd, 12, 0, 0);
      }

      const diffDays = Math.round((targetDate.getTime() - todayMid.getTime()) / 86400000);
      let daysText = '';
      if (diffDays === 0) {
        daysText = isTe ? '🎉 ఈరోజే!' : (isHi ? '🎉 आज!' : '🎉 Today!');
      } else if (diffDays === 1) {
        daysText = isTe ? '⏳ రేపు (1 రోజులో)' : (isHi ? '⏳ कल (1 दिन में)' : '⏳ Tomorrow (in 1 day)');
      } else if (diffDays > 1) {
        daysText = isTe ? `⏳ ${diffDays} రోజుల్లో` : (isHi ? `⏳ ${diffDays} दिनों में` : `⏳ In ${diffDays} days`);
      } else {
        const ago = Math.abs(diffDays);
        daysText = isTe ? `📅 ${ago} రోజుల క్రితం` : (isHi ? `📅 ${ago} दिन पहले` : `📅 ${ago} days ago`);
      }

      let ageText = '';
      let turningText = '';
      if (ev.category === 'birthday' || ev.category === 'anniversary') {
        const birthDate = new Date(by, bm - 1, bd, 12, 0, 0);
        if (todayMid.getTime() >= birthDate.getTime()) {
          let yrs = todayMid.getFullYear() - by;
          let mos = todayMid.getMonth() - (bm - 1);
          if (todayMid.getDate() < bd) mos -= 1;
          if (mos < 0) { yrs -= 1; mos += 12; }
          if (ev.category === 'birthday') {
            if (isTe) {
              ageText = yrs > 0 ? `వయస్సు: ${yrs} సం.${mos > 0 ? `, ${mos} నె.` : ''}` : `వయస్సు: ${mos} నె.`;
            } else if (isHi) {
              ageText = yrs > 0 ? `आयु: ${yrs} वर्ष${mos > 0 ? `, ${mos} माह` : ''}` : `आयु: ${mos} माह`;
            } else {
              ageText = yrs > 0 ? `Age: ${yrs} yr${yrs === 1 ? '' : 's'}${mos > 0 ? `, ${mos} mo` : ''}` : `Age: ${mos} mo`;
            }
            const nextAge = targetDate.getFullYear() - by;
            if (nextAge > 0) {
              turningText = isTe ? `${nextAge}వ పుట్టినరోజు` : (isHi ? `${nextAge}वां जन्मदिन` : `Turning ${nextAge}`);
            }
          } else {
            if (isTe) {
              ageText = `${yrs} సం. పూర్తయ్యాయి`;
            } else if (isHi) {
              ageText = `${yrs} वर्ष पूर्ण`;
            } else {
              ageText = `${yrs} yr${yrs === 1 ? '' : 's'} completed`;
            }
            const nextYr = targetDate.getFullYear() - by;
            if (nextYr > 0) {
              if (isTe) {
                turningText = `${nextYr}వ వార్షికోత్సవం`;
              } else if (isHi) {
                turningText = `${nextYr}वीं वर्षगांठ`;
              } else {
                const mod100 = nextYr % 100;
                const mod10 = nextYr % 10;
                const suf = (mod100 >= 11 && mod100 <= 13) ? 'th' : (mod10 === 1 ? 'st' : (mod10 === 2 ? 'nd' : (mod10 === 3 ? 'rd' : 'th')));
                turningText = `${nextYr}${suf} Anniversary`;
              }
            }
          }
        }
      }
      return { daysText, ageText, turningText, diffDays };
    }

    function getEventJanmaRashiLabel(ev) {
      const rawTime = String((ev && ev.time) || '08:30').trim();
      const normTime = /^\d{1,2}:\d{2}$/.test(rawTime)
        ? rawTime.padStart(5, '0') + ':00'
        : '08:30:00';
      const birthP = getPanchangam(new Date(`${ev.date}T${normTime}+05:30`), 'Asia/Kolkata');
      const rArr = currentLang === 'te' ? RASHIS_TE : RASHIS_EN;
      const rashiName = (typeof birthP.rashiIdx === 'number' && rArr[birthP.rashiIdx])
        ? rArr[birthP.rashiIdx]
        : (birthP.rashi || '');
      const isBirthday = ev && ev.category === 'birthday';
      if (isBirthday) {
        const monthLabel = currentLang === 'te'
          ? `${birthP.teluguMonth} మాసంలో జన్మించారు`
          : `Born in ${birthP.teluguMonth}`;
        return `${rashiName} • ${monthLabel} • ${birthP.tithi}`;
      }
      return `${rashiName} • ${birthP.teluguMonth} • ${birthP.tithi}`;
    }

    function renderPersonalCalDayDetail(isoStr) {
      const detailBox = document.getElementById('personalCalDayDetail');
      if (!detailBox) return;
      const items = getPersonalEventsForIsoDate(isoStr);
      const p = getPanchangam(new Date(isoStr + 'T08:30:00'), 'Asia/Kolkata');
      const rArr = currentLang === 'te' ? RASHIS_TE : RASHIS_EN;
      const dayRashi = (typeof p.rashiIdx === 'number' && rArr[p.rashiIdx]) ? rArr[p.rashiIdx] : (p.rashi || '');
      if (!items.length) {
        const selLbl = currentLang === 'te' ? 'ఎంచుకున్న తేదీ' : (currentLang === 'hi' ? 'चयनित तिथि' : 'Selected date');
        const noneLbl = currentLang === 'te' ? 'ఈ రోజు వ్యక్తిగత కార్యక్రమాలు లేవు.' : (currentLang === 'hi' ? 'इस दिन कोई व्यक्तिगत कार्यक्रम नहीं है।' : 'No personal events on this day.');
        detailBox.innerHTML = `<div class="p-2.5 rounded-xl bg-white/5 text-[11px] text-slate-400">${selLbl}: <strong class="text-white font-mono">${isoStr}</strong> (${dayRashi} • ${p.tithi}) — ${noneLbl}</div>`;
        return;
      }
      detailBox.innerHTML = `
        <div class="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 space-y-1.5">
          <div class="text-[10px] font-mono text-emerald-300 font-bold">🗓️ ${isoStr} • ${dayRashi} • ${p.tithi}</div>
          ${items.map(ev => {
            const icon = ev.category === 'birthday' ? '🎂' : ev.category === 'anniversary' ? '💍' : ev.category === 'vratam' ? '🪔' : '📌';
            const stats = computeEventCountdownAndAge(ev, isoStr);
            const timeBadge = ev.time ? ` • 🕒 ${ev.time}` : '';
            const metaLine = [stats.daysText, stats.ageText, stats.turningText].filter(Boolean).join(' • ');
            return `
              <div class="space-y-0.5">
                <div class="font-bold text-white">${icon} ${escapeHtml(ev.title)}${timeBadge}</div>
                ${metaLine ? `<div class="text-[10px] font-mono text-amber-200">${metaLine}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderPersonalCalendar() {
      const grid = document.getElementById('personalCalendarGrid');
      const mLbl = document.getElementById('pcalMonthLabel');
      const yJump = document.getElementById('pcalYearJump');
      if (!grid) return;

      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      if (mLbl) mLbl.textContent = monthNames[pcalMonth] || '';
      if (yJump) {
        if (!yJump.options.length) {
          let opts = '';
          for (let yy = 2020; yy <= 2075; yy++) {
            opts += `<option value="${yy}">${yy}</option>`;
          }
          yJump.innerHTML = opts;
        }
        yJump.value = String(pcalYear);
      }

      const firstDay = new Date(pcalYear, pcalMonth, 1).getDay();
      const daysInMonth = new Date(pcalYear, pcalMonth + 1, 0).getDate();
      let html = '';
      for (let i = 0; i < firstDay; i++) html += `<div></div>`;
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${pcalYear}-${String(pcalMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayEvs = getPersonalEventsForIsoDate(iso);
        const firstEv = dayEvs[0] || null;
        const icon = firstEv ? (firstEv.category === 'birthday' ? '🎂' : firstEv.category === 'anniversary' ? '💍' : firstEv.category === 'vratam' ? '🪔' : '📌') : '';
        const isSelected = iso === pcalSelectedIso;
        const cls = isSelected
          ? 'bg-emerald-500 text-slate-950 font-bold'
          : dayEvs.length
            ? 'bg-emerald-500/20 border border-emerald-400/45 text-white font-semibold'
            : 'bg-white/5 text-slate-200';
        html += `<button type="button" onclick="selectPersonalCalDate('${iso}')" class="p-1.5 rounded-xl flex flex-col items-center ${cls}"><span class="text-xs">${d}</span><span class="text-[9px] h-3">${icon}</span></button>`;
      }
      grid.innerHTML = html;
      renderPersonalCalDayDetail(pcalSelectedIso);
    }

    window.editPersonalUserEvent = (id) => {
      const ev = getSavedPersonalEvents().find(x => x.id === id);
      if (!ev) return;
      const editIdEl = document.getElementById('peEditIdInput');
      const titleEl = document.getElementById('peTitleInput');
      const dateEl = document.getElementById('peDateInput');
      const timeEl = document.getElementById('peTimeInput');
      const catEl = document.getElementById('peCategoryInput');
      const saveBtn = document.getElementById('peSaveBtn');
      const cancelBtn = document.getElementById('peCancelEditBtn');

      if (editIdEl) editIdEl.value = ev.id;
      if (titleEl) titleEl.value = ev.title || '';
      if (dateEl) dateEl.value = ev.date || '';
      if (timeEl) timeEl.value = ev.time || '';
      if (catEl) catEl.value = ev.category || 'birthday';
      const modal = document.getElementById('personalEventEditModal');
      const modalTitle = document.getElementById('peModalTitle');
      if (modalTitle) modalTitle.textContent = '✎ Edit Personal Event';
      if (saveBtn) saveBtn.textContent = '💾 Update Event';
      if (cancelBtn) cancelBtn.classList.remove('hidden');
      if (modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
      if (titleEl) setTimeout(() => titleEl.focus(), 40);
    };

    window.openAddPersonalEventModal = () => {
      window.cancelEditPersonalEvent && window.cancelEditPersonalEvent();
      const modal = document.getElementById('personalEventEditModal');
      const modalTitle = document.getElementById('peModalTitle');
      const saveBtn = document.getElementById('peSaveBtn');
      if (modalTitle) modalTitle.textContent = '+ Add Personal Event';
      if (saveBtn) saveBtn.textContent = '+ Save to My Personal Calendar';
      if (modal) { modal.classList.remove('hidden'); modal.style.display = 'flex'; }
      setTimeout(() => document.getElementById('peTitleInput')?.focus(), 40);
    };

    window.cancelEditPersonalEvent = () => {
      const editIdEl = document.getElementById('peEditIdInput');
      const titleEl = document.getElementById('peTitleInput');
      const timeEl = document.getElementById('peTimeInput');
      const saveBtn = document.getElementById('peSaveBtn');
      const cancelBtn = document.getElementById('peCancelEditBtn');
      if (editIdEl) editIdEl.value = '';
      if (titleEl) titleEl.value = '';
      if (timeEl) timeEl.value = '';
      if (saveBtn) saveBtn.textContent = '+ Save to My Personal Calendar';
      if (cancelBtn) cancelBtn.classList.add('hidden');
      const modal = document.getElementById('personalEventEditModal');
      if (modal) { modal.classList.add('hidden'); modal.style.display = 'none'; }
    };

    window.addPersonalUserEvent = () => {
      const editIdEl = document.getElementById('peEditIdInput');
      const titleEl = document.getElementById('peTitleInput');
      const dateEl = document.getElementById('peDateInput');
      const timeEl = document.getElementById('peTimeInput');
      const catEl = document.getElementById('peCategoryInput');
      const editId = (editIdEl?.value || '').trim();
      const title = (titleEl?.value || '').trim();
      const date = (dateEl?.value || '').trim();
      const time = (timeEl?.value || '').trim();
      const category = catEl?.value || 'birthday';
      if (!title || !date) {
        alert('Please enter a name/event title and select a date.');
        return;
      }
      const list = getSavedPersonalEvents();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) {
          list[idx] = { ...list[idx], title, date, time, category };
        } else {
          list.push({ id: editId, title, date, time, category });
        }
      } else {
        list.push({
          id: 'pev_' + Date.now(),
          title,
          date,
          time,
          category
        });
      }
      list.sort((a, b) => a.date.slice(5, 10).localeCompare(b.date.slice(5, 10)));
      persistPersonalEvents(list);
      if (typeof recordPtFeatureUsage === 'function') recordPtFeatureUsage(editId ? 'Personal Event Updated' : 'Personal Event Saved');
      pcalSelectedIso = date;
      const dtObj = new Date(date + 'T12:00:00');
      if (!isNaN(dtObj.getTime())) {
        pcalYear = dtObj.getFullYear();
        pcalMonth = dtObj.getMonth();
      }
      cancelEditPersonalEvent();
      renderPersonalCalendar();
      renderPersonalEventsList();
      if (typeof runLiveMinuteAlertWatcher === 'function') runLiveMinuteAlertWatcher();
    };

    window.deletePersonalUserEvent = (id) => {
      const list = getSavedPersonalEvents().filter(x => x.id !== id);
      persistPersonalEvents(list);
      if ((document.getElementById('peEditIdInput')?.value || '') === id) cancelEditPersonalEvent();
      renderPersonalCalendar();
      renderPersonalEventsList();
    };

    window.usePersonalEventForKundali = (id) => {
      const ev = getSavedPersonalEvents().find(x => x.id === id);
      if (!ev) return;
      if (document.getElementById('jyName')) document.getElementById('jyName').value = ev.title;
      if (document.getElementById('jyDob')) document.getElementById('jyDob').value = ev.date;
      if (ev.time && document.getElementById('jyTob')) document.getElementById('jyTob').value = ev.time;
      switchTab('jyothishyam');
      if (typeof renderJathakam === 'function') renderJathakam();
    };

    let activePeGroupFilter = 'ALL';
    window.setPeGroupFilter = (cat) => {
      activePeGroupFilter = cat;
      renderPersonalEventsList();
    };

    function renderPersonalEventsList() {
      const box = document.getElementById('personalEventsList');
      if (!box) return;
      const all = getSavedPersonalEvents();
      if (!all.length) {
        box.innerHTML = `<div class="p-3 rounded-xl bg-white/5 text-[11px] text-slate-400 text-center">No birthdays or personal events saved yet. Add your family events above to track age, countdowns, and Janma Rashi.</div>`;
        return;
      }

      const sortByNearestUpcoming = (arr) => {
        return [...arr].sort((a, b) => {
          const da = computeEventCountdownAndAge(a).diffDays;
          const db = computeEventCountdownAndAge(b).diffDays;
          const scoreA = da >= 0 ? da : 100000 + Math.abs(da);
          const scoreB = db >= 0 ? db : 100000 + Math.abs(db);
          return scoreA - scoreB;
        });
      };

      const bdays = sortByNearestUpcoming(all.filter(e => e.category === 'birthday'));
      const annivs = sortByNearestUpcoming(all.filter(e => e.category === 'anniversary'));
      const others = sortByNearestUpcoming(all.filter(e => e.category !== 'birthday' && e.category !== 'anniversary'));
      const allSorted = sortByNearestUpcoming(all);

      const chips = [
        { id: 'ALL', label: `All (${all.length})` },
        { id: 'birthday', label: `🎂 Birthdays (${bdays.length})` },
        { id: 'anniversary', label: `💍 Anniversaries (${annivs.length})` },
        { id: 'other', label: `🪔 Other Events (${others.length})` }
      ];

      const filterBar = `
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${chips.map(c => `
            <button type="button" onclick="setPeGroupFilter('${c.id}')" class="px-2.5 py-1 rounded-full text-[11px] shrink-0 ${activePeGroupFilter === c.id ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-200'}">
              ${c.label}
            </button>
          `).join('')}
        </div>
      `;

      const renderCard = (ev) => {
        const icon = ev.category === 'birthday' ? '🎂' : ev.category === 'anniversary' ? '💍' : ev.category === 'vratam' ? '🪔' : '📌';
        const rashiLine = getEventJanmaRashiLabel(ev);
        const thisYrIso = `${pcalYear}-${ev.date.slice(5, 10)}`;
        const stats = computeEventCountdownAndAge(ev);
        return `
          <div class="p-3 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2 text-xs">
            <div class="flex items-start justify-between gap-2">
              <button type="button" onclick="selectPersonalCalDate('${thisYrIso}')" class="text-left min-w-0 flex-1">
                <div class="font-bold text-white text-sm truncate">${icon} ${escapeHtml(ev.title)}</div>
                <div class="text-[11px] font-mono text-amber-300 mt-0.5">${ev.date}${ev.time ? ` • 🕒 ${ev.time}` : ''}</div>
              </button>
              <div class="flex items-center gap-1 shrink-0">
                ${ev.category === 'birthday' ? `<button type="button" onclick="usePersonalEventForKundali('${ev.id}')" title="Open Kundali" class="px-2 py-1 rounded-lg bg-amber-500/20 text-amber-200 text-[11px] font-bold">🔮</button>` : ''}
                <button type="button" onclick="editPersonalUserEvent('${ev.id}')" title="Edit" class="px-2 py-1 rounded-lg bg-sky-500/20 text-sky-200 text-[11px] font-bold">✏️</button>
                <button type="button" onclick="deletePersonalUserEvent('${ev.id}')" title="Delete" class="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-200 text-[11px] font-bold">✕</button>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[10px]">
              ${stats.daysText ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 font-mono font-bold">${stats.daysText}</span>` : ''}
              ${stats.ageText ? `<span class="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200 font-mono">${stats.ageText}</span>` : ''}
              ${stats.turningText ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 font-mono">${stats.turningText}</span>` : ''}
            </div>
            <div class="text-[11px] text-slate-300 border-t border-white/10 pt-1.5">
              🔮 ${rashiLine}
            </div>
          </div>
        `;
      };

      const renderSection = (title, items) => {
        if (!items.length) return '';
        return `
          <div class="space-y-2 pt-1">
            <div class="text-[10px] uppercase tracking-wider text-emerald-300 font-bold px-1">${title} (${items.length})</div>
            ${items.map(renderCard).join('')}
          </div>
        `;
      };

      let bodyHtml = '';
      if (activePeGroupFilter === 'ALL') {
        bodyHtml = renderSection('⏳ Upcoming Events (Nearest First)', allSorted);
      } else if (activePeGroupFilter === 'birthday') {
        bodyHtml = renderSection('🎂 Birthdays', bdays);
      } else if (activePeGroupFilter === 'anniversary') {
        bodyHtml = renderSection('💍 Anniversaries', annivs);
      } else {
        bodyHtml = renderSection('🪔 Personal Vratams & Custom Events', others);
      }

      box.innerHTML = filterBar + bodyHtml;
    }

    // =========================================================================
    // ADMIN OBSERVABILITY (HOURLY/DAILY CALLS, LATENCY MS, TOP FEATURES) &
    // 60-SECOND LIVE BROWSER REMINDER WATCHER
    // =========================================================================
    const PT_ADMIN_EMAIL = 'vinodsandiri@gmail.com';
    const PT_TELEMETRY_KEY = 'pt_admin_telemetry_v1';

    function isPtAdminUser() {
      const u = window.PT_AUTH_USER;
      return Boolean(u && u.email && u.email.trim().toLowerCase() === PT_ADMIN_EMAIL);
    }

    function getPtTodayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function loadPtTelemetry() {
      const today = getPtTodayKey();
      try {
        const raw = localStorage.getItem(PT_TELEMETRY_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            if (!parsed.daily) parsed.daily = {};
            if (!parsed.daily[today]) parsed.daily[today] = { totalCalls: 0, hourly: {}, apis: {} };
            if (!parsed.features) parsed.features = {};
            return parsed;
          }
        }
      } catch (e) {}
      return {
        daily: { [today]: { totalCalls: 0, hourly: {}, apis: {} } },
        features: {}
      };
    }

    function savePtTelemetry(state) {
      try {
        // Keep last 7 days only to stay lightweight
        const keys = Object.keys(state.daily || {}).sort();
        while (keys.length > 7) {
          delete state.daily[keys.shift()];
        }
        localStorage.setItem(PT_TELEMETRY_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function classifyApiEndpoint(urlStr) {
      const u = String(urlStr || '').toLowerCase();
      if (u.includes('project-osrm.org') || u.includes('osrm')) return 'OSRM Road Routing API';
      if (u.includes('open-meteo.com') || u.includes('wttr.in')) return 'Weather Telemetry API';
      if (u.includes('nominatim.openstreetmap.org')) return 'Nominatim Reverse Geocode';
      if (u.includes('overpass')) return 'Overpass Temple Discovery';
      if (u.includes('temples.json') || u.includes('festivals.json')) return 'App Static Data (JSON)';
      if (u.includes('firebase') || u.includes('googleapis.com')) return 'Firebase / Google Cloud';
      return 'Other Network Call';
    }

    window.recordPtApiCallMetric = (apiLabel, durationMs, ok = true) => {
      try {
        const st = loadPtTelemetry();
        const today = getPtTodayKey();
        const hr = String(new Date().getHours()).padStart(2, '0');
        const dayObj = st.daily[today];
        dayObj.totalCalls = (dayObj.totalCalls || 0) + 1;
        dayObj.hourly[hr] = (dayObj.hourly[hr] || 0) + 1;

        if (!dayObj.apis[apiLabel]) {
          dayObj.apis[apiLabel] = { count: 0, totalMs: 0, lastMs: 0, maxMs: 0, slowCount: 0, errors: 0 };
        }
        const a = dayObj.apis[apiLabel];
        const ms = Math.max(1, Math.round(durationMs));
        a.count += 1;
        a.totalMs += ms;
        a.lastMs = ms;
        if (ms > a.maxMs) a.maxMs = ms;
        if (ms > 1000) a.slowCount += 1;
        if (!ok) a.errors += 1;
        savePtTelemetry(st);
      } catch (e) {}
    };

    function getPtDeviceSummary() {
      const ua = navigator.userAgent || '';
      const isAndroid = /Android/i.test(ua);
      const isIos = /iPhone|iPad|iPod/i.test(ua);
      const osLbl = isAndroid ? 'Android' : isIos ? 'iOS' : (/Windows/i.test(ua) ? 'Windows' : 'Web');
      const m = ua.match(/Android\s+[\d.]+;\s*([^;)]+)/i);
      const model = m && m[1] ? m[1].trim() : (navigator.platform || 'Browser');
      return `${osLbl} • ${model}`;
    }

    function getOrCreatePtGuestId() {
      try {
        let gid = localStorage.getItem('pt_guest_tracker_id_v1');
        if (!gid) {
          gid = 'guest_' + Math.random().toString(36).slice(2, 8);
          localStorage.setItem('pt_guest_tracker_id_v1', gid);
        }
        return gid;
      } catch (e) {
        return 'guest_local';
      }
    }

    function recordPtVisitorSession(detailLabel = '', searchTerm = '') {
      try {
        const st = loadPtTelemetry();
        if (!st.users) st.users = {};
        if (!st.guests) st.guests = {};
        const nowIso = new Date().toLocaleString('en-IN');
        const dev = getPtDeviceSummary();
        const curTab = localStorage.getItem('panchtattva_active_tab') || 'clock';
        const cleanSearch = String(searchTerm || '').trim();
        const shortTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const actLabel = detailLabel || curTab;
        if (window.PT_AUTH_USER && window.PT_AUTH_USER.uid) {
          const u = window.PT_AUTH_USER;
          const prev = st.users[u.uid] || { actions: 0, searches: [], tabHistory: [] };
          const searches = Array.isArray(prev.searches) ? prev.searches.slice(-9) : [];
          if (cleanSearch && searches[searches.length - 1] !== cleanSearch) {
            searches.push(cleanSearch);
          }
          const tabHistory = Array.isArray(prev.tabHistory) ? prev.tabHistory.slice(-14) : [];
          const lastEntry = tabHistory[tabHistory.length - 1];
          if (!lastEntry || lastEntry.action !== actLabel || lastEntry.tab !== curTab) {
            tabHistory.push({ tab: curTab, action: actLabel, time: shortTime });
          }
          const rec = {
            uid: u.uid,
            name: u.displayName || (u.email || 'User').split('@')[0],
            email: u.email || '',
            photoURL: u.photoURL || '',
            device: dev,
            lastSeen: nowIso,
            lastSeenTs: Date.now(),
            lastTab: curTab,
            tabHistory: tabHistory.slice(-15),
            searches,
            actions: (prev.actions || 0) + 1
          };
          st.users[u.uid] = rec;
          savePtTelemetry(st);
          if (ptFirebaseDb) {
            try { ptFirebaseDb.ref(`telemetry/users/${u.uid}`).set(rec); } catch (e) {}
            try { ptFirebaseDb.ref(`users/${u.uid}/telemetry`).set(rec); } catch (e) {}
          }
        } else {
          const gid = getOrCreatePtGuestId();
          const prevG = st.guests[gid] || { actions: 0, searches: [], tabHistory: [] };
          const searches = Array.isArray(prevG.searches) ? prevG.searches.slice(-9) : [];
          if (cleanSearch && searches[searches.length - 1] !== cleanSearch) {
            searches.push(cleanSearch);
          }
          const tabHistory = Array.isArray(prevG.tabHistory) ? prevG.tabHistory.slice(-14) : [];
          const lastEntryG = tabHistory[tabHistory.length - 1];
          if (!lastEntryG || lastEntryG.action !== actLabel || lastEntryG.tab !== curTab) {
            tabHistory.push({ tab: curTab, action: actLabel, time: shortTime });
          }
          const grec = {
            guestId: gid,
            device: dev,
            lastSeen: nowIso,
            lastSeenTs: Date.now(),
            lastTab: curTab,
            tabHistory: tabHistory.slice(-15),
            searches,
            actions: (prevG.actions || 0) + 1
          };
          st.guests[gid] = grec;
          savePtTelemetry(st);
          if (ptFirebaseDb) {
            try { ptFirebaseDb.ref(`telemetry/guests/${gid}`).set(grec); } catch (e) {}
          }
        }
      } catch (e) {}
    }

    // Debounced search query telemetry tracker for Temples, Festivals, 50-Year Archive & Cities
    (function attachSearchTelemetryListeners() {
      let sTimer = null;
      document.addEventListener('input', (ev) => {
        const el = ev.target;
        if (!el || !el.id) return;
        const trackedInputs = {
          templeSearch: 'Temple Search',
          festivalSearchInput: 'Festival Search',
          fiftyYearFestSearchInput: '50-Yr Festival Search',
          customOriginInput: 'City Search'
        };
        const label = trackedInputs[el.id];
        if (!label) return;
        const val = (el.value || '').trim();
        if (val.length < 2) return;
        if (sTimer) clearTimeout(sTimer);
        sTimer = setTimeout(() => {
          recordPtVisitorSession(`${label}: "${val}"`, `${label}: ${val}`);
        }, 900);
      }, true);
    })();

    window.recordPtFeatureUsage = (featureName) => {
      if (!featureName) return;
      try {
        const st = loadPtTelemetry();
        st.features[featureName] = (st.features[featureName] || 0) + 1;
        savePtTelemetry(st);
        recordPtVisitorSession(featureName);
      } catch (e) {}
    };

    // Wrap global fetch once to capture exact call counts & response time (ms) across all services
    (function installFetchLatencyProbe() {
      if (window.__ptFetchProbeInstalled || typeof window.fetch !== 'function') return;
      window.__ptFetchProbeInstalled = true;
      const origFetch = window.fetch.bind(window);
      window.fetch = async function(input, init) {
        const url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
        const label = classifyApiEndpoint(url);
        const t0 = performance.now();
        try {
          const res = await origFetch(input, init);
          recordPtApiCallMetric(label, performance.now() - t0, res && res.ok);
          return res;
        } catch (err) {
          recordPtApiCallMetric(label, performance.now() - t0, false);
          throw err;
        }
      };
    })();

    // Wrap Firebase RTDB set/once writes to record Firebase call volume & round-trip latency
    const origSyncUserNode = syncUserNodeToFirebase;
    syncUserNodeToFirebase = function(nodeKey, value) {
      if (!ptFirebaseDb || !window.PT_AUTH_USER || !window.PT_AUTH_USER.uid) return;
      const t0 = performance.now();
      try {
        ptFirebaseDb.ref(`users/${window.PT_AUTH_USER.uid}/${nodeKey}`).set(value)
          .then(() => recordPtApiCallMetric('Firebase RTDB Write', performance.now() - t0, true))
          .catch(() => recordPtApiCallMetric('Firebase RTDB Write', performance.now() - t0, false));
      } catch (e) {
        recordPtApiCallMetric('Firebase RTDB Write', performance.now() - t0, false);
      }
    };

    function syncAdminRoleVisibility() {
      const btn = document.getElementById('drawerAdminShortcutBtn');
      if (!btn) return;
      if (isPtAdminUser()) {
        btn.classList.remove('hidden');
      } else {
        btn.classList.add('hidden');
      }
    }

    window.resetAdminTelemetryStats = () => {
      if (!isPtAdminUser()) return;
      try { localStorage.removeItem(PT_TELEMETRY_KEY); } catch (e) {}
      renderAdminDashboard();
    };

    
    function collectKnownSignedInUsersForAdmin() {
      const map = new Map();
      try {
        const st = typeof loadPtTelemetry === 'function' ? loadPtTelemetry() : null;
        const users = (st && st.users) || {};
        Object.entries(users).forEach(([k, u]) => {
          const uid = (u && u.uid) || k;
          if (!uid || uid === 'Q1PosQTA3jdunLxgqKGVPVEwZjL2') return;
          map.set(uid, { uid, email: (u && (u.email || u.name)) || uid });
        });
      } catch (_) {}
      return Array.from(map.values());
    }

        function getAdminExportDateSortKey(ev) {
      const raw = String((ev && (ev.mmdd || ev.date)) || '').trim();
      const mmddMatch = raw.match(/(\d{2}-\d{2})$/);
      if (mmddMatch) return `0-${mmddMatch[1]}`;
      const isoMatch = raw.match(/^(\d{4}-\d{2}-\d{2})/);
      if (isoMatch) return `1-${isoMatch[1]}`;
      return '9-9999-99-99';
    }

    window.refreshAdminExportControls = () => {
      if (!isPtAdminUser()) return;
      const userSel = document.getElementById('adminExportTargetUser');
      const listEl = document.getElementById('adminExportEventsChecklist');
      if (!userSel || !listEl) return;

      const users = collectKnownSignedInUsersForAdmin();
      const prevUid = userSel.value;
      userSel.innerHTML =
        '<option value="">Select signed-in user...</option>' +
        users.map(u => `<option value="${escapeHtml(u.uid)}">${escapeHtml(u.email)} (${escapeHtml(u.uid.slice(0, 8))}…)</option>`).join('');
      if (prevUid) userSel.value = prevUid;
      if (currentLang === 'te' && typeof window.localizeSelectsAndAdminTab === 'function') {
        window.localizeSelectsAndAdminTab();
      }

      const myEvents = (typeof getSavedPersonalEvents === 'function' ? getSavedPersonalEvents() : [])
        .slice()
        .sort((a, b) => {
          const ka = getAdminExportDateSortKey(a);
          const kb = getAdminExportDateSortKey(b);
          if (ka !== kb) return ka.localeCompare(kb);
          return String((a && a.title) || '').localeCompare(String((b && b.title) || ''));
        });
      window._adminExportEventsCache = myEvents;
      if (!myEvents.length) {
        listEl.innerHTML = '<div class="text-[11px] text-slate-400">No personal events found in your account.</div>';
        return;
      }

      listEl.innerHTML = myEvents.map((ev, idx) => `
        <label class="flex items-center gap-2 p-2 rounded-xl bg-white/5 cursor-pointer">
          <input type="checkbox" class="admin-export-ev-chk rounded" data-ev-idx="${idx}" />
          <span class="truncate text-white font-medium">${escapeHtml(ev.title)}</span>
          <span class="ml-auto font-mono text-[10px] text-amber-300 shrink-0">${escapeHtml(ev.date)}</span>
        </label>
      `).join('');
    };

    window.exportSelectedEventsToUser = async () => {
      if (!isPtAdminUser() || !ptFirebaseDb) return;
      const userSel = document.getElementById('adminExportTargetUser');
      const statusEl = document.getElementById('adminExportStatus');
      const targetUid = (userSel && userSel.value ? userSel.value : '').trim();
      if (!targetUid) {
        alert('Please select a target signed-in user.');
        return;
      }

      const myEvents = Array.isArray(window._adminExportEventsCache) && window._adminExportEventsCache.length
        ? window._adminExportEventsCache
        : (typeof getSavedPersonalEvents === 'function' ? getSavedPersonalEvents() : []);
      const checkedIndices = Array.from(document.querySelectorAll('.admin-export-ev-chk:checked'))
        .map(el => parseInt(el.dataset.evIdx, 10))
        .filter(i => Number.isInteger(i) && myEvents[i]);

      if (!checkedIndices.length) {
        alert('Select at least one event to export.');
        return;
      }

      const selectedEvents = checkedIndices.map(i => ({
        id: myEvents[i].id,
        title: myEvents[i].title,
        date: myEvents[i].date,
        time: myEvents[i].time || '',
        category: myEvents[i].category || 'event',
      }));

      const exportId = 'exp_' + Date.now();
      const exportRef = ptFirebaseDb.ref(`adminEventExports/${exportId}`);

      if (statusEl) statusEl.textContent = `Queueing ${selectedEvents.length} event(s)...`;

      await exportRef.set({
        id: exportId,
        status: 'pending',
        targetUid,
        by: (window.PT_AUTH_USER && window.PT_AUTH_USER.email) || 'admin',
        createdAt: Date.now(),
        events: selectedEvents,
      });

      const onUpdate = (snap) => {
        const val = snap.val();
        if (!val || (val.status !== 'done' && val.status !== 'error')) return;
        if (statusEl) {
          statusEl.textContent = val.status === 'done'
            ? `Done: copied ${val.copied ?? 0}, skipped ${val.skipped ?? 0}.`
            : `Error: ${val.error || 'Export failed'}`;
        }
        exportRef.off('value', onUpdate);
      };
      exportRef.on('value', onUpdate);
    };

        const PT_COST_CFG_KEY = 'panchtattva_admin_cost_cfg_v1';
    function loadAdminCostConfig() {
      const defaults = { fx: 92.8, hostingInr: 0, externalApiInr: 0 };
      try {
        const raw = localStorage.getItem(PT_COST_CFG_KEY);
        if (!raw) return defaults;
        const p = JSON.parse(raw);
        return {
          fx: Number.isFinite(Number(p.fx)) && Number(p.fx) > 0 ? Number(p.fx) : 92.8,
          hostingInr: Number.isFinite(Number(p.hostingInr)) && Number(p.hostingInr) >= 0 ? Number(p.hostingInr) : 0,
          externalApiInr: Number.isFinite(Number(p.externalApiInr)) && Number(p.externalApiInr) >= 0 ? Number(p.externalApiInr) : 0,
        };
      } catch (_) {
        return defaults;
      }
    }

    window.saveAdminCostConfig = () => {
      const fx = parseFloat(document.getElementById('adminFxRateInput')?.value || '92.8');
      const hostingInr = parseFloat(document.getElementById('adminHostingAddonInput')?.value || '0');
      const externalApiInr = parseFloat(document.getElementById('adminExternalApiAddonInput')?.value || '0');
      const cfg = {
        fx: Number.isFinite(fx) && fx > 0 ? fx : 92.8,
        hostingInr: Number.isFinite(hostingInr) && hostingInr >= 0 ? hostingInr : 0,
        externalApiInr: Number.isFinite(externalApiInr) && externalApiInr >= 0 ? externalApiInr : 0,
      };
      try { localStorage.setItem(PT_COST_CFG_KEY, JSON.stringify(cfg)); } catch (_) {}
      if (typeof renderAdminDashboard === 'function') renderAdminDashboard();
    };

    function renderAdminInrCostCard(dayObj) {
      const todayEl = document.getElementById('adminCostToday');
      const monthEl = document.getElementById('adminCostMonth');
      const headEl = document.getElementById('adminCostHeadroom');
      const badgeEl = document.getElementById('adminCostStatusBadge');
      const listEl = document.getElementById('adminCostBreakdown');
      if (!todayEl || !monthEl || !headEl || !listEl) return;

      const cfg = loadAdminCostConfig();
      const fxInput = document.getElementById('adminFxRateInput');
      const hostInput = document.getElementById('adminHostingAddonInput');
      const extInput = document.getElementById('adminExternalApiAddonInput');
      if (fxInput && document.activeElement !== fxInput) fxInput.value = cfg.fx.toFixed(2);
      if (hostInput && document.activeElement !== hostInput) hostInput.value = String(cfg.hostingInr);
      if (extInput && document.activeElement !== extInput) extInput.value = String(cfg.externalApiInr);

      const apis = (dayObj && dayObj.apis) || {};
      const rtdbCalls = (apis['Firebase RTDB Write']?.count || 0) + (apis['Firebase RTDB Read']?.count || 0);
      const gcpCalls = (apis['Google Places / Cloud']?.count || 0) + (apis['Firebase / Google Cloud']?.count || 0);
      const staticCalls = apis['App Static Data (JSON)']?.count || 0;
      const extFreeCalls = (apis['OSRM Road Routing API']?.count || 0) + (apis['Weather Telemetry API']?.count || 0) + (apis['Nominatim Reverse Geocode']?.count || 0);

      // Overage estimates (INR) beyond typical free buffers
      const rtdbOverageTodayInr = Math.max(0, rtdbCalls - 50000) * 0.000002 * cfg.fx;
      const gcpOverageTodayInr = Math.max(0, gcpCalls - 950) * 0.004 * cfg.fx;
      const todayOverage = rtdbOverageTodayInr + gcpOverageTodayInr;
      const monthOverage = todayOverage * 30;
      const fixedMonthly = cfg.hostingInr + cfg.externalApiInr;
      const projMonth = monthOverage + fixedMonthly;
      const projToday = todayOverage + (fixedMonthly / 30);

      const ratios = [
        Math.min(1, rtdbCalls / 50000),
        Math.min(1, gcpCalls / 950),
        Math.min(1, staticCalls / 10000),
        Math.min(1, extFreeCalls / 10000),
      ];
      const maxRatio = Math.max(...ratios);
      const headroomPct = Math.max(0, Math.round((1 - maxRatio) * 100));

      todayEl.textContent = `₹${projToday.toFixed(2)}`;
      monthEl.textContent = `₹${projMonth.toFixed(2)}`;
      headEl.textContent = `${headroomPct}%`;

      if (badgeEl) {
        if (projMonth === 0) {
          badgeEl.textContent = 'Within Free Tier';
          badgeEl.className = 'ml-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 font-semibold';
        } else if (todayOverage === 0) {
          badgeEl.textContent = 'Add-on / Fixed Only';
          badgeEl.className = 'ml-2 text-[10px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200 font-semibold';
        } else {
          badgeEl.textContent = 'Overage Est.';
          badgeEl.className = 'ml-2 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 font-semibold';
        }
      }

      const rows = [
        { name: 'Firebase RTDB & Functions', note: `${rtdbCalls} ops today`, inr: (rtdbOverageTodayInr * 30).toFixed(2) },
        { name: 'Google Cloud / Auth / Push', note: `${gcpCalls} calls today`, inr: (gcpOverageTodayInr * 30).toFixed(2) },
        { name: 'GitHub Pages & Static JSON', note: `${staticCalls} loads • Free tier`, inr: cfg.hostingInr.toFixed(2) },
        { name: 'External APIs (OSRM/Weather/Paid)', note: `${extFreeCalls} free calls`, inr: cfg.externalApiInr.toFixed(2) },
      ];
      listEl.innerHTML = rows.map(r => `
        <div class="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/5">
          <div class="min-w-0">
            <div class="text-white font-medium truncate">${escapeHtml(r.name)}</div>
            <div class="text-[10px] text-slate-400">${escapeHtml(r.note)}</div>
          </div>
          <div class="font-mono text-amber-200 shrink-0">₹${r.inr}/mo</div>
        </div>
      `).join('');
    }

    window.renderAdminDashboard = () => {
      if (!isPtAdminUser()) {
        switchTab('clock');
        return;
      }
      const st = loadPtTelemetry();
      const today = getPtTodayKey();
      const dayObj = st.daily[today] || { totalCalls: 0, hourly: {}, apis: {} };

      if (typeof refreshAdminExportControls === 'function') refreshAdminExportControls();
      const dateTag = document.getElementById('adminTodayDateTag');
      if (dateTag) dateTag.textContent = today;

      const apiEntries = Object.entries(dayObj.apis || {});
      const totalCallsToday = dayObj.totalCalls || 0;
      const totalMsAll = apiEntries.reduce((acc, [, v]) => acc + (v.totalMs || 0), 0);
      const avgLatencyMs = totalCallsToday > 0 ? Math.round(totalMsAll / totalCallsToday) : 0;
      const totalFeatureUses = Object.values(st.features || {}).reduce((a, b) => a + b, 0);

      const kpiGrid = document.getElementById('adminKpiGrid');
      if (kpiGrid) {
        kpiGrid.innerHTML = `
          <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
            <div class="text-[10px] text-sky-300 font-semibold">Local Calls Today</div>
            <div class="text-base font-mono font-bold text-white mt-0.5">${totalCallsToday}</div>
          </div>
          <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
            <div class="text-[10px] text-emerald-300 font-semibold">Local Avg ms</div>
            <div class="text-base font-mono font-bold text-emerald-300 mt-0.5">${avgLatencyMs} ms</div>
          </div>
          <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
            <div class="text-[10px] text-amber-300 font-semibold">Local Actions</div>
            <div class="text-base font-mono font-bold text-amber-300 mt-0.5">${totalFeatureUses}</div>
          </div>
        `;
      }

      renderAdminInrCostCard(dayObj);
      const freeTierBox = document.getElementById('adminFreeTierBars');
      if (freeTierBox) {
        const fbWritesToday = (dayObj.apis?.['Firebase RTDB Write']?.count || 0);
        const fbReadsToday = (dayObj.apis?.['Firebase RTDB Read']?.count || 0);
        const fbOpsUsed = fbWritesToday + fbReadsToday;
        const googleApiCalls = (dayObj.apis?.['Google Places / Cloud']?.count || 0) + (dayObj.apis?.['Firebase / Google Cloud']?.count || 0);
        const extMapWeatherCalls = (dayObj.apis?.['OSRM Road Routing API']?.count || 0) + (dayObj.apis?.['Weather Telemetry API']?.count || 0) + (dayObj.apis?.['Nominatim Reverse Geocode']?.count || 0);
        const ghStaticLoads = (dayObj.apis?.['App Static Data (JSON)']?.count || 0);

        const quotas = [
          {
            provider: '⏰ Cloud Scheduler Jobs (₹0 Free Tier)',
            detail: 'masterPanchtattvaScheduler (hourly • 2 free slots remaining!)',
            used: 1,
            limit: 3,
            unit: 'jobs / billing acct',
            color: 'from-emerald-400 to-sky-500',
            textCol: 'text-emerald-300'
          },
          {
            provider: '🔐 Secret Manager (Free Tier)',
            detail: 'Active secret versions: VAPID_PRIVATE_KEY (v1)',
            used: 1,
            limit: 6,
            unit: 'active versions/mo',
            color: 'from-emerald-400 to-teal-500',
            textCol: 'text-emerald-300'
          },
          {
            provider: '🔥 Firebase RTDB (Blaze Free Tier)',
            detail: '100 Simultaneous • 1 GB Storage • 10 GB/mo Download (local writes only; WS reads untracked)',
            used: fbOpsUsed,
            limit: 50000,
            unit: 'daily ops est.',
            color: 'from-amber-400 to-orange-500',
            textCol: 'text-amber-300'
          },
          {
            provider: '☁️ Google Maps / Places (Per-SKU Free Caps)',
            detail: 'Mar 2025+ per-SKU monthly free usage (not flat $200 credit) • local calls only',
            used: googleApiCalls,
            limit: 950,
            unit: 'daily safe budget',
            color: 'from-sky-400 to-indigo-500',
            textCol: 'text-sky-300'
          },
          {
            provider: '🐙 GitHub Pages (Public Repo Free Hosting)',
            detail: '100 GB/mo Soft Bandwidth • 10 Builds/hr • local asset loads',
            used: ghStaticLoads,
            limit: 10000,
            unit: 'daily asset loads',
            color: 'from-emerald-400 to-teal-500',
            textCol: 'text-emerald-300'
          },
          {
            provider: '🌐 Open-Meteo / OSRM / OSM (Free Community)',
            detail: 'Open-Meteo 10,000 calls/day non-commercial • local calls only',
            used: extMapWeatherCalls,
            limit: 10000,
            unit: 'daily free calls',
            color: 'from-purple-400 to-pink-500',
            textCol: 'text-purple-300'
          }
        ];

        freeTierBox.innerHTML = quotas.map(q => {
          const remaining = Math.max(0, q.limit - q.used);
          const remPct = Math.max(0, Math.min(100, Math.round((remaining / q.limit) * 100)));
          const usedPct = Math.min(100, Math.max(2, Math.round((q.used / q.limit) * 100)));
          return `
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-[11px]">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-white">${q.provider}</span>
                <span class="font-mono font-bold ${q.textCol} shrink-0">${remaining.toLocaleString()} left (${remPct}%)</span>
              </div>
              <div class="h-2 rounded-full bg-slate-900 overflow-hidden">
                <div class="h-full bg-gradient-to-r ${q.color} rounded-full" style="width:${usedPct}%"></div>
              </div>
              <div class="flex items-center justify-between text-[10px] text-slate-400">
                <span class="truncate">${q.detail}</span>
                <span class="font-mono shrink-0 ml-2">Used: ${q.used} / ${q.limit.toLocaleString()} ${q.unit}</span>
              </div>
            </div>
          `;
        }).join('');
      }

      const hourlyBox = document.getElementById('adminHourlyBars');
      if (hourlyBox) {
        const hrs = Object.entries(dayObj.hourly || {}).sort((a, b) => a[0].localeCompare(b[0]));
        if (!hrs.length) {
          hourlyBox.innerHTML = `<div class="text-[11px] text-slate-400">No network or Firebase calls recorded yet today.</div>`;
        } else {
          const maxC = Math.max(...hrs.map(([, c]) => c), 1);
          hourlyBox.innerHTML = hrs.map(([hr, cnt]) => {
            const pct = Math.max(8, Math.round((cnt / maxC) * 100));
            return `
              <div class="flex items-center gap-2 text-[11px]">
                <span class="font-mono text-slate-300 w-12 shrink-0">${hr}:00</span>
                <div class="flex-1 h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full" style="width:${pct}%"></div>
                </div>
                <span class="font-mono text-sky-200 font-bold w-8 text-right shrink-0">${cnt}</span>
              </div>
            `;
          }).join('');
        }
      }

      const apiTable = document.getElementById('adminApiLatencyTable');
      if (apiTable) {
        if (!apiEntries.length) {
          apiTable.innerHTML = `<div class="text-[11px] text-slate-400">Waiting for API or Firebase calls...</div>`;
        } else {
          apiEntries.sort((a, b) => (b[1].count || 0) - (a[1].count || 0));
          apiTable.innerHTML = apiEntries.map(([name, m]) => {
            const avg = m.count > 0 ? Math.round(m.totalMs / m.count) : 0;
            const speedColor = avg <= 300 ? 'text-emerald-300' : avg <= 900 ? 'text-amber-300' : 'text-rose-300';
            return `
              <div class="p-2 rounded-xl bg-white/5 flex items-center justify-between gap-2 text-[11px]">
                <div class="min-w-0">
                  <div class="font-bold text-white truncate">${escapeHtml(name)}</div>
                  <div class="text-[10px] text-slate-400">Max: ${m.maxMs} ms • Slow (&gt;1s): ${m.slowCount || 0}</div>
                </div>
                <div class="text-right font-mono shrink-0">
                  <div class="text-white font-bold">${m.count} calls</div>
                  <div class="text-[10px] ${speedColor}">Avg ${avg}ms • Last ${m.lastMs}ms</div>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      const featBox = document.getElementById('adminTopFeaturesList');
      if (featBox) {
        const feats = Object.entries(st.features || {}).sort((a, b) => b[1] - a[1]);
        if (!feats.length) {
          featBox.innerHTML = `<div class="text-[11px] text-slate-400">Navigate tabs or save profiles/events to populate feature rankings.</div>`;
        } else {
          featBox.innerHTML = feats.slice(0, 10).map(([fname, cnt], idx) => `
            <div class="p-2 rounded-xl bg-white/5 flex items-center justify-between gap-2 text-[11px]">
              <span class="text-white font-semibold truncate"><span class="text-amber-300 font-mono mr-1.5">#${idx + 1}</span>${escapeHtml(fname)}</span>
              <span class="font-mono font-bold text-amber-200 px-2 py-0.5 rounded bg-amber-500/15">${cnt}</span>
            </div>
          `).join('');
        }
      }
    };

    window.publishAdminAnnouncement = async () => {
      if (!isPtAdminUser() || !ptFirebaseDb) return;
      const inp = document.getElementById('adminAnnouncementInput');
      const text = (inp?.value || '').trim();
      if (!text) return;
      const t0 = performance.now();
      try {
        await ptFirebaseDb.ref('config/announcement').set({
          text,
          updatedAt: Date.now(),
          by: window.PT_AUTH_USER.email
        });
        recordPtApiCallMetric('Firebase RTDB Write', performance.now() - t0, true);
        if (inp) inp.value = '';
        alert('Announcement published to /config/announcement.');
      } catch (e) {
        recordPtApiCallMetric('Firebase RTDB Write', performance.now() - t0, false);
        alert('Could not publish announcement (ensure /config/announcement write rule allows admin email): ' + (e.message || e));
      }
    };

    window.importAdminTelemetryJson = async (file) => {
      if (!isPtAdminUser() || !file) return;
      try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);
        const st = loadPtTelemetry();
        if (!st.users) st.users = {};
        if (!st.guests) st.guests = {};
        if (parsed.users && typeof parsed.users === 'object') {
          Object.assign(st.users, parsed.users);
        }
        if (parsed.guests && typeof parsed.guests === 'object') {
          Object.assign(st.guests, parsed.guests);
        }
        if (Array.isArray(parsed.records)) {
          parsed.records.forEach((r, i) => {
            if (r.email || r.uid) {
              const k = r.uid || r.email || ('imp_u_' + i);
              st.users[k] = { ...r, lastSeen: r.lastSeen || new Date().toLocaleString('en-IN') };
            } else {
              const gk = r.guestId || ('imp_g_' + i);
              st.guests[gk] = { guestId: gk, ...r, lastSeen: r.lastSeen || new Date().toLocaleString('en-IN') };
            }
          });
        }
        savePtTelemetry(st);
        renderAdminDashboard();
        alert('User & guest details imported into Admin telemetry.');
      } catch (e) {
        alert('Could not import JSON: ' + (e.message || e));
      }
    };

    window.sendAdminBroadcastNotification = async () => {
      if (!isPtAdminUser() || !ptFirebaseDb) return;
      const inp = document.getElementById('adminPushBroadcastInput');
      const langSel = document.getElementById('adminPushLangSelect');
      const testOnlyChk = document.getElementById('adminPushTestOnly');
      const statusEl = document.getElementById('adminPushBroadcastStatus');
      const text = (inp?.value || '').trim();
      if (!text) return;

      const targetLang = (langSel?.value || '').trim().toLowerCase();
      const testOnly = Boolean(testOnlyChk?.checked);
      const uid = window.PT_AUTH_USER?.uid || '';

      if (!testOnly) {
        const scope = targetLang ? `language "${targetLang}"` : 'ALL subscribed devices';
        if (!window.confirm(`Send push notification to ${scope}?\n\n${text}`)) return;
      }

      const id = 'bcast_' + Date.now();
      const payload = {
        id,
        status: 'pending',
        title: '🪔 PanchTattva Alert',
        body: text,
        createdAt: Date.now(),
        by: window.PT_AUTH_USER.email
      };
      if (targetLang) payload.targetLang = targetLang;
      if (testOnly && uid) payload.testOnlyUid = uid;

      try {
        const bcastRef = ptFirebaseDb.ref(`adminBroadcasts/${id}`);
        try { localStorage.setItem('pt_last_broadcast_seen_v1', id); } catch (_) {}
        await bcastRef.set(payload);
        if (inp) inp.value = '';
        if (statusEl) statusEl.textContent = `Queued ${id} — waiting for Cloud Function...`;

        const onUpdate = (snap) => {
          const val = snap.val();
          if (!val || val.status !== 'sent') return;
          if (statusEl) {
            statusEl.textContent = `Sent: ${val.sent ?? 0}, Failed: ${val.failed ?? 0}, Pruned: ${val.pruned ?? 0}`;
          }
          bcastRef.off('value', onUpdate);
        };
        bcastRef.on('value', onUpdate);
      } catch (e) {
        if (statusEl) statusEl.textContent = `Error: ${e.message || e}`;
        alert('Broadcast error: ' + (e.message || e));
      }
    };

    // Dead /config/pushBroadcast listener removed — broadcasts now flow via /adminBroadcasts/{msgId} Cloud Function.

    window.__ptAdminLiveAgg = window.__ptAdminLiveAgg || {
      usersCount: 0,
      activeToday: 0,
      active7d: 0,
      pushDevices: 0,
      totalEvents: 0,
      totalProfiles: 0,
      broadcastsCount: null,
      exportsCount: null,
      tabCounts: {},
      updatedAt: ''
    };

    function renderAdminMultiUserTotals() {
      const grid = document.getElementById('adminMultiUserGrid');
      const upd = document.getElementById('adminMultiUserUpdated');
      if (!grid) return;
      const a = window.__ptAdminLiveAgg || {};
      const bc = a.broadcastsCount === null || a.broadcastsCount === undefined ? '—' : a.broadcastsCount;
      const ex = a.exportsCount === null || a.exportsCount === undefined ? '—' : a.exportsCount;
      grid.innerHTML = `
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Signed-In Users</div>
          <div class="text-sm font-mono font-bold text-white mt-0.5">${a.usersCount || 0}</div>
        </div>
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Active Today / 7d</div>
          <div class="text-sm font-mono font-bold text-emerald-300 mt-0.5">${a.activeToday || 0} / ${a.active7d || 0}</div>
        </div>
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Push Devices</div>
          <div class="text-sm font-mono font-bold text-sky-300 mt-0.5">${a.pushDevices || 0}</div>
        </div>
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Saved Events</div>
          <div class="text-sm font-mono font-bold text-amber-200 mt-0.5">${a.totalEvents || 0}</div>
        </div>
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Kundali Profiles</div>
          <div class="text-sm font-mono font-bold text-purple-200 mt-0.5">${a.totalProfiles || 0}</div>
        </div>
        <div class="p-2 rounded-xl bg-white/5 border border-white/10">
          <div class="text-[9px] text-slate-400 uppercase">Broadcast / Export</div>
          <div class="text-sm font-mono font-bold text-rose-200 mt-0.5">${bc} / ${ex}</div>
        </div>
      `;
      if (upd && a.updatedAt) upd.textContent = a.updatedAt;
    }

    function recomputeAdminLiveAgg(allUsersObj, telemetryUsersObj) {
      const allUsers = allUsersObj && typeof allUsersObj === 'object' ? allUsersObj : {};
      const tUsers = telemetryUsersObj && typeof telemetryUsersObj === 'object' ? telemetryUsersObj : {};
      const uids = new Set([...Object.keys(allUsers), ...Object.keys(tUsers)]);
      const now = Date.now();
      const startOfToday = new Date(); startOfToday.setHours(0, 0, 0, 0);
      const todayMs = startOfToday.getTime();
      const sevenDaysMs = now - 7 * 86400000;

      let activeToday = 0, active7d = 0, pushDevices = 0, totalEvents = 0, totalProfiles = 0;
      const tabCounts = {};
      const countItems = (val) => Array.isArray(val) ? val.filter(Boolean).length : (val && typeof val === 'object' ? Object.keys(val).length : 0);

      uids.forEach((uid) => {
        const uNode = allUsers[uid] || {};
        const tNode = tUsers[uid] || uNode.telemetry || {};
        const lastTs = Number(tNode.lastSeenTs || 0);
        if (lastTs >= todayMs) activeToday++;
        if (lastTs >= sevenDaysMs) active7d++;

        pushDevices += countItems(uNode.pushTokens);
        totalEvents += countItems(uNode.events || uNode.personalEvents);
        totalProfiles += countItems(uNode.kundaliProfiles);

        if (Array.isArray(tNode.tabHistory)) {
          tNode.tabHistory.forEach((h) => {
            const tid = h && typeof h.tab === 'string' ? h.tab.trim().toLowerCase() : '';
            if (tid) tabCounts[tid] = (tabCounts[tid] || 0) + 1;
          });
        }
      });

      window.__ptAdminLiveAgg = {
        ...window.__ptAdminLiveAgg,
        usersCount: uids.size,
        activeToday,
        active7d,
        pushDevices,
        totalEvents,
        totalProfiles,
        tabCounts,
        updatedAt: 'Live ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      renderAdminMultiUserTotals();
      if (typeof window.renderAdminV2Hub === 'function') window.renderAdminV2Hub();
    }

    function refreshAdminQueueCountsOnce() {
      if (!ptFirebaseDb || !isPtAdminUser()) return;
      const now = Date.now();
      if (window.__ptAdminQueueFetchTs && now - window.__ptAdminQueueFetchTs < 60000) return;
      window.__ptAdminQueueFetchTs = now;
      Promise.all([
        ptFirebaseDb.ref('adminBroadcasts').once('value').catch(() => null),
        ptFirebaseDb.ref('adminEventExports').once('value').catch(() => null)
      ]).then(([bSnap, eSnap]) => {
        const bVal = bSnap && bSnap.val();
        const eVal = eSnap && eSnap.val();
        window.__ptAdminLiveAgg.broadcastsCount = bVal && typeof bVal === 'object' ? Object.keys(bVal).length : 0;
        window.__ptAdminLiveAgg.exportsCount = eVal && typeof eVal === 'object' ? Object.keys(eVal).length : 0;
        renderAdminMultiUserTotals();
      }).catch(() => {});
    }

    (function attachAdminUsersGuestsRender() {
      const origRender = window.renderAdminDashboard;
      window.renderAdminDashboard = function() {
        if (typeof origRender === 'function') origRender();
        if (!isPtAdminUser()) return;
        const st = loadPtTelemetry();
        const usersList = Object.values(st.users || {});
        const guestsList = Object.values(st.guests || {});
        renderAdminMultiUserTotals();
        refreshAdminQueueCountsOnce();

        if (ptFirebaseDb && !window.__ptAdminTelemetryLiveListener) {
          window.__ptAdminTelemetryLiveListener = true;
          window.__ptAdminAllUsersCache = {};
          window.__ptAdminTelUsersCache = {};
          try {
            ptFirebaseDb.ref('telemetry').on('value', (snap) => {
              const remote = snap.val() || {};
              window.__ptAdminTelUsersCache = remote.users || {};
              const curSt = loadPtTelemetry();
              curSt.users = { ...(curSt.users || {}), ...(remote.users || {}) };
              curSt.guests = { ...(curSt.guests || {}), ...(remote.guests || {}) };
              savePtTelemetry(curSt);
              recomputeAdminLiveAgg(window.__ptAdminAllUsersCache, window.__ptAdminTelUsersCache);
              if (!document.getElementById('tab-admin')?.classList.contains('hidden')) {
                window.renderAdminDashboard();
              }
            }, () => {});
            ptFirebaseDb.ref('users').on('value', (snap) => {
              const allUsers = snap.val() || {};
              window.__ptAdminAllUsersCache = allUsers;
              const curSt = loadPtTelemetry();
              if (!curSt.users) curSt.users = {};
              Object.entries(allUsers).forEach(([uid, node]) => {
                if (node && node.telemetry) {
                  curSt.users[uid] = { ...(curSt.users[uid] || {}), ...node.telemetry };
                }
              });
              savePtTelemetry(curSt);
              recomputeAdminLiveAgg(window.__ptAdminAllUsersCache, window.__ptAdminTelUsersCache);
              if (!document.getElementById('tab-admin')?.classList.contains('hidden')) {
                window.renderAdminDashboard();
              }
            }, () => {});
          } catch (e) {}
        }

        const uBox = document.getElementById('adminSignedInUsersList');
        if (uBox) {
          uBox.innerHTML = `<div class="text-[10px] font-bold text-emerald-300">Signed-In Users (${usersList.length})</div>` + (
            usersList.length
              ? usersList.map((u, idxU) => {
                const hist = Array.isArray(u.tabHistory) ? u.tabHistory.slice(-15).reverse() : [];
                return `
                <div onclick="const d=document.getElementById('adminUserHist_${idxU}'); if(d) d.classList.toggle('hidden');" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer space-y-1.5 text-[11px]">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      ${u.photoURL ? `<img src="${escapeHtml(u.photoURL)}" alt="" class="w-6 h-6 rounded-full object-cover shrink-0" />` : `<span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-200 flex items-center justify-center text-[10px] font-bold shrink-0">U</span>`}
                      <div class="min-w-0">
                        <div class="font-bold text-white truncate">${escapeHtml(u.name || u.email || 'User')} <span class="text-[9px] text-sky-300">(Last ${hist.length} tabs)</span></div>
                        <div class="text-[10px] text-slate-400 truncate">${escapeHtml(u.email || '')} • ${escapeHtml(u.device || '')}</div>
                        <div class="text-[10px] text-amber-200 truncate">${escapeHtml(u.lastSeen || '')}</div>
                        ${Array.isArray(u.searches) && u.searches.length ? `<div class="text-[10px] text-sky-300 truncate">🔍 Searches: ${escapeHtml(u.searches.slice(-4).join(' • '))}</div>` : ''}
                      </div>
                    </div>
                    <span class="font-mono text-[10px] text-emerald-300 shrink-0">${u.actions || 1}x</span>
                  </div>
                  <div id="adminUserHist_${idxU}" class="hidden pl-2 border-l border-emerald-400/35 space-y-0.5 text-[10px] text-slate-200">
                    ${hist.length ? hist.map(h => `<div class="flex items-center justify-between gap-2"><span class="truncate">• ${escapeHtml(h.action || h.tab || '')}</span><span class="font-mono text-slate-400 shrink-0">${escapeHtml(h.time || '')}</span></div>`).join('') : '<div class="text-slate-400">No tab history yet.</div>'}
                  </div>
                </div>`;
              }).join('')
              : `<div class="text-[10px] text-slate-400">No signed-in user sessions logged yet.</div>`
          );
        }

        const gBox = document.getElementById('adminGuestUsersList');
        if (gBox) {
          const totalGuestActions = guestsList.reduce((acc, g) => acc + (g.actions || 1), 0);
          gBox.innerHTML = `<div class="text-[10px] font-bold text-sky-300">Guests Used: ${guestsList.length} (${totalGuestActions} actions)</div>` + (
            guestsList.length
              ? guestsList.map((g, idxG) => {
                const gHist = Array.isArray(g.tabHistory) ? g.tabHistory.slice(-15).reverse() : [];
                return `
                <div onclick="const d=document.getElementById('adminGuestHist_${idxG}'); if(d) d.classList.toggle('hidden');" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer space-y-1.5 text-[11px]">
                  <div class="flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="font-bold text-slate-200 truncate">👤 ${escapeHtml(g.guestId || 'Guest')} • ${escapeHtml(g.device || '')} <span class="text-[9px] text-sky-300">(${gHist.length} tabs)</span></div>
                      <div class="text-[10px] text-slate-400 truncate">${escapeHtml(g.lastSeen || '')}</div>
                      ${Array.isArray(g.searches) && g.searches.length ? `<div class="text-[10px] text-sky-300 truncate">🔍 Searches: ${escapeHtml(g.searches.slice(-4).join(' • '))}</div>` : ''}
                    </div>
                    <span class="font-mono text-[10px] text-sky-300 shrink-0">${g.actions || 1}x</span>
                  </div>
                  <div id="adminGuestHist_${idxG}" class="hidden pl-2 border-l border-sky-400/35 space-y-0.5 text-[10px] text-slate-200">
                    ${gHist.length ? gHist.map(h => `<div class="flex items-center justify-between gap-2"><span class="truncate">• ${escapeHtml(h.action || h.tab || '')}</span><span class="font-mono text-slate-400 shrink-0">${escapeHtml(h.time || '')}</span></div>`).join('') : '<div class="text-slate-400">No tab history yet.</div>'}
                  </div>
                </div>`;
              }).join('')
              : `<div class="text-[10px] text-slate-400">No guest sessions recorded yet.</div>`
          );
        }
      };
    })();

    window.clearAdminAnnouncement = async () => {
      if (!isPtAdminUser() || !ptFirebaseDb) return;
      try {
        await ptFirebaseDb.ref('config/announcement').remove();
        alert('Global announcement cleared.');
      } catch (e) {
        alert('Clear error: ' + (e.message || e));
      }
    };

    function listenGlobalAnnouncement() {
      if (!ptFirebaseDb) return;
      try {
        ptFirebaseDb.ref('config/announcement').on('value', (snap) => {
          const val = snap.val();
          const banner = document.getElementById('globalAnnouncementBanner');
          const txtEl = document.getElementById('globalAnnouncementText');
          if (!banner || !txtEl) return;
          if (val && val.text) {
            txtEl.textContent = val.text;
            banner.classList.remove('hidden');
          } else {
            banner.classList.add('hidden');
          }
        }, () => {});
      } catch (e) {}
    }

    // --- 60-SECOND LIVE BROWSER REMINDER WATCHER (BIRTHDAYS, RAHU KALAM & SUBHA) ---
    function runLiveMinuteAlertWatcher() {
      if (!signedInPushEnabled || !window.PT_AUTH_USER) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;

      const now = new Date();
      if (typeof runScheduledSignedInPushCheck === 'function') {
        runScheduledSignedInPushCheck();
      }
      const ymd = getPtTodayKey();
      const curMin = now.getHours() * 60 + now.getMinutes();
      const activeCity = cities[selectedCityIndex] || cities[0];
      const sun = calcSunTimes(now, activeCity.lat, activeCity.lon, activeCity.tz);
      const span = (sun.ss.total - sun.sr.total + 1440) % 1440;
      const part = span / 8;
      const noon = sun.sr.total + span / 2;
      const dow = now.getDay();

      // 1a) Personal Events: After 06:00 PM (1080 mins) on the evening BEFORE the event whenever app is opened/active
      if (curMin >= 1080) {
        const tmrw = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0, 0);
        const tmrwYmd = `${tmrw.getFullYear()}-${String(tmrw.getMonth() + 1).padStart(2, '0')}-${String(tmrw.getDate()).padStart(2, '0')}`;
        const peTomorrow = getPersonalEventsForIsoDate(tmrwYmd);
        peTomorrow.forEach(ev => {
          const eveKey = `pt_alert_pe_eve_${tmrwYmd}_${ev.id}`;
          if (!localStorage.getItem(eveKey)) {
            localStorage.setItem(eveKey, '1');
            const icon = ev.category === 'birthday' ? '🎂' : ev.category === 'anniversary' ? '💍' : '🪔';
            triggerBrowserPushNotification(
              `${icon} Tomorrow's Event Reminder (${tmrwYmd})`,
              `${ev.title} is tomorrow!`,
              eveKey,
              'events'
            );
          }
        });
      }

      // 1b) Personal Events: From 06:00 AM to 12:00 PM (360..720 mins) ON the event day whenever app is opened/active
      if (curMin >= 360 && curMin <= 720) {
        const peToday = getPersonalEventsForIsoDate(ymd);
        peToday.forEach(ev => {
          const dayKey = `pt_alert_pe_day_${ymd}_${ev.id}`;
          if (!localStorage.getItem(dayKey)) {
            localStorage.setItem(dayKey, '1');
            const icon = ev.category === 'birthday' ? '🎂' : ev.category === 'anniversary' ? '💍' : '🪔';
            triggerBrowserPushNotification(
              `${icon} Today's Event (${ymd})`,
              `Today: ${ev.title}`,
              dayKey,
              'events'
            );
          }
        });
      }

      // 2) Rahu Kalam 10-minute advance warning
      const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
      const rahuStartMin = Math.round(sun.sr.total + (rahuSlot - 1) * part);
      const rahuEndMin = Math.round(sun.sr.total + rahuSlot * part);
      if (curMin >= rahuStartMin - 10 && curMin < rahuStartMin) {
        const rKey = `pt_alert_rahu_${ymd}`;
        if (!localStorage.getItem(rKey)) {
          localStorage.setItem(rKey, '1');
          triggerBrowserPushNotification(
            `🚫 Rahu Kalam Starts in ~${rahuStartMin - curMin} mins`,
            `${activeCity.name}: ${formatMin12(rahuStartMin)} – ${formatMin12(rahuEndMin)}`,
            rKey
          );
        }
      }

      // 2b) Rahu Kalam active window alert
      if (s.rahuAlert !== false) {
        const rahuSlot = [8, 2, 7, 5, 6, 4, 3][dow];
        const rahuStartMin = Math.round(sun.sr.total + (rahuSlot - 1) * part);
        const rahuEndMin = Math.round(sun.sr.total + rahuSlot * part);
        if (curMin >= rahuStartMin && curMin <= rahuEndMin) {
          const rActKey = `pt_alert_rahu_act_${ymd}`;
          if (!localStorage.getItem(rActKey)) {
            localStorage.setItem(rActKey, '1');
            triggerBrowserPushNotification(
              `🚫 Rahu Kalam In Progress`,
              `${activeCity.name}: ${formatMin12(rahuStartMin)} – ${formatMin12(rahuEndMin)}`,
              rActKey,
              'panchangam'
            );
          }
        }
      }

      // 3) Subha / Abhijit Muhurtham alert (fires during Abhijit or morning Subha window)
      if (s.abhijitAlert !== false) {
        const abhijitStartMin = Math.round(noon - 24);
        const abhijitEndMin = Math.round(noon + 24);
        const subhaStartMin = Math.round(sun.sr.total + part);
        const subhaEndMin = Math.round(sun.sr.total + part * 2);
        if (curMin >= abhijitStartMin && curMin <= abhijitEndMin) {
          const aKey = `pt_alert_abhijit_${ymd}`;
          if (!localStorage.getItem(aKey)) {
            localStorage.setItem(aKey, '1');
            triggerBrowserPushNotification(
              `✨ Abhijit / Subha Muhurtham Active`,
              `${activeCity.name}: ${formatMin12(abhijitStartMin)} – ${formatMin12(abhijitEndMin)}`,
              aKey,
              'panchangam'
            );
          }
        } else if (curMin >= subhaStartMin && curMin <= subhaEndMin) {
          const sKey = `pt_alert_subha_${ymd}`;
          if (!localStorage.getItem(sKey)) {
            localStorage.setItem(sKey, '1');
            triggerBrowserPushNotification(
              `🌸 Subha Kalam Window Active`,
              `${activeCity.name}: ${formatMin12(subhaStartMin)} – ${formatMin12(subhaEndMin)}`,
              sKey,
              'panchangam'
            );
          }
        }
      }
    }

    syncAdminRoleVisibility();
    listenGlobalAnnouncement();
    if (ptFirebaseAuth) {
      ptFirebaseAuth.onAuthStateChanged(() => {
        syncAdminRoleVisibility();
        if (isPtAdminUser()) renderAdminDashboard();
        runLiveMinuteAlertWatcher();
      });
    }
    setInterval(runLiveMinuteAlertWatcher, 60000);
    setTimeout(runLiveMinuteAlertWatcher, 1200);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        runLiveMinuteAlertWatcher();
      }
    });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (ev) => {
        if (ev.data && (ev.data.type === 'OPEN_TAB' || ev.data.type === 'PT_OPEN_TAB')) {
          const targetTab = (ev.data.tab && typeof VALID_TABS !== 'undefined' && VALID_TABS.includes(ev.data.tab)) ? ev.data.tab : 'panchangam';
          switchTab(targetTab, false, false);
        }
      });
    }


    // =========================================================================
    // APP SETTINGS & PREFERENCES CONTROLLER (#tab-settings)
    // =========================================================================
    const PT_SETTINGS_KEY = 'pt_user_settings_v1';
    function getPtSettings() {
      try {
        const raw = localStorage.getItem(PT_SETTINGS_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { rahuAlert: true, abhijitAlert: true, quietHours: true, liteMode: false };
    }

    function savePtSettings(obj) {
      try { localStorage.setItem(PT_SETTINGS_KEY, JSON.stringify(obj)); } catch (e) {}
    }

    window.togglePtSettingFlag = (flagKey, defaultVal = true) => {
      const s = getPtSettings();
      const cur = typeof s[flagKey] === 'boolean' ? s[flagKey] : defaultVal;
      s[flagKey] = !cur;
      savePtSettings(s);
    };

    window.setDailyNotificationsChoice = async (choice) => {
      const wantYes = choice === 'yes';
      try {
        localStorage.setItem('pt_daily_notif_choice_v1', wantYes ? 'yes' : 'no');
        localStorage.setItem('pt_signed_in_push_v1', wantYes ? '1' : '0');
      } catch (e) {}
      signedInPushEnabled = wantYes;
      if (wantYes && 'Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      syncUserNodeToFirebase('pushAlertsEnabled', wantYes);
      updatePushAlertsBadge();
      if (typeof syncSettingsUi === 'function') syncSettingsUi();
    };

    window.syncSettingsUi = () => {
      const s = getPtSettings();
      const ayEl = document.getElementById('settingsAyanamsha');
      const msEl = document.getElementById('settingsMasam');
      const smEl = document.getElementById('settingsSampradaya');
      if (ayEl) ayEl.value = currentAyanamshaMode;
      if (msEl) msEl.value = currentMasamMode;
      if (smEl) smEl.value = currentSampradayaMode;
      if (typeof renderPanchangMethodBriefs === 'function') renderPanchangMethodBriefs();

      const b24 = document.getElementById('settings24hBtn');
      if (b24) b24.textContent = use24HourClock ? '24h' : '12h';
      const bEld = document.getElementById('settingsElderBtn');
      if (bEld) bEld.textContent = isElderMode ? 'ON' : 'OFF';
      const dailyChoice = localStorage.getItem('pt_daily_notif_choice_v1') || (signedInPushEnabled ? 'yes' : 'no');
      const yesBtn = document.getElementById('dailyNotifYesBtn');
      const noBtn = document.getElementById('dailyNotifNoBtn');
      if (yesBtn) {
        yesBtn.className = dailyChoice === 'yes'
          ? 'px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-bold'
          : 'px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-[11px] font-bold text-slate-300';
      }
      if (noBtn) {
        noBtn.className = dailyChoice === 'no'
          ? 'px-2.5 py-1 rounded-lg bg-rose-500 text-white text-[11px] font-bold'
          : 'px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-[11px] font-bold text-slate-300';
      }
      const bPush = document.getElementById('settingsPushBtn');
      if (bPush) bPush.textContent = signedInPushEnabled ? 'ON' : 'OFF';
      const bRahu = document.getElementById('settingsRahuAlertBtn');
      if (bRahu) bRahu.textContent = (s.rahuAlert !== false) ? 'ON' : 'OFF';
      const bAbh = document.getElementById('settingsAbhijitAlertBtn');
      if (bAbh) bAbh.textContent = (s.abhijitAlert !== false) ? 'ON' : 'OFF';
      const bQuiet = document.getElementById('settingsQuietHoursBtn');
      if (bQuiet) bQuiet.textContent = (s.quietHours !== false) ? 'ON' : 'OFF';
      const bLite = document.getElementById('settingsLiteModeBtn');
      if (bLite) bLite.textContent = s.liteMode ? 'ON' : 'OFF';
    };

    window.exportPersonalBackupJson = () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        account: window.PT_AUTH_USER ? window.PT_AUTH_USER.email : 'guest',
        kundaliProfiles: getSavedJyProfiles(),
        personalEvents: getSavedPersonalEvents(),
        yatraStops: yatraStopIds
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `panchtattva-backup-${getPtTodayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    };

    window.clearCachedApiData = () => {
      try {
        Object.keys(cityTempCache).forEach(k => delete cityTempCache[k]);
        __ptPanchMemo.clear();
        localStorage.removeItem('panchtattva_temples_meta_v1');
      } catch (e) {}
      alert('Weather, Panchangam memo & route caches cleared.');
    };


    const PT_APP_VERSION_LABEL = 'v1.3.27';
    function syncMenuVersionBadge() {
      try {
        document.querySelectorAll('[data-pt-version]').forEach(el => {
          el.textContent = PT_APP_VERSION_LABEL;
        });
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          const val = node.nodeValue || '';
          if (/^v?1\.\d+\.\d+(?:-\w+)?$/.test(val.trim())) {
            node.nodeValue = PT_APP_VERSION_LABEL;
          }
        }
      } catch (e) {}
    }
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', syncMenuVersionBadge);
    } else {
      syncMenuVersionBadge();
    }
    setTimeout(syncMenuVersionBadge, 150);


    const PT_CHANGELOG_BY_VERSION = {
      'v1.3.27': [
        'Synced menu and update-modal version badges to v1.3.27',
        'Added updateViaCache: none and controllerchange auto-reload for SW updates',
        'Added cloud-scheduled Morning Panchangam Card push notifications'
      ],
      'v1.3.17': [
        'Added first-tap auto-subscribe for Web Push notifications while keeping the Enable Background Alerts button',
        'Silently refreshes/syncs push subscription on app open when permission is already granted'
      ],
      'v1.3.16': [
        'Added visible Enable Background Alerts button and live status indicator'
      ],
      'v1.3.15': [
        'Added VAPID public key and Web Push subscription registration under users/{uid}/pushTokens',
        'Added Service Worker push and notificationclick handlers for sleeping-device alerts'
      ],
      'v1.3.14': [
        'Stopped Clock day blinking by guarding Telugu MutationObserver against clock/tick loops',
        'Localized select dropdown options and Admin tab placeholders across EN/TE/HI'
      ],
      'v1.3.13': [
        'Localized Upcoming Events countdown, age, turning, and anniversary badges (EN/TE/HI)',
        'Localized Personal Calendar empty-day message and Update Modal chrome'
      ],
      'v1.3.12': [
        'Restricted "Born in <masam>" phrasing to birthdays only and capitalized it',
        'Kept marriage anniversary labels free of "Born in" phrasing'
      ],
      'v1.3.11': [
        'Fixed ordinal suffixes on anniversaries (3rd Anniversary instead of 3th)',
        'Updated event Janma Rashi subtitle to show "born in <masam>"'
      ],
      'v1.3.10': [
        'Version-mapped update popup notes so each release displays accurate release notes',
        'Tightened Service Worker update banner triggers to only lock when a waiting update exists',
        'Cleared stale changelog bullets inside the update modal unconditionally'
      ],
      'v1.3.9': [
        'Restored verified pre-split PanchTattva runtime with admin guard on grantham sync',
        'Cleaned up leftover split modules after Phase 3 rollback'
      ],
      'v1.3.2': [
        'Full Jan–Dec 2027 Venkatrama & Co Panchangam dates mapped into js/app.js',
        'Selected date shown on Clock & Panchangam headers; menu version synced to v1.3.2',
        'Corrected waxing vs. waning Moon SVG shading, filtered misplaced Ganagapur entry, and removed Pilgrim Modes of Transport to Temple',
        'Dynamic GPS nearest railway station lookup for any location (including Bolarum & Toopran) with nearest major railhead fallback for ConfirmTkt'
      ]
    };
    const PT_LATEST_CHANGELOG = PT_CHANGELOG_BY_VERSION[PT_APP_VERSION_LABEL] || PT_CHANGELOG_BY_VERSION['v1.3.9'];

    function resolveChangelogForVersion(ver) {
      const clean = String(ver || PT_APP_VERSION_LABEL || '').replace(/^panchtattva-/, '');
      if (PT_CHANGELOG_BY_VERSION[clean]) return { version: clean, notes: PT_CHANGELOG_BY_VERSION[clean] };
      const matchKey = Object.keys(PT_CHANGELOG_BY_VERSION).find(k => clean.includes(k));
      if (matchKey) return { version: matchKey, notes: PT_CHANGELOG_BY_VERSION[matchKey] };
      return {
        version: clean || PT_APP_VERSION_LABEL,
        notes: PT_LATEST_CHANGELOG
      };
    }

    function syncUpdateChangelogModal(versionOverride) {
      try {
        const { version, notes } = resolveChangelogForVersion(versionOverride);
        const badge = document.getElementById('swUpdateVersionBadge');
        if (badge) badge.textContent = version;
        const swTitle = document.getElementById('swUpdateTitle');
        const swDesc = document.getElementById('swUpdateDesc');
        const swBtn = document.getElementById('swUpdateActionBtn');
        if (swTitle) {
          swTitle.textContent = currentLang === 'te' ? 'కొత్త అప్‌డేట్ అందుబాటులో ఉంది' : (currentLang === 'hi' ? 'नया अपडेट उपलब्ध है' : 'A New Update Is Available');
        }
        if (swDesc && !_swUpdateApplying) {
          swDesc.textContent = currentLang === 'te'
            ? 'కొత్త ఫీచర్లు మరియు బగ్ ఫిక్స్‌ల కోసం దయచేసి ముందుగా యాప్‌ను అప్‌డేట్ చేయండి.'
            : (currentLang === 'hi'
              ? 'नए फीचर्स और बग फिक्स के लिए कृपया पहले ऐप अपडेट करें।'
              : 'A new update is available. Ensure to update to use more features and bug fixes. Please update first to continue into PanchTattva.');
        }
        if (swBtn && !_swUpdateApplying) {
          swBtn.textContent = currentLang === 'te' ? '🔄 ఇప్పుడే అప్‌డేట్ చేసి ప్రవేశించండి' : (currentLang === 'hi' ? '🔄 अभी अपडेट करें और आगे बढ़ें' : '🔄 Update Now & Enter App');
        }

        const stalePhrases = [
          'Temple search & accuracy improvements',
          'Smoother scrolling & UI bug fixes',
          'Full Jan–Dec 2027 Venkatrama & Co Panchangam dates mapped into js/app.js'
        ];
        const leaves = Array.from(document.querySelectorAll('li, p, div, span')).filter(el => el.children.length === 0);
        const matchedStale = leaves.filter(el => stalePhrases.some(sp => (el.textContent || '').includes(sp)));
        if (matchedStale.length > 0) {
          const first = matchedStale[0];
          const container = first.parentElement;
          if (container && !container.dataset.ptChangelogSynced) {
            container.dataset.ptChangelogSynced = version;
            matchedStale.slice(1).forEach(extra => extra.remove());
            first.innerHTML = notes.map(item => `• ${item}`).join('<br>');
          }
        }
        ['swUpdateChangelog', 'ptUpdateChangelog'].forEach(id => {
          const box = document.getElementById(id);
          if (box) {
            box.innerHTML = notes.map(item => `<li>${item}</li>`).join('');
          }
        });
      } catch (e) {}
    }

    // 2. Guard against misplaced Ganagapur / Kalaburagi record tagged as Maharashtra in temple listings/details
    function isMisplacedKarnatakaGanagapurInMh(t, selectedStateVal) {
      if (!t) return false;
      const st = String(t.state || '').trim().toLowerCase();
      const name = String(t.name || '').toLowerCase();
      const dist = String(t.district || '').toLowerCase();
      const mandal = String(t.mandal || '').toLowerCase();
      const isGanagapur = name.includes('ganagapur') || dist.includes('kalaburagi') || mandal.includes('kalaburagi');
      if (!isGanagapur) return false;
      if (selectedStateVal && String(selectedStateVal).toLowerCase() === 'maharashtra') return true;
      return st === 'maharashtra';
    }

    (function patchTempleFilterAndModal() {
      if (typeof window.renderTemples === 'function') {
        const prevRenderTemples = window.renderTemples;
        window.renderTemples = function(...args) {
          const stSel = document.getElementById('stateFilter')?.value || '';
          if (Array.isArray(BASE_TEMPLES)) {
            BASE_TEMPLES = BASE_TEMPLES.filter(t => !isMisplacedKarnatakaGanagapurInMh(t, stSel));
          }
          return prevRenderTemples.apply(this, args);
        };
      }
      const origLock = window.lockAppBehindUpdatePopup;
      if (typeof lockAppBehindUpdatePopup === 'function') {
        const baseLock = lockAppBehindUpdatePopup;
        lockAppBehindUpdatePopup = function(...a) {
          syncUpdateChangelogModal();
          return baseLock.apply(this, a);
        };
      }
      if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', syncUpdateChangelogModal);
      } else {
        syncUpdateChangelogModal();
      }
      setTimeout(syncUpdateChangelogModal, 120);
      setTimeout(syncUpdateChangelogModal, 600);
    })();


    const PT_BUCKET_TE_MAP = {
      'Needs (Bills & Groceries)': 'అవసరాలు (బిల్లులు & సరుకులు)',
      'Wants (Dining & Travel)': 'కోరికలు (భోజనం & ప్రయాణం)',
      'Mobility / Fuel': 'వాహనం / ఇంధనం',
      'Medical & Family': 'వైద్యం & కుటుంబం',
      'Other Expense': 'ఇతర ఖర్చు',
      'Salary': 'జీతం',
      'Freelance / Consulting': 'ఫ్రీలాన్స్ / కన్సల్టింగ్',
      'Interest & Dividends': 'వడ్డీ & డివిడెండ్లు',
      'Refund / Cashback': 'రీఫండ్ / క్యాష్‌బ్యాక్',
      'Other Income': 'ఇతర ఆదాయం',
      'SIP / Mutual Funds': 'SIP / మ్యూచువల్ ఫండ్స్',
      'Gold / Silver ETF': 'బంగారం / వెండి ETF',
      'PPF / EPF': 'PPF / EPF',
      'Equities / Stocks': 'షేర్లు / స్టాక్స్',
      'Shopping & Online': 'షాపింగ్ & ఆన్‌లైన్',
      'Dining & Food': 'భోజనం & ఆహారం',
      'Bills & Utilities': 'బిల్లులు & యుటిలిటీలు',
      'Travel & Fuel': 'ప్రయాణం & ఇంధనం',
      'EMI / Card Fee': 'EMI / కార్డ్ ఫీజు',
      'Card Bill Payment (Bank→CC)': 'కార్డ్ బిల్లు చెల్లింపు (బ్యాంక్→CC)',
      'Other Card Spend': 'ఇతర కార్డ్ ఖర్చు',
      'Debt Given (Outflow)': 'ఇచ్చిన అప్పు (వ్యయం)',
      'Debt Recovered (Inflow)': 'వసూలైన అప్పు (ఆదాయం)',
      'Debt / EMI Paid (Outflow)': 'చెల్లించిన అప్పు / EMI',
      'Payable (Pending)': 'చెల్లించాల్సింది (పెండింగ్)'
    };

    const PT_SELECT_OPTION_LABELS = {
      te: {
        'sampradayaSelect': { 'Smarta (Advaita)': 'స్మార్త (అద్వైతం)', 'Sri Vaishnava': 'శ్రీ వైష్ణవం' },
        'masamModeSelect': { 'Amanta (TS/AP)': 'అమాంత (తెలంగాణ/ఏపీ)', 'Purnimanta (North)': 'పూర్ణిమాంత (ఉత్తర)' },
        'ayanamshaModeSelect': { 'Lahiri (Drik)': 'లాహిరి (దృక్)', 'Surya Siddhanta': 'సూర్య సిద్ధాంతం' },
        'settingsAyanamsha': { 'Lahiri (Drik)': 'లాహిరి (దృక్)', 'Surya Siddhanta': 'సూర్య సిద్ధాంతం' },
        'settingsMasam': { 'Amanta (TS/AP)': 'అమాంత (తెలంగాణ/ఏపీ)', 'Purnimanta': 'పూర్ణిమాంత' },
        'settingsSampradaya': { 'Smarta': 'స్మార్త', 'Sri Vaishnava': 'శ్రీ వైష్ణవం' },
        'peCategoryInput': {
          '🎂 Birthday (Annual)': '🎂 పుట్టినరోజు (వార్షికం)',
          '💍 Anniversary (Annual)': '💍 వివాహ వార్షికోత్సవం (వార్షికం)',
          '🪔 Vratam / Puja': '🪔 వ్రతం / పూజ',
          '🔔 Personal Reminder': '🔔 వ్యక్తిగత రిమైండర్',
          '🪔 Personal Vratam / Puja': '🪔 వ్యక్తిగత వ్రతం / పూజ',
          '📌 Custom Event': '📌 ప్రత్యేక కార్యక్రమం'
        },
        'terminalSelect': {
          '🚆 All 4 Hyd Terminals': '🚆 హైదరాబాద్ 4 టెర్మినల్స్',
          'Secunderabad Jn (SC)': 'సికింద్రాబాద్ జంక్షన్ (SC)',
          'Hyderabad Deccan (HYB)': 'హైదరాబాద్ దక్కన్ (HYB)',
          'Kacheguda (KCG)': 'కాచిగూడ (KCG)',
          'Charlapalli Terminal (CHZ)': 'చర్లపల్లి టెర్మినల్ (CHZ)'
        },
        'stateFilter': { '🗺️ All States': '🗺️ అన్ని రాష్ట్రాలు' },
        'districtFilter': { '🏛️ All Districts': '🏛️ అన్ని జిల్లాలు' },
        'mandalFilter': { '🌿 All Mandals': '🌿 అన్ని మండలాలు' },
        'adminPushLangSelect': {
          'All languages': 'అన్ని భాషలు',
          'English (en)': 'ఇంగ్లీష్ (en)',
          'Telugu (te)': 'తెలుగు (te)',
          'Hindi (hi)': 'హిందీ (hi)'
        },
        'adminExportTargetUser': { 'Select signed-in user...': 'సైన్ ఇన్ అయిన వినియోగదారుని ఎంచుకోండి...' },
        'moneyTxType': {
          'Expense': 'ఖర్చు',
          'Credit Card': 'క్రెడిట్ కార్డ్',
          'Income': 'ఆదాయం',
          'Investment (SIP/ETF/PPF)': 'పెట్టుబడి (SIP/ETF/PPF)',
          'Debt Settlement': 'అప్పు పరిష్కారం'
        },
        'moneyTxBucket': PT_BUCKET_TE_MAP,
        'editTxBucket': PT_BUCKET_TE_MAP,
        'moneyTxAccount': {
          '🏦 Bank Account / UPI': '🏦 బ్యాంక్ ఖాతా / UPI',
          '💵 Physical Cash': '💵 నగదు'
        },
        'debtKind': {
          'I Gave Debt (To Receive)': 'నేను ఇచ్చిన అప్పు (రావాల్సినవి)',
          'I Need to Pay (Payable)': 'నేను చెల్లించాల్సిన అప్పు'
        },
        'debtAccount': {
          '🏦 Bank / UPI': '🏦 బ్యాంక్ / UPI',
          '💵 Physical Cash': '💵 నగదు'
        },
        'fuelAccount': {
          'Bank/UPI': 'బ్యాంక్/UPI',
          'Cash': 'నగదు'
        },
        'fuelCompanySelect': { 'Select Company': 'కంపెనీ ఎంచుకోండి' },
        'fuelModelSelect': { 'Select Model': 'మోడల్ ఎంచుకోండి' },
        'moneyListTypeFilter': {
          'All Types': 'అన్ని రకాలు',
          'Income': 'ఆదాయం',
          'Expense': 'ఖర్చు',
          'Credit Card': 'క్రెడిట్ కార్డ్',
          'Investment': 'పెట్టుబడి',
          'Debt': 'అప్పు'
        },
        'editTxType': {
          'Expense': 'ఖర్చు',
          'Credit Card': 'క్రెడిట్ కార్డ్',
          'Income': 'ఆదాయం',
          'Investment': 'పెట్టుబడి',
          'Debt': 'అప్పు'
        },
        'editTxAccount': {
          '🏦 Bank / UPI': '🏦 బ్యాంక్ / UPI',
          '💵 Physical Cash': '💵 నగదు',
          '💳 Credit Card': '💳 క్రెడిట్ కార్డ్'
        },
        'editFuelAccount': {
          '🏦 Bank / UPI': '🏦 బ్యాంక్ / UPI',
          '💵 Physical Cash': '💵 నగదు'
        }
      },
      hi: {
        'sampradayaSelect': { 'Smarta (Advaita)': 'स्मार्त (अद्वैत)', 'Sri Vaishnava': 'श्री वैष्णव' },
        'masamModeSelect': { 'Amanta (TS/AP)': 'अमांत (तेलंगाना/आंध्र)', 'Purnimanta (North)': 'पूर्णिमांत (उत्तर)' },
        'ayanamshaModeSelect': { 'Lahiri (Drik)': 'लाहिरि (दृक)', 'Surya Siddhanta': 'सूर्य सिद्धांत' },
        'peCategoryInput': {
          '🎂 Birthday (Annual)': '🎂 जन्मदिन (वार्षिक)',
          '💍 Anniversary (Annual)': '💍 वर्षगांठ (वार्षिक)',
          '🪔 Vratam / Puja': '🪔 व्रत / पूजा',
          '🔔 Personal Reminder': '🔔 व्यक्तिगत रिमाइंडर'
        }
      }
    };

    function localizeSelectsAndAdminTab() {
      const lang = (typeof currentLang === 'string' && currentLang) ? currentLang : 'en';
      const prevPaused = (typeof ptObserverPaused !== 'undefined') ? ptObserverPaused : false;
      if (typeof ptObserverPaused !== 'undefined') ptObserverPaused = true;
      try {
        const dict = PT_SELECT_OPTION_LABELS[lang] || {};
        // Restore or translate all selects covered by PT_SELECT_OPTION_LABELS
        const allIds = new Set([
          ...Object.keys(PT_SELECT_OPTION_LABELS.te || {}),
          ...Object.keys(PT_SELECT_OPTION_LABELS.hi || {})
        ]);
        allIds.forEach((selectId) => {
          const sel = document.getElementById(selectId);
          if (!sel) return;
          const map = dict[selectId] || {};
          Array.from(sel.options || []).forEach((opt) => {
            if (!opt.dataset.ptEnOpt) {
              opt.dataset.ptEnOpt = opt.dataset.ptOrigText || opt.textContent;
            }
            const orig = opt.dataset.ptEnOpt;
            if (lang === 'en') {
              opt.textContent = orig;
              delete opt.dataset.ptCuratedLang;
            } else if (map[orig]) {
              opt.textContent = map[orig];
              opt.dataset.ptCuratedLang = lang;
            }
          });
        });
        const adminTab = document.getElementById('tab-admin');
        if (adminTab) {
          const pushInput = document.getElementById('adminPushBroadcastInput');
          const annInput = document.getElementById('adminAnnouncementInput');
          if (pushInput) {
            if (!pushInput.dataset.ptOrigPh) pushInput.dataset.ptOrigPh = pushInput.placeholder || '';
            pushInput.placeholder = lang === 'te'
              ? 'అందరికీ పుష్ బ్రాడ్‌కాస్ట్ సందేశం...'
              : (lang === 'hi' ? 'सभी के लिए पुश ब्रॉडकास्ट संदेश...' : pushInput.dataset.ptOrigPh);
          }
          if (annInput) {
            if (!annInput.dataset.ptOrigPh) annInput.dataset.ptOrigPh = annInput.placeholder || '';
            annInput.placeholder = lang === 'te'
              ? 'పండుగ లేదా యాప్ అప్‌డేట్ బ్యానర్...'
              : (lang === 'hi' ? 'त्योहार या ऐप अपडेट बैनर...' : annInput.dataset.ptOrigPh);
          }
        }
      } catch (e) {}
      if (typeof ptObserverPaused !== 'undefined') {
        setTimeout(() => { ptObserverPaused = prevPaused; }, 80);
      }
    }
    window.localizeSelectsAndAdminTab = localizeSelectsAndAdminTab;

    (function hookFullLocalizationSweep() {
      const origSetLang = window.setLanguage;
      if (typeof origSetLang === 'function') {
        window.setLanguage = function(...args) {
          const res = origSetLang.apply(this, args);
          setTimeout(() => {
            localizeSelectsAndAdminTab();
            if (typeof syncUpdateChangelogModal === 'function') syncUpdateChangelogModal();
          }, 60);
          return res;
        };
      }
      if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => setTimeout(localizeSelectsAndAdminTab, 120));
      } else {
        setTimeout(localizeSelectsAndAdminTab, 120);
      }
    })();


    const PT_FCM_VAPID_PUBLIC_KEY = 'BMUFxTPPCYS_H5csrknpmW40myo0cshIlZ74TziGaWs7BYs8hxNzhuplkNdK9gC8pBP2utEz7Z9q9CkLADTOYNU';

    function ptUrlBase64ToUint8Array(base64String) {
      const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
      const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
      const rawData = atob(base64);
      return Uint8Array.from([...rawData].map((ch) => ch.charCodeAt(0)));
    }

    async function ptRegisterWebPushSubscription(uid) {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
        return { ok: false, reason: 'unsupported' };
      }
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        return { ok: false, reason: permission };
      }
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: ptUrlBase64ToUint8Array(PT_FCM_VAPID_PUBLIC_KEY)
        });
      }
      const subJson = sub.toJSON ? sub.toJSON() : {};
      const tokenId = btoa(sub.endpoint || String(Date.now())).replace(/[^a-zA-Z0-9]/g, '').slice(-24) || 'default';
      const activeUid = uid || (window.firebase && firebase.auth && firebase.auth().currentUser && firebase.auth().currentUser.uid) || 'guest';
      if (window.firebase && firebase.database && activeUid !== 'guest') {
        await firebase.database().ref(`users/${activeUid}/pushTokens/${tokenId}`).set({
          token: sub.endpoint,
          subscription: subJson,
          lang: (typeof currentLang === 'string' && currentLang) ? currentLang : 'en',
          tz: 'Asia/Kolkata',
          updatedAt: Date.now()
        });
      }
      ptSyncPanchangCacheToRtdb(activeUid, true).catch(() => {});
      return { ok: true, endpoint: sub.endpoint, tokenId };
    }

    window.ptRegisterWebPushSubscription = ptRegisterWebPushSubscription;

    function ptCleanCalcVal(v) {
      if (!v || typeof v !== "string") return "";
      const s = v.replace(/\([^)]*\)/g, "").replace(/Day Star:.*$/i, "").replace(/(?:->|→|•)+\s*$/g, "").replace(/\s+/g, " ").trim();
      if (!s || /^[-–—]+$/.test(s) || /^(Nectar Window|Avoid New Starts)$/i.test(s)) return "";
      return s;
    }

    async function ptSyncPanchangCacheToRtdb(uid, force = false) {
      try {
        const activeUid = uid || (window.firebase && firebase.auth && firebase.auth().currentUser && firebase.auth().currentUser.uid);
        if (!activeUid || activeUid === "guest" || !window.firebase || !firebase.database) return;
        const activeCity = (typeof cities !== "undefined" && cities[selectedCityIndex]) || (typeof cities !== "undefined" && cities[0]) || { name: "Hyderabad", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata" };
        const cityKey = String(activeCity.name || "hyderabad").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "hyderabad";
        const now = new Date();
        const todayIso = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
        const throttleKey = `pt_panchang_sync_${activeUid}_${cityKey}_${todayIso}`;
        const lastSync = Number(localStorage.getItem(throttleKey) || 0);
        if (!force && Date.now() - lastSync < 6 * 60 * 60 * 1000) return;

const cacheMap = {};
    for (let i = 0; i < 14; i++) {
      const d = new Date(now.getTime() + i * 86400000);
      const key = d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const p = typeof getPanchangam === "function"
     ? getPanchangam(d, activeCity.tz || "Asia/Kolkata")
     : null;
      const sun = typeof calcSunTimes === "function"
        ? calcSunTimes(d, activeCity.lat, activeCity.lon, activeCity.tz || "Asia/Kolkata")
        : null;
      const win = typeof getRecommendedTimeWindows === "function"
        ? getRecommendedTimeWindows(d, activeCity)
        : null;
      const rawAmr = (sun && typeof calcAmruthaGadiyalu === "function")
        ? calcAmruthaGadiyalu(d, sun.sr.total, sun.ss.total)
        : "";
      const amrText = typeof rawAmr === "string"
        ? rawAmr
        : (rawAmr && (rawAmr.text || rawAmr.label || rawAmr.range)) || "";
      const mList = (sun && typeof calcMuhurthams === "function")
        ? (calcMuhurthams(d, sun.sr.total, sun.ss.total) || [])
        : [];

      const durmEntry = Array.isArray(mList)
        ? mList.find((m) => m && /durmuhur/i.test(String(m.name || m.label || m.type || ""))) || mList[3]
        : null;
      const yamaEntry = Array.isArray(mList)
        ? mList.find((m) => m && /yama/i.test(String(m.name || m.label || m.type || ""))) || mList[4]
        : null;

      const entry = { cityKey, updatedAt: Date.now() };
      const setIfClean = (k, val) => {
        const clean = ptCleanCalcVal(val);
        if (clean) entry[k] = clean;
      };

      setIfClean("tithi", p && (p.tithiFormatted || (p.paksha && p.tithi ? `${p.paksha} ${p.tithi}` : p.tithi)));
      setIfClean("nakshatra", p && (p.nakshatraName || p.nakshatra));
      const _rawPad = p && (p.padam ?? p.pada ?? p.nakPada);
      setIfClean("padam", _rawPad !== undefined && _rawPad !== null && _rawPad !== "" ? (/pada|padam/i.test(String(_rawPad)) ? String(_rawPad) : `Pada ${_rawPad}`) : "");
      setIfClean("amrit", amrText);
      setIfClean("durmuhurta", durmEntry && (durmEntry.time || durmEntry.range || durmEntry.text));
      setIfClean("yama", (yamaEntry && (yamaEntry.time || yamaEntry.range)) || (win && win.yamaStr));
      setIfClean("rahu", win && win.rahuStr);
      setIfClean("abhijit", win && win.abhijitStr);
      setIfClean("sun", sun && sun.sr && sun.ss ? `${sun.sr.str12} – ${sun.ss.str12}` : "");

      cacheMap[key] = entry;
    }

    await firebase.database().ref(`users/${activeUid}/panchangCache`).update(cacheMap);
    if (cacheMap[todayIso]) {
      try {
        await firebase.database().ref(`sharedPanchang/${cityKey}/${todayIso}`).set(cacheMap[todayIso]);
      } catch (sharedErr) {
        console.warn("sharedPanchang sync failed:", sharedErr && sharedErr.message ? sharedErr.message : sharedErr);
      }
    }
    localStorage.setItem(throttleKey, String(Date.now()));
  } catch (err) {
    console.warn("ptSyncPanchangCacheToRtdb skipped:", err && err.message ? err.message : err);
  }
    }
    window.ptSyncPanchangCacheToRtdb = ptSyncPanchangCacheToRtdb;


    if (navigator.serviceWorker && navigator.serviceWorker.addEventListener) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        const msg = event.data;
        if (msg && (msg.type === 'PT_OPEN_TAB' || msg.type === 'OPEN_TAB') && typeof window.switchTab === 'function') {
          const targetTab = (msg.tab && typeof VALID_TABS !== 'undefined' && VALID_TABS.includes(msg.tab)) ? msg.tab : 'panchangam';
          window.switchTab(targetTab, false, false);
        }
      });
    }


    window.ptHandleEnablePushClick = async function() {
      const statusEl = document.getElementById('ptPushStatusText');
      const btn = document.getElementById('ptEnablePushBtn');
      if (btn) btn.disabled = true;
      if (statusEl) statusEl.textContent = 'Requesting notification permission...';
      try {
        const res = await window.ptRegisterWebPushSubscription();
        if (res && res.ok) {
          if (statusEl) statusEl.textContent = '✅ Background alerts enabled and saved.';
        } else {
          if (statusEl) statusEl.textContent = '⚠️ Not enabled: ' + ((res && res.reason) || 'unknown');
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = '❌ Error: ' + (err && err.message ? err.message : String(err));
      } finally {
        if (btn) btn.disabled = false;
      }
    };


    (function initPtAutoWebPush() {
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return;

      let _ptAutoPushAttempted = false;

      function updateStatusIfPresent(text) {
        const statusEl = document.getElementById('ptPushStatusText');
        if (statusEl) statusEl.textContent = text;
      }

      async function silentSyncIfGranted() {
        if (Notification.permission !== 'granted') return;
        try {
          if (typeof window.ptRegisterWebPushSubscription === 'function') {
            const res = await window.ptRegisterWebPushSubscription();
            if (res && res.ok) {
              updateStatusIfPresent('✅ Background alerts enabled and synced.');
            }
          }
        } catch (e) {}
      }

      async function handleFirstTapAutoSubscribe() {
        if (_ptAutoPushAttempted) return;
        _ptAutoPushAttempted = true;
        document.removeEventListener('click', handleFirstTapAutoSubscribe, true);
        document.removeEventListener('touchend', handleFirstTapAutoSubscribe, true);

        if (Notification.permission === 'granted') {
          await silentSyncIfGranted();
          return;
        }
        if (Notification.permission === 'denied') {
          return;
        }
        try {
          if (typeof window.ptRegisterWebPushSubscription === 'function') {
            const res = await window.ptRegisterWebPushSubscription();
            if (res && res.ok) {
              updateStatusIfPresent('✅ Background alerts enabled and saved.');
            }
          }
        } catch (e) {}
      }

      if (Notification.permission === 'granted') {
        if (document.readyState === 'loading') {
          window.addEventListener('DOMContentLoaded', () => setTimeout(silentSyncIfGranted, 1500));
        } else {
          setTimeout(silentSyncIfGranted, 1500);
        }
      } else if (Notification.permission === 'default') {
        document.addEventListener('click', handleFirstTapAutoSubscribe, { capture: true, once: true });
        document.addEventListener('touchend', handleFirstTapAutoSubscribe, { capture: true, once: true });
      }
    })();


/* ===== Open-Meteo Environment, Elevation, Air Quality & 7-Day Forecast Hub (v1.3.49) ===== */
(() => {
  const PT_ENV_CACHE_KEY = 'panchtattva_openmeteo_env_cache_v4';
  const PT_ENV_ELEV_KEY = 'panchtattva_openmeteo_elev_cache_v1';
  const PT_ENV_COOLDOWN_KEY = 'panchtattva_openmeteo_429_until';
  const PT_ENV_TTL_MS = 30 * 60 * 1000; // 30m cache to respect free-tier limits
  const PT_ENV_COOLDOWN_MS = 5 * 60 * 1000; // 5m pause on HTTP 429
  const PT_ENV_TIMEOUT_MS = 10000;

  // Pre-seeded elevations (meters) so key Clock cities never show blank during HTTP 429
  const PT_KNOWN_ELEVATIONS = {
    '17.52,78.52': 593, // Bolarum / Secunderabad
    '17.51,78.51': 593,
    '17.39,78.49': 505, // Hyderabad
    '-33.87,151.21': 19, // Sydney
    '13.08,80.27': 6,    // Chennai
    '12.97,77.59': 920,  // Bengaluru
    '19.08,72.88': 14,   // Mumbai
    '28.61,77.21': 216,  // New Delhi
    '17.69,83.22': 45,   // Visakhapatnam
    '13.63,79.42': 162,  // Tirupati
    '16.51,80.65': 19,   // Vijayawada
    '51.51,-0.13': 11,   // London
    '40.71,-74.01': 10,  // New York
    '25.20,55.27': 5,    // Dubai
    '1.35,103.82': 15,   // Singapore
    '35.68,139.65': 40   // Tokyo
  };

  let __ptEnvReqId = 0;
  let __ptEnvLastKey = '';
  let __ptEnvPollTimer = null;
  let __ptEnvPickCityHooked = false;

  function resolvePtActiveCoords() {
    try {
      if (typeof cities !== 'undefined' && Array.isArray(cities) && cities.length) {
        const idx = (typeof selectedCityIndex === 'number' && cities[selectedCityIndex]) ? selectedCityIndex : 0;
        const c = cities[idx];
        if (c && Number.isFinite(Number(c.lat)) && Number.isFinite(Number(c.lon))) {
          return {
            lat: Number(c.lat),
            lon: Number(c.lon),
            name: c.name || c.city || 'Selected City'
          };
        }
      }
      if (typeof activeCity !== 'undefined' && activeCity && Number.isFinite(Number(activeCity.lat))) {
        return {
          lat: Number(activeCity.lat),
          lon: Number(activeCity.lon),
          name: activeCity.name || 'Active City'
        };
      }
    } catch (_) {}
    return { lat: 17.5169, lon: 78.5150, name: 'Bolarum / Secunderabad' };
  }

  function wmoEmoji(code) {
    if (code === 0) return '☀️';
    if (code === 1 || code === 2) return '🌤️';
    if (code === 3) return '☁️';
    if (code === 45 || code === 48) return '🌫️';
    if (code >= 51 && code <= 67) return '🌧️';
    if (code >= 71 && code <= 77) return '❄️';
    if (code >= 80 && code <= 82) return '🌦️';
    if (code >= 95) return '⛈️';
    return '🌡️';
  }

  function wwoToWmo(wwoCode) {
    const c = Number(wwoCode);
    if (c === 113) return 0; // Sunny/Clear
    if (c === 116) return 1; // Partly cloudy
    if (c === 119 || c === 122) return 3; // Cloudy/Overcast
    if (c === 143 || c === 248 || c === 260) return 45; // Fog/Mist
    if ([176, 263, 266, 293, 296, 299, 302, 305, 308, 353, 356, 359].includes(c)) return 61; // Rain
    if ([185, 281, 284, 311, 314, 317, 320, 323, 326, 329, 332, 335, 338, 350, 368, 371, 374, 377].includes(c)) return 71; // Snow/Sleet
    if ([200, 386, 389, 392, 395].includes(c)) return 95; // Thunder
    return 1;
  }

  function aqiMeta(aqi) {
    const n = Number(aqi);
    if (!Number.isFinite(n)) return { label: 'N/A', cls: 'bg-slate-500/20 text-slate-200', pct: 0 };
    if (n <= 50) return { label: 'Good', cls: 'bg-emerald-500/20 text-emerald-200', pct: Math.min(100, (n / 300) * 100) };
    if (n <= 100) return { label: 'Moderate', cls: 'bg-amber-500/20 text-amber-200', pct: Math.min(100, (n / 300) * 100) };
    if (n <= 150) return { label: 'Sensitive', cls: 'bg-orange-500/20 text-orange-200', pct: Math.min(100, (n / 300) * 100) };
    if (n <= 200) return { label: 'Unhealthy', cls: 'bg-rose-500/20 text-rose-200', pct: Math.min(100, (n / 300) * 100) };
    return { label: 'Very Poor', cls: 'bg-fuchsia-500/25 text-fuchsia-200', pct: 100 };
  }

  function setTxt(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function setRefreshBusy(busy) {
    const btn = document.querySelector('#ptEnvHubCard button[onclick*="refreshPtOpenMeteoHub"]');
    if (btn) {
      btn.disabled = !!busy;
      btn.textContent = busy ? '⏳ Syncing…' : '↻ Refresh';
      btn.classList.toggle('opacity-60', !!busy);
    }
    if (busy) setTxt('ptEnvUpdatedAt', 'Syncing…');
  }

  function fmtDurSec(sec) {
    const n = numOrNull(sec);
    if (n === null || n <= 0) return '—';
    const h = Math.floor(n / 3600);
    const m = Math.round((n % 3600) / 60);
    return `${h}h ${m}m`;
  }

  function numOrNull(v) {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function pickForecastValue(forecast, key) {
    const cur = forecast?.current || {};
    const direct = numOrNull(cur[key]);
    if (direct !== null) return direct;
    const h = forecast?.hourly;
    if (!h || !Array.isArray(h.time) || !Array.isArray(h[key])) return null;
    const targetPrefix = String(cur.time || '').slice(0, 13);
    if (targetPrefix) {
      const idx = h.time.findIndex(t => String(t).slice(0, 13) === targetPrefix);
      if (idx >= 0) {
        const v = numOrNull(h[key][idx]);
        if (v !== null) return v;
      }
    }
    const utcOffsetSec = numOrNull(forecast?.utc_offset_seconds) || 0;
    const localPrefix = new Date(Date.now() + utcOffsetSec * 1000).toISOString().slice(0, 13);
    const lIdx = h.time.findIndex(t => String(t).slice(0, 13) === localPrefix);
    if (lIdx >= 0) {
      const v = numOrNull(h[key][lIdx]);
      if (v !== null) return v;
    }
    for (let i = 0; i < h[key].length; i++) {
      const v = numOrNull(h[key][i]);
      if (v !== null) return v;
    }
    return null;
  }

  async function fetchJsonDiag(url, timeoutMs = PT_ENV_TIMEOUT_MS) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const r = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
      if (!r.ok) return { data: null, status: r.status, err: `HTTP ${r.status}` };
      const j = await r.json();
      if (j && j.error) return { data: null, status: r.status, err: j.reason || 'API error' };
      return { data: j, status: r.status, err: null };
    } catch (e) {
      return { data: null, status: 0, err: e?.name === 'AbortError' ? 'Timeout' : 'Net err' };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // Convert wttr.in ?format=j1 response into Open-Meteo compatible forecast shape
  function normalizeWttrToForecast(wttr) {
    const cc = Array.isArray(wttr?.current_condition) ? wttr.current_condition[0] : null;
    const days = Array.isArray(wttr?.weather) ? wttr.weather : [];
    if (!cc && !days.length) return null;

    const visKm = numOrNull(cc?.visibility);
    const visMeters = visKm !== null ? visKm * 1000 : null;
    const windKmh = numOrNull(cc?.windspeedKmph);
    const gustFromHourly = Array.isArray(days[0]?.hourly)
      ? numOrNull(days[0].hourly[0]?.WindGustKmph)
      : null;
    const dewFromHourly = Array.isArray(days[0]?.hourly)
      ? numOrNull(days[0].hourly[0]?.DewPointC)
      : null;

    const current = cc ? {
      temperature_2m: numOrNull(cc.temp_C),
      relative_humidity_2m: numOrNull(cc.humidity),
      apparent_temperature: numOrNull(cc.FeelsLikeC),
      dew_point_2m: dewFromHourly,
      cloud_cover: numOrNull(cc.cloudcover),
      surface_pressure: numOrNull(cc.pressure),
      visibility: visMeters,
      wind_speed_10m: windKmh,
      wind_gusts_10m: gustFromHourly,
      uv_index: numOrNull(cc.uvIndex),
      weather_code: wwoToWmo(cc.weatherCode)
    } : {};

    const daily = {
      time: days.map(d => d.date).filter(Boolean),
      weather_code: days.map(d => wwoToWmo(d.hourly?.[4]?.weatherCode || d.hourly?.[0]?.weatherCode)),
      temperature_2m_max: days.map(d => numOrNull(d.maxtempC)),
      temperature_2m_min: days.map(d => numOrNull(d.mintempC)),
      precipitation_probability_max: days.map(d => {
        if (!Array.isArray(d.hourly)) return 0;
        const probs = d.hourly.map(h => numOrNull(h.chanceofrain) ?? 0);
        return probs.length ? Math.max(...probs) : 0;
      }),
      uv_index_max: days.map(d => {
        const dUv = numOrNull(d.uvIndex);
        const hUvs = Array.isArray(d.hourly)
          ? d.hourly.map(h => numOrNull(h.uvIndex)).filter(v => v !== null)
          : [];
        const peak = hUvs.length ? Math.max(...hUvs) : null;
        if (dUv !== null && peak !== null) return Math.max(dUv, peak);
        return dUv ?? peak;
      }),
      daylight_duration: days.map(d => {
        const astro = Array.isArray(d.astronomy) ? d.astronomy[0] : null;
        if (!astro || !astro.sunrise || !astro.sunset) return null;
        const toSec = (s) => {
          const m = String(s).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
          if (!m) return null;
          let hh = parseInt(m[1], 10);
          const mm = parseInt(m[2], 10);
          const ap = m[3].toUpperCase();
          if (ap === 'PM' && hh !== 12) hh += 12;
          if (ap === 'AM' && hh === 12) hh = 0;
          return hh * 3600 + mm * 60;
        };
        const sr = toSec(astro.sunrise);
        const ss = toSec(astro.sunset);
        if (sr === null || ss === null) return null;
        let diff = ss - sr;
        if (diff <= 0) diff += 86400;
        return diff;
      }),
      sunshine_duration: days.map(d => {
        const hSun = Array.isArray(d.hourly)
          ? d.hourly.reduce((acc, h) => {
              const cc = numOrNull(h.cloudcover);
              const hrs = 3; // wttr.in j1 hourly buckets are 3-hour intervals
              if (cc === null) return acc;
              return acc + Math.max(0, 1 - cc / 100) * hrs * 3600;
            }, 0)
          : null;
        return hSun !== null && hSun > 0 ? Math.round(hSun) : null;
      })
    };

    return { current, daily, _source: 'wttr.in' };
  }

  function loadCacheMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(PT_ENV_CACHE_KEY) || '{}');
      if (raw && raw.entries && typeof raw.entries === 'object') return raw.entries;
    } catch (_) {}
    return {};
  }

  function saveCacheEntry(key, entry) {
    try {
      const entries = loadCacheMap();
      entries[key] = entry;
      const keys = Object.keys(entries);
      if (keys.length > 25) {
        keys.sort((a, b) => (entries[a]?.ts || 0) - (entries[b]?.ts || 0));
        delete entries[keys[0]];
      }
      localStorage.setItem(PT_ENV_CACHE_KEY, JSON.stringify({ entries }));
    } catch (_) {}
  }

  function getCachedElevation(key) {
    try {
      const map = JSON.parse(localStorage.getItem(PT_ENV_ELEV_KEY) || '{}');
      const v = numOrNull(map[key]);
      if (v !== null) return v;
    } catch (_) {}
    return numOrNull(PT_KNOWN_ELEVATIONS[key]);
  }

  function saveCachedElevation(key, elev) {
    const n = numOrNull(elev);
    if (n === null) return;
    try {
      const map = JSON.parse(localStorage.getItem(PT_ENV_ELEV_KEY) || '{}');
      map[key] = Math.round(n);
      localStorage.setItem(PT_ENV_ELEV_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getCooldownRemainingSec() {
    try {
      const until = Number(localStorage.getItem(PT_ENV_COOLDOWN_KEY) || '0');
      const rem = Math.ceil((until - Date.now()) / 1000);
      return rem > 0 ? rem : 0;
    } catch (_) {
      return 0;
    }
  }

  function setCooldown() {
    try {
      localStorage.setItem(PT_ENV_COOLDOWN_KEY, String(Date.now() + PT_ENV_COOLDOWN_MS));
    } catch (_) {}
  }

  function clearCooldown() {
    try { localStorage.removeItem(PT_ENV_COOLDOWN_KEY); } catch (_) {}
  }

  function clearHubValues(loc) {
    const key = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
    setTxt('ptEnvLocLabel', `${loc.name} (${loc.lat.toFixed(3)}, ${loc.lon.toFixed(3)})`);
    setTxt('ptEnvFeels', '—');
    setTxt('ptEnvTempMeta', 'Dew —');
    const savedElev = getCachedElevation(key);
    setTxt('ptEnvElevation', savedElev !== null ? `${Math.round(savedElev)} m` : '—');
    setTxt('ptEnvUv', '—');
    setTxt('ptEnvUvMeta', 'Max —');
    setTxt('ptEnvHumidity', '—');
    setTxt('ptEnvCloudMeta', 'Cloud —');
    setTxt('ptEnvWind', '— / — km/h');
    setTxt('ptEnvPressure', '—');
    setTxt('ptEnvVisibility', '—');
    setTxt('ptEnvDaylight', '— • —');
    setTxt('ptEnvAqiNumeric', 'US AQI —');
    const bar = document.getElementById('ptEnvAqiBar');
    if (bar) bar.style.width = '4%';
    const badge = document.getElementById('ptEnvAqiBadge');
    if (badge) {
      badge.textContent = 'Loading…';
      badge.className = 'text-[10px] px-2 py-0.5 rounded-full font-semibold bg-slate-500/20 text-slate-200';
    }
    ['ptEnvPm25', 'ptEnvPm10', 'ptEnvDust', 'ptEnvO3', 'ptEnvNo2', 'ptEnvSo2'].forEach(id => setTxt(id, '—'));
    const strip = document.getElementById('ptEnvForecastStrip');
    if (strip) strip.innerHTML = '';
  }

  function renderPtEnvHub(payload, loc, statusSuffix = '') {
    setTxt('ptEnvLocLabel', `${loc.name} (${loc.lat.toFixed(3)}, ${loc.lon.toFixed(3)})`);
    const forecast = payload.forecast || {};
    const cur = forecast.current || {};
    const daily = forecast.daily || {};
    const aq = payload.aqi?.current || {};

    const feels = pickForecastValue(forecast, 'apparent_temperature');
    const dew = pickForecastValue(forecast, 'dew_point_2m');
    const hum = pickForecastValue(forecast, 'relative_humidity_2m');
    const cloud = pickForecastValue(forecast, 'cloud_cover');
    const wind = pickForecastValue(forecast, 'wind_speed_10m');
    const gusts = pickForecastValue(forecast, 'wind_gusts_10m');
    const press = pickForecastValue(forecast, 'surface_pressure');
    const vis = pickForecastValue(forecast, 'visibility');

    const elevVal = numOrNull(payload.elevation) ?? numOrNull(forecast.elevation) ?? getCachedElevation(payload.key);

    setTxt('ptEnvFeels', feels !== null ? `${feels.toFixed(1)}°C` : '—');
    setTxt('ptEnvTempMeta', `Dew ${dew !== null ? dew.toFixed(1) + '°C' : '—'}`);
    setTxt('ptEnvElevation', elevVal !== null ? `${Math.round(elevVal)} m` : '—');

    const uvMaxRaw = Array.isArray(daily.uv_index_max) ? numOrNull(daily.uv_index_max[0]) : null;
    const uvCur = numOrNull(aq.uv_index) ?? numOrNull(cur.uv_index) ?? uvMaxRaw;
    const uvMax = (uvCur !== null && uvMaxRaw !== null) ? Math.max(uvCur, uvMaxRaw) : (uvMaxRaw ?? uvCur);
    setTxt('ptEnvUv', uvCur !== null ? uvCur.toFixed(1) : '—');
    setTxt('ptEnvUvMeta', `Max ${uvMax !== null ? uvMax.toFixed(1) : '—'}`);

    setTxt('ptEnvHumidity', hum !== null ? `${Math.round(hum)}%` : '—');
    setTxt('ptEnvCloudMeta', `Cloud ${cloud !== null ? Math.round(cloud) + '%' : '—'}`);

    const ws = wind !== null ? `${Math.round(wind)}` : '—';
    const wg = gusts !== null ? `${Math.round(gusts)}` : '—';
    setTxt('ptEnvWind', `${ws} / ${wg} km/h`);
    setTxt('ptEnvPressure', press !== null ? `${Math.round(press)} hPa` : '—');
    setTxt('ptEnvVisibility', vis !== null ? `${(vis / 1000).toFixed(1)} km` : '—');

    const daySec = Array.isArray(daily.daylight_duration) ? numOrNull(daily.daylight_duration[0]) : null;
    const sunSec = Array.isArray(daily.sunshine_duration) ? numOrNull(daily.sunshine_duration[0]) : null;
    setTxt('ptEnvDaylight', `${fmtDurSec(daySec)} • ${fmtDurSec(sunSec)}`);

    const aqiVal = numOrNull(aq.us_aqi);
    const am = aqiMeta(aqiVal);
    const badge = document.getElementById('ptEnvAqiBadge');
    if (badge) {
      badge.textContent = aqiVal !== null ? `AQI ${Math.round(aqiVal)} • ${am.label}` : 'AQI —';
      badge.className = `text-[10px] px-2 py-0.5 rounded-full font-semibold ${am.cls}`;
    }
    setTxt('ptEnvAqiNumeric', aqiVal !== null ? `US AQI ${Math.round(aqiVal)}` : 'US AQI —');
    const bar = document.getElementById('ptEnvAqiBar');
    if (bar) bar.style.width = `${Math.max(4, Math.round(am.pct))}%`;

    const pm25 = numOrNull(aq.pm2_5);
    const pm10 = numOrNull(aq.pm10);
    const dust = numOrNull(aq.dust);
    const o3 = numOrNull(aq.ozone);
    const no2 = numOrNull(aq.nitrogen_dioxide);
    const so2 = numOrNull(aq.sulphur_dioxide);

    setTxt('ptEnvPm25', pm25 !== null ? pm25.toFixed(1) : '—');
    setTxt('ptEnvPm10', pm10 !== null ? pm10.toFixed(1) : '—');
    setTxt('ptEnvDust', dust !== null ? dust.toFixed(0) : '—');
    setTxt('ptEnvO3', o3 !== null ? o3.toFixed(0) : '—');
    setTxt('ptEnvNo2', no2 !== null ? no2.toFixed(1) : '—');
    setTxt('ptEnvSo2', so2 !== null ? so2.toFixed(1) : '—');

    const strip = document.getElementById('ptEnvForecastStrip');
    if (strip && Array.isArray(daily.time)) {
      strip.innerHTML = daily.time.map((iso, i) => {
        const dt = new Date(iso + 'T12:00:00');
        const day = i === 0 ? 'Today' : dt.toLocaleDateString('en-IN', { weekday: 'short' });
        const em = wmoEmoji(daily.weather_code?.[i]);
        const hiVal = numOrNull(daily.temperature_2m_max?.[i]);
        const loVal = numOrNull(daily.temperature_2m_min?.[i]);
        const rpVal = numOrNull(daily.precipitation_probability_max?.[i]);
        const hi = hiVal !== null ? Math.round(hiVal) : '—';
        const lo = loVal !== null ? Math.round(loVal) : '—';
        const rp = rpVal !== null ? Math.round(rpVal) : 0;
        return `
          <div class="shrink-0 w-20 p-2 rounded-xl bg-white/5 border border-white/10 text-center space-y-0.5">
            <div class="text-[10px] text-slate-300 font-semibold">${day}</div>
            <div class="text-lg leading-tight">${em}</div>
            <div class="text-[11px] font-mono text-white font-bold">${hi}° <span class="text-slate-400 font-normal">${lo}°</span></div>
            <div class="text-[9px] font-mono ${rp >= 40 ? 'text-sky-300' : 'text-slate-400'}">💧 ${rp}%</div>
          </div>
        `;
      }).join('');
    } else if (strip && !Array.isArray(daily.time)) {
      strip.innerHTML = '';
    }
    const baseTime = new Date(payload.ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const srcTag = forecast._source === 'wttr.in' ? 'wttr.in 3-day backup' : '';
    const extra = [statusSuffix, srcTag].filter(Boolean).join(' • ');
    setTxt('ptEnvUpdatedAt', extra ? `${baseTime} • ${extra}` : `Updated ${baseTime}`);
  }

  window.refreshPtOpenMeteoHub = async (force = false) => {
    const card = document.getElementById('ptEnvHubCard');
    if (!card) return;
    const loc = resolvePtActiveCoords();
    const key = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
    const keyChanged = key !== __ptEnvLastKey;
    __ptEnvLastKey = key;

    const cacheMap = loadCacheMap();
    const cached = cacheMap[key];
    const hasCompleteForecast = !!(cached && cached.forecast && cached.forecast.current && cached.forecast.daily);
    if (hasCompleteForecast) {
      renderPtEnvHub(cached, loc);
      if (!force && !keyChanged && (Date.now() - cached.ts) < PT_ENV_TTL_MS) return;
    } else {
      clearHubValues(loc);
    }

    const reqId = ++__ptEnvReqId;
    setRefreshBusy(true);

    const lat = loc.lat.toFixed(4);
    const lon = loc.lon.toFixed(4);
    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,dew_point_2m,cloud_cover,surface_pressure,wind_speed_10m,wind_gusts_10m,weather_code&hourly=relative_humidity_2m,apparent_temperature,dew_point_2m,cloud_cover,surface_pressure,visibility,wind_speed_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,daylight_duration,sunshine_duration&forecast_days=7&timezone=auto`;
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm10,pm2_5,dust,ozone,nitrogen_dioxide,sulphur_dioxide,uv_index&timezone=auto`;
    const wttrUrl = `https://wttr.in/${lat},${lon}?format=j1`;

    const cooldownSec = getCooldownRemainingSec();
    const skipOpenMeteo = !force && cooldownSec > 0;

    try {
      const [fRes, aRes] = await Promise.all([
        skipOpenMeteo ? Promise.resolve({ data: null, status: 429, err: `HTTP 429` }) : fetchJsonDiag(forecastUrl),
        skipOpenMeteo ? Promise.resolve({ data: null, status: 429, err: `HTTP 429` }) : fetchJsonDiag(aqiUrl)
      ]);
      if (reqId !== __ptEnvReqId) return;

      let forecast = fRes.data;
      let fErr = fRes.err;

      if (fRes.status === 429 || aRes.status === 429) {
        if (!skipOpenMeteo) setCooldown();
      } else if (fRes.data) {
        clearCooldown();
      }

      // Automatic fallback to wttr.in whenever Open-Meteo forecast fails or is rate-limited
      if (!forecast || !forecast.current) {
        const wRes = await fetchJsonDiag(wttrUrl, 9000);
        if (reqId !== __ptEnvReqId) return;
        const normalized = wRes.data ? normalizeWttrToForecast(wRes.data) : null;
        if (normalized) {
          forecast = normalized;
          fErr = null;
        }
      }

      const forecastElev = numOrNull(forecast?.elevation);
      if (forecastElev !== null) saveCachedElevation(key, forecastElev);
      const elevation = forecastElev ?? getCachedElevation(key) ?? numOrNull(cached?.elevation);

      const merged = {
        key,
        ts: Date.now(),
        forecast: forecast || cached?.forecast || null,
        aqi: aRes.data || cached?.aqi || null,
        elevation
      };

      const errs = [];
      if (fErr && !merged.forecast) errs.push(fRes.status === 429 ? 'Forecast: HTTP 429 (paused 5m)' : `Forecast: ${fErr}`);
      if (aRes.err && !merged.aqi) errs.push(aRes.status === 429 ? 'AQI: HTTP 429 (paused 5m)' : `AQI: ${aRes.err}`);

      if (merged.forecast || merged.aqi || elevation !== null) {
        if (merged.forecast && merged.forecast.current && merged.forecast.daily) {
          saveCacheEntry(key, merged);
        }
        renderPtEnvHub(merged, loc, errs.join(' • '));
      } else {
        setTxt('ptEnvUpdatedAt', errs.length ? errs.join(' • ') : 'Timed out • tap Refresh');
      }
    } finally {
      if (reqId === __ptEnvReqId) setRefreshBusy(false);
    }
  };

  function hookPickCityOnce() {
    if (__ptEnvPickCityHooked || typeof window.pickCity !== 'function') return;
    const origPickCity = window.pickCity;
    window.pickCity = function (...args) {
      const res = origPickCity.apply(this, args);
      setTimeout(() => {
        const loc = resolvePtActiveCoords();
        const key = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
        if (key !== __ptEnvLastKey) {
          __ptEnvLastKey = key;
          window.refreshPtOpenMeteoHub(false);
        }
      }, 60);
      return res;
    };
    __ptEnvPickCityHooked = true;
  }

  function checkAndAutoRefreshEnv() {
    hookPickCityOnce();
    const loc = resolvePtActiveCoords();
    const key = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
    if (key !== __ptEnvLastKey) {
      __ptEnvLastKey = key;
      window.refreshPtOpenMeteoHub(false);
    }
  }

  function startEnvAutoRefresh() {
    hookPickCityOnce();
    const loc = resolvePtActiveCoords();
    __ptEnvLastKey = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}`;
    window.refreshPtOpenMeteoHub(false);

    if (!__ptEnvPollTimer) {
      __ptEnvPollTimer = setInterval(checkAndAutoRefreshEnv, 1500);
    }
    setInterval(() => {
      if (!document.hidden) window.refreshPtOpenMeteoHub(false);
    }, PT_ENV_TTL_MS);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) window.refreshPtOpenMeteoHub(false);
    });
    window.addEventListener('storage', (e) => {
      if (e.key === 'panchtattva_custom_city') checkAndAutoRefreshEnv();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(startEnvAutoRefresh, 600));
  } else {
    setTimeout(startEnvAutoRefresh, 600);
  }
})();


/* ===== Admin Dashboard 2.0 Visual Telemetry Hub (Real Metrics Only) ===== */
(() => {
  const PT_ADM_USAGE_KEY = 'panchtattva_admin_v2_usage_v1';
  const TABS = [
    { id: 'home', label: 'Home', color: 'bg-amber-300' },
    { id: 'clock', label: 'Clock', color: 'bg-sky-400' },
    { id: 'panchangam', label: 'Panchangam', color: 'bg-amber-400' },
    { id: 'jyothishyam', label: 'Jyothishyam', color: 'bg-purple-400' },
    { id: 'temples', label: 'Temples', color: 'bg-orange-400' },
    { id: 'festivals', label: 'Festivals', color: 'bg-emerald-400' },
    { id: 'events', label: 'Events', color: 'bg-teal-400' },
    { id: 'money', label: 'Money', color: 'bg-emerald-300' },
    { id: 'mantras', label: 'Mantras', color: 'bg-yellow-400' },
    { id: 'settings', label: 'Settings', color: 'bg-slate-400' },
    { id: 'about', label: 'About', color: 'bg-indigo-400' },
    { id: 'admin', label: 'Admin', color: 'bg-rose-400' }
  ];

  function loadUsage() {
    try {
      const d = JSON.parse(localStorage.getItem(PT_ADM_USAGE_KEY) || '{}');
      return {
        tabs: (d && typeof d.tabs === 'object') ? d.tabs : {},
        heat: Array.isArray(d.heat) && d.heat.length === 28 ? d.heat : new Array(28).fill(0)
      };
    } catch (_) {
      return { tabs: {}, heat: new Array(28).fill(0) };
    }
  }

  function saveUsage(u) {
    try { localStorage.setItem(PT_ADM_USAGE_KEY, JSON.stringify(u)); } catch (_) {}
  }

  function recordTabVisit(tabId) {
    if (!tabId) return;
    const u = loadUsage();
    u.tabs[tabId] = (u.tabs[tabId] || 0) + 1;
    const now = new Date();
    const dow = now.getDay();
    const slot = Math.min(3, Math.floor(now.getHours() / 6));
    const idx = slot * 7 + dow;
    u.heat[idx] = (u.heat[idx] || 0) + 1;
    saveUsage(u);
  }

  function renderSparkline(svgId, values, strokeHex) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    const arr = Array.isArray(values) && values.length >= 2 ? values : [0, 0];
    const maxV = Math.max(1, ...arr);
    const minV = Math.min(...arr);
    const span = Math.max(1, maxV - minV);
    const w = 80, h = 20;
    const allZero = arr.every(v => !v);
    const pts = arr.map((v, i) => {
      const x = (i / (arr.length - 1)) * w;
      const y = allZero ? (h - 4) : (h - 3 - ((v - minV) / span) * (h - 6));
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    svg.innerHTML = `<polyline fill="none" stroke="${strokeHex}" stroke-width="${allZero ? '1.2' : '2'}" stroke-dasharray="${allZero ? '2 2' : 'none'}" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />`;
  }

  async function detectSwCacheName() {
    if (!('caches' in window)) return null;
    try {
      const keys = await caches.keys();
      const pt = keys.filter(k => k.includes('panchtattva')).sort().pop() || keys[0] || null;
      return pt;
    } catch (_) {
      return null;
    }
  }

  window.renderAdminV2Hub = async () => {
    const hub = document.getElementById('adminV2VisualHub');
    if (!hub) return;

    const u = loadUsage();
    const st = typeof loadPtTelemetry === 'function' ? loadPtTelemetry() : { daily: {} };
    const todayKey = typeof getPtTodayKey === 'function' ? getPtTodayKey() : '';
    const dayObj = (st.daily && st.daily[todayKey]) || { totalCalls: 0, apis: {} };
    const agg = window.__ptAdminLiveAgg || {};

    let cachedCities = 0;
    try {
      const raw = JSON.parse(localStorage.getItem('panchtattva_openmeteo_env_cache_v4') || '{}');
      if (raw && raw.entries) cachedCities = Object.keys(raw.entries).length;
    } catch (_) {}

    const swName = await detectSwCacheName();
    const elSw = document.getElementById('adminV2SwVersion');
    const elHit = document.getElementById('adminV2CacheHitPct');
    const elCities = document.getElementById('adminV2CachedCities');
    if (elSw) elSw.textContent = swName ? swName.replace('panchtattva-', '') : 'No SW';
    if (elHit) elHit.textContent = `${agg.pushDevices || 0} dev`;
    if (elCities) elCities.textContent = String(cachedCities);

    let remSec = 0;
    try {
      const until = Number(localStorage.getItem('panchtattva_openmeteo_429_until') || '0');
      remSec = Math.max(0, Math.ceil((until - Date.now()) / 1000));
    } catch (_) {}
    const elMs = document.getElementById('adminV2MeteoStatus');
    const elMc = document.getElementById('adminV2MeteoCooldown');
    if (elMs) {
      elMs.textContent = remSec > 0 ? '429' : 'OK';
      elMs.className = `text-sm font-mono font-bold ${remSec > 0 ? 'text-rose-300' : 'text-emerald-300'}`;
    }
    if (elMc) elMc.textContent = remSec > 0 ? `${remSec}s` : 'Ready';

    // Real 7-day call trends from local telemetry history (no synthetic numbers)
    const last7Keys = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7Keys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    }
    const totalTrend = last7Keys.map(k => (st.daily?.[k]?.totalCalls) || 0);
    const weatherTrend = last7Keys.map(k => (st.daily?.[k]?.apis?.['Weather Telemetry API']?.count) || 0);
    const mapsTrend = last7Keys.map(k => {
      const ap = st.daily?.[k]?.apis || {};
      return (ap['OSRM Road Routing API']?.count || 0) + (ap['Nominatim Reverse Geocode']?.count || 0) + (ap['Overpass Temple Discovery']?.count || 0);
    });
    renderSparkline('adminV2SparkCache', totalTrend, '#34d399');
    renderSparkline('adminV2SparkMeteo', weatherTrend, remSec > 0 ? '#fb7185' : '#fbbf24');
    renderSparkline('adminV2SparkCities', mapsTrend, '#38bdf8');

    // Real API Source Mix from today's logged fetch/RTDB-write calls
    const apis = dayObj.apis || {};
    const fbCount = (apis['Firebase RTDB Write']?.count || 0) + (apis['Firebase RTDB Read']?.count || 0) + (apis['Firebase / Google Cloud']?.count || 0);
    const wxCount = apis['Weather Telemetry API']?.count || 0;
    const mapCount = (apis['OSRM Road Routing API']?.count || 0) + (apis['Nominatim Reverse Geocode']?.count || 0) + (apis['Overpass Temple Discovery']?.count || 0);
    const stCount = apis['App Static Data (JSON)']?.count || 0;
    const mixSum = fbCount + wxCount + mapCount + stCount;
    const stacked = document.getElementById('adminV2StackedBar');
    const sumEl = document.getElementById('adminV2SourceSummary');
    if (stacked && sumEl) {
      if (mixSum <= 0) {
        stacked.innerHTML = `<div class="bg-white/5 h-full w-full"></div>`;
        sumEl.textContent = 'No calls recorded today (local)';
      } else {
        const pct = (n) => Math.round((n / mixSum) * 100);
        stacked.innerHTML = [
          fbCount ? `<div class="bg-amber-400/85 h-full" style="width:${(fbCount / mixSum * 100).toFixed(1)}%" title="Firebase/Cloud ${fbCount}"></div>` : '',
          wxCount ? `<div class="bg-sky-400/85 h-full" style="width:${(wxCount / mixSum * 100).toFixed(1)}%" title="Weather ${wxCount}"></div>` : '',
          mapCount ? `<div class="bg-purple-400/85 h-full" style="width:${(mapCount / mixSum * 100).toFixed(1)}%" title="Maps/OSM ${mapCount}"></div>` : '',
          stCount ? `<div class="bg-emerald-400/85 h-full" style="width:${(stCount / mixSum * 100).toFixed(1)}%" title="Static JSON ${stCount}"></div>` : ''
        ].join('');
        sumEl.textContent = `FB ${pct(fbCount)}% • Wx ${pct(wxCount)}% • Maps ${pct(mapCount)}% • JSON ${pct(stCount)}%`;
      }
    }

    // Prefer real multi-user tab counts aggregated from Firebase telemetry/users/*/tabHistory
    const remoteTabCounts = agg.tabCounts && typeof agg.tabCounts === 'object' ? agg.tabCounts : {};
    const remoteTotal = Object.values(remoteTabCounts).reduce((s, v) => s + Number(v || 0), 0);
    const activeTabCounts = remoteTotal > 0 ? remoteTabCounts : (u.tabs || {});
    const total = TABS.reduce((s, t) => s + (activeTabCounts[t.id] || 0), 0);
    const maxVal = Math.max(1, ...TABS.map(t => activeTabCounts[t.id] || 0));
    const elTot = document.getElementById('adminV2TotalViews');
    if (elTot) elTot.textContent = `${total} views (${remoteTotal > 0 ? 'All Users' : 'Local'})`;

    const funnel = document.getElementById('adminV2FunnelBars');
    if (funnel) {
      funnel.innerHTML = TABS.map(t => {
        const c = activeTabCounts[t.id] || 0;
        const w = c > 0 ? Math.max(10, Math.round((c / maxVal) * 100)) : 3;
        return `
          <div class="flex items-center gap-2 text-[10px]">
            <span class="w-20 text-slate-300 truncate">${t.label}</span>
            <div class="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full ${t.color} rounded-full transition-all" style="width:${w}%"></div>
            </div>
            <span class="w-6 text-right font-mono text-slate-200">${c}</span>
          </div>
        `;
      }).join('');
    }

    const heatEl = document.getElementById('adminV2Heatmap');
    if (heatEl) {
      const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      const maxH = Math.max(1, ...u.heat);
      let html = days.map(d => `<div class="text-center text-slate-400 font-bold pb-0.5">${d}</div>`).join('');
      u.heat.forEach((val, idx) => {
        const ratio = val / maxH;
        let cls = 'bg-white/10 border border-white/10';
        if (val > 0 && ratio < 0.35) cls = 'bg-sky-500/40 border border-sky-400/30';
        else if (ratio >= 0.35 && ratio < 0.7) cls = 'bg-amber-400/75 border border-amber-300/40';
        else if (ratio >= 0.7) cls = 'bg-emerald-400/90 border border-emerald-300/50';
        html += `<div title="Slot ${idx + 1}: ${val} hits" class="h-3.5 rounded-sm ${cls}"></div>`;
      });
      heatEl.innerHTML = html;
    }
  };

  // Refresh Admin 2.0 when Cost Card renders WITHOUT inflating admin tab views!
  if (typeof renderAdminInrCostCard === 'function') {
    const origCostCard = renderAdminInrCostCard;
    renderAdminInrCostCard = function (...args) {
      const res = origCostCard.apply(this, args);
      setTimeout(() => {
        window.renderAdminV2Hub && window.renderAdminV2Hub();
      }, 40);
      return res;
    };
  }

  // Observe section visibility changes for reliable tab tracking
  function observeTabs() {
    const sections = document.querySelectorAll('section[id^="tab-"]');
    if (!sections.length || typeof MutationObserver === 'undefined') return;
    const obs = new MutationObserver((muts) => {
      muts.forEach(m => {
        const sec = m.target;
        if (!sec || !sec.id || !sec.id.startsWith('tab-')) return;
        const visible = !sec.classList.contains('hidden');
        const tabId = sec.id.replace('tab-', '');
        if (visible) {
          recordTabVisit(tabId);
          if (tabId === 'admin') window.renderAdminV2Hub && window.renderAdminV2Hub();
        }
      });
    });
    sections.forEach(s => obs.observe(s, { attributes: true, attributeFilter: ['class'] }));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      observeTabs();
      recordTabVisit('clock');
      setTimeout(() => window.renderAdminV2Hub && window.renderAdminV2Hub(), 600);
    });
  } else {
    observeTabs();
    recordTabVisit('clock');
    setTimeout(() => window.renderAdminV2Hub && window.renderAdminV2Hub(), 600);
  }
})();


/* ===== Admin 2.0 Working Sync Button Helper (v1.3.52) ===== */
window.syncAdminV2Hub = async (btnEl) => {
  const btn = btnEl || document.getElementById('adminV2SyncBtn');
  const stamp = document.getElementById('adminV2SyncedAt');
  const syncLabel = (typeof window.t === 'function') ? window.t('admin.sync') : '↻ Sync';
  const syncingLabel = (typeof window.t === 'function') ? window.t('admin.syncing') : 'Syncing…';
  const syncedWord = (typeof window.t === 'function') ? window.t('admin.synced') : 'Synced';

  if (btn) {
    btn.disabled = true;
    btn.textContent = syncingLabel;
    btn.classList.add('opacity-60');
  }
  try {
    if (typeof window.renderAdminV2Hub === 'function') {
      await window.renderAdminV2Hub();
    }
    if (typeof window.applyDomTranslations === 'function') {
      window.applyDomTranslations();
    }
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (stamp) stamp.textContent = `${syncedWord} ${nowStr}`;
  } catch (err) {
    if (stamp) stamp.textContent = 'Sync err';
    console.warn('Admin 2.0 sync error:', err);
  } finally {
    setTimeout(() => {
      if (btn) {
        btn.disabled = false;
        btn.textContent = syncLabel;
        btn.classList.remove('opacity-60');
      }
    }, 350);
  }
};


// =========================================================================
// HOME DASHBOARD (v1.3.73) — Live Greeting, Vedic Arc, Panchangam & Tools
// =========================================================================
(function () {
  window.openToolsSection = (subTab = 'money') => {
    if (typeof window.switchTab === 'function') window.switchTab('money');
    setTimeout(() => {
      if (typeof window.setMoneyToolTab === 'function') window.setMoneyToolTab(subTab);
      else if (typeof window.renderMoneyHub === 'function') window.renderMoneyHub();
      if (subTab === 'fuel' && typeof window.renderFuelBanner === 'function') window.renderFuelBanner();
      if (typeof window.syncFuelBannerVisibility === 'function') window.syncFuelBannerVisibility();
    }, 60);
  };

  function safeInr(paise) {
    const val = Math.round((Number(paise) || 0) / 100);
    return (val < 0 ? '-' : '') + '₹' + Math.abs(val).toLocaleString('en-IN');
  }

  function updateHomeMetricsFromStorage() {
    const moneyEl = document.getElementById('homeMoneyMetrics');
    if (moneyEl) {
      try {
        const ledger = JSON.parse(localStorage.getItem('panchtattva_money_ledger_v1') || '[]');
        const debts = JSON.parse(localStorage.getItem('panchtattva_debts_v1') || '[]');
        const bal = JSON.parse(localStorage.getItem('panchtattva_opening_balances_v1') || '{"bankPaise":0,"cashPaise":0}');
        let liquid = Number(bal.bankPaise ?? bal.bank ?? 0) + Number(bal.cashPaise ?? bal.cash ?? 0);
        let ccUnpaid = 0;
        ledger.forEach(t => {
          const p = Number(t.paise || 0);
          const isInflow = t.type === 'income' || t.bucket === 'debt_given_received';
          const isCard = (t.type === 'credit_card' || t.account === 'card') && t.bucket !== 'cc_bill_payment' && t.bucket !== 'debt_payable_pending';
          if (t.bucket === 'cc_bill_payment') ccUnpaid -= p;
          else if (isCard) ccUnpaid += (isInflow ? -1 : 1) * p;
          if (t.bucket === 'debt_payable_pending') return;
          if ((t.type === 'credit_card' || t.account === 'card') && t.bucket !== 'cc_bill_payment') return;
          liquid += isInflow ? p : -p;
        });
        ccUnpaid = Math.max(0, ccUnpaid);
        let givenOpen = 0, payOpen = 0;
        debts.forEach(d => {
          const settled = Boolean(d.settled ?? d.paid);
          if (settled) return;
          const kind = d.kind || (d.dtype === 'lent' ? 'given' : 'payable');
          if (kind === 'given') givenOpen += Number(d.paise || 0);
          else payOpen += Number(d.paise || 0);
        });
        const netExInv = liquid + givenOpen - payOpen - ccUnpaid;
        moneyEl.innerHTML = `<div>Balance: <span class="font-bold text-white font-mono">${safeInr(liquid)}</span></div><div>Net: <span class="font-bold ${netExInv >= 0 ? 'text-emerald-300' : 'text-rose-300'} font-mono">${safeInr(netExInv)}</span></div>`;
      } catch (e) {}
    }

    const fuelEl = document.getElementById('homeFuelMetrics');
    if (fuelEl) {
      try {
        const logs = JSON.parse(localStorage.getItem('panchtattva_fuel_logs_v1') || '[]').sort((a, b) => Number(a.odo || 0) - Number(b.odo || 0));
        if (logs.length >= 2) {
          let dist = Number(logs[logs.length - 1].odo || 0) - Number(logs[0].odo || 0);
          let liters = 0;
          for (let i = 1; i < logs.length; i++) liters += Number(logs[i].liters || 0);
          const avg = liters > 0 && dist > 0 ? (dist / liters).toFixed(1) : '--';
          fuelEl.innerHTML = `<div>Avg: <span class="font-bold text-sky-200 font-mono">~${avg} km/L</span></div><div>Logs: <span class="font-bold text-white">${logs.length}</span> entries</div>`;
        } else if (logs.length === 1) {
          fuelEl.innerHTML = `<div>Latest: <span class="font-bold text-white font-mono">${logs[0].odo} km</span></div><div>Logs: <span class="font-bold text-sky-200">1 fill</span></div>`;
        } else {
          fuelEl.innerHTML = `<div>Scooty &amp; Bike logs</div><div>Tap to add first fill</div>`;
        }
      } catch (e) {}
    }
  }


  let __homeWeatherCache = { key: '', ts: 0, ok: false, inflight: false };
  const HOME_WEATHER_LS_KEY = 'pt_home_weather_v1';

  function renderHomeWeatherObj(w, fallbackNote = '') {
    const tempEl = document.getElementById('homeWeatherTemp');
    const descEl = document.getElementById('homeWeatherDesc');
    const metaEl = document.getElementById('homeWeatherMeta');
    const iconEl = document.getElementById('homeWeatherIcon');
    if (!tempEl || !w) return;
    if (iconEl) iconEl.textContent = w.icon || '🌤️';
    tempEl.textContent = `${Math.round(w.temp)}°C`;
    if (descEl) descEl.textContent = fallbackNote ? `${w.label} • ${fallbackNote}` : `${w.label} • ${w.name}`;
    if (metaEl) metaEl.innerHTML = `<div>Humidity: ${Math.round(w.humidity)}%</div><div>Wind: ${Math.round(w.wind)} km/h</div>`;
  }

  window.retryHomeWeather = () => {
    __homeWeatherCache = { key: '', ts: 0, ok: false, inflight: false };
    const city = (typeof cities !== 'undefined' && cities[selectedCityIndex]) || { name: 'Secunderabad', lat: 17.5043, lon: 78.5426, tz: 'Asia/Kolkata' };
    const descEl = document.getElementById('homeWeatherDesc');
    if (descEl) descEl.textContent = `Refreshing ${city.name}...`;
    updateHomeWeather(city, true);
  };

  function updateHomeWeather(city, force = false) {
    const tempEl = document.getElementById('homeWeatherTemp');
    const descEl = document.getElementById('homeWeatherDesc');
    if (!tempEl) return;

    const lat = Number((city && city.lat) || (typeof userOrigin !== 'undefined' && userOrigin && userOrigin.lat) || 17.5043);
    const lon = Number((city && city.lon) || (typeof userOrigin !== 'undefined' && userOrigin && userOrigin.lon) || 78.5426);
    const name = (city && city.name) || 'Secunderabad';
    const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
    const HOME_TTL_MS = 30 * 60 * 1000;
    const HOME_ERR_BACKOFF_MS = 5 * 60 * 1000;

    let lsCached = null;
    try { lsCached = JSON.parse(localStorage.getItem(HOME_WEATHER_LS_KEY) || 'null'); } catch (e) {}
    const hasFreshLs = !!(lsCached && lsCached.key === key && typeof lsCached.temp === 'number' && (Date.now() - (lsCached.ts || 0)) < HOME_TTL_MS);

    // Immediately hydrate from localStorage cache if we haven't painted yet
    if (tempEl.textContent === '--°C' && lsCached && lsCached.key === key && typeof lsCached.temp === 'number') {
      renderHomeWeatherObj(lsCached, hasFreshLs ? lsCached.name : `${lsCached.name} (cached)`);
    }

    if (!force) {
      if (__homeWeatherCache.inflight && __homeWeatherCache.key === key) return;
      if (__homeWeatherCache.ok && __homeWeatherCache.key === key && (Date.now() - __homeWeatherCache.ts) < HOME_TTL_MS) return;
      if (!__homeWeatherCache.ok && __homeWeatherCache.key === key && (Date.now() - __homeWeatherCache.ts) < HOME_ERR_BACKOFF_MS) return;
      if (hasFreshLs) {
        __homeWeatherCache = { key, ts: lsCached.ts || Date.now(), ok: true, inflight: false };
        return;
      }
      if (typeof window.ptGetOpenMeteoCooldownSec === 'function' && window.ptGetOpenMeteoCooldownSec() > 0) {
        __homeWeatherCache = { key, ts: Date.now(), ok: false, inflight: false };
        return;
      }
    }

    __homeWeatherCache = { key, ts: Date.now(), ok: false, inflight: true };

    const codeMap = {
      0: ['☀️', 'Clear sky'], 1: ['🌤️', 'Mostly clear'], 2: ['⛅', 'Partly cloudy'], 3: ['☁️', 'Overcast'],
      45: ['🌫️', 'Foggy'], 48: ['🌫️', 'Hazy'], 51: ['🌦️', 'Light drizzle'], 53: ['🌦️', 'Drizzle'],
      61: ['🌧️', 'Light rain'], 63: ['🌧️', 'Moderate rain'], 65: ['⛈️', 'Heavy rain'],
      80: ['🌦️', 'Rain showers'], 95: ['⛈️', 'Thunderstorm']
    };

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 6000) : null;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

    fetch(url, controller ? { signal: controller.signal } : {})
      .then(r => {
        if (r.status === 429 && typeof window.ptSetOpenMeteoCooldown === 'function') window.ptSetOpenMeteoCooldown();
        if (!r.ok) throw new Error('HTTP ' + r.status);
        if (typeof window.ptClearOpenMeteoCooldown === 'function') window.ptClearOpenMeteoCooldown();
        return r.json();
      })
      .then(d => {
        if (timer) clearTimeout(timer);
        if (!d || !d.current) throw new Error('No current');
        const c = d.current;
        const [icon, label] = codeMap[c.weather_code] || ['🌤️', 'Mostly sunny'];
        const payload = {
          key,
          name,
          icon,
          label,
          temp: Number(c.temperature_2m),
          humidity: Number(c.relative_humidity_2m),
          wind: Number(c.wind_speed_10m),
          ts: Date.now()
        };
        try { localStorage.setItem(HOME_WEATHER_LS_KEY, JSON.stringify(payload)); } catch (e) {}
        if (typeof window.ptSaveCachedWeatherPt === 'function') window.ptSaveCachedWeatherPt(lat, lon, payload.temp, c.weather_code);
        renderHomeWeatherObj(payload);
        __homeWeatherCache = { key, ts: Date.now(), ok: true, inflight: false };
      })
      .catch(() => {
        if (timer) clearTimeout(timer);
        fetch(`https://wttr.in/${lat.toFixed(4)},${lon.toFixed(4)}?format=j1`)
          .then(r => r.ok ? r.json() : null)
          .then(w => {
            const cur = w && w.current_condition && w.current_condition[0];
            if (!cur) throw new Error('No wttr');
            const payload = {
              key,
              name,
              icon: '🌤️',
              label: (cur.weatherDesc && cur.weatherDesc[0] && cur.weatherDesc[0].value) || 'Clear',
              temp: Number(cur.temp_C),
              humidity: Number(cur.humidity),
              wind: Number(cur.windspeedKmph),
              ts: Date.now()
            };
            try { localStorage.setItem(HOME_WEATHER_LS_KEY, JSON.stringify(payload)); } catch (e) {}
            renderHomeWeatherObj(payload);
            __homeWeatherCache = { key, ts: Date.now(), ok: true, inflight: false };
          })
          .catch(() => {
            let usedCache = false;
            try {
              const cached = JSON.parse(localStorage.getItem(HOME_WEATHER_LS_KEY) || 'null');
              if (cached && typeof cached.temp === 'number') {
                renderHomeWeatherObj(cached, 'Offline • Tap to retry');
                usedCache = true;
              }
            } catch (e) {}
            if (!usedCache && descEl) descEl.textContent = `${name} • Tap to retry`;
            __homeWeatherCache = { key, ts: Date.now(), ok: false, inflight: false };
          });
      });
  }

  window.renderHomeDashboard = () => {
    try {
      const now = new Date();
      const city = (typeof cities !== 'undefined' && cities[selectedCityIndex]) || { name: 'Secunderabad', lat: 17.4399, lon: 78.4983, tz: 'Asia/Kolkata' };
      const locEl = document.getElementById('homeLocationLabel');
      if (locEl) locEl.textContent = `${city.name}, Telangana • India`;

      // Greeting using signed-in profile name (or fallback)
      let userName = '';
      try {
        const titleEl = document.getElementById('drawerUserTitle');
        if (titleEl && !/Guest/i.test(titleEl.textContent || '')) userName = titleEl.textContent.trim();
        if (!userName) {
          const authCache = JSON.parse(localStorage.getItem('pt_auth_user_v1') || 'null');
          if (authCache && authCache.displayName) userName = authCache.displayName.trim();
        }
      } catch (e) {}
      const greetEl = document.getElementById('homeGreetingTitle');
      if (greetEl) greetEl.textContent = userName ? `Namaste ${userName} 🙏` : 'Namaste 🙏';

      const timeStr12 = now.toLocaleTimeString('en-US', { timeZone: city.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      const dateStr = now.toLocaleDateString('en-IN', { timeZone: city.tz, weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' });
      const bigClock = document.getElementById('homeBigClock');
      const cardClock = document.getElementById('homeCardClock');
      if (bigClock) bigClock.textContent = timeStr12;
      if (cardClock) cardClock.textContent = `${timeStr12} IST`;

      if (typeof getPanchangam === 'function') {
        const p = getPanchangam(now, city.tz);
        const subEl = document.getElementById('homeGreetingSub');
        const cleanTithiEnd = String(p.tithiEndStr || '').replace(/\s*[•·]?\s*Smarta Udaya Rule/gi, '').trim();
        const cleanTithi = String(p.tithi || '').replace(/\s*[•·]?\s*Smarta Udaya Rule/gi, '').trim();
        const normEnd = cleanTithiEnd.replace(/^\(+|\)+$/g, '').replace(/\s*\(+$/g, '').trim();
        const parenPart = normEnd ? ` (${normEnd})` : '';
        if (subEl) subEl.textContent = `You are currently in ${cleanTithi}${parenPart} • ${p.nakshatra}`;
        const dmEl = document.getElementById('homeDateMasamLine');
        if (dmEl) dmEl.textContent = `${dateStr} • ${p.teluguMonth} • ${p.paksha}`;
        const samEl = document.getElementById('homeSamvatsaramLine');
        if (samEl) samEl.textContent = `${p.samvatsaram || 'Sri Parabhava Nama Samvatsaram'} • ${p.ayana || ''}`;
        const pillEl = document.getElementById('homePanchPakshaPill');
        if (pillEl) pillEl.textContent = p.paksha;
        const pSum = document.getElementById('homePanchSummary');
        if (pSum) {
          pSum.innerHTML = `<div><span class="text-amber-300 font-bold">Tithi:</span> ${p.tithi} • ${String(p.tithiEndStr || '').replace(/\)\)+/g, ')')}</div>` +
            `<div><span class="text-amber-300 font-bold">Nakshatram:</span> ${p.nakshatra} • ${p.nakEndStr}</div>` +
            `<div><span class="text-amber-300 font-bold">Yogam:</span> ${p.yoga} • <span class="text-amber-300 font-bold">Karana:</span> ${p.karana}</div>`;
        }
        const arcMoon = document.getElementById('homeArcMoonLabel');
        if (arcMoon) arcMoon.textContent = p.tithi;
      }

      if (typeof calcSunTimes === 'function') {
        const sun = calcSunTimes(now, city.lat, city.lon, city.tz);
        const srEl = document.getElementById('homeArcSunrise');
        const ssEl = document.getElementById('homeArcSunset');
        const nnEl = document.getElementById('homeArcApexTime') || document.getElementById('homeArcNoon');
        const spEl = document.getElementById('homeSunSpanLine');
        if (srEl) srEl.textContent = sun.sr.str12;
        if (ssEl) ssEl.textContent = sun.ss.str12;
        if (nnEl) nnEl.textContent = sun.nn.str12;
        if (spEl) spEl.textContent = `🌅 ${sun.sr.str12} • 🌇 ${sun.ss.str12} • ⏳ ${sun.spanStr}`;

        // Update sun orb position along arc
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: city.tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now);
        const hNow = parseInt((parts.find(x => x.type === 'hour') || {}).value || '0', 10);
        const mNow = parseInt((parts.find(x => x.type === 'minute') || {}).value || '0', 10);
        const curMin = hNow * 60 + mNow;
        const srVal = Number(sun.sr && sun.sr.total || 0);
        const ssVal = Number(sun.ss && sun.ss.total || 0);
        const srMin = srVal > 24 ? srVal : srVal * 60;
        const ssMin = ssVal > 24 ? ssVal : ssVal * 60;
        const frac = Math.max(0, Math.min(1, (curMin - srMin) / Math.max(60, ssMin - srMin)));
        const angle = Math.PI * (1 - frac);
        const sx = 180 + 125 * Math.cos(angle);
        const sy = 130 - 106 * Math.sin(angle);
        const isNight = curMin > ssMin || curMin < srMin;
        const sunOrb = document.getElementById('homeSunOrbGroup');
        const sunProg = document.getElementById('homeSunProgressArc');
        const moonOrb = document.getElementById('homeMoonOrbGroup');
        const moonProg = document.getElementById('homeMoonProgressArc');

        if (!isNight) {
          if (sunOrb) {
            sunOrb.setAttribute('transform', `translate(${sx.toFixed(1)},${sy.toFixed(1)})`);
            sunOrb.setAttribute('opacity', '1');
          }
          if (sunProg) {
            sunProg.setAttribute('d', frac <= 0.005 ? 'M 55 130 L 55 130' : `M 55 130 A 125 106 0 0 1 ${sx.toFixed(1)} ${sy.toFixed(1)}`);
            sunProg.setAttribute('opacity', '1');
          }
          if (moonOrb) {
            moonOrb.setAttribute('transform', 'translate(318,32)');
            moonOrb.setAttribute('opacity', '0.72');
          }
          if (moonProg) moonProg.setAttribute('opacity', '0');
          const lblL = document.getElementById('homeArcLeftLabel');
          const lblR = document.getElementById('homeArcRightLabel');
          const apexLbl = document.getElementById('homeArcApexLabel');
          const apexTime = document.getElementById('homeArcApexTime');
          if (lblL) { lblL.textContent = 'Sunrise'; lblL.setAttribute('fill', '#fdba74'); }
          if (lblR) { lblR.textContent = 'Sunset'; lblR.setAttribute('fill', '#fda4af'); }
          if (apexLbl) { apexLbl.textContent = 'Madhyahna'; apexLbl.setAttribute('fill', '#fcd34d'); }
          if (apexTime && nnEl) apexTime.textContent = nnEl.textContent;
        } else {
          // Night / post-sunset: compute lunar arc fraction from sunset to next sunrise (~13h)
          const nightSpan = Math.max(240, (24 * 60 - ssMin) + srMin);
          const elapsedNight = curMin >= ssMin ? (curMin - ssMin) : ((24 * 60 - ssMin) + curMin);
          const mFrac = Math.max(0, Math.min(1, elapsedNight / nightSpan));
          const mAngle = Math.PI * (1 - mFrac);
          const mx = 180 + 125 * Math.cos(mAngle);
          const my = 130 - 106 * Math.sin(mAngle);
          if (moonOrb) {
            moonOrb.setAttribute('transform', `translate(${mx.toFixed(1)},${my.toFixed(1)})`);
            moonOrb.setAttribute('opacity', '1');
          }
          if (moonProg) {
            moonProg.setAttribute('d', mFrac <= 0.005 ? 'M 55 130 L 55 130' : `M 55 130 A 125 106 0 0 1 ${mx.toFixed(1)} ${my.toFixed(1)}`);
            moonProg.setAttribute('opacity', '0.85');
          }
          if (sunOrb) sunOrb.setAttribute('opacity', '0.35');
          const lblL = document.getElementById('homeArcLeftLabel');
          const lblR = document.getElementById('homeArcRightLabel');
          const apexLbl = document.getElementById('homeArcApexLabel');
          const apexTime = document.getElementById('homeArcApexTime');
          if (lblL) { lblL.textContent = 'Moonrise'; lblL.setAttribute('fill', '#cbd5e1'); }
          if (lblR) { lblR.textContent = 'Moonset'; lblR.setAttribute('fill', '#94a3b8'); }
          if (apexLbl) { apexLbl.textContent = 'Nishitha / Lunar Peak'; apexLbl.setAttribute('fill', '#cbd5e1'); }
          if (apexTime) {
            const midMin = Math.round((ssMin + nightSpan / 2) % (24 * 60));
            const mh = Math.floor(midMin / 60);
            const mm = midMin % 60;
            const ap = mh >= 12 ? 'PM' : 'AM';
            const h12 = mh % 12 === 0 ? 12 : mh % 12;
            apexTime.textContent = `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${ap}`;
          }
          if (sunProg) sunProg.setAttribute('opacity', '0.22');
        }
      }

      if (typeof getRecommendedTimeWindows === 'function') {
        const win = getRecommendedTimeWindows(now, city);
        const mEl = document.getElementById('homeMuhurthamLine');
        if (mEl) mEl.innerHTML = `🍯 <strong>Subha:</strong> ${win.abhijitStr || win.primaryWindow} &nbsp;•&nbsp; 🚫 <strong>Rahu:</strong> ${win.rahuStr}`;
      }

      updateHomeMetricsFromStorage();
      updateHomeWeather(city);
    } catch (e) {}
  };

  setInterval(() => {
    const homeSec = document.getElementById('tab-home');
    if (homeSec && !homeSec.classList.contains('hidden')) {
      window.renderHomeDashboard();
    }
  }, 1000);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(() => {
      window.renderHomeDashboard();
    }, 120));
  } else {
    setTimeout(() => {
      window.renderHomeDashboard();
    }, 120);
  }
})();


// =========================================================================
// VEHICLE CATALOG (2001–2026) — Scooty, Bikes & Cars for Fuel Tracker
// =========================================================================
window.PANCHTATTVA_VEHICLES = {"scooty": {"Honda": ["Activa", "Activa 3G/4G/5G/6G", "Activa 125", "Dio", "Dio 125", "Aviator", "Grazia", "Cliq", "Activa e:", "QC1"], "TVS": ["Jupiter", "Jupiter 125", "NTorq 125", "Scooty Pep+", "Scooty Streak", "Wego", "Zest 110", "iQube Electric", "Orbiter"], "Suzuki": ["Access 125", "Burgman Street 125", "Burgman Street EX", "Avenis 125", "Swish 125", "Let's"], "Hero": ["Pleasure", "Pleasure+ Xtec", "Maestro", "Maestro Edge 110/125", "Destini 125", "Duet", "Vida V1 / VX2"], "Yamaha": ["Fascino 125 Fi Hybrid", "RayZR 125 Fi Hybrid", "Ray", "Alpha", "Aerox 155"], "Aprilia": ["SR 125", "SR 150", "SR 160", "Storm 125", "SXR 125", "SXR 160"], "Vespa": ["LX 125", "VX 125", "SXL 125/150", "VXL 125/150", "Elegante", "Notte", "Racing Sixties"], "Ola Electric": ["S1 Pro", "S1 Air", "S1 X", "S1 Z", "Gig"], "Ather": ["450X", "450S", "450 Apex", "Rizta"], "Bajaj": ["Chetak Electric", "Chetak 2901/35 Series", "Kristal"], "Kinetic / LML": ["Nova", "Zoom", "Italjet", "NV", "Trendy"]}, "bike": {"Hero / Hero Honda": ["Splendor+", "Splendor Pro", "Super Splendor", "HF Deluxe", "CD Dawn", "Passion", "Passion Pro", "Glamour", "Glamour Xtec", "Hunk", "Achiever", "Karizma", "Karizma ZMR", "Karizma XMR 210", "Xtreme 125R/160R/200R", "XPulse 200", "XPulse 210", "Mavrick 440"], "Bajaj": ["Pulsar 125/135/150/160/180/200/220F", "Pulsar NS125/160/200/400Z", "Pulsar RS200", "Pulsar N150/N160/N250", "Platina 100/110", "CT 100/110X", "Discover 100/125/135/150", "Avenger 150/160/180/200/220", "Dominar 250/400", "Freedom 125 CNG"], "Honda": ["CB Shine", "SP 125", "SP 160", "Unicorn", "CB Hornet 160R", "Hornet 2.0", "X-Blade", "Livo", "CD 110 Dream", "Dream Yuga", "CBR 150R", "CBR 250R", "CB300F", "CB350 / H'ness / RS", "NX200", "Transalp XL750", "Africa Twin"], "TVS": ["Apache RTR 160/180/200/310", "Apache RR 310", "Raider 125", "Star City+", "Sport", "Radeon", "Victor", "Phoenix", "Ronin"], "Royal Enfield": ["Classic 350", "Bullet 350", "Electra", "Thunderbird 350/500", "Meteor 350", "Hunter 350", "Goan Classic 350", "Himalayan 411/450", "Interceptor 650", "Continental GT 650", "Super Meteor 650", "Shotgun 650", "Bear 650"], "Yamaha": ["FZ / FZ-S / FZ-X", "YZF-R15 (V1–V4/M)", "MT-15", "FZ25 / Fazer 25", "Crux", "Libero", "Gladiator", "SZ-RR", "R3", "MT-03"], "Suzuki": ["Gixxer / Gixxer SF 150/250", "V-Strom SX 250", "Hayabusa", "Intruder 150", "Slingshot", "GSX-R1000"], "KTM": ["Duke 125/200/250/390", "RC 125/200/390", "Adventure 250/390"], "Jawa & Yezdi": ["Jawa 42 / Classic / Bobber", "Yezdi Roadster / Scrambler / Adventure"], "Triumph & Harley": ["Speed 400", "Scrambler 400X", "Tiger 660/900", "Street Twin / Bonneville", "Harley X440", "Iron 883", "Fat Bob"], "Kawasaki & EV Bikes": ["Ninja 300/400/500/650/ZX-10R", "Z650/Z900", "Revolt RV400", "Ultraviolette F77", "Oben Rorr", "Tork Kratos"]}, "car": {"Maruti Suzuki": ["Alto / Alto 800 / Alto K10", "Wagon R", "Swift", "Dzire / Swift Dzire", "Baleno", "Celerio", "Ignis", "Ritz", "Estilo / Zen", "A-Star", "Omni", "Eeco", "Ertiga", "XL6", "Brezza / Vitara Brezza", "Fronx", "Grand Vitara", "Jimny", "Invicto", "S-Cross", "Ciaz", "SX4", "Baleno Sedan", "Esteem", "Gypsy"], "Hyundai": ["Santro / Xing", "i10", "Grand i10 / Nios", "i20 / i20 N Line", "Aura", "Xcent", "Accent", "Verna", "Elantra", "Sonata", "Venue", "Creta", "Alcazar", "Tucson", "Exter", "Ioniq 5", "Getz", "Terracan"], "Tata Motors": ["Indica / Vista", "Indigo / Manza", "Nano", "Bolt", "Zest", "Tiago / Tiago.ev", "Tigor / Tigor.ev", "Altroz", "Punch / Punch.ev", "Nexon / Nexon.ev", "Harrier / Harrier.ev", "Safari / Storme / Dicor", "Hexa", "Sumo / Grande", "Curvv / Curvv.ev"], "Mahindra": ["Bolero / Bolero Neo", "Scorpio / Scorpio-N / Classic", "Thar / Thar Roxx", "XUV300 / XUV 3XO", "XUV400", "XUV500", "XUV700", "BE 6", "XEV 9e", "Marazzo", "Alturas G4", "TUV300", "KUV100", "Verito / Logan", "Quanto / NuvoSport", "Armada"], "Toyota": ["Innova / Innova Crysta / Hycross", "Fortuner", "Qualis", "Etios / Liva", "Glanza", "Urban Cruiser / Hyryder", "Taisor", "Camry", "Corolla Altis", "Hilux", "Vellfire", "Rumion"], "Honda": ["City", "Amaze", "Jazz", "Brio", "WR-V", "Elevate", "Civic", "Accord", "CR-V", "BR-V", "Mobilio"], "Kia": ["Seltos", "Sonet", "Carens / Clavis", "Syros", "EV6", "EV9", "Carnival"], "JSW MG Motor": ["Hector / Hector Plus", "Astor", "ZS EV", "Comet EV", "Windsor EV", "Gloster", "Cyberster"], "Volkswagen & Škoda": ["Polo", "Vento", "Virtus", "Taigun", "Tiguan", "Jetta", "Passat", "Octavia", "Laura", "Superb", "Fabia", "Rapid", "Slavia", "Kushaq", "Kylaq", "Kodiaq"], "Renault & Nissan": ["Duster", "Kwid", "Triber", "Kiger", "Pulse", "Scala", "Fluence", "Koleos", "Captur", "Lodgy", "Magnite", "Terrano", "Micra", "Sunny", "Kicks", "X-Trail"], "Ford & Chevrolet (Legacy 2001–2022)": ["Figo", "Freestyle", "Aspire", "EcoSport", "Endeavour", "Fiesta / Ikon", "Fusion", "Mustang", "Beat", "Spark", "Cruze", "Optra", "Aveo", "Enjoy", "Tavera", "Captiva"], "Luxury & EV (BMW, Merc, Audi, Jeep, BYD, VinFast)": ["BMW 3/5/7 Series, X1/X3/X5/X7, iX1/i7", "Mercedes C/E/S-Class, GLA/GLC/GLE/GLS, EQS", "Audi A4/A6/A8, Q3/Q5/Q7/Q8, e-tron", "Jeep Compass / Meridian / Wrangler", "BYD Atto 3 / Seal / eMAX 7 / Sealion", "VinFast VF 6 / VF 7"]}};

(function () {
  function populateVehicleDatalist() {
    const cat = window.PANCHTATTVA_VEHICLES;
    if (!cat) return;
    let dl = document.getElementById('ptVehicleModelsDatalist');
    if (!dl) {
      dl = document.createElement('datalist');
      dl.id = 'ptVehicleModelsDatalist';
      document.body.appendChild(dl);
    }
    const opts = [];
    ['scooty', 'bike', 'car'].forEach(type => {
      const brands = cat[type] || {};
      const labelType = type === 'scooty' ? 'Scooty' : (type === 'bike' ? 'Bike' : 'Car');
      Object.keys(brands).forEach(brand => {
        (brands[brand] || []).forEach(model => {
          opts.push(`<option value="${brand} ${model} (${labelType})"></option>`);
        });
      });
    });
    dl.innerHTML = opts.join('');
    document.querySelectorAll('input[id*="fuel" i][id*="model" i], input[id*="vehicle" i][id*="model" i], input[placeholder*="model" i][id*="fuel" i]').forEach(inp => {
      inp.setAttribute('list', 'ptVehicleModelsDatalist');
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(populateVehicleDatalist, 200));
  } else {
    setTimeout(populateVehicleDatalist, 200);
  }
})();


// =========================================================================
// FUEL TRACKER UPGRADE (v1.3.83) — Scoped Rate Banner, Aligned Pills & Mileage
// =========================================================================
(function () {
  const FUEL_RATES_KEY = 'pt_hyd_fuel_rates_v1';
  const DEFAULT_RATES = {
    petrol: 116.15,
    diesel: 104.23,
    cng: 115.00,
    date: '29 Dec 2026',
    source: 'Hyderabad Retail (6 AM IST)'
  };

  window.VEHICLE_MILEAGE_KMPL = {
    'Access 125': 47, 'Activa': 46, 'Activa 3G/4G/5G/6G': 46, 'Activa 125': 45,
    'Jupiter': 48, 'Jupiter 125': 47, 'NTorq 125': 42, 'Fascino 125 Fi Hybrid': 50,
    'RayZR 125 Fi Hybrid': 50, 'Dio': 46, 'Burgman Street 125': 46, 'Avenis 125': 46,
    'Splendor+': 62, 'HF Deluxe': 60, 'Super Splendor': 55, 'CB Shine': 55,
    'SP 125': 58, 'Unicorn': 50, 'Pulsar 125/135/150/160/180/200/220F': 42,
    'Apache RTR 160/180/200/310': 40, 'Classic 350': 35, 'Bullet 350': 35,
    'Meteor 350': 34, 'Hunter 350': 35, 'Himalayan 411/450': 30,
    'XUV500': 13.0, 'XUV700': 13.0, 'XUV300 / XUV 3XO': 15.5, 'Scorpio / Scorpio-N / Classic': 12.5,
    'Bolero / Bolero Neo': 14.0, 'Thar / Thar Roxx': 12.0, 'Swift': 19.0,
    'Dzire / Swift Dzire': 20.0, 'Baleno': 19.0, 'Wagon R': 19.5, 'Alto / Alto 800 / Alto K10': 21.0,
    'Ertiga': 16.5, 'Brezza / Vitara Brezza': 17.5, 'Grand Vitara': 19.0,
    'i20 / i20 N Line': 16.5, 'Creta': 15.0, 'Venue': 16.0, 'Verna': 16.5,
    'Nexon / Nexon.ev': 16.0, 'Punch / Punch.ev': 16.5, 'Altroz': 17.0,
    'Harrier / Harrier.ev': 13.5, 'Safari / Storme / Dicor': 13.0,
    'Innova / Innova Crysta / Hycross': 12.5, 'Fortuner': 11.0,
    'City': 16.0, 'Amaze': 17.0, 'Seltos': 15.0, 'Sonet': 16.0
  };

  window.getRefMileageLabel = (company, model, category) => {
    const val = window.VEHICLE_MILEAGE_KMPL && window.VEHICLE_MILEAGE_KMPL[model];
    if (typeof val === 'number') return `${company} ${model} • Ref mileage: ~${val} km/L (India real-world)`;
    return `${company} ${model} • Log full-tank fills for actual km/L`;
  };

  const todayIsoKey = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

  function getFuelRates() {
    try {
      const saved = JSON.parse(localStorage.getItem(FUEL_RATES_KEY) || 'null');
      if (saved && typeof saved.petrol === 'number' && typeof saved.diesel === 'number') {
        return Object.assign({}, DEFAULT_RATES, saved);
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_RATES);
  }
  window.getHydFuelRates = getFuelRates;

  function syncFuelRateInputs(rates) {
    if (!rates || typeof rates.petrol !== 'number') return;
    const badge = document.getElementById('fuelRefPriceBadge');
    if (badge) badge.textContent = `Hyd Ref: ₹${rates.petrol.toFixed(2)}/L`;
    const priceInp = document.getElementById('fuelPrice');
    if (priceInp) {
      if (!priceInp.dataset.ptBound) {
        priceInp.dataset.ptBound = '1';
        priceInp.addEventListener('input', () => { priceInp.dataset.ptUserEdited = '1'; });
      }
      if (!priceInp.dataset.ptUserEdited) {
        priceInp.value = rates.petrol.toFixed(2);
      }
    }
  }

  function syncRepoFuelRatesOnce() {
    if (window.__ptFuelRepoSynced) return;
    window.__ptFuelRepoSynced = true;
    fetch('./data/fuel-rates.json?t=' + Date.now(), { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data || typeof data.petrol !== 'number' || typeof data.diesel !== 'number') return;
        const cur = getFuelRates();
        const isManualToday = cur.source === 'Updated by User' && cur.savedDay === todayIsoKey();
        if (isManualToday) return;
        const merged = Object.assign({}, DEFAULT_RATES, data, { syncedDay: todayIsoKey() });
        try { localStorage.setItem(FUEL_RATES_KEY, JSON.stringify(merged)); } catch (e) {}
        syncFuelRateInputs(merged);
        if (typeof window.renderFuelBanner === 'function') window.renderFuelBanner();
      })
      .catch(() => {});
  }

  window.syncFuelBannerVisibility = () => {
    const banner = document.getElementById('ptHydFuelBanner');
    if (!banner) return;
    const fuelPanel = document.querySelector('[data-tool-panel="fuel"]');
    const isFuelActive = !!fuelPanel && !fuelPanel.classList.contains('hidden');
    banner.classList.toggle('hidden', !isFuelActive);
  };

  window.editHydFuelRates = () => {
    const cur = getFuelRates();
    const p = prompt('Enter Hyderabad Petrol price (₹/L):', String(cur.petrol));
    if (p === null) return;
    const d = prompt('Enter Hyderabad Diesel price (₹/L):', String(cur.diesel));
    if (d === null) return;
    const pn = parseFloat(p), dn = parseFloat(d);
    if (!isNaN(pn) && pn > 50 && !isNaN(dn) && dn > 50) {
      const next = {
        petrol: Number(pn.toFixed(2)),
        diesel: Number(dn.toFixed(2)),
        cng: cur.cng,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        source: 'Updated by User',
        savedDay: todayIsoKey()
      };
      try { localStorage.setItem(FUEL_RATES_KEY, JSON.stringify(next)); } catch (e) {}
      const priceInp = document.getElementById('fuelPrice');
      if (priceInp) delete priceInp.dataset.ptUserEdited;
      syncFuelRateInputs(next);
      window.renderFuelBanner();
    }
  };

  window.onFuelCategoryChange = (category) => {
    const cat = window.PANCHTATTVA_VEHICLES && window.PANCHTATTVA_VEHICLES[category];
    const compSel = document.getElementById('fuelCompanySelect');
    const modelSel = document.getElementById('fuelModelSelect');
    try { localStorage.setItem('pt_fuel_category_v1', category); } catch (e) {}
    if (!cat || !compSel) return;
    const brands = Object.keys(cat);
    compSel.innerHTML = '<option value="">Select Company</option>' + brands.map(b => `<option value="${b}">${b}</option>`).join('');
    if (modelSel) modelSel.innerHTML = '<option value="">Select Model</option>';
    if (typeof window.onFuelVehicleChange === 'function') window.onFuelVehicleChange();
  };

  window.renderFuelBanner = () => {
    const compSel = document.getElementById('fuelCompanySelect');
    if (!compSel) return;
    const host = compSel.closest('section, div[class*="glass"], form') || compSel.parentElement;
    if (!host || !host.parentElement) return;

    syncRepoFuelRatesOnce();
    const rates = getFuelRates();
    syncFuelRateInputs(rates);
    let banner = document.getElementById('ptHydFuelBanner');
    if (banner && banner.closest('button')) banner.remove(), banner = null;
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'ptHydFuelBanner';
      banner.className = 'mb-3 rounded-2xl p-3.5 border border-amber-400/35 bg-gradient-to-r from-amber-950/75 via-slate-900/90 to-sky-950/75 shadow-lg';
      const fuelPanel = document.querySelector('[data-tool-panel="fuel"]');
      if (fuelPanel) {
        banner.setAttribute('data-tool-panel', 'fuel');
        fuelPanel.parentElement.insertBefore(banner, fuelPanel);
      } else {
        host.parentElement.insertBefore(banner, host);
      }
    }
    banner.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2.5">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-xl shrink-0">⛽</span>
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-amber-200 tracking-wide truncate">Hyderabad Daily Fuel Rates</div>
            <div class="text-[10px] text-slate-300 truncate">${rates.date} • ${rates.source}</div>
          </div>
        </div>
        <button type="button" onclick="window.editHydFuelRates()" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-bold text-amber-200 border border-amber-300/30 whitespace-nowrap shrink-0">Edit Rate</button>
      </div>
      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="rounded-xl p-2 bg-orange-500/15 border border-orange-400/30">
          <div class="text-[9px] uppercase font-bold text-orange-200">Petrol</div>
          <div class="text-sm font-extrabold text-white font-mono">₹${rates.petrol.toFixed(2)}</div>
          <div class="text-[9px] text-slate-300">per litre</div>
        </div>
        <div class="rounded-xl p-2 bg-sky-500/15 border border-sky-400/30">
          <div class="text-[9px] uppercase font-bold text-sky-200">Diesel</div>
          <div class="text-sm font-extrabold text-white font-mono">₹${rates.diesel.toFixed(2)}</div>
          <div class="text-[9px] text-slate-300">per litre</div>
        </div>
        <div class="rounded-xl p-2 bg-emerald-500/15 border border-emerald-400/30">
          <div class="text-[9px] uppercase font-bold text-emerald-200">CNG</div>
          <div class="text-sm font-extrabold text-white font-mono">₹${Number(rates.cng || 115).toFixed(2)}</div>
          <div class="text-[9px] text-slate-300">per kg</div>
        </div>
      </div>
    `;

    if (!document.getElementById('ptFuelCategoryWrap')) {
      const wrap = document.createElement('div');
      wrap.id = 'ptFuelCategoryWrap';
      wrap.className = 'mb-2 space-y-1';
      const savedCat = localStorage.getItem('pt_fuel_category_v1') || 'scooty';
      wrap.innerHTML = `
        <label class="block text-[10px] font-bold uppercase tracking-wider text-amber-200 mb-1">1. Vehicle Type</label>
        <div class="grid grid-cols-3 gap-2" id="ptFuelCatPills">
          <button type="button" data-cat="scooty" onclick="window.setFuelCat('scooty')" class="h-10 rounded-xl text-xs font-bold border border-amber-400/40 bg-amber-500/20 text-amber-200 flex items-center justify-center gap-1 whitespace-nowrap">🛵 Scooty</button>
          <button type="button" data-cat="bike" onclick="window.setFuelCat('bike')" class="h-10 rounded-xl text-xs font-bold border border-white/15 bg-white/5 text-slate-200 flex items-center justify-center gap-1 whitespace-nowrap">🏍️ Bike</button>
          <button type="button" data-cat="car" onclick="window.setFuelCat('car')" class="h-10 rounded-xl text-xs font-bold border border-white/15 bg-white/5 text-slate-200 flex items-center justify-center gap-1 whitespace-nowrap">🚗 Car</button>
        </div>
        <select id="ptFuelCategorySelect" class="hidden"><option value="scooty">scooty</option><option value="bike">bike</option><option value="car">car</option></select>
      `;
      const slot = document.getElementById('ptFuelCategorySlot');
      if (slot) slot.appendChild(wrap);
      else compSel.parentElement.parentElement.insertBefore(wrap, compSel.parentElement);
      window.setFuelCat = (cat) => {
        const sel = document.getElementById('ptFuelCategorySelect');
        if (sel) sel.value = cat;
        document.querySelectorAll('#ptFuelCatPills button').forEach(b => {
          const active = b.dataset.cat === cat;
          b.className = active
            ? 'h-10 rounded-xl text-xs font-bold border border-amber-400/60 bg-amber-500/25 text-amber-200 flex items-center justify-center gap-1 whitespace-nowrap'
            : 'h-10 rounded-xl text-xs font-bold border border-white/15 bg-white/5 text-slate-200 flex items-center justify-center gap-1 whitespace-nowrap';
        });
        window.onFuelCategoryChange(cat);
      };
      window.setFuelCat(savedCat);
    }

    if (typeof window.setToolsSubTab === 'function' && !window.setToolsSubTab.__ptBannerHooked) {
      const __origSetToolsSubTab = window.setToolsSubTab;
      window.setToolsSubTab = function (subTab) {
        const res = __origSetToolsSubTab.apply(this, arguments);
        const banner = document.getElementById('ptHydFuelBanner');
        if (banner) banner.classList.toggle('hidden', subTab !== 'fuel');
        return res;
      };
      window.setToolsSubTab.__ptBannerHooked = true;
    }

    if (typeof window.setMoneyToolTab === 'function' && !window.setMoneyToolTab.__ptBannerHooked) {
      const __origSetMoneyToolTab = window.setMoneyToolTab;
      window.setMoneyToolTab = function (subTab) {
        const res = __origSetMoneyToolTab.apply(this, arguments);
        const banner = document.getElementById('ptHydFuelBanner');
        if (banner) banner.classList.toggle('hidden', subTab !== 'fuel');
        return res;
      };
      window.setMoneyToolTab.__ptBannerHooked = true;
    }

    setTimeout(window.syncFuelBannerVisibility, 30);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(window.renderFuelBanner, 150));
  } else {
    setTimeout(window.renderFuelBanner, 150);
  }
})();
