import Navbar from '../components/layout/Navbar'
import FileUpload from 'components/layout/FileUpload'
import MainSection from 'components/layout/MainSection'
import Features from 'components/layout/Features'


export default function HomePage() {
  return (
    <>
      <Navbar />
      <MainSection />
      <FileUpload />
      <Features />
    </>
  )
}
