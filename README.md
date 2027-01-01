# 黑金咖啡 BLACK & GOLD

咖啡豆專賣平台前端，以柔和米黃色背景搭配深棕色 Navbar 與文字。首頁包含固定導覽列、最新商品、特惠商品、購物車與會員操作介面。

## 開發環境

需求：已安裝 Node.js 與 npm。

```bash
npm install
npm run dev
```

Vite 會在終端機顯示本機開發伺服器網址。

| 指令              | 用途                            |
| ----------------- | ------------------------------- |
| `npm run dev`     | 啟動開發伺服器                  |
| `npm run build`   | TypeScript 檢查並建立正式版檔案 |
| `npm run lint`    | 使用 Oxlint 檢查程式碼          |
| `npm run preview` | 預覽已建立的正式版檔案          |

## 想修改某個功能時

| 想修改                                             | 優先查看                                                                |
| -------------------------------------------------- | ----------------------------------------------------------------------- |
| 首頁標題、商品區塊、區塊順序、商品顯示數量         | `src/App.tsx`                                                           |
| 商品名稱、產地、焙度、風味、價格、商品排序         | `src/data/coffees.ts`                                                   |
| 商品卡片排版、插圖、標籤、價格呈現、加入購物車按鈕 | `src/components/CoffeeCard.tsx`                                         |
| 商品插圖的顏色與 SVG 圖案                          | `src/components/CoffeeCard.tsx` 內的 `artworkPalettes`、`CoffeeArtwork` |
| 導覽列品牌、連結、固定位置、購物車入口             | `src/components/Navbar.tsx`                                             |
| 登入／註冊按鈕，以及登入後的會員下拉選單           | `src/components/MemberMenu.tsx`                                         |
| 登入或註冊表單、欄位與錯誤提示                     | `src/components/AuthModal.tsx`                                          |
| 購物車商品勾選、數量、結帳金額與送出訂單介面       | `src/components/CartPage.tsx`                                           |
| 結帳配送資料、宅配運費與付款摘要                   | `src/components/CheckoutPage.tsx`                                       |
| 會員資料、訂單紀錄畫面                             | `src/components/MemberModal.tsx`                                        |
| 新增購物車、登入、註冊、下單等狀態與商業邏輯       | `src/context/StoreProvider.tsx`                                         |
| Context 提供哪些狀態／函式，以及其 TypeScript 型別 | `src/context/storeContext.ts`                                           |
| 咖啡、會員、購物車、訂單資料的型別                 | `src/types/coffee.ts`                                                   |
| localStorage key、示範會員、JSON 讀取方式          | `src/utils/storage.ts`                                                  |
| 頁尾品牌資訊與連結                                 | `src/components/Footer.tsx`                                             |
| 整站字型、背景色、全域樣式                         | `src/index.css`                                                         |
| 網頁標題、favicon、HTML root 節點                  | `index.html`                                                            |

## 專案檔案說明

### 根目錄

| 檔案                 | 功能                                                            |
| -------------------- | --------------------------------------------------------------- |
| `README.md`          | 專案介紹、開發方式與修改位置索引。                              |
| `package.json`       | 專案相依套件與 `dev`、`build`、`lint`、`preview` 指令。         |
| `package-lock.json`  | 鎖定 npm 套件版本；通常透過 npm 指令更新，不手動編輯。          |
| `index.html`         | Vite HTML 頁面入口，設定語言、標題、favicon 與 React 掛載節點。 |
| `vite.config.ts`     | Vite 設定，載入 React 與 Tailwind CSS 外掛。                    |
| `tsconfig.json`      | TypeScript 專案設定入口，串接前端與 Node 設定。                 |
| `tsconfig.app.json`  | `src/` 前端程式的 TypeScript 編譯檢查設定。                     |
| `tsconfig.node.json` | Vite 設定等 Node.js 環境程式的 TypeScript 設定。                |
| `.oxlintrc.json`     | Oxlint 規則與啟用的檢查外掛。                                   |
| `.gitignore`         | Git 忽略檔案規則，例如依賴套件或建置輸出。                      |
| `.gitattributes`     | Git 對檔案的屬性與換行符號設定。                                |

### `src/` 應用程式

| 檔案            | 功能                                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`  | React 啟動入口：載入全域 CSS，將 `App` 掛載到 HTML 的 `#root`。                                                                             |
| `src/App.tsx`   | 組合首頁、導覽列、商品區、頁尾、購物車與會員彈窗；也提供 `BrowserRouter` 和 `StoreProvider`。最新商品目前取商品資料前六筆，特惠區取後六筆。 |
| `src/index.css` | Tailwind CSS 匯入、全站預設背景色、文字色與字型。                                                                                           |
| `src/App.css`   | Vite 初始範本的樣式，目前商店首頁沒有使用；首頁樣式主要寫在元件的 Tailwind class。                                                          |

### `src/components/` 介面元件

| 檔案                             | 功能                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------------------------- |
| `src/components/Navbar.tsx`      | 固定在頁面頂端的導覽列：品牌、咖啡故事／尋找咖啡連結、購物車按鈕、會員選單入口。                  |
| `src/components/CoffeeCard.tsx`  | 單張咖啡商品卡：SVG 示意包裝圖、商品資訊、價格與加入購物車按鈕。特惠卡目前在原價上計算示範 9 折。 |
| `src/components/CartPage.tsx`    | 整頁購物車，可勾選要結帳的商品、調整數量、移除或清空商品，並依登入狀態進行結帳或登入引導。          |
| `src/components/CheckoutPage.tsx`| 結帳頁面，填寫配送資料、確認宅配費用及付款總額，確認後建立示範訂單。                                |
| `src/components/MemberMenu.tsx`  | 未登入時顯示登入／註冊；登入後顯示會員名稱、會員資料、訂單紀錄與登出選單。                        |
| `src/components/AuthModal.tsx`   | 登入與註冊表單，呼叫商店狀態中的登入／註冊函式。                                                  |
| `src/components/MemberModal.tsx` | 會員中心彈窗，可編輯並保存姓名、手機號碼與地址，或查看該會員的訂單紀錄。                            |
| `src/components/Footer.tsx`      | 頁尾品牌介紹與導覽連結。                                                                          |

### `src/context/`、`src/data/`、`src/types/`、`src/utils/`

| 檔案                            | 功能                                                                                                                               |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `src/context/StoreProvider.tsx` | 商店狀態與操作邏輯：會員、登入／註冊、購物車、訂單、彈窗及提示訊息；透過 localStorage 保存示範資料。                               |
| `src/context/storeContext.ts`   | 定義 Context 的資料／函式型別，並提供 `useStore()` hook 給元件讀取。新增或修改 Context API 時，需與 `StoreProvider.tsx` 一起更新。 |
| `src/data/coffees.ts`           | 咖啡豆示範商品清單。新增商品或修改商品內容、價格、陳列順序時從這裡著手。                                                           |
| `src/types/coffee.ts`           | `CoffeeBean`、`CartItem`、`MemberUser`、`OrderRecord` 等資料型別。資料欄位變更時同步檢查使用該型別的元件與狀態邏輯。               |
| `src/utils/storage.ts`          | localStorage key、示範會員資料與 JSON 讀取 helper。                                                                                |

### 靜態資源

| 路徑                                          | 功能                                                    |
| --------------------------------------------- | ------------------------------------------------------- |
| `public/favicon.svg`                          | 瀏覽器分頁使用的網站圖示。                              |
| `public/icons.svg`                            | Vite 範本留下的社群／文件 SVG 圖示 sprite，目前未使用。 |
| `src/assets/hero.png`                         | Vite 範本留下的示意圖片，目前首頁未使用。               |
| `src/assets/react.svg`、`src/assets/vite.svg` | React／Vite 範本標誌，目前首頁未使用。                  |
| `dist/`                                       | 執行 `npm run build` 產生的正式版輸出，勿直接修改。     |
| `node_modules/`                               | npm 安裝的套件，勿直接修改或提交。                      |

## 專案進度筆記

### 目標

- 建立一個以柔和米黃色背景與深棕色導覽列為主視覺的咖啡豆專賣前端。
- 提供咖啡故事、商品瀏覽與篩選、購物車、會員登入／註冊及訂單紀錄等完整示範流程。
- 使用簡潔清楚的介面，保留商品卡片與商品分類區域必要的視覺區隔，減少一般操作按鈕的邊框。

### 已完成

- 已完成首頁商品展示：最新商品與特惠商品。
- 已完成 `/coffees` 商品列表及產地、焙度、風味分類篩選。
- 已完成 Navbar、Footer、購物車抽屜、登入／註冊彈窗與會員中心。
- 已完成購物車數量調整、移除商品、清空購物車及示範下單。
- 已完成會員資料、訂單紀錄與瀏覽器 `localStorage` 保存。
- 會員中心可編輯並保存姓名、手機號碼與地址，電子信箱僅供檢視。
- 註冊表單已加入確認密碼欄位，並會提示密碼不一致。
- 購物車已改為獨立頁面，勾選商品後才計算結帳金額；結帳按鈕依登入狀態顯示並建立所選商品訂單。
- 已新增結帳頁面，可填收件資料、使用宅配並確認商品金額、60 元運費與付款總額。
- 已移除 Navbar、會員選單、購物車、登入／註冊、會員中心中的一般操作按鈕邊框。
- 商品列表的分類側欄與商品卡片視覺區隔維持不變。
- 全站介面已改為米黃色底深棕字，Navbar 與主要操作按鈕採深棕底白字；商品 SVG 插圖保留原本的插畫配色。

### 待確認／待解決

- 目前商品資料、會員、購物車與訂單只存在前端示範資料或瀏覽器儲存，尚未串接後端與資料庫。
- 登入與註冊尚未使用正式身分驗證，密碼不應使用真實資料。
- 尚未串接正式金流與庫存後端，確認送出訂單目前仍是示範流程。
- 商品圖目前是程式繪製的 SVG 示意圖，尚未替換為實際商品照片。
- 尚需確認各分類篩選、會員流程、購物車流程在桌機與手機尺寸下的完整使用者體驗。

## 本次改動報告：註冊確認密碼

- **修改檔案**：`src/components/AuthModal.tsx`
- **新增功能**：註冊模式新增「確認密碼」欄位；輸入與密碼不一致時，欄位下方會顯示紅色小字「與密碼不符」，並以紅色邊框標示。
- **送出保護**：密碼不相符時不會送出註冊；確認密碼欄位只在註冊模式顯示，切換登入／註冊時會清空。
- **文件更新**：本次改動報告與功能狀態記錄於本 README。

## 本次改動報告：整頁購物車與商品勾選結帳

- **導覽與路由**：Navbar 購物車入口改連至 `/cart`，並新增整頁購物車路由。
- **購物車操作**：新增 `src/components/CartPage.tsx`，可勾選商品、調整數量、移除或清空；結帳摘要只計算勾選的商品，未選商品不會列入訂單。
- **登入流程**：未登入按鈕顯示「登入然後結帳」並開啟登入視窗；已登入則顯示「結帳」。
- **訂單處理**：下單只會建立已勾選商品的訂單，未勾選商品會留在購物車。
- **原抽屜移除**：首頁與商品列表不再顯示購物車抽屜。

## 本次改動報告：結帳頁面與配送付款資料

- **新增頁面**：新增 `/checkout` 與 `src/components/CheckoutPage.tsx`，從購物車帶入已勾選商品。
- **配送資料**：提供收件人、手機號碼、電子郵件、宅配勾選與收件地址；會員已有的姓名、手機、電子郵件及地址會預先帶入，現有會員資料沒有的欄位會留白。
- **付款摘要**：列出所選商品總金額、宅配運費（預設 NT$60）與付款總金額。
- **確認付款**：目前按下「確認付款」即建立示範訂單，儲存配送資料、商品小計、運費及含運費總額；尚未串接金流。

## 目前功能與限制

- 首頁的「最新商品」依 `src/data/coffees.ts` 順序顯示前六筆；「特惠商品」顯示後六筆示範商品。
- 商品圖片是 `CoffeeCard.tsx` 內繪製的 SVG 示意插圖，尚未使用實拍商品照。
- 購物車、會員與訂單只在前端示範，使用瀏覽器 `localStorage`，沒有串接後端、資料庫或金流。
- 登入不是正式身分驗證；請勿輸入真實密碼或敏感資料。
- `/story` 目前重用 `HomePage`，未另外拆成獨立的咖啡故事頁面；`/coffees` 已對應商品列表頁面。若未來要建立獨立故事頁面，從 `src/App.tsx` 的路由設定開始處理。

## 全部咖啡頁面的路由與分類篩選說明

- `/coffees`：顯示所有咖啡商品，並可依據產地、焙度、風味等條件進行篩選。
- `/cart`：購物車商品選擇與結帳入口。
- `/checkout`：填寫配送資料並確認付款。
- `/coffees/origin`：依產地篩選咖啡商品，`origin` 為篩選的產地關鍵字。
- `/coffees/roast`：依焙度篩選咖啡商品，`roast` 為篩選的焙度關鍵字。
- `/coffees/flavor`：依風味篩選咖啡商品，`flavor` 為篩選的風味關鍵字。

篩選條件可同時結合使用，例如 `/coffees/origin/Colombia/roast/Medium` 代表顯示產地為 Colombia 且焙度為中焙的咖啡商品。
