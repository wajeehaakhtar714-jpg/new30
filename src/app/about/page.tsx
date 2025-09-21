"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center">
      <img
        src="/about page.jpg"
        alt="about page.jpgUs"
        className="mx-auto rounded-2xl shadow-lg mb-6 w-full max-w-2xl"
      />
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-gray-700">
        This is the About page. Here you can write about your website or yourself.
      </p>
    </div>
  );
};

export default About;