





import Login from "./pages/login";
import LandingPage from "./pages/landingPage";
import SignUp from "./pages/signup";
import MainLayout from "./layout";
import VerifyOTP from "./components/verifyOtp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PersonalInfo from "./pages/personalInfo";
import EmailAndPassword from "./pages/email&Password";
import Confidentiality from "./pages/confidentiality";
import HelpCenter from "./pages/helpcenter";
import Security from "./pages/security";
import Profile from "./pages/profile";
import AddAnnouncement from "./pages/add_annoucement";
import EditAnnouncement from "./pages/edit_annoucement";
import Review from "./pages/review";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="verify" element={<VerifyOTP />} />
            <Route path="personalInfo" element={<PersonalInfo />} />
            <Route path="email&password" element={<EmailAndPassword />} />
            <Route path="confidentiality" element={<Confidentiality />} />
            <Route path="helpcenter" element={<HelpCenter />} />
            <Route path="security" element={<Security />} />
            <Route path="profile" element={<Profile />} />
            <Route path="add_annoucement" element={<AddAnnouncement />} />
            <Route path="edit_annoucement" element={<EditAnnouncement />} />
            <Route path="review" element={<Review />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;

