import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-blue-200 rounded-lg px-6 md:px-10 lg:px-20 '>
        {/* -------left side */}
        <div className='md:w-1/2 flex flex-col items-start justify-center map-4 py-10 m-auto md:py-[10vw] md:md-[30px'>
            <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
                Book Appointments <br/> with Trusted Doctors
            </p>
            <div>
                <img src={assets.group_profiles}></img>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni asperiores consequatur nisi ullam cupiditate ipsum, tempora quidem? Excepturi cupiditate repudiandae recusandae mollitia velit, illum optio quas voluptatibus incidunt reprehenderit quod.</p>
                <a href=''>Book Appointment <img src={assets.arrow_icon} /> </a>
            </div>
        </div>
        {/* -------right side */}
        <div className='md:w-1/2 md:relative'>
            <img className='w-full md:absolute bottom-0 h-auto rounded-lg' src={assets.header_img}/>
        </div>
    </div>
  )
}

export default Header