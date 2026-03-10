import { useState } from "react";
import { useNavigate } from "react-router-dom";
import customerApi from "../../api/customerApi";

export default function CustomerCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    customerNameKana: "",
    birthday: "",
    phoneNumber: "",
    email: "",
    address: "",
    sex: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    // フロント側バリデーション（バックエンドの必須チェックと合わせる）
    if (!form.customerName.trim()) {
      alert("氏名は必須です");
      return;
    }
    if (!form.customerNameKana.trim()) {
      alert("氏名（カナ）は必須です");
      return;
    }
    if (!form.phoneNumber.trim()) {
      alert("電話番号は必須です");
      return;
    }
    if (!form.address.trim()) {
      alert("住所は必須です");
      return;
    }
    if (!form.birthday) {
      alert("生年月日を入力してください");
      return;
    }

    try {
      const requestData = {
        customerName: form.customerName,
        customerNameKana: form.customerNameKana,
        // Java の LocalDate（ISO 形式 yyyy-MM-dd）にそのまま渡す
        birthday: form.birthday,
        phoneNumber: form.phoneNumber,
        email: form.email,
        address: form.address,
        sex: form.sex,
      };
      console.log("送信データ", requestData);

      await customerApi.createCustomer(requestData);

      alert("登録しました");
      navigate("/customers");
    } catch (e) {
      //alert(e);
      // 401 の場合はセッション切れ（未ログイン）なので、
      // axios のインターセプターがログイン画面へリダイレクトする。
      // ここでは「登録失敗」は表示しない。
      if (e.response?.status === 401) {
        alert("再ログインが必要です");
        console.warn("未ログインまたはセッション切れのため、再ログインが必要です。");
        return;
      }

      console.error(e.response?.data || e);
      alert("登録失敗");
    }
  };

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">会員登録</div>

        <div className="card-body">
          <div className="row g-3">
            {/* 氏名 */}
            <InputRow
              label="氏名"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
            />

            {/* 氏名カナ */}
            <InputRow
              label="氏名（カナ）"
              name="customerNameKana"
              value={form.customerNameKana}
              onChange={handleChange}
            />

            {/* 生年月日 */}
            <InputRow
              label="生年月日"
              name="birthday"
              type="date"
              value={form.birthday}
              onChange={handleChange}
            />

            {/* 電話番号 */}
            <InputRow
              label="電話番号"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
            />

            {/* メール */}
            <InputRow
              label="メール"
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            {/* 住所 */}
            <InputRow
              label="住所"
              name="address"
              value={form.address}
              onChange={handleChange}
            />

            {/* 性別 */}
            <div className="col-md-6">
              <div className="row align-items-center">
                <label className="col-sm-4 col-form-label">性別</label>

                <div className="col-sm-8">
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="sex"
                      value="男"
                      checked={form.sex === "男"}
                      onChange={handleChange}
                    />
                    <label className="form-check-label">男性</label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="sex"
                      value="女"
                      checked={form.sex === "女"}
                      onChange={handleChange}
                    />
                    <label className="form-check-label">女性</label>
                  </div>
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

function InputRow({ label, name, value, onChange, type = "text" }) {
  return (
    <div className="col-md-6">
      <div className="row align-items-center">
        <label className="col-sm-4 col-form-label">{label}</label>

        <div className="col-sm-8">
          <input
            className="form-control"
            type={type}
            name={name}
            value={value}
            onChange={onChange}
          />
        </div>
      </div>
    </div>
  );
}
