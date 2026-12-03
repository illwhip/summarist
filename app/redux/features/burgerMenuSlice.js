import { createSlice } from '@reduxjs/toolkit';

const burgerMenuSlice = createSlice({
 name: 'burgerMenu',
 initialState: { isOpen: false },
 reducers: {
   openMenu: (state) => {
      state.isOpen = true
     },
   closeMenu: (state) => {
      state.isOpen = false
    },
  }
});


export const { openMenu, closeMenu } = burgerMenuSlice.actions;
export default burgerMenuSlice.reducer;

