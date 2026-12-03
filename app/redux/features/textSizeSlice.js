import { createSlice } from '@reduxjs/toolkit';

const textSizeSlice = createSlice({
 name: 'textSize',
 initialState: { activeSize: "size-1" },
 reducers: {
   sizeOne: (state) => {
      state.activeSize = "size-1"
     },
   sizeTwo: (state) => {
      state.activeSize = "size-2"
    },
   sizeThree: (state) => {
      state.activeSize = "size-3"
    },
   sizeFour: (state) => {
      state.activeSize = "size-4"
    },
  }
});


export const { sizeOne, sizeTwo, sizeThree, sizeFour } = textSizeSlice.actions;
export default textSizeSlice.reducer;
