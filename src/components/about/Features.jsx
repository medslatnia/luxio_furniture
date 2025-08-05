import { Heart, Leaf, Star } from "lucide-react";

const features = [
  {
    icon: <Heart size={32} />,
    title: "Crafted with Love",
    text: "Every product is made with care and passion.",
  },
  {
    icon: <Leaf size={32} />,
    title: "Sustainable",
    text: "We use eco-friendly materials for a better future.",
  },
  {
    icon: <Star size={32} />,
    title: "Premium Quality",
    text: "Designed to last with timeless aesthetics.",
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Why Choose Luxio?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((f, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-4 text-[#B88E2F]">{f.icon}</div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-gray-600 mt-2">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
