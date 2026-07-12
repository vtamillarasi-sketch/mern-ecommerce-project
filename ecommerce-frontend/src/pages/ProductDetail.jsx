import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, fetchRecommendations } from "../redux/thunks/productThunks";
import { clearCurrentProduct } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";
import ProductCard from "../components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current, recommendations, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchRecommendations(id));
    return () => dispatch(clearCurrentProduct());
  }, [dispatch, id]);

  if (loading || !current) {
    return <div className="max-w-6xl mx-auto px-4 py-10">{error || "Loading product..."}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={current.imageUrl || "https://via.placeholder.com/500"}
          alt={current.name}
          className="w-full rounded-xl object-cover max-h-[420px]"
        />
        <div>
          <p className="text-sm text-primary font-medium">{current.category}</p>
          <h1 className="text-3xl font-semibold mt-1">{current.name}</h1>
          <p className="text-ink/70 mt-3">{current.description}</p>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-display text-primary">${current.price.toFixed(2)}</span>
            <span className="text-sm text-ink/50">{current.stock} in stock</span>
          </div>
          <button
            onClick={() => dispatch(addToCart({ product: current, quantity: 1 }))}
            disabled={current.stock === 0}
            className="mt-6 bg-primary hover:bg-primaryDark disabled:opacity-50 text-white px-6 py-3 rounded-lg transition-colors"
          >
            {current.stock === 0 ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </div>

      {recommendations.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold mb-4">You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {recommendations.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
