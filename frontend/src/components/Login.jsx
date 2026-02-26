import { useState } from "react";
import useLogin from "../hooks/useLogin";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  // ✅ 使用自定义 hook useLogin 来处理登录逻辑
  const { login, isPending, apiError } = useLogin();
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();

    await login({ loginId: loginId, password: password });

    // 登录成功后跳转
    navigate("/home");
  };

  return (
    <div className="bg-secondary-subtle vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-5" style={{ width: "700px" }}>
        <h2 className="text-center fw-bold mb-4">生命保険契約管理システム</h2>

        <h5 className="text-center mb-5">営業担当者ログイン画面</h5>

        {apiError && (
          <div className="alert alert-danger text-center">{apiError}</div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="form-label">ユーザID:</label>
            <input
              type="text"
              className="form-control"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label">パスワード:</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100 py-2" disabled={isPending}>
            {isPending ? "ログイン中..." : "ログイン"}
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="#" className="d-block mb-2">
            パスワードをお忘れですか？
          </a>
          <a href="#">初めて利用される方はこちら（新規ユーザ登録）</a>
        </div>
      </div>
    </div>
  );
}