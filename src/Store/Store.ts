// store.ts
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage
import { persistReducer, persistStore } from 'redux-persist';
import { combineReducers } from 'redux';
import counterReducer from './counterSlice'; // example slice

import authReducer from './features/auth/authSlice';
import csvReducer from './features/CSV/csvSclice';


const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['counter','auth', 'csv'], 
};

const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  csv: csvReducer , 
  
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
       
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
