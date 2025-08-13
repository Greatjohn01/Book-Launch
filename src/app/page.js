import React from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutAuthor from '@/components/AboutAuthor'
import Books from '@/components/Books'
import GetYourCopy from '@/components/GetYourCopy'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <AboutAuthor/>
      <Books/>
      <GetYourCopy/>
      <Footer/>
    </div>
  )
}

export default page
