import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Portfolio from './components/Portfolio.jsx'
import Footer from './components/Footer.jsx'
import AboutSection from './components/AboutSection.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <Portfolio />
      </main>
      <Footer />
    </>
  )
}
