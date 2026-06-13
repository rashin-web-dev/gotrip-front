import React, { useContext, useState } from "react";

// import CurrentUser from '../../CurrentUser';
import { Link } from "react-router-dom";
import { useDeleteReservMutation } from "../../redux/services/rooms/reservationAPI";
import Swal from "sweetalert2";
import { useUpdateOrderMutation } from "../../redux/services/foods/orderAPI";
import { useDeleteOrderMutation } from "../../redux/services/foods/orderAPI";
// import { useGetReservQuery } from '../../redux/services/rooms/reservationAPI';
import { useGetCartQuery } from "../../redux/services/userPnael/userPnaelAPI";
import { BiSolidTrashAlt } from "react-icons/bi";
import { BiSolidCalendarEdit } from "react-icons/bi";
import { UserContext } from "../../components/UserContext";
import { motion } from "framer-motion";
import {  useSelector } from "react-redux";

function Cart() {
  const { user } = useContext(UserContext);
  const sliceFoods = useSelector((state) => state.foodOrders.orderList);
  const {
    data: cart,
    isLoading,
    isError,
    error,
    refetch: Cartrefetch,
  } = useGetCartQuery(user?.id);

  const [deletedReservationId, setDeletedReservationId] = useState(null);
  const [deleteReserv] = useDeleteReservMutation();
  const [deleteOrder] = useDeleteOrderMutation();
  const [updateOrder] = useUpdateOrderMutation();
  const totalOrderCost = cart?.orders?.reduce(
    (sum, order) => sum + order.total_price,
    0,
  );
  const totalOrderCost2 = sliceFoods
    .filter((order) => order.Client === user?.id)
    .reduce((sum, order) => sum + order.food.price * order.foods_number, 0);
  // const totalOrderCost2 = sliceFoods.filter(order=>order.Client === user?.id);
  console.log("totalOrderCost2");
  console.log(totalOrderCost2);
  console.log(sliceFoods);
  const totalReservCost = cart?.reservations.reduce(
    (sum, reserv) => sum + reserv.total_price,
    0,
  );
  const total = totalOrderCost + totalReservCost;
  const taxes = total * 0.05;
  const DateDifference = (start_date, end_date) => {
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);

    const diffInMilliseconds = Math.abs(endDate - startDate);
    const diffInDays = Math.ceil(diffInMilliseconds / (1000 * 60 * 60 * 24));
    return diffInDays;
  };

  // convert 2023-10-04T01:01:06.511311Z to 2023-10-04 01:01:06
  const DateTimeFormat = (originalDateString) => {
    const formattedDate = new Date(originalDateString).toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    return formattedDate;
  };
  const handleDelete = async (id, action) => {
    if (action === "reservation") {
      deleteReserv(id);
      const reservDiv = document.getElementById(`reservDiv_${id}`);
      reservDiv.style.transition = "opacity 0.3s";
      reservDiv.style.opacity = 0;
      await Cartrefetch();
      setDeletedReservationId(id);
    } else if (action === "order") {
      await deleteOrder(id);
      const orderDiv = document.getElementById(`orderDiv_${id}`);
      orderDiv.style.transition = "opacity 0.3s";
      orderDiv.style.opacity = 0;
      await Cartrefetch();
    }

    Swal.fire({
      icon: "success",
      // title: 'Yes...',
      text: "Successfully delete",
      // footer: '<a href="">Why do I have this issue?</a>'
    });
  };
  const changeNumber = async (status, id, foodsNumber) => {
    console.log(status);
    console.log(id);
    console.log(foodsNumber);

    if (status) {
      try {
        const response = await updateOrder({
          id: id,
          foods_number: foodsNumber + 1,
          Client: user?.id,
        });

        Cartrefetch();

        console.log(response);
      } catch (error) {
        console.log(error);
      }
    } else {
      if (foodsNumber >= 2) {
        try {
          const response = await updateOrder({
            id: id,
            foods_number: foodsNumber - 1,
            Client: user?.id,
          });

          Cartrefetch();

          console.log(response);
        } catch (error) {
          console.log(error);
        }
      }
    }
  };
  // useEffect(() => {
  //     // updateOrder(queryString.stringify({
  //     //     id: order.food.id,
  //     //     foods_number: q
  //     // }));
  // }, [updateOrder]);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return (
      <div>
        Error: {error.status} {console.log(error)}
      </div>
    );
  }

  return (
    <div>
      <div className="bg-gray-100 h-auto py-8 font-Barlow-Regular mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 mt-5">
                {/* {console.log(reservation)} */}
                <div className="">
<div className="bg-white rounded-lg shadow-md p-6 mb-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm sm:text-base">
                      <thead>
                        <tr>
                          <th className="text-center font-semibold">Room</th>
                          <th className="text-center font-semibold">Cost</th>
                          <th className="text-center font-semibold">
                            Entry Date
                          </th>
                          <th className="text-center font-semibold">
                            Exit Date
                          </th>
                          <th className="text-center font-semibold">guests</th>
                          <th className="text-center font-semibold">Days</th>
                          <th className="text-center font-semibold">
                            Total Cost
                          </th>
                          <th className="text-center font-semibold">Edit</th>
                          <th className="text-center font-semibold">Delete</th>
                        </tr>
                      </thead>

{cart.reservations &&
                         cart.reservations.map((reservation) => (
                           <motion.tbody
                             key={reservation.id}
                             initial={{ opacity: 0, x: -60 }}
                             animate={{
                               opacity:
                                 reservation.id === deletedReservationId ? 0 : 1,
                               x:
                                 reservation.id === deletedReservationId
                                   ? -100
                                   : 0,
                             }}
                             transition={{ duration: 0.5 }}
                             className="text-center"
                             id={`reservDiv_${reservation.id}`}
                           >
                             <tr>
                               <td className="py-4">
                                 <div className="flex items-center flex-col align-middle">
                                   <img
                                     className="h-16 w-16 m-auto rounded-sm"
                                     src={`${reservation.room.main_img}`}
                                     alt="Product_image"
                                   />
                                   <span className="font-semibold">
                                     {reservation.room.room_name}
                                   </span>
                                 </div>
                               </td>
                               <td className="py-4">${reservation.room.price}</td>
                               <td className="py-4">{reservation.entry_date}</td>
                               <td className="py-4">{reservation.exit_date}</td>
                               <td className="py-4">{reservation.persons_number}</td>
                               <td className="py-4">
                                 {DateDifference(reservation.entry_date, reservation.exit_date)} days
                               </td>
                               <td className="py-4">
                                 ${DateDifference(reservation.entry_date, reservation.exit_date) * reservation.room.price}
                               </td>
                               <td className="py-4">
                                 <Link
                                   state={{
                                     data: reservation.room,
                                     reservation: reservation,
                                   }}
                                   to={`/room/${encodeURIComponent(reservation.room.room_name)}`}
                                   className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white"
                                 >
                                   <BiSolidCalendarEdit style={{ margin: "auto" }} />
                                 </Link>
                               </td>
                               <td
                                 onClick={() => handleDelete(reservation.id, "reservation")}
                                 className="py-4 cursor-pointer m-auto"
                               >
                                 <BiSolidTrashAlt style={{ margin: "auto" }} />
                               </td>
                             </tr>
                           </motion.tbody>
                          ))}
                       </table>
                     </div>
                   </div>

                 <div className="">
                  <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm sm:text-base">
                        <thead>
                          <tr>
                            <th className="text-center font-semibold">Food</th>
                            <th className="text-center font-semibold">Price</th>
                            <th className="text-center font-semibold">Quantity</th>
                            <th className="text-center font-semibold">Order Date</th>
                            <th className="text-center font-semibold">Total</th>
                            <th className="text-center font-semibold">Delete</th>
                          </tr>
                        </thead>
                        {cart.orders &&
                          cart.orders.map((order) => (
                            <motion.tbody
                              key={order.id}
                              initial={{ opacity: 0, x: -60 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5 }}
                              className="text-center"
                              id={`orderDiv_${order.id}`}
                            >
                              <tr>
                                <td className="py-4">
                                  <div className="flex items-center flex-col align-middle">
                                    <img
                                      className="h-16 w-16 m-auto"
                                      src={`${order.food.food_img}`}
                                      alt="Product_image"
                                    />
                                    <span className="font-semibold">{order.food.name}</span>
                                  </div>
                                </td>
                                <td className="py-4">${order.food.price}</td>
                                <td className="py-4">
                                  <div className="flex items-center justify-center align-middle">
                                    <button
                                      onClick={() => changeNumber(false, order.id, order.foods_number)}
                                      className="border rounded-md py-2 px-4 mr-2"
                                    >
                                      -
                                    </button>
                                    <span className="text-center w-8">{order.foods_number}</span>
                                    <button
                                      onClick={() => changeNumber(true, order.id, order.foods_number)}
                                      className="border rounded-md py-2 px-4 ml-2"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="py-4">{DateTimeFormat(order.order_date)}</td>
                                <td className="py-4">${order.food.price * order.foods_number}</td>
                                <td
                                  onClick={() => handleDelete(order.id, "order")}
                                  className="py-4 cursor-pointer m-auto"
                                >
                                  <BiSolidTrashAlt style={{ margin: "auto" }} />
                                </td>
                              </tr>
                            </motion.tbody>
                           ))}
                       </table>
                     </div>
                   </div>

                 <div className="">
                  <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm sm:text-base">
                        <thead>
                          <tr>
                            <th className="text-center font-semibold">Food</th>
                            <th className="text-center font-semibold">Price</th>
                            <th className="text-center font-semibold">Quantity</th>
                            <th className="text-center font-semibold">Order Date</th>
                            <th className="text-center font-semibold">Total</th>
                            <th className="text-center font-semibold">Delete</th>
                          </tr>
                        </thead>
                        {cart.orders &&
                          cart.orders.map((order) => (
                            <motion.tbody
                              key={order.id}
                              initial={{ opacity: 0, x: -60 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5 }}
                              className="text-center"
                              id={`orderDiv_${order.id}`}
                            >
                              <tr>
                                <td className="py-4">
                                  <div className="flex items-center flex-col align-middle">
                                    <img
                                      className="h-16 w-16 m-auto"
                                      src={`${order.food.food_img}`}
                                      alt="Product_image"
                                    />
                                    <span className="font-semibold">{order.food.name}</span>
                                  </div>
                                </td>
                                <td className="py-4">${order.food.price}</td>
                                <td className="py-4">
                                  <div className="flex items-center justify-center align-middle">
                                    <button
                                      onClick={() => changeNumber(false, order.id, order.foods_number)}
                                      className="border rounded-md py-2 px-4 mr-2"
                                    >
                                      -
                                    </button>
                                    <span className="text-center w-8">{order.foods_number}</span>
                                    <button
                                      onClick={() => changeNumber(true, order.id, order.foods_number)}
                                      className="border rounded-md py-2 px-4 ml-2"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="py-4">{DateTimeFormat(order.order_date)}</td>
                                <td className="py-4">${order.food.price * order.foods_number}</td>
                                <td
                                  onClick={() => handleDelete(order.id, "order")}
                                  className="py-4 cursor-pointer m-auto"
                                >
                                  <BiSolidTrashAlt style={{ margin: "auto" }} />
                                </td>
                              </tr>
                            </motion.tbody>
                          ))}
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-80">
                  <div className="bg-gray-100 rounded-lg shadow-md p-6 mb-4">
                    <h2 className="text-xl font-bold mb-3">Order Summary</h2>
                    <div className="flex justify-between mb-2">
                      <span>Subtotal</span>
                      <span>${total}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Taxes</span>
                      <span>${taxes}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>${total + taxes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
