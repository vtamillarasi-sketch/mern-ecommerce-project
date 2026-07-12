import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { placeOrder, fetchMyOrders } from "../redux/thunks/orderThunks";
import { clearCart } from "../redux/slices/cartSlice";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const Orders = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { items: cartItems } = useSelector((state) => state.cart);
  const { items: orders, loading, error, lastOrder } = useSelector((state) => state.orders);
  const [address, setAddress] = useState("");
  const [placed, setPlaced] = useState(false);

  const isCheckout = location.state?.checkout && cartItems.length > 0 && !placed;

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const result = await dispatch(placeOrder({ items: cartItems, shippingAddress: address }));
    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      setPlaced(true);
      dispatch(fetchMyOrders());
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      {isCheckout && (
        <form onSubmit={handlePlaceOrder} className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <h2 className="font-semibold mb-3">Checkout</h2>
          {error && <p className="text-accent mb-2">{error}</p>}
          <textarea
            required
            placeholder="Shipping address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-ink/20 rounded-lg p-3 mb-3"
            rows={3}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primaryDark disabled:opacity-50 text-white px-6 py-2 rounded-lg transition-colors"
          >
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </form>
      )}

      {placed && lastOrder && (
        <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-6">
          Order placed successfully! Order ID: {lastOrder._id}
        </div>
      )}

      {orders.length === 0 && !loading && <p className="text-ink/60">You have no orders yet.</p>}

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-sm">Order #{order._id.slice(-6)}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>
            <ul className="text-sm text-ink/70 mb-2">
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} × {item.quantity}
                </li>
              ))}
            </ul>
            <div className="text-right font-semibold">${order.totalAmount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
