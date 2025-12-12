
import React from 'react'
import { Link,NavLink } from 'react-router-dom'
const Footer = () => {
  return (
    <div>
      <footer className='bg-dark text-light p-3 poppins-semibold' >
        <h4 className='text-center'><Link className="navbar-brand" >
                     🛒 NextBuy 
                  </Link></h4>
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              
              <li className="nav-item">
                <div className='col-md-1'>
                <NavLink className="nav-link" to={'/about'}>
                  About
                </NavLink></div>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={'/contact'}>
                  Contact us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={'/policy'}>
                    Policy
                </NavLink>
              </li>
              </ul>
      </footer>
    </div>
  )
}

export default Footer
