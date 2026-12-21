function Services() {
  const services = [
    {
      icon: "🔧",
      title: "Laptop Repair",
      description: "Professional laptop repair and troubleshooting services."
    },
    {
      icon: "⚡",
      title: "Laptop Upgrade",
      description: "Upgrade RAM, SSD and improve your laptop performance."
    },
    {
      icon: "💿",
      title: "Software Installation",
      description: "Install operating systems and essential software."
    },
    {
      icon: "🛡️",
      title: "Warranty Support",
      description: "Get assistance with product warranty and support."
    },
    {
      icon: "🧹",
      title: "Laptop Cleaning",
      description: "Professional laptop cleaning and maintenance."
    },
    {
      icon: "🎧",
      title: "Technical Support",
      description: "Get technical assistance for your laptop problems."
    }
  ];

  return (
    <div className="services-page">

      <div className="services-heading">
        <h1>Our Services</h1>
        <p>Complete laptop solutions under one roof.</p>
      </div>

      <div className="services-container">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <button>Learn More</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Services;