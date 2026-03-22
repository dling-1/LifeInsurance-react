import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ApplicationSearch({ onSearch }) {

  const navigate = useNavigate();
  const [form, setForm] = useState({});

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
    setForm({});
    onSearch(null);
  };

  return (
  <div className="card mb-3">
    <div className="card-header bg-primary text-white">
      申込情報検索条件
    </div>

    <div className="card-body">
      <div className="row g-4">

        {/* 左 */}
        <div className="col-md-6">

          <div className="mb-3 row">
            <label className="col-sm-3 col-form-label">申込ID</label>
            <div className="col-sm-9">
              <input
                name="applicationId"
                value={form.applicationId || ""}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>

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
            <label className="col-sm-3 col-form-label">支払方法</label>
            <div className="col-sm-9">
              <select
                name="paymentMethod"
                value={form.paymentMethod || ""}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">-- 選択してください --</option>
                <option value="銀行振込">銀行振込</option>
                <option value="クレジットカード">クレジットカード</option>
                <option value="現金">現金</option>
              </select>
            </div>
          </div>

        </div>

        {/* 右 */}
        <div className="col-md-6">

          <div className="mb-3 row">
            <label className="col-sm-3 col-form-label">顧客名</label>
            <div className="col-sm-9">
              <input
                name="customerName"
                value={form.customerName || ""}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>

          <div className="mb-3 row">
            <label className="col-sm-3 col-form-label">商品種別</label>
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
            <label className="col-sm-3 col-form-label">申込ステータス</label>
            <div className="col-sm-9">
              <select
                name="applicationStatus"
                value={form.applicationStatus || ""}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">-- 選択してください --</option>
                <option value="新規">新規</option>
                <option value="承認済">承認済</option>
              </select>
            </div>
          </div>

          <div className="mb-3 row align-items-center">
            <label className="col-sm-3 col-form-label">申込開始日</label>

            <div className="col-sm-4">
              <input
                type="date"
                name="startDate"
                value={form.startDate || ""}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-sm-1 text-center">～</div>

            <div className="col-sm-4">
              <input
                type="date"
                name="endDate"
                value={form.endDate || ""}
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
            onClick={() => navigate("/applications/create")}  
          >
            新規申込
          </button>

        </div>
      </div>

    </div>
  </div>
);
}
