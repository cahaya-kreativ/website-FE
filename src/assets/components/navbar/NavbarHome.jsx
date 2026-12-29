import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Icons
import { CgLogIn } from "react-icons/cg";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import BrandLogo from "../../img/logogram_hitam.png";

// Material Tailwind Components
import {
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
} from "@material-tailwind/react";

// Redux Actions
import { getCategoriesAction } from "../../../redux/action/admin/categories/getCategoriesAction";

export const NavbarHome = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const fetchedCategories = useSelector(
    (state) => state.getCategories.categories,
  );

  useEffect(() => {
    if (fetchedCategories) {
      setCategories(fetchedCategories);
    }
  }, [fetchedCategories]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scroll ke bawah
        setShowNavbar(false);
      } else {
        // Scroll ke atas
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCategoryClick = () => {
    dispatch(getCategoriesAction());
    toggleMenu();
  };

  return (
    <div
      className={`fixed top-0 z-50 w-full flex items-center justify-between bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-4 transition-transform duration-300 md:px-14 lg:px-24 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        className="flex cursor-pointer items-center gap-3"
        onClick={() => navigate("/")}
      >
        <img src={BrandLogo} alt="Brand Logo" className="w-[2.2rem] brightness-0" />
        <div className="font-serif text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-800 hidden sm:block md:text-2xl">
          CAHAYA <span className="text-accent-500">KREATIV</span>
        </div>
      </div>
      
      {/* Mobile Toggle */}
      <div className="flex text-slate-900 lg:hidden">
        <div className="cursor-pointer hover:text-accent-500 transition-colors" onClick={toggleSidebar}>
          <AiOutlineMenu size={28} />
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
        <Menu>
          <MenuHandler>
            <div className="cursor-pointer group flex items-center gap-2 hover:text-accent-500 transition-colors">
              <span className="flex items-center gap-2" onClick={handleCategoryClick}>
                Category
                {isMenuOpen ? (
                  <IoIosArrowUp size={16} className="text-accent-500" />
                ) : (
                  <IoIosArrowDown size={16} className="group-hover:text-accent-500 transition-colors" />
                )}
              </span>
            </div>
          </MenuHandler>
          <MenuList className="z-50 w-64 border-slate-200 bg-white p-3 text-slate-900 shadow-xl shadow-slate-300/50">
            {categories && categories.length > 0 ? (
              categories.map((category) => (
                <MenuItem
                  key={category.id}
                  className="cursor-pointer p-3 font-medium transition-colors hover:bg-accent-500 hover:text-white focus:bg-accent-500 focus:text-white rounded-lg"
                  onClick={() => {
                    navigate(`/products?category=${category.name}`);
                    toggleMenu();
                  }}
                >
                  {category.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem className="cursor-default p-3 text-slate-500">
                Tidak ada kategori tersedia
              </MenuItem>
            )}
          </MenuList>
        </Menu>
        
        <span
          className="cursor-pointer hover:text-accent-500 transition-colors"
          onClick={() => navigate("/gallery")}
        >
          Gallery
        </span>
        <span
          className="cursor-pointer hover:text-accent-500 transition-colors"
          onClick={() => navigate("/products")}
        >
          Product
        </span>
        <span
          className="cursor-pointer hover:text-accent-500 transition-colors"
          onClick={() => navigate("/tentang-kami")}
        >
          Tentang Kami
        </span>
        
        {/* Login Button */}
        <div
          className="group flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50/50 px-6 py-2.5 font-semibold text-slate-900 transition-all hover:border-accent-500 hover:bg-accent-500 hover:text-white ml-4 shadow-lg"
          onClick={() => navigate("/login")}
        >
          <CgLogIn size={20} className="transition-transform group-hover:translate-x-1" />
          <span>Masuk</span>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden">
          <div className="fixed top-0 right-0 h-full w-72 bg-slate-100 border-l border-slate-200 p-6 shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-6">
              <div className="font-serif text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-800">
                CAHAYA <span className="text-accent-500">KREATIV</span>
              </div>
              <button
                onClick={toggleSidebar}
                className="rounded-full bg-white p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors border border-slate-200"
              >
                <AiOutlineClose size={20} />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-lg font-medium text-slate-600 flex-grow">
              <Menu>
                <MenuHandler>
                  <div className="cursor-pointer hover:text-accent-500 transition-colors">
                    <span
                      className="flex items-center justify-between"
                      onClick={handleCategoryClick}
                    >
                      Category
                      {isMenuOpen ? (
                        <IoIosArrowUp size={20} className="text-accent-500" />
                      ) : (
                        <IoIosArrowDown size={20} />
                      )}
                    </span>
                  </div>
                </MenuHandler>
                <MenuList className="z-[70] w-60 border-slate-200 bg-white p-3 text-slate-900 shadow-2xl">
                  {categories && categories.length > 0 ? (
                    categories.map((category) => (
                      <MenuItem
                        key={category.id}
                        className="cursor-pointer p-3 hover:bg-accent-500 hover:text-white focus:bg-accent-500 focus:text-white rounded-lg"
                        onClick={() => {
                          navigate(`/products?category=${category.name}`);
                          toggleSidebar();
                        }}
                      >
                        {category.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem className="cursor-default p-3 text-slate-500">
                      Tidak ada kategori tersedia
                    </MenuItem>
                  )}
                </MenuList>
              </Menu>
              
              <span
                className="cursor-pointer hover:text-accent-500 transition-colors border-b border-slate-200/50 pb-4"
                onClick={() => { navigate("/gallery"); toggleSidebar(); }}
              >
                Gallery
              </span>
              <span
                className="cursor-pointer hover:text-accent-500 transition-colors border-b border-slate-200/50 pb-4"
                onClick={() => { navigate("/products"); toggleSidebar(); }}
              >
                Product
              </span>
              <span
                className="cursor-pointer hover:text-accent-500 transition-colors border-b border-slate-200/50 pb-4"
                onClick={() => { navigate("/tentang-kami"); toggleSidebar(); }}
              >
                Tentang Kami
              </span>
            </div>
            
            {/* Mobile Login Button */}
            <div className="mt-auto pt-6 border-t border-slate-200">
              <div
                className="flex cursor-pointer items-center justify-center gap-3 rounded-xl bg-accent-500 py-4 text-xl font-bold text-white hover:bg-accent-400 transition-colors"
                onClick={() => { navigate("/login"); toggleSidebar(); }}
              >
                <CgLogIn size={26} />
                <span>Masuk</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
