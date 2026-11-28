
import React from "react";
import { useNavigate } from "react-router-dom";

import mainLogo from "../assets/logo/main-logo-rbg.png";
import uploadIcon from "../assets/logo/upload.png";
import flashIcon from "../assets/logo/flash.png";
import penIcon from "../assets/logo/pen.png";

export default function Onboarding() {
  const navigate = useNavigate();

  const features = [
    {
      icon: uploadIcon,
      text: "Upload your notes with ease",
    },
    {
      icon: flashIcon,
      text: "Generate Flashcards instantly",
    },
    {
      icon: penIcon,
      text: "Get an overview with the summary",
    },
  ];

  return (
    <div className="min-h-screen bg-[#12081F] flex flex-col justify-center items-center text-center px-4 py-10">

      {/* Logo and Heading */}
      <div className="flex flex-col items-center justify-center">

        <img
          src={mainLogo}
          alt="StudySathi Logo"
          className="w-40 h-40 object-contain mb-4"
        />

        <h1 className="text-3xl sm:text-5xl font-semibold mb-2 text-[#D7A4FF] font-poppins">
          Welcome To StudySathi
        </h1>

        <p className="text-[#A855F7] font-bold text-lg sm:text-xl">
          YOUR AI STUDY PARTNER
        </p>

      </div>

      {/* Features */}
      <div className="mt-12 space-y-6 text-left">

        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-4"
          >
            <img
              src={feature.icon}
              alt=""
              className="w-10 h-10 object-contain shrink-0"
            />

            <p className="text-[#C084FC] font-nunito text-lg sm:text-2xl font-bold">
              {feature.text}
            </p>
          </div>
        ))}

      </div>

      {/* Get Started Button */}
      <button
        className="mt-12 bg-gradient-to-r from-[#A855F7] to-[#9333EA]
        text-white font-poppins px-10 py-3 rounded-lg text-lg
        hover:opacity-90 transition"
        onClick={() => navigate("/Signup")}
      >
        Get Started
      </button>

    </div>
  );
}
