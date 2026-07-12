import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/orders", { state: { checkout: true } });
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold mb-2">Your cart is empty</h1>
        <Link to="/" className="text-primary underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
      <div>
        {items.map((item) => (
          <CartItem key={item.product} item={item} />
        ))}
      </div>
      <div className="flex justify-between items-center mt-6 text-lg font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <button
        onClick={handleCheckout}
        className="mt-6 w-full bg-primary hover:bg-primaryDark text-white py-3 rounded-lg transition-colors"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
