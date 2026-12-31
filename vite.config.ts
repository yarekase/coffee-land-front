import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// 設定 Vite 開發／建置工具，以及 React 和 Tailwind CSS 外掛。
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
