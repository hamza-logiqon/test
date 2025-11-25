import { Routes, Route } from "react-router-dom";
import SelectUserType from "./components/pages/SelectUser";
import SignupPage from "./components/pages/SignUp";
import Login from "./components/pages/Login";
import Forgetpassword from "./components/pages/ForgetPassword";
import VerifyOpt from "./components/pages/verifyOtp";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./context/Themcontext";
import SelectProfileLayout from "./components/pages/SelectProfileLayout";
import PageWrapper from "./store/utils/Pagewrapper";
import PublicRoutes from "./store/utils/PublicRoute";
import ProtectedRoute from "./store/utils/ProtectedRoute";
import { Provider } from "react-redux";
import { store } from "./app/stores";
import ProfileEditPage from "./components/pages/ProfileEditPage";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <div className="min-h-screen transition-colors duration-300">
          <Toaster />
          <Routes>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <SelectUserType />
                </PageWrapper>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicRoutes>
                  <PageWrapper>
                    <SignupPage />
                  </PageWrapper>
                </PublicRoutes>
              }
            />
            <Route
              path="/verify-otp"
              element={
                <PageWrapper>
                  <VerifyOpt />
                </PageWrapper>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoutes>
                  <PageWrapper>
                    <Login />
                  </PageWrapper>
                </PublicRoutes>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PageWrapper>
                  <Forgetpassword />
                </PageWrapper>
              }
            />
            <Route
              path="/select-profile"
              element={
                <PageWrapper>
                  <SelectProfileLayout />
                </PageWrapper>
              }
            />
            <Route
              path="/edit-profile"
              element={
                <ProtectedRoute>
                  <PageWrapper>
                    <ProfileEditPage />
                  </PageWrapper>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
