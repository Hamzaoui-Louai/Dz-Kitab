import SideBar from "../../components/sidebar";
const Confidentiality = () => {
  return (
    <div className="min-h-screen bg-[#F5F7FB] px-10 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-2xl font-semibold mt-2">Confidentiality</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-8">
        <SideBar />
        <section className="flex-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-8">
              <h2 className="text-lg font-semibold">Profile Visibility</h2>
              <p className="text-sm text-gray-500 mt-1">
                Control who can see your profile
              </p>
            </div>

            <div className="space-y-1 mb-4">
              <p className="text-sm font-medium text-gray-700">
                Profile Visibility Level
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  id="public"
                  name="visibility"
                  className="w-5 h-5 text-blue-600"
                  defaultChecked
                />
                <label htmlFor="public" className="flex-1 cursor-pointer">
                  <div className="font-medium">Public</div>
                  <div className="text-sm text-gray-500">
                    Everyone can see your profile
                  </div>
                </label>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  id="friends"
                  name="visibility"
                  className="w-5 h-5 text-blue-600"
                />
                <label htmlFor="friends" className="flex-1 cursor-pointer">
                  <div className="font-medium">Friends Only</div>
                  <div className="text-sm text-gray-500">
                    Only friends can see your profile
                  </div>
                </label>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  id="private"
                  name="visibility"
                  className="w-5 h-5 text-blue-600"
                />
                <label htmlFor="private" className="flex-1 cursor-pointer">
                  <div className="font-medium">Private</div>
                  <div className="text-sm text-gray-500">
                    Only you can see your profile
                  </div>
                </label>
              </div>
            </div>

            <div className="border-t border-gray-200 my-8"></div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold">Personal Information</h2>
              <p className="text-sm text-gray-500 mt-1">
                Control visibility of your personal details
              </p>
            </div>

            <div className="space-y-1 mb-6">
              <p className="text-sm font-medium text-gray-700">
                Show Email Address
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50">
                <div>
                  <div className="font-medium">Show Email Address</div>
                  <div className="text-sm text-gray-500">
                    Choose who can see your email address
                  </div>
                </div>
                <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500">
                  <option>Public</option>
                  <option>Friends Only</option>
                  <option>Private</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-8 mt-8 border-t border-gray-200">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                Save Changes
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition">
                Cancel
              </button>
            </div>
          </div>
        </section>
      </div>

     
    </div>
  );
};

export default Confidentiality;
