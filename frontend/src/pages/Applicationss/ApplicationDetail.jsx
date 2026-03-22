import { useParams, useNavigate } from "react-router-dom";
import { useApplication } from "../../hooks/useApplication";
import { useDeleteApplication } from "../../hooks/useDeleteApplication";

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const deleteApplication = useDeleteApplication();
  const { data: app, isLoading } = useApplication(id);

  const handleDelete = async () => {
    if (!window.confirm("この申込を削除しますか？")) return;

    try {
      await deleteApplication.mutateAsync(id);
      alert("削除しました");
      navigate("/applications");
    } catch (error) {
      alert("契約が存在するため削除できません");
    }
  };

  if (isLoading) return <div className="p-4">読み込み中...</div>;
  if (!app) return <div className="p-4">データがありません</div>;

  return (
    <div className="container-fluid mt-3">
      {/* ===== 基本情報 ===== */}
      <div className="card mb-3">
        <div className="card-header bg-primary text-white">申込詳細</div>

        <div className="card-body">
          <div className="row g-3">
            <DetailRow label="申込ID" value={app.applicationId} />
            <DetailRow label="顧客名" value={app.customer?.customerName} />

            <DetailRow label="支払方法" value={app.paymentMethod} />
            <DetailRow label="申込ステータス" value={app.applicationStatus} />

            <DetailRow label="申込日" value={app.appliedDate} />
            <DetailRow label="作成日" value={app.createdAt} />

            <DetailRow
              label="合計保険料"

              value={`${app.totalPremium?.toLocaleString()} 円`}
            />
          </div>
        </div>
      </div>

      {/* ===== 明細（商品一覧） ===== */}
      <div className="card">
        <div className="card-header bg-primary text-white">申込商品一覧</div>

        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>商品名</th>
                <th>種別</th>
                <th>期間</th>
                <th>保険料</th>
                <th>保障額</th>
              </tr>
            </thead>

            <tbody>
              {app.detailList?.map((d) => (
                <tr key={d.detailId}>
                  <td>{d.detailId}</td>
                  <td>{d.product?.productName}</td>
                  <td>{d.product?.productType}</td>
                  <td>{d.product?.insuranceTerm}</td>
                  <td>{d.product?.premiumAmount}</td>
                  <td>{d.product?.insuranceAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ===== ボタン ===== */}
        <div className="d-flex justify-content-end gap-2 p-3">
          {app.applicationStatus === "新規" && (
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/applications/${id}/edit`)}
            >
              編集
            </button>
          )}

          <button className="btn btn-danger" onClick={handleDelete}>
            削除
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => navigate("/applications")}
          >
            一覧へ戻る
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== 共通Row（会員と同じ） ===== */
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
