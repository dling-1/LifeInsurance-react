import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useApplication } from "../../hooks/useApplication";
import { useProducts } from "../../hooks/useProducts";
import { useUpdateApplication } from "../../hooks/useUpdateApplication";

export default function ApplicationEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: app, isLoading } = useApplication(id);
  const { data: products = [] } = useProducts(null, 0);
  const updateMutation = useUpdateApplication();

  const [form, setForm] = useState({});
  const [details, setDetails] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");

  // ===== 初期セット =====
  useEffect(() => {
    if (app) {
      setForm({
        customerId: app.customer?.customerId,
        paymentMethod: app.paymentMethod,
        applicationStatus: app.applicationStatus,
        appliedDate: app.appliedDate,
      });

      setDetails(app.detailList?.map(d => d.product) || []);
    }
  }, [app]);

  // ===== 入力変更 =====
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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

  // ===== 削除 =====
  const handleRemove = (id) => {
    setDetails(details.filter((d) => d.productId !== id));
  };

  // ===== 合計 =====
  const totalAmount = details.reduce(
    (sum, p) => sum + (p.premiumAmount || 0),
    0
  );

  // ===== 更新 =====
  const handleUpdate = async () => {

    if (app.applicationStatus !== "新規") {
      alert("承認済のため編集できません");
      return;
    }

    const payload = {
      applicationId: Number(id),
      customer: { customerName: form.customerName || app.customer?.customerName },
      paymentMethod: form.paymentMethod,
      applicationStatus: form.applicationStatus,
      appliedDate: form.appliedDate,
      detailList: details.map((p) => ({
        product: { productId: p.productId },
      })),
    };

    try {
      await updateMutation.mutateAsync(payload);
      alert("更新しました");
      navigate(`/applications/${id}`);
    } catch (e) {
      alert("更新失敗");
    }
  };

  if (isLoading) return <div className="p-4">読み込み中...</div>;
  if (!app) return <div className="p-4">データなし</div>;

  return (
    <div className="container-fluid mt-3">

      {/* ===== 基本情報 ===== */}
      <div className="card mb-3">
        <div className="card-header bg-primary text-white">
          申込編集
        </div>

        <div className="card-body">
          <div className="row g-4">

            <div className="col-md-6">

              <FormRow label="申込ID" >
                <input
                  className="form-control"
                  value={app.applicationId}
                  disabled
                />
              </FormRow>  
              <FormRow label="顧客名">
                <input
                  className="form-control"
                  value={form.customerName || app.customer?.customerName}
                  disabled
                />
              </FormRow>  

              <FormRow label="商品追加">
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

                  <button className="btn btn-primary" onClick={handleAddProduct}>
                    追加
                  </button>
                </div>
              </FormRow>

            </div>

            <div className="col-md-6">

              <FormRow label="支払方法">
                <select
                  name="paymentMethod"
                  className="form-select"
                  value={form.paymentMethod || ""}
                  onChange={handleChange}
                >
                  <option value="">選択してください</option>
                  <option value="銀行振込">銀行振込</option>
                  <option value="クレジットカード">クレジットカード</option>
                  <option value="現金">現金</option>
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

              <FormRow label="合計保険料">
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
            <button className="btn btn-primary" onClick={handleUpdate}>
              更新
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate(`/applications/${id}`)}
            >
              戻る
            </button>
          </div>
        </div>
      </div>

      {/* ===== 明細 ===== */}
      <div className="card">
        <div className="card-header bg-primary text-white">
          商品一覧
        </div>

        <div className="card-body p-0">
          <table className="table table-bordered mb-0">

            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>商品名</th>
                <th>種別</th>
                <th>期間</th>
                <th>保険料</th>
                <th>保障額</th>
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
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemove(p.productId)}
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

/* 共通 */
function FormRow({ label, children }) {
  return (
    <div className="mb-3 row">
      <label className="col-sm-3 col-form-label">{label}</label>
      <div className="col-sm-9">{children}</div>
    </div>
  );
}