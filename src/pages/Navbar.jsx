import React from 'react'
import Container from './Container'

function Navbar() {
  const links = [
    { title: "guide", href: "#" },
    { title: "pricing", href: "#" },
    { title: "login", href: "#" }
  ];

  return (
    <div className='navbar-root'>
    <div className='logo'>Fintech</div>
      <div className='links'>
        {links.map((link, idx) => (
          <a className='link-items'   href={link.href} key={idx}>
            {link.title}
          </a>
        ))}
        <button className='btn'><p className='text-shadow'><span>Start free trial?</span></p></button>
      </div>
    </div>
  );
}

export default Navbar;
