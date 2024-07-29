import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from '@reduxjs/toolkit/query'
// import { listsAPI } from "./servises/listsAPI";

import { hotelAPI } from "./services/hotel/hotelAPI";
import { registerAPI } from "./services/auth/registerAPI";
import { verifyAPI } from "./services/auth/verifyAPI";
import { loginAPI } from "./services/auth/loginAPI";
import { logoutAPI } from "./services/auth/logoutAPI";
import { roomAPI } from "./services/rooms/roomAPI";
import { foodAPI } from "./services/foods/foodAPI ";
import { foodTypesAPI } from "./services/foods/foodTypesAPI";
import { orderAPI } from "./services/foods/orderAPI";
import { reservationAPI } from "./services/rooms/reservationAPI";
import { userPnaelAPI } from "./services/userPnael/userPnaelAPI";
import { articleAPI } from "./services/blog/ArticleAPI";
import { advertisingAPI } from "./services/blog/AdvertisingAPI";
import foodOrdersReducer from "./foodOrderSlice";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig={
    key:"rood",
    storage:storage
}
const persistReducer1 = persistReducer(persistConfig, foodOrdersReducer)
const store = configureStore({
    reducer:{
        // [listsAPI.reducerPath]: listsAPI.reducer,
        [hotelAPI.reducerPath]: hotelAPI.reducer,
        [registerAPI.reducerPath]: registerAPI.reducer,
        [roomAPI.reducerPath]: roomAPI.reducer,
        [foodAPI.reducerPath]: foodAPI.reducer,
        [foodTypesAPI.reducerPath]: foodTypesAPI.reducer,
        [orderAPI.reducerPath]: orderAPI.reducer,
        [reservationAPI.reducerPath]: reservationAPI.reducer,
        [verifyAPI.reducerPath]: verifyAPI.reducer,
        [loginAPI.reducerPath]: loginAPI.reducer,
        [logoutAPI.reducerPath]: logoutAPI.reducer,
        [userPnaelAPI.reducerPath]: userPnaelAPI.reducer,
        [articleAPI.reducerPath]: articleAPI.reducer,
        [advertisingAPI.reducerPath]: advertisingAPI.reducer,
        foodOrders: foodOrdersReducer,
        persistReducer1
    },
    middleware: (getDefaultMiddleware) =>
        // getDefaultMiddleware().concat(listsAPI.middleware),
        getDefaultMiddleware()
        .concat(hotelAPI.middleware)
        .concat(registerAPI.middleware)
        .concat(roomAPI.middleware)
        .concat(foodAPI.middleware)
        .concat(foodTypesAPI.middleware)
        .concat(orderAPI.middleware)
        .concat(reservationAPI.middleware)
        .concat(verifyAPI.middleware)
        .concat(loginAPI.middleware)
        .concat(logoutAPI.middleware)
        .concat(userPnaelAPI.middleware)
        .concat(articleAPI.middleware)
        .concat(advertisingAPI.middleware)
})
setupListeners(store.dispatch)

export default store;
export const persistStore1 = persistStore(store)