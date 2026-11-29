import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

export default function Logo({ to = "/", light = false }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight ${
        light ? "text-white" : "text-ink"
      }`}
    >
      <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
        <BriefcaseBusiness size={18} />
      </span>
      CareerFit
    </Link>
  );
}
