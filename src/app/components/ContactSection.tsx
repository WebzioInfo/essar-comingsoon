const ContactSection = () => {
  const contactItems = [
    {
      icon: '📍',
      text: 'Site No.9 Seegahalli, Virgonagar Post, K R Puram, Bangalore-560049'
    },
    {
      icon: '✉️',
      text: 'essarenterprises@gmail.com'
    }
  ];

  return (
    <div className="contact-section">
      <h3>Contact Us</h3>
      <div className="contact-items">
        {contactItems.map((item, index) => (
          <div key={index} className="contact-item">
            <span className="icon">{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactSection;