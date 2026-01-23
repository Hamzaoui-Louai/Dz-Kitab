import avatar from "../../assets/logo.png";
import SideBar from "../../components/sidebar";
const InputField = ({ label, type = "text", placeholder }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium mb-1">{label}</label>

    <input
      type={type}
      placeholder={placeholder}
      className="h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition"
    />

    <div className="h-4" />
  </div>
);

const PersonalInfo = () => {
  return (
    <div className="min-h-screen bg-[#F5F7FB] px-10 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-2xl font-semibold mt-2">Personal Information</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-8">
        <SideBar />
        <section className="flex-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 flex items-center gap-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="relative">
              <img
                src={avatar}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover"
              />
              <button className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow">
                ✎
              </button>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-1">Profile Picture</h2>
              <p className="text-gray-500 text-sm">
                Upload a new profile picture <br />
                JPG, PNG or GIF (max. 2MB)
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.1),0_0_28px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold">Personal Information</h2>
                <p className="text-sm text-gray-500">
                  Update your personal details
                </p>
              </div>

              <button className="border border-blue-600 text-blue-600 px-5 py-1.5 rounded-lg">
                Edit
              </button>
            </div>

            <div className="space-y-4">
              <InputField label="Full Name" placeholder="Your full name" />

              <div className="grid grid-cols-2 gap-6">
                <InputField label="Phone Number" placeholder="+213 ..." />
                <InputField label="Date of Birth" type="date" />
              </div>

              <InputField label="Address" placeholder="Your address" />

              <div className="grid grid-cols-2 gap-6">
                <InputField label="City" placeholder="City" />
                <InputField label="Country" placeholder="Country" />
              </div>

              <div className="flex gap-4 pt-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  Save Changes
                </button>
                <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PersonalInfo;
