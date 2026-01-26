import React, { useEffect, useState } from "react";
import { useAddAnnouncement , useGetBookByISBN } from "../../hooks/useAnnouncements";

const AddAnnouncement = () => {
  const [bookISBN, setBookISBN] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publisher, setPublisher] = useState("");
  const [language, setLanguage] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [description, setDescription] = useState("");
  const [sellerMessage, setSellerMessage] = useState("");
  const [state, setState] = useState(1); // book condition
  const [price, setPrice] = useState("");
  const [cover, setCover] = useState(null);
  const [coverPictureLink, setCoverPictureLink] = useState('')
  const [coverPreview, setCoverPreview] = useState(null);
  const [additionalPhotos, setAdditionalPhotos] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const { mutate: addAnnouncement, isLoading } = useAddAnnouncement();

  const { data, isLoading: bookInfoIsLoading, isError: bookInfoIsError } = useGetBookByISBN(bookISBN);

  useEffect(()=>{
    if(data)
    {
      setTitle(data?.book?.title);
      setAuthor(data?.book?.author);
      setPublisher(data?.book?.publisher)
      setLanguage(data?.book?.language)
      setPublishDate(data?.book?.title)
      setCoverPictureLink(data?.book?.coverPictureLink)
    }
  },[data])

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCover(file); // actual file for submission
    const reader = new FileReader();
    reader.onloadend = () => setCoverPreview(reader.result); // preview
    reader.readAsDataURL(file);
  };

  const handleAdditionalPhotos = (files) => {
    if (!files || files.length === 0) return;
    setAdditionalPhotos((cur) => [...cur, ...files]); // store files
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookISBN || !title || !author || !price || !cover) {
      alert("Please fill in all required fields and upload cover image.");
      return;
    }
    const formData = new FormData();
    formData.append("announcementPictures", cover); // cover
    additionalPhotos.forEach((photo) =>
      formData.append("announcementPictures", photo),
    );
    const announcementData = {
      bookISBN,
      title,
      author,
      publisher,
      language,
      publishDate,
      description,
      sellerMessage,
      state,
      price,
      pictures: [cover, ...additionalPhotos],
    };

    console.log(announcementData);
    console.log(typeof price);
    console.log(typeof state);

    addAnnouncement(announcementData);
  };

  const handleCancel = () => {
    setBookISBN("");
    setTitle("");
    setAuthor("");
    setPublisher("");
    setLanguage("");
    setPublishDate("");
    setDescription("");
    setSellerMessage("");
    setCover(null);
    setCoverPreview(null);
    setAdditionalPhotos([]);
    setState(1);
    setPrice("");
  };

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="max-w-4xl px-4 mx-auto">
        <h1 className="mb-6 text-3xl font-bold text-center">
          Add Book Announcement
        </h1>
        <p className="mb-8 text-center text-gray-600">
          Share your used book with our community of readers
        </p>

        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Book Information */}
          <section className="p-6 bg-white rounded-lg shadow">
            <h2 className="mb-1 text-xl font-semibold">Book Information</h2>
            <p className="mb-4 text-sm text-gray-500">
              Basic details about the book you're selling
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="col-span-1 md:col-span-2">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  ISBN *
                </label>
                <input
                  className="w-full p-3 border rounded-lg"
                  value={bookISBN}
                  onChange={(e) => setBookISBN(e.target.value)}
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Book name *
                </label>
                <input
                  className="w-full p-3 border rounded-lg"
                  value={title}
                  placeholder={(bookInfoIsLoading)?"loading book name":(bookInfoIsError)?"an error happend trying to get the book name":""}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Author *
                </label>
                <input
                  className="w-full p-3 border rounded-lg"
                  value={author}
                  placeholder={(bookInfoIsLoading)?"loading book author":(bookInfoIsError)?"an error happend trying to get the book author":""}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Publisher name
                </label>
                <input
                  className="w-full p-3 border rounded-lg"
                  value={publisher}
                  placeholder={(bookInfoIsLoading)?"loading book publisher":(bookInfoIsError)?"an error happend trying to get the book publisher":""}
                  onChange={(e) => setPublisher(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Language
                </label>
                <select
                  className="w-full p-3 bg-white border rounded-lg"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="">Choose a Language</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Spanish</option>
                  <option value="it">Italian</option>
                  <option value="ar">Arabic</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Publication date
                </label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg"
                  value={publishDate}
                  placeholder={(bookInfoIsLoading)?"loading book publish date":(bookInfoIsError)?"an error happend trying to get the book publish date":""}
                  onChange={(e) => setPublishDate(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Price *
                </label>
                <input
                  type="number"
                  className="w-full p-3 border rounded-lg"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Book Cover */}
          <section className="p-6 bg-white rounded-lg shadow">
            <h2 className="mb-1 text-xl font-semibold">Book Cover *</h2>
            <p className="mb-4 text-sm text-gray-500">
              Upload a clear image of your book cover
            </p>

            <div className="flex items-center">
              <label className="w-40 h-56 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer border overflow-hidden group hover:border-[#3B61EB] hover:text-[#3B61EB] transition">
                {coverPreview ? (
                  <img
                    src={coverPreview}
                    alt="cover"
                    className="object-cover w-full h-full rounded-lg"
                  />
                ) : 
                  coverPictureLink ?
                  <img
                    src={coverPictureLink}
                    alt="cover"
                    className="object-cover w-full h-full rounded-lg"
                  />
                  :
                (
                  <div className="text-gray-400 group-hover:text-[#3B61EB]">
                    Upload cover
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  name="announcementPictures"
                  onChange={handleCoverChange}
                  className="hidden"
                />
              </label>
            </div>
          </section>

          {/* Description */}
          <section className="p-6 bg-white rounded-lg shadow">
            <h2 className="mb-1 text-xl font-semibold">Description</h2>
            <p className="mb-4 text-sm text-gray-500">
              Tell buyers about the book's condition and contents
            </p>

            <div className="space-y-4">
              <textarea
                className="w-full p-3 border rounded-lg h-28"
                placeholder="Describe the book condition, any highlights or special notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>

              <label className="block text-sm font-medium text-gray-700">
                Personal Message to Buyers
              </label>
              <textarea
                className="w-full h-24 p-3 border rounded-lg"
                placeholder="Add a personal message for potential buyers..."
                value={sellerMessage}
                onChange={(e) => setSellerMessage(e.target.value)}
              ></textarea>
            </div>
          </section>

          {/* Additional Photos */}
          <section className="p-6 bg-white rounded-lg shadow">
            <h2 className="mb-1 text-xl font-semibold">Additional Photos</h2>
            <p className="mb-4 text-sm text-gray-500">
              Upload more photos to showcase the book from different angles
            </p>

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
                const files = Array.from(e.dataTransfer.files).filter((f) =>
                  f.type.startsWith("image/"),
                );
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
                  const files = Array.from(e.target.files || []).filter((f) =>
                    f.type.startsWith("image/"),
                  );
                  handleAdditionalPhotos(files);
                  e.target.value = null;
                }}
                className="hidden"
              />

              {additionalPhotos.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {additionalPhotos.map((p, i) => (
                    <div key={i} className="relative">
                      <img
                        src={URL.createObjectURL(p)}
                        alt={`photo-${i}`}
                        className="object-cover w-full h-24 rounded"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAdditionalPhotos((cur) =>
                            cur.filter((_, idx) => idx !== i),
                          );
                        }}
                        className="absolute p-1 bg-white rounded-full shadow cursor-pointer -top-2 -right-2"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12">
                  <div className="text-3xl mb-2 group-hover:text-[#3B61EB]">
                    +
                  </div>
                  <div className="font-semibold group-hover:text-[#3B61EB]">
                    Add more photos
                  </div>
                  <div className="mt-1 text-sm">
                    Click to upload or drag and drop
                  </div>
                </div>
              )}
            </label>
          </section>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 rounded-full bg-white border shadow text-[#3B61EB] hover:bg-gray-100 hover:shadow-lg transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 rounded-full bg-[#3B61EB] text-white hover:bg-[#2a4bb3] hover:shadow-lg transition cursor-pointer"
            >
              {isLoading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAnnouncement;
