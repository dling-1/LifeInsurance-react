import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";
import { useState, useEffect } from "react";
import productApi from "../../api/productApi";
import InputRow from "../../components/Form/InputRow";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, isLoading } = useProduct(id);

  const [form, setForm] = useState({});

  useEffect(() => {
    if (product) {
      setForm(product);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleUpdate = async () => {
    await productApi.updateProduct(id, form);
    alert("更新しました");
    navigate(`/products/${id}`);
  };

  if (isLoading) return <div className="p-4">読み込み中...</div>;

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">商品編集</div>

        <div className="card-body">
          <div className="row g-3">
            <InputRow
              label="商品ID"
              name="productId"
              value={form.productId || ""}
              disabled
            />

            <InputRow
              label="商品名"
              name="productName"
              value={form.productName || ""}
              onChange={handleChange}
            />

            <InputRow
              label="保険種類"
              name="productType"
              value={form.productType || ""}
              onChange={handleChange}
            />

            <InputRow
              label="保険期間（年）"
              name="insuranceTerm"
              value={form.insuranceTerm || ""}
              onChange={handleChange}
            />

            <InputRow
              label="保険料（円）"
              name="premiumAmount"
              value={form.premiumAmount || ""}
              onChange={handleChange}
            />

            <InputRow
              label="保険金額（円）"
              name="insuranceAmount"
              value={form.insuranceAmount || ""}
              onChange={handleChange}
            />

            <InputRow
              label="販売ステータス"
              name="saleStatus"
              value={form.saleStatus || ""}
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
