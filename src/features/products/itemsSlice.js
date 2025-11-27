import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAll, getById } from '../../services/itemsService';

export const fetchItems = createAsyncThunk(
  'products/getList',
  async (query = '', { rejectWithValue }) => {
    try {
      const data = await getAll(query);
      return data.products;
    } catch (err) {
      return rejectWithValue('Failed to load products');
    }
  }
);

export const fetchItemById = createAsyncThunk(
  'products/getById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await getById(id);
      return data;
    } catch (err) {
      return rejectWithValue('Failed to load product');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [],
    selectedItem: null,
    loadingList: false,
    loadingItem: false,
    errorList: null,
    errorItem: null,
    query: ""
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchItems.pending, (state, action) => {
      state.loadingList = true;
      state.errorList = null;
      state.query = action.meta.arg; 
    });
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      state.loadingList = false;
      state.list = action.payload;
    });
    builder.addCase(fetchItems.rejected, (state, action) => {
      state.loadingList = false;
      state.errorList = action.payload;
    });

    builder.addCase(fetchItemById.pending, (state) => {
      state.loadingItem = true;
      state.errorItem = null;
      state.selectedItem = null;
    });
    builder.addCase(fetchItemById.fulfilled, (state, action) => {
      state.loadingItem = false;
      state.selectedItem = action.payload;
    });
    builder.addCase(fetchItemById.rejected, (state, action) => {
      state.loadingItem = false;
      state.errorItem = action.payload;
    });
  },
});

export default productsSlice.reducer;