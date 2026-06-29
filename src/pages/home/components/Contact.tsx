import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const hasReloaded = sessionStorage.getItem('contact-reloaded');
    if (!hasReloaded) {
      sessionStorage.setItem('contact-reloaded', 'true');
      window.location.reload();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new URLSearchParams();
    new FormData(form).forEach((v, k) => data.append(k, v.toString()));
    try {
      await fetch('https://readdy.ai/api/form/d6g09lgr225iqdhs0hcg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: 'ri-map-pin-2-line', label: 'Address', value: 'Aralvaimozhi, Kanyakumari District,\nTamil Nadu – 629 301, India', color: 'bg-sky-100 text-sky-600' },
    { icon: 'ri-phone-line', label: 'Phone', value: '+91 9445970141\n+91 9150076732', color: 'bg-emerald-100 text-emerald-600' },
    { icon: 'ri-mail-line', label: 'Email', value: 'dmieckk@gmail.com', color: 'bg-amber-100 text-amber-600' },
    { icon: 'ri-time-line', label: 'Office Hours', value: 'Mon – Sat: 9:00 AM – 4:00 PM\nSunday: Closed', color: 'bg-rose-100 text-rose-600' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      <div className="pt-24">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
         <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mt-3">
            <strong>Contact Us</strong></h2><br></br>
             <p className="text-sky-600 mt-2">We'd love to hear from you — reach out for admissions, enquiries, or general information</p>
          </div>
            
           

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {contactInfo.map((info) => (
              <div key={info.label} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm text-center transform hover:scale-105 transition-transform duration-300">
                <div className={`w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-4 ${info.color}`}>
                  <i className={`${info.icon} text-xl`}></i>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{info.label}</h3>
                <p className="text-sm text-slate-500 whitespace-pre-line leading-relaxed">{info.value}</p>
              </div>
            ))}
          </div>

          {/* Map + Form */}
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Google Map */}
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">Find Us on the Map</h2>
              <div className="rounded-xl overflow-hidden shadow-md border border-slate-100 h-96">
                <iframe
                  title="DMI Engineering College Location"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2105.1349160798286!2d77.54742307743038!3d8.248010752404193!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f6af9b1aff69%3A0x91e49ba62b061dbf!2sDMI%20Engineering%20College!5e0!3m2!1sen!2sin!4v1775800355987!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="mt-4 p-4 bg-sky-50 rounded-lg flex items-start gap-3">
                <i className="ri-navigation-line text-sky-600 text-lg flex-shrink-0 mt-0.5"></i>
                <div>
                  <p className="text-sm font-medium text-slate-700">Getting Here</p>
                  <p className="text-xs text-slate-500 mt-1">Nearest railway station: Nagercoil Junction (25 km). Nearest airport: Trivandrum International Airport (45 km). Regular bus services available from Kanyakumari and Nagercoil.</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">Send Us a Message</h2>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-10 text-center animate-in zoom-in duration-300">
                  <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                    <i className="ri-check-line text-3xl text-green-600"></i>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Message Sent!</h3>
                  <p className="text-slate-500 text-sm">Thank you for contacting us. We'll respond within 1–2 business days.</p>
                  <button onClick={() => setSubmitted(false)}
                    className="mt-6 bg-sky-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-sky-700 cursor-pointer">
                    Send Another
                  </button>
                </div>
              ) : (
                <form data-readdy-form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-xl shadow-sm p-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                      <input name="name" placeholder="Your name" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input name="email" type="email" placeholder="your@email.com" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" required />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input name="phone" placeholder="+91 XXXXX XXXXX" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                      <select name="subject" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 text-slate-600" required>
                        <option value="">Select Subject</option>
                        <option>Admissions Enquiry</option>
                        <option>Academic Information</option>
                        <option>Placement</option>
                        <option>Research Collaboration</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea name="message" rows={5} maxLength={500} placeholder="Write your message here..." className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 resize-none" required />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full bg-sky-600 text-white py-3 rounded-lg font-semibold hover:bg-sky-700 transition-colors cursor-pointer disabled:opacity-60">
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Department Contacts */}
          <div className="mt-14">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Department Contact Numbers</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
               { dept: 'CSE Department', phone: '+91 96291 70868', email: 'csehod@dmiengg.edu.in' },
                { dept: 'IT Department', phone: '+91 9445970141', email: 'dmieckk@gmail.com' },
                { dept: 'AI & DS Department', phone: '98659 29424', email: 'baronsam@dmiengg.edu.in' },
                { dept: 'ECE Department', phone: '+91 98437 03727', email: 'ecehod@dmiengg.edu.in' },
                { dept: 'EEE Department', phone: '94898 05802', email: 'eeehod@dmiengg.edu.in' },
                { dept: 'Mechanical Department', phone: '+91 90470 06017', email: 'mechhod@dmiengg.edu.in' },
                { dept: 'Placement Cell', phone: '+91 6379-193756', email: 'placement@dmiengg.edu.in' },
                { dept: 'Principal Office', phone: '9443450712', email: ' principal@dmiengg.edu.in' }
              ].map((d) => (
                <div key={d.dept} className="bg-slate-50 rounded-lg p-4 flex items-start gap-3 hover:bg-slate-100 transition-colors cursor-default">
                  <div className="w-8 h-8 flex items-center justify-center bg-sky-100 rounded-lg flex-shrink-0 text-sky-600">
                    <i className="ri-building-line text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{d.dept}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{d.phone}</p>
                    <p className="text-xs text-sky-600 mt-0.5">{d.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Row */}
          <div className="mt-16">
            <h2 className="text-xl font-bold text-slate-800 mb-8 text-center uppercase tracking-tight">Project Leadership</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {/* Team Head */}
              <div
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-lg
                           hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 text-center"
              >
                <div className="relative mx-auto w-40 h-40 mb-8">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img
                      src="https://www.image2url.com/r2/default/images/1779730256821-a88d3073-d355-4017-899e-d441df53c57c.png"
                      alt="Arockia juliya A.R"
                      className="w-full h-full object-cover object-top
                                 group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  <span
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2
                                px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap
                                bg-sky-100 text-sky-700"
                  >
                    Team Head
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  Arockia juliya A.R
                </h3>

                <p className="text-slate-500 text-sm mb-4">
                  III year CSE
                </p>

                <div className="opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="inline-flex items-center gap-2 text-sm text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
                    <i className="ri-mail-line"></i>
                    juliya.03042006@gmail.com
                  </div>
                </div>
              </div>

              {/* Assistant Lead */}
              <div
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-lg
                           hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 text-center"
              >
                <div className="relative mx-auto w-40 h-40 mb-8">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img
                      src="https://www.image2url.com/r2/default/images/1780648893328-4841ef71-ba35-4432-8736-a975af2526c3.png"
                      alt="Siva Marimuthu"
                      className="w-full h-full object-cover object-top
                                 group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  <span
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2
                                px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap
                                bg-purple-100 text-purple-800"
                  >
                    Assistant Lead
                  </span>
                </div>

                <h3 className="text-xl font-bold text-purple-900 mb-2">
                  Siva Marimuthu.I
                </h3>

                <p className="text-slate-500 text-sm mb-4">
                  II year CSE
                </p>

                <div className="opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="inline-flex items-center gap-2 text-sm text-purple-600 bg-purple-50 px-4 py-2 rounded-full">
                    <i className="ri-mail-line"></i>
                    iyyappansivamarimuthu@gmail.com
                  </div>
                </div>
              </div>
            </div>
                      {/* Team Members */}
            <div className="mt-24">
              <div className="text-center mb-14">
                <h2 className="text-4xl font-bold text-gray-900 mb-3 uppercase tracking-tight">
                  Development Members
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-sky-600 to-emerald-500 mx-auto rounded-full"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {[
                  { name: "Asha lidia.A", role: "Full Stack Developer", color: "text-emerald-600", bg: "bg-emerald-50", year: "III year CSE", email: "ashalidia821@gmail.com", image: "https://www.image2url.com/r2/default/images/1780646796938-6c253716-5266-4af3-b938-e7572937e0ef.png" },
                  { name: "Tony Blair Ubahara Wencislas", role: "Full Stack Developer", color: "text-emerald-600", bg: "bg-emerald-50", year: "II year CSE", email: "tonyblair09022006@gmail.com", image: "https://www.image2url.com/r2/default/images/1780646991753-4f298aaa-e920-491e-b6e9-906e18b2155d.png", customStyle: { objectPosition: "center" } },
                  { name: "K.Prathab", role: "UIUX", color: "text-indigo-600", bg: "bg-indigo-50", year: "II year CSE", email: "prathabk2006@gmail.com", image: "https://www.image2url.com/r2/default/images/1780647068987-7517add9-0c0f-4458-bff3-07b5a8403552.png" },
                  { name: "Vinshy.L", role: "Database Team", color: "text-amber-600", bg: "bg-amber-50", year: "III year CSE", email: "vinshy2105@gmail.com", image: "https://www.image2url.com/r2/default/images/1780647823667-25f89497-76c6-4975-b372-df01b366ac98.png" },
                  { name: "Sandhana Abisha", role: "Database Team", color: "text-amber-600", bg: "bg-amber-50", year: "II year CSE", email: "santhanaabisha@gmail.com", image: "https://www.image2url.com/r2/default/images/1780648070941-7d7c2632-aea9-4474-962e-cd4992fec38c.png" },
                  { name: "Veni", role: "Database Team", color: "text-amber-600", bg: "bg-amber-50", year: "II year CSE", email: "veni@gmail.com", image: "https://www.image2url.com/r2/default/images/1780648328034-b75f6882-8cf7-4991-99bc-d12a274a729d.png" },
                  { name: "Nivi Darshini", role: "Database Team", color: "text-amber-600", bg: "bg-amber-50", year: "II year CSE", email: "nividashini@gmail.com", image: "https://www.image2url.com/r2/default/images/1780648685022-05a15320-26dd-4f85-b3d5-9288569c1b6a.png" },
                  { name: "Priya", role: "Software Testing", color: "text-rose-600", bg: "bg-rose-50", year: "III year CSE", email: "priya@gmail.com", image: "https://www.image2url.com/r2/default/images/1780648555694-c2643983-e044-436f-a58e-aa35b9dbfa83.png" },
                  { name: "Varsha", role: "Software Testing", color: "text-rose-600", bg: "bg-rose-50", year: "III year CSE", email: "varsha@gmail.com", image: "https://www.image2url.com/r2/default/images/1780648614115-53727f30-b43c-4d50-9bfb-b363f74b8856.png" }
                ].map((member, index) => (
                  <div
                    key={index}
                    className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-lg
                               hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 text-center"
                  >
                    <div className="relative mx-auto w-40 h-40 mb-8">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover border-4 border-white shadow-md
                                   group-hover:scale-110 transition duration-500"
                        style={member.customStyle ? member.customStyle : { objectPosition: "center top" }}
                      />

                      <span
                        className={`absolute -bottom-3 left-1/2 -translate-x-1/2
                                    px-4 py-1 rounded-full text-xs font-bold
                                    ${member.bg} ${member.color}`}
                      >
                        {member.role}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      {member.name}
                    </h3>

                    <p className="text-slate-500 text-sm mb-4">
                      {member.year}
                    </p>

                    <div className="opacity-0 group-hover:opacity-100 transition duration-500">
                      <div className="inline-flex items-center gap-2 text-sm text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
                        <i className="ri-mail-line"></i>
                        {member.email}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}