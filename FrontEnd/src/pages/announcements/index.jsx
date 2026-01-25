import React from "react";
import announce from "../../assets/announce.png";
import { Link } from "react-router-dom";
import { useAllAnnouncements } from "../../hooks/useAnnouncements";
import { useAnnouncementsStore } from "../../stores/useAnnouncementsStore";
import cover from "../../assets/book.png";
const Discover = () => (
  <section className="relative w-full overflow-hidden ">
    <img
      src={announce}
      alt="Announcement"
      className="absolute inset-0 object-cover w-full h-full"
    />
    <div className="relative z-10 flex items-center h-full px-20 py-8">
      <div className="text-white ">
        <h1 className="text-xl font-bold leading-tight md:text-3xl">
          Discover Your Next Great Read
        </h1>
        <p className="max-w-xl mt-4 text-sm text-gray-200 md:text-base">
          Explore thousands of carefully curated books across all genres. From
          timeless classics to contemporary bestsellers, find your inspiration.
        </p>
      </div>
    </div>
  </section>
);

const Filters = () => {
  const [openCategory, setOpenCategory] = React.useState(true);
  const [openBest, setOpenBest] = React.useState(false);
  const [openHistory, setOpenHistory] = React.useState(false);

  return (
    <aside className="p-5 shadow-sm rounded-2xl h-fit">
      <h3 className="mb-4 text-lg font-semibold">Filter Options</h3>
      <div className="mb-4">
        <button
          onClick={() => setOpenCategory(!openCategory)}
          className="flex items-center justify-between w-full font-medium text-gray-700"
        >
          Category
          <span
            className={`transform transition ${openCategory ? "rotate-180" : ""}`}
          >
            ⌄
          </span>
        </button>
        {openCategory && (
          <ul className="mt-3 space-y-1 text-sm">
            {[
              "Novels",
              "Politics",
              "Scientific",
              "Philosophy",
              "Literature",
              "Physics",
              "Children",
              "Religious",
            ].map((item) => (
              <li
                key={item}
                className={`cursor-pointer ${item === "Novels" ? "text-blue-600 font-medium" : "text-gray-500 hover:text-blue-600"}`}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mb-4">
        <button
          onClick={() => setOpenBest(!openBest)}
          className="flex items-center justify-between w-full font-medium text-gray-700"
        >
          Best Sellers
          <span
            className={`transform transition ${openBest ? "rotate-180" : ""}`}
          >
            ⌄
          </span>
        </button>
        {openBest && (
          <p className="mt-3 text-sm text-gray-500">
            Top selling books this week
          </p>
        )}
      </div>
      <div>
        <button
          onClick={() => setOpenHistory(!openHistory)}
          className="flex items-center justify-between w-full font-medium text-gray-700"
        >
          History
          <span
            className={`transform transition ${openHistory ? "rotate-180" : ""}`}
          >
            ⌄
          </span>
        </button>
        {openHistory && (
          <p className="mt-3 text-sm text-gray-500">
            Previously viewed categories
          </p>
        )}
      </div>
    </aside>
  );
};

const BookCard = ({ book }) => (
  <div className="text-center">
    <div className="relative overflow-hidden shadow-2xl rounded-xl hover:shadow-md group">
      {
        (book.coverPictureLink)?
        <img
        src={book.coverPictureLink}
        alt={book.title}
        className="object-cover w-full h-full"
        />
        :
        <div className="w-full bg-gray-500 h-67 p-2.5 flex flex-row justify-center items-center">
          <h1 className="text-[16px] font-bold text-gray-900">
            this announcement doesn't provide a cover picture for the book
          </h1>
        </div>
      }
      <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-0 bg-black/60 group-hover:opacity-100">
        <Link
          to={`/bookdetails`}
          className="text-sm font-semibold tracking-wide text-white"
        >
          See details
        </Link>
      </div>
    </div>
    <h3 className="mt-3 text-sm font-semibold truncate">{book.title}</h3>
    <p className="text-xs">{book.author}</p>
    <p className="mt-1 text-sm font-medium">{book.price} DA</p>
  </div>
);

const Pagination = () => (
  <div className="flex items-center justify-center gap-3 mt-10">
    <button className="text-gray-400 hover:text-blue-600">&lt;</button>
    <button className="font-medium text-white bg-blue-600 rounded-full w-9 h-9">
      1
    </button>
    <button className="text-gray-700 bg-gray-200 rounded-full w-9 h-9 hover:bg-blue-100">
      2
    </button>
    <button className="text-gray-400 hover:text-blue-600">&gt;</button>
  </div>
);

const Announcements = () => {
  const search = useAnnouncementsStore((s) => s.search);

  // Fetch announcements using your hook
  const { data: books, isLoading, isError } = useAllAnnouncements(0,search);

  if (isLoading)
    return <p className="mt-10 text-center">Loading announcements...</p>;

  if (isError)
    return (
      <p className="mt-10 text-center text-red-500">
        Failed to load announcements.
      </p>
    );

  if (!books?.length)
    return <p className="mt-10 text-center">No announcements found.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Discover />

      <div className="px-4 mx-auto mt-6 text-sm text-gray-500 max-w-7xl">
        <span className="text-blue-600">Home</span> / Books / Novels
      </div>

      <div className="grid grid-cols-1 gap-8 px-4 py-8 mx-auto max-w-7xl md:grid-cols-4">
        <Filters />

        <main className="md:col-span-3">
          <h2 className="mb-6 text-4xl font-semibold">Novels</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-20 gap-y-10">
            {books.map((book) => (
              <BookCard
                key={book.id || book.title} // fallback to title if no id
                book={book}
              />
            ))}
          </div>

          <Pagination />
        </main>
      </div>
    </div>
  );
};
export default Announcements;
