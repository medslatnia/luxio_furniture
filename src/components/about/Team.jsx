import Image from "next/image";

const team = [
  { name: "John Doe", role: "Founder", image: "/images/developers/team1.jpg" },
  {
    name: "Ragnar Smith",
    role: "Designer",
    image: "/images/developers/team2.jpg",
  },
  {
    name: "Alex Brown",
    role: "Marketing",
    image: "/images/developers/team3.jpg",
  },
];

export default function Team() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10">Meet Our Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {team.map((member, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Circular container */}
            <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
            <p className="text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
