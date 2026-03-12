import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductSearch({ onSearch }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    productName: "",
    productType: "",
    productId: "",
    premiumAmount: "",
    insuranceTerm: "",
    saleStatus: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    onSearch(form);
  };

  const handleReset = () => {
    const empty = {
      productName: "",
      productType: "",
      productId: "",
      premiumAmount: "",
      insuranceTerm: "",
      saleStatus: "",
    };
    setForm(empty);
    onSearch({});
  };

  return (
    <div className="card mb-3">
      <div className="card-header bg-primary text-white">商品情報検索条件</div>

      <div className="card-body">
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">商品名</label>
            <input
              className="form-control"
              name="productName"
              value={form.productName || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">保険料(円)</label>
            <input
              className="form-control"
              name="premiumAmount"
              value={form.premiumAmount || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">保険種類</label>
            <select
              className="form-select"
              name="productType"
              value={form.productType || ""}
              onChange={handleChange}
            >
              <option value="">-- 選択してください --</option>
              <option value="医療">医療</option>
              <option value="学資">学資</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label">保険期間（年）</label>
            <input
              className="form-control"
              name="insuranceTerm"
              value={form.insuranceTerm || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">商品ID</label>
            <input
              className="form-control"
              name="productId"
              value={form.productId || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">販売ステータス</label>
            <input
              className="form-control"
              name="saleStatus"
              value={form.saleStatus || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="text-end">
          <button className="btn btn-secondary me-2" onClick={handleReset}>
            初期化
          </button>

          <button className="btn btn-primary me-2" onClick={handleSubmit}>
            検索
          </button>

          <button
            type="button"
            className="btn btn-success"
            onClick={() => navigate("/products/create")}
          >
            新規商品登録
          </button>
        </div>
      </div>
    </div>
  );
}
