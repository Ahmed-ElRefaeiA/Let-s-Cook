import React from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-around">
            <div className="md:flex md:items-center md:gap-12">
              <Link className="block text-indigo-600 dark:text-indigo-600 text-3xl font-bold" to="">
                <span className="sr-only">Home</span>
                <p>Let's Cook </p>
              </Link>
            </div>

            <div className=" flex justify-end ">
              <nav aria-label="Global">
                <ul className="flex items-center gap-6 text-sm">
                  <li>
                    <Link
                      className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75 text-lg font-sans"
                      to="gallery"
                    >
                      Gallery
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75 text-lg font-sans"
                      to="about"
                    >
                      About
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75 text-lg font-sans"
                      to="contact"
                    >
                      Contact
                    </Link>
                  </li>

                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
