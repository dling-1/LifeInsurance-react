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
        <Route path="/" element={<Layout />}>
          <Route path="customer" element={<CustomerSearch />} />
          <Route path="customer/create" element={<CustomerCreate />} />
          <Route path="customer/:id" element={<CustomerDetail />} />
          <Route path="customer/:id/edit" element={<CustomerEdit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
