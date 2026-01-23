import { useState } from "react";
import SideBar from "../../components/sidebar";

const Security = () => {
  const [activeSessions] = useState([
    {
      id: 1,
      device: "Chrome on Windows",
      location: "Algiers, Algeria",
      lastActive: "2 minutes ago",
      isActive: true,
    },
    {
      id: 2,
      device: "Opera on MacBook",
      location: "Algiers, Algeria",
      lastActive: "1 hour ago",
      isActive: false,
    },
  ]);

  const [loginActivity] = useState([
    {
      id: 1,
      type: "Successful login – Chrome on Windows",
      time: "Today, 2:30 PM",
      status: "successful",
    },
    {
      id: 2,
      type: "Successful login – Chrome on Windows",
      time: "Today, 14:5 PM",
      status: "successful",
    },
    {
      id: 3,
      type: "Successful login – Chrome on Windows",
      time: "Yesterday, 10:15 AM",
      status: "successful",
    },
  ]);

  const handleSignOutAll = () => {
    if (window.confirm("Are you sure you want to sign out from all devices?")) {
      console.log("Signing out from all devices...");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-10 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-2xl font-semibold mt-2">Security</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-8">
        <SideBar />

        <section className="flex-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-8">
              <h2 className="text-lg font-semibold">Active Sessions</h2>
              <p className="text-sm text-gray-500 mt-1">
                Manage your active sessions across devices
              </p>
            </div>

            <div className="space-y-6">
              {activeSessions.map((session) => (
                <div
                  key={session.id}
                  className="border border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {session.device}
                      </h3>
                      <p className="text-gray-600 text-sm mb-1">
                        {session.location}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Last active: {session.lastActive}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      {session.isActive ? (
                        <>
                          <span className="inline-flex items-center gap-1 text-green-600 text-sm">
                            <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                            Active
                          </span>
                          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                            Sign out
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-500 text-sm">
                          Signed out
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-8">
              <h2 className="text-lg font-semibold">Recent Login Activity</h2>
              <p className="text-sm text-gray-500 mt-1">
                View your recent account login attempts
              </p>
            </div>

            <div className="space-y-4">
              {loginActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    <span className="font-medium">{activity.type}</span>
                  </div>
                  <span className="text-gray-600 text-sm">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                Sign Out from All Devices
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                This will sign you out from all devices except this one
              </p>
            </div>

            <button
              onClick={handleSignOutAll}
              className="w-full py-4 border-2 border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition"
            >
              Sign Out from All Other Devices
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Security;
