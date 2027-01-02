// Printed page numbers refer to the uploaded biology handout. Original notebook pages use a different index.
const biology=(()=>{
 const units=[
 ['CELLULA','細胞與顯微觀察','從倍率校正開始，辨認細胞樣本，再把膜的構造和物質進出連起來。'],
 ['ENERGIA','代謝與能量','追蹤碳、氧和能量的去向，再回頭判讀葉綠體實驗。'],
 ['DIVISIO','細胞分裂與生殖','用同一個 2n＝4 的細胞，一路追蹤到配子形成。'],
 ['HEREDITAS','孟德爾與人類遺傳','分清基因座數目、等位基因種類和表現方式，解讀血型與家系圖。'],
 ['MOLECULA','遺傳物質與基因表現','沿著 DNA、RNA、蛋白質找出每一步的模板與產物。'],
 ['EVOLUTIO','演化、物種與親緣樹','從族群變化、化石和分子證據，推論共同祖先。'],
 ['DIVERSITAS','生物分類與病毒','比較三域和五界，從細胞構造找分類依據。']
 ].map(([latin,name,lead],i)=>({id:i+1,latin,name,lead}))
 const scans=[8,24,36,41,45,79,91,92,93,96,103,107,108,149,150,155,156,163,167,171]
 const chapters=[]
 function add(unit,title,pages,refs,ids,summary,sections,ask,answer,art=''){
  chapters.push({i:chapters.length+1,unit,title,pages,refs,ids,summary,sections,ask,answer,art})
 }
 add(1,'顯微鏡與測微器','2–3、43–46',[45],[1,2,3],'換高倍物鏡後，標本跨的目鏡格數變多，每格代表的實際長度變小。',[
 ['誰先看見什麼','虎克看到軟木栓的空格，留下的主要是細胞壁。雷文霍克看見活的微生物。許萊登與許旺把植物和動物連到細胞學說，魏修補上細胞源自已有細胞的分裂。'],
 ['選工具，看目的','解剖顯微鏡適合看昆蟲外形。複式光學顯微鏡適合薄而透光的標本，成像上下左右顛倒。掃描式電子顯微鏡看表面，穿透式看內部微細構造。放大倍率提高，未必就能分開兩個相近的點。'],
 ['把目鏡的一格換成 μm','對齊兩把尺的刻線，數兩次重合之間的「間隔」。目鏡每格長度＝載物臺每格長度 × 載物臺格數 ÷ 目鏡格數。量標本時移走載物臺測微器，保留目鏡尺。同一目鏡下，換物鏡要重新校正。'],
 ['視野內怎麼找目標','先低倍對焦，將目標移到中央再換高倍。影像在右上角，就把玻片往右上推。物鏡放大 4 倍，視野直徑約剩 1/4，面積剩 1/16。單排細胞看直徑，鋪滿視野才看面積。']
 ],'載物臺每格 10 μm，6 格剛好對上目鏡 24 格。跨目鏡 12 格的細胞多長？','一格代表 60 ÷ 24＝2.5 μm，細胞長 30 μm。','scale')
 add(1,'細胞的化學組成與胞器','3–13',[8],[4,6,9],'從分子的組成辨認功能，再看它在細胞中經過哪些構造。',[
 ['組成單位不能混用',[['分子','主要構成','判讀線索'],['多醣','單醣','澱粉儲能，纖維素支撐'],['蛋白質','胺基酸','肽鍵連接，形狀影響功能'],['三酸甘油酯','甘油與脂肪酸','儲能，非重複單體聚合物'],['核酸','核苷酸','含糖、磷酸與含氮鹼基']]],
 ['分泌蛋白走哪一條路','核糖體合成多肽。典型分泌蛋白進入粗糙內質網後，由囊泡運至高基氏體修飾、分類，再經分泌囊泡送到細胞膜。平滑內質網參與脂質合成。溶體含分解酵素。'],
 ['膜的層數','核膜、粒線體和葉綠體各有兩層膜。內質網、高基氏體、液泡和溶體是單層膜構造。核糖體本身沒有膜，原核與真核細胞都可具有。'],
 ['P.8 漏掉的葉綠體','題目問「真核生物有而細菌沒有」時，葉綠體也符合。藍綠菌會光合作用，卻沒有葉綠體。若改問「所有真核細胞都有」，就不能選葉綠體。']
 ],'洋蔥鱗葉內表皮看不到葉綠體，能否排除植物細胞？','不能。鱗葉主要儲存養分。可再看細胞壁、大液泡及細胞排列，水蘊草葉片則適合看葉綠體。')
 add(1,'細胞膜、滲透與血液抹片','9–10、46–49',[],[5,4],'先判斷膜能讓什麼通過，再推水的移動與細胞形狀。',[
 ['一層膜有兩排磷脂','親水頭朝細胞內外的水溶液，疏水尾相對。氧與二氧化碳能直接擴散。離子通常需要膜蛋白。看見蛋白質參與運輸，還要判斷運輸方向和能量來源。'],
 ['比較跨膜移動',[['方式','方向','耗能'],['簡單擴散','順濃度梯度','不需'],['促進性擴散','順濃度或電化學梯度','不需'],['主動運輸','可逆著梯度移動','需直接或間接供能']]],
 ['水往哪裡走','等壓且溶質不能穿膜時，水由有效溶質濃度低的一側淨移向高的一側。紅血球放入低張液會膨脹，植物細胞因細胞壁產生膨壓。在高張液中，植物原生質體縮小，細胞膜可與細胞壁分離。'],
 ['抹片的三種角色','人類成熟紅血球無核，靠血紅素攜氧。白血球有核，參與免疫。血小板是細胞碎片，參與止血及凝血。口腔上皮用亞甲藍容易看到細胞核，血液抹片不要把小碎片當成細菌。']
 ],'離子經通道順著電化學梯度移動，一定要 ATP 嗎？','這是促進性擴散，通過通道本身不需要 ATP。建立原有梯度的幫浦則可能耗能。','membrane')
 add(2,'酵素、代謝與 ATP','19、27–29',[],[10,11],'先分清物質的合成與分解，再看能量如何轉移。',[
 ['同化與異化','同化把小分子合成較大分子，通常需要能量。異化分解有機物，釋出的部分能量可轉存於 ATP，其餘多以熱散失。ATP 水解能與細胞需要能量的反應偶聯。'],
 ['酵素改變速率','酵素降低活化能，加速達到平衡，不改變反應前後的自由能差與平衡位置。低溫使分子運動變慢，過高溫或極端 pH 則可能破壞活性部位的形狀。'],
 ['曲線停止上升的原因','固定酵素量，提高受質濃度，初速趨於平臺常因活性部位趨近飽和。若橫軸換成時間，產物量不再增加則可能是受質耗盡。先讀橫軸再解釋。']
 ],'兩組只有酵素量不同，受質等量且反應到相同終點，哪組產物多？','只改酵素量通常改變到達終點的時間。受質和反應終點相同，最終產物量相同。')
 add(2,'光合作用與葉綠體實驗','22–24',[24],[10],'光反應提供能量與還原力，固碳反應把無機碳納入有機物。',[
 ['分開追蹤氧和碳',[['階段','地點','主要變化'],['光反應','類囊體膜','水提供電子，釋出 O₂，形成 ATP、NADPH'],['固碳反應','葉綠體基質','利用 CO₂、ATP 和 NADPH 形成三碳糖等產物']]],
 ['示蹤原子只追一種元素','標記水中的氧，可以追到光合作用放出的氧氣。標記 CO₂ 中的碳，則追到醣類。B10 改成先標記葡萄糖，呼吸作用會讓部分標記碳回到 CO₂，植物也能再利用它。'],
 ['P.24 的藍色去了哪裡','DCPIP 是電子受體，氧化態呈藍色，被還原後褪色。四管都有 DCPIP。比較 A、C 來看光的影響。A 有葉綠體且照光，藍色褪去後呈淺綠色。C 有葉綠體但遮光，藍色和綠色混成深綠色。B、D 都缺少葉綠體，照光與否都呈藍色。']
 ],'固碳反應不直接吸收光，關燈後能一直進行嗎？','無法持續。光反應停止後，原有的 ATP 和 NADPH 會逐漸用完。','photo')
 add(2,'呼吸作用與兩種發酵','25–26',[],[11],'有沒有氧、在哪裡進行、最後留下什麼產物，要分開判斷。',[
 ['真核細胞如何取得 ATP','糖解作用在細胞質液，葡萄糖分成兩個丙酮酸，淨得 2 ATP。粒線體基質進行丙酮酸氧化與檸檬酸循環，產生 CO₂。內膜上的電子傳遞鏈以氧為最終電子受體，形成水。'],
 ['酵母菌做哪一種發酵',[['情況','主要產物','例子'],['酒精發酵','乙醇、CO₂','酵母菌釀酒、麵糰膨起'],['乳酸發酵','乳酸','部分乳酸菌、人類肌細胞'],['有氧呼吸','CO₂、水','有氧時的萌芽種子']]],
 ['比較實驗','發酵使 NAD⁺ 再生，讓糖解持續。標準酒精或乳酸發酵每個葡萄糖淨得 2 ATP，來自糖解。看到 CO₂ 只能排除單純乳酸發酵，還要驗氧氣消耗或乙醇才容易區分另外兩條路。']
 ],'暗處的植物會釋放 CO₂ 嗎？','會。活細胞晝夜都要進行呼吸作用。白天測得的氣體交換常是光合作用和呼吸作用的淨結果。')

 add(3,'細胞週期與染色體計數','31–35、41',[41],[7,15],'把一條染色體想成一個著絲點單位。複製後的兩條姊妹染色分體還連在一起。',[
 ['三個量分開記','n 表示一套染色體的條數。C 表示未複製的一套核 DNA 量。染色體條數看著絲點是否分開，雙股 DNA 分子數看染色分體數。以下都以每個細胞計。'],
 ['2n＝4 的有絲分裂',[['階段','染色體','DNA 分子','DNA 量'],['G₁ 期','4','4','2C'],['S 期後至中期','4','8','4C'],['後期，尚未分胞','8','8','4C'],['每個子細胞','4','4','2C']]],
 ['讀圖先畫細胞邊界','G₁ 生長，S 期複製 DNA，G₂ 準備分裂。前期染色體凝縮，中期排在赤道板，後期姊妹分離。後期若題目只問一極，就數那一極。動物以分裂溝分胞，植物形成細胞板。'],
 ['分化與幹細胞','同一個體不同類型的有核體細胞通常具有相同的基因組，表現的基因組合可以不同。幹細胞具有自我更新與分化潛能。']
 ],'S 期後的染色體在中期呈 X 形，為什麼 2n 仍等於 4？','只增加了 DNA 副本，著絲點還連著，細胞內仍是兩套共四條染色體。')
 add(3,'減數分裂與配子形成','35–38、41',[36,41],[13,15],'減Ⅰ分開同源染色體，減Ⅱ分開姊妹染色分體。兩次分裂之間沒有再複製 DNA。',[
 ['一長一短代表一套','設 2n＝4，兩對同源染色體分別是長的一對、短的一對。同源染色體的對應基因座相同，等位基因可以不同。3n＝6 代表三條長、三條短，同源染色體不易平均成對分配。'],
 ['每個細胞的變化',[['階段','套數','染色體條數','DNA 分子數'],['複製完成','2n','4','8'],['減Ⅰ完成','n','2','4'],['減Ⅱ完成','n','2','2']]],
 ['P.41 第 15 題的甲到戊','甲到乙複製 DNA，套數維持 2n，DNA 量從 2C 加倍成 4C。丙到丁進行減Ⅱ，套數維持 n，DNA 量從 2C 降至 C。丁變成戊只是精細胞分化成精子。'],
 ['變異從哪裡來','減Ⅰ前期同源染色體聯會，非姊妹染色分體之間可能互換片段。中期各對同源染色體的排列方向可獨立改變，增加配子組合。'],
 ['精子、卵與極體','初級精母細胞通常形成四個精細胞。卵母細胞的細胞質分配不均，大部分留給一個大細胞，其餘形成極體。人類排卵排出的是次級卵母細胞，通常在精子進入後完成減Ⅱ。']
 ],'減Ⅰ完成的一個子細胞，還有同源染色體成對存在嗎？','正常二倍體完成減Ⅰ後，每對只留一條。它仍有兩條姊妹染色分體，所以是 n、2C。','division')
 add(4,'分離律、獨立分配與機率','74–79',[79],[14,16],'先寫親代能產生的配子，再分清題目問基因型、表現型或配子種類。',[
 ['分離與獨立分配','Aa 的 A、a 隨同源染色體分離，在一般孟德爾條件下，各有一半配子攜帶其中一種。AaBb 的兩對基因獨立分配時，AB、Ab、aB、ab 各占 1/4。'],
 ['基因型和表現型','Aa × Aa 的 AA、Aa、aa 比例為 1：2：1。完全顯性時，前兩種表現相同，才合併成 3：1。兩個獨立、完全顯性且互不干擾的性狀，雙雜合自交才有典型 9：3：3：1。'],
 ['分開算，再相乘','AaBbCc 自交，求 A_ bb C_。三個條件依次是 3/4、1/4、3/4，獨立時相乘得 9/64。若問 Aa bb CC，第一項要改成 1/2，第三項改成 1/4。'],
 ['測交辨認未知親代','將顯性表現的 A_ 與 aa 交配。只要出現 aa，就知道未知親代能給 a。少量子代全顯性仍有抽樣誤差。']
 ],'AaBb 可產生四種配子，單一初級精母細胞一定會產生四種嗎？','不一定。若兩基因在不同染色體且不考慮互換，一次減數分裂只出現兩種組合。四種是很多次分裂的可能結果。')
 add(4,'複等位、等顯性與多基因','80–84、91',[91],[16,17],'P.91 第 12 題先數有幾個基因座，再看同一座上有哪些版本。',[
 ['用三個問題判斷',[['概念','要問什麼','例子'],['複等位','族群中同一基因座有幾種版本？','ABO 常見三種'],['等顯性','雜合子能否同時表現兩者？','AB 型同時有 A、B 抗原'],['不完全顯性','雜合子是否呈中間型？','紅花與白花雜交得粉紅花'],['多基因','一個性狀受幾個基因座影響？','簡化膚色模型']]],
 ['P.91 第 12 題的 AE','三對基因分別位於不同對染色體，可獨立分配。若每個大寫等位基因各加一份色素，AabbCc 和 aaBBcc 都有兩份。前者大寫分在兩座，後者集中在一座，效果仍可相同。'],
 ['P.91 第 12 題為何排除 B、C、D','ABO 的三種常見等位基因都在同一個基因座，所以 B 把複等位誤判成多基因。C 的 A 和 a 在同一對同源染色體的對應位置。D 把不同基因座上的 A、B、C 都有作用當成等顯性。等顯性要看同一基因座的兩種等位基因能否在雜合子中同時表現，例如 AB 型。']
 ],'族群有 Iᴬ、Iᴮ、i 三種等位基因，一個人可以同時有三種嗎？','一般二倍體個人在此基因座只有兩個拷貝。族群中的版本數，和個人持有的拷貝數要分開。')
 add(4,'ABO 血型與抗原抗體','83–84、91',[91],[17],'抗原是能被特異辨認的標記，抗體是能與對應抗原結合的蛋白質。先看題目檢測紅血球還是血漿。',[
 ['一般 ABO 模型',[['血型','可能基因型','紅血球表面','血漿抗體'],['A','IᴬIᴬ、Iᴬi','A','抗 B'],['B','IᴮIᴮ、Iᴮi','B','抗 A'],['AB','IᴬIᴮ','A、B','無抗 A、抗 B'],['O','ii','無 A、B','抗 A、抗 B']]],
 ['凝集判斷','把待測紅血球分別加入抗 A、抗 B 試劑。抗 A 那管凝集，表示紅血球有 A 抗原。若兩管都凝集，在一般模型下判為 AB 型。這和本人血漿裡有哪些抗體是兩個問題。'],
 ['從小孩反推親代','A 型與 B 型生下 O 型小孩，表示雙方都能給 i，所以親代為 Iᴬi 和 Iᴮi。四種血型各有 1/4 機會。每次生育都是新的組合。']
 ],'O 型紅血球沒有 A、B 抗原，代表完全沒有抗原嗎？','不代表。這裡只討論 ABO，紅血球上還可能有其他血型系統的抗原。')
 add(4,'性聯遺傳與家系判讀','85–93',[91,92,93],[13,14],'先沿父母到子女的染色體路徑走一遍，再判斷顯隱性。',[
 ['X 從誰來','人類一般 XY 模型中，兒子的 X 來自母親，Y 來自父親。女兒各得父母的一條 X。父親的 X 聯基因傳給所有女兒，不經 X 直接傳給兒子。'],
 ['看清楚分母','以 X 聯隱性為例，母親帶因、父親正常。已知是兒子，患病率為 1/2。若問生下一個患病兒子的機率，在男女機會相等下為 1/2 × 1/2＝1/4。'],
 ['性聯和聯鎖不同','性聯描述基因位於性染色體。X 上的基因與體染色體上的基因一般可獨立分配。兩個在同一條 X 上而且很近的基因才較常一起傳遞。'],
 ['P.92 第 16 題為什麼選 C','紅眼雜合雌果蠅 XᴿXʳ 與紅眼雄果蠅 XᴿY 交配。女兒都從爸爸得到 Xᴿ，全部紅眼。兒子從媽媽得到 Xᴿ 或 Xʳ，紅眼、白眼各半。若眼色與性別合併分類，紅眼雄、紅眼雌、白眼雄為 1：2：1。只按眼色則是 3：1。'],
 ['P.93 毛色題','X 連鎖的兩種毛色等位基因在雜合雌貓不同細胞中，可能因不同 X 染色體失活而形成色塊。第 24 題的純橘母貓給每個子代一條橘色 X。不呈橘色的公貓把另一種毛色的 X 給女兒，女兒全為玳瑁，兒子都呈橘色。']
 ],'父母都表現正常，女兒患病，還符合典型 X 聯隱性嗎？','若排除新突變等特殊情況，不符合。患病女兒需要從父親取得致病 X，父親也應表現。','family')
 add(5,'DNA 結構與半保留複製','94–99、107–108',[96,107,108],[7,8],'先確認題目給的是一股、整段雙股，還是一共幾對鹼基。',[
 ['核苷酸的三部分','核苷酸由磷酸、五碳糖與含氮鹼基組成。DNA 的糖是去氧核糖，RNA 是核糖。同股靠糖磷酸骨架相連，兩股之間由互補鹼基的氫鍵配對。'],
 ['P.96 的比例題','一般雙股 DNA 整體 A＝T、G＝C。共 100 個鹼基，若 G 有 20 個，則 C 有 20 個，A 和 T 各 30 個。這些等量關係不能直接套在其中一股。'],
 ['鹼基對與氫鍵','一段有 50 對鹼基的 DNA，有 100 個核苷酸。若其中 20 對是 G–C，其餘 30 對是 A–T，則氫鍵有 20 × 3 ＋ 30 × 2＝120 個。'],
 ['半保留是保留哪一半','兩股分離後各自作為模板，每個子代 DNA 有一舊股和一新股。重氮標記的 DNA 轉為輕氮供應後，第一代全是中間密度，第二代一半中間、一半輕。']
 ],'看到雙股核酸就能確定是 DNA 嗎？','不能只看股數。還要看五碳糖、T 或 U 等線索。部分 RNA 也可形成雙股。')
 add(5,'轉錄、轉譯與變異','100–109',[103,107,108],[8,9,29],'圈出模板股與方向，從 mRNA 的起始位置開始，每三個鹼基切一組。',[
 ['三種 RNA 各做一件事','mRNA 提供密碼子，tRNA 用反密碼子辨識並送來胺基酸，rRNA 和蛋白質構成核糖體，參與肽鍵形成。多肽是胺基酸以肽鍵連成的鏈。'],
 ['P.103 如何切密碼子','若模板為 3′–TAC AGG CGT TAC–5′，對應 mRNA 是 5′–AUG UCC GCA AUG–3′。共有四組，AUG 出現兩次，所以這段對應四個胺基酸、三種胺基酸。'],
 ['轉錄與複製的差別','同一個基因在一次轉錄中只讀一股，另一個基因可能使用相反股。DNA 複製時兩股各自當模板。轉譯讀 mRNA，遇到終止密碼子時不再接上胺基酸。'],
 ['序列改變的後果','多個密碼子可以指定同一胺基酸。鹼基替換可能同義、改變胺基酸或提早終止。蛋白質編碼區插入或缺失的鹼基數若非 3 的倍數，可能改變後續閱讀框。']
 ],'一條完整多肽含 50 個胺基酸，對應區域若包含一個終止密碼子，最少幾個核苷酸？','mRNA 需要 51 × 3＝153 個。起始密碼子已算在 50 個胺基酸內。','rna')
 add(5,'遺傳工程與實驗證據','110–118、187',[],[12],'看到實驗結果，先辨認量到的是 DNA、RNA 還是蛋白質。',[
 ['三種任務','限制酶辨認特定序列並切開 DNA，DNA 連接酶接合骨架，載體負責攜帶片段。檢出某段 DNA 只能支持序列存在，還不能證明能表現出有功能的蛋白質。'],
 ['粗萃取有哪些證據','清潔劑可破壞脂質膜。酒精中出現白色絲狀沉澱，只支持有物質析出，可能混有其他物質。B12 問的是如何確認果汁含水果 DNA，需有能辨認目標序列的證據。'],
 ['P.187 閱讀題延伸','PCR 用來放大特定 DNA 片段。題組若提供螢光曲線，在擴增效率與判讀門檻相近時，越早跨過相同門檻，通常表示起始目標量越多。先讀材料給的條件，再下結論。']
 ],'空白對照也出現訊號，能直接說樣本一定有目標嗎？','不能。要先排除污染或背景訊號，對照組能檢查推論是否成立。')

 add(6,'天擇、遺傳漂變與瓶頸效應','142–151、178',[149,150],[21,22],'一個族群裡，什麼性狀變多了？先分辨是繁殖優勢，還是隨機留下來的結果。',[
 ['達爾文和拉馬克怎麼解釋長頸','拉馬克用用進廢退、後天獲得性狀的遺傳解釋。達爾文的天擇從個體間原有的差異出發。若頸長可遺傳，長頸者在特定環境中留下較多可繁殖的後代，經多代後長頸比例就可能提高。'],
 ['變異、篩選與結果','突變可產生新等位基因，減數分裂與受精重新組合既有版本。突變方向不由個體需求指定。天擇作用在個體的表現型，演化可由族群跨世代的等位基因頻率變化來判讀。'],
 ['P.149 第 5、6 題要抓的動詞','「因為需要游泳，所以翅膀自行退化」帶有目的性。換成天擇的說法，要先有可遺傳的變異，再比較不同個體留下的後代數。環境能影響篩選結果，無法指揮個體產生正好需要的突變。'],
 ['三種頻率改變的機制',[['機制','題目線索','例子'],['天擇','某種可遺傳性狀提高繁殖成功率','深色樹幹上深色蛾較少被鳥發現'],['遺傳漂變','小族群的隨機抽樣效應','災害後倖存個體碰巧只帶部分版本'],['基因流動','個體或配子跨族群並成功繁殖','外來花粉讓本地植株結籽']]],
 ['瓶頸效應和創始者效應','原族群驟減後由少數倖存者繁衍，叫瓶頸效應。少數個體移到新地點建立族群，叫創始者效應。兩者都可能讓稀有的等位基因消失。']
 ],'災後族群恢復到一萬隻，遺傳多樣性就一定恢復了嗎？','不一定。倖存者缺少的等位基因，不會只靠增加後代數就自動回來。')
 add(6,'物種、生殖隔離與演化證據','156–162',[156],[23,24],'先看族群間能不能交換基因，再分辨外形相似來自共同祖先或相似的生活方式。',[
 ['物種的判準','生物學物種概念常以自然條件下能交配、產生可育後代，且和其他群體生殖隔離為判準。遇到化石、無性生殖生物，這個判準就有侷限。'],
 ['隔離發生在哪一步','繁殖季不同、求偶訊號不同，都可能阻止受精。騾已經出生但通常不育，屬受精後隔離。地理分隔會降低基因交流，分開的兩群未必已經成為不同物種。'],
 ['同一對動物也能有兩種答案',[['比較對象','線索','推論'],['鳥和蝙蝠的前肢骨架','基本排列相似','同源，承自共同祖先'],['鳥和蝙蝠的飛行翼','飛行功能分別演化','作為飛行器官屬同功'],['鯨的退化後肢骨','保留祖先構造的痕跡','痕跡構造，仍可能有其他功能']]],
 ['證據要能相互比對','化石與地層提供出現先後，生物地理分布能反映隔離歷史。分子證據要比較同源序列，並搭配多個性狀。只靠棲地或外觀容易受到趨同演化干擾。']
 ],'兩群鳥生活在不同島上，能直接判定為兩種嗎？','不能。先判斷是否已形成生殖隔離，或需要其他遺傳和形態證據。')
 add(6,'親緣樹怎麼讀','162–164、167、171',[163,167,171],[25,26],'手指從兩個末端往樹根走，第一次會合的節點就是最近共同祖先。',[
 ['先找樹根，再比節點','讀作（甲，（乙，（丙，丁）））。丙、丁最先會合，所以互為姊妹群。乙和丙、乙和丁都在同一個節點會合，兩組一樣近。'],
 ['旋轉樹枝不改親緣','把丙和丁上下交換，或把乙移到丙丁這一支的另一側，連接關係都沒改變。沒有時間或演化距離比例尺時，線段長短不能當作年代或差異量。'],
 ['P.167 薯蕷樹的陷阱','從日本薯蕷往回追，碰到淮山和家山藥時走到相同節點，兩者與日本薯蕷的親緣相同。大薯和假山藥則共享更近的祖先。'],
 ['共同衍徵','若某特徵在丙丁分岔前才出現，兩者都有，甲乙都沒有，這個特徵可支持丙丁成一群。四者都有的古老特徵無法單獨分辨哪兩個最近。'],
 ['看到「某群包含哪些物種」','從指定節點向末端走，收齊所有後代。圖中的乙、丙、丁加上它們的共同祖先可組成一個完整分支。現生甲也經歷了演化，不可直接當成乙的祖先。']
 ],'甲離乙畫得最近，所以甲和乙比甲和丁更親近嗎？','兩組都要走到最左側的同一分岔點才會合，親緣遠近相同。','tree')
 add(6,'演化史與植物分類','161–168',[167],[20,27,28],'把植物特徵依序拆成維管束、種子、花果三個問題，遇到陌生植物也能用表格反推。',[
 ['早期生命與氧氣','早期地球大氣中游離氧很少。藍綠菌等生物行產氧光合作用，氧先與環境中的還原物質反應，之後才逐漸累積。真核細胞出現後，多細胞生物又在不同支系中演化出來。'],
 ['內共生有哪些線索','粒線體與葉綠體都有自己的 DNA、核糖體及雙層膜。分子序列比較支持粒線體源自某支細菌，葉綠體與藍綠菌有共同起源。'],
 ['B27、B28 植物特徵表',[['類群','維管束','種子','花與果實'],['蘚苔植物','無真正維管束','無','無'],['蕨類，如鳥巢蕨','有','無','無'],['裸子植物，如銀杏','有','有','無'],['被子植物，如榕樹、大王椰子','有','有','有']]],
 ['銀杏外層看起來像果肉','果實通常由子房發育而來。銀杏的肉質外層是種皮的一部分，沒有包住胚珠的子房。看見種子只能先歸到種子植物。']
 ],'有維管束、靠孢子繁殖且不產生種子的鳥巢蕨，和銀杏共有哪項特徵？','兩者都有維管束。種子是區分它們的特徵。')
 add(7,'細菌、古菌與真核生物','8、154–156',[8,155,156],[19,20],'先問有沒有核膜，再查細胞壁成分和分子證據。只看有沒有細胞壁分不出三域。',[
 ['P.155–156 三域比較',[['比較','細菌域','古菌域','真核域'],['核膜包圍的細胞核','無','無','一般有'],['核糖體','有','有','有'],['膜狀胞器','一般無','一般無','有，如粒線體'],['細胞壁','多有肽聚糖','不含肽聚糖','植物含纖維素，真菌多含幾丁質，動物無'],['例子','大腸桿菌、藍綠菌','產甲烷古菌','變形蟲、酵母菌、動植物']]],
 ['古菌容易選錯的地方','古菌與細菌同屬原核型細胞。比較核糖體 RNA 序列可分出三域。依講義三域樹，古菌與真核生物較近。許多古菌有組蛋白，轉錄機制也與真核生物相似。細菌和古菌的主要染色體通常都是環狀，單看 DNA 形狀很難區分。古菌也生活在海洋、土壤等一般環境。'],
 ['五界與三域要分開看','傳統五界把原核生物合為一界，另有原生生物、真菌、植物與動物四界。三域系統將原核生物分成細菌、古菌兩域，其餘歸真核域。現代親緣分類中，傳統原生生物分散在多個支系。'],
 ['原生生物裡有真菌嗎？','傳統教材中的「類真菌原生生物」包括黏菌等，名稱描述相似的特徵。真正的真菌另屬真菌界。酵母菌即使是單細胞，也屬真菌。藍綠藻是藍綠菌的舊稱，屬細菌域。'],
 ['二名法','學名依序寫屬名和種小名，屬名第一字母大寫，種小名小寫，排版時兩詞用斜體。同屬必定同科，種小名相同則未必同種。']
 ],'單細胞、沒有核膜、能行產氧光合作用，最可能是什麼？','藍綠菌。它利用細胞內的光合膜進行光合作用，不需要葉綠體。')
 add(7,'病原體、病毒與細菌','175–177',[],[18,19],'病原體按能否致病來說，病毒按構造與增殖方式來辨認。',[
 ['病原體的範圍','能造成宿主疾病的因子可稱為病原體，包括某些病毒、細菌、真菌和原生生物等。大量細菌對人無害，也有許多細菌和宿主互利。'],
 ['B18 選哪些證據',[['線索','病毒','細菌'],['構造','核酸與蛋白質外殼，部分有套膜','有細胞膜、細胞質和核糖體'],['遺傳物質','基因組可以是 DNA 或 RNA','以 DNA 作為基因組，也有 RNA'],['蛋白質合成','仰賴宿主的核糖體','有自己的核糖體'],['增加數量','須利用活宿主細胞','多以二分裂繁殖']]],
 ['P.176 先分基因組和外層構造','講義中的腺病毒屬 DNA 病毒，流感病毒與菸草鑲嵌病毒屬 RNA 病毒。套膜只見於部分病毒。病毒沒有完整細胞構造，未納入這裡的三域系統。'],
 ['只給一個線索夠不夠','有 DNA 不能排除 DNA 病毒。有 RNA 也不能排除細菌的 mRNA 和 rRNA。若說「以 RNA 為基因組」就有區別力。只看必須在細胞內生活，也可能碰到專性細胞內寄生的細菌。']
 ],'觀察到某病原體有自己的核糖體，能判為一般病毒嗎？','不能。一般病毒沒有自己的核糖體。還需要其他構造證據，才能區分細菌和真核病原體。')

function figure(key){
  if(!key)return ''
  const ink='var(--primary)',alt='currentColor'
  const text=(x,y,s,size=14,color=alt)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle">${s}</text>`
  const line=(d,c=alt,w=1.5)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  const dot=(x,y,r=4,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const arrow=x=>line(`M${x} 63h27m-6 -5l6 5 -6 5`,ink,2)
  const circle=x=>`<circle cx="${x}" cy="63" r="47" fill="none" stroke="currentColor" stroke-opacity=".55"/>`
  let caption='',svg=''
  switch(key){
   case 'scale':
    caption='上下兩把尺對齊同一段距離。數刻線之間的格數，兩端都要對準。'
    svg=text(220,19,'目鏡測微器　24 格')+line('M40 38H400')+series(25,i=>line(`M${40+15*i} 38v${i%4?11:22}`))+line('M40 99H400',ink)+series(7,i=>line(`M${40+60*i} 99v-22`,ink,2))+text(220,125,'載物臺測微器　6 格 × 10 μm',14,ink)
    break
   case 'membrane':
    caption='親水頭朝向水溶液，疏水尾聚在膜內。離子可經特定通道穿過。'
    svg=text(220,18,'細胞外液')+series(18,i=>{
     const x=33+i*22
     return i===8||i===9?'':dot(x,40,7)+dot(x,102,7)+line(`M${x-3} 48v17l4 3M${x+3} 48v17M${x-3} 94V75M${x+3} 94V75l3 -2`)
    })+line('M201 40V102M239 40V102',ink,14)+line('M220 52V94m-6 -6l6 6 6 -6',alt,2)+dot(220,39,5,alt)+text(220,133,'細胞質液')
    break
   case 'photo':
    caption='追蹤元素時，水中的氧可進入 O₂，CO₂ 中的碳可進入醣。'
    svg=text(77,19,'光 ＋ 水')+text(363,19,'二氧化碳')+line('M77 27v18m-5 -5 5 5 5 -5M363 27v18m-5 -5 5 5 5 -5')+text(77,72,'光反應',19,ink)+text(363,72,'固碳反應',19,ink)+text(220,55,'ATP、NADPH')+line('M130 66H307m-6 -5 6 5 -6 5',ink,2)+line('M77 86v18m-5 -5 5 5 5 -5M363 86v18m-5 -5 5 5 5 -5')+text(77,126,'氧氣')+text(363,126,'三碳糖')
    break
   case 'division':{
    caption='以 2n＝4 為例。各階段只畫一個細胞，省略互換，長短代表不同對。'
    const pair=(x,c,single=false)=>[22,12].map((h,i)=>{
     const a=x+20*i-10
     return line(single?`M${a} ${63-h}v${2*h}`:`M${a-5} ${63-h}l10 ${2*h}m0 ${-2*h}l-10 ${2*h}`,c,3.8)
    }).join('')
    svg=circle(67)+circle(220)+circle(373)+pair(47,ink)+pair(87,alt)+arrow(129)+pair(220,ink)+arrow(282)+pair(373,ink,true)+text(67,133,'複製後  2n、4C')+text(220,133,'減Ⅰ後  n、2C')+text(373,133,'減Ⅱ後  n、C')
    break
   }
   case 'family':
    caption='看父親傳下哪一條性染色體。女兒得到父親的 X，兒子得到父親的 Y。'
    svg=text(220,24,'父親　XY',18)+line('M210 37L93 90m4 -9 -4 9 10 2',ink,2)+line('M230 37L347 90m-4 -9 4 9 -10 2',alt,2)+text(126,54,'X',18,ink)+text(314,54,'Y',18)+text(92,118,'女兒　XX',18,ink)+text(348,118,'兒子　XY',18)
    break
   case 'rna':
    caption='模板股和 mRNA 方向相反。讀 mRNA 要從 5′ 端往 3′ 端。'
    svg=text(54,30,'模板股')+text(54,85,'mRNA')+text(54,125,'胺基酸')+text(115,30,'3′')+text(115,85,'5′')+text(416,30,'5′')+text(416,85,'3′')+series(4,i=>{
     const x=155+73*i
     return text(x,30,['TAC','AGG','CGT','TAC'][i],18)+line(`M${x} 40v20m-4 -4 4 4 4 -4`)+text(x,85,['AUG','UCC','GCA','AUG'][i],18,ink)+text(x,125,['甲硫胺酸','絲胺酸','丙胺酸','甲硫胺酸'][i],13)
    })
    break
   case 'tree':
    caption='丙、丁先在節點 ③ 會合。乙和丙、乙和丁都在節點 ② 會合。'
    svg=line('M18 71H80V18H368M80 71V97H170V54H368M170 97V108H266V90H368M266 108V126H368',alt,2)+text(42,58,'樹根')+dot(80,71)+dot(170,97)+dot(266,108)+text(95,77,'①',18,ink)+text(186,90,'②',18,ink)+text(282,113,'③',18,ink)+series(4,i=>text(392,24+i*36,'甲乙丙丁'[i],17))
    break
  }
  return `<figure class="bioFig"><svg role="img" aria-label="${caption}" viewBox="0 0 440 144">${svg}</svg><figcaption>${caption}</figcaption></figure>`
 }
function init(){
 const of=id=>chapters.filter(c=>c.unit===id)
 const questions=c=>c.ids.map(n=>qBy('B'+pad(n))).filter(Boolean)
 const read=c=>`#bio/read/${c.i}`
 const unitLink=u=>`#bio/unit/${u.id}`
 const visited=()=>new Set(Array.isArray(db.bioSeen)?db.bioSeen:[])
 function catalog(){
  const item=(idx,title,n)=>({kind:'bio',idx,tierId:'B',roman:'IV',code:idx?'U.'+pad(idx):'BIO',badge:idx?pad(idx):'目',title,sub:n+' 篇'})
  return [item(0,'生物筆記總覽',chapters.length),...units.map(u=>item(u.id,u.name,of(u.id).length))]
 }
 function list(listed,seen){
  return listed.map(c=>`<div class="obRow" data-bio="${c.i}">
   <div class="obRowCode">${pad(c.i)}</div>
   <a class="obRowMain" href="${read(c)}"><span class="obRowTitle">${c.title}</span><p class="obRowExcerpt">${c.summary}</p></a>
   <div class="obRowAside"><span class="obStatus ${seen.has(c.i)?'ok':''}">${seen.has(c.i)?'已閱':'閱讀 →'}</span></div>
  </div>`).join('')
 }
 function clean(s){return s.normalize('NFKC').replace(/\s/g,'').toLowerCase()}
 function find(word){
  const query=clean(word)
  const landing=!!$('#bioUnits')
  if(landing)$('#bioUnits').hidden=!!query
  $('#bioList').hidden=landing&&!query
  let count=0
  app.querySelectorAll('[data-bio]').forEach(row=>{
   const c=chapters[+row.dataset.bio-1]
   const index=[units[c.unit-1].name,c.title,c.summary,c.pages,...c.sections.flat(3),c.ask,c.answer,...questions(c).map(q=>q.id)]
   row.hidden=!!query&&!clean(index.join('·')).includes(query)
   if(!row.hidden)count++
  })
  $('#bioEmpty').hidden=!!count
 }
 function directory(u){
  const seen=visited(),entries=u?of(u.id):chapters,n=entries.filter(c=>seen.has(c.i)).length
  const last=chapters.find(c=>c.i===db.bioLast)
  app.innerHTML=`<section class="bio obPage">
   <div class="obMain">
    <div class="obEyebrow"><a href="#library">圖書館</a> / <a href="#bio">BIOLOGIA</a>${u?' / '+u.latin:''}</div>
    <h1 class="obH1">${u?u.name:'生物筆記'}</h1>
    <div class="obMetaRow"><div class="obMetaLeft"><span>${u?'第 '+pad(u.id)+' 單元':units.length+' 大單元'}　·　${entries.length} 篇　·　已閱 ${n} 篇</span></div>
     ${u?'<a class="obGhostLink" href="#bio">← 全部主題</a>':last?`<a class="obGhostLink" href="${read(last)}">續讀 ${last.title} →</a>`:''}
    </div>
    <div class="obLead">${u?u.lead:'依講義印刷頁碼整理。先試答文末的自測題，再展開解析或回到原題練習。'}</div>
    <div class="obToolbar"><label class="obSearch"><input type="search" placeholder="${u?'搜尋本單元':'搜尋全部筆記，例如 ABO、減數分裂、B18'}" aria-label="搜尋生物筆記" oninput="biology.find(this.value)"></label></div>
    ${u?'':`<div id="bioUnits"><div class="obThemata">${units.map(t=>`<a class="obThemeRow" href="${unitLink(t)}"><span class="obThemeLatin">${t.latin}</span><span class="obThemeTitle">${t.name}</span><span class="obThemeCount">${of(t.id).length} 篇</span></a>`).join('')}</div>
     <div class="obThemataHead"><span class="obThemataLabel">考前 20 分鐘　·　每篇 4 分鐘</span></div>
     <div class="bioLinks">${[8,10,12,18,20].map(i=>`<a href="#bio/read/${i}">${chapters[i-1].title}</a>`).join('')}</div></div>`}
    <div class="obList" id="bioList" ${u?'':'hidden'}>${list(entries,seen)}</div>
    <p hidden id="bioEmpty" role="status">找不到符合的章節，試試較短的關鍵字。</p>
    <div class="obThemataFoot">
     <button class="obGhostLink" onclick="biology.scan(${scans[0]})">翻閱 ${scans.length} 張講義選頁 ↗</button>
     <button class="obGhostLink" onclick="go('book','B')">生物題庫 ↗</button>
     <a class="obGhostLink" href="#library">回到圖書館</a>
    </div>
   </div>
   <aside class="obRail"><a class="obDialBtn" href="${u?'#bio':'#library'}" aria-label="${u?'回生物筆記':'回到圖書館'}">${obDial(n*100/entries.length)}</a><div class="obDialMeta"><b>${pad(n)} / ${pad(entries.length)}</b>${u?u.latin:'BIOLOGIA'}</div></aside>
  </section>`
 }
 function paragraph(block){
  if(typeof block==='string')return `<p>${block}</p>`
  const [head,...rows]=block
  return `<div class="atTable"><table><thead><tr>${head.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(t=>`<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 }
 function chapter(c){
  const u=units[c.unit-1],qs=questions(c),notes=[...new Set(qs.map(q=>q.p).filter(Boolean))]
  const seen=visited()
  seen.add(c.i);db.bioSeen=[...seen];db.bioLast=c.i;save()
  const prev=chapters[c.i-2],next=chapters[c.i]
  app.innerHTML=`<section class="bio obPage is-reading obEarthRead">
    <article class="obMain">
     <div class="obEyebrow"><a href="#bio">生物筆記</a> / <a href="${unitLink(u)}">${u.name}</a> / ${pad(c.i)}</div>
     <h1 class="obH1">${c.title}</h1>
     <div class="obMetaRow"><div class="obMetaLeft"><span>講義 P.${c.pages}</span></div>
      <div class="bioLinks">${c.refs.map(p=>`<button onclick="biology.scan(${p})">看原頁 P.${p} ↗</button>`).join('')}</div>
     </div>
     <div class="atBody">
      <p class="bioNote">${c.summary}</p>
      ${c.sections.map(([title,block],i)=>`<h2>${title}</h2>${paragraph(block)}${i===0?figure(c.art):''}`).join('')}
      <h2>合上筆記，試著回答</h2>
      <details><summary>${c.ask}</summary><p>${c.answer}</p></details>
      <div class="bioLinks"><button onclick="biology.practice(${c.i})">重練 ${qs.map(q=>q.id).join('、')} →</button>
      ${notes.map(p=>`<button onclick="readBook(${p},'B')">手寫筆記第 ${p} 頁 ↗</button>`).join('')}</div>
     </div>
     <footer class="obChFoot">
      <div>${prev?`<a class="obChNav" href="${read(prev)}"><small>← 上一篇</small><span>${prev.title}</span></a>`:''}</div>
      <a class="obGhostLink" href="${unitLink(u)}">單元目錄</a>
      <div>${next?`<a class="obChNav is-next" href="${read(next)}"><small>下一篇 →</small><span>${next.title}</span></a>`:'<a class="obGhostLink" href="#bio">回生物筆記</a>'}</div>
     </footer>
    </article>
    <aside class="obVolWrap"><div class="obVolumen" role="navigation" aria-label="生物卷目">
     <div class="obVolHead">VOLUMEN · 卷目</div>
     ${units.map(t=>`<div class="obVolGroup">
      <a class="obVolUnit ${t===u?'on':''}" href="${unitLink(t)}"><span>${t.name}</span><span class="obVolCnt">${of(t.id).length}</span></a>
      ${t===u?`<div class="obVolList">${of(t.id).map(x=>`<a class="obVolItem" href="${read(x)}" ${x===c?'aria-current="page"':''}>${x.title}</a>`).join('')}</div>`:''}
     </div>`).join('')}
     <div class="obVolFooter"><a href="#bio">生物筆記總覽</a><a href="#library">回到圖書館</a></div>
    </div><a class="obCompactDial" href="#bio" aria-label="回生物筆記">${obDial(100*seen.size/chapters.length,true)}</a></aside>
   </section>`
 }
 function practice(i){
  const c=chapters[i-1]
  if(c)start(questions(c),'生物 · '+c.title)
 }
 function scan(p){
  const i=scans.indexOf(p)
  if(i<0)return
  const title='生物講義 P.'+p
  modal.className='reader'
  modal.setAttribute('aria-label',title)
  modal.innerHTML=`<div class="readerHead">
   <button class="square" aria-label="關閉原頁" onclick="modal.close()">${icon('close')}</button>
   <select aria-label="選擇生物原頁" onchange="biology.scan(+this.value)">${scans.map(n=>`<option value="${n}" ${n===p?'selected':''}>生物講義 P.${n}</option>`).join('')}</select>
   <button class="timeKey" aria-label="計時器" onclick="studyTimer.open()">${studyTimer.button()}</button>
   <button class="link" id="magnify" onclick="enlarge()">${icon('search')} 放大</button></div>
   <div id="leaf"><img src="biology/${p}.webp" alt="${title}" onclick="enlarge()"></div>
   <div class="readerFoot"><button class="outline" onclick="biology.scan(${scans[i-1]||p})" ${i===0?'disabled':''}>上一張</button><span>${i+1} / ${scans.length}</span><button class="outline" onclick="biology.scan(${scans[i+1]||p})" ${i===scans.length-1?'disabled':''}>下一張</button></div>`
  if(!modal.open)modal.showModal()
  modal.onkeydown=e=>{
   if(e.target.tagName==='SELECT'||$('#leaf').classList.contains('big'))return
   if(e.key==='ArrowRight')scan(scans[i+1])
   if(e.key==='ArrowLeft')scan(scans[i-1])
  }
  modal.onclose=()=>{modal.className='';modal.onclose=modal.onkeydown=null;modal.removeAttribute('aria-label')}
 }
 function render(){
  const [,mode,id]=location.hash.split('/')
  const c=chapters.find(x=>x.i===+id)
  if(mode==='read'&&c)chapter(c)
  else directory(mode==='unit'?units.find(u=>u.id===+id):null)
 }
 return {units,catalog,render,find,scan,practice}
}
return init()
})()
