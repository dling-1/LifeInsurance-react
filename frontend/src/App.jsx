import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Layout from "./components/Layout";
import CustomerList from "./pages/Customer/CustomerList";
import CustomerPage from "./pages/Customer/CustomerPage";
import CustomerDetail from "./pages/Customer/CustomerDetail";
import CustomerEdit from "./pages/Customer/CustomerEdit";
import ProductCreate from "./pages/Product/ProductCreate";
import CustomerCreate from "./pages/Customer/CustomerCreate";
import ProductPage from "./pages/Product/ProductPage";
import ProductDetail from "./pages/Product/ProductDetail";
import ProductEdit from "./pages/Product/ProductEdit";
import ApplicationPage from "./pages/Applicationss/ApplicationPage";
import ApplicationDetail from "./pages/Applicationss/ApplicationDetail";
import ApplicationCreate from "./pages/Applicationss/ApplicationCreate";
import ApplicationEdit from "./pages/Applicationss/ApplicationEdit";
import ContractPage from "./pages/Contract/ContractPage";
import ContractDetail from "./pages/Contract/ContractDetail";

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
          <Route path="/customer/create" element={<CustomerCreate />} />

          {/* 商品登録は後で実装するので、先にルートだけ作っておく */}
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/create" element={<ProductCreate />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/:id/edit" element={<ProductEdit />} />

          {/* 申込関連のルートも同様に作成する */}
          <Route path="/applications" element={<ApplicationPage />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/applications/create" element={<ApplicationCreate />} />
          <Route path="/applications/:id/edit" element={<ApplicationEdit />} />

          {/*契約のルートも同様に作成する*/}
        <Route path="contracts" element={<ContractPage />} />
        <Route path="/contracts/:id" element={<ContractDetail />} />
         
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
