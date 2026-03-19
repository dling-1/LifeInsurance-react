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
        <div className="row g-4">
          {/* 左 */}
          <div className="col-md-6">
            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">商品名</label>
              <div className="col-sm-9">
                <input
                  name="productName"
                  value={form.productName || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">保険料(円)</label>
              <div className="col-sm-9">
                <input
                  name="premiumAmount"
                  value={form.premiumAmount || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">商品ID</label>
              <div className="col-sm-9">
                <input
                  name="productId"
                  value={form.productId || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>
          </div>

          {/* 右 */}
          <div className="col-md-6">
            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">保険種類</label>
              <div className="col-sm-9">
                <select
                  name="productType"
                  value={form.productType || ""}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">-- 選択してください --</option>
                  <option value="医療">医療</option>
                  <option value="学資">学資</option>
                </select>
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">保険期間（年）</label>
              <div className="col-sm-9">
                <input
                  name="insuranceTerm"
                  value={form.insuranceTerm || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">販売ステータス</label>
              <div className="col-sm-9">
                <input
                  name="saleStatus"
                  value={form.saleStatus || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ボタン */}
        <div className="d-flex justify-content-end mt-4">
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              初期化
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
            >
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
    </div>
  );
}
