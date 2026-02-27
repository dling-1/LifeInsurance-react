import { useState } from "react";

function CustomerList() {
  const [customers] = useState([
    {
      id: 32,
      name: "佐藤 花子",
      gender: "女",
      age: 35,
      birth: "1990-01-29",
      phone: "070-0000-0000",
      address: "東京都新宿区1-1-1",
      email: "sato@example.com",
      staff: "山田 太郎",
    },
  ]);

  return (
    <div className="container-fluid mt-3">
      {/* 検索条件 */}
      <div className="card mb-3">
        <div className="card-header bg-primary text-white">
          会員情報検索条件
        </div>

        <div className="card-body">
          <div className="row mb-3">
            <div className="col-md-4">
              <label>会員名</label>
              <input className="form-control" />
            </div>

            <div className="col-md-4">
              <label>生年月日</label>
              <input type="date" className="form-control" />
            </div>

            <div className="col-md-4">
              <label>住所</label>
              <input className="form-control" />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <label>会員ID</label>
              <input className="form-control" />
            </div>

            <div className="col-md-4">
              <label>電話番号</label>
              <input className="form-control" />
            </div>

            <div className="col-md-4">
              <label>メール</label>
              <input className="form-control" />
            </div>
          </div>

          <div className="text-end">
            <button className="btn btn-secondary me-2">初期化</button>
            <button className="btn btn-primary me-2">検索</button>
            <button className="btn btn-success">新規会員登録</button>
          </div>
        </div>
      </div>

      {/* 一覧 */}
      <div className="card">
        <div className="card-header bg-primary text-white">会員情報一覧</div>

        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>会員ID</th>
                <th>氏名</th>
                <th>性別</th>
                <th>年齢</th>
                <th>生年月日</th>
                <th>電話番号</th>
                <th>住所</th>
                <th>メールアドレス</th>
                <th>担当者</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.gender}</td>
                  <td>{c.age}</td>
                  <td>{c.birth}</td>
                  <td>{c.phone}</td>
                  <td>{c.address}</td>
                  <td>{c.email}</td>
                  <td>{c.staff}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary">
                      詳細
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CustomerList;
