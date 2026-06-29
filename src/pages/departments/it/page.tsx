import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useDepartmentFaculty } from '../../../hooks/useDepartmentFaculty';

export default function ITPage() {
  const [scrolled, setScrolled] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const { hod, staff, loading } = useDepartmentFaculty('IT');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const pageKey = 'reloaded-' + window.location.pathname.replace(/\//g, '-');
    if (!sessionStorage.getItem(pageKey)) { sessionStorage.setItem(pageKey, 'true'); window.location.reload(); }
  }, []);

  return (
    <div>
      <Navbar scrolled={scrolled} />
      <div className="pt-[72px] 2xl:pt-[120px]" />
      <div className="relative h-96 overflow-hidden">
        <img src="https://image2url.com/r2/default/images/1775892231836-b09b25ae-018b-4e57-ac8e-b06a1e9edcf2.png" alt="IT" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-700/80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6"><i className="ri-server-line text-5xl text-white"></i></div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4"><strong>Information Technology</strong></h1>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">Empowering the digital future through network systems, cloud computing, and cybersecurity excellence</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-white to-slate-50">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>About the Department</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-slate-600 to-gray-500 mx-auto"></div>
            </div>
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <p className="mb-6">The Department of Information Technology focuses on delivering quality education through Outcome-Based Education (OBE), enabling students to develop strong technical skills, innovation ability, and social responsibility. The department emphasizes practical learning and industry relevance to meet the evolving demands of the IT sector.</p>
                <p className="mb-6">The department is supported by 6 experienced and dedicated faculty members with expertise in areas such as Cloud Computing, Cyber Security, Internet of Things, Big Data Analytics, Artificial Intelligence, Web Technologies, and Image Processing. Faculty members actively contribute to research, publications, and professional development activities.</p>
                <p className="mb-6">To enhance employability, the department offers value-added learning opportunities including industry-oriented projects, hands-on training, certifications, workshops, seminars, guest lectures, and industrial visits. Well-equipped laboratories support experiential learning and research in emerging IT domains.</p>
                <p>Students are encouraged to participate in innovation, research, and entrepreneurship activities. Graduates of the department are placed in reputed IT industries, with some pursuing entrepreneurial ventures.</p>
              </div>
              </div>
            </div>
          </section>
      </div>
      <div className="bg-gradient-to-b from-white to-slate-50">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-emerald-600">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6"><i className="ri-eye-line text-3xl text-white"></i></div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Vision</h2>
                <p className="text-gray-600 text-base leading-relaxed">The vision of the Information Technology Department at our college is to be a leader in educational technology, transforming the college experience by integrating advanced, sustainable, and accessible technology solutions.</p>
              </div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-teal-600">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-6"><i className="ri-rocket-line text-3xl text-white"></i></div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission</h2>
                <p className="text-gray-600 text-base leading-relaxed">The mission of the Information Technology Department is to provide innovative, reliable, and secure technological services and support that enhance the educational, research, and administrative endeavors of our college community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* HOD Section */}
        {loading ? (
          <section className="py-20 bg-gradient-to-br from-teal-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-48 mx-auto"></div>
              </div>
            </div>
          </section>
        ) : (() => {
          const facultyOverrides: Record<string, { designation?: string; email?: string; linkedin_url?: string; qualifications?: string }> = {
            'S.R.Bratheesh': { qualifications: 'B.Tech (IT), M.E (Computer and Communication Engineering), MBA (HR)' },
            'Afrin': { qualifications: 'B.Tech (IT), M.E (CSE)', linkedin_url: 'https://www.linkedin.com/in/umer-afrin-73667575' },
            'Brajith': { designation: 'Assistant Professor', email: 'brajithkumar@dmiengg.edu.in', qualifications: 'M.E (CSE)' },
            'Anto': { qualifications: 'B.Tech (IT), M.E (CSE)' },
            'Dr. Sybi Cynthia J': { designation: 'Assistant Professor & HoD', qualifications: 'M.E., PhD' }
          };

          const applyOverrides = (f: any) => {
            const overrideKey = Object.keys(facultyOverrides).find(key => f.name.includes(key));
            if (overrideKey) {
              return { ...f, ...facultyOverrides[overrideKey] };
            }
            return f;
          };

          const displayHod = (hod ? [hod, ...staff] : staff)
            .map(applyOverrides)
            .find(f => f.designation?.toLowerCase().includes('hod'));

          const displayStaff = (hod ? [hod, ...staff] : staff)
            .map(applyOverrides)
            .filter(f => f.id !== displayHod?.id);

          return (
            <>
              {displayHod && (
                <section className="py-20 bg-gradient-to-br from-teal-50 to-white">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Head of Department</strong></h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto"></div>
                    </div>
                    <div className="max-w-xl mx-auto">
                      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="flex flex-row items-stretch">
                          <div className="w-2/5 relative" style={{ minHeight: '240px' }}>
                            <img
                              src={displayHod.image_url || ''}
                              alt={displayHod.name}
                              className="absolute inset-0 w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="w-3/5 p-4 flex flex-col justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                              <i className="ri-user-star-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{displayHod.name}</h3>
                            <p className="text-teal-600 font-semibold text-sm mb-2">{displayHod.designation}</p>
                            <p className="text-gray-600 text-sm mb-3">{displayHod.qualifications}</p>
                            {displayHod.email && (
                              <a href={`mailto:${displayHod.email}`} className="flex items-start gap-2 text-sm text-gray-500 hover:text-teal-600 transition-colors mb-2">
                                <i className="ri-mail-line flex-shrink-0 mt-0.5"></i>
                                <span className="break-all leading-snug">{displayHod.email}</span>
                              </a>
                            )}
                            {displayHod.linkedin_url && (
                              <a href={displayHod.linkedin_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors">
                                <i className="ri-linkedin-box-fill"></i><span>LinkedIn Profile</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Our Faculty</strong></h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto mb-6"></div>
                  </div>
                  {displayStaff.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {displayStaff.map(faculty => (
                        <div key={faculty.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                          <div className="relative w-full aspect-square overflow-hidden">
                            <img src={faculty.image_url || ''} alt={faculty.name} className="w-full h-full object-cover object-[center_20%]" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-3">
                              <h3 className="text-sm font-bold text-white leading-tight">{faculty.name}</h3>
                              <p className="text-xs text-white/80 mt-0.5">{faculty.designation}</p>
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="flex items-start gap-1.5 mb-2">
                              <p className="text-gray-700 text-xs leading-snug">{faculty.qualifications}</p>
                            </div>
                            {faculty.research_area && <div className="flex items-start gap-1.5 mb-1.5 text-xs text-gray-500"><i className="ri-microscope-line flex-shrink-0 mt-0.5"></i><span>{faculty.research_area}</span></div>}
                            {(faculty.email || faculty.linkedin_url || faculty.cv_url) && (
                              <div className="border-t border-gray-100 mt-3 pt-3 space-y-1.5">
                                {faculty.email && <a href={`mailto:${faculty.email}`} className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-emerald-600 transition-colors"><i className="ri-mail-line text-emerald-600 flex-shrink-0"></i><span className="truncate">{faculty.email}</span></a>}
                                {faculty.linkedin_url && <a href={faculty.linkedin_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 transition-colors"><i className="ri-linkedin-box-fill flex-shrink-0"></i><span>LinkedIn</span></a>}
                                {faculty.cv_url && <a href={faculty.cv_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-700 transition-colors"><i className="ri-file-text-line flex-shrink-0"></i><span>View CV</span></a>}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : <div className="text-center py-12"><p className="text-gray-500">Faculty members will be added soon.</p></div>}
                </div>
              </section>
            </>
          );
        })()}

        <section className="py-20 bg-gradient-to-br from-emerald-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Lab Facilities</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto mb-6"></div>
              <p className="text-gray-600 text-base max-w-4xl mx-auto leading-relaxed">Our Information Technology Lab is a dynamic and innovative space, equipped with the latest technology and resources to provide students with a rich and immersive learning experience.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: 'ri-computer-line', color: 'from-emerald-500 to-emerald-600', title: 'Advanced Technology Infrastructure', desc: 'High-performance computers, state-of-the-art servers, and cutting-edge networking equipment.' },
                { icon: 'ri-cloud-line', color: 'from-teal-500 to-teal-600', title: 'Virtualization and Cloud Access', desc: 'Extensive virtualization capabilities and cloud service integration for complex IT environments.' },
                { icon: 'ri-shield-check-line', color: 'from-emerald-500 to-emerald-600', title: 'Cybersecurity Focus', desc: 'Dedicated cybersecurity resources for network security, ethical hacking, and threat assessment.' },
                { icon: 'ri-code-box-line', color: 'from-teal-500 to-teal-600', title: 'Software Development Lifecycle', desc: 'Equipped with IDEs, version control systems, and debugging tools for complete software development.' }
              ].map((f, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-lg flex items-center justify-center mb-4`}><i className={`${f.icon} text-2xl text-white`}></i></div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-96">
                <img src="https://image2url.com/r2/default/images/1775840432785-896d3d9d-1ae8-4545-8bf0-7ffbc668b97a.png" alt="IT Lab" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">IT Lab</h3>
                  <p className="text-emerald-100 text-base">State-of-the-art facilities for hands-on learning and innovation</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer enquiryOpen={enquiryOpen} setEnquiryOpen={setEnquiryOpen} />
    </div>
  );
}