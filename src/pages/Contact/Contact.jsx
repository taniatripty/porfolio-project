

// import React, { useRef } from "react";
// import emailjs from "@emailjs/browser";
// import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";
// import Swal from "sweetalert2";

// export default function Contact() {
//   const form = useRef();

//   const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
//   const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
//   const REPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID;
//   const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     try {
//       // Send message to YOU
//       await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);

//       // Auto-reply to USER
//       await emailjs.send(
//         SERVICE_ID,
//         REPLY_TEMPLATE_ID,
//         {
//           user_name: form.current.user_name.value,
//           reply_to: form.current.reply_to.value,
//         },
//         PUBLIC_KEY
//       );

//       Swal.fire({
//         icon: "success",
//         title: "Message Sent",
//         text: "Your message has been sent and an auto-reply was delivered!",
//       });

//       form.current.reset();
//     } catch (error) {
//       console.error("Email send failed:", error);
//       Swal.fire({
//         icon: "error",
//         title: "Failed",
//         text: "Failed to send message. Please try again.",
//       });
//     }
//   };

//   return (
//     <section className="min-h-screen text-white py-16 px-4 flex flex-col items-center">
//       <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-12">
//         Contact Me
//       </h2>

//       <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Left Column: Contact Info */}
//         <div className="flex flex-col justify-center gap-6 text-gray-300">
//           <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
//           <div className="flex items-center gap-3">
//             <FaEnvelope className="text-cyan-400" />
//             <a href="mailto:taniatripty381@gmail.com" className="hover:underline">
//               taniatripty381@gmail.com
//             </a>
//           </div>
//           <div className="flex items-center gap-3">
//             <FaPhone className="text-cyan-400" />
//             <a href="tel:+8801302652554" className="hover:underline">
//               +880 1302652554
//             </a>
//           </div>
//           <div className="flex items-center gap-3">
//             <FaWhatsapp className="text-cyan-400" />
//             <a href="https://wa.me/8801302652554" className="hover:underline">
//               +880 1302652554
//             </a>
//           </div>
//         </div>

//         {/* Right Column: Contact Form */}
//         <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
//           <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
//             <div>
//               <label className="block mb-2">Name</label>
//               <input
//                 type="text"
//                 name="user_name"
//                 required
//                 className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-2">Email</label>
//               <input
//                 type="email"
//                 name="reply_to"
//                 required
//                 className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-2">Message</label>
//               <textarea
//                 name="message"
//                 rows="5"
//                 required
//                 className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold p-3 rounded transition"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import Swal from "sweetalert2";

export default function Contact() {
  const form = useRef();

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const REPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      // Send message to YOU
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);

      // Auto-reply to USER
      await emailjs.send(
        SERVICE_ID,
        REPLY_TEMPLATE_ID,
        {
          user_name: form.current.user_name.value,
          reply_to: form.current.reply_to.value,
        },
        PUBLIC_KEY
      );

      Swal.fire({
        icon: "success",
        title: "Message Sent",
        text: "Your message has been sent and an auto-reply was delivered!",
      });

      form.current.reset();
    } catch (error) {
      console.error("Email send failed:", error);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Failed to send message. Please try again.",
      });
    }
  };

  return (
    <section className="min-h-screen text-white py-16 px-4 flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-12">
        Contact Me
      </h2>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Column: Contact Info */}
        <div className="flex flex-col justify-center gap-6 text-gray-300">
          <h3 className="text-2xl font-semibold mb-2">Get in Touch</h3>
          <p className="text-sm text-gray-400">
            Feel free to reach out via email, phone, WhatsApp, or visit my office.
          </p>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-cyan-400" />
            <a href="mailto:taniatripty381@gmail.com" className="hover:underline">
              taniatripty381@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <FaPhone className="text-cyan-400" />
            <a href="tel:+8801302652554" className="hover:underline">
              +880 1302652554
            </a>
          </div>
          <div className="flex items-center gap-3">
            <FaWhatsapp className="text-cyan-400" />
            <a href="https://wa.me/8801302652554" className="hover:underline">
              +880 1302652554
            </a>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-cyan-400" />
            <span> Dhaka, Bangladesh</span>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
            <div>
              <label className="block mb-2">Name</label>
              <input
                type="text"
                name="user_name"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block mb-2">Email</label>
              <input
                type="email"
                name="reply_to"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block mb-2">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold p-3 rounded transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
