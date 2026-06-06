import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <>
      <div className="about dark:bg-gray-900 ">
        <div className=" flex flex-col items-center justify-center p-4 min-h-screen w-full h-screen">
          <div className="about-header text-center">
            <p className="uppercase bg-indigo-600 w-fit m-auto p-3 rounded-2xl text-cyan-50 mb-4">about component</p>

    <span className="flex items-center w-64 justify-center m-auto">
  <span className="h-px flex-1 bg-gradient-to-r from-transparent bg-blue-200 dark:to-gray-600"></span>

  <span className="shrink-0 px-4 text-blue-50 "><i className="fa-regular fa-star"></i></span>

  <span className="h-px flex-1 bg-gradient-to-l from-transparent bg-blue-200 dark:to-gray-600"></span>
</span>


          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8 p-12">
            <div className="h-32 indent-2 text-blue-50"><p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p></div>
            <div className="h-32 indent-2 text-blue-50"><p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p></div>
          </div>
        </div>
      </div>
    </>
  );
}
