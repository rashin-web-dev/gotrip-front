import React, { useState, } from 'react';
import Heart from "react-animated-heart";
import { useAddFoodLikeMutation } from '../redux/services/foods/foodAPI ';
import Swal from 'sweetalert2';
import queryString from 'query-string';
import { useGetLikeFoodQuery } from '../redux/services/foods/foodAPI ';
import { useAddOrderMutation } from '../redux/services/foods/orderAPI';
import { useDeleteFoodLikeMutation } from '../redux/services/foods/foodAPI ';
import { useGetCartQuery } from '../redux/services/userPnael/userPnaelAPI';
import { motion } from "framer-motion";
import { useDispatch, useSelector } from 'react-redux';
// import { addFoodOrder } from '../redux/foodOrderSlice';



function Food({ food, children, condition, user }) {
    const { data: cart, refetch: Cartrefetch } = useGetCartQuery(user.user?.id);
    const totalOrderCost = cart?.orders?.reduce((sum, order) => sum + order.total_price, 0);
    const foodIdExists = cart?.orders?.some((order) => order.food.id === food.id);
    // const dispatch = useDispatch()
    const sliceFoods = useSelector((state)=>state.foodOrders.orderList);
    console.log(sliceFoods)
    const [addLike, { error: likeError, isError: likeIsError }] = useAddFoodLikeMutation()
    const [addOrder, { error, isError }] = useAddOrderMutation();
    // const [ordered, setOrdered] = useState(null)



    const { data: foodLikes, refetch } = useGetLikeFoodQuery();
    const [isLiked, setIsLiked] = useState(false);
    const [deleteFoodLike] = useDeleteFoodLikeMutation();


    const isFind = (id) => {
        return cart?.orders?.some((element) => {
            if (element?.food.id === id) {
                return true;
            }
            return false;
        });
    };

    const addToOrder = async (food) => {
        try {
            await Cartrefetch();
            const userId = user.user.id;
            if (isError) {
                console.log(error.data);
            } else {
                if (await isFind(food.id)) {
                    Swal.fire({
                        icon: 'warning',
                        text: 'You have already ordered this food!',
                    });
                } else {
                    const response = await addOrder(queryString.stringify({
                        foods_number: 1,
                        Client: userId,
                        food: food.id,
                    }));
                    console.log(response)
                    // dispatch(addFoodOrder(queryString.stringify({
                    //     // id: food.id,
                    //     foods_number: 1,
                    //     Client: userId,
                    //     food: food,
                    // })))
                    Cartrefetch()

                    if (response?.data) {
                        Swal.fire({
                            icon: 'success',
                            text: response.data.message,
                        });
                        // setOrdered(food.id)
                    } else if (response?.error && response.error.data) {
                        Swal.fire({
                            icon: 'warning',
                            text: response.error.data.message,
                        });
                    } else {
                        Swal.fire({
                            icon: 'warning',
                            text: 'Unknown error occurred.',
                        });
                    }
                }
            }
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'info',
                html:
                    'You have to <b><a href="/login">Login</a></b> or <b><a href="/register">Register</a></b> first',
                    
            });
        }
    };


    const handleLike = async (food_id) => {
        if (likeIsError) {
            // console.log(likeError.data);
            Swal.fire({
                icon: 'error',
                text: likeError.data,
            });
        } else {
            const like = foodLikes?.find(like => like?.user_liked === user?.user?.id && like?.food === food.id);
            if (like) {

                await deleteFoodLike(like.id);
                const foodDiv = document.getElementById(`food_${food_id}`);
                foodDiv.style.transition = 'opacity 0.8s';
                foodDiv.style.opacity = 0;
                await refetch()
            }
            else {
                // console.log(user)
                // console.log(user?.id)
                const response = addLike(queryString.stringify({
                    food: parseInt(food_id),
                    user_liked: user?.user?.id,
                }));
                setIsLiked(!isLiked);
                response.then(async (response) => {
                    // console.log(response);
                    if (response.data) {
                        Swal.fire({
                            icon: 'success',
                            text: response.data.message,
                            width: 400,
                        });
                        await refetch()
                    } else {
                        Swal.fire({
                            icon: 'warning',
                            text: response.error.data.message,
                        });
                    }
                });
            }

        }
    };

    return (
      <div
        id={`food_${food.id}`}
        className={`font-Kalam-Regular text-stone-100 ${condition ? "fixed inset-0 z-50 flex items-center justify-center backdrop-filter backdrop-blur-sm" : " flex flex-col justify-center items-center mt-[2rem] "}`}
      >
        <div
          className={` ${condition ? "" : "flex items-center justify-center"}`}
        ></div>
        {/* {sliceFoods && sliceFoods.map((i)=>{
                console.log(i)
                return <h2>{i}</h2>
            })} */}
        <div className="  top-11  rounded-lg relative">
          <div className=" h-[38rem] max-w-[32rem]   bg-food-pattern bg-cover p-3 bg-no-repeat   float-right  rounded-lg">
            <div className="flex justify-between">
              <motion.img
                className="w-56 h-60"
                src={`${food.food_img}`}
                alt={food.name}
                initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  type: "spring",
                  stiffness: 120,
                }}
              />
              <div className="flex items-end justify-between  flex-col">
                <div className=" relative   float-right">
                  {user?.user && foodLikes && (
                    <div className="App">
                      <Heart
                        isClick={foodLikes?.some(
                          (like) =>
                            like?.user_liked === user?.user?.id &&
                            like?.food === food.id,
                        )}
                        onClick={() => handleLike(food.id)}
                      />
                    </div>
                  )}
                </div>
                <div className="bg-red_paint_n ml-0  bg-contain  bg-no-repeat text-3xl bg-origin-content w-[17rem] h-[6rem]  font-bold font-Kalam-Bold z-0 block">
                  <h2 className=" text-center m-auto mt-8">{food.name}</h2>
                </div>
              </div>
            </div>

            <h2 className=" text-xl ">{food.description}</h2>
            <div className=" absolute bottom-1 w-full">
              <div className="flex justify-between align-top  p-4 ">
                <div>
                  <span className=" text-2xl">CONTENT:</span>
                  {food.food_content &&
                    food.food_content.map((content, index) => (
                      <h2 key={content.name} className="">
                        <div className=" flex justify-start gap-10 child:text-lg">
                          <span className="">{content.name}</span>
                          <span>{content.grams_weight} gr</span>
                        </div>
                      </h2>
                    ))}
                </div>
                <div>
                  <h5 className=" text-3xl mr-10">Price: {food.price} $</h5>
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {foodIdExists ? (
                      <img
                        className="w-32 h-28"
                        src="/media/images/order2.png"
                        alt="order"
                      />
                    ) : (
                      <img
                        className="w-32 h-28 cursor-pointer"
                        onClick={() => addToOrder(food)}
                        src="/media/images/order.png"
                        alt="order"
                      />
                    )}
                  </motion.div>
                  {/* <svg className=' bg-slate-200 w-8 h-8 cursor-pointer' onClick={() => addToOrder(food.id)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" id="food-delivery"><path d="M283.3 82.8c-7.6-7-17.6-10.8-28.1-10.8-22.1 0-40 16.9-40 37.8v5.9c-47 8.1-89.8 30.1-124.1 64.3-42.2 42.3-66 97.8-67.8 157.1-5.5 1.4-10.6 4.2-14.8 8.3-6.1 6-9.4 14.1-9.4 22.6 0 17.6 14.4 32 32 32h214.2c.3.3.5.6.8.9 4.5 4.6 10.5 7.1 17 7.1h17.5c-.9 2.5-1.5 5.2-1.5 8 0 6.5 2.5 12.5 7 16.9 4.5 4.6 10.5 7.1 17 7.1h71.3c6.8 0 13.4-1.2 19.7-3.5l47.6-17.9c4.6-1.7 9.3-2.5 14.1-2.5h47.3c4.4 0 8-3.6 8-8v-88c0-4.4-3.6-8-8-8h-18.4c-13.8-99.8-90.3-179.1-189.6-196.4v-5.8c.1-10.2-4.2-20-11.8-27.1zM495.2 400h-39.3c-6.7 0-13.3 1.2-19.7 3.5l-47.7 17.9c-4.4 1.7-9.3 2.5-14.1 2.5h-71.3c-2.1 0-4.1-.8-5.7-2.5-1.5-1.4-2.3-3.4-2.3-5.5 0-4.4 3.6-8 8-8h48c4.4 0 8-3.6 8-8s-3.6-8-8-8h-88c-2.1 0-4.1-.8-5.9-2.6-.3-.3-.7-.8-1.1-1.5-.7-1.2-1.1-2.6-1.1-4 0-4.4 3.6-8 8-8h88c4.4 0 8-3.6 8-8s-3.6-8-8-8H247c-2.1 0-4.1-.8-5.7-2.5-1.5-1.4-2.3-3.4-2.3-5.5 0-1.4.4-2.8 1.1-4 1.5-2.5 4.1-4 6.9-4h104c4.4 0 8-3.6 8-8s-3.6-8-8-8h-72c-2.1 0-4.1-.8-5.7-2.5-1.5-1.4-2.3-3.4-2.3-5.5 0-4.4 3.6-8 8-8h112c.2 0 .4-.1.5-.1.5 0 1-.2 1.5-.3.5-.1 1-.3 1.5-.5.2-.1.4-.1.5-.2.3-.2.4-.4.7-.6.4-.3.8-.7 1.2-1.1.3-.4.6-.8.8-1.2.3-.4.5-.9.6-1.4.2-.5.3-1 .3-1.6 0-.3.2-.6.2-.9 0-.2-.1-.3-.1-.5 0-.5-.2-1-.3-1.6-.1-.5-.3-1-.5-1.5-.1-.2-.1-.4-.2-.5l-13.6-22.7c-1.7-2.9-2.6-5.9-2.6-9.2 0-4.8 1.8-9.2 5.1-12.5 1.1-1 2.4-1.6 3.9-1.5.8 0 2.3.3 3.5 1.7l58 64.5c4.5 5 11.1 7.9 17.9 7.9h24.9v72zm-26.6-88.4c-1.6-.4-3.1-1-4.2-2.3l-58-64.4c-3.8-4.3-9.1-6.8-14.9-7-5.8-.3-11.5 2-15.7 6.2-6.4 6.4-9.9 14.8-9.9 23.9 0 6.1 1.7 12.1 4.8 17.4l6.4 10.6h-97.9c-13.2 0-24 10.8-24 24 0 2.8.6 5.5 1.4 8h-9.4c-6.9 0-13.2 3-17.7 8H39.4c2-54.6 24.2-105.8 63.1-144.7 33.4-33.4 75.6-54.5 121.3-61l31.4-2.3c10.2 0 20.3.7 30.9 2.2 94.7 13.6 168.4 87.6 182.5 181.4z"></path></svg> */}
                </div>
              </div>
            </div>
          </div>
          <div className="relative left-24 top-6">{children}</div>
        </div>
      </div>
    );
}

export default Food;