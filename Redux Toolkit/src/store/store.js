
import { configureStore } from "@reduxjs/toolkit";
import tasksSlice from "./tasksSlice";
import themeSlice from "./themeSlice";
import { postsAPI } from "../services/posts";

const store = configureStore({
    reducer: {
        tasks: tasksSlice,
        theme: themeSlice,
        [postsAPI.reducerPath]: postsAPI.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(postsAPI.middleware)
});

export default store;


