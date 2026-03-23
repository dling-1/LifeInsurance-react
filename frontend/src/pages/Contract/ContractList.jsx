import { useNavigate } from "react-router-dom";

export default function ContractList({ contracts = [] }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        契約情報一覧
      </div>

      <div className="card-body p-0">
        <table className="table table-bordered mb-0">

          {/* ===== ヘッダー ===== */}
          <thead className="table-light">
            <tr>
              <th>顧客名</th>
              <th>契約ID</th>
              <th>契約ステータス</th>
              <th>契約開始日</th>
              <th>契約終了日</th>
              <th>担当者</th>
              <th></th>
            </tr>
          </thead>

          {/* ===== データ ===== */}
          <tbody>
            {contracts.map((c) => (
              <tr key={c.contractId}>

                {/* 顧客名 */}
                <td>{c.application.customer?.customerName}</td>

                {/* 契約ID */}
                <td>{c.contractId}</td>

                {/* ステータス */}
                <td>{c.contractStatus}</td>

                {/* 開始日 */}
                <td>{c.contractStartDate}</td>

                {/* 終了日 */}
                <td>{c.contractEndDate}</td>

                {/* 担当者 */}
                <td>{c.createdBy}</td>

                {/* 操作 */}
                <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() =>
                      navigate(`/contracts/${c.contractId}`)
                    }
                  >
                    詳細
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}