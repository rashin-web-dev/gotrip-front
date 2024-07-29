import React from 'react';
import Food from '../../components/Food';
import { useGetFoodQuery } from '../../redux/services/foods/foodAPI ';
import { useAddOrderMutation } from '../../redux/services/foods/orderAPI';
import CurrentUser from '../../CurrentUser';
import queryString from 'query-string';

function FoodsList(user) {
    const { data: foods } = useGetFoodQuery();
    const [addOrder] = useAddOrderMutation();
    const addToOrder = async (id) => {
        const userId = user.user.id;
        console.log(userId)

        try {
            const payload = await addOrder(queryString.stringify({
                foods_number: 1,
                Client: userId,
                food: id,
            }))
            console.log('fulfilled', payload);
            console.log('order successful:', payload.data);
        } catch (error) {
            console.log('order error:', error);
            console.log('Raw response:', error.response);
        }
    }

    return (
        <div>
            {foods && foods.map((food) => (
                
                <Food key={food.id} food={food} addToOrder={addToOrder}></Food>

                
            ))}
        </div>
    );
}

export default CurrentUser(FoodsList);