import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../../hooks/useProduct";
import { useDeleteProduct } from "../../hooks/useDeleteProduct";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const deleteProduct = useDeleteProduct();

  const handleDelete = async () => {
  if (!window.confirm("この商品を削除しますか？")) return;

  try {
    await deleteProduct.mutateAsync(id);

    alert("削除しました");

    navigate("/products");
  } catch (error) {
    alert("削除失敗");
  }
};
  const { data: product, isLoading } = useProduct(id);

  if (isLoading) return <div className="p-4">読み込み中...</div>;
  if (!product) return <div className="p-4">データがありません</div>;

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">商品詳細</div>

        <div className="card-body">
          <div className="row g-3">
            <DetailRow label="商品ID" value={product.productId} />
            <DetailRow label="商品名" value={product.productName} />

            <DetailRow label="保険種類" value={product.productType} />
            <DetailRow label="保険期間（年）" value={product.insuranceTerm} />

            <DetailRow label="保険料（円）" value={product.premiumAmount} />
            <DetailRow label="保険金額（円）" value={product.insuranceAmount} />

            <DetailRow label="販売ステータス" value={product.saleStatus} />
            <DetailRow label="登録日時" value={product.createdAt} />
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button className="btn btn-primary"
              onClick={() => navigate(`/products/${id}/edit`)} > 編集 </button>

            <button className="btn btn-danger" onClick={handleDelete}>削除</button>

            <button className="btn btn-secondary" onClick={() => navigate("/products")}
            >  一覧へ戻る </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="col-md-6">
      <div className="row border-bottom py-2">
        <div className="col-4 fw-bold bg-light">{label}</div>
        <div className="col-8">{value || "-"}</div>
      </div>
    </div>
  );
}
