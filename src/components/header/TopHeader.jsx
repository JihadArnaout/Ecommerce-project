import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../img/logo.png'

function TopHeader() {
  return (
    <div className="top-header">
      <div className="container">
        <Link to="/"> <img src={logo} alt="" /> </Link>

        <form action="" className="search-box">
            <input type="text" name='search' id='search' placeholder='Search For Products' />
            <button type='sumit'></button>
        </form>
      </div>
    </div>
  )
}

export default TopHeader
