"use client";

import Lottie from "lottie-react";
import workerAnimation from "../../public/worker.json";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-[#F4F3DC] text-center px-4">
      
      {/* Animation */}
      <div className="w-72 md:w-96 mb-6">
        <Lottie animationData={workerAnimation} loop={true} />
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        🚧 Website Under Maintenance 🚧
      </h1>

      {/* Description */}
      <p className="mt-4 text-lg text-gray-700 max-w-xl">
  Welcome to <span className="font-semibold">Essar Enterprises</span>.<br />
  We are your trusted commercial water consultants, delivering smart, 
  sustainable, and reliable water solutions with 
  <span className="font-bold"> over 25 years of experience</span>.
</p>
      <div className="mt-6">
  <p className="text-gray-600">
    For urgent inquiries: 
    <a href="mailto:contact@essarenterprises.co.in" 
       className="text-blue-600 hover:underline ml-2">
      essarwater.info@gmail.com
    </a>
  </p>
</div>

      <p className="mt-2 text-md text-gray-600">
        Our new website is coming soon. Stay tuned!
      </p>
    </main>
  );
}
