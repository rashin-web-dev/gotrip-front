import React, { useState, useContext } from 'react';
import Heart from "react-animated-heart";
import { useAddFoodLikeMutation } from '../redux/services/foods/foodAPI ';
import Swal from 'sweetalert2';
import queryString from 'query-string';
import { useGetLikeFoodQuery } from '../redux/services/foods/foodAPI ';
import { useAddOrderMutation } from '../redux/services/foods/orderAPI';
import { useDeleteFoodLikeMutation } from '../redux/services/foods/foodAPI ';
import { useGetCartQuery } from '../redux/services/userPnael/userPnaelAPI';
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from 'react-redux';

function Food({ food, children, condition, user }) {
  const { data: cart, refetch: Cartrefetch } = useGetCartQuery(user?.user?.id);
  const foodIdExists = cart?.orders?.some((order) => order.food.id === food.id);
  const sliceFoods = useSelector((state) => state.foodOrders.orderList);

  const [addLike, { error: likeError, isError: likeIsError }] = useAddFoodLikeMutation();
  const [addOrder, { error, isError }] = useAddOrderMutation();

  const { data: foodLikes, refetch } = useGetLikeFoodQuery();
  const [isLiked, setIsLiked] = useState(false);
  const [deleteFoodLike] = useDeleteFoodLikeMutation();

  const [imageLoaded, setImageLoaded] = useState(false);

  const isFind = (id) => {
    return cart?.orders?.some((element) => {
      if (element?.food.id === id) return true;
      return false;
    });
  };

  const addToOrder = async (food) => {
    try {
      await Cartrefetch();
      const userId = user?.user?.id;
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
          console.log(response);
          Cartrefetch();

          if (response?.data) {
            Swal.fire({
              icon: 'success',
              text: response.data.message,
            });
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
        html: 'You have to <b><a href="/login">Login</a></b> or <b><a href="/register">Register</a></b> first',
      });
    }
  };

  const handleLike = async (food_id) => {
    if (likeIsError) {
      Swal.fire({
        icon: 'error',
        text: likeError.data,
      });
    } else {
      const like = foodLikes?.find(like => like?.user_liked === user?.user?.id && like?.food === food.id);
      if (like) {
        await deleteFoodLike(like.id);
        const foodDiv = document.getElementById(`food_${food_id}`);
        if (foodDiv) {
          foodDiv.style.transition = 'opacity 0.8s, transform 0.8s';
          foodDiv.style.opacity = '0';
          foodDiv.style.transform = 'scale(0.95)';
        }
        await refetch();
        Swal.fire({
          icon: 'success',
          text: 'Removed from favourites',
          timer: 1200,
          showConfirmButton: false,
          toast: true,
          position: 'top-end',
        });
      } else {
        const response = addLike(queryString.stringify({
          food: parseInt(food_id),
          user_liked: user?.user?.id,
        }));
        setIsLiked(true);
        response.then(async (response) => {
          if (response.data) {
            Swal.fire({
              icon: 'success',
              text: response.data.message,
              width: 400,
            });
            await refetch();
          } else {
            Swal.fire({
              icon: 'warning',
              text: response.error?.data?.message,
            });
          }
        });
      }
    }
  };

  return (
    <div
      id={`food_${food.id}`}
      className={`font-Kalam-Regular transition-all duration-500 ${condition
        ? "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
        : "flex flex-col justify-center items-center mt-8"
        }`}
    >
      <div className={`${condition ? "" : "flex items-center justify-center"}`}></div>

      <motion.div
        layout
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative"
      >
        {/* Food Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative w-full max-w-[28rem] sm:max-w-[34rem] bg-gradient-to-br from-[#fffdf5] via-white to-[#fff8e1] rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-white/60 overflow-hidden"
        >
          {/* Decorative top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-amber-400 to-red-500" />

          {/* Close button for modal */}
          <AnimatePresence>
            {condition && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={children?.props?.onClick}
                className="absolute -top-3 -right-3 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-red-500 hover:shadow-xl transition-all duration-300 hover:rotate-90 group"
              >
                <svg className="w-5 h-5 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>

          <div className="p-5 sm:p-7">
            {/* Top Section: Image + Title */}
            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
              {/* Food Image with frame */}
              <motion.div
                whileHover={{ scale: 1.03, rotate: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative flex-shrink-0 group"
              >
                <div className="absolute -inset-2 bg-gradient-to-br from-red-400/30 to-amber-300/30 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500" />
                <div className="relative bg-white rounded-2xl p-1.5 shadow-lg">
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-xl">
                      <div className="w-8 h-8 border-3 border-red-400 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  <motion.img
                    className="w-40 h-48 sm:w-44 sm:h-52 object-contain rounded-xl"
                    src={`${food.food_img}`}
                    alt={food.name}
                    onLoad={() => setImageLoaded(true)}
                    initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                    whileTap={{ scale: 0.97 }}
                  />
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-red-500 to-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                  NEW
                </div>
              </motion.div>

              {/* Title + Heart */}
              <div className="flex-1 text-center sm:text-left w-full">
                {/* Heart button */}
                {user?.user && foodLikes && (
                  <div className="flex justify-end mb-2">
                    <motion.button
                      whileTap={{ scale: 1.3 }}
                      onClick={() => handleLike(food.id)}
                      className="relative z-10 hover:scale-110 transition-transform"
                      aria-label={isLiked ? "Remove from favourites" : "Add to favourites"}
                    >
                      <Heart
                        isClick={isLiked}
                        onClick={() => handleLike(food.id)}
                      />
                    </motion.button>
                  </div>
                )}

                {/* Food Name Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-block bg-gradient-to-r from-red-500 via-red-500 to-amber-500 rounded-2xl px-5 py-2.5 shadow-lg shadow-red-500/20"
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-white font-Kalam-Bold tracking-wide drop-shadow-sm">
                    {food.name}
                  </h2>
                </motion.div>

                {/* Description */}
                {food.description && (
                  <p className="text-gray-500 mt-3 text-sm sm:text-base leading-relaxed italic">
                    {food.description}
                  </p>
                )}
              </div>
            </div>

            {/* Decorative divider */}
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dashed border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-gradient-to-br from-[#fffdf5] via-white to-[#fff8e1] px-4 text-amber-400 text-sm">
                  ✦
                </span>
              </div>
            </div>

            {/* Content Section */}
            {food.food_content && food.food_content.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-5 mb-5 border border-white/80 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-amber-500 text-lg">🌿</span>
                  <span className="text-base sm:text-lg font-bold text-gray-700 font-Kalam-Bold">
                    Ingredients:
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {food.food_content.map((content, idx) => (
                    <motion.div
                      key={content.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="flex items-center justify-between bg-white/80 rounded-xl px-3 py-2.5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                    >
                      <span className="text-gray-700 text-sm sm:text-base font-medium">
                        {content.name}
                      </span>
                      <span className="text-xs sm:text-sm text-gray-400 font-semibold bg-gray-50 px-2 py-0.5 rounded-full">
                        {content.grams_weight}gr
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Price & Order Action */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm"
            >
              <div className="text-center sm:text-left">
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                  Total Price
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">
                    {food.price}
                  </span>
                  <span className="text-lg text-gray-500 font-bold">$</span>
                </div>
              </div>

              <motion.div whileTap={{ scale: 0.94 }} className="flex-shrink-0">
                {foodIdExists ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 bg-emerald-50 text-emerald-600 px-5 py-3 rounded-2xl border border-emerald-200 shadow-sm"
                  >
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-bold text-sm sm:text-base">In Your Order</span>
                  </motion.div>
                ) : (
                  <motion.button
                    type="button"
                    onClick={() => addToOrder(food)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-2xl shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/30 transition-all duration-300 overflow-hidden"
                  >
                    {/* Shimmer */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

                    <svg className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="relative z-10 text-sm sm:text-base tracking-wide">Add to Order</span>
                  </motion.button>
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* Children slot */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-8">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Food;
