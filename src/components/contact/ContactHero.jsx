export default function ContactHero() {
  return (
    <div
      className="w-full h-[316px] bg-gray-200 flex flex-col items-center justify-center"
      style={{
        backgroundImage: "url('/images/banners/shop.png')",
        backgroundSize: "cover",
      }}
    >
      <h1 className="text-4xl font-bold text-black">Contact</h1>
      <p className="text-gray-700 mt-2">Home &gt; Contact</p>
    </div>
  );
}
