import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage        from '../pages/LandingPage';
import SignInPage         from '../pages/SignInPage';
import DashboardPage      from '../pages/DashboardPage';
import LogPerformancePage from '../pages/LogPerformancePage';
import AnalysisPage       from '../pages/AnalysisPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               index element={<LandingPage />} />
        <Route path="/signin"               element={<SignInPage />} />
        <Route path="/dashboard"            element={<DashboardPage />} />
        <Route path="/log-performance"      element={<LogPerformancePage />} />
        <Route path="/analysis"             element={<AnalysisPage />} />
        <Route path="*"                     element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
