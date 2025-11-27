import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchItems } from "../features/products/itemsSlice";
import ProductCard from "../components/ProductCard/ProductCard";
import Spinner from "../components/Spinner/Spinner";
import ErrorBox from "../components/ErrorBox/ErrorBox";
import "./ProductList.css";

function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchInput, setSearchInput] = useState(query);

  const dispatch = useDispatch();
  const {
    list: products,
    loadingList,
    errorList,
  } = useSelector((state) => state.products);

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    dispatch(fetchItems(query));
  }, [query, dispatch]);

  const handleSearch = () => {
    const trimmed = searchInput.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const handleClear = () => {
    setSearchInput("");
    setSearchParams({});
  };

  const handleReload = () => {
    setSearchParams({ q: query });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <div>
      <h1 className="product-title">Product List</h1>

      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
        <button className="search-button clear-button" onClick={handleClear}>
          Clear
        </button>
        <button className="search-button reload-button" onClick={handleReload}>
          Reload
        </button>
      </div>

      {loadingList && <Spinner />}
      {errorList && <ErrorBox message={errorList} />}

      {!loadingList && query && products.length === 0 && (
        <p className="no-results">No products found for "{query}"</p>
      )}
      {!loadingList && !query && products.length === 0 && (
        <p className="no-results">Enter search term to find products</p>
      )}

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
