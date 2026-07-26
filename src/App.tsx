import BackgroundFX from './components/BackgroundFX'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemStatement from './components/ProblemStatement'
import Solution from './components/Solution'
import Platforms from './components/Platforms'
import Features from './components/Features'
import Architecture from './components/Architecture'
import TechStack from './components/TechStack'
import Innovation from './components/Innovation'
import FutureScope from './components/FutureScope'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundFX />
      <Navbar />
      <main>
        <Hero />
        <ProblemStatement />
        <Solution />
        <Platforms />
        <Features />
        <Architecture />
        <TechStack />
        <Innovation />
        <FutureScope />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
