# AI時代團隊知識庫 (AI-Era Teams Knowledge Base)

專為個人與公司團隊打造的 **AI 時代組織與團隊管理共學知識庫**，採 **GitHub Pages 純前端靜態託管 × Supabase Auth (Google OAuth) & PostgreSQL RLS** 全端整合架構。

## 核心特色
1. **擴充式書籍／會議框架（以每本書為一單位）**：首頁統一索引各書簡報與規劃中書單，管理者可直接於「管理者後台」擴充新書單元。
2. **麥肯錫 15 分鐘完整結構化簡報**：
   - 首發書籍 **BOOK-01《閃速團隊》（Flash Teams）**：18 頁 16:9 簡報（每頁約 50 秒，全長 15 分鐘）、金字塔原理行動結論標題、逐頁三段式講者備忘錄。
   - **8 張原創重繪高解析 SVG 圖解**（忠於原書圖 5-1、表 12-1、圖 13-1、圖 14-1、圖 15-1/15-2 與核心架構）。
3. **跨書全域關鍵字檢索**：首頁與簡報內皆支援即時關鍵字高亮檢索，點擊直達對應簡報頁數（`#slide-N`）。
4. **Google 帳號登入與角色權限控管（Supabase RLS）**：
   - 系統管理者：`davidyeh51@gmail.com`（可管理成員角色、啟停用帳號、擴充書籍單元、檢視稽核紀錄）。
   - 公司團隊成員：使用 Google 帳號登入即自動配發「使用者」權限，可瀏覽簡報、收藏書籤並發布雲端團隊共學筆記。

## 資料表架構（Supabase `cowljafosekwvxithwjd`）
- `public.aitkb_members`：成員名單與 `admin` / `user` 權限控管
- `public.aitkb_books`：知識庫書單與簡報目錄（擴充式）
- `public.aitkb_notes`：團隊共學筆記（依書籍與頁數同步）
- `public.aitkb_bookmarks`：個人簡報頁面收藏
- `public.aitkb_audit_logs`：存取與管理稽核紀錄

## 如何擴充下一本書（BOOK-02、BOOK-03…）
1. 在 `decks/` 新增該書 HTML 簡報檔，並在 `assets/svg/` 放置該書重繪 SVG。
2. 在 `js/search-index.js` 的 `AITKB_SEARCH_INDEX` 追加該書各頁全文檢索資料。
3. 管理者於首頁「⚙ 管理者後台 → 新增／擴充書籍單元」或直接更新 `aitkb_books` 狀態為 `published` 並填入 `deck_url`。
