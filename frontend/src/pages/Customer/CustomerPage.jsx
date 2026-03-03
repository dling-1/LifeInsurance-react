import { useState } from "react";
import { useCustomers } from "../../hooks/useCustomers";
import CustomerSearch from "./CustomerSearch";
import CustomerList from "./CustomerList";

export default function CustomerPage() {
  const [search, setSearch] = useState({});
  const [page, setPage] = useState(0);

  const { data: customers = [], isLoading } = useCustomers(search, page);

  // 🔍 検索ボタン押下
  const handleSearch = (params) => {
    setPage(0); // ページをリセット
    setSearch(params);
  };
  return (
    <div className="container-fluid mt-3">
      <CustomerSearch onSearch={handleSearch} />

      {isLoading ? (
        <div>読み込み中...</div>
      ) : (
        <CustomerList customers={customers} />
      )}
    </div>
  );
}
