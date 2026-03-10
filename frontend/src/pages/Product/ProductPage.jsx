import { useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import ProductSearch from "./ProductSearch";
import ProductList from "./ProductList";

export default function ProductPage() {

  const [search, setSearch] = useState({});
  const [page, setPage] = useState(0);

  const { data: products = [], isLoading } = useProducts(search, page);

  // 🔍 検索ボタン押下
  const handleSearch = (params) => {
    setPage(0); // ページリセット
    setSearch(params);
  };

  return (
    <div className="container-fluid mt-3">

      <ProductSearch onSearch={handleSearch} />

      {isLoading ? (
        <div>読み込み中...</div>
      ) : (
        <ProductList products={products} />
      )}

    </div>
  );
}