import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import guantanamoImg from "../../assets/Rectangle 4212.png";
import civilActionImg from "../../assets/Rectangle 4265.png";
import mockingbirdImg from "../../assets/Rectangle 4266.png";
import lifeInCourtImg from "../../assets/Rectangle 4267.png";
import brethrenImg from "../../assets/Rectangle 4268.png";
import { Link } from "react-router-dom";
const Profile = () => {
  const [activeTab, setActiveTab] = useState("announcements");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "user",
    bio: "28 yo from Santa Fe, New Mexico, United States",
    avatar: null,
  });
  const [tempData, setTempData] = useState(profileData);

  // Données exemple pour les livres
  const announcements = [
    {
      id: 1,
      title: "Guantanamo Diary",
      author: "Mohamedou Ould Slahi",
      image: guantanamoImg,
    },
    {
      id: 2,
      title: "A Civil Action",
      author: "Jonathan Herr",
      image: civilActionImg,
    },
    {
      id: 3,
      title: "To kill a Mockingbird",
      author: "Harper Lee",
      image: mockingbirdImg,
    },
    {
      id: 4,
      title: "My Life in Court",
      author: "Louis Nizer",
      image: lifeInCourtImg,
    },
    {
      id: 5,
      title: "The Brethren",
      author: "Bob Woodward & Scott Armstrong",
      image: brethrenImg,
    },
  ];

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Section Profil */}
      <div className="bg-white p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 cursor-default">My Profile</h2>

          <div className="flex items-start justify-between">
            {/* Infos Utilisateur */}
            <div className="flex items-start gap-6">
              {/* Avatar */}
              {isEditingProfile ? (
                <div className="relative">
                  <label className="w-32 h-32 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center cursor-pointer overflow-hidden group">
                    {tempData.avatar ? (
                      <img
                        src={tempData.avatar}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : profileData.avatar ? (
                      <img
                        src={profileData.avatar}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-500">Upload</span>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {profileData.avatar ? (
                    <img
                      src={profileData.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-500">No image</span>
                  )}
                </div>
              )}

              {/* Détails */}
              {isEditingProfile ? (
                <div className="pt-2 flex-1">
                  <div className="text-2xl font-bold mb-3 cursor-default">
                    {profileData.name}
                  </div>
                  <textarea
                    value={tempData.bio}
                    onChange={(e) =>
                      setTempData({ ...tempData, bio: e.target.value })
                    }
                    className="text-gray-600 text-sm w-full p-2 outline-none border border-gray-300 rounded resize-none"
                    placeholder="Write your bio"
                    rows="3"
                  />
                </div>
              ) : (
                <div className="pt-2">
                  <h3 className="text-2xl font-bold mb-1 cursor-default">
                    {profileData.name}
                  </h3>
                  <p className="text-gray-600 text-sm cursor-default">
                    {profileData.bio}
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
                    className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition flex-1 cursor-pointer"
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
      <div className="bg-white p-8">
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
            {announcements.map((book) => (
              <div key={book.id} className="text-center">
                <div className="bg-gray-200 rounded-lg overflow-hidden mb-3 aspect-auto h-64">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-semibold text-sm mb-1 line-clamp-2 cursor-default">
                  {book.title}
                </h4>
                <p className="text-gray-600 text-xs cursor-default">
                  By {book.author}
                </p>
              </div>
            ))}

            {/* Bouton Add Announcement */}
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
