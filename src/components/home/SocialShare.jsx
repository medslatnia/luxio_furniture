import Image from "next/image";

export default function SocialShare() {
  const images = [
    "/images/setups/setup1.png",
    "/images/setups/setup2.png",
    "/images/setups/setup4.png",
    "/images/setups/setup3.png",
    "/images/setups/setup9.png",
    "/images/setups/setup7.png",
    "/images/setups/setup5.png",
    "/images/setups/setup6.png",
  ];

  return (
    <section className="px-6 sm:px-10 py-16">
      <h2 className="text-2xl font-bold text-center mb-8">
        Share your setup with{" "}
        <span className="text-beige">#LuxioFurniture</span>
      </h2>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="w-full break-inside-avoid overflow-hidden rounded-md"
          >
            <Image
              src={src}
              alt={`Setup ${i}`}
              width={500}
              height={500}
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
