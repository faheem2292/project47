"use client";
import React from "react";

const Home = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('www.avif')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Stay Fit, Stay Strong</h1>
        <p className="text-gray-200 mb-6 max-w-lg">
          Join our fitness community and achieve your health goals with expert
          trainers and modern facilities.
        </p>
        <button className="px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
          Join Today
        </button>
      </div>
    </div>
  );
};

export default Home;
