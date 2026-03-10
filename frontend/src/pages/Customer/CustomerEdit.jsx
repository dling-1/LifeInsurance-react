import { useParams, useNavigate } from "react-router-dom";
import { useCustomer } from "../../hooks/useCustomer";
import { useState, useEffect } from "react";
import customerApi from "../../api/customerApi";

export default function CustomerEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: customer, isLoading } = useCustomer(id);

  const [form, setForm] = useState({});

  useEffect(() => {
    if (customer) {
      setForm(customer);
    }
  }, [customer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleUpdate = async () => {
    await customerApi.updateCustomer(id, form);
    alert("更新しました");
    navigate(`/customer/${id}`);
  };

  if (isLoading) return <div className="p-4">読み込み中...</div>;

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">会員編集</div>

        <div className="card-body">
          <div className="row g-3">
            <InputRow
              label="会員ID"
              name="customerId"
              value={form.customerId || ""}
              disabled
            />

            <InputRow
              label="氏名"
              name="customerName"
              value={form.customerName || ""}
              onChange={handleChange}
            />

            <InputRow
              label="氏名（カナ）"
              name="customerNameKana"
              value={form.customerNameKana || ""}
              onChange={handleChange}
            />

            <InputRow
              label="電話番号"
              name="phoneNumber"
              value={form.phoneNumber || ""}
              onChange={handleChange}
            />

            <InputRow
              label="メール"
              name="email"
              value={form.email || ""}
              onChange={handleChange}
            />

            <InputRow
              label="住所"
              name="address"
              value={form.address || ""}
              onChange={handleChange}
            />

            <InputRow
              label="生年月日"
              name="birthday"
              value={form.birthday || ""}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button className="btn btn-primary" onClick={handleUpdate}>
              更新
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

function InputRow({ label, name, value, onChange, disabled }) {
  return (
    <div className="col-md-6">
      <div className="row mb-3 align-items-center">
        <label className="col-sm-4 col-form-label">{label}</label>
        <div className="col-sm-8">
          <input
            name={name}
            value={value}
            onChange={onChange}
            className="form-control"
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}
