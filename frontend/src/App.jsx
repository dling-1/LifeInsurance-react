import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Layout from "./components/Layout";
import CustomerList from "./pages/Customer/CustomerList";
import CustomerPage from "./pages/Customer/CustomerPage";
import CustomerDetail from "./pages/Customer/CustomerDetail";
import CustomerEdit from "./pages/Customer/CustomerEdit";

function Home() {
  return <h1>ホーム画面</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 初期アクセスはログインへ */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/" element={<Layout />}>
          <Route path="home" element={<Home />} />
          <Route path="customers" element={<CustomerPage />} />
          <Route path="/customer/:id" element={<CustomerDetail />} />
          <Route path="/customer/:id/edit" element={<CustomerEdit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
