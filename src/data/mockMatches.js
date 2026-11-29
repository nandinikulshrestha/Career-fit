// Sample data used by the Dashboard until the backend match endpoint is wired up.
// Shape of one match: { id, title, company, location, score, matched[], missing[], reason }
export const mockMatches = [
  {
    id: 1,
    title: "Backend Developer",
    company: "Northwind Labs",
    location: "Bengaluru",
    score: 86,
    matched: ["Python", "FastAPI", "SQL", "REST APIs", "Git"],
    missing: ["Docker", "Redis"],
    reason:
      "Your backend experience lines up with almost every core requirement. Adding Docker and Redis would close the remaining gap.",
  },
  {
    id: 2,
    title: "Python Engineer",
    company: "Brightwave",
    location: "Pune",
    score: 79,
    matched: ["Python", "SQL", "Git", "REST APIs"],
    missing: ["Docker", "AWS", "Celery"],
    reason:
      "Strong language and database match. The role leans on cloud deployment, which is not visible on your resume.",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Tessera Systems",
    location: "Remote",
    score: 64,
    matched: ["REST APIs", "Git", "SQL"],
    missing: ["React", "TypeScript", "Node.js", "Docker"],
    reason:
      "You cover the backend half well. Frontend frameworks are listed as must-haves and are missing from your resume.",
  },
  {
    id: 4,
    title: "Data Engineer",
    company: "Lumen Analytics",
    location: "Hyderabad",
    score: 52,
    matched: ["Python", "SQL"],
    missing: ["Spark", "Airflow", "Kafka", "AWS"],
    reason:
      "SQL and Python are a good base, but the role centres on pipeline tooling you have not listed yet.",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Crestline Cloud",
    location: "Gurugram",
    score: 38,
    matched: ["Git"],
    missing: ["Docker", "Kubernetes", "Terraform", "CI/CD", "AWS"],
    reason:
      "Most of the required infrastructure skills are missing. This is a stretch role right now.",
  },
];

export const resumeTips = [
  "Add a dedicated Skills section so the parser can read your tools easily.",
  "Put numbers on project bullets, like requests handled or latency reduced.",
  "Mention Docker if you have used it, even in side projects.",
];
