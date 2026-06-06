import React from "react";
import styles from "./Gallery.module.css";

export default function Gallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center justify-items-center items-center gap-8 min-h-screen bg-gray-100 p-8">
      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>

        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 bg-opacity-50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-70 transition-all duration-500 ease-in-out z-20">
          <p className="text-2xl font-bold text-white drop-shadow-md">
            <i className="fa-regular fa-cloud"></i>
          </p>
        </div>

        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:text-black text-indigo-600">
            Card 1
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-gray-900">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>

      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>

        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 bg-opacity-50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-70 transition-all duration-500 ease-in-out z-20">
          <p className="text-2xl font-bold text-white drop-shadow-md">
            <i className="fa-regular fa-cloud"></i>
          </p>
        </div>

        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:text-black text-indigo-600">
            Card 2
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-gray-900">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>

      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 bg-opacity-50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-70 transition-all duration-500 ease-in-out z-20">
          <p className="text-2xl font-bold text-white drop-shadow-md">
            <i className="fa-regular fa-cloud"></i>
          </p>
        </div>
        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:group-hover:text-black text-indigo-600">
            Card 3
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-black">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>

      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>

        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:group-hover:text-black text-indigo-600">
            Card 4
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-black">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>

      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>

        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:group-hover:text-black text-indigo-600">
            Card 5
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-black">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>

      <div className="relative flex items-center justify-center w-80 p-0.5 rounded-3xl overflow-hidden leading-relaxed transition-all duration-500 ease-in-out group">
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-r from-[#0a3cff] to-[#0a3cff] h-[160%] w-[160%] origin-center animate-spin-slow-paused group-hover:animate-spin-slow-running group-hover:z-[-1] group-hover:w-[20%] transition-all duration-900 ease-in-out"></div>

        <div className="relative flex flex-col items-start gap-6 p-8 rounded-[22px] text-white overflow-hidden bg-white transition-all duration-500 ease-in-out group-hover:text-black">
          <p className="font-bold text-4xl leading-tight z-10 transition-all duration-500 ease-in-out group-hover:group-hover:text-black text-indigo-600">
            Card 6
          </p>
          <p className="z-10 opacity-80 text-lg transition-all duration-500 ease-in-out group-hover:text-indigo-600 text-black">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
            laboriosam at voluptas minus culpa deserunt delectus sapiente
            inventore pariatur
          </p>
        </div>
        <div className="absolute inset-0 rounded-3xl group-hover:shadow-[0_6px_13px_rgba(10,60,255,0.1),0_24px_24px_rgba(10,60,255,0.09),0_55px_33px_rgba(10,60,255,0.05),0_97px_39px_rgba(10,60,255,0.01),0_152px_43px_rgba(10,60,255,0)] group-hover:scale-105 transition-all duration-500 ease-in-out"></div>
      </div>
    </div>
  );
}
