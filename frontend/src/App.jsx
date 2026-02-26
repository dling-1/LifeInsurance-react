import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
function Home() {
  return <h1>ホーム画面</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
