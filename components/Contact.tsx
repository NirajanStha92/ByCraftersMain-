"use client"
import React, { useRef, useState } from 'react'
import Image from 'next/image'

const Contact = () => {
  // const formRef = useRef<HTMLFormElement | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    service: "",
    phoneNumber: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // console.log(form);
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      console.log("the response is", response);
      if (response.ok) {
        const data = await response.json();
        setForm({
          name: "",
          email: "",
          message: "",
          service: "",
          phoneNumber: "",
        });
        alert(data.message);
      } else {
        const data = await response.json();
        alert(data.message);
      }
    } catch (error) {
      alert("An error occurred while sending the email");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="bg-[#f7f9fb] py-16 md:py-24 relative overflow-hidden w-full">
      {/* Background Images */}
      <div className="absolute left-0 bottom-0 z-0 opacity-30 w-[260px] md:w-[340px] pointer-events-none select-none">
        <Image
          src="/getintouch.png"
          alt="Get in touch swirl left"
          width={340}
          height={340}
          className="w-full h-auto"
        />
      </div>
      <div className="absolute right-0 top-0 z-0 opacity-30 w-[180px] md:w-[240px] pointer-events-none select-none">
        <Image
          src="/getintouch1.png"
          alt="Get in touch swirl right"
          width={240}
          height={240}
          className="w-full h-auto"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 text-gray-900">
          Let's <span className="text-blue-600 font-extrabold">Get in Touch</span>
        </h2>
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-bold text-gray-800 mb-1">
                email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-bold text-gray-800 mb-1">
                name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="full name"
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-bold text-gray-800 mb-1">
                message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="write your message..."
                className="w-full px-4 py-3 border border-[#e3e8ee] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 font-medium"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-full transition-colors text-base md:text-lg shadow-md"
            >
              {loading ? "Sending..." : "Get in Touch"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact