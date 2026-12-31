import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useStore } from "../context/storeContext";

export default function AuthModal() {
  const {
    authModalMode,
    openAuthModal,
    closeAuthModal,
    login,
    register,
    demoLogin,
  } = useStore();

  // 表單欄位由 React state 管理，輸入值會同步反映在畫面上。
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // 每次切換登入／註冊模式時，清掉舊錯誤與密碼，避免沿用前次輸入。
  useEffect(() => {
    setErrorMsg("");
    setPassword("");
    setConfirmPassword("");
  }, [authModalMode]);

  if (!authModalMode) return null;

  const isLogin = authModalMode === "login";

  // 表單送出時呼叫 Store 中的登入或註冊功能，並顯示回傳的錯誤訊息。
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    if (!isLogin && password !== confirmPassword) return;

    const result = isLogin
      ? login(email, password)
      : register(name, email, password);
    if (!result.ok) {
      setErrorMsg(result.message);
    }
  }

  // 只有註冊模式且確認密碼已輸入時，才檢查兩個密碼是否一致。
  const passwordMismatch =
    !isLogin && confirmPassword.length > 0 && password !== confirmPassword;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={isLogin ? "會員登入" : "會員註冊"}
    >
      <div className="fixed inset-0" onClick={closeAuthModal} />

      <div className="relative z-10 w-full max-w-md rounded-lg bg-[#F5F0E6] border border-[#3B2418]/20 text-[#3B2418] overflow-hidden shadow-2xl">
        <div className="bg-[#F5F0E6] text-[#3B2418] px-5 py-4 relative flex items-center justify-center">
          <h2 className="text-lg font-black">
            {isLogin ? "登入會員" : "加入會員"}
          </h2>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="關閉視窗"
            className="absolute right-5 w-8 h-8 rounded bg-[#3B2418] text-white font-bold flex items-center justify-center hover:bg-[#3B2418]/85 cursor-pointer"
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
          {/* 名稱與確認密碼只在註冊模式出現；登入只需要信箱和密碼。 */}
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
              minLength={8}
              maxLength={16}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="請輸入8-16位英數字元"
              className="w-full px-3.5 py-2.5 rounded bg-[#F5F0E6] border border-[#3B2418]/25 text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none focus:border-[#3B2418]"
            />
          </div>

          {!isLogin && (
            <div>
              <label
                htmlFor="auth-confirm-password"
                className="block text-sm font-bold text-[#3B2418] mb-1.5"
              >
                確認密碼
              </label>
              <input
                id="auth-confirm-password"
                type="password"
                required
                minLength={8}
                maxLength={16}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="請再次輸入密碼"
                aria-invalid={passwordMismatch}
                aria-describedby={
                  passwordMismatch ? "password-mismatch" : undefined
                }
                className={`w-full px-3.5 py-2.5 rounded bg-[#F5F0E6] border text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none ${
                  passwordMismatch
                    ? "border-red-600 focus:border-red-600"
                    : "border-[#3B2418]/25 focus:border-[#3B2418]"
                }`}
              />
              {passwordMismatch && (
                <p id="password-mismatch" className="mt-1 text-xs text-red-600">
                  與密碼不符
                </p>
              )}
            </div>
          )}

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
