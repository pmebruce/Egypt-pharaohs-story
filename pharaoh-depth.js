(() => {
  // 每章：[一個關鍵問題, 證據能說到哪裡, 出處清單]（第五批精簡版）
  const studies = {
    narmer: [
      ["一個關鍵問題","南北統一，是一場勝利還是幾代人的累積？那爾邁活躍時，尼羅河谷已出現能動員資源、跨地區交換的政治中心。這也是考古材料比王表上的單一開國日期更複雜的原因。"],
      ["證據能說到哪裡","那爾邁調色板兩面分別畫出戴白冠和紅冠的君主，可支持「統一王權已成為重要主張」，畫面細節卻無法逐一對應某場戰役。後世傳說的開國者美尼斯，也未必能和那爾邁完全畫上等號。"],
      [
        ["埃及博物館｜那爾邁調色板","https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/"]
      ]
    ],
    djoser: [
      ["一個關鍵問題","石造王陵如何從低矮的馬斯塔巴變成六階高塔？階梯金字塔經多次擴建才形成六階輪廓，並非一開始就依最後的形狀完成。因此這項創新同時屬於工程史與政治史。"],
      ["證據能說到哪裡","園區內的院落與王權更新儀式有關；院內南墓可能帶有象徵用途，確切功能仍有不同解讀。印和闐與工程密切相連，但後世把他塑造成賢者和醫治神，是長期追憶的結果。"],
      [
        ["埃及觀光暨古物部｜階梯金字塔建築群","https://egymonuments.gov.eg/en/monuments/the-step-pyramid-complex-of-djoser/"],
        ["埃及觀光暨古物部｜階梯金字塔虛擬導覽","https://egymonuments.gov.eg/en/news/a-virtual-tour-through-the-step-pyramid-complex-of-djoser"]
      ]
    ],
    sneferu: [
      ["一個關鍵問題","為什麼同一位國王要連造三座金字塔？彎曲金字塔起初以約 54 度往上砌，上段改成約 43 度；北邊約一公里的紅金字塔一開始就用 43 度，通常被視為第一座成功完成的平滑斜面金字塔。"],
      ["證據能說到哪裡","巴勒莫石是第五王朝刻製的年鑑，記有造船、攻掠努比亞與運回四十船木材等事，但數字無法查證，也沒寫出目的。學者把遠征與工程連在一起，是推論；美杜姆是否由前任胡尼始建，仍有爭議。"],
      [
        ["Breasted 1906｜巴勒莫石斯尼夫魯條目英譯（archive.org）","https://archive.org/details/ancientrecordsof01brea/page/65/mode/1up"],
        ["Wikipedia｜Bent Pyramid（彎曲金字塔）","https://en.wikipedia.org/wiki/Bent_Pyramid"],
        ["Wikipedia｜Red Pyramid（紅金字塔）","https://en.wikipedia.org/wiki/Red_Pyramid"],
        ["Wikipedia｜Meidum（美杜姆）","https://en.wikipedia.org/wiki/Meidum"]
      ]
    ],
    khufu: [
      ["一個關鍵問題","沒有現代機具，大金字塔的工地如何運轉？紅海岸瓦迪傑爾夫出土的梅勒日誌，記錄船隊自圖拉運送石灰岩至古夫工程區，直接提供水運與班組運作的線索。"],
      ["證據能說到哪裡","日誌能說明部分石材的來源與水路運輸，卻無法單靠它確定每一層巨石如何升到塔身高處；施工坡道的形狀與使用方式仍有不同模型。用確定的運輸紀錄檢查推估，比選一種看起來合理的重建更有用。"],
      [
        ["Tallet 與 Marouard｜瓦迪傑爾夫港口與梅勒紙草（Near Eastern Archaeology 77.1，2014）","https://www.jstor.org/stable/10.5615/neareastarch.77.1.0004"]
      ]
    ],
    pepi2: [
      ["一個關鍵問題","一位幼主如何靠地方官員維持王朝運作？第六王朝末期，王室透過地方官員維持徵收、運輸與遠征，但地方精英也逐漸累積人脈和資源。"],
      ["證據能說到哪裡","阿斯旺附近的哈爾胡夫墓保存了一封歸於年幼佩皮二世的王室書信，顯示官員會把王室往來刻進自己的墓中。古王國為何瓦解，仍需比對證據；乾旱常被討論，但區域證據與事件先後尚待釐清。"],
      [
        ["全球埃及博物館｜佩皮二世與哈爾胡夫","https://globalegyptianmuseum.org/glossary.aspx?id=291"]
      ]
    ],
    mentuhotep2: [
      ["一個關鍵問題","軍事統一之後，如何讓地方精英重新合作？第十一王朝的門圖霍特普二世以南方底比斯為基地，最終壓倒北方的赫拉克利奧波利斯勢力；軍事勝出只是起點。"],
      ["證據能說到哪裡","頭銜、葬地和官員的自述，可幫我們辨認誰進入了新王朝的政治網絡。但考古記錄在各地分布不均，因此過程通常比傳統王表的朝代分界更難畫線。"],
      [
        ["Wikipedia｜Mentuhotep II","https://en.wikipedia.org/wiki/Mentuhotep_II"],
        ["牛津大學 Griffith Institute｜代爾巴哈里發掘資料","https://egyptartefacts.griffith.ox.ac.uk/node/1074/"]
      ]
    ],
    senusret3: [
      ["一個關鍵問題","他究竟葬在達舒爾，還是阿拜多斯？達舒爾墓室缺乏可確認的王室遺骸，石棺狀況也讓研究者考慮阿拜多斯才是葬地，而阿拜多斯另有一處大型地下王墓與祭祀建築。"],
      ["證據能說到哪裡","陵墓、祭儀場所與實際埋葬三者如何對應，目前仍有疑問。這一時期常被描述為中央加強控制，但各地情況不同，需用邊境碑文、地方墓葬與官員頭銜交叉比對。"],
      [
        ["大都會藝術博物館｜達舒爾金字塔群","https://www.metmuseum.org/ja/essays/the-pyramid-complex-of-senwosret-iii-in-the-cemeteries-of-dahshur"],
        ["倫敦大學學院｜辛努塞爾特三世資料","https://www.ucl.ac.uk/museums-static/digitalegypt/chronology/senusretIII.html"]
      ]
    ],
    ahmose1: [
      ["一個關鍵問題","統一之後，王朝如何撐住南北兩條戰線？北方有以阿瓦里斯為都的希克索斯，南方還要處理努比亞；水運和人力補給能否維持，比一次決戰更影響統一能否持久。"],
      ["證據能說到哪裡","埃爾卡布軍人雅赫摩斯（伊巴娜之子，與法老同名）的墓傳記，記有阿瓦里斯戰事、進攻沙魯亨與南征，但那是士兵視角，著眼戰利品與嘉獎。法老的原始葬地與遺體移置經過，仍有不同研究解釋。"],
      [
        ["Breasted, ARE II, p. 7（埃巴納之子雅赫摩斯自傳）","https://archive.org/details/ancientrecordsof02brea_0/page/7/mode/1up"],
        ["Archaeological Institute of America｜雅赫摩斯工程發掘","https://archive.archaeology.org/0107/abstracts/abydos.html"],
        ["芝加哥大學東方研究所（今 ISAC）2002–03 年報｜阿拜多斯（Harvey；原連結已失效，Wayback 存檔）","https://web.archive.org/web/20250328021721/https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/02-03_Abydos.pdf"]
      ]
    ],
    hatshepsut: [
      ["一個關鍵問題","一位攝政王后如何成為法老？圖特摩斯二世去世後，她先以攝政身分處理政務，之後採用法老頭銜、與圖特摩斯三世共同在位；雕像也由女性王室造型逐步改採傳統法老服飾和假鬍鬚。"],
      ["證據能說到哪裡","後來部分雕像被拆毀、王名遭改刻，但抹除的時間和範圍並不一律，部分痕跡還出現在圖特摩斯三世在位較後期。繼承、王統記憶與宗教因素都要考慮，現有材料不足以把動機縮成單一的私人報復。"],
      [
        ["埃及觀光暨古物部｜哈特謝普蘇特祭殿","https://egymonuments.gov.eg/monuments/hatshepsut-temple/"],
        ["牛津大學 Griffith Institute｜底比斯西岸祭殿","https://egyptartefacts.griffith.ox.ac.uk/node/1074/"]
      ]
    ],
    thutmose3: [
      ["一個關鍵問題","在城外打贏了，美吉多為何仍須圍城？卡納克的戰事記錄說他率軍穿過狹窄路線，在城外取勝後仍須圍城；冒險部署與取得城鎮投降，是風險和所需時間都不同的兩件事。"],
      ["證據能說到哪裡","卡納克銘文以法老如何得勝為主，屬王室記事；物資和戰利品清單才留下行政線索。後續遠征把埃及影響帶進更北的敘利亞，但邊界隨軍事強弱與地方關係改變，勢力範圍只能概略看待。"],
      [
        ["卡納克銘文譯本｜圖特摩斯三世戰事記錄","https://peachf.org/images/Literature/WdLitSacredBooksEarly02Horne-254-495.pdf"]
      ]
    ],
    amenhotep3: [
      ["一個關鍵問題","國王為什麼把婚事和獵獅刻在聖甲蟲上？他發行過五組大型紀念聖甲蟲，記下與泰伊成婚、獵野牛、十年射殺獅子 102 頭、迎娶米坦尼公主與為泰伊鑿湖；Breasted 說，就目前所知只有他這樣做。"],
      ["證據能說到哪裡","泰伊的父母沒有王族頭銜，名字卻一再寫在聖甲蟲上；Breasted 指出，她是第一位名字被固定寫進國王正式稱號的王后。《阿瑪納書信》只保存了他與各地統治者的部分往來，不是完整紀錄。"],
      [
        ["Breasted 1906｜紀念聖甲蟲英譯（archive.org）","https://archive.org/details/ancientrecordsof02brea_0/page/344/mode/1up"],
        ["Wikipedia｜Tiye（泰伊）","https://en.wikipedia.org/wiki/Tiye"]
      ]
    ],
    akhenaten: [
      ["一個關鍵問題","阿頓崇拜能稱為「一神教」嗎？阿頓得到排他性的王室支持，部分傳統神名也曾遭抹除，但官方祭祀、個人信仰、圖像用語與後世一神教的定義並不完全重合。"],
      ["證據能說到哪裡","阿瑪納的住家與私人物件顯示，官方推行阿頓崇拜後，民間信仰仍有延續與變化。皇家墓後來的遷葬與個別遺骸身分，則需和墓的原本用途分開判讀。"],
      [
        ["Amarna Project｜新都的邊界石刻","https://www.amarnaproject.com/amarna-the-place/boundary-stelae/"],
        ["Amarna Project｜皇家墓","https://www.amarnaproject.com/amarna-the-place/royal-tomb/"],
        ["Amarna Project｜城市考古","https://www.amarnaproject.com/about-amarna/"]
      ]
    ],
    tutankhamun: [
      ["一個關鍵問題","復興碑所說的神廟衰敗，有多少是政治宣傳？卡納克的復興碑形容先前神廟衰敗，並宣告朝廷重整神像、祭祀與人力，是政策轉向的直接證據，卻也以鮮明對比強化正當性。"],
      ["證據能說到哪裡","碑文對前朝混亂的描述，需與考古材料互相核對；具體施政有多少由年幼的他主導，還要考慮宰輔、將領與神職人員。死因則各有研究假說，謀殺或戰車事故都不足以視為定論。"],
      [
        ["Digital Karnak｜圖坦卡門復興碑","https://digitalkarnak.ucsc.edu/restoration-stela-of-tutankhamen/"],
        ["埃及觀光暨古物部｜圖坦卡門墓 KV62","https://egymonuments.gov.eg/monuments/tomb-of-tutankhamun/"]
      ]
    ],
    seti1: [
      ["一個關鍵問題","刻在牆上的戰史，能當歷史讀到什麼程度？塞提一世的戰役主要靠卡納克多柱大廳北外牆的浮雕流傳，畫出北西奈沿路設有水井的要塞、與夏蘇人的戰鬥，以及獻俘給阿蒙。"],
      ["證據能說到哪裡","浮雕是王室宣傳、用語誇張，但沿路要塞與地名仍是研究「荷魯斯之路」的重要材料。阿拜多斯王表刻有七十多位先王，卻略去分裂時期君主、阿瑪納諸王與女性國王，反映他承認的正統王系，而非完整名單。"],
      [
        ["Breasted 1906｜卡納克戰爭浮雕英譯（archive.org）","https://archive.org/details/ancientrecordsof03brea_0/page/52/mode/1up"],
        ["Wikipedia｜Abydos King List（阿拜多斯王表）","https://en.wikipedia.org/wiki/Abydos_King_List"]
      ]
    ],
    ramesses2: [
      ["一個關鍵問題","卡迭石一戰，是勝利還是僵局？在位第五年，埃及部隊一度因西臺突襲陷入危機，最後未能奪下卡迭石；神廟浮雕卻把法老畫成在混亂中恢復秩序的人。"],
      ["證據能說到哪裡","浮雕畫面與實際的領土結果、締約過程，服務於不同目的，要分開看。多年後他與西臺王哈圖西里三世締約，埃及與西臺傳下的版本各有稱謂與敘事，兩邊對讀比只看一方更完整。"],
      [
        ["聯合國｜埃及與西臺和約複製品","https://www.un.org/ungifts/replica-peace-treaty-between-hattusilis-and-ramses-ii"],
        ["埃及觀光暨古物部｜阿布辛貝遺址","https://egymonuments.gov.eg/en/archaeological-sites/abu-simbel"]
      ]
    ],
    ramesses3: [
      ["一個關鍵問題","所謂「海上民族」到底是誰？拉美西斯三世在位時，東地中海多地經歷政權瓦解、戰爭與人口移動；埃及銘文把來犯者分成不同名稱，後世才概稱「海上民族」。"],
      ["證據能說到哪裡","麥迪納特哈布的浮雕是重建戰事的重要材料，但畫面安排、題銘與王權宣傳的用途都要考慮；各群體的來源、行動路線與彼此關係仍有爭論。戰後王家工匠口糧延誤引發停工，則顯示宮廷供應的壓力。"],
      [
        ["劍橋大學 Fitzwilliam Museum｜拉美西斯三世與石棺","https://fitzmuseum.cam.ac.uk/explore-our-collection/highlights/context/stories-and-histories/ramesses-iii"],
        ["埃及觀光暨古物部｜底比斯遺跡群","https://egymonuments.gov.eg/en/world-heritage/ancient-thebes-and-its-necropolis"]
      ]
    ],
    piye: [
      ["一個關鍵問題","皮耶的勝利碑是戰史，還是統治資格的宣告？碑文敘述他向北進兵、攻下包括孟菲斯在內的要地並接受地方統治者臣服，也強調淨身、祭祀與對戰馬的關注，把戰事寫成履行神命。"],
      ["證據能說到哪裡","這是庫施王室自己的版本。北方諸侯臣服後，多個地方權力中心仍然存在；皮耶返回南方後，他與後繼者如何維持在埃及的統治，需要分成不同階段理解。"],
      [
        ["勝利碑｜英文譯本與參考版本","https://www.attalus.org/egypt/piye.html"]
      ]
    ],
    psamtik1: [
      ["一個關鍵問題","不靠一場決戰，塞易斯的統治者如何把影響延伸到底比斯？庫施勢力退去、亞述介入埃及後，各地統治者仍握有自己的資源；尼托克麗絲收養碑則列出她獲得的供養與資產。"],
      ["證據能說到哪裡","收養碑記載他的女兒進入底比斯阿蒙神的女性神職繼承體系，顯示朝廷也透過宗教職位、土地與地方家族安排來鞏固權力，而不只靠征服。這個政權也同時對外保持聯繫、對內回顧舊傳統。"],
      [
        ["Breasted｜收養碑英譯，卷四","https://opusmagnum.org/wp-content/uploads/2018/05/Ancient-Records-of-Egypt-4.pdf"],
        ["Egypt Exploration Society｜塞易斯考古","https://www.ees.ac.uk/resource/sais.html"]
      ]
    ],
    nectanebo2: [
      ["一個關鍵問題","奈克塔內布二世如何取得王位？前任泰奧斯為籌措戰費加稅並徵用神廟財產，引起不滿，尤其是祭司；奈克塔內布二世得到支持而稱王，泰奧斯逃往波斯宮廷。"],
      ["證據能說到哪裡","學者認為，他之後大量資助神廟，也可能是建立篡位者正當性的方式。狄奧多羅斯記載的兵力數字出自約三百年後，只宜當概數，他把失敗歸咎於缺乏統兵經驗，也是後世的評斷。"],
      [
        ["Diodorus 16.47–51（LacusCurtius，Sherman 英譯）","https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/16C*.html#47.5"],
        ["Wikipedia｜Nectanebo II（奈克塔內布二世）","https://en.wikipedia.org/wiki/Nectanebo_II"]
      ]
    ],
    ptolemy1: [
      ["一個關鍵問題","一位馬其頓總督如何成為法老？托勒密要同時向馬其頓軍隊、希臘城市與埃及地方神廟建立正當性；約前 311 年的《總督碑》以埃及神廟可理解的方式記錄土地與神祇事務，早於他正式採用王號。"],
      ["證據能說到哪裡","這份材料顯示他在頭銜改變前，就已經營地方關係。亞歷山卓的燈塔、學術機構與藏書事業歷經數代，不宜全算在開國君主一人的統治期；他晚年讓托勒密二世參與共治，則是安排繼承。"],
      [
        ["埃及觀光暨古物部｜托勒密時期概覽","https://egymonuments.gov.eg/historical-periods/ptolemaic-period/"],
        ["密西根大學研究論文｜《總督碑》與埃及地方政治","https://deepblue.lib.umich.edu/bitstream/handle/2027.42/107318/preater_1.pdf"]
      ]
    ],
    cleopatra7: [
      ["一個關鍵問題","流傳最廣的克麗奧佩脫拉故事，有多少是後人改寫的？許多故事經過羅馬作者、戲劇與後世影視改寫；她與凱撒、安東尼的合作，其實涉及王室地位、軍事資源與東地中海的領土安排。"],
      ["證據能說到哪裡","亞歷山卓發行的錢幣與王室稱號，是同時期的王室自我表述，但也有理想化的政治功能，需與後世敘事分開讀。她的墓址至今沒有可確認的考古定位。"],
      [
        ["科羅拉多大學藝術博物館｜亞歷山卓錢幣","https://www.colorado.edu/project/expressionsofidentity/coins-display-cu-art-museum"],
        ["Live Science｜克麗奧佩脫拉墓址與證據","https://www.livescience.com/where-is-cleopatra-tomb.html"]
      ]
    ]
  };
  const panel = document.getElementById('pharaoh-depth');
  const content = document.getElementById('pharaoh-depth-content');
  let currentId;
  window.renderPharaohDepth = chapter => {
    const study = studies[chapter.id];
    if (!study || currentId === chapter.id) return;
    currentId = chapter.id;
    const blocks = document.createDocumentFragment();
    for (const [title, copy] of study.slice(0, -1)) {
      const section = document.createElement('section');
      const heading = document.createElement('h4');
      const paragraph = document.createElement('p');
      heading.textContent = title;
      paragraph.textContent = copy;
      section.append(heading, paragraph);
      blocks.append(section);
    }
    const sources = document.createElement('details');
    sources.className = 'depth-sources';
    const toggle = document.createElement('summary');
    toggle.textContent = '出處';
    const list = document.createElement('ul');
    for (const [label, url] of study.at(-1)) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = label;
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      row.append(link);
      list.append(row);
    }
    sources.append(toggle, list);
    blocks.append(sources);
    content.replaceChildren(blocks);
    panel.hidden = false;
  };
})();
