import { configureStore } from '@reduxjs/toolkit'
import logReducer from './features/logSlice'
import openLoginReducer from './features/openLoginSlice'
import activeTabReducer from './features/activeTabSlice';

export const makeStore = () => {
 return configureStore({
   reducer: {
    user: logReducer,
    modal: openLoginReducer,    
    acitveLight: activeTabReducer
   },
   
    //  middleware: (getDefaultMiddleware) => 
    // getDefaultMiddleware().concat(postsApi.middleware),
 });
};
