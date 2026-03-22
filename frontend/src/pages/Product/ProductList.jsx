import { useNavigate } from "react-router-dom";

export default function ProductList({ products = [] }) {

  const navigate = useNavigate();
  return (
    <div className="card">
      <div className="card-header bg-primary text-white">商品情報一覧</div>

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
              <th>販売ステータス</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.productId}>
                <td>{p.productId}</td>
                <td>{p.productName}</td>
                <td>{p.productType}</td>
                <td>{p.insuranceTerm}</td>
                <td>{p.premiumAmount}</td>
                <td>{p.insuranceAmount}</td>
                <td>{p.saleStatus}</td>

                <td>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/products/${p.productId}`)}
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
