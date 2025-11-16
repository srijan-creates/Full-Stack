const PageNotFound = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-center p-6 bg-white rounded-lg shadow-xl w-full sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Page Not Found</h2>
        <p className="text-lg text-gray-500 mb-4">Oops! The page you're looking for doesn't exist or has been moved.</p>
        <a
          href="/"
          className="text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded-full text-lg font-medium transition duration-300"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
};

export default PageNotFound;
