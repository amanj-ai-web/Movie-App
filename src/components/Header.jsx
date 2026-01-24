import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilm } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-red-900 to-black text-white shadow-2xl">
      <div className="max-w-6xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-3 sm:gap-0">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faFilm}
              className="text-3xl sm:text-4xl"
            />
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-4xl font-black leading-tight">
                MovieFlix
              </h1>
              <p className="text-xs sm:text-sm text-red-200">
                Discover. Search. Explore.
              </p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
