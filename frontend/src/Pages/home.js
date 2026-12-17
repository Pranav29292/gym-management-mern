import React, { useEffect, useRef } from 'react';
import Login from '../Components/Login/Login';
import SignUp from '../Components/signUp/SignUp';

import Typed from 'typed.js';

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
       'Welcome to Gym Management System',
       'Welcome to <span style="color:red; font-weight:bold;">Royal</span> Fitness'
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className='w-full h-[100vh]'>
      {/* Navbar with animation */}
      <div className=' fixed top-0 left-0 w-full z-50 border-2 border-slate-800 bg-slate-800 text-white p-5 font-semibold text-xl'>
      <span ref={typedRef}></span>
      </div>

      {/* Background section */}
      <div className=' pt-[70px] w-full bg-cover flex justify-center h-[100%] bg-[url("https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg")]'>
        <div className='w-full lg:flex gap-32'>
          <Login />
          <SignUp />
        </div>
      </div>
     
    </div>
  );
};

export default Home;
































































































































