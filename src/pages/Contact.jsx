function Contact({ className }) {
  return (
    <div className={`font-outfit px-35 mt-10 ${className}`}>
      <h1 className="text-5xl font-bold text-gray-950 mb-8 dark:text-white">
        Let's Talk.
      </h1>
      <p className="mb-10">
        Have a question or want to work together? Leave your details and I'll
        get back to you as soon as possible.
      </p>
      <div className=" flex gap-30">
        <div className=" flex-1">
          <h2 className="text-3xl font-bold text-gray-950 mb-8 dark:text-white">
            Get in Touch
          </h2>
          <p className="mb-8">
            Whether you're looking for a developer, have a project in mind, or
            just want to connect, feel free to reach out. I'm always open to
            discussing new opportunities.
          </p>
          <div className="flex flex-col gap-5 mb-10">
            <div className="flex items-center gap-5  py-5 px-5 border border-gray-200 rounded-2xl">
              <div className="w-15 h-15 bg-blue-50  rounded-full flex justify-center items-center">
                <i class="fa-regular fa-envelope text-blue-500 text-2xl"></i>
              </div>
              <div>
                <h3>Email</h3>
                <p>srinnaravuoch@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-5  py-5 px-5 border border-gray-200 rounded-2xl">
              <div className="w-15 h-15 bg-blue-50  rounded-full flex justify-center items-center">
                <i class="fa-brands fa-linkedin text-blue-500 text-2xl"></i>
              </div>
              <div>
                <h3>LinkedIn</h3>
                <p>srinnaravuoch@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-5  py-5 px-5 border border-gray-200 rounded-2xl">
              <div className="w-15 h-15 bg-blue-50  rounded-full flex justify-center items-center">
                <i class="fa-solid fa-location-arrow text-blue-500 text-2xl"></i>
              </div>
              <div>
                <h3>Location</h3>
                <p>srinnaravuoch@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-950 mb-8 dark:text-white">
            Send a Message
          </h2>
          <form
            action="mailto:srinnaravuoch@gmail.com"
            method="POST"
            encType="text/plain"
            className="space-y-5"
          >
            <div>
              <label htmlFor="" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                name="Name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label htmlFor="" className="block text-sm font-medium mb-2">
                Your Message
              </label>
              <textarea
                name="Message"
                rows={5}
                placeholder="Write your message..."
                requireds
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              ></textarea>
            </div>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
