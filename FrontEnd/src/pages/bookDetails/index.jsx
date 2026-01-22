import React from "react";
import cover from "../../assets/book.png";
const BookDetails = () => {
  return (
    <div className=" min-h-screen mx-20  px-6 py-8">
      <p className="text-sm text-blue-500 mb-6">
        Home / Books / Novels /{" "}
        <span className="text-gray-700">Guantanamo Diary</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <img
          src={cover}
          alt="Guantanamo Diary"
          className="rounded-xl shadow-xl  w-52"
        />

        <div className="md:col-span-2">
          <div className="flex justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">Guantanamo diary</h1>
              <p className="text-gray-600 mb-4">By Mohamedou Ould Slahi</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
                <p className="text-sm">Price</p>
                <p className="text-xl font-bold">950 DA</p>
              </div>
              <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
                <p className="text-sm">State</p>
                <p className="text-xl font-bold">8 / 10</p>
              </div>
            </div>
          </div>
          <h2 className="font-semibold mb-2">Description</h2>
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
          <p className="text-sm">Language</p>
          <p className="text-xl font-bold">English</p>
        </div>

        <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
          <p className="text-sm">Publisher</p>
          <p className="text-xl font-bold">2015</p>
        </div>

        <div className="bg-[#67A3F3] text-white rounded-xl p-4 text-center shadow">
          <p className="text-sm">Date</p>
          <p className="text-xl font-bold">2015</p>
        </div>
      </div>
      <h2 className="m-20 mb-4 font-bold text-lg">More photos of the Book</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-20 mx-20">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl overflow-hidden ">
            <img src={cover} alt="Book" className="w-64 h-64 object-cover" />
          </div>
        ))}
      </div>

      <div className="mx-40 my-20 rounded-xl  p-6  items-start gap-4">
        <h2 className="text-3xl font-bold mb-1">Seller Details</h2>
        <div className="flex justify-between">
          <div className="flex">
            <img src={cover} alt="Seller" className="w-30 h-30 rounded-full" />
            <div>
              <p className="font-semibold">Theresa Duncan</p>
              <p className="text-sm text-gray-500">Lawyer</p>
            </div>
          </div>
          <button className="bg-[#67A3F3] text-white px-4 py-2 h-12 rounded-lg text-sm">
            View Profile
          </button>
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
          <button className="bg-green-400 w-full text-white px-6 py-2 rounded-lg">
            Purchase
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
