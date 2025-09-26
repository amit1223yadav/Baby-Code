import { Star, Quote } from "lucide-react";

const data = [
  {
    name: "Ritu",
    text: "Scored 7.5 in speaking after 4 weeks. Tutors were amazing.",
    imgUrl:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    name: "Sameer",
    text: "Mock tests helped me manage time and reduce stress.",
    imgUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 4,
  },
  {
    name: "Aisha",
    text: "AI feedback pointed out small mistakes I missed.",
    imgUrl:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900">Student Testimonials</h3>
        <p className="mt-3 text-gray-600">
          Hear from students who improved their IELTS scores with us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((d, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <Quote className="w-6 h-6 text-indigo-500 mb-4" />
            <p className="text-gray-700 leading-relaxed italic">"{d.text}"</p>

            <div className="mt-6 flex items-center gap-4">
              <img
                src={d.imgUrl}
                alt={d.name}
                className="w-12 h-12 rounded-full object-cover border"
              />
              <div>
                <h5 className="font-medium text-gray-900">{d.name}</h5>
                <div className="flex">
                  {Array.from({ length: d.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
