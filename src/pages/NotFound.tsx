import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col justify-center overflow-hidden bg-neel text-white">
      <main className="container grid items-center gap-10 py-14 lg:grid-cols-2">
        <div>
          <h1 className="poster text-7xl md:text-9xl">This plate is empty</h1>
          <p className="mt-5 text-xl">We couldn't find the page you were looking for.</p>
          <a href="/" className="btn btn-white mt-8">Go to the menu</a>
        </div>
        <img src="/images/dishes/moong-dal-kachori.webp" alt="" className="plate w-full" />
      </main>
    </div>
  );
};

export default NotFound;
