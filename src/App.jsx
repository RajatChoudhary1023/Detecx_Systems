import CTA from './components/CTA'
import FooterCTA from './components/CTAbox'
import FAQSection from './components/FaqSection'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ServicesSection from './components/Services'
import WhyWeShine from './components/Whyweshine'

function App() {

  return (
    <>
      <Navbar/>
      <Hero/>
      <ServicesSection/>
      <WhyWeShine/>
      <FAQSection/>
      <FooterCTA/>
      <CTA/>
      {/* <Footer/> */}
    </>
  )
}

export default App
