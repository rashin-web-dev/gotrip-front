import  { useState } from "react";
import {
  BiLogoPinterestAlt,
  BiLogoFacebook,
  BiLogoLinkedin,
  BiLogoTwitter,
} from "react-icons/bi";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useLogoutUserQuery } from "../redux/services/auth/logoutAPI";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// import BaseHeader from './BaseHeader';

const TopHeader = ({ user, handleUserChange }) => {
  const { refetch } = useLogoutUserQuery();
  const [isTwitterHovered, setIsTwitterHovered] = useState(false);
  const [isLinkedinHovered, setIsLinkedinHovered] = useState(false);
  const [isFacebookHovered, setIsFacebookHovered] = useState(false);
  const [isPinterestHovered, setIsPinterestHovered] = useState(false);
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleTwitterHover = () => {
    setIsTwitterHovered(!isTwitterHovered);
  };

  const handleLinkedinHover = () => {
    setIsLinkedinHovered(!isLinkedinHovered);
  };

  const handleFacebookHover = () => {
    setIsFacebookHovered(!isFacebookHovered);
  };

  const handlePinterestHover = () => {
    setIsPinterestHovered(!isPinterestHovered);
  };

  const innerStyle = {
    animation: "flip 2s ",
    transformStyle: "preserve-3d",
    transition: "transform 3s ease-in-out",
  };
  // useEffect(() => {
  //     // const storedData = localStorage.getItem('user');
  //     // const parsedData = JSON.parse(storedData);
  //     // setUser(parsedData);
  //     window.addEventListener('scroll', isSticky);
  //     return () => {
  //         window.removeEventListener('scroll', isSticky);
  //     };
  // }, []);
  /* Method that will fix header after a specific scrollable */
  // const isSticky = (e) => {
  //     const header = document.querySelector('#header');
  //     const scrollTop = window.scrollY;
  //     if (scrollTop >= 50) {
  //         header.classList.add('wiggle', 'sticky', 'top-0');
  //     } else {
  //         header.classList.remove('wiggle', 'sticky', 'top-0');
  //     }
  // };

  const logoutHandle = async () => {
    refetch();
    localStorage.removeItem("user");
    await handleUserChange();
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });
    Toast.fire({
      icon: "success",
      title: "You have logout successfully",
    });
    navigate("/");
    window.location.reload();
  };

  return (
    <div id="header" className="w-full z-[99] fixed">
      <div className="  bg-slate-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex flex-wrap justify-between items-center">
          <div className="flex font-Barlow-Regular text-sm child:cursor-pointer text-gray-50 items-center gap-7">
            {user && user ? (
              <li className="relative group list-none">
                <NavLink
                  exact="true"
                  className=" text-white mb-[69px] hover:text-[#264247] text-sm sm:text-base "
                >
                  <h2>
                    {user?.name} {user?.family}
                  </h2>
                </NavLink>
                {/* <a  className="text-black hover:text-[#264247]">PAGES</a> */}
                <ul
                  className=" bg-slate-900 pt-[0.8rem] z-[99] absolute  w-40   hidden space-y-4  group-hover:block child:list-none text-center  mb-4 
                                          [&>*:first-child]:w-40 [&>*:first-child]:pt-8 [&>*:first-child]:border-[#c7cacf] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <li className="hover:text-amber-400">
                      <NavLink exact="true" to="/dashboard">
                        Dashboard
                      </NavLink>
                    </li>
                    {/* <li><NavLink exact='true' to={`/cart/${user?.id}`}>Cart</NavLink></li> */}
                    <li className="hover:text-amber-400">
                      <NavLink exact="true" to={`/cart`}>
                        Cart
                      </NavLink>
                    </li>
                    <li className="hover:text-amber-400">
                      <NavLink exact="true" to="/favorites">
                        Favorites
                      </NavLink>
                    </li>
                    <li
                      className=" cursor-pointer hover:text-amber-400"
                      onClick={logoutHandle}
                    >
                      Log Out
                    </li>
                  </motion.div>
                </ul>
              </li>
            ) : (
              <>
                <Link to="./register">Register</Link>
                <Link to="./login">Login</Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-4 child-hover:cursor-pointer text-gray-50 child-hover:text-[#fd7e14]">
            <div
              style={isTwitterHovered ? innerStyle : {}}
              onMouseEnter={handleTwitterHover}
              className="text-xs sm:text-sm"
            >
              <BiLogoTwitter className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div
              style={isLinkedinHovered ? innerStyle : {}}
              onMouseEnter={handleLinkedinHover}
              className="text-xs sm:text-sm"
            >
              <BiLogoLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div
              style={isFacebookHovered ? innerStyle : {}}
              onMouseEnter={handleFacebookHover}
              className="text-xs sm:text-sm"
            >
              <BiLogoFacebook className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div
              style={isPinterestHovered ? innerStyle : {}}
              onMouseEnter={handlePinterestHover}
              className="text-xs sm:text-sm"
            >
              <BiLogoPinterestAlt className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
        </div>
      </div>
      {/* <BaseHeader /> */}
    </div>
  );
};

export default TopHeader;
