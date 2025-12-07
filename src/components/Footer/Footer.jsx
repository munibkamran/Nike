import React from 'react'
import { socialMedia, footerLinks } from '../../assets/data/ProductData'
import copyright from '../../assets/icons/copyright-sign.svg'
const Footer = () => {
  return (
    <footer className='w-full py-10 bg-black'>
      <div className='flex md:flex-row items-start flex-col justify-between md:items-center max-w-5xl mx-auto px-6'>
        <div className='flex flex-col gap-7 mb-14'>
          <span><img src="footer-logo.svg" alt=""  width={150} height={46}/></span>
          <p className='text-sm text-white max-w-[300px]'>Get shoes ready for the new term at your nearest Nike store. Find
            Your perfect Size In Store. Get Rewards</p>
            <div className='flex items-center gap-3'>
              {
                socialMedia.map((item,index) => (
                <div key={index}>
                  <span className=''><img src={item.src} alt="" className='bg-white rounded-full p-2'  width={34} height={34} /></span>
                </div>
                ))
              }
            </div>
        </div>

        <div className='flex md:flex-row flex-col flex-1 justify-around lg:gap-10 gap-20 flex-wrap'>
      {footerLinks.map((section, index) => (
  <div key={section.title + index}>
    <h4 className='font-montserrat text-xl leading-normal font-medium mb-6 text-white'>
      {section.title}
    </h4>
    <ul>
      {section.links.map((link, linkIndex) => (
        <li
          key={link.name + linkIndex}
          className='text-white mt-3 font-montserrat text-sm leading-normal text-white-400 hover:text-slate-gray'
        >
          <a href={link.link}>{link.name}</a>
        </li>
      ))}
    </ul>
  </div>
))}

        </div>
      </div>
        <div className='max-w-5xl mx-auto flex justify-between text-white-400 mt-24 max-sm:flex-col max-sm:items-center'>
        <div className='flex flex-1 justify-start items-center gap-2 font-montserrat cursor-pointer'>
          <img
            src={copyright}
            alt='copyright sign'
            width={20}
            height={20}
            className='rounded-full m-0'
          />
          <p className='text-white'>Copyright. All rights reserved.</p>
        </div>
        <p className='font-montserrat cursor-pointer text-white'>Terms & Conditions</p>
      </div>
    </footer>
  )
}

export default Footer
