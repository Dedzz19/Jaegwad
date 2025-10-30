
import { Footer } from './components/layouts/Footer'
import { CallToAction } from './components/libs/CallToAction'
import { Services } from './components/libs/Services'
import { Portfolio } from './components/libs/Portfolio'
import { ProductShowcase } from './components/libs/ProductShowcase'
import { Hero } from './components/libs/Hero'
import { Navbar } from './components/layouts/Navbar'

export default function App(){
  return (
    <div className='h-full w-full relative'>
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Portfolio />
      <Services />
      <CallToAction />
      <Footer />
    </div>
  )
}


