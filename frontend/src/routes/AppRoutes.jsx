import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

import LoginPage from '../pages/auth/LoginPage.jsx'
import RegisterPage from '../pages/auth/RegisterPage.jsx'
import HomePage from '../pages/dashboard/HomePage.jsx'
import DashboardPage from '../pages/dashboard/DashboardPage.jsx'
import RequisitionsPage from '../pages/requisitions/RequisitionsPage.jsx'
import RequisitionDetailPage from '../pages/requisitions/RequisitionDetailPage.jsx'
import ApplicationsPage from '../pages/applications/ApplicationsPage.jsx'
import ApplicationDetailPage from '../pages/applications/ApplicationDetailPage.jsx'
import CandidatesPage from '../pages/candidates/CandidatesPage.jsx'
import CandidateDetailPage from '../pages/candidates/CandidateDetailPage.jsx'
import InterviewsPage from '../pages/interviews/InterviewsPage.jsx'
import EvaluationsPage from '../pages/evaluations/EvaluationsPage.jsx'
import OffersPage from '../pages/offers/OffersPage.jsx'
import DocumentsPage from '../pages/documents/DocumentsPage.jsx'
import NotificationsPage from '../pages/notifications/NotificationsPage.jsx'
import AnalyticsPage from '../pages/analytics/AnalyticsPage.jsx'
import UsersPage from '../pages/admin/UsersPage.jsx'
import NotFoundPage from '../pages/errors/NotFoundPage.jsx'

function PrivateRoute({ children, roles }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.role))
    return <Navigate to="/dashboard" replace />

  return children
}

export default function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>

      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" /> : <LoginPage />}
      />

      <Route
        path="/register"
        element={user ? <Navigate to="/dashboard" /> : <RegisterPage />}
      />

      {/* HOME PAGE */}
      <Route path="/" element={<HomePage />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/requisitions"
        element={
          <PrivateRoute>
            <RequisitionsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/requisitions/:id"
        element={
          <PrivateRoute>
            <RequisitionDetailPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <PrivateRoute>
            <ApplicationsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/applications/:id"
        element={
          <PrivateRoute>
            <ApplicationDetailPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/candidates"
        element={
          <PrivateRoute>
            <CandidatesPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/candidates/:id"
        element={
          <PrivateRoute>
            <CandidateDetailPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/interviews"
        element={
          <PrivateRoute>
            <InterviewsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/evaluations"
        element={
          <PrivateRoute>
            <EvaluationsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/offers"
        element={
          <PrivateRoute>
            <OffersPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/documents"
        element={
          <PrivateRoute>
            <DocumentsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <PrivateRoute>
            <NotificationsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <PrivateRoute roles={['ADMIN', 'HR_HEAD', 'RECRUITER']}>
            <AnalyticsPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <UsersPage />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  )
}