import { useMemo, useState } from "react";
import "./Careers.css";

const jobs = [
  {
    id: 1,
    title: "Data Engineer",
    location: "Remote",
    type: "Full-Time",
    department: "Data & Analytics",
    description:
      "Build scalable data pipelines, ETL workflows, and cloud data solutions for client projects.",
    skills: ["Python", "SQL", "Spark", "Airflow", "AWS/Azure"],
  },
  {
    id: 2,
    title: "Frontend Developer",
    location: "Tampa, FL",
    type: "Contract",
    department: "Software Development",
    description:
      "Develop clean, responsive, and user-friendly web applications using React and modern frontend tools.",
    skills: ["React", "JavaScript", "HTML", "CSS", "UI/UX"],
  },
  {
    id: 3,
    title: "Cloud Engineer",
    location: "Hybrid",
    type: "Full-Time",
    department: "Cloud Services",
    description:
      "Support cloud infrastructure, automation, deployments, monitoring, and client technology operations.",
    skills: ["AWS", "Azure", "Linux", "CI/CD", "Terraform"],
  },
  {
    id: 4,
    title: "QA Automation Engineer",
    location: "Remote",
    type: "Contract-to-Hire",
    department: "Quality Engineering",
    description:
      "Create automation scripts, validate application quality, and support reliable software delivery.",
    skills: ["Selenium", "Java", "API Testing", "Automation"],
  },
];

function Careers() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All locations");
  const [type, setType] = useState("All types");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const text = `${job.title} ${job.department} ${job.skills.join(
        " "
      )}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (location === "All locations" || job.location === location) &&
        (type === "All types" || job.type === type)
      );
    });
  }, [search, location, type]);

  return (
    <main className="careerPage">
      <section className="careerHero">
        <p className="careerBadge">Careers</p>

        <h1>
          Build your career with <span>Warrior Tech</span>
        </h1>

        <p>
          Join a team where talent, technology, and trust come together. Explore
          current openings, filter roles by location or job type, and apply for
          opportunities that match your skills.
        </p>

        <div className="careerPills">
          <span>✦ Growth-focused roles</span>
          <span>▣ IT & consulting careers</span>
          <span>⌖ Remote & hybrid options</span>
        </div>
      </section>

      <section className="filterWrapper">
        <div className="filterBox">
          <div className="searchBox">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search roles, skills, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option>All locations</option>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>Tampa, FL</option>
          </select>

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>All types</option>
            <option>Full-Time</option>
            <option>Contract</option>
            <option>Contract-to-Hire</option>
          </select>
        </div>
      </section>

      <section className="openingsSection">
        <div className="openingsHeader">
          <div>
            <p>Open Positions</p>
            <h2>Current job openings</h2>
          </div>

          <span>{filteredJobs.length} job(s) found</span>
        </div>

        <div className="jobsGrid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <article className="jobCard" key={job.id}>
                <div className="jobTop">
                  <div>
                    <h3>{job.title}</h3>
                    <p>{job.department}</p>
                  </div>

                  <span>{job.type}</span>
                </div>

                <p className="jobDesc">{job.description}</p>

                <div className="jobMeta">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.type}</span>
                </div>

                <div className="skills">
                  {job.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    alert(`Application form for ${job.title} coming soon!`)
                  }
                >
                  Apply Now
                </button>
              </article>
            ))
          ) : (
            <div className="noJobs">
              <h3>No jobs found</h3>
              <p>Try changing your filters or search keyword.</p>
            </div>
          )}
        </div>
      </section>

      <section className="resumeCallout">
        <h2>Don’t see the right role?</h2>
        <p>
          Send your resume to{" "}
          <a href="mailto:hr@warriortechsolutions.com">
            hr@warriortechsolutions.com
          </a>{" "}
          and our team will connect with you when a suitable opportunity opens.
        </p>
      </section>
    </main>
  );
}

export default Careers;