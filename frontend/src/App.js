import logo from './logo.svg';
import './App.css';
import Home from './Pages/home';
import {Routes,Route,useNavigate} from 'react-router-dom'
import Dashboard from './Pages/Dashboard/Dashboard';
import Sidebar from './Components/Sidebar/Sidebar';
import { useState,useEffect } from 'react';
import Member from './Pages/Member/Member';
import GeneralUser from './Pages/GeneralUser/GeneralUser';
import MemberDetails from './Pages/Member Detail/MemberDetails';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
function App() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false)

  useEffect(()=>{
    let isLogedIn = localStorage.getItem("isLogin");
    if(isLogedIn){
      setIsLogin(true);
      navigate("/dashboard")
    }else{
      setIsLogin(false)
      navigate('/');
    }
  },[localStorage.getItem("isLogin")])
  return (
    <div>
    <div className="flex">
      
        {isLogin && <Sidebar/>}
  
      
      <Routes>
        <Route path='/' element ={<Home />}/>
        <Route path='/dashboard' element ={<Dashboard />}/>
        <Route path ='/member' element ={<Member/>}/>
        <Route path='/specific/:page' element={<GeneralUser/>}/>
         <Route path='/member/:id' element={<MemberDetails/>}/>
      </Routes>
      
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
   </div>
  );
}

export default App;
