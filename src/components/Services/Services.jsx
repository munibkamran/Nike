import React from 'react'
import { services } from '../../assets/data/ProductData'

const Services = () => {
  return (
    <div className='max-w-5xl mx-auto p-4 mt-9'>
      <div className='flex md:flex-row flex-col items-center justify-between p-2 gap-9'>
        {services.map((item, index) => (
  <div
    key={item.label + index}
    className='md:shadow-2xl shadow-xl rounded-lg flex flex-col gap-2 md:p-6 py-12 px-5 w-72 md:w-full'
  >
    <div className='bg-orange-600 rounded-full w-8 p-2'>
      <img src={item.imgURL} alt='' />
    </div>
    <span className='font-semibold'>{item.label}</span>
    <p className='text-gray-400 text-sm leading-5'>{item.subtext}</p>
  </div>
))}

      </div>
    </div>
  )
}

export default Services
