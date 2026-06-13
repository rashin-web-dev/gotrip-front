import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReservationMutation, useGetReservQuery } from '../../redux/services/rooms/reservationAPI';
import { addDays } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import queryString from 'query-string';
import { TEInput, TERipple } from "tw-elements-react";
import { useFormik } from "formik";
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Swal from 'sweetalert2';
import { useUpdateReservMutation } from '../../redux/services/rooms/reservationAPI';
import { useGetRoomQuery } from '../../redux/services/rooms/roomAPI';
import { useAddRateMutation } from '../../redux/services/rooms/roomAPI';
import { useGetCartQuery } from '../../redux/services/userPnael/userPnaelAPI';
import { useNavigate } from "react-router-dom";





function RoomDetail(user) {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location; // Access the props from the location state
    const [reservation, { error, isError }] = useReservationMutation();
    const { data: reservData, refetch: refetchReserv } = useGetReservQuery();
    const [addRate, { error: likeError, isError: likeIsError }] = useAddRateMutation()
    const { data: rooms, } = useGetRoomQuery();
    // console.log(user)
    const { refetch: Cartrefetch } = useGetCartQuery(user?.user?.id);
    const [endDate, setEndDate] = useState(data?.state?.reservation ? addDays(new Date(data.state.reservation.exit_date), 1) : new Date());
    const [startDate, setStartDate] = useState(data?.state?.reservation ? addDays(new Date(data.state.reservation.entry_date), 1) : new Date());
    const [disabledDates, setDisabledDates] = useState([]);
    const [updateReserv,] = useUpdateReservMutation();

    const excludeRanges = (startDateRange, endDateRange) => {
        const excludeDates = [];
        for (let date = startDateRange; date <= endDateRange; date.setDate(date.getDate() + 1)) {
            excludeDates.push(new Date(date));
        }
        return excludeDates
    }
    const removeDisabledDates = (datesToRemove) => {
        const updatedDisabledDates = disabledDates.filter(date => !datesToRemove.includes(date));
        setDisabledDates(updatedDisabledDates);
    };

    // console.log(reservData)


    useEffect(() => {
        refetchReserv()
        const roomReservData = reservData?.filter((reserv) => reserv.room === data.state.data.id);
        if (roomReservData) {
            roomReservData.map((RRD) => {
                const entryDate = RRD.entry_date;
                const exitDate = RRD.exit_date;
                console.log(entryDate)
                const entryDateObj = new Date(entryDate);
                const exitDateObj = new Date(exitDate);
                const excludeDates = excludeRanges(addDays(entryDateObj, 1), addDays(exitDateObj, 1));
                console.log(excludeDates)

                setDisabledDates((prevDisabledDates) => [...prevDisabledDates, ...excludeDates]);
                return excludeDates



            })
            if (data?.state?.reservation) {
                const id = data?.state?.reservation?.id;
                const startEditReservData = new Date(data?.state?.reservation?.entry_date)
                const endeditReservData = new Date(data?.state?.reservation?.exit_date)
                console.log(id)
                console.log(startEditReservData)
                console.log(endeditReservData)
                const removeOfDisable = excludeRanges(addDays(startEditReservData, 1), addDays(endeditReservData, 1));
                console.log(removeOfDisable)
                removeDisabledDates(removeOfDisable)

            }

        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reservData,]);

    const dateFormat = (dateTime) => {
        const date = new Date(dateTime);
        const month = '' + (date.getMonth() + 1);
        const day = '' + date.getDate();
        const year = date.getFullYear();
        return [year, month, day].join('-');
    }
    const handleRating = async (newValue, room_id) => {

        if (likeIsError) {
            Swal.fire({
                icon: 'error',
                text: likeError.data,
            })
        } else {
            const response = addRate(
                queryString.stringify({
                    score: newValue,
                    room: room_id,
                    user_liked: user?.user?.id,
                })
            );
            response.then(response => {
                // console.log(response)
                if (response.data) {
                    Swal.fire({
                        icon: 'success',
                        // title: 'Yes...',
                        text: response.data.message,
                        // footer: '<a href="">Why do I have this issue?</a>'
                    })
                    refetchReserv()
                } else {
                    Swal.fire({
                        icon: 'warning',
                        // title: 'Yes...',
                        text: response.error.data.message,
                    })
                }
            });

        }
    };


    const form = useFormik({
        initialValues: {
            persons_number: data?.state?.reservation
                ? (data.state.reservation.persons_number) : (2),
        },

        onSubmit: async (values, { setSubmitting, resetForm }) => {
            const entryDate = dateFormat(startDate);
            const exitDate = dateFormat(endDate);
            if (isError) {
                console.log(error.data);
            } else {
                if (data?.state?.reservation) {
                    const id = data?.state?.reservation?.id;
                    const response = updateReserv({
                        id: id,
                        entry_date: entryDate,
                        exit_date: exitDate,
                        reservatore: user.user.id,
                        room: data.state.data.id,
                        // room: 3,
                        persons_number: values.persons_number
                    });
                    await Cartrefetch()

                    response.then(async (response) => {
                        if (response.data) {
                            Swal.fire({
                                icon: 'success',
                                text: response.data.message,
                            });
                            await Cartrefetch()
                            navigate('/cart');
                            // await refetchReserv()
                            // await Cartrefetch();
                        } else if (response?.error && response?.error?.data) {
                            Swal.fire({
                                icon: 'warning',
                                text: response.error.data.message.non_field_errors[0],
                            });
                            console.log(response.error.data.message);
                        } else {
                            console.log(response);
                            Swal.fire({
                                icon: 'warning',
                                text: 'Unknown error occurred.',
                            });
                        }
                    });
                    resetForm()
                } else {
                    try {
                        await Cartrefetch();
                        const userId = user.user.id;
                        if (isError) {
                            console.log(error.data);
                        } else {
                            const response = await reservation(queryString.stringify({
                                entry_date: [entryDate],
                                exit_date: [exitDate],
                                reservatore: userId,
                                room: data.state.data.id,
                                persons_number: values.persons_number
                            }));
                            if (response.data) {
                                await Cartrefetch();
                                Swal.fire({
                                    icon: 'success',
                                    text: response.data.message,
                                });
                                resetForm();
                                // await refetchReserv()
                            } else if (response?.error && response?.error?.data) {
                                Swal.fire({
                                    icon: 'warning',
                                    text: response.error.data.message.non_field_errors[0],
                                });
                                console.log(response.error.data.message);
                                resetForm();
                            } else {
                                console.log(response);
                                Swal.fire({
                                    icon: 'warning',
                                    text: 'Unknown error occurred.',
                                });
                                console.log('333333')
                                resetForm();        
                            }
                        }
                        // resetForm()

                    } catch (erro) {
                        console.log(erro);
                        Swal.fire({
                            icon: 'info',
                            html:
                                'You have to <b><a href="/login">Login</a></b> or <b><a href="/register">Register</a></b> first',
                        });
                    }
                }
                // await refetchReserv()
                // await Cartrefetch()
                // resetForm();
                // navigate('/');
                setTimeout(() => {
                    setSubmitting(false);
                }, 2000);
            }
        },
    })
    return (

        <div className=' max-w-7xl mx-auto px-4 sm:px-6 h-auto mt-14 font-Barlow-Regular'>

            <div className="dark:bg-gray-800">
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 m-auto' to="#">
                    {/* {console.log(data.state.data)} */}
                    <img className="relative top-[-1px] row-span-2 col-span-2 mb-1 w-full rounded-md" src={`${data.state.data.main_img}`} alt="product" />

                    <div className='  flex flex-wrap gap-2 ml-3'>
                        {data.state.data.room_gallery && data.state.data.room_gallery.map((room_image) => (
                            <div className='w-[48%] h-[50%]'>
                                <img className="relative top-[-1px]  mb-1  rounded-md" src={`${room_image.room_img}`} alt="product" />
                                {/* {console.log(room_image)} */}
                            </div>
                        ))}
                    </div>


                </div>
                <h1>{data.state.data.room_name}</h1>
                <div>
                    {user && user?.user && (

                        <Stack spacing={1}>
                            {rooms?.ser_room_rating?.filter((like) => like.user_liked === user.user.id && like.room === data.state.data.id)
                                .map((like) => (
                                    <Rating
                                        value={like.score}
                                        onChange={(event, newValue) => handleRating(newValue, data.state.data.id)}
                                        name="half-rating"
                                        defaultValue={2.5}
                                        precision={0.5}
                                    />
                                ))}
                            {rooms?.ser_room_rating?.filter((like) => like.user_liked === user.user.id && like.room === data.state.data.id)
                                .length === 0 && (
                                    <Rating
                                        value={0}
                                        onChange={(event, newValue) => handleRating(newValue, data.state.data.id)}
                                        name="half-rating"
                                        defaultValue={2.5}
                                        precision={0.5}
                                    />
                                )}
                        </Stack>
                    )}

                </div>
                <div className="px-5 pb-5">
                    <div>
                        <div>
                            <span className="text-lg font-bold text-emerald-400 dark:text-white">${data.state.data.price}</span>
                            <span className='text-lg font-bold text-slate-400'>/ Per Person</span>
                        </div>
                        <div className='flex flex-wrap justify-start gap-5 mt-3'>
                            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{data.state.data.room_styles.room_type}</h5>
                            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{data.state.data.beds} beds</h5>

                        </div>
                        <div>
                            <h4>{data.state.data.description}</h4>
                            {/* {console.log(data.state.data)} */}
                        </div>

                        {/* entry_date:{value} */}

                        <div className='text-2xl mt-10 flex flex-wrap gap-4 align-baseline'>
                            {/* <CalendarComponent min={startDate} max={endDate} id="calendar" /> */}

                            {/* {user && user.user && user.user.is_active === true && ( */}
                            <>

                                <div className='flex flex-wrap gap-4'>
                                    <span>Entry date:</span>

                                    <DatePicker
                                        // selected={data?.state?.reservation
                                        //     ? (addDays(new Date(data.state.reservation.entry_date), 1))
                                        //     : (startDate)}
                                        selected={startDate}
                                        onChange={(date) => setStartDate(date)}
                                        selectsStart
                                        startDate={startDate}
                                        minDate={new Date()}
                                        endDate={endDate}
                                        excludeDates={disabledDates}
                                    />
                                    <span>Exit date:</span>


                                    <DatePicker
                                        // selected={data?.state?.reservation
                                        //     ? (addDays(new Date(data.state.reservation.exit_date), 1))
                                        //     : (endDate)}
                                        selected={endDate}
                                        onChange={(date) => setEndDate(date)}
                                        selectsEnd
                                        startDate={startDate}
                                        endDate={endDate}
                                        minDate={new Date()}
                                        // disabledDate={(date) => date >= startDateRange && date <= endDateRange}
                                        // eslint-disable-next-line no-undef
                                        excludeDates={disabledDates}
                                    />
                                </div>
                                <div className=' self-end text-lg'>
                                    <form onSubmit={form.handleSubmit}>

                                        {/* <!-- active code input --> */}
                                        <TEInput
                                            type="number"
                                            label="Persons Number"
                                            size="lg"
                                            className="mb-6"
                                            name="persons_number"
                                            // value={data?.state?.reservation
                                            //     ? (data.state.reservation.persons_number)
                                            //     : (form.values.persons_number)}
                                            value={form.values.persons_number}
                                            onChange={form.handleChange}
                                            onBlur={form.handleBlur}
                                        ></TEInput>



                                        <div className="text-center lg:text-left">
                                            <TERipple rippleColor="light">
                                                <button
                                                    type="submit"
                                                    disabled={form.isSubmitting}
                                                    className="inline-block rounded bg-primary px-7 pb-2.5 pt-3 text-sm font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]"
                                                >
                                                    {data?.state?.reservation
                                                        ? (form.isSubmitting ? <span>Loading...</span> : <span>Update</span>)
                                                        : (form.isSubmitting ? <span>Loading...</span> : <span>Book Room</span>)}

                                                </button>
                                            </TERipple>


                                        </div>
                                    </form>
                                    {/* <input required placeholder='Person number' />

                                <button onClick={handleReservation} className=" h-fit text-white bg-[#3d91ff]  hover:bg-success-200 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Book Room</button> */}
                                </div>
                            </>



                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RoomDetail;