import React from "react";
import { useEffect, useState } from "react";
import heroImg from "../assets/hero_1.jpeg";
import potato from '../assets/potato.jpeg';

const Home = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
      <div className="relative h-screen overflow-hidden">
        <img
          src={heroImg}
          alt=""
          className="absolute w-full h-full object-cover"
          style={{
            transform: `translateY(${offsetY * 0.4}px)`,
          }}
        />
        <div className="text-white  absolute  top-0 w-full bg-black/50 flex justify-center flex-col h-screen items-center  md:px-20">
          <h1 className="text-6xl text-center px-20   ">
            The Best Coffee & Restaurant in Brooklyn
          </h1>
          <h3 className="text-center text-3xl mt-8">
            Brought to you by freehtml5.co
          </h3>
        </div>
      </div>
      <section className="mt-30  flex flex-col gap-10 md:gap-0 md:flex-row   items-center  justify-around">
        <img
          className="md:w-[40%] w-[80%] rounded-2xl  h-100  object-cover"
          src={heroImg}
          alt="sec-img"
        />
        <div className=" md:w-[40%] w-[80%]  text-white md:h-100 h-120 flex flex-col justify-between ">
          <h2 className="text-4xl">The Restaurant</h2>
          <p>
            The Restaurant Lorem ipsum dolor sit amet, consectetur adipisicing
            elit. Repudiandae neque quisquam at deserunt ab praesentium
            architecto tempore saepe animi voluptatem molestias, eveniet aut
            laudantium alias, laboriosam excepturi, et numquam? Atque tempore
            iure tenetur perspiciatis, aliquam, asperiores aut odio accusamus,
            unde libero dignissimos quod aliquid neque et illo vero nesciunt.
            Sunt!
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam iure
            reprehenderit nihil nobis laboriosam beatae assumenda tempore, magni
            ducimus abentey.
          </p>
          <button className="border-2 w-fit px-5 py-1 border-[#EC3E44] hover:cursor-pointer hover:rounded-xl transition-all duration-300 hover:bg-[#EC3E44]">
            OUR HISTORY
          </button>
        </div>
      </section>
      <section className="md:h-screen h-[50vh] px-[10%] flex flex-col justify-center">
        <div className="w-[40%] ">
          <h1 className="text-white text-4xl mb-8">Today's Menu</h1>
          <p className="text-white/50 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis
            ab debitis sit itaque totam, a maiores nihil, nulla magnam porro
            minima officiis! Doloribus aliquam voluptates corporis et tempora
            consequuntur ipsam, itaque, nesciunt similique commodi omnis. Ad
            magni perspiciatis, voluptatum repellat.
          </p>
        </div>
      </section>
      <section className="md:h-screen boxes grid md:grid-cols-4 gap-8 px-20 justify-center w-full  text-white ">
          <div className="flex  flex-col h-[390px] justify-between">
            <img className="w-full" src={potato} alt="potato" />
            <h3 className=" text-xl">Bake Potato Pizza</h3>
            <h3  className="text-yellow-400 text-2xl">$20 <sup>.50</sup> </h3>
            <p className="text-sm text-balance">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos nihil cupiditate ut vero alias quaerat inventore molestias vel suscipit explicabo.</p>
          </div>
          <div className="flex flex-col h-[390px]  justify-between">
            <img className="w-full" src={potato} alt="potato" />
            <h3 className=" text-xl">Bake Potato Pizza</h3>
            <h3  className="text-yellow-400 text-2xl">$20 <sup>.50</sup> </h3>
            <p className="text-sm text-balance">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos nihil cupiditate ut vero alias quaerat inventore molestias vel suscipit explicabo.</p>
          </div>
          <div className="flex  flex-col  h-[390px] justify-between">
            <img className="w-full" src={potato} alt="potato" />
            <h3 className=" text-xl">Bake Potato Pizza</h3>
            <h3  className="text-yellow-400 text-2xl">$20 <sup>.50</sup> </h3>
            <p className="text-sm text-balance">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos nihil cupiditate ut vero alias quaerat inventore molestias vel suscipit explicabo.</p>
          </div>
          <div className="flex flex-col h-[390px] justify-between">
            <img className="w-full" src={potato} alt="potato" />
            <h3 className=" text-xl">Bake Potato Pizza</h3>
            <h3  className="text-yellow-400 text-2xl">$20 <sup>.50</sup> </h3>
            <p className="text-sm text-balance">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos nihil cupiditate ut vero alias quaerat inventore molestias vel suscipit explicabo.</p>
          </div>
      </section>
    </div>
  );
};

export default Home;
