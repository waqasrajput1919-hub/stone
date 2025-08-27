import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex bg-blue-500 taxt-white p-4 justify-between'>
        <Link href="/">Home page</Link>
        <Link href="about/">About</Link>
        <Link href="contact/">Contact</Link>

    </div>
  )
}

export default Navbar
