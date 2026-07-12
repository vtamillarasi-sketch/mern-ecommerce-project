import React from "react";
import { useDispatch } from "react-redux";
import { FiTrash2 } from "react-icons/fi";
import { updateQuantity, removeFromCart } from "../redux/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-ink/10">
      <img
        src={item.imageUrl || "https://via.placeholder.com/80"}
        alt={item.name}
        className="w-16 h-16 object-cover rounded-lg"
      />
      <div className="flex-1">
        <p className="font-medium">{item.name}</p>
        <p className="text-sm text-ink/60">${item.price.toFixed(2)}</p>
      </div>
      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) =>
          dispatch(updateQuantity({ productId: item.product, quantity: Number(e.target.value) }))
        }
        className="w-16 border border-ink/20 rounded-md px-2 py-1 text-center"
      />
      <span className="w-20 text-right font-medium">${(item.price * item.quantity).toFixed(2)}</span>
      <button
        onClick={() => dispatch(removeFromCart(item.product))}
        className="text-ink/40 hover:text-accent transition-colors"
        aria-label={`Remove ${item.name}`}
      >
        <FiTrash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
