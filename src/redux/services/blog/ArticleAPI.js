import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const articleAPI = createApi({
  reducerPath: "ArticleAPI",
  baseQuery: fetchBaseQuery({ baseUrl: "https://gotrip-okdz.onrender.com/" }),
  endpoints: (builder) => ({
    getArticle: builder.query({
      query: () => "blogAPI/article",
      providesTags: ["article"],
    }),
  }),
});
export const {useGetArticleQuery,} = articleAPI;