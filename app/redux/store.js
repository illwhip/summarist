import { configureStore } from '@reduxjs/toolkit'
import logReducer from './features/logSlice'
import openLoginReducer from './features/openLoginSlice'
import textSizeReducer from './features/textSizeSlice'

export const makeStore = () => {
 return configureStore({
   reducer: {
    user: logReducer,
    modal: openLoginReducer,    
    textSize: textSizeReducer,
   },
   
    //  middleware: (getDefaultMiddleware) => 
    // getDefaultMiddleware().concat(postsApi.middleware),
 });
};
