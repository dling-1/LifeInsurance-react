import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function CustomerSearch({ onSearch }) {
const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    customerId: "",
    email: "",
    address: "",
    phoneNumber: "",
    birthdayFrom: "", 
    birthdayTo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    onSearch(form);
  };

  const handleReset = () => {
    const empty = {
      customerName: "",
      customerId: "",
      email: "",
      address: "",
      phoneNumber: "",
      birthdayFrom: "",
      birthdayTo: "",
    };
    setForm(empty);
    onSearch({});
  };

  return (
    <div className="card mb-3">
      <div className="card-header bg-primary text-white">会員情報検索条件</div>

      <div className="card-body">
        <div className="row g-4">
          {/* 左 */}
          <div className="col-md-6">
            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">会員名</label>
              <div className="col-sm-9">
                <input
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">会員ID</label>
              <div className="col-sm-9">
                <input
                  name="customerId"
                  value={form.customerId}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">メール</label>
              <div className="col-sm-9">
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>
          </div>

          {/* 右 */}
          <div className="col-md-6">
            <div className="mb-3 row align-items-center">
              <label className="col-sm-3 col-form-label">生年月日</label>
              <div className="col-sm-4">
                <input
                  type="date"
                  name="birthdayFrom"
                  value={form.birthdayFrom}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="col-sm-1 text-center">～</div>
              <div className="col-sm-4">
                <input
                  type="date"
                  name="birthdayTo"
                  value={form.birthdayTo}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">住所</label>
              <div className="col-sm-9">
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-3 row">
              <label className="col-sm-3 col-form-label">電話番号</label>
              <div className="col-sm-9">
                <input
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>
          </div>
        </div>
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
              onClick={handleSearch}
            >
              検索
            </button>

            <button
              type="button"
              className="btn btn-success"
              onClick={() => navigate("/customer/create")}
            >
              新規会員登録
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
