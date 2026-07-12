import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const placeOrder = createAsyncThunk(
  "orders/place",
  async ({ items, shippingAddress }, { rejectWithValue }) => {
    try {
      const payload = {
        items: items.map((i) => ({ product: i.product, quantity: i.quantity })),
        shippingAddress,
      };
      const { data } = await axiosInstance.post("/orders", payload);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to place order");
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/orders/my");
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load orders");
    }
  }
);
