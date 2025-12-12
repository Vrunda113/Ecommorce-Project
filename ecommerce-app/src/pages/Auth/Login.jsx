import React, { use } from 'react'
import {useState} from 'react'
import Layout from '../../compoents/layout/Layout'
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';
import axios from "axios";
import { useAuth } from '../../context/auth';


const Login = () => {
   const [loginform,setloginform]=useState({
         
          email:"",
          pass:"",
         
      });

      const navigate=useNavigate();
       const handleChange=(e)=>{
        setloginform({...loginform,[e.target.name]:e.target.value});
    }

    const [auth,setAuth]=useAuth()
    const handleSubmit=async(e)=>{
       e.preventDefault();
        console.log("API URL:", import.meta.env.VITE_API);
        console.log(loginform);
       
        try{
            const res = await axios.post(
            `${import.meta.env.VITE_API}/api/v1/auth/login`,
            loginform
            );

            if(res.data.success){
                toast.success(res.data.message);
                setAuth({...auth,user:res.data.user,
                  token:res.data.token, 
                })
                localStorage.setItem('auth',JSON.stringify(res.data))
                navigate('/');
            }
            else{
                toast.error(res.data.message);
            }
        }catch(error)
        {
            console.error(error);
            toast.error(error.response?.data?.error||'Log in faild')
        }
    
    }
  return (
    <div>
      <Layout>
        <div className="register-page">
          <div className="register-card">
            <form>
                  <div className="mb-3">
                      <h2 className="text-center mb-4">Log-in</h2>
                      <div className="mb-3">
                         <label className="form-label">Email</label>
                          <input
                          type="email"
                          className="form-control"
                          name='email'
                          value={loginform.email}
                          onChange={handleChange}
                          aria-describedby="emailHelp"
                          placeholder='Enter your email'
                      />
                      </div>
                      <div className="mb-3">
                          <label className="form-label">Password</label>  
                          <input
                          type="password"
                          className="form-control"
                          name='pass'
                           value={loginform.pass}
                          onChange={handleChange}
                          aria-describedby="emailHelp"
                          placeholder='Enter your password'
                      />
                      </div>
                     <div className="mb-3">
                      <button type="submit" className="btn btn-custom w-100" onClick={handleSubmit}>log-in</button>
                  </div>
                  </div>
              </form>
          </div>
        </div>
      </Layout>
    </div>
  )
}

export default Login
