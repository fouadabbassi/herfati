import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import companyReducer from "./companySlice";
import freeJobReducer from "./freeJobSlice";
import groupReducer from "./groupSlice";
import messageReducer from "./messageSlice";
import notificationReducer from "./notificationSlice";
import ratingReducer from "./ratingSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        company: companyReducer,
        freeJob: freeJobReducer,
        group: groupReducer,
        message: messageReducer,
        notification: notificationReducer,
        rating: ratingReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export default store;
