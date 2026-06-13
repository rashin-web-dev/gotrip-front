import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const BaseHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const handleNavClick = () => {
    setIsOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <header className="h-20 w-full bg-white shadow-md sticky top-0 z-50 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-full">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="../../media/logo/logo.png.webp"
            alt="Gotrip logo"
            className="h-8 sm:h-10"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <NavLink
            exact
            to="/"
            className={({ isActive }) =>
              `font-Barlow-Regular font-semibold text-[15px] transition-colors duration-200 ${
                isActive
                  ? "text-[#014b85]"
                  : "text-[#264247] hover:text-[#014b85]"
              }`
            }
          >
            ABOUT US
          </NavLink>
          <NavLink
            exact
            to="/blog"
            className={({ isActive }) =>
              `font-Barlow-Regular font-semibold text-[15px] transition-colors duration-200 ${
                isActive
                  ? "text-[#014b85]"
                  : "text-[#264247] hover:text-[#014b85]"
              }`
            }
          >
            BLOG
          </NavLink>

          <li className="relative group list-none">
            <NavLink
              exact
              to="/pages"
              className={({ isActive }) =>
                `font-Barlow-Regular font-semibold text-[15px] transition-colors duration-200 ${
                  isActive
                    ? "text-[#014b85]"
                    : "text-[#264247] hover:text-[#264247]"
                }`
              }
            >
              PAGES
            </NavLink>
            <ul className="pt-5 z-[99] absolute w-48 hidden group-hover:block list-none text-center mb-4 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <li>
                  <NavLink
                    to="/rooms"
                    className={({ isActive }) =>
                      `block w-full px-4 py-3 text-sm transition-colors duration-200 ${
                        isActive
                          ? "text-[#014b85] bg-blue-50"
                          : "text-gray-700 hover:text-[#014b85] hover:bg-gray-50"
                      }`
                    }
                  >
                    Rooms
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/foods"
                    className={({ isActive }) =>
                      `block w-full px-4 py-3 text-sm transition-colors duration-200 ${
                        isActive
                          ? "text-[#014b85] bg-blue-50"
                          : "text-gray-700 hover:text-[#014b85] hover:bg-gray-50"
                      }`
                    }
                  >
                    Foods
                  </NavLink>
                </li>
              </motion.div>
            </ul>
          </li>

          <NavLink
            exact
            to="/contact"
            className={({ isActive }) =>
              `font-Barlow-Regular font-semibold text-[15px] transition-colors duration-200 ${
                isActive
                  ? "text-[#014b85]"
                  : "text-[#264247] hover:text-[#014b85]"
              }`
            }
          >
            CONTACT US
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <motion.div
            animate={isOpen ? "open" : "closed"}
            className="flex flex-col justify-center items-center w-5 h-5"
          >
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 6 },
              }}
              className="block w-5 h-0.5 bg-gray-700 mb-1"
            />
            <motion.span
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 },
              }}
              className="block w-5 h-0.5 bg-gray-700 mb-1"
            />
            <motion.span
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -6 },
              }}
              className="block w-5 h-0.5 bg-gray-700"
            />
          </motion.div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              <NavLink
                exact
                to="/"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#014b85] bg-blue-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                ABOUT US
              </NavLink>
              <NavLink
                exact
                to="/blog"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#014b85] bg-blue-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                BLOG
              </NavLink>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenSubmenu(openSubmenu === "pages" ? null : "pages")
                  }
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  PAGES
                  <motion.span
                    animate={{
                      rotate: openSubmenu === "pages" ? 180 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-400"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openSubmenu === "pages" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pr-2 py-2 space-y-1">
                        <NavLink
                          to="/rooms"
                          onClick={handleNavClick}
                          className={({ isActive }) =>
                            `block px-4 py-2 rounded-lg text-sm transition-colors ${
                              isActive
                                ? "text-[#014b85] bg-blue-50"
                                : "text-gray-600 hover:text-[#014b85] hover:bg-gray-50"
                            }`
                          }
                        >
                          Rooms
                        </NavLink>
                        <NavLink
                          to="/foods"
                          onClick={handleNavClick}
                          className={({ isActive }) =>
                            `block px-4 py-2 rounded-lg text-sm transition-colors ${
                              isActive
                                ? "text-[#014b85] bg-blue-50"
                                : "text-gray-600 hover:text-[#014b85] hover:bg-gray-50"
                            }`
                          }
                        >
                          Foods
                        </NavLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                exact
                to="/contact"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#014b85] bg-blue-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                CONTACT US
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default BaseHeader;
