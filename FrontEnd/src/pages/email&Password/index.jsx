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

const EmailAndPassword = () => {
  return (
    <div className="min-h-screen bg-[#F5F7FB] px-10 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-2xl font-semibold mt-2">Email & Password</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-8">
        <SideBar />

        <section className="flex-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Email Address</h2>
              <p className="text-sm text-gray-500 mt-1">
                Your primary email for account access
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Current Email</p>
                  <input
                    type="text"
                    placeholder=""
                    className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition"
                  />
                </div>
                <button className="text-gray-500 font-medium border p-2 border-gray-300   rounded-lg  hover:text-blue-700">
                  Change
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Password</h2>
              <p className="text-sm text-gray-500 mt-1">
                Manage your account password
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium block mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter current Password"
                    className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium block mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter new Password"
                      className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Confirm new Password"
                      className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                  Update
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition">
                  Clear
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EmailAndPassword;
