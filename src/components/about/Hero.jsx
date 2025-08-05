export default function AboutHero() {
  return (
    <div
      className="w-full h-[316px] bg-gray-200 flex flex-col items-center justify-center"
      style={{
        backgroundImage: "url('/images/banners/shop.png')", // Change to your About banner
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-4xl font-bold text-black">About Us</h1>
      <p className="text-gray-700 mt-2">Home &gt; About</p>
    </div>
  );
}
