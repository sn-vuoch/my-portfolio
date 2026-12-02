function About({ className }) {
  return (
    <div className={`font-outfit px-35 mt-10 ${className}`}>
      <h1 className=" text-5xl font-bold text-gray-950 mb-8 dark:text-white">
        About Me.
      </h1>
      <div className="flex gap-20">
        <img
          className="w-90 h-min rounded-xl sticky top-10"
          src="./src/assets/vuoch-selfie.png"
          alt="vuoch-selfie-profile"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-950 mb-5 dark:text-white">
            My Journey
          </h2>
          <p className="mb-4 text-gray-600">
            I'm a full-stack developer and UX designer with a passion for
            building products that are both technically solid and genuinely
            enjoyable to use. I'm currently open to full-time roles and
            freelance collaborations in software engineering, front-end
            development, and product design.
          </p>

          <p className="mb-10 text-gray-600">
            I grew up in a multicultural household and spent several years
            living and studying abroad, which gave me an appreciation for
            diverse perspectives and human-centered design. Outside of work, I
            enjoy hiking, photography, and contributing to open-source projects
            on GitHub.
          </p>

          <h2 className="text-3xl font-bold text-gray-950 mb-5 dark:text-white">
            Experience & Education
          </h2>
          <p className="mb-8 text-gray-600">
            I hold a Master's in Human-Computer Interaction from State
            University (2024) and a Bachelor's in Computer Science with a
            concentration in Software Engineering (2022). My academic and
            professional background spans frontend development, UX research, API
            design, and agile project management. I hold the AWS Certified
            Developer certification.
          </p>
          <div className="flex gap-10 p-5 0 border border-gray-200 rounded-xl mb-10 dark:border-gray-800">
            <p className="text-blue-500 ">2023 - Present</p>
            <div className="">
              <p className="text-xl font-semibold">
                Bachelor's in Computer Science
              </p>
              <p className="text-gray-600">Norton University</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-950 pb-5 dark:text-white">
            Community & Leadership
          </h2>
          <p className="mb-4 text-gray-600">
            I'm an active contributor to open-source communities and local tech
            meetups focused on making technology more accessible. I've served as
            a mentor for early-career developers through a regional coding
            bootcamp program.
          </p>

          <p className="mb-10 text-gray-600">
            I also volunteer as a workshop facilitator at community coding
            events, helping students from underrepresented backgrounds get
            started with web development and design fundamentals.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
