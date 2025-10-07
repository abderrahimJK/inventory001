import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Order {
  id: string;
  status: string;
}

interface OrderState {
  items: Order[];
}

const initialState: OrderState = {
  items: [],
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders(state, action: PayloadAction<Order[]>) {
      state.items = action.payload;
    },
  },
});

export const { setOrders } = orderSlice.actions;
export default orderSlice.reducer;
