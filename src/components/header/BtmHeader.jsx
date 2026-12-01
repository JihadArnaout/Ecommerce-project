import React, { useEffect, useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { MdArrowDropDown } from "react-icons/md";
import { data } from 'react-router-dom';


function BtmHeader() {

    const [categories, setCategories] = useState([])

    useEffect( () => {
        fetch('https://dummyjson.com/products/categories')
        .then(res => res.json())
        .then((data) => setCategories(data))
    },[])

    console.log(categories)

  return (
    <div className='btm-header'>
        <div className='container'>
            <nav className='nav'>
                

                <div className='category-nav'>
                    <div className="category_btn">
                        <IoMenu />
                        <p>Browse Category</p>
                        <MdArrowDropDown />
                    </div>

                    <div className="category_nav_list">

                    </div>
                </div>


            </nav>
        </div>
      
    </div>
  )
}

export default BtmHeader
