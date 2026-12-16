import { Navigate, Route, Routes } from 'react-router-dom';
import Toast from './components/Toast.jsx';
import { useApp } from './state/AppState.jsx';
import SignIn from './features/auth/SignIn.jsx';
import { CheckInbox, CreatePassword, EnterPassword, ResetPassword } from './features/auth/PasswordSteps.jsx';
import VerifyCode from './features/auth/VerifyCode.jsx';
import ProfileCompletion from './features/auth/ProfileCompletion.jsx';
import WebsiteSetup from './features/website/WebsiteSetup.jsx';
import AppShell from './features/dashboard/AppShell.jsx';
import Home from './features/dashboard/Home.jsx';
import BookingsPage from './features/bookings/BookingsPage.jsx';
import AvailabilityPage from './features/availability/AvailabilityPage.jsx';

export default function App() {
  const { state } = useApp();
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to={state.signedIn ? '/bookings' : '/signin'} replace />} />
        {/* Creator registration & login */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signin/password" element={<EnterPassword />} />
        <Route path="/signin/create-password" element={<CreatePassword />} />
        <Route path="/signin/reset" element={<ResetPassword />} />
        <Route path="/signin/check-inbox" element={<CheckInbox />} />
        <Route path="/signin/verify" element={<VerifyCode />} />
        <Route path="/onboarding/profile" element={<ProfileCompletion />} />
        <Route path="/onboarding/website" element={<WebsiteSetup />} />
        {/* Dashboard */}
        <Route element={<AppShell />}>
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/bookings/availability" element={<AvailabilityPage />} />
          <Route path="/home" element={<Home />} />
          {['/messages', '/analytics', '/brands', '/dm-automation', '/scheduling', '/wallet', '/learn'].map((p) => (
            <Route key={p} path={p} element={<Home />} />
          ))}
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  );
}
