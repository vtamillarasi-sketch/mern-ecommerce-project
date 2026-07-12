import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiShoppingCart } from "react-icons/fi";
import { addToCart } from "../redux/slices/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="card-hover bg-white rounded-xl shadow-sm hover:shadow-md overflow-hidden flex flex-col">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.imageUrl || "https://via.placeholder.com/300"}
          alt={product.name}
          className="w-full h-44 object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product._id}`} className="font-semibold text-ink hover:text-primary line-clamp-1">
          {product.name}
        </Link>
        <p className="text-xs text-ink/60 mb-2">{product.category}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-display text-lg text-primary">${product.price.toFixed(2)}</span>
          <button
            onClick={() => dispatch(addToCart({ product, quantity: 1 }))}
            className="bg-primary hover:bg-primaryDark text-white p-2 rounded-full transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <FiShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
