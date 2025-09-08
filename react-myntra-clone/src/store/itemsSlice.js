import { createSlice } from "@reduxjs/toolkit";

const itemsSlice = createSlice({
  name: "items",
  initialState: [],
  reducers: {
    addInitialItems: (state, action) => {
      state = action.payload; //modifying the state
      // console.log(action);
      return state;
    },
  },
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice;
