import React, {useContext} from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { MdMarkEmailRead } from 'react-icons/md';
import { MdMobileFriendly } from 'react-icons/md';
import { FaAddressBook } from 'react-icons/fa';
import { FaCalendarCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import {UserContext} from '../../components/UserContext';
import { useLogoutUserQuery } from '../../redux/services/auth/logoutAPI';
import Swal from 'sweetalert2';
import { useNavigate } from "react-router-dom";





function Dashboard({user}) {
    // const { user,  } = useContext(UserContext);
    const navigate = useNavigate();
    console.log(user)
    // const { data: cart,  refetch: Cartrefetch } = useGetCartQuery(user?.id);

    const { refetch } = useLogoutUserQuery();
    const logoutHandle = async () => {
        refetch();
        localStorage.removeItem('user');
        // await handleUserChange()
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
            }
        })
        Toast.fire({
            icon: 'success',
            title: 'You have logout successfully'
        })
        navigate('/');
    }


    return (
        <div className='max-w-[80%] m-auto font-Barlow-Regular my-20'>
            <div className='flex justify-between gap-2'>
                <div className=' rounded-lg shadow-md p-6 mb-4 md:w-[20%] bg-sky-950  text-white text-lg'>
                    <ul className=' text-md child:p-2 '>
                        <li className='text-orange-400 text-xl font-bold'>
                            Dashboard
                        </li>
                        <li className='hover:text-orange-400'>
                        <Link to={`/update_user/${user?.id}`} state={{ user: user }}>Edit User Information</Link>
                        {/* <Link to={`/update_user/1`} state={{ data: cart }}>Edit User Information</Link> */}
                        </li>
                        <li className='hover:text-orange-400'>
                            <Link to={`/change-password/${user?.id}`} state={{ user: user }}>Change Password</Link>
                        </li>
                        <li className='hover:text-orange-400'>
                            <Link to='/'>wallet</Link>
                        </li>
                        <li className='hover:text-orange-400'>
                            <Link to='/'>Factors</Link>
                        </li>
                        <li className='hover:text-orange-400'>
                            <Link onClick={logoutHandle}>Log Out</Link>
                        </li>
                    </ul>
                </div>

                <div className='bg-white text-lg rounded-lg shadow-md p-6 mb-4 md:w-[80%] sm:w-full '>
                    <h2 className=' text-xl mb-3 text-orange-400 font-bold'>User Information</h2>
                    <div className=' flex items-center justify-start align-middle gap-2 p-2'>
                        <FaUserCircle />{user?.name} {user?.family}
                    </div>
                    <div className=' flex items-center justify-start align-middle gap-2 p-2'>
                        <MdMarkEmailRead />{user?.email}
                    </div>
                    <div className=' flex items-center justify-start align-middle gap-2 p-2'>
                        <MdMobileFriendly />{user?.mobile_number}
                    </div>
                    <div className=' flex items-center justify-start align-middle gap-2 self-start p-2'>
                        <div className=' self-start mt-2'><FaAddressBook size={20} /></div>
                        {user?.address}
                    </div>
                    <div className=' flex items-center justify-start align-middle gap-2 p-2'>
                        <FaCalendarCheck />{user?.register_date}
                    </div>
                </div>


            </div>

        </div>

    );
}

export default Dashboard;