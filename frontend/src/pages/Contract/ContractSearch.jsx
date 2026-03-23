import { useState } from "react";

export default function ContractSearch({ onSearch }) {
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
        契約情報検索条件
      </div>

      <div className="card-body">
        <div className="row g-4">

          {/* ================= 左 ================= */}
          <div className="col-md-6">

            {/* 契約ID */}
            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">契約ID</label>
              <div className="col-sm-9">
                <input
                  name="contractId"
                  value={form.contractId || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            {/* 商品名 */}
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

            {/* 支払方法 */}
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
                </select>
              </div>
            </div>

            {/* 契約開始日 */}
            <div className="mb-3 row align-items-center">
              <label className="col-sm-3 col-form-label">契約開始日</label>

              <div className="col-sm-4">
                <input
                  type="date"
                  name="startDateFrom"
                  value={form.startDateFrom || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="col-sm-1 text-center">～</div>

              <div className="col-sm-4">
                <input
                  type="date"
                  name="startDateTo"
                  value={form.startDateTo || ""}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

          </div>

          {/* ================= 右 ================= */}
          <div className="col-md-6">

            {/* 顧客名 */}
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

            {/* 商品種別 */}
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

            {/* 申込ステータス */}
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

          </div>
        </div>

        {/* ================= ボタン ================= */}
        <div className="d-flex justify-content-end mt-4">
          <div className="d-flex gap-2">

            <button
              className="btn btn-secondary"
              onClick={handleReset}
            >
              初期化
            </button>

            <button
              className="btn btn-primary"
              onClick={handleSubmit}
            >
              検索
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}