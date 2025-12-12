import React, { useState } from 'react'
import Layout from '../../compoents/layout/Layout'
import { toast } from 'react-toastify';
import {useNavigate} from 'react-router-dom'
import axios from 'axios';


const Register = () => {
    const [form,setForm]=useState({
        name:"",
        email:"",
        pass:"",
        phone:"",
        address:""
    });

    const naviaget=useNavigate()
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        console.log("API URL:", import.meta.env.VITE_API);
        console.log(form);
       
        try{
            const res = await axios.post(
            `${import.meta.env.VITE_API}/api/v1/auth/register`,
            form
            );

            if(res.data.success){
                toast.success(res.data.message);
                naviaget('/login');
            }
            else{
                toast.error(res.data.message)
            }
        }catch(error)
        {
            console.error();
            toast.error('something went wromg')
        }
    }
    return (
        <div>
            <Layout >
                <div className="register-page">
                     <div className="register-card">
                        <h2 className="text-center mb-4">Sign Up</h2>
                        <form>
                            
                            <div className="mb-3">
                            <input
                                    type="text"
                                    className="form-control"
                                    name='name'
                                    value={form.name}
                                    onChange={handleChange}
                                    aria-describedby="emailHelp"
                                    placeholder='Enter your name'
                                />
                            </div>
                            <div className="mb-3">
                            <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    aria-describedby="emailHelp"
                                    placeholder='Enter your email'
                                />
                            </div>
                            <div className="mb-3">
                            <input
                                    type="password"
                                    className="form-control"
                                    name="pass"
                                    value={form.pass}
                                    onChange={handleChange}
                                    placeholder='enter password'
                                />
                            </div>
                            <div  className="mb-3">
                            <input
                                    type="text"
                                    className="form-control"
                                    name="phone"    
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder='enter contact detail'
                                />
                            </div>
                            <div  className="mb-3">
                            <input
                                    type="text"
                                    className="form-control"
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    placeholder='enter Address'
                                />
                            </div>
                            <button type="submit" className="btn btn-custom w-100" onClick={handleSubmit}>
                                Submit
                            </button>
                            <p className="text-center mt-3">
                                 Already have an account? <a href="/login">Sign In</a>
                            </p>
                        </form>

                    </div>
                </div>
            </Layout>
        </div>
    )
}

export default Register
