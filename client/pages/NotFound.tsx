import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="text-center space-y-6">
        <div className="relative">
          <h1 className="text-6xl font-light text-slate-800 tracking-wide">
            404
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl -z-10 rounded-full"></div>
        </div>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
        
        <p className="text-slate-600 text-lg font-light">
          This page doesn't exist
        </p>
        
        <Link 
          to="/" 
          className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-medium rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200"
        >
          Return home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
