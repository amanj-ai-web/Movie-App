import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilm } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-red-900 to-black text-white shadow-2xl">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FontAwesomeIcon icon={faFilm} className="text-4xl" />
            <div>
              <h1 className="text-4xl font-black">MovieFlix</h1>
              <p className="text-sm text-red-200">Discover. Search. Explore.</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
