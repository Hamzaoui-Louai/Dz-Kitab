import React, { useState } from "react";
import cover from "../../assets/book.png";
import { usePurchaseRequest } from "../../hooks/usePurchaseRequest";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useAnnouncementDetails } from "../../hooks/useAnnouncements";

const BookDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const { announcementId } = useParams();
  const purchaseMutation = usePurchaseRequest();
  const { data, isLoading, isError } = useAnnouncementDetails(announcementId);

  const announcementDetails = data?.announcementDetails;
  const announcementPictures = data?.announcementPictures;
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handlePurchaseSubmit = (e) => {
    e.preventDefault();
    purchaseMutation.mutate(
      {
        announcementId,
        senderEmail: email,
        senderPhoneNumber: phone,
        requestMessage: message,
      },
      {
        onSuccess: () => {
          setEmail("");
          setPhone("");
          setMessage("");
          closeModal();
        },
      },
    );
  };
  if (isLoading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (isError) {
    return (
      <div className="p-10 text-center text-red-500">
        Failed to load announcement
      </div>
    );
  }

  return (
    <div className="min-h-screen mx-20 px-6 py-8">
      <p className="text-sm text-blue-500 mb-6">
        <Link to="/announcements">Books</Link> / Novels /{" "}
        <span className="text-gray-700">Guantanamo Diary</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <img
          src={announcementDetails?.coverPictureLink || cover}
          alt={announcementDetails?.title}
          className="rounded-xl shadow-xl w-52"
        />

        <div className="md:col-span-2">
          <div className="flex justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                {announcementDetails?.title}
              </h1>

              <p className="text-gray-600 mb-4">
                By {announcementDetails?.author}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
                <p className="text-xl font-bold">
                  {announcementDetails?.price} DA
                </p>
              </div>
              <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
                <p className="text-xl font-bold">
                  {announcementDetails?.state} / 10
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {announcementDetails?.description}
          </p>

          <p className="text-sm text-gray-700 leading-relaxed">
            Guantánamo Diary is the powerful firsthand memoir of Mohamedou Ould
            Slahi, a Mauritanian man who was imprisoned for years in the U.S.
            detention center at Guantánamo Bay without charge. Written secretly
            from his cell, the book reveals in raw, honest detail the
            psychological and physical torture he endured, the isolation, and
            his struggle to hold onto hope and dignity. Despite the brutality he
            faced, Slahi’s voice remains surprisingly human, reflective, and
            even compassionate, offering not only a testimony of injustice but
            also a deep exploration of resilience and the will to survive.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-42 m-20">
        <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
          <p className="text-xl font-bold">{announcementDetails?.language}</p>
        </div>

        <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
          <p className="text-sm">Publisher</p>
          <p className="text-xl font-bold">2015</p>
        </div>

        <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
          <p className="text-xl font-bold">
            {announcementDetails?.publishDate?.slice(0, 10)}
          </p>
        </div>
      </div>
      <h2 className="m-20 mb-4 font-bold text-lg">More photos of the Book</h2>

      {announcementPictures?.map((pic, i) => (
        <div key={i} className="rounded-xl overflow-hidden">
          <img src={pic} alt="Book" className="w-64 h-64 object-cover" />
        </div>
      ))}

      <div className="mx-40 my-20 rounded-xl p-6 items-start gap-4">
        <h2 className="text-3xl font-bold mb-1">Seller Details</h2>
        <div className="flex justify-between">
          <div className="flex">
            <img src={cover} alt="Seller" className="w-30 h-30 rounded-full" />
            <div>
              <p className="font-semibold">Theresa Duncan</p>
              <p className="text-sm text-gray-500">Lawyer</p>
            </div>
          </div>
          <Link
            to="/profile"
            className="bg-[#67A3F3] text-white px-4 py-2 h-12 rounded-lg text-sm"
          >
            View Profile
          </Link>
        </div>
        <div className="bg-blue-400 m-20 text-white p-4 rounded-xl mt-4 font-bold">
          salam 3likm khawti lyoum jbtlkm ktab ta3 ould slahi client ta3i l
          essentiel l ktab raho a l’etat 9/10 khtrakch fat 3la elite team
          (Mb3othin mn CIA) 9rawh w barraw chi 7wayj ma lazmch nass y9rawhom
          appart ca ktab 9ima chbab ana estmt3t w ana n9ra fih 9bl ma nro7 ll
          court anyways li 3jbo w 7ab ychri ykhlili message fih num tel +
          d’autres contacts wnchallah nthala fih
        </div>
        <div className="flex justify-center gap-6 mx-20">
          <button className="bg-red-200 px-6 w-full py-2 rounded-lg">
            Go back
          </button>
          <button
            onClick={openModal}
            className="bg-green-400 w-full text-white px-6 py-2 rounded-lg"
          >
            Purchase
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#DAE5F4] rounded-xl p-8 w-full max-w-md relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4">Purchase Details</h2>
            <form
              className="flex flex-col gap-4"
              onSubmit={handlePurchaseSubmit}
            >
              <input
                type="email"
                placeholder="Your Email"
                className="border bg-white border-gray-300 rounded-lg p-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="border bg-white border-gray-300 rounded-lg p-2"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <textarea
                placeholder="Message"
                className="border bg-white border-gray-300 rounded-lg p-2"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-[#3B61EB] text-white px-4 py-2 rounded-lg mt-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={purchaseMutation.isLoading}
                  className="bg-white text-[#3B61EB] px-4 py-2 rounded-lg mt-2"
                >
                  Send
                  {purchaseMutation.isLoading ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetails;
