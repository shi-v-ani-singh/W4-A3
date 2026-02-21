'use client'
import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const ThankYouPage: React.FC = () => {
  const searchParams = useSearchParams()
  const name = searchParams.get('name')
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-emerald-200 to-emerald-400 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Thank You{ name?`,${name}`:" "}</h2>
        <p className="text-gray-700 mb-6">
          Your message has been sent successfully. We'll get back to you soon.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-6 rounded-lg transition"
        >
          Send Another Message
        </Link>
      </div>
    </div>
  );
};

export default ThankYouPage;
