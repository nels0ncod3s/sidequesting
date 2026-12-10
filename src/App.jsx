import AppProvider from './context/AppProvider'
import Hero from './components/Hero'
import FeaturedQuest from './components/FeaturedQuest'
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

        <section
          aria-label="Today's featured sidequest"
          className="relative z-10 px-3 sm:px-5 pt-10 sm:pt-14"
        >
          <FeaturedQuest />
        </section>

        <main
          id="directory-section"
          className="relative z-10 flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-24 scroll-mt-4"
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
