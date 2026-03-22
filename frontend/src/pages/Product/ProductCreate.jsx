import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    productName: "",
    category: "",
    period: "",
    price: "",
    amount: "",
    status: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    console.log(form);
    alert("登録しました");
  };

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">商品登録</div>

        <div className="card-body">
          <div className="row g-3">
            {/* 商品名 */}
            <InputRow
              label="商品名"
              name="productName"
              value={form.productName}
              onChange={handleChange}
            />

            {/* 保険種類 */}
            <SelectRow
              label="保険種類"
              name="category"
              value={form.category}
              onChange={handleChange}
              options={[
                { value: "", label: "-- 選択してください --" },
                { value: "life", label: "生命保険" },
                { value: "medical", label: "医療保険" },
              ]}
            />

            {/* 保険期間 */}
            <InputRow
              label="保険期間（年）"
              name="period"
              value={form.period}
              onChange={handleChange}
            />

            {/* 保険料 */}
            <InputRow
              label="保険料(円)"
              name="price"
              value={form.price}
              onChange={handleChange}
            />

            {/* 保険金額 */}
            <InputRow
              label="保険金額(万)"
              name="amount"
              value={form.amount}
              onChange={handleChange}
            />

            {/* 販売ステータス */}
            <SelectRow
              label="販売ステータス"
              name="status"
              value={form.status}
              onChange={handleChange}
              options={[
                { value: "", label: "-- 選択 --" },
                { value: "on", label: "販売中" },
                { value: "off", label: "販売停止" },
              ]}
            />

            {/* 商品説明 */}
            <div className="col-12">
              <div className="row">
                <label className="col-sm-2 col-form-label">商品説明</label>

                <div className="col-sm-10">
                  <textarea
                    className="form-control"
                    rows="4"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ボタン */}
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button className="btn btn-primary" onClick={handleSubmit}>
              登録
            </button>

            <button className="btn btn-secondary" onClick={() => navigate(-1)}>
              戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputRow({ label, name, value, onChange }) {
  return (
    <div className="col-md-6">
      <div className="row align-items-center">
        <label className="col-sm-4 col-form-label">{label}</label>

        <div className="col-sm-8">
          <input
            className="form-control"
            name={name}
            value={value}
            onChange={onChange}
          />
        </div>
      </div>
    </div>
  );
}

function SelectRow({ label, name, value, onChange, options }) {
  return (
    <div className="col-md-6">
      <div className="row align-items-center">
        <label className="col-sm-4 col-form-label">{label}</label>

        <div className="col-sm-8">
          <select
            className="form-select"
            name={name}
            value={value}
            onChange={onChange}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
