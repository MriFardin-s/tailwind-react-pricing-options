import React, { useState } from 'react';
import Link from './Link.jsx';
import { Menu, X } from 'lucide-react';

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard"
  },
  {
    id: 3,
    name: "Projects",
    path: "/projects"
  },
  {
    id: 4,
    name: "Analytics",
    path: "/analytics"
  },
  {
    id: 5,
    name: "Settings",
    path: "/settings"
  }
];

const NavBar = () => {

  const [open, setOpen] = useState(false)
  const links =   navigationData.map(route => <Link key={route.id} 
                    route={route} ></Link>)


    return (
        <nav className='flex justify-between mx-10  relative'>
          <span className='flex ' onClick={() => setOpen(!open)} >

            {
            
            open ?
             <X className='md:hidden'></X> : 
             <Menu className='md:hidden'></Menu> }

             <ul className= {`md:hidden absolute duration-1000
               ${open ? 'top-8' : '-top-40'} 
               z-50`}>
              {links}
             </ul>
            
          <h3 className='ml-4'>My NavBar</h3></span>
           <ul className='md:flex hidden'>
             {
              links
            }
           </ul>
            {/* <ul className='flex'>
        {
            navigationData.map(route => <li className='mr-10'>
                <a href={route.path}>{route.name}</a></li>)
        }
            </ul> */}


            {/* <ul className='flex '>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}

            <button>Sign In </button>
        </nav>
    );
};

export default NavBar;