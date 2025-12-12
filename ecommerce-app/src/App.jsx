import { useState } from 'react'
import './App.css'
import Home from './pages/Home.jsx'
import { Route, Routes } from 'react-router-dom'
import Aboutus from './pages/Aboutus.jsx'
import Contactus from './pages/Contactus.jsx'
import Policy from './pages/Policy.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import Register from './pages/Auth/Register.jsx'
import Login from './pages/Auth/Login.jsx'
import { ToastContainer } from 'react-toastify';
import Dashbord from './pages/User/Dashbord.jsx'
import PrivateRoute from './compoents/Routes/Private.jsx'


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<PrivateRoute/>}>
        <Route index element={<Dashbord/>}/>
      </Route>
      <Route path='/about' element={<Aboutus/>}/>
      <Route path='/contact' element={<Contactus/>}/>
      <Route path='/policy' element={<Policy/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/*' element={<PageNotFound/>}/>

    </Routes>
        {/* <button className='btn btn-primary'>perss</button>
        <p className='poppins-semibold'>ok</p> */}
    
          <ToastContainer position="top-right" autoClose={3000} />
     
    </>
  )
}

export default App
