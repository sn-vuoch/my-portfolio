function Resume({ className }) {
  return (
    <div className={`font-outfit px-35 mt-10 ${className}`}>
      <h1 className="text-5xl font-bold text-gray-950 mb-8 text-center dark:text-white">
        My Resume.
      </h1>
      <p className="text-gray-600 mb-8 text-center dark:text-gray-400">
        Take a look at my qualifications and experience. You can also download a
        copy for your records.
      </p>
      <button className="block m-auto mb-10">
        <a
          href=""
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full
              bg-gray-950 px-5 py-2.5 text-base font-semibold
              text-white transition-all duration-300
              hover:bg-blue-600 hover:text-white dark:bg-white dark:text-gray-950"
        >
          Download PDF<i class="fa-solid fa-download  dark:text-gray-950"></i>
        </a>
      </button>
      <iframe
        src="../../public/files/english-assignment.pdf"
        title="Resume PDF"
        className="m-auto w-3xl h-200 border rounded-lg shadow-lg mb-5"
        frameborder="0"
      ></iframe>
      <p className="text-sm text-center text-gray-800 mb-10 dark:text-gray-400">
        Last updated: November 2026
      </p>
    </div>
  );
}

export default Resume;
