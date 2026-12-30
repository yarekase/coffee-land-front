import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useStore } from "../context/storeContext";

export default function AuthModal() {
  const { authModalMode, openAuthModal, closeAuthModal, login, register, demoLogin } =
    useStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setErrorMsg("");
    setPassword("");
  }, [authModalMode]);

  if (!authModalMode) return null;

  const isLogin = authModalMode === "login";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    const result = isLogin
      ? login(email, password)
      : register(name, email, password);
    if (!result.ok) {
      setErrorMsg(result.message);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={isLogin ? "會員登入" : "會員註冊"}
    >
      <div className="fixed inset-0" onClick={closeAuthModal} />

      <div className="relative z-10 w-full max-w-md rounded-lg bg-[#F5F0E6] border border-[#3B2418]/20 text-[#3B2418] overflow-hidden shadow-2xl">
        <div className="bg-[#F5F0E6] text-[#3B2418] px-5 py-4 flex items-center justify-between">
          <h2 className="text-lg font-black">
            {isLogin ? "會員登入" : "註冊新會員"}
          </h2>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="關閉視窗"
            className="w-8 h-8 rounded bg-[#3B2418] text-white font-bold flex items-center justify-center hover:bg-[#3B2418]/85 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* 切換登入 / 註冊 */}
        <div className="grid grid-cols-2 border-y border-[#3B2418]/15 bg-[#F5F0E6]">
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            className={`py-3 text-sm font-bold transition-colors cursor-pointer ${
              isLogin
                ? "bg-[#3B2418] text-white"
                : "text-[#3B2418]/65 hover:text-[#3B2418]"
            }`}
          >
            登入
          </button>
          <button
            type="button"
            onClick={() => openAuthModal("register")}
            className={`py-3 text-sm font-bold transition-colors cursor-pointer ${
              !isLogin
                ? "bg-[#3B2418] text-white"
                : "text-[#3B2418]/65 hover:text-[#3B2418]"
            }`}
          >
            註冊
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!isLogin && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-sm font-bold text-[#3B2418] mb-1.5"
              >
                會員名稱
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：小黑、王小明"
                className="w-full px-3.5 py-2.5 rounded bg-[#F5F0E6] border border-[#3B2418]/25 text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none focus:border-[#3B2418]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-sm font-bold text-[#3B2418] mb-1.5"
            >
              電子信箱
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded bg-[#F5F0E6] border border-[#3B2418]/25 text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none focus:border-[#3B2418]"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-sm font-bold text-[#3B2418] mb-1.5"
            >
              密碼
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="至少 4 碼"
              className="w-full px-3.5 py-2.5 rounded bg-[#F5F0E6] border border-[#3B2418]/25 text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none focus:border-[#3B2418]"
            />
          </div>

          {errorMsg && (
            <p className="text-sm font-bold text-white bg-[#3B2418] px-3 py-2 rounded">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded bg-[#3B2418] text-white font-black text-base hover:bg-[#3B2418]/85 transition-colors cursor-pointer"
          >
            {isLogin ? "立即登入" : "完成註冊並登入"}
          </button>

          {isLogin && (
            <div className="pt-2 border-t border-[#3B2418]/15">
              <button
                type="button"
                onClick={demoLogin}
                className="w-full py-2.5 rounded text-[#3B2418] text-sm font-bold hover:bg-[#3B2418]/5 transition-colors cursor-pointer"
              >
                一鍵體驗會員登入（示範帳號：咖啡旅人）
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
