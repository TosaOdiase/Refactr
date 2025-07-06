'use client'
import Navbar from '../components/layout/Navbar'
import FileUpload from 'components/layout/FileUpload'
import MainSection from 'components/layout/MainSection'
import Features from 'components/layout/Features'
import Footer from 'components/layout/Footer'
import Faq from 'components/layout/Faq'
import Testimonials from 'components/layout/Testimonials'
import Formats from 'components/layout/Formats'


export default function HomePage() {
  return (
    <>
      <Navbar />
      <MainSection />
      <FileUpload />
      <Formats />
      <Features />
      <Testimonials />
      <Faq/>
      <Footer />
    </>
  )
}
