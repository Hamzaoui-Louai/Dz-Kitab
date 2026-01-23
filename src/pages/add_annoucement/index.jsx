import { useState } from "react";

const AddAnnouncement = () => {
  const [coverPreview, setCoverPreview] = useState(null);
  const [additionalPhotos, setAdditionalPhotos] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setCoverPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAdditionalPhotos = (files) => {
    if (!files || files.length === 0) return;
    const readers = files.map((file) => {
      return new Promise((resolve) => {
        const r = new FileReader();
        r.onloadend = () => resolve(r.result);
        r.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((results) => {
      setAdditionalPhotos((cur) => [...cur, ...results]);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-6">Add Book Announcement</h1>
        <p className="text-center text-gray-600 mb-8">Share your used book with our community of readers</p>

        <form className="space-y-8">
          {/* Book Information */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-1">Book Information</h2>
            <p className="text-gray-500 text-sm mb-4">Basic details about the book you're selling</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
                <input className="w-full border rounded-lg p-3" placeholder="" />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Book name</label>
                <input className="w-full border rounded-lg p-3" placeholder="" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                <input className="w-full border rounded-lg p-3" placeholder="" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Publisher name</label>
                <input className="w-full border rounded-lg p-3" placeholder="" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                <select className="w-full border rounded-lg p-3 bg-white">
                  <option value="">Choose a Language</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Spanish</option>
                  <option value="it">Italian</option>
                  <option value="ar">Arabic</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Publication date</label>
                <input type="date" className="w-full border rounded-lg p-3" />
              </div>
            </div>
          </section>

          {/* Book Cover */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-1">Book Cover</h2>
            <p className="text-gray-500 text-sm mb-4">Upload a clear image of your book cover</p>

            <div className="flex items-center">
              <label className="w-40 h-56 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border overflow-hidden group hover:border-[#3B61EB] hover:text-[#3B61EB] transition">
                {coverPreview ? (
                  <img src={coverPreview} alt="cover" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <div className="text-gray-400 group-hover:text-[#3B61EB]">Upload cover</div>
                )}
                <input type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
              </label>
            </div>
          </section>

          {/* Description */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-1">Description</h2>
            <p className="text-gray-500 text-sm mb-4">Tell buyers about the book's condition and contents</p>

            <div className="space-y-4">
              <textarea className="w-full border rounded-lg p-3 h-28" placeholder="Describe the book condition, any highlights or special notes..."></textarea>
              <label className="block text-sm font-medium text-gray-700">Personal Message to Buyers</label>
              <textarea className="w-full border rounded-lg p-3 h-24" placeholder="Add a personal message for potential buyers..."></textarea>
            </div>
          </section>

          {/* Additional Photos */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-1">Additional Photos</h2>
            <p className="text-gray-500 text-sm mb-4">Upload more photos to showcase the book from different angles</p>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
                handleAdditionalPhotos(files);
              }}
              className={`block cursor-pointer group ${
                isDragging ? "border-[#3B61EB]" : "border-gray-300"
              } border-2 border-dashed rounded-lg p-4 text-center text-gray-400 hover:border-[#3B61EB] hover:text-[#3B61EB] transition`}
            >
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
                  handleAdditionalPhotos(files);
                  e.target.value = null;
                }}
                className="hidden"
              />

              {additionalPhotos.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {additionalPhotos.map((p, i) => (
                    <div key={i} className="relative">
                      <img src={p} alt={`photo-${i}`} className="w-full h-24 object-cover rounded" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAdditionalPhotos((cur) => cur.filter((_, idx) => idx !== i));
                        }}
                        className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12">
                  <div className="text-3xl mb-2 group-hover:text-[#3B61EB]">+</div>
                  <div className="font-semibold group-hover:text-[#3B61EB]">Add more photos</div>
                  <div className="text-sm mt-1">Click to upload or drag and drop</div>
                </div>
              )}
            </label>
          </section>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="px-6 py-2 rounded-full bg-white border shadow text-[#3B61EB] hover:bg-gray-100 hover:shadow-lg transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#3B61EB] text-white hover:bg-[#2a4bb3] hover:shadow-lg transition cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAnnouncement;
