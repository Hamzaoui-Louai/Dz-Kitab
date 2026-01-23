import { useState } from "react";
import guantanamoImg from "../../assets/Rectangle 4212.png";

const Review = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      userId: "user",
      avatar: null,
      requestDate: "Aug,20 2020",
      status: "Approved",
      aboutBuyer: "student",
      message: "I liked the story of this book",
      contact: "+213******* / example@email.com",
    },
    {
      id: 2,
      userId: "user",
      avatar: null,
      requestDate: "Aug,20 2020",
      status: "Pending",
      aboutBuyer: "student",
      message: "I liked the story of this book",
      contact: "+213******* / example@email.com",
    },
    {
      id: 3,
      userId: "user",
      avatar: null,
      requestDate: "Aug,20 2020",
      status: "Rejected",
      aboutBuyer: "student",
      message: "I liked the story of this book",
      contact: "+213******* / example@email.com",
    },
  ]);

  const handleApprove = (id) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: "Approved" } : req
      )
    );
  };

  const handleReject = (id) => {
    setRequests(
      requests.map((req) =>
        req.id === id ? { ...req, status: "Rejected" } : req
      )
    );
  };

  const handleDelete = (id) => {
    setRequests(requests.filter((req) => req.id !== id));
  };

  const totalRequests = requests.length;
  const pendingRequests = requests.filter((req) => req.status === "Pending").length;
  const approvedRequests = requests.filter((req) => req.status === "Approved").length;
  const rejectedRequests = requests.filter((req) => req.status === "Rejected").length;

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-500";
      case "Rejected":
        return "bg-red-500";
      case "Pending":
        return "bg-gray-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Review Section */}
      <div className="bg-white p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 cursor-default">Review my Announcement</h2>

          {/* Announcement Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-md">
            <div className="flex gap-6">
              {/* Book Image */}
              <div className="w-32 h-48 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={guantanamoImg}
                  alt="Book Cover"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Book Details */}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-gray-600 text-sm mb-1 cursor-default">Reliance</p>
                    <h3 className="text-2xl font-bold mb-2 cursor-default">Guantanamo diary</h3>
                    <p className="text-gray-700 text-sm mb-3 cursor-default">By Mohamedou Ould Slahi</p>
                  </div>
                  <button className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-2 px-6 rounded-lg transition cursor-pointer">
                    Edit
                  </button>
                </div>

                <p className="text-gray-700 text-sm mb-4 cursor-default">
                  Guantanamo Diary is the powerful firsthand memoir of Mohamedou Ould Slahi, a
                  Mauritanian man who was imprisoned for years in the notorious U.S. military
                  detention center. Culled directly from the unedited manuscript smuggled out in
                  secrecy from his cell, the book reveals in raw, honest detail the psychological
                  and physical torture he endured, his isolation, and his struggle to hold onto hope
                  and dignity. Despite the brutality he faced, Slahi's voice remains surprisingly
                  human, reflective, and deeply moving. This is not just a powerful critique of
                  interrogation tactics, but also a deep exploration of resilience and the will to
                  survive.
                </p>

                <div className="flex gap-8">
                  <div>
                    <p className="text-gray-600 text-sm cursor-default">Price</p>
                    <p className="text-xl font-bold cursor-default">950 DA</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm cursor-default">State</p>
                    <p className="text-xl font-bold cursor-default">8/10</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Purchase Requests Stats */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-md">
            <h3 className="text-xl font-bold mb-6 cursor-default">Purchase Requests</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm cursor-default">Total Requests</p>
                <p className="text-3xl font-bold cursor-default">{totalRequests}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm cursor-default">Pending</p>
                <p className="text-3xl font-bold cursor-default">{pendingRequests}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm cursor-default">Approved</p>
                <p className="text-3xl font-bold cursor-default">{approvedRequests}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm cursor-default">Rejected</p>
                <p className="text-3xl font-bold cursor-default">{rejectedRequests}</p>
              </div>
            </div>
          </div>

          {/* Purchase Requests List */}
          <div className="space-y-6">
            {requests.map((request) => (
              <div key={request.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
                {/* Header with User Info and Status */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
                      {request.avatar ? (
                        <img
                          src={request.avatar}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-500">No image</span>
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold cursor-default">{request.userId}</h4>
                      <p className="text-gray-600 text-sm cursor-default">Requested {request.requestDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`${getStatusColor(
                        request.status
                      )} text-white font-bold py-1 px-4 rounded text-sm`}
                    >
                      {request.status}
                    </span>
                    <button className="bg-[#3B61EB] hover:bg-[#2a4bb3] text-white font-bold py-1 px-4 rounded transition cursor-pointer text-sm">
                      view Profile
                    </button>
                  </div>
                </div>

                {/* Request Details */}
                <div className="bg-gray-100 p-4 rounded-lg mb-4">
                  <div className="mb-3">
                    <p className="text-gray-600 text-sm cursor-default">About Buyer</p>
                    <p className="text-gray-800 cursor-default">{request.aboutBuyer}</p>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-600 text-sm cursor-default">Message</p>
                    <p className="text-gray-800 cursor-default">{request.message}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm cursor-default">Contact</p>
                    <p className="text-gray-800 cursor-default">{request.contact}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {request.status === "Pending" ? (
                    <>
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition cursor-pointer"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleDelete(request.id)}
                      className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 rounded-lg transition cursor-pointer"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
