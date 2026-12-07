import React from 'react'
import Header from '../../components/Header.jsx'
import Image_Slider from '../../components/Image_Slider.jsx'
import FooterH from '../../components/FooterH.jsx'

function Home() {
  return (
    <>
    <Header/>
    <div>
      <Image_Slider/>
    </div>
    <FooterH/>
    </>
  )
}

export default Home