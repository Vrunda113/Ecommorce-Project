import React from 'react'
import Layout from '../compoents/layout/Layout'
import logo from '../assets/404.svg'
const PageNotFound = () => {
  return (
    <Layout>
         <div className='notFound' style={{border:"15px solid black",width:"700px",marginLeft:"50vh",marginTop:"10vh"}}>
          <img src={logo} alt="no" />
          {/* <h1 className='notFound-title'>404</h1>
          <h2 className='notFound-heading'> Page not Found</h2><br />
          <button className='btn btn-dark'>ok</button> */}
         </div>
    </Layout>
   
  )
}

export default PageNotFound