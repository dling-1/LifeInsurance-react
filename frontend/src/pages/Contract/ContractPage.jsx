import { useState } from "react";
import { useContracts } from "../../hooks/useContracts";
import ContractSearch from "./ContractSearch";
import ContractList from "./ContractList";

export default function ContractPage() {
  const [search, setSearch] = useState(null);

  const {
    data: contracts = [],
    isLoading,
    error,
  } = useContracts(search);

  const handleSearch = (params) => {
    setSearch(params);
  };

  return (
    <div className="container-fluid mt-3">

      {/* 検索 */}
      <ContractSearch onSearch={handleSearch} />

      {/* 一覧 */}
      {isLoading ? (
        <div>読み込み中...</div>
      ) : error ? (
        <div className="text-danger">
          {error.status === 404
            ? "データがありません"
            : "エラーが発生しました"}
        </div>
      ) : (
        <ContractList contracts={contracts} />
      )}

    </div>
  );
}