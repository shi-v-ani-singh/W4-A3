"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormData } from '../contactSchema'
import { useRouter } from "next/navigation";



const ContactForm: React.FC = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
} = useForm<ContactFormData>({
                             resolver: zodResolver(contactSchema)
                            });

  const onSubmit = (data:ContactFormData) => {
    console.log("Form data:",data)
    reset();
    router.push(`/contact/thank-you?name=${encodeURIComponent(data.name)}`); 
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-emerald-200 to-emerald-400 p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg flex flex-col gap-y-4"
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">Contact Us</h2>

        <div>
          <input
            {...register("name")}
            placeholder="Name"
            className={"w-full p-3 text-gray-800 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <input
            {...register("email")}
            placeholder="Email"
            className={"w-full p-3 text-gray-800 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <input
            {...register("subject")}
            placeholder="Subject"
            className={"w-full p-3 text-gray-800 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"}
          />
          {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
        </div>

        <div>
          <input
            {...register("phone")}
            placeholder="Phone"
            className={"w-full p-3 text-gray-800 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <textarea
            {...register("message")}
            placeholder="Message"
            className={"w-full p-3 text-gray-800 rounded-lg border h-32 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"}
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg shadow-md transition"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
