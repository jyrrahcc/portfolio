
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real scenario, you'd send the form data to a server
    // This is just a simulation of a successful submission
    setTimeout(() => {
      setSubmitStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-accent to-background">
      <div className="section-container">
        <h2 className="section-title text-center">
          Get in <span className="text-gradient">Touch</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 mt-12">
          <div className="animate-fade-in-up" style={{animationDelay: "0.2s"}}>
            <div className="glass-card rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="p-3 rounded-full blue-gradient mr-4 shadow-lg">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <a href="mailto:jyrrahcc@gmail.com" className="text-primary hover:underline">
                      jyrrahcc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 rounded-full blue-gradient mr-4 shadow-lg">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <a href="tel:09569549490" className="text-primary hover:underline">
                      09569549490
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-3 rounded-full blue-gradient mr-4 shadow-lg">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Location</h4>
                    <p className="text-muted-foreground">
                      Silang, Cavite, Philippines
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-xl font-bold mb-4">Let's Connect</h3>
                <p className="text-muted-foreground mb-6">
                  I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll get back to you as soon as possible!
                </p>
                <div className="flex gap-4 mt-4">
                  <a
                    href="https://github.com/jyrrahcc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-full hover:scale-110 transition-transform"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-full hover:scale-110 transition-transform"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
{/* 
          <div className="animate-fade-in-up" style={{animationDelay: "0.4s"}}>
            <div className="glass-card rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-lg glass border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-lg glass border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full p-3 rounded-lg glass border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="px-6 py-3 blue-gradient text-white rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 w-full"
                >
                  Send Message
                </button>

                {submitStatus === "success" && (
                  <div className="mt-4 p-4 bg-green-500/20 text-green-500 rounded-lg">
                    Your message has been sent successfully!
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="mt-4 p-4 bg-red-500/20 text-red-500 rounded-lg">
                    There was an error sending your message. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
