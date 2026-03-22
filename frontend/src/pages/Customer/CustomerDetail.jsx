import { useParams, useNavigate } from "react-router-dom";
import { useCustomer } from "../../hooks/useCustomer";
import { useDeleteCustomer } from "../../hooks/useDeleteCustomer";

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const  deleteCustomer  = useDeleteCustomer();

const handleDelete = async () => {
  if (!window.confirm("この会員を削除しますか？")) return;

  try {
    await deleteCustomer.mutateAsync(id);

    alert("削除しました");

    navigate("/customers");
  } catch (error) {
    alert("削除失敗");
  }
};

  const { data: customer, isLoading } = useCustomer(id);

  if (isLoading) return <div className="p-4">読み込み中...</div>;
  if (!customer) return <div className="p-4">データがありません</div>;

  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-header bg-primary text-white">会員詳細</div>

        <div className="card-body">
          <div className="row g-3">
            <DetailRow label="会員ID" value={customer.customerId} />
            <DetailRow label="生年月日" value={customer.birthday} />

            <DetailRow label="氏名" value={customer.customerName} />
            <DetailRow label="メールアドレス" value={customer.email} />

            <DetailRow label="氏名（カナ）" value={customer.customerNameKana} />
            <DetailRow label="性別" value={customer.sex} />

            <DetailRow label="電話番号" value={customer.phoneNumber} />
            <DetailRow label="担当者" value={customer.staff?.staffName} />

            <DetailRow label="住所" value={customer.address} />
            <DetailRow label="登録日時" value={customer.createdAt} />
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              className="btn btn-success"
              onClick={() => alert("この会員で申込")}
            >
              この会員で申込
            </button>

            <button
              className="btn btn-primary"
              onClick={() => navigate(`/customer/${id}/edit`)}
            >
              編集
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              削除
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/customers")}
            >
              一覧へ戻る
            </button>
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
