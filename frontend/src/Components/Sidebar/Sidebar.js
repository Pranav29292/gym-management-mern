import React, { useState, useEffect } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link,useLocation,useNavigate} from 'react-router-dom';

const Sidebar = () => {
  const [greeting, setGreeting] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const greetingMessage = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      setGreeting("Good Morning 😊");
    } else if (currentHour < 18) {
      setGreeting("Good Afternoon 🌤️");
    } else if (currentHour < 21) {
      setGreeting("Good Evening 🌇");
    } else {
      setGreeting("Good Night 🌙");
    }
  };

  useEffect(() => {
    greetingMessage();
  }, []);
    const handleLogout = async ()=>{
      localStorage.clear();
      navigate('/')
    }
  return (
    <div className="w-1/4 h-[100vh] border-2 bg-black text-white p-5">
      {/* Stylish Title */}
      <div className="text-center text-3xl font-extrabold tracking-wide bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text drop-shadow-lg">
        {localStorage.getItem('gymName')}
      </div>

      {/* Profile */}
      <div className="flex gap-5 my-6">
        <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-gray-600">
          <img
            alt="gym pic"
            className="w-full h-full object-cover"
            src={localStorage.getItem("gymPic")}
          />
        </div>
        <div>
          <div className="mt-4 text-2xl font-light">{greeting}</div>
          <div className="text-xl font-semibold mt-2">admin</div>
        </div>
      </div>

      {/* Menu */}
      <div className="mt-10 py-10 border-t-2 border-gray-700 flex flex-col gap-5">
        <Link to ='/dashboard' className={`flex items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer 
          hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-white transition duration-300 ${location.pathname==="/dashboard"?'border-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
          <HomeIcon />
          <div>Dashboard</div>
        </Link>

        <Link to ='/member' className={`flex items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer 
          hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-white transition duration-300 ${location.pathname==="/member"?'border-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500':null}`}>
          <GroupIcon />
          <div>Members</div>
        </Link>
        <div onClick={()=>{handleLogout()}}className="flex items-center gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer 
          hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black hover:border-white transition duration-300">
          <LogoutIcon />
          <div>Logout</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
