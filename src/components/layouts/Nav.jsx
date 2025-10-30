import React from 'react'
import Logo from "../../assets/Jaegwad/Logo bg.png"
import { Button } from '../libs/Buttons'

export const Nav = () => {
  return (
    <section className='justify-between flex flex-row py-8 px-12 bg-primary absolute top-0 z-10 w-[100vw]'>
        <div className='w-[100px] h-[50px]'>
            <img src={Logo} alt='Logo' className='w-full h-full object-cover' />
        </div>
        <Button text={"Contact Us"} />
    </section>
  )
}
