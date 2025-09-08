import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: "bag",
  initialState: [], // only contains the id of the clicked items which will be stored in cart/bag.
  reducers: {
    addToBag: (state, action) => {
      state.push(action.payload); // AS we are modifying the state, so no return statement is required.
    },
    deleteFromCart: (state, action) => {
      return state.filter((itemId) => itemId !== action.payload); // Here, we are not modifying the exixting state. By filtering we are returning another new state,  that's why the return statement.
    },
  },
});

export const bagActions = bagSlice.actions;

export default bagSlice;
