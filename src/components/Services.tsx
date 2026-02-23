export default function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Custom Next.js and React applications built for speed and scalability.",
    },
    {
      title: "E-Commerce",
      description:
        "Professional online stores designed to convert visitors into customers.",
    },
    {
      title: "UI/UX Design",
      description:
        "Modern, clean interfaces focused on user experience and brand identity.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 border border-gray-100 rounded-xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
