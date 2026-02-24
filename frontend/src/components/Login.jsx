import { useState } from "react";
import axios from "axios";

function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/auth/login", {
        loginId: loginId,
        password: password,
      });

      console.log("ログイン成功:", response.data);
      setError("");

      // 例：ログイン情報を保存
      localStorage.setItem("staff", JSON.stringify(response.data));

      alert("ログイン成功！");
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError("ログインIDまたはパスワードが正しくありません");
      } else {
        setError("サーバーエラーが発生しました");
      }
    }
  };

  return (
    <div>
      <h2>ログイン</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>ログインID</label>
          <input
            type="text"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
          />
        </div>

        <div>
          <label>パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">ログイン</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;
