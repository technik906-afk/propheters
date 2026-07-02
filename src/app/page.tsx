import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Release from './components/Release/Release'
import FindUs from './components/FindUs/FindUs'
import Mission from './components/Mission/Mission'
import Footer from './components/Footer/Footer'
import BottomNav from './components/BottomNav/BottomNav'

export default function Home() {
  return (
    <>
      <Nav />
      <main className="pt-16 pb-20">
        <Hero />
        <Release />
        <FindUs />
        <Mission />
        <Footer />
      </main>
      <BottomNav />
    </>
  )
}
