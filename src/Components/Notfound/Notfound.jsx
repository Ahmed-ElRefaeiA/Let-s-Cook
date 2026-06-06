import React from "react";
import styles from "./Notfound.module.css";
import { Link } from 'react-router-dom';
Link
export default function Notfound() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
            <div>
              <div className="max-w-prose md:max-w-none">
                <p className="text-5xl font-semibold text-gray-900 ">
                  Page Not Found.
                </p>

                <p className="mt-4 text-gray-700">
                  Looks like you’re lost! The page you’re trying to reach isn’t
                  here anymore.
                </p>

            <div className="md:flex md:items-center md:gap-12 mt-8">
              <Link className="block text-indigo-600 dark:text-indigo-600 text-3xl font-bold" to="../">
                <span className="sr-only">Home</span>
                <p>Let's Back </p>
              </Link>
            </div>  
                        </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className="rounded"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
