import { Link } from "react-router-dom";
export default function PageHeader({ title, crumb }) {
  return (
    <div className="w-full bg-[rgba(3,125,194,0.1)] flex flex-row items-center justify-between py-6 px-8 md:px-36 text-center text-text">
      <div className="leading-7 font-medium text-lg md:text-xl">{title}</div>
      <div className="flex flex-row items-start justify-start gap-2 text-left text-sm text-text-muted">
        <Link to="/" className="leading-5 hover:text-primary">Home</Link>
        <div className="leading-5">/</div>
        <div className="leading-5 text-text">{crumb}</div>
      </div>
    </div>
  );
}
