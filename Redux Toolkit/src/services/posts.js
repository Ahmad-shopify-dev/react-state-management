import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"


export const postsAPI = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => "posts?_limit=3",
      providesTags: ['Post']
    }),
    addPost: builder.mutation({
      query: (newPost) => ({
        url: "posts",
        method: "POST",
        body: newPost, // Jo data hum bhejenge (title, body, etc.)
      }),
      invalidatesTags: ["Post"], // Isse purana cache khatam hoga aur list auto-refresh hogi
    }),
    deletePost: builder.mutation({
      query: (id) => ({
        url: `posts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Post"], // Delete hote hi list phir se refresh hogi
    }),
  }),
});

export const { useGetPostsQuery, useAddPostMutation, useDeletePostMutation } = postsAPI;
