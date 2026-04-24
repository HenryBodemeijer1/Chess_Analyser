import { Routes, Route } from "react-router-dom";

import HomeView from "../views/HomeView";
import AnalysisView from "../views/AnalysisView";
import ResultsView from "../views/ResultsView";
import AnalyzedGamesView from "../views/AnalyzedGamesView";
import AboutView from "../views/AboutView";
import MessagesView from "../views/MessagesView";
import LoginView from "../views/auth/LoginView";
import RegisterView from "../views/auth/RegisterView";
import ProfileView from "../views/auth/ProfileView";
import NotFoundView from "../views/NotFoundView";

import ProtectedRoute from "../components/auth/ProtectedRoute";
import PublicOnlyRoute from "../components/auth/PublicOnlyRoute";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomeView />} />
      <Route path="/analysis" element={<AnalysisView />} />
      <Route path="/analyzed-games" element={<AnalyzedGamesView />} />
      <Route path="/about" element={<AboutView />} />

      {/* Public only */}
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginView />
          </PublicOnlyRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterView />
          </PublicOnlyRoute>
        }
      />

      {/* Protected */}
      <Route
        path="/results"
        element={
          <ProtectedRoute>
            <ResultsView />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfileView />
          </ProtectedRoute>
        }
      />

      <Route
        path="/messages"
        element={
          <ProtectedRoute>
            <MessagesView />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFoundView />} />
    </Routes>
  );
}