import { useState } from "react";
import { useApplications } from "../../hooks/useApplications";
import ApplicationSearch from "./ApplicationSearch";
import ApplicationList from "./ApplicationList";

export default function ApplicationPage() {
  const [search, setSearch] = useState(null);

  const { data: applications = [], isLoading } = useApplications(search);

  const handleSearch = (params) => {
    setSearch(params);
  };

  return (
    <div className="container-fluid mt-3">
      {/* 検索 */}
      <ApplicationSearch onSearch={handleSearch} />

      {/* 一覧 */}
      {isLoading ? (
        <div>読み込み中...</div>
      ) : (
        <ApplicationList applications={applications} />
      )}
    </div>
  );
}
