import React from 'react'
import Header from '../../components/Header.jsx'
import Image_Slider from '../../components/Image_Slider.jsx'
import Footer from '../../components/footer.jsx'

function Home() {
  return (
    <>
    <Header/>
    <div>
      <Image_Slider/>
    </div>
    <Footer/>
    </>
  )
}

export default Home