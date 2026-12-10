import AppProvider from './context/AppProvider'
import Hero from './components/Hero'
import QuestDirectory from './components/QuestDirectory'
import SubmitCallout from './components/SubmitCallout'
import Footer from './components/Footer'
import SubmitModal from './components/SubmitModal'
import DetailModal from './components/DetailModal'
import RouletteModal from './components/RouletteModal'
import LogDrawer from './components/LogDrawer'
import Toast from './components/Toast'

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col">
        <Hero />

        {/* Soft wave between the hero and the directory */}
        <div className="relative z-10 w-full overflow-hidden -mt-2 pointer-events-none" aria-hidden="true">
          <svg className="w-full h-12 sm:h-16 block" viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,24 C360,72 1080,-12 1440,36 L1440,80 L0,80 Z" fill="rgba(132, 204, 22, 0.12)" />
            <path d="M0,44 C480,4 960,76 1440,32 L1440,80 L0,80 Z" fill="rgba(255, 255, 255, 0.45)" />
          </svg>
        </div>

        <main
          id="directory-section"
          className="relative z-10 flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-24"
        >
          <QuestDirectory />
          <SubmitCallout />
        </main>

        <Footer />

        <SubmitModal />
        <DetailModal />
        <RouletteModal />
        <LogDrawer />
        <Toast />
      </div>
    </AppProvider>
  )
}
