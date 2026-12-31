import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 網頁載入入口：把 React 的 App 元件放進 index.html 的 #root 節點。
createRoot(document.getElementById('root')!).render(
  // StrictMode 會在開發期間額外檢查部分常見問題。
  <StrictMode>
    <App />
  </StrictMode>,
)
