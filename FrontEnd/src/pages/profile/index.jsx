import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import guantanamoImg from "../../assets/Rectangle 4212.png";
import civilActionImg from "../../assets/Rectangle 4265.png";
import mockingbirdImg from "../../assets/Rectangle 4266.png";
import lifeInCourtImg from "../../assets/Rectangle 4267.png";
import brethrenImg from "../../assets/Rectangle 4268.png";
import { useUserAnnouncements } from "../../hooks/useAnnouncements"; // path to your hook

import { Link } from "react-router-dom";
import { useUserPfp } from "../../hooks/useUser.js";
import { useUserInfo } from "../../hooks/useUser.js";
import { CgProfile } from "react-icons/cg";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("announcements");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "user",
    bio: "28 yo from Santa Fe, New Mexico, United States",
    avatar: null,
  });
  const token = localStorage.getItem("token");
  console.log(token);
  // 2. Decode payload
  const payload = JSON.parse(atob(token.split(".")[1]));
  const userId = payload.userId; // <-- this is the user ID
  console.log("Logged-in user ID:", userId);

  const [tempData, setTempData] = useState(profileData);

  // Données exemple pour les livres
  const {
    data: announcements,
    isLoading,
    isError,
  } = useUserAnnouncements(userId);
  console.log;

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setTempData(profileData);
  };

  const handleSaveProfile = () => {
    setProfileData(tempData);
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setTempData(profileData);
    setIsEditingProfile(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempData({ ...tempData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const { data: pfp } = useUserPfp();
  const { data } = useUserInfo();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Section Profil */}
      <div className="p-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold cursor-default">My Profile</h2>

          <div className="flex items-start justify-between">
            {/* Infos Utilisateur */}
            <div className="flex items-start gap-6">
              {/* Avatar */}
              {isEditingProfile ? (
                <div className="relative">
                  <label className="flex items-center justify-center flex-shrink-0 w-32 h-32 overflow-hidden bg-gray-300 rounded-full cursor-pointer group">
                    {/*tempData.avatar ? (
                      <img
                        src={tempData.avatar}
                        alt="Avatar"
                        className="object-cover w-full h-full"
                      />
                    ) : profileData.avatar ? (
                      <img
                        src={profileData.avatar}
                        alt="Avatar"
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <span className="text-gray-500">Upload</span>
                    )*/}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="flex items-center justify-center flex-shrink-0 w-32 h-32 overflow-hidden bg-gray-300 rounded-full">
                  {/*profileData.avatar ? (
                    <img
                      src={profileData.avatar}
                      alt="Avatar"
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-gray-500">No image</span>
                  )*/}
                  {
                    (pfp)?
                    <div className="overflow-hidden rounded-full size-32">
                      <img
                        src={pfp?.profilePictureLink}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    :
                    <CgProfile size={128} className="rounded-full" />
                  }
                </div>
              )}

              {/* Détails */}
              {isEditingProfile ? (
                <div className="flex-1 pt-2">
                  <div className="mb-3 text-2xl font-bold cursor-default">
                    {profileData.name}
                  </div>
                  <textarea
                    value={tempData.bio}
                    onChange={(e) =>
                      setTempData({ ...tempData, bio: e.target.value })
                    }
                    className="w-full p-2 text-sm text-gray-600 border border-gray-300 rounded outline-none resize-none"
                    placeholder="Write your bio"
                    rows="3"
                  />
                </div>
              ) : (
                <div className="pt-2">
                  <h3 className="mb-1 text-2xl font-bold cursor-default">
                    {data?.fullName}
                  </h3>
                  <p className="text-sm text-gray-600 cursor-default">
                    {data?.bio}
                  </p>
                </div>
              )}
            </div>

            {/* Stats et Boutons */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <button className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-3 px-8 rounded-xl transition cursor-pointer">
                  <div className="text-xl">Bought</div>
                  <div className="text-2xl font-bold">38</div>
                </button>
                <button className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-3 px-8 rounded-xl transition cursor-pointer">
                  <div className="text-xl">Sold</div>
                  <div className="text-2xl font-bold">38</div>
                </button>
              </div>

              {/* Boutons Edit/Save/Cancel */}
              {isEditingProfile ? (
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveProfile}
                    className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-2 px-4 rounded-lg transition flex-1 cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex-1 px-4 py-2 font-bold text-white transition bg-gray-400 rounded-lg cursor-pointer hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEditProfile}
                  className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-2 px-4 rounded-lg transition w-full cursor-pointer"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section Onglets */}
      <div className="p-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab("announcements")}
              className={`px-6 py-2 rounded-lg font-semibold transition cursor-pointer ${
                activeTab === "announcements"
                  ? "bg-[#3B61EB] text-white"
                  : "bg-gray-300 text-gray-700 hover:bg-gray-400"
              }`}
            >
              My Announcements
            </button>
            <button
              onClick={() => setActiveTab("purchases")}
              className={`px-6 py-2 rounded-lg font-semibold transition cursor-pointer ${
                activeTab === "purchases"
                  ? "bg-[#3B61EB] text-white"
                  : "bg-gray-300 text-gray-700 hover:bg-gray-400"
              }`}
            >
              My Purchases
            </button>
          </div>


          {/* Grille de Livres */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {isLoading && <div>Loading your announcements...</div>}
            {isError && <div>Failed to load your announcements.</div>}

            {announcements?.announcements?.map((book) => (
              <div key={book.id} className="text-center">
                <div className="h-64 mb-3 overflow-hidden bg-gray-200 rounded-lg aspect-auto">
                  <img
                    src={book.coverPictureLink || guantanamoImg} // fallback image
                    alt={book.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h4 className="mb-1 text-sm font-semibold cursor-default line-clamp-2">
                  {book.title}
                </h4>
                <p className="text-xs text-gray-600 cursor-default">
                  By {book.author}
                </p>
              </div>
            ))}

            {/* Add Announcement Button */}
            <div className="flex items-center justify-center">
              <Link
                to="/add_annoucement"
                className="flex flex-col items-center justify-center w-full h-64 border-4 border-dashed border-gray-300 rounded-lg hover:border-[#3B61EB] transition group cursor-pointer"
              >
                <FaPlus className="text-4xl text-gray-400 group-hover:text-[#3B61EB] mb-2" />
                <span className="text-gray-400 group-hover:text-[#3B61EB] font-semibold text-sm cursor-default">
                  Add announcement
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
