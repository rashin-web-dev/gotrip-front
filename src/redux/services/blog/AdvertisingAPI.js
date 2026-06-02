import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const advertisingAPI = createApi({
  reducerPath: "advertisingAPI",
  baseQuery: fetchBaseQuery({ baseUrl: "https://gotrip-okdz.onrender.com/"}),
  endpoints: (builder) => ({
    getAdvertising: builder.query({
      query: () => "blogAPI/advertising",
      providesTags: ["advertising"],
    }),
  }),
});
export const {useGetAdvertisingQuery,} = advertisingAPI;