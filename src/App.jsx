import { useTranslation } from 'react-i18next'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import ProductDemo from './components/ProductDemo/ProductDemo.jsx'
import Problem from './components/Problem/Problem.jsx'
import Features from './components/Features/Features.jsx'
import Package from './components/Package/Package.jsx'
import ReferenceApp from './components/ReferenceApp/ReferenceApp.jsx'
import Audience from './components/Audience/Audience.jsx'
import Pricing from './components/Pricing/Pricing.jsx'
import NotIncluded from './components/NotIncluded/NotIncluded.jsx'
import Faq from './components/Faq/Faq.jsx'
import About from './components/About/About.jsx'
import Footer from './components/Footer/Footer.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy.jsx'
import TermsOfUse from './pages/TermsOfUse/TermsOfUse.jsx'
import { isPrivacyRoute, isTermsRoute } from './utils/routing.js'

function App() {
  const { t } = useTranslation()
  const showPrivacyPolicy = isPrivacyRoute()
  const showTermsOfUse = isTermsRoute()

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('common.skipToContent')}
      </a>
      <Header />
      <main id="main-content">
        {showPrivacyPolicy ? (
          <PrivacyPolicy />
        ) : showTermsOfUse ? (
          <TermsOfUse />
        ) : (
          <>
            <Hero />
            <ProductDemo />
            <Problem />
            <Features />
            <Package />
            <ReferenceApp />
            <Audience />
            <Pricing />
            <NotIncluded />
            <Faq />
            <About />
          </>
        )}
      </main>
      <Footer />
      <Analytics />
    </>
  )
}

export default App
