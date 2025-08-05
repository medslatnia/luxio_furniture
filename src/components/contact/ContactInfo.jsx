export default function ContactInfo() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10">Get in Touch</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold">Address</h3>
          <p className="text-gray-600">123 Luxio Street, City, Country</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Phone</h3>
          <p className="text-gray-600">+1 234 567 890</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Email</h3>
          <p className="text-gray-600">support@luxio.com</p>
        </div>
      </div>
    </section>
  );
}
