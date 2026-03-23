import { useParams, useNavigate } from "react-router-dom";
import { useContract } from "../../hooks/useContract";
import ApplicationDetailSection from "../../components/application/ApplicationDetailSection";

export default function ContractDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: contract, isLoading } = useContract(id);

  if (isLoading) return <div className="p-4">読み込み中...</div>;
  if (!contract) return <div className="p-4">データがありません</div>;

  return (
    <div className="container-fluid mt-3">

      {/* ===== 契約詳細 ===== */}
      <div className="card mb-3">
        <div className="card-header bg-primary text-white">契約詳細</div>

        <div className="card-body">
          <div className="row g-3">

            <DetailRow label="契約ID" value={contract.contractId} />
            <DetailRow label="顧客名" value={contract.application.customer?.customerName} />

            <DetailRow
              label="申込ID"
              value={contract.application?.applicationId}
            />
            <DetailRow label="契約開始日" value={contract.contractStartDate} />

            <DetailRow label="契約終了日" value={contract.contractEndDate} />
            <DetailRow label="作成日" value={contract.createdAt} />

            <DetailRow label="契約ステータス" value={contract.contractStatus} />
            <DetailRow label="作成者" value={contract.createdAt} />

          </div>
        </div>
      </div>

      {/* ===== 申込詳細 + 商品一覧（共通） ===== */}
      <ApplicationDetailSection app={contract.application} />

      {/* ===== ボタン ===== */}
      <div className="d-flex justify-content-end gap-2 mt-3">
        <button className="btn btn-primary">支払</button>

        <button className="btn btn-danger">契約取消</button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/contracts")}
        >
          戻る
        </button>
      </div>

    </div>
  );
}

/* 契約専用Row */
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