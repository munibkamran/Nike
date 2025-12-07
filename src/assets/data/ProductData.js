import popImg1 from '../images/shoe4.svg'
import popImg2 from '../images/shoe5.svg'
import popImg3 from '../images/shoe6.svg'
import popImg4 from '../images/shoe7.svg'

import heroImg1 from '../images/hero-shoe.png'
import heroImg2 from '../images/big-shoe2.png'
import heroImg3 from '../images/big-shoe3.png' 

import shieldTick from "../icons/shield-tick.svg";
import support from "../icons/support.svg";
import truckFast from "../icons/truck-fast.svg";

import customer1 from '../images/customer1.jpeg'
import customer2 from '../images/customer2.svg'

import instagram from '../icons/instagram.svg'
import facebook from '../icons/facebook.svg'
import twitter from '../icons/twitter.svg'


import prod1 from '../images/shoe-3.webp'
import prod2 from '../images/shoe-4.webp'
import prod3 from '../images/shoe-6.avif'
import prod4 from '../images/shoe-7.avif'
import prod5 from '../images/shoe-8.avif'
import prod6 from '../images/shoe-9.avif'
import prod7 from '../images/shoe-10.avif'
import prod8 from '../images/shoe-11.avif'
import prod9 from '../images/shoe-12.avif'
import prod10 from '../images/shoe-13.avif'
import prod11 from '../images/shoe-14.avif'
import prod12 from '../images/shoe-15.avif'
import prod13 from '../images/shoe-1.jpg'
import prod14 from '../images/shoe-5.avif'



import stock1 from '../images/shoes.png'
import stock2 from '../images/shoes1.png'
import stock3 from '../images/shoes2.png'
import stock4 from '../images/shoes3.png'
import stock5 from '../images/shoes4.png'
import stock6 from '../images/shoes5.png'
import stock7 from '../images/shoes6.png'
import stock8 from '../images/shoes7.png'






export const ourPopData = [
    
    {
        id:1,
        image:'Nike Air Jordan-01',
        img:popImg1,
        price:200.20,
        rating:'(4.5)'
      
    },
    {
        id:2,
        image:'Nike Air Jordan-10',
        img:popImg2,
        price:100.20,
        rating:'(3.2)'
    },
    {
        id:3,
        image:'Nike Air Jordan-100',
        img:popImg3,
        price:300.20,
        rating:'(2.9)'
    },
    {
        id:4,
        image:'Nike Air Jordan-10',
        img:popImg4,
        price:160.20,
        rating:'(5.5)'
    }


]
export const heroData = [
    {
         id:1,
       thumbnail:heroImg1,
    },
    {
       id:2,
       thumbnail:heroImg2,
    },
    {
        id:3,
       thumbnail:heroImg3,

    }
]

export const services = [
    {
        imgURL: truckFast,
        label: "Free shipping",
        subtext: "Enjoy seamless shopping with our complimentary shipping service."
    },
    {
        imgURL: shieldTick,
        label: "Secure Payment",
        subtext: "Experience worry-free transactions with our secure payment options."
    },
    {
        imgURL: support,
        label: "Love to help you",
        subtext: "Our dedicated team is here to assist you every step of the way."
    },
];


export const reviews = [
    {
        imgURL: customer1,
        customerimage: 'Morich Brown',
        rating: '(4.5)',
        feedback: "The attention to detail and the quality of the product exceeded my expectations. Highly recommended!"
    },
    {
        imgURL: customer2,
        customerimage: 'Lota Mongeskar',
        rating: '(4.5)',
        feedback: "The product not only met but exceeded my expectations. I'll definitely be a returning customer!"
    }
];

export const socialMedia = [
    { src: facebook, alt: "facebook logo" },
    { src: twitter, alt: "twitter logo" },
    { src: instagram, alt: "instagram logo" },
];



export const footerLinks = [
  {
    title: "Products",
    links: [
      { name: "Air Force 1", link: "/" },
      { name: "Air Max 1", link: "/" },
      { name: "Air Jordan 1", link: "/" },
      { name: "Air Force 2", link: "/" },
      { name: "Nike Waffle Racer", link: "/" },
      { name: "Nike Cortez", link: "/" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "About us", link: "/" },
      { name: "FAQs", link: "/" },
      { name: "How it works", link: "/" },
      { name: "Privacy policy", link: "/" },
      { name: "Payment policy", link: "/" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { name: "customer@nike.com", link: "mailto:customer@nike.com" },
      { name: "+92554862354", link: "tel:+92554862354" },
    ],
  },
];


export const AllShopPrd = [
    {
        id:1,
        name:'Nike Air Max 90',
        image:prod1,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
    {
        id:2,
        name:'Nike Air Force 1',
        image:prod2,
        price:'103.00',
        rating:'(1.4)',
        old_price:'(120.00)'
    },
    {
        id:3,
        name:'Nike Dunk Low',
        image:prod3,
        price:'220.00',
        rating:'(7.4)',
        old_price:'(210.00)'
    },
   {
        id:4,
        name:'Nike Air Jordan 1',
        image:prod4,
        price:'80.00',
        rating:'(2.4)',
        old_price:'(90.00)'
    },
    {
        id:5,
        name:'Nike React Infinity Run',
        image:prod5,
        price:'213.00',
        rating:'(3.9)',
        old_price:'(119.00)'
    },
    {
        id:6,
        name:'Nike Free RN',
        image:prod6,
        price:'222.00',
        rating:'(11.4)',
        old_price:'(240.00)'
    },
    {
        id:7,
        name:'Nike Cortez',
        image:prod7,
        price:'230.00',
        rating:'(3.4)',
        old_price:'(190.00)'
    },
    {
        id:8,
        name:'Nike Air Huarache',
        image:prod8,
        price:'216.00',
        rating:'(3.2)',
        old_price:'(222.06)'
    },
    {
        id:9,
        name:'Nike ZoomX Vaporfly',
        image:prod9,
        price:'222.00',
        rating:'(1.4)',
        old_price:'(320.10)'
    },
    {
        id:10,
        name:'Nike Air Force 1 Low',
        image:prod10,
        price:'170.00',
        rating:'(5.4)',
        old_price:'(120.00)'
    },
    {
        id:11,
        name:'Nike SB Dunk',
        image:prod11,
        price:'150.00',
        rating:'(5.4)',
        old_price:'(160.00)'
    },
    {
        id:12,
        name:'Air Jordan 11',
        image:prod12,
        price:'209.00',
        rating:'(1.4)',
        old_price:'(230.09)'
    },
    {
        id:13,
        name:'Nike Blazer Mid',
        image:prod13,
        price:'213.00',
        rating:'(6.4)',
        old_price:'(255.00)'
    },
    {
        id:14,
        name:'Nike Zoom Pegasus',
        image:prod14,
        price:'234.00',
        rating:'(3.6)',
        old_price:'(199.00)'
    },
]



export const OurStockk = [
    {
         id:1,
        name:'Nike Metcon',
        image:stock1,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:2,
        name:'Nike Free Trainer',
        image:stock2,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:3,
        name:'Nike Air Max Craze',
        image:stock3,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:4,
        name:'Nike Air Diamond Turf',
        image:stock4,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:5,
        name:'Nike ACG Rufus',
        image:stock5,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:6,
        name:'Nike Air Max 95 (OG)',
        image:stock6,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:7,
        name:'Nike LeBron',
        image:stock7,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
       {
         id:8,
        name:'Nike Air Max 90',
        image:stock8,
        price:'203.00',
        rating:'(3.4)',
        old_price:'(250.00)'
    },
]