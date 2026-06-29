import { Link, useNavigate } from 'react-router-dom';

interface FooterProps {
  enquiryOpen?: boolean;
  setEnquiryOpen?: (open: boolean) => void;
}

export default function Footer({ enquiryOpen, setEnquiryOpen }: FooterProps = {}) {
  const navigate = useNavigate();

  return (
    <>
      <footer className="bg-purple-700 text-white">
        {/* CTA Strip */}
        <div className="bg-purple-800 py-6 px-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center gap-2 text-center md:block md:text-left">
              <span className="text-white font-semibold text-lg">Admissions Open 2026–27</span>
              <span className="inline-flex bg-yellow-400 text-purple-900 text-xs font-bold px-3 py-1 rounded-full md:ml-3">
                Counselling Code: 4946
              </span>
            </div>
            <div className="flex w-full justify-center gap-3 md:w-auto">
              <button onClick={() => window.open('https://admissions.dmifoundations.org/dmi-engineering-college-application-form', '_blank')}
                className="w-full max-w-xs bg-yellow-400 text-purple-900 px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-yellow-300 transition-colors cursor-pointer md:w-auto">
                Admissions 2026-27
              </button>                                               
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img src="https://static.readdy.ai/image/aed2a83e7960c786dd7bda1b18d3e021/03378c8fff0e87b1630499bbdd646dab.jpeg"
                  alt="DMI Engineering College Logo" className="h-12 w-12 object-contain" />
                <div>
                  <h3 className="text-base font-bold leading-tight">DMI Engineering College</h3>
                  <p className="text-xs text-slate-400">Aralvaimozhi, Tamil Nadu</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                A premier engineering institution committed to excellence in education, research, and innovation since 1994.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: 'ri-facebook-fill', href: 'https://facebook.com' },
                  { icon: 'ri-linkedin-fill', href: 'https://linkedin.com' },
                  { icon: 'ri-instagram-fill', href: 'https://instagram.com' },
                  { icon: 'ri-youtube-fill', href: 'https://youtube.com' },
                ].map(({ icon, href }) => (
                  <a key={icon} href={href} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center bg-purple-800 rounded-full hover:bg-yellow-400 hover:text-purple-900 transition-colors cursor-pointer">
                    <i className={`${icon} text-sm`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'About DMI', path: '/about/overview' },
                  { label: 'Privacy Policy', path: '/privacy-policy' },
                  { label: 'Innovation Cell', path: '/innovation/iic' },
                  { label: 'Placement Cell', path: '/placement/cell' },
                  { label: 'Research & Publications', path: '/research/publications' },
                  { label: 'NAAC Documents', path: '/naac/ssr' },
                  { label: 'Alumni', path: '/alumni/registration' },
                  { label: 'Gallery', path: '/gallery/images' },
                ].map(({ label, path }) => (
                  <li key={path}>
                    <Link to={path} className="text-purple-100 hover:text-yellow-300 transition-colors flex items-start gap-1.5 leading-relaxed">
                      <i className="ri-arrow-right-s-line text-yellow-400 text-xs"></i>{label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Departments */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Departments</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Computer Science & Engineering', path: '/departments/cse' },
                  { label: 'Information Technology', path: '/departments/it' },
                  { label: 'Artificial Intelligence & Data Science', path: '/departments/aids' },
                  { label: 'Electronics & Communication Engineering', path: '/departments/ece' },
                  { label: 'Electrical & Electronics Engineering', path: '/departments/eee' },
                  { label: 'Mechanical Engineering', path: '/departments/mechanical' },
                  { label: 'Science & Humanities', path: '/courses/science-humanities' },
                ].map(({ label, path }) => (
                  <li key={path}>
                    <Link to={path} className="text-purple-100 hover:text-yellow-300 transition-colors flex items-start gap-1.5 leading-relaxed">
                      <i className="ri-arrow-right-s-line text-yellow-400 text-xs"></i>{label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Contact Info</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <i className="ri-map-pin-line text-yellow-400 mt-0.5 flex-shrink-0"></i>
                  <span>Aralvaimozhi, Kanyakumari District,<br />Tamil Nadu – 629 301, India</span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-phone-line text-yellow-400 flex-shrink-0"></i>
                  <a href="tel:+914651234567" className="hover:text-yellow-300 transition-colors">+91 9445970141</a>
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-mail-line text-yellow-400 flex-shrink-0"></i>
                  <a href="mailto:dmieckk@gmail.com" className="hover:text-yellow-300 transition-colors"></a>
                </li>
                <li className="flex items-center gap-2">
                  <i className="ri-global-line text-yellow-400 flex-shrink-0"></i>
                  <a href="https://dmiengg.edu.in" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors break-all">www.dmiengg.edu.in</a>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-slate-700 rounded-lg">
                <p className="text-xs text-slate-400 mb-1">Counselling Code</p>
                <p className="text-2xl font-bold text-yellow-400">4946</p>
              </div>
            </div>

            {/* Direct link */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Direct Links</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Approvals', href: 'https://drive.google.com/drive/u/0/folders/1Mc--iI5B8wdCpaqQLXHCfOLREsDCb-eJ' },
                  { label: 'NIRF', href: 'https://drive.google.com/file/d/1VJXZjf0AgbjI0Eno_lCtVUslhuSQWrxl/view?usp=drivesdk' },
                  { label: 'Mandatory Disclosure', href: 'https://drive.google.com/file/d/18DSUFhm8vbs5kuHrGky43eGunil4UQNX/view?usp=drivesdk' },
                  { label: 'News letter', href: 'https://drive.google.com/drive/u/0/folders/1o5EJuHJF7emq6GPlYtldPD0Gow43z3nX' },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target={href.startsWith('http') ? "_blank" : undefined} rel={href.startsWith('http') ? "noopener noreferrer" : undefined} className="text-purple-100 hover:text-yellow-300 transition-colors flex items-start gap-1.5 leading-relaxed">
                      <i className="ri-arrow-right-s-line text-yellow-400 text-xs"></i>{label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-purple-500 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-center md:text-left">
            <p className="text-slate-400 text-xs">
              © 2026 DMI Engineering College. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs md:justify-end">
              <Link to="/privacy-policy" className="text-slate-300 hover:text-yellow-300 transition-colors">Privacy Policy</Link>
              <a>
                Powered by DMIEC Students
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
