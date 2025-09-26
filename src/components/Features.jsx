import { Mic, FileText, Cpu, Users } from "lucide-react";

const cards = [
  {
    icon: <Mic className="w-8 h-8 text-indigo-600" />,
    title: "Speaking Practice",
    desc: "One-to-one sessions to build fluency and structure.",
  },
  {
    icon: <FileText className="w-8 h-8 text-indigo-600" />,
    title: "Mock Tests",
    desc: "Full-length simulated tests with timer and feedback.",
  },
  {
    icon: <Cpu className="w-8 h-8 text-indigo-600" />,
    title: "AI Band Score",
    desc: "Instant AI-based scoring and improvement tips.",
  },
  {
    icon: <Users className="w-8 h-8 text-indigo-600" />,
    title: "Personal Mentors",
    desc: "Experienced tutors to guide your progress.",
  },
];

export default function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-14">
        <h3 className="text-3xl font-bold text-gray-900">Our Key Features</h3>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Designed to help you prepare efficiently and achieve your best score.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((c) => (
          <div
            key={c.title}
            className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <div className="mb-5">{c.icon}</div>
            <h4 className="font-semibold text-lg text-gray-900">{c.title}</h4>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">{c.desc}</p>
            <button className="mt-5 text-sm font-medium text-indigo-600 hover:text-indigo-800">
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
