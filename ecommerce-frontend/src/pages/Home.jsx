import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiSearch } from "react-icons/fi";
import { fetchProducts } from "../redux/thunks/productThunks";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error, pages, page } = useSelector((state) => state.products);

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [pageNum, setPageNum] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts({ keyword, category, sort, page: pageNum, limit: 8 }));
  }, [dispatch, keyword, category, sort, pageNum]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPageNum(1);
    dispatch(fetchProducts({ keyword, category, sort, page: 1, limit: 8 }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <section className="mb-8">
        <h1 className="text-3xl font-semibold mb-1">Shop the collection</h1>
        <p className="text-ink/60">Search, filter, and sort products fetched live from the API.</p>
      </section>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-ink/20 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-ink/20"
        >
          <option value="">All categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Footwear">Footwear</option>
          <option value="Fitness">Fitness</option>
          <option value="Accessories">Accessories</option>
          <option value="Home">Home</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 rounded-lg border border-ink/20"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
        <button type="submit" className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primaryDark transition-colors">
          Search
        </button>
      </form>

      {loading && (
        <div className="flex items-center gap-2 text-ink/60 mb-4">
          <span className="spinner" />
          Loading products...
        </div>
      )}
      {error && <p className="text-accent">{error}</p>}

      {!loading && items.length === 0 && (
        <p className="text-ink/60">No products found. Try a different search or run the backend seed script.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {items.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPageNum(p)}
              className={`w-9 h-9 rounded-full ${
                p === page ? "bg-primary text-white" : "bg-white border border-ink/20"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
