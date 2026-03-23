export default function ApplicationDetailSection({ app }) {
    if (!app) return null;
  
    return (
      <>
        {/* ===== 申込詳細 ===== */}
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
                value={`${app.totalPremium?.toLocaleString() || 0} 円`}
                highlight
              />
            </div>
          </div>
        </div>
  
        {/* ===== 商品一覧 ===== */}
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
                {app.detailList?.length > 0 ? (
                  app.detailList.map((d) => (
                    <tr key={d.detailId}>
                      <td>{d.detailId}</td>
                      <td>{d.product?.productName}</td>
                      <td>{d.product?.productType}</td>
                      <td>{d.product?.insuranceTerm}</td>
                      <td>{d.product?.premiumAmount}</td>
                      <td>{d.product?.insuranceAmount}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      明細はありません
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }
  
  /* 共通Row */
  function DetailRow({ label, value, highlight }) {
    return (
      <div className="col-md-6">
        <div className="row border-bottom py-2">
          <div className="col-4 fw-bold bg-light">{label}</div>
          <div className={`col-8 ${highlight ? "text-danger fw-bold" : ""}`}>
            {value || "-"}
          </div>
        </div>
      </div>
    );
  }