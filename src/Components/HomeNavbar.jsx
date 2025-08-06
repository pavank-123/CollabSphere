
import React from 'react'
import logo1 from '../assets/logo1.png';


const HomeNavbar =()=>{
    return(

        <div>
            <div className='flex flex-row justify-between w-full '>

                <div>
       <img src={logo1} alt='logo' style={{height:"60px", width:"60px"} } />
                </div>
                <div>
                   <ul className='flex flex-row gap-2 mr-7'>
                    <li className='border border-gray-100 rounded bg-purple-500 text-white px-2 py-1.5 mt-2 transform hover:scale-105' >Profile</li>
                    <li className='border border-black-100 rounded bg-blue-500  text-white px-2 py-1 mt-2 transform hover:scale-105'>Logout</li>
                    </ul> 
                </div>
         

            </div>

        </div>
    );
}
export default HomeNavbar;