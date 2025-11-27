import Link from 'next/link'
import React from 'react'
import '../app/globals.css'
import { IoReturnDownBack } from 'react-icons/io5'
import Logo from './Logo'
//@ts-expect-error: Componrnt props arre not strrictly typed yet
const studioHeader = (props) => {
  return (
    <div>
      <div className="p-5 bg-accent text-gray-100 flex items-center justify-between">
        <Link href={"/"} className="flex items-center gap-3 font-semibold hover:text-orange hoverEffect">
         <IoReturnDownBack className="text-2xl " />Go to website
        </Link>
        <Logo className="text-white"/>
        <p className="hidden md:inline-flex text-sm">Admin Studio for Yamone's skincare</p>
      </div>
      {props.renderDefault(props)}
    </div>
  )
}

export default studioHeader
