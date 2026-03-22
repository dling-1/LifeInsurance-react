import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomers } from "../../hooks/useCustomers";
import { useProducts } from "../../hooks/useProducts";
import { useCreateApplication } from "../../hooks/useCreateApplication";

export default function ApplicationCreate() {
  const navigate = useNavigate();

  const { data: customers = [] } = useCustomers(null, 0);
  const { data: products = [] } = useProducts(null, 0);

  const createMutation = useCreateApplication();

  const [form, setForm] = useState({
    customerId: "",
    paymentMethod: "",
    applicationStatus: "新規",
    appliedDate: "",
  });

  const [selectedProduct, setSelectedProduct] = useState("");
  const [details, setDetails] = useState([]);

  // ===== 入力変更 =====
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ===== 商品追加 =====
  const handleAddProduct = () => {
    const product = products.find(
      (p) => p.productId === Number(selectedProduct)
    );
    if (!product) return;

    setDetails([...details, product]);
    setSelectedProduct("");
  };

  // ===== 合計保険料 =====
  const totalAmount = details.reduce(
    (sum, p) => sum + (p.premiumAmount || 0),
    0
  );

  // ===== 登録 =====
  const handleSubmit = async () => {

    if (!form.customerId) {
      alert("顧客を選択してください");
      return;
    }
  
    if (!form.paymentMethod) {
      alert("支払方法を選択してください");
      return;
    }
  
    if (details.length === 0) {
      alert("商品を追加してください");
      return;
    }
  
    const payload = {
      customer: { customerId: Number(form.customerId) }, // ✅ 修正
      paymentMethod: form.paymentMethod,
      applicationStatus: form.applicationStatus,
      appliedDate: form.appliedDate,
      detailList: details.map((p) => ({
        product: { productId: p.productId },
        premiumAmount: p.premiumAmount, // ✅ 建议加
      })),
    };
  
    console.log("送信payload:", payload); // 🔥 必看
  
    try {
      await createMutation.mutateAsync(payload);
      alert("登録しました");
      navigate("/applications");
    } catch (e) {
      console.error(e); // 🔥 看这里
      alert("登録失敗");
    }
  };

  return (
    <div className="container-fluid mt-3">

      {/* ===== 基本情報 ===== */}
      <div className="card mb-3">
        <div className="card-header bg-primary text-white">新規申込</div>

        <div className="card-body">
          <div className="row g-4">

            {/* 左 */}
            <div className="col-md-6">

              <FormRow label="顧客">
                <select
                  name="customerId"
                  className="form-select"
                  value={form.customerId}
                  onChange={handleChange}
                >
                  <option value="">選択してください</option>
                  {customers.map((c) => (
                    <option key={c.customerId} value={c.customerId}>
                      {c.customerName}
                    </option>
                  ))}
                </select>
              </FormRow>

              <FormRow label="申込日">
                <input
                  type="date"
                  name="appliedDate"
                  className="form-control"
                  value={form.appliedDate}  // ✅ 修正
                  onChange={handleChange}
                />
              </FormRow>

              <FormRow label="保険商品">
                <div className="d-flex gap-2">
                  <select
                    className="form-select"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                  >
                    <option value="">選択してください</option>
                    {products.map((p) => (
                      <option key={p.productId} value={p.productId}>
                        {p.productName}
                      </option>
                    ))}
                  </select>

                  <button
                    className="btn btn-primary"
                    onClick={handleAddProduct}
                  >
                    追加
                  </button>
                </div>
              </FormRow>

            </div>

            {/* 右 */}
            <div className="col-md-6">

              <FormRow label="支払方法">
                <select
                  name="paymentMethod"
                  className="form-select"
                  value={form.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="">選択してください</option>
                  <option value="銀行振込">銀行振込</option>
                  <option value="クレジットカード">クレジットカード</option>
                </select>
              </FormRow>

              <FormRow label="申込ステータス">
                <select
                  name="applicationStatus"
                  className="form-select"
                  value={form.applicationStatus}
                  onChange={handleChange}
                >
                  <option value="新規">新規</option>
                  <option value="承認済">承認済</option>
                </select>
              </FormRow>

              <FormRow label="保険料">
                <input
                  className="form-control"
                  value={`${totalAmount.toLocaleString()} 円`}
                  disabled
                />
              </FormRow>

            </div>

          </div>

          {/* ボタン */}
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button className="btn btn-primary" onClick={handleSubmit}>
              登録
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/applications")}
            >
              戻る
            </button>
          </div>
        </div>
      </div>

      {/* ===== 商品一覧 ===== */}
      <div className="card">
        <div className="card-header bg-primary text-white">
          商品情報一覧
        </div>

        <div className="card-body p-0">
          <table className="table table-bordered mb-0">

            <thead className="table-light">
              <tr>
                <th>商品ID</th>
                <th>商品名</th>
                <th>保険種類</th>
                <th>保険期間</th>
                <th>保険料</th>
                <th>保険金額</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {details.map((p) => (
                <tr key={p.productId}>
                  <td>{p.productId}</td>
                  <td>{p.productName}</td>
                  <td>{p.productType}</td>
                  <td>{p.insuranceTerm}</td>
                  <td>{p.premiumAmount}</td>
                  <td>{p.insuranceAmount}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() =>
                        setDetails(details.filter(d => d.productId !== p.productId))
                      }
                    >
                      削除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

/* ===== 共通Row ===== */
function FormRow({ label, children }) {
  return (
    <div className="mb-3 row">
      <label className="col-sm-3 col-form-label">{label}</label>
      <div className="col-sm-9">{children}</div>
    </div>
  );
}