import React, { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useLocation } from "react-router-dom";

const Loading = () => {
  const { navigate } = useAppContext();
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const nextURL = query.get("next");

  useEffect(() => {
    if (nextURL) {
      const timer = setTimeout(() => {
        navigate(`/${nextURL}`);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [nextURL, navigate]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-gray-300">
      <div className="relative">
        <div className="animate-spin rounded-full h-24 w-24 border-4 border-gray-700 border-t-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]"></div>
        <span className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">
          Loading...
        </span>
      </div>
    </div>
  );
};

export default Loading;
