import { useNavigate } from "react-router-dom";

export default function CustomerList({ customers = [] }) {
  const navigate = useNavigate();

  if (!customers.length) {
    return (
      <div className="card">
        <div className="card-header bg-primary text-white">会員情報一覧</div>
        <div className="card-body text-center">データがありません</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">会員情報一覧</div>

      <div className="card-body p-0">
        <table className="table table-bordered table-hover mb-0 align-middle">
          <thead className="table-light text-center">
            <tr>
              <th>会員ID</th>
              <th>氏名</th>
              <th>性別</th>
              <th>年齢</th>
              <th>生年月日</th>
              <th>電話番号</th>
              <th>住所</th>
              <th>メール</th>
              <th>担当者</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.customerId} className="text-center">
                <td>{c.customerId}</td>
                <td>{c.customerName}</td>
                <td>{c.gender}</td>
                <td>{c.age}</td>
                <td>{c.birthday}</td>
                <td>{c.phoneNumber}</td>
                <td>{c.address}</td>
                <td>{c.email}</td>
                <td>{c.staff?.staffName}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => navigate(`/customer/${c.customerId}`)}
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
