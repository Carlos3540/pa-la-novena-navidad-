import { LightboxProvider } from "./components/Lightbox.jsx"
import Snowfall from "./components/Snowfall.jsx"
import TopBar from "./components/TopBar.jsx"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Benefits from "./components/Benefits.jsx"
import Combos from "./components/Combos.jsx"
import CtaBand from "./components/CtaBand.jsx"
import Individuales from "./components/Individuales.jsx"
import Pagos from "./components/Pagos.jsx"
import Footer from "./components/Footer.jsx"
import WhatsAppFloat from "./components/WhatsAppFloat.jsx"

export default function App() {
  return (
    <LightboxProvider>
      <Snowfall />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Combos />
        <CtaBand />
        <Individuales />
        <Pagos />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LightboxProvider>
  )
}
