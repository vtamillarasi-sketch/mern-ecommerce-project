import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/products", { params: filters });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load products");
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/products/${id}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load product");
    }
  }
);

export const fetchRecommendations = createAsyncThunk(
  "products/fetchRecommendations",
  async (productId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/recommendations/${productId}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load recommendations");
    }
  }
);
