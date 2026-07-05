  import React, { useEffect, useState } from "react";
  import { Dot, Menu, X } from "lucide-react";
  const Navbar = () => {
    const [isStiky, setisStiky] = useState(false);
    const [toggle, settoggle] = useState(false);
    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 100) {
          setisStiky(true);
        } else {
          setisStiky(false);
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);
    const handleToggle = () => {
      settoggle((prev) => !prev);
    };
    return (
      <header
        className={`${isStiky ? "bg-[#181818]   -translate-y-25" : "translate-y-0"} fixed top-0 w-full z-50 transition-all ease-in duration-300 `}
      >
        <div
          className={`h-24 flex px-4 items-center md:justify-center  justify-between`}
        >
          <div className="flex ">
            <h1 className="text-4xl text-white z-50 ">Tasty</h1>
            <span>
              <Dot size={30} className="text-red-700 mt-5" />
            </span>
          </div>
        
          <div
            onClick={handleToggle}
            className="md:hidden text-white absolute right-10 z-50  "
          >
            {toggle ? (
              <X className="transition-all duration-300 ease-in" />
            ) : (
              <Menu className="transition-all duration-300 ease-in" />
            )}
          </div>
        </div>
        <nav
          className={` md:sticky md:h-10   md:top-0 transform transition-transform duration-300 ease-in-out   ${isStiky ? "text-white" : "text-black"}  md:items-center md:justify-center  md:flex md:bg-transparent  ${toggle ? "h-screen absolute  right-0 top-0 px-10  text-white  bg-black/80 translate-x-0   " : " bg-black/80 h-screen absolute right-0 top-0 translate-x-full  text-white md:translate-x-0"} `}
        >
          <ul
            className={`flex md:flex-row ${toggle ? "flex-col mt-20 md:mt-0" : " flex-col mt-20 md:flex-row md:mt-0"}  justify-center gap-10 uppercase text-sm text-[]  `}
          >
            <li>
              <a href="# "className="hover:opacity-100 md:opacity-50 transition-all duration-300" >Home</a>
            </li>
            <li>
              <a href="# "className="hover:opacity-100 md:opacity-50  transition-all duration-300" >Menu</a>
            </li>
            <li>
              <a href="# " className="hover:opacity-100 md:opacity-50  transition-all duration-300">Gallary</a>
            </li>
            <li>
              <a href="# "className="hover:opacity-100 md:opacity-50  transition-all duration-300">Reservation</a>
            </li>
            <li>
              <a href="# "className="hover:opacity-100 md:opacity-50  transition-all duration-300">About</a>
            </li>
            <li>
              <a href="# "className="hover:opacity-100 md:opacity-50  transition-all duration-300">Contact</a>
            </li>
          </ul>
        </nav>
      </header>
    );
  };

  export default Navbar;
