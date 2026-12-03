import React from "react";

const ProjectCard = ({ image, title, description, skills = [], link }) => {
  return (
    <div
      className="group overflow-hidden rounded-2xl bg-white shadow-md
      transition-all duration-300 ease-in-out
      hover:-translate-y-2 hover:shadow-xl dark:bg-gray-900"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover
            transition-transform duration-500
            group-hover:scale-110"
        />

        {/* Overlay */}
        <div
          className="absolute inset-0 flex items-center
          justify-center bg-black/50 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100"
        >
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full
              bg-white px-5 py-2.5 text-sm font-semibold
              text-gray-900 transition-all duration-300
              hover:bg-blue-600 hover:text-white"
          >
            <i class="fa-solid fa-link"></i>View Project
          </a>
        </div>
      </div>

      {/* Project Details */}
      <div className="p-6">
        <h3
          className="mb-2 text-xl font-bold text-gray-900
          transition-colors group-hover:text-blue-600 dark:text-white"
        >
          {title}
        </h3>

        <p className="mb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="rounded-full bg-blue-50 px-3 py-1
                text-xs font-medium text-blue-500 dark:bg-gray-950"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
