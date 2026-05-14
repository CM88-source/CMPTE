import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MembershipProvider } from './context/MembershipContext'
import { AppLayout } from './components/AppLayout'
import { HomePage } from './pages/HomePage'
import { PracticeListPage } from './pages/PracticeListPage'
import { PracticeDetailPage } from './pages/PracticeDetailPage'
import { GuidesListPage } from './pages/GuidesListPage'
import { GuideDetailPage } from './pages/GuideDetailPage'
import { CoursesListPage } from './pages/CoursesListPage'
import { CourseDetailPage } from './pages/CourseDetailPage'
import { PricingPage } from './pages/PricingPage'

export default function App() {
  return (
    <MembershipProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="practice" element={<PracticeListPage />} />
            <Route path="practice/:id" element={<PracticeDetailPage />} />
            <Route path="guides" element={<GuidesListPage />} />
            <Route path="guides/:id" element={<GuideDetailPage />} />
            <Route path="courses" element={<CoursesListPage />} />
            <Route path="courses/:id" element={<CourseDetailPage />} />
            <Route path="pricing" element={<PricingPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MembershipProvider>
  )
}
