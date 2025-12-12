import React from 'react'
import Layout from '../compoents/layout/Layout'
import { useAuth } from '../context/auth.jsx'


const Home = () => {
   const [auth,setAuth]=useAuth()
  return (
    <Layout>
        <div>

            Home
            <pre>{JSON.stringify(auth,null,4)}</pre>
        </div>
    </Layout>
  )
}

export default Home
