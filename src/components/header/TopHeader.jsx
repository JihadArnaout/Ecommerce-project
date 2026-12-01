import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../img/logo.png'
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import './header.css'



function TopHeader() {
  return (
    <div className="top-header">
      <div className="container">
        <Link className='logo' to="/"> <img src={logo} alt="" /> </Link>

        <form action="" className="search-box">
            <input type="text" name='search' id='search' placeholder='Search For Products' />
            <button type='sumit'> <CiSearch /> </button>
        </form>

        <div className="headericon">
            <div className="icon">
                <CiHeart />
                <span className='count'>0</span>
            </div>
            <div className="icon">
                <IoCartOutline />
                <span className='count'>0</span>
            </div>
        </div>

      </div>
    </div>
  )
}

export default TopHeader
