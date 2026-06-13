import { useGetFoodQuery } from "../../redux/services/foods/foodAPI ";
import { useGetFoodTypesQuery } from "../../redux/services/foods/foodTypesAPI";
import { useAddOrderMutation } from "../../redux/services/foods/orderAPI";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useState, useCallback } from "react";
import Food from "../../components/Food";
import React from "react";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import { motion, AnimatePresence } from "framer-motion";

const Foods = ({ user }) => {
  const { data: foods, isError, error, isLoading } = useGetFoodQuery();
  const { data: foodTypes } = useGetFoodTypesQuery();
  const [addOrder] = useAddOrderMutation();
  const [activeTypeId, setActiveTypeId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const openModal = useCallback((food) => {
    setIsModalOpen(true);
    setSelectedFood(food);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedFood(null);
  }, []);

  const handleTypeClick = useCallback((type) => {
    setActiveTypeId((prev) => (prev === type.id ? null : type.id));
  }, []);

  const handleKeyDown = useCallback((e, type) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleTypeClick(type);
    }
  }, [handleTypeClick]);

  const addToOrder = async (foodId) => {
    try {
      const userId = user?.user?.id || 1;
      await addOrder({
        foods_number: 1,
        Client: userId,
        food: foodId,
        id: foodId,
      }).unwrap();
    } catch (err) {
      console.error("Order failed:", err);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ width: "100%" }}>
        <LinearProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-red-500 text-lg">Error: {error?.data?.message || error.message}</p>
      </div>
    );
  }

  return (
    <div className="bg-white relative">
      <div className="font-Barlow-Regular max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-amber-500 text-sm sm:text-base font-semibold tracking-wider uppercase mb-3"
          >
            FRESH FOODS
          </motion.span>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900"
          >
            Restaurant Menu
          </motion.h3>
        </div>

        {/* Food Types Section */}
        <div className="mb-20">
          {foodTypes && foodTypes.length > 0 ? (
            <div className="flex flex-col gap-12 sm:gap-16">
              {foodTypes.map((type, i) => {
                const isActive = activeTypeId === type.id;
                const isEven = i % 2 === 0;

                return (
                  <motion.div
                    key={type.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={`flex flex-col md:flex-row items-center gap-6 sm:gap-10 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Food Type Circle */}
                    <div className="flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleTypeClick(type)}
                        onKeyDown={(e) => handleKeyDown(e, type)}
                        aria-pressed={isActive}
                        aria-label={`${type.name} food type`}
                        className={`relative rounded-full border-4 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 focus-visible:ring-offset-2 cursor-pointer
                          w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64
                          ${
                            isActive
                              ? "border-y-red-600 border-x-amber-400 scale-105 shadow-xl"
                              : "border-amber-400 hover:border-amber-500 hover:scale-105 hover:shadow-lg"
                          }`}
                      >
                        <img
                          src={type.food_img}
                          alt={type.name || "Food type"}
                          className="w-full h-full rounded-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    </div>

                    {/* Food Type Details */}
                    <AnimatePresence mode="wait">
                      {isActive && (
                        <motion.div
                          key={type.id}
                          initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: isEven ? -20 : 20 }}
                          transition={{ duration: 0.4 }}
                          className="flex-1 w-full"
                        >
                          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                              {type.name}
                            </h2>
                            <div className="space-y-6">
                              {type.foods_type?.map((food) => (
                                <div
                                  key={food.id}
                                  className="pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                                >
                                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                                    {food.name}
                                  </h3>

                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                      {food.food_content?.map((c, idx) => (
                                        <React.Fragment key={c.name || idx}>
                                          {c.name}
                                          {idx < (food.food_content?.length || 0) - 1 && ", "}
                                        </React.Fragment>
                                      ))}
                                    </p>
                                  </div>

                                  <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg sm:text-xl font-bold text-emerald-600">
                                      ${food.price}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => openModal(food)}
                                      className="relative inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 overflow-hidden font-medium text-white bg-red-500 rounded-xl group transition-all duration-300 hover:bg-red-600 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-red-300"
                                    >
                                      <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-red-700 rounded group-hover:-mr-4 group-hover:-mt-4">
                                        <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white" />
                                      </span>
                                      <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full translate-y-full bg-red-600 rounded-2xl group-hover:mb-12 group-hover:translate-x-0" />
                                      <span className="relative transition-colors duration-200">
                                        Detail
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12">No food types available</p>
          )}
        </div>

        {/* Food Modal */}
        <div className="relative">
          <AnimatePresence>
            {isModalOpen && selectedFood && (
              <Food
                food={selectedFood}
                addToOrder={addToOrder}
                condition={true}
                user={user}
              >
                <button
                  type="button"
                  onClick={closeModal}
                  className="absolute -left-8 sm:-left-10 md:-left-12 top-2 text-gray-500 hover:text-gray-700 transition-colors z-10"
                  aria-label="Close food details"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </Food>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Foods;
