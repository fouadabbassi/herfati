import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import companyReducer from "./companySlice";
import freeJobReducer from "./freeJobSlice";
import groupReducer from "./groupSlice";
import messageReducer from "./messageSlice";
import notificationReducer from "./notificationSlice";
import ratingReducer from "./ratingSlice";
import applicationReducer from "./applicationSlice";
import savedJobReducer from "./savedJobSlice";

// Single Redux Toolkit store — one standard for the whole app
const store = configureStore({
    reducer: {
        auth: authReducer,
        company: companyReducer,
        freeJob: freeJobReducer,
        group: groupReducer,
        message: messageReducer,
        notification: notificationReducer,
        rating: ratingReducer,
        application: applicationReducer,
        savedJob: savedJobReducer,
    },
});

export default store;
