/**
 * AI時代團隊知識庫 — 擴充式全域關鍵字檢索索引（以「每本書」為單位）
 * 新增下一本書時，只需在 AITKB_SEARCH_INDEX 陣列追加該書物件即可自動納入首頁與簡報全域搜尋。
 */
window.AITKB_BOOKS_FALLBACK = [
  {
    id: 'flash-teams',
    code: 'BOOK-01',
    title: '閃速團隊',
    subtitle: 'AI時代按需組建、計算驅動的彈性組織與團隊協作革命',
    author: '[美] 梅利莎·瓦倫丁、[美] 邁克爾·伯恩斯坦',
    category: 'AI時代組織與協作',
    status: 'published',
    deck_url: 'decks/flash-teams.html',
    slides_count: 18,
    duration_min: 15,
    svg_count: 8,
    summary:
      '史丹佛管理學家與計算機科學家聯手提出：當 AI 與平台將交易成本壓至趨近於零，團隊不再受限於固定部門與漫長磨合，而是透過「角色清晰度、源代碼思維、鳥瞰式領導與六大 AI 原則」，在數分鐘內集結全球專家並動態適配複雜專案。',
    tags: [
      '閃速團隊',
      '角色清晰度',
      '交易成本',
      'Foundry',
      '源代碼思維',
      '拉取請求',
      '鳥瞰式領導',
      'DreamTeam',
      '組織樂高',
      'AI模擬推演',
    ],
    meeting_date: '2026-12-28',
  },
  {
    id: 'hr-deepseek',
    code: 'BOOK-02',
    title: 'HR如何高效利用DeepSeek',
    subtitle: '生成式 AI 賦能招募、績效、培訓與人資流程自動化實戰',
    author: '徐飛',
    category: 'AI人資實務工具',
    status: 'planned',
    deck_url: null,
    slides_count: 0,
    duration_min: 15,
    svg_count: 0,
    summary:
      '待整理：聚焦 HR 日常場景（JD撰寫、履歷篩選、面試題庫、員工培訓與數據分析）之 DeepSeek 提示詞工程與工作流落地。',
    tags: ['DeepSeek', 'HR自動化', '提示詞工程', '人資轉型'],
    meeting_date: null,
  },
  {
    id: 'ai-big-freeze',
    code: 'BOOK-03',
    title: 'AI「大凍結」與人才梯隊重構',
    subtitle: '企業不裁員也不補人背後的中高階主管斷層危機與應對',
    author: '王伯達（經理人／《算力時代》專題）',
    category: 'AI人才梯隊戰略',
    status: 'planned',
    deck_url: null,
    slides_count: 0,
    duration_min: 15,
    svg_count: 0,
    summary:
      '待整理：解析 AI 導致初階職位「資深化」與組織「柱狀化」現象，設計保留新人練功任務與 AI 複核機制的人才培育藍圖。',
    tags: ['AI大凍結', '人才梯隊', '初階職位', '組織柱狀化'],
    meeting_date: null,
  },
];

window.AITKB_SEARCH_INDEX = [
  {
    bookId: 'flash-teams',
    bookCode: 'BOOK-01',
    bookTitle: '閃速團隊',
    deckUrl: 'decks/flash-teams.html',
    slides: [
      {
        no: 1,
        section: '封面',
        title: '《閃速團隊》：AI 時代按需組建、計算驅動的彈性組織革命',
        keywords: '閃速團隊 Flash Teams 梅利莎瓦倫丁 邁克爾伯恩斯坦 史丹佛 協作的設計者',
        content:
          '史丹佛管理學者梅利莎·瓦倫丁與計算機科學家邁克爾·伯恩斯坦十年研究結晶。AI 時代領導者應從「圍繞固定團隊追求效率」，轉向「圍繞具體問題按需集結內外部專家、重新設計人機互補與隨需而變的協作結構」。',
      },
      {
        no: 2,
        section: '全書架構',
        title: '全書以「交易成本趨零」為起點，透過「組織機制創新 × 六大 AI 原則」重構未來團隊',
        keywords: '全書架構 金字塔原理 科斯 交易成本 第一部分 第二部分 超越身臨其境',
        content:
          '第一部分（Ch 01–11）解決「陌生專家如何立刻高效配合」：極速集結、角色清晰度、源代碼思維、鳥瞰領導與協作修復。第二部分（Ch 12–17）解決「如何用 AI 算力倍增效能」：AI 閃速匹配、組織樂高、DreamTeam 微干預、模擬推演、早期預警與永續行會生態。',
      },
      {
        no: 3,
        section: 'Ch 01 範式轉移',
        title: '當 AI 與平台將交易成本壓至趨近於零，單一決策者 6 週即可集結 30 人專家團落地複雜系統',
        keywords: '科斯 交易成本 馬克 急診室 6週 30人 HIPAA Foundry Upwork 埃森哲 1/8 消失中的美國股份公司',
        content:
          '諾貝爾獎得主羅納德·科斯指出企業存在是為降低市場搜尋與簽約成本；如今數位平台與 AI 使交易成本趨零。急診科醫生馬克零工程背景，靠 Foundry 6 週集結 30+ 專家建成符合 HIPAA 的創傷系統；埃森哲托里恩·戴爾以預期 1/8 成本完成研討會門戶。1996–2015 美國上市公司由 8000 家縮至 4000+ 家。',
      },
      {
        no: 4,
        section: 'Ch 02 專家豐裕',
        title: '從「專家稀缺」轉向「專家豐裕」：將招募從 14–25 天壓縮至 14–25 分鐘，並善用 1 天原型止損',
        keywords: '專家稀缺 專家豐裕 14-25天 14-25分鐘 Catalant 1天視覺原型 內部借調 Atlassian Meta 黑客月',
        content:
          '凡可透過電腦交付的專業（軟件、UI/UX、財務戰略、創意視頻、AI標註）皆可按需調用。Catalant 迅速組建麥肯錫＋玩具反斗城＋亞馬遜 3 人組；伯恩斯坦用 3 位設計師 1 天做出視覺原型及時止損；企業內部亦可透過借調（Atlassian）、黑客月（Meta）與醫院會診打造內部閃速團隊。',
      },
      {
        no: 5,
        section: 'Ch 03 角色即算法',
        title: '陌生專家跳過數月磨合期的核心機制，是「角色清晰度」與「單一信息源（SSOT）」動態文檔',
        keywords: '角色清晰度 角色探索 單一信息源 SSOT LIOs 決策軌跡 曼谷劇組 急診室 GitHub Atlassian Dropbox',
        content:
          '如同電影劇組與醫院急診室依角色先後順序瞬間協同，閃速團隊在聘用前即界定專業角色、匯報線與協作接口。無固定辦公地點組織（LIOs：GitHub、Atlassian、Dropbox）靠三大鐵律協作：SSOT 單一信息源、可審計決策軌跡、授權式自主決策。',
      },
      {
        no: 6,
        section: 'Ch 04 極速招聘',
        title: '結構化招聘啟事與「預審專家池＋匹配模式」雙軌並進，可在中位數 14 分鐘兼顧速度與品質',
        keywords: '匹配模式 申請模式 預審專家池 招聘大廳 14分鐘 Upwork Gigster 試做篩選 A.Team 算法偏差',
        content:
          'Upwork 數百萬條數據顯示，需求寫得是否清晰（3–5 項必備技能、工時與範圍）與承包方素質同等重要。先以申請模式或付費小型試做建立預審專家池，再開放匹配模式即可於中位數 14 分鐘徵召到位，並須評估工作風格適配度與防範黑箱算法偏見。',
      },
      {
        no: 7,
        section: 'Ch 05 協作環境',
        title: '做好開工啟動與共享工作站設計，能縮短 40% 交付時間並激發跨角色親社會補位',
        keywords: '團隊啟動 Good Kickoff 親社會行為 哈克曼 閉環溝通 共享工作站 40% 專屬隊列 Foundry 時間線',
        content:
          '瓦倫丁急診室實驗：僅設「共享工作站」即縮短患者離院時間 40%；「專屬隊列」比「集中隊列」更能激發共同擔責。透過 Foundry 按角色展開時間線與四策略（獎勵團隊績效、認可協作、閉環溝通、虛擬共享工作站），讓職業行為自然有序。',
      },
      {
        no: 8,
        section: 'Ch 06 動態適應',
        title: '複雜專案從第一天起就會偏離計畫，必須捨棄寫死工作流、將專家佈建為分散式「放哨雷達」',
        keywords: '動態適應 精確指令挑戰 過程知識光譜 艾米埃德蒙森 注意力挑戰 隱藏檔案練習 放哨雷達',
        content:
          '「精確指令挑戰」（三明治塗果凍）證明文字指令永遠無法寫死所有意外。早期固定工作流在工程師更換語言後瞬間報廢。面對「過程知識光譜」的新穎高不確定任務，須克服個體盲視與群體隱藏檔案陷阱，將專家定位為情境感知的「放哨雷達」。',
      },
      {
        no: 9,
        section: 'Ch 07 源代碼思維',
        title: '把組織架構當作「可版本控制的源代碼」，以拉取請求（PR）實現日均 4 次的有序進化',
        keywords: '源代碼思維 分支 Branch 拉取請求 Pull Request PR 審核 合併 25分鐘補位 68% 中層 22% 一線 300次調整',
        content:
          '將角色、層級、任務與工作流編碼為組織源代碼，借鑑 Git 執行「分支→編輯→PR→審核→合併」。實戰中 25 分鐘完成 UX 專家補位；3 個 6 週組織中位數日均合併 4 次 PR（馬克團隊 6 週調 300+ 次），變更來源 68% 來自中層、22% 來自一線、不到 10% 來自 CEO。',
      },
      {
        no: 10,
        section: 'Ch 08–09 鳥瞰領導與連接點',
        title: '閃速團隊仍需有效層級：管理者以「鳥瞰視角」兜底剩餘複雜度，並居於「連接點」聯動全局',
        keywords: '鳥瞰式領導 視角差 剩餘複雜度 SOW 工作交接 連接點位置 Linking Pin 把點連起來 鮑勃薩頓 拉裡佩奇',
        content:
          '拉裡·佩奇讓 100 名工程師直報一人以失敗告終。成功項目經理是團隊黏合劑：翻譯模糊需求為 SOW、兜底無人認領的剩餘複雜度、把關交接時機與版本並拉回公共頻道。在多團隊組織中，居於「連接點位置」的管理者透過「把點連起來」與「重新協商具體承諾」駕馭跨組連鎖反應。',
      },
      {
        no: 11,
        section: 'Ch 10–11 修復與透明規則',
        title: '棄用「權力錯覺」懲罰，改採「非責難式協作修復、後臺修復」與開源透明評分防範聲譽膨脹',
        keywords: '權力錯覺 非責難式反饋 後臺修復 透明規則 聲譽膨脹 90%五星 B12 Orchestra Gigster Karma 迴旋鏢效應',
        content:
          'Upwork 成敗差異不在問題多寡，而在能否以非責難反饋與私訊「後臺修復」取代拒付與差評威脅。MIT 十年研究揭露五星評分膨脹從 33% 飆至近 90%；B12 用「一張幻燈片講透 AI 影響」，Gigster 開源 Karma 評分證明「簡單、公開、一致的透明規則」最能贏得專家信任。',
      },
      {
        no: 12,
        section: 'Ch 12 AI 閃速匹配',
        title: '從「一次聘一人」躍升為「一次性招募整支團隊」，多目標加權匹配讓任務產出與點擊率翻倍',
        keywords: 'AI閃速匹配 團隊意識 貪心算法 隨機搜索 期望價值 Huddler 2倍產出 2倍點擊率 5倍速 聲譽40% 成本30% 熟悉度15% 多樣性15%',
        content:
          'Upwork 1,800 萬人使 3 人組合高達 9.71×10²⁰ 種。AI 同時優化個人（聲譽40%、成本30%）與團隊目標（熟悉度15%、多樣性15%）並乘以接受概率。史丹佛 Huddler 實驗（200+人）：產出 2 倍、點擊率 2 倍、組建快 5 倍。同時須防範隔離團隊、黑箱不滿與權重未公開三大紅線。',
      },
      {
        no: 13,
        section: 'Ch 13 組織樂高',
        title: '將任務與角色拆解為標準化「組織樂高」與 TeamHub 模板庫，讓 AI 自動組裝並預警架構風險',
        keywords: '組織樂高 TeamHub 閃速團隊庫 Gigster 120個功能標籤 MIT流程手冊 管理模擬器 4倍耗時 95%勝率',
        content:
          '每個「組織樂高」任務組件標明做什麼、誰來做、耗時、輸入與產出。Gigster 將過往產品拆出 120 個功能標籤，簽約即自動部署 GitHub、開 Slack 並徵才。AI 管理模擬器可預警「此結構恐耗時 4 倍」或「相似結構 95% 成功」，企業可先從內部模板庫「搜尋＋微調」起步。',
      },
      {
        no: 14,
        section: 'Ch 14 AI 協作優化',
        title: '結合「時間受限多臂老虎機（DreamTeam）」與「半開放網絡輪換」，節奏化微干預讓績效躍升 38%–46%',
        keywords: '微干預 助推 Nudge Perceptyx 83% Humu 8% DreamTeam 倒U形曲線 38%-46% 網絡輪換 Hive Mozilla 前10分鐘',
        content:
          'Perceptyx 助推讓參與率從 7% 躍升至 83%，Humu 讓 5,000 人呼叫中心生產力 +8%。DreamTeam（135 人／35 隊）證明 AI 必須配合「項目中期倒 U 形變革窗口」控制節奏，表現超越其他各組 38%–46%；Hive 網絡輪換則在核心穩定與遠距跨界間取得創意最優解。',
      },
      {
        no: 15,
        section: 'Ch 15–16 模擬推演與早期預警',
        title: '投入預算前先用生成式智能體沙盤預演並陪練衝突，開局 3 分鐘即能以 88% 準確率預警團隊分裂',
        keywords: 'Smallville 生成式智能體 情人節派對 Rehearsal 利益權利權力 2倍 1/3 早期預警 3分鐘 88% 70秒 92% 平行世界 後悔藥 話語多樣性',
        content:
          'Smallville 智能體可試跑 100–1,000 次提前暴露協作斷點；Rehearsal 以「利益—權利—權力」框架陪練，讓合作策略翻倍、對抗策略降至 1/3。史丹佛語言預警僅憑開局 3 分鐘群聊即以 88% 準確率揪出高分裂風險（70 秒／92% 識出最佳隊），「平行世界」匿名重啟讓再合作意願提升 5/6 標準差。',
      },
      {
        no: 16,
        section: 'Ch 17 永續生態',
        title: '電腦正在成為「分配工作的工具」，必須結合公平報酬、便攜福利、微型實習與專業行會防範數字血汗工廠',
        keywords: '分配工作的工具 蹦床資本主義 數字血汗工廠 Daemo Fair Work Alia 便攜福利 微型實習 眾包行會 25% 15000項 歐盟平台工作者指令',
        content:
          '美國 38% 人口曾從事自由職業（貢獻 1.25 萬億美元）。須破解剋扣工資、起步難、階梯斷裂與士氣低落四大危害：Fair Work 目標時薪、Alia 便攜福利、微型實習（25% 任務適用）、眾包行會同行認證（15,000+ 任務驗證），並搭配勞動法規底線，防止低價劣幣驅逐良幣。',
      },
      {
        no: 17,
        section: '全書脈絡與結語',
        title: '別用 21 世紀的頂級算力管理 19 世紀鐵路組織：以「超越身臨其境」五大支柱搶跑下一個 20 年',
        keywords: '19世紀鐵路組織 超越身臨其境 Beyond Being There 75毫秒 15%加薪 五大支柱 格魯丁悖論 人力數據科學家 20-50年',
        content:
          '跨岸光速延遲（75ms）注定線上無法複製面對面；應走線下贏不了的賽道——五大支柱：①專家無處不在 ②彈性組織 ③按需 15 分鐘專家 ④可信專家評分 ⑤配置專職人力資源數據科學家破解「格魯丁悖論」。技術商業化需 20–50 年，不等 SaaS 成熟、立即自研搶跑。',
      },
      {
        no: 18,
        section: '企業落地行動',
        title: '公司團隊明天即可啟動的 4 項「閃速團隊」導入行動與延伸檢索附錄',
        keywords: '行動方案 落地 角色圖譜 SSOT 組織樂高 模板庫 內部閃速借調 1天原型 非責難修復 附錄',
        content:
          '① 盤點高不確定性專案，導入「角色清晰度＋SSOT＋PR 變更流程」；② 建立「預審內外部專家池」與「1 天視覺原型」快速止損機制；③ 沉澱公司專案的「組織樂高」任務模板庫與真實協作數據；④ 以「非責難式後臺修復」與「一張幻燈片透明溝通」推動 AI 轉型。',
      },
    ],
  },
];

window.AITKB_SEARCH = function (rawQuery) {
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const results = [];

  for (const book of window.AITKB_SEARCH_INDEX) {
    for (const slide of book.slides) {
      const hay = `${book.bookTitle} ${slide.section} ${slide.title} ${slide.keywords} ${slide.content}`.toLowerCase();
      let score = 0;
      let matchedAll = true;
      for (const tok of tokens) {
        if (!hay.includes(tok)) {
          matchedAll = false;
          break;
        }
        if (slide.title.toLowerCase().includes(tok)) score += 6;
        if (slide.keywords.toLowerCase().includes(tok)) score += 4;
        if (slide.content.toLowerCase().includes(tok)) score += 2;
      }
      if (matchedAll) {
        results.push({
          bookId: book.bookId,
          bookCode: book.bookCode,
          bookTitle: book.bookTitle,
          deckUrl: `${book.deckUrl}#slide-${slide.no}`,
          slideNo: slide.no,
          section: slide.section,
          title: slide.title,
          content: slide.content,
          score,
        });
      }
    }
  }
  return results.sort((a, b) => b.score - a.score || a.slideNo - b.slideNo);
};
