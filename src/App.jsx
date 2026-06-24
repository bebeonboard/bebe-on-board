import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Header      from './components/layout/Header'
import Footer      from './components/layout/Footer'

import HomePage        from './pages/HomePage'
import FinderPage      from './pages/FinderPage'
import BookingPage        from './pages/BookingPage'
import BookingWizardPage from './pages/BookingWizardPage'
import AboutPage       from './pages/AboutPage'
import HowItWorksPage  from './pages/HowItWorksPage'
import GiftPage           from './pages/GiftPage'
import StrollerAdvisorPage from './pages/StrollerAdvisorPage'

/**
 * App.jsx — Root component.
 *
 * Route map:
 *   /                          → HomePage
 *   /find/:category            → FinderPage  (strollers | car-seats | carriers)
 *   /find                      → redirect to /find/strollers
 *   /book                      → BookingPage
 *   /about                     → AboutPage
 *   *                          → redirect to /
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Sticky header sits outside the route switcher so it's always visible */}
      <Header />

      {/* min-h-screen keeps the footer at the bottom even on short pages */}
      <div className="min-h-screen flex flex-col">
        <div className="flex-1">
          <Routes>
            <Route path="/"                element={<HomePage />} />
            <Route path="/find/:category"  element={<FinderPage />} />
            <Route path="/find"            element={<Navigate to="/find/strollers" replace />} />
            <Route path="/book"            element={<BookingWizardPage />} />
            <Route path="/about"           element={<AboutPage />} />
            <Route path="/how-it-works"    element={<HowItWorksPage />} />
            <Route path="/gift"            element={<GiftPage />} />
            <Route path="/advisor"        element={<StrollerAdvisorPage />} />
            {/* Catch-all: redirect unknown URLs to home */}
            <Route path="*"               element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
