import React from 'react'
import Header from './Header'
import Footer from './Footer'
import {Helmet} from "react-helmet";
import { ToastContainer, toast } from 'react-toastify';

const Layout = (props) => {
  return (
    <div>
      
        <meta charSet="utf-8" />
        <title>Ecommerce</title>
      
      
      <Header/>
      <main style={{minHeight:"70vh"}}>
         <ToastContainer />
          {props.children}
      </main>
      <Footer/>
    </div>
  )
}

export default Layout
