/*
 * MEGAREX release index — manually auditable data.
 * `direct` URLs point to a playlist/album stream seen in the supplied HTML.
 * Missing direct URLs intentionally fall back to a YouTube search URL.
 */
(function () {
  const direct = {
    "Ultra Hitech 01":"https://www.youtube.com/watch?v=GxlfW1qe_y8&list=PLBO2h-GzDvIa2768b2TL178Hi2bpuEIXi",
    "Ultra Hitech 02":"https://www.youtube.com/watch?v=zLlSlh0T4m8&list=PLBO2h-GzDvIbYq95Kagf50P-wfQWC27uU",
    "Ultra Hitech 03":"https://www.youtube.com/watch?v=_2T36mvBhkQ&list=PLBO2h-GzDvIYmS1env4QOBeHawMLS3Kkv",
    "Ultra Hitech 04":"https://www.youtube.com/watch?v=Y9-OSWeSpU0&list=OLAK5uy_lVKN6cFdyNI339LYNvDJm5cR7AtLV3Mew",
    "BASS AVENGERS 001":"https://www.youtube.com/watch?v=6j4C_ELtnfg&list=OLAK5uy_mQsrW46vUWTnY0IqQhqggn353JIlcUh3o",
    "BASS AVENGERS 002":"https://www.youtube.com/watch?v=wOvDeX-pqtI&list=PLBO2h-GzDvIaFhH5PYx4p8ca02lQBE61h",
    "BASS AVENGERS 003":"https://www.youtube.com/watch?v=iRvNFvkGmss&list=PLBO2h-GzDvIb-VspTYEsFwYgnOObUJDTL",
    "FÜGENE 01":"https://www.youtube.com/watch?v=QOLH2E2JkjQ&list=PLBO2h-GzDvIbVOAN35a1qncJaUfbgxtl8",
    "FÜGENE 02":"https://www.youtube.com/watch?v=pj5gMan8yIM&list=PLBO2h-GzDvIYAZDABUU3Kj7103ghAJgq0",
    "FÜGENE 03":"https://www.youtube.com/watch?v=sBRjaQIub_g&list=PLBO2h-GzDvIZjks5HWg0zh2WBzuTK_Mdk",
    "FÜGENE 04":"https://www.youtube.com/watch?v=iztSxYrAJ8Q&list=PLBO2h-GzDvIafbM93N80w3lfy4vJWeNZV",
    "FÜGENE Remixes":"https://www.youtube.com/watch?v=HgMGW3vjLVk&list=PLBO2h-GzDvIbPtRw2JOY_dOQ7UZEukpI-",
    "SPD GAR 001":"https://www.youtube.com/watch?v=-6YIG6_4504&list=PLBO2h-GzDvIaxZCoaaanmuDtWIlDKbs2Y",
    "SPD GAR 002":"https://www.youtube.com/watch?v=_2XVuSaPxEE&list=PLBO2h-GzDvIb_dCctlmei9YK_gzGNnBzY",
    "SPD GAR 003":"https://www.youtube.com/watch?v=1b7ofoBEIrg&list=PLBO2h-GzDvIYkFSUs8HSFUusn3WSCnErA",
    "NEURO JOURNEY":"https://www.youtube.com/watch?v=S_C0JptRuik&list=PLBO2h-GzDvIaemQpYXS8BPecieJuJz4yu",
    "epoqc 2021":"https://www.youtube.com/watch?v=JXaaQU8aRt4&list=PLBO2h-GzDvIbvwE7UoiYdU_zxQ6WlMFys",
    "epoqc 2025":"https://www.youtube.com/watch?v=eMlzxAZ08BM&list=PLBO2h-GzDvIbB1bRrF3_7vOFh6xeLT69Z",
    "TECHCORE EVANGELIX 01":"https://www.youtube.com/watch?v=KmcywoQjyGo&list=PLPKUmrgeihqxh6068iyJjM40e_lj5D5kQ",
    "TECHCORE EVANGELIX 02":"https://www.youtube.com/watch?v=KmcywoQjyGo&list=PLPKUmrgeihqxh6068iyJjM40e_lj5D5kQ",
    "TECHCORE EVANGELIX 03":"https://www.youtube.com/watch?v=hEv84QioIak&list=PLBO2h-GzDvIYv1Kla4kdNhrPGp2qEyx4O",
    "BeyondCORE EVANGELIX 01":"https://www.youtube.com/watch?v=aS6rxmgtbt8&list=PLBO2h-GzDvIbzviO6jzsQiFR2f7e9OfHs",
    "BeyondCORE EVANGELIX 02":"https://youtube.com/playlist?list=PLAt_WtLh_mQBci_BUlzAHM-SnkZxgU2Wa",
    "BeyondCORE EVANGELIX 03":"https://www.youtube.com/watch?v=TGbWhE20RMo&list=PLBO2h-GzDvIahw9A87cFCRTdgk5VprWQd",
    "FUTURE EVANGELIX 01":"https://www.youtube.com/watch?v=FTffkDyBJTk&list=PLBO2h-GzDvIZmWMLf-Rd-I7CfaF500Rs6",
    "HYPER EVANGELIX":"https://www.youtube.com/watch?v=QsM403G0YzM&list=PLBO2h-GzDvIYXND7mKb0mImhVENsEfJG3",
    "emome -Essential TranceStep CASE01-":"https://www.youtube.com/watch?v=YbtBZPMOQe0&list=PLBO2h-GzDvIbMGHYSCXESVWKRBUJlbFNa",
    "Hyper Glitch Hop -Level01-":"https://www.youtube.com/watch?v=I67s7eqlb20&list=PLBO2h-GzDvIZMlvPtU1nQxI1bOku0rkOk",
    "EUROBEAT Re:BIBLE 001":"https://www.youtube.com/watch?v=OFS3t1VkbsA&list=OLAK5uy_nWKT4_pwwZjyjHO2nxRrvDpaE30LdeKRE",
    "Jersey Club Re:BIBLE 01":"https://www.youtube.com/watch?v=VQ6xRWxDfpM&list=PLBO2h-GzDvIa-A58jNr9Kqq3keOkC7-lq",
    "FUNKY GABBER":"https://www.youtube.com/watch?v=F_VZkhLAm1U&list=PLBO2h-GzDvIaczfmg9klPnGXkP3hOfM9-",
    "ネオンストライド 001":"https://www.youtube.com/watch?v=k_lTFBU2xqA&list=PLBO2h-GzDvIatfFIMXu6vCc9s52YK-mKm",
    "ネオンストライド 002":"https://www.youtube.com/watch?v=M_HOvdeHRsg&list=PLBO2h-GzDvIaTHKwveHlDUgsJ27POp5EO",
    "encore -Emotional Vocal Pop 01-":"https://www.youtube.com/watch?v=mKug4j8hmIc&list=PLBO2h-GzDvIai1_N60b7ekDdam1CIhk1d",
    "encore -Emotional Vocal Pop 02-":"https://www.youtube.com/watch?v=cI-osbRujG4&list=PLBO2h-GzDvIbN4YRlUwL91ZeB6plqQIHD",
    "encore -Emotional Vocal Pop 03-":"https://www.youtube.com/watch?v=rqMI4pFTcH8&list=PLBO2h-GzDvIZSdn8E-ftyu9m3xyzrCjd8",
    "encore -Emotional Vocal Pop 04-":"https://www.youtube.com/watch?v=c6pUJjQcPNU&list=PLBO2h-GzDvIYGOWbsvCEYsZqLzE6A-0RU",
    "PSY DUBSTEP XPERIA":"https://www.youtube.com/watch?v=le4UkQZ_b8I&list=PLBO2h-GzDvIY1AXF1Z8dIHyTpUYLcoC57",
    "NRG NU ERA 2020":"https://www.youtube.com/watch?v=5lSerme4vvQ&list=PLBO2h-GzDvIa3N2snHKrnDti3HazqVFSD",
    "Tribal Frontier":"https://www.youtube.com/watch?v=oa1ksdWfVqw&list=PLBO2h-GzDvIa8wStCNqHQBwnTArU_OZ1t",
    "レイヴ大戦 20th Anniversary BEST COLLECTION 上":"https://www.youtube.com/watch?v=QoxDyZL9510&list=OLAK5uy_lMJTAJT4nmBixktFZKQPac4YX7JCIeYfc",
    "レイヴ大戦 20th Anniversary BEST COLLECTION 下":"https://www.youtube.com/watch?v=4oDLohe2Wyo&list=OLAK5uy_lJvcQ4nV_kzYkWmDy20PjKN1Z86qt-KWg",
    "DAZZLE":"https://www.youtube.com/watch?v=dxjhdujeDkg&list=PLfUC6toQQRmYJzRYtelyeeJdQlAcDa5oW"
  };

  const rows = [];
  const add = (title, year, type, series, artist, catalog) => rows.push({title, year, type, series, artist: artist || "Various Artists", catalog: catalog || ""});
  const seq = (base, nums, years, type="컴필레이션", artist="Various Artists") => nums.forEach((n, i) => add(`${base} ${n}`, years?.[i] || null, type, base, artist));

  seq("Rave Taisen Compilation Album", ["1st","2nd","3rd","4th","5th","6th","7th"], [2012,2013,2014,2015,2016,2017,2018]);
  seq("Ultra Hitech", ["01","02","03","04"], [2015,2016,2017,2018]);
  seq("BASS AVENGERS", ["001","002","003"], [2017,2017,2019]);
  seq("FÜGENE", ["01","02","03","04"], [2017,2018,2019,2020]);
  add("FÜGENE Remixes", 2018, "컴필레이션", "FÜGENE"); add("FÜGENE 05", 2025, "컴필레이션", "FÜGENE", null, "MRX-173");
  seq("SPD GAR", ["001","002","003","004","005"], [2018,2019,2020,2025,2026]);
  add("NEURO JOURNEY", 2018, "컴필레이션", "NEURO JOURNEY", null, "MRX-029");
  add("epoqc 2021", 2018, "컴필레이션", "epoqc"); add("epoqc 2025", 2019, "컴필레이션", "epoqc");
  seq("TECHCORE EVANGELIX", ["01","02","03","04"], [2019,2020,2022,2024]);
  seq("BeyondCORE EVANGELIX", ["01","02","03"], [2019,2020,2023]);
  add("FUTURE EVANGELIX 01", 2019, "컴필레이션", "EVANGELIX"); add("HYPER EVANGELIX", 2021, "컴필레이션", "EVANGELIX", null, "MRX-107");
  add("TECHCORE ESSENCE", 2023, "컴필레이션", "TECHCORE ESSENCE", null, "MRX-134");
  add("TECHCORE ESSENCE 2685", 2025, "컴필레이션", "TECHCORE ESSENCE", null, "MRX-166");
  add("TECHCORE ESSENCE 2686", 2026, "컴필레이션", "TECHCORE ESSENCE");
  add("Beyondcore ESSENCE", 2024, "컴필레이션", "Beyondcore ESSENCE", null, "MRX-153");
  add("Beyondcore ESSENCE 2685", 2025, "컴필레이션", "Beyondcore ESSENCE", null, "MRX-168");
  add("emome -Essential TranceStep CASE01-", 2019, "컴필레이션", "emome");
  add("Hyper Glitch Hop -Level01-", 2019, "컴필레이션", "Hyper Glitch Hop");
  add("EUROBEAT Re:BIBLE 001", 2019, "컴필레이션", "Re:BIBLE"); add("Jersey Club Re:BIBLE 01", 2020, "컴필레이션", "Re:BIBLE");
  add("FUNKY GABBER", 2019, "컴필레이션", "Genre Project", null, "MRX-051");
  seq("ネオンストライド", ["001","002"], [2019,2020]);
  seq("encore -Emotional Vocal Pop", ["01-","02-","03-","04-","05-","06-"], [2019,2020,2022,2023,2024,2026]);
  add("encore plus chapitre 01", 2020, "EP·특별반", "encore plus", "rejection / Mameyudoufu / So-Ma:p");
  add("PSY DUBSTEP XPERIA", 2020, "컴필레이션", "Genre Project"); add("NRG NU ERA 2020", 2020, "컴필레이션", "Genre Project");
  add("Tribal Frontier", 2020, "컴필레이션", "Genre Project"); add("DAZZLE", 2021, "컴필레이션", "Genre Project", null, "MRX-090");
  add("HiTECH ALLiON", 2024, "컴필레이션", "HiTECH", null, "MRX-147");
  add("レイヴ大戦 20th Anniversary BEST COLLECTION 上", 2022, "컴필레이션", "Rave Taisen");
  add("レイヴ大戦 20th Anniversary BEST COLLECTION 下", 2020, "컴필레이션", "Rave Taisen");
  add("RAVETAISEN ANTHEMZ 2023", 2023, "EP·특별반", "Rave Taisen", null, "MRX-132");
  add("RAVETAISEN ANTHEMZ ’24", 2024, "EP·특별반", "Rave Taisen");
  add("Stream Friendly 01", 2022, "EP·특별반", "Stream Friendly", "Mameyudoufu"); add("Stream Friendly 02", 2023, "EP·특별반", "Stream Friendly", "Mameyudoufu");
  add("Stream Friendly 03", 2025, "EP·특별반", "Stream Friendly", "Mameyudoufu", "MRX-167"); add("Stream Friendly MELOS", 2024, "EP·특별반", "Stream Friendly", "Mameyudoufu", "MRX-149");
  add("FUTURA", 2022, "컴필레이션", "FUTURA"); add("FUTURA II", 2023, "컴필레이션", "FUTURA");
  add("NECROMANCE", 2019, "컴필레이션", "Special Compilation", null, "MRX-010");
  add("CRITICAL MEGAREX", 2018, "컴필레이션", "Special Compilation", null, "MRX-027");
  add("MEGAREX EXPO 2019 SPRING ANTHEM", 2019, "EP·특별반", "Event Release", null, "MRX-045");
  add("たのしいメガレックス 新春号 午", 2026, "EP·특별반", "Promo Compilation", "Various Artists", "MRX-175");

  add("Beyond The Limits", 2014, "아티스트 앨범", "lapix album", "lapix", "MRX-005");
  add("Perfect Comes", 2015, "아티스트 앨범", "lapix album", "lapix", "MRX-009");
  add("CORE Signal", 2016, "아티스트 앨범", "lapix album", "lapix", "MRX-012");
  add("SHOWCASE", 2018, "아티스트 앨범", "Artist album", "Mameyudoufu", "MRX-032");
  add("innocent", 2018, "아티스트 앨범", "Artist album", "Such", "MRX-034");
  add("Texture", 2019, "EP·특별반", "Collaboration EP", "lapix × Mameyudoufu", "MRX-044");
  add("Trinity Force", 2019, "아티스트 앨범", "Artist best album", "Zekk", "MRX-041");
  add("Rizing Destruction", 2019, "아티스트 앨범", "lapix album", "lapix", "MRX-060");
  add("VK2", 2020, "아티스트 앨범", "Artist album", "Various / project release");
  add("RESTART", 2021, "EP·특별반", "Collaboration EP", "YUKIYANAGI & Sokudo!", "MRX-098");
  add("BOOT LOADER", 2021, "아티스트 앨범", "Artist album", "Mameyudoufu", "MRX-101");
  add("POWER", 2021, "아티스트 앨범", "Artist album", "Blacklolita", "MRX-096");
  add("Sorama", 2023, "아티스트 앨범", "Artist album", "YUKIYANAGI");
  add("Flying Method", 2023, "아티스트 앨범", "lapix album", "lapix", "MRX-130");
  add("パラフォビア", 2024, "아티스트 앨범", "lapix album", "lapix", "MRX-140");
  add("マリオネット", 2024, "아티스트 앨범", "lapix album", "lapix", "MRX-160");
  add("ARTURA", 2024, "아티스트 앨범", "Artist album", "ZoeEngine", "MRX-151");
  add("Windrunner EP", 2025, "EP·특별반", "Artist EP", "Synthion");
  add("Genexx Aura", 2025, "아티스트 앨범", "lapix album", "lapix", "MRX-170");
  add("Genexx Nova", 2026, "아티스트 앨범", "lapix album", "lapix", "MRX-180");

  window.MRX_RELEASES = rows.map((row, index) => {
    const found = direct[row.title];
    const query = encodeURIComponent(`MEGAREX ${row.title} ${row.artist} playlist`);
    const cover = window.MRX_COVERS?.[row.title] || null;
    return {...row, index: index + 1, linkType: found ? "direct" : "search", youtube: found || `https://www.youtube.com/results?search_query=${query}`, cover: cover?.image || "", coverPage: cover?.page || "", coverSource: cover?.source || ""};
  });
})();
