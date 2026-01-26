import React from "react";
import announce from "../../assets/announce.png";
import { Link } from "react-router-dom";
import { useAllAnnouncements } from "../../hooks/useAnnouncements";
import cover from "../../assets/yes.jpeg";

const Discover = () => (
  <section className="relative w-full overflow-hidden ">
    <img
      src={announce}
      alt="Announcement"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="px-20 py-8 relative z-10 h-full flex items-center">
      <div className=" text-white">
        <h1 className="text-xl md:text-3xl font-bold leading-tight">
          Discover Your Next Great Read
        </h1>
        <p className="mt-4 max-w-xl text-sm md:text-base text-gray-200">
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
    <aside className="rounded-2xl shadow-sm p-5 h-fit">
      <h3 className="text-lg font-semibold mb-4">Filter Options</h3>
      <div className="mb-4">
        <button
          onClick={() => setOpenCategory(!openCategory)}
          className="w-full flex items-center justify-between font-medium text-gray-700"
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
          className="w-full flex items-center justify-between font-medium text-gray-700"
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
          className="w-full flex items-center justify-between font-medium text-gray-700"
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
    <div className="relative rounded-xl shadow-2xl hover:shadow-md overflow-hidden group">
      <img
        src={book.title === "Les miserables" ? cover : book.coverPictureLink}
        alt={book.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <Link
          to={`/bookdetails/${book.id}`}
          className="text-white text-sm font-semibold tracking-wide"
        >
          See details
        </Link>
      </div>
    </div>
    <h3 className="mt-3 font-semibold text-sm truncate">{book.title}</h3>
    <p className="text-xs">{book.author}</p>
    <p className="mt-1 text-sm font-medium">{book.price} DA</p>
  </div>
);

const Pagination = () => (
  <div className="mt-10 flex justify-center items-center gap-3">
    <button className="text-gray-400 hover:text-blue-600">&lt;</button>
    <button className="w-9 h-9 rounded-full bg-blue-600 text-white font-medium">
      1
    </button>
    <button className="w-9 h-9 rounded-full bg-gray-200 text-gray-700 hover:bg-blue-100">
      2
    </button>
    <button className="text-gray-400 hover:text-blue-600">&gt;</button>
  </div>
);

const Announcements = () => {
  // Fetch announcements using your hook
  const { data: books, isLoading, isError } = useAllAnnouncements();
  console.log(books);
  if (isLoading)
    return <p className="text-center mt-10">Loading announcements...</p>;

  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load announcements.
      </p>
    );

  if (!books?.length)
    return <p className="text-center mt-10">No announcements found.</p>;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Discover />

      <div className="max-w-7xl mx-auto px-4 mt-6 text-sm text-gray-500">
        <span className="text-blue-600">Home</span> / Books / Novels
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <Filters />

        <main className="md:col-span-3">
          <h2 className="text-4xl font-semibold mb-6">Novels</h2>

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
