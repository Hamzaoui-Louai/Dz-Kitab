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
import Announcements from "./pages/announcements";
import BookDetails from "./pages/bookDetails";
import Profile from "./pages/profile";
import AddAnnouncement from "./pages/add_annoucement";
import EditAnnouncement from "./pages/edit_annoucement";
import Review from "./pages/review";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<LandingPage />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="verifyotp" element={<VerifyOTP />} />
              <Route path="personalInfo" element={<PersonalInfo />} />
              <Route path="email&password" element={<EmailAndPassword />} />
              <Route path="confidentiality" element={<Confidentiality />} />
              <Route path="helpcenter" element={<HelpCenter />} />
              <Route path="security" element={<Security />} />
              <Route path="announcements" element={<Announcements />} />
              <Route
                path="/bookdetails/:announcementId"
                element={<BookDetails />}
              />

              <Route path="profile" element={<Profile />} />
              <Route path="add_annoucement" element={<AddAnnouncement />} />
              <Route path="edit_annoucement" element={<EditAnnouncement />} />
              <Route path="review" element={<Review />} />
            </Route>
          </Routes>
        </Router>
      </QueryClientProvider>
    </>
  );
}

export default App;
