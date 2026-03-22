import { useNavigate } from "react-router-dom";

export default function ApplicationList({ applications = [] }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">申込情報一覧</div>

      <div className="card-body p-0">
        <table className="table table-bordered mb-0">
          <thead className="table-light">
            <tr>
              <th>申込ID</th>
              <th>顧客名</th>
              <th>申込日</th>
              <th>支払方法</th>
              <th>申込ステータス</th>
              <th>作成日</th>
              <th>操作</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((a) => (
              <tr key={a.applicationId}>
                <td>{a.applicationId}</td>
                <td>{a.customer?.customerName}</td>
                <td>{a.appliedDate}</td>
                <td>{a.paymentMethod}</td>
                <td>{a.applicationStatus}</td>
                <td>{a.createdAt}</td>

                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => navigate(`/applications/${a.applicationId}`)}
                  >
                    詳細
                  </button>

                  {a.applicationStatus === "承認済" && (
                    <button className="btn btn-success btn-sm">契約</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
