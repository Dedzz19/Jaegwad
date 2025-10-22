import React from 'react'
import { Nav } from './components/layouts/Nav'
import Hero from './hero'
import Craftsmanship from './Craftmanship'

export default function App(){
  return (
    <div className='h-full w-full relative'>
      <Nav />
      <Hero />
      <Craftsmanship />
    </div>
  )
}


