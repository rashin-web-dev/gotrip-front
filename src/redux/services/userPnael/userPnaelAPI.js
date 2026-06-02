import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userPnaelAPI = createApi({ 
    reducerPath: 'cartAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://gotrip-okdz.onrender.com'}),
    endpoints: (builder) => ({
        getCart: builder.query({
            query: (userId) => `accounts/UserCartAPI/${userId}`,
            providesTags: ['cart'],
        }),


    })
})
// useAddListMutation, useDeleteListMutation
export const {useGetCartQuery,} = userPnaelAPI;

