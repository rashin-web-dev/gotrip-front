import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const foodTypesAPI = createApi({ 
    reducerPath: 'foodTypesAPI',
    baseQuery: fetchBaseQuery({baseUrl:'https://gotrip-okdz.onrender.com'}),
    endpoints: (builder) => ({
        getFoodTypes: builder.query({
            query: ()=>'foodsAPI/food-types/',
            providesTags: ['foodTypes'],
        }),

    })
})
export const {useGetFoodTypesQuery,} = foodTypesAPI;

