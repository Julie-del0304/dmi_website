import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useDepartmentFaculty } from '../../../hooks/useDepartmentFaculty';

export default function MechanicalPage() {
  const [scrolled, setScrolled] = useState(false);
  const { hod, staff, loading } = useDepartmentFaculty('MECH');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Navbar scrolled={scrolled} />
      <div className="pt-[72px] 2xl:pt-[120px]" />
      <div className="relative h-96 overflow-hidden">
        <img src="https://image2url.com/r2/default/images/1775892425529-49f5a06b-e029-4430-930c-940d0456fde4.png" alt="Mechanical Engineering" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-gray-700/80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6"><i className="ri-settings-3-line text-5xl text-white"></i></div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4"><strong>Mechanical Engineering</strong></h1>
            <p className="text-xl text-slate-100 max-w-3xl mx-auto">Building the future through design, manufacturing, and innovative mechanical systems</p>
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
                <p className="mb-6">The Mechanical Engineering Department at DMI Engineering College, established in 2009, is a premier center for learning and innovation. The department boasts a team of well-qualified and experienced faculty, with 80% holding Ph.D. degrees. They are dedicated to providing a comprehensive education that combines technical training with ethical, moral, and spiritual development.</p>
                <p className="mb-6">The department focuses on cutting-edge areas like robotics, Drone technology, and sustainable energy. It has forged strong industry connections through MOUs with organizations such as TUV Rehinland, Ford India, and Garuda Aerospace.</p>
                <p>Students develop problem-solving skills, critical thinking, and collaboration, making them highly sought after by top companies.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {[
                  { icon: 'ri-graduation-cap-line', value: '80%', label: 'Faculty with Ph.D. Degrees' },
                  { icon: 'ri-building-line', value: '3+', label: 'Industry MOUs' },
                  { icon: 'ri-calendar-line', value: '2009', label: 'Year Established' }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-6 bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-gray-500 rounded-xl flex items-center justify-center mx-auto mb-4"><i className={`${stat.icon} text-3xl text-white`}></i></div>
                    <h3 className="text-2xl font-bold text-slate-700 mb-2">{stat.value}</h3>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-slate-600">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center mb-6"><i className="ri-eye-line text-3xl text-white"></i></div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Vision</h2>
                <p className="text-gray-600 text-base leading-relaxed">To foster an enriching learning environment that cultivates innovation, entrepreneurship and competence among Mechanical Engineering graduates, while concurrently nurturing meaningful connections with communities.</p>
              </div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-gray-600">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center mb-6"><i className="ri-rocket-line text-3xl text-white"></i></div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission</h2>
                <div className="space-y-4">
                  {['To implement a comprehensive educational framework that fosters a culture of innovation and entrepreneurship.', 'To deliver a rigorous and industry-relevant curriculum that equips graduates with knowledge and skills for diverse professional environments.', 'To facilitate meaningful interactions between students, faculty and local communities to address societal needs.'].map((m, i) => (
                    <div key={i} className="flex items-start">
                      <i className="ri-checkbox-circle-fill text-slate-600 text-xl mr-3 mt-1 flex-shrink-0"></i>
                      <p className="text-gray-600 text-base leading-relaxed">{m}</p>
                    </div>
                  ))}
                </div>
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
          const facultyOverrides: Record<string, { designation?: string; email?: string; linkedin_url?: string }> = {
            'Dr.C.Mahil Loo Christopher': { designation: 'Associate Professor & HoD', email: 'mahil@dmiengg.edu.in', linkedin_url: 'https://www.linkedin.com/in/mahil-christopher-16449b3ab' },
            'Dr.K.Hari Ram': { designation: 'Professor', linkedin_url: 'https://www.linkedin.com/in/hari-ram-15b767131' },
            'Mr.K.Sanu Kailordson': { designation: 'Assistant Professor', linkedin_url: 'https://www.linkedin.com/in/sanu-kailordson' },
            'K.Sanu Kailordson': { designation: 'Assistant Professor', linkedin_url: 'https://www.linkedin.com/in/sanu-kailordson' },
            'Mr.J.Jesumanen': {  designation: 'Professor' ,linkedin_url: 'https://www.linkedin.com/in/jesu-manen-397a6a1b2' },
            'Mr.T.S.Vignesh': { linkedin_url: 'https://www.linkedin.com/in/vignesh-ts-224107129' }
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
                          <div className="w-2/5 relative overflow-hidden rounded-l-2xl" style={{ minHeight: '240px' }}>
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

              <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Our Faculty</strong></h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-slate-600 to-gray-500 mx-auto mb-6"></div>
                  </div>
                  {displayStaff.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {[...displayStaff].sort((a, b) => {
                        const order = [
                          'Dr.K.Hari Ram',
                          'Mr.K.Sanu Kailordson',
                          'Mr.J.Jesumanen',
                          'Mr.B.Tamilvanan',
                          'Mr.P.Asirvathappan',
                          'Mr.T.S.Vignesh'
                        ];
                        const indexA = order.findIndex(name => a.name.includes(name));
                        const indexB = order.findIndex(name => b.name.includes(name));
                        return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
                      }).map(faculty => (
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
                                {faculty.email && <a href={`mailto:${faculty.email}`} className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-slate-600 transition-colors"><i className="ri-mail-line text-slate-600 flex-shrink-0"></i><span className="truncate">{faculty.email}</span></a>}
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

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Program Outcomes</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-slate-600 to-gray-500 mx-auto mb-6"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: 'ri-book-open-line', title: 'Engineering Knowledge', description: 'Apply the knowledge of mathematics, science, and engineering fundamentals to solve complex engineering problems.' },
                { icon: 'ri-search-line', title: 'Problem Analysis', description: 'Identify, formulate, review research literature, and analyze complex engineering problems.' },
                { icon: 'ri-lightbulb-line', title: 'Development of Solutions', description: 'Design solutions for complex engineering problems considering public health, safety, and environmental factors.' },
                { icon: 'ri-flask-line', title: 'Conduct Investigations', description: 'Use research-based knowledge and methods including design of experiments and data analysis.' },
                { icon: 'ri-tools-line', title: 'Modern Tool Usage', description: 'Create, select, and apply appropriate techniques, resources, and modern engineering tools.' },
                { icon: 'ri-community-line', title: 'Engineer and Society', description: 'Apply reasoning to assess societal, health, safety, legal and cultural issues relevant to engineering.' },
                { icon: 'ri-leaf-line', title: 'Environment and Sustainability', description: 'Understand the impact of engineering solutions and the need for sustainable development.' },
                { icon: 'ri-shield-check-line', title: 'Ethics', description: 'Apply ethical principles and commit to professional ethics and responsibilities.' },
                { icon: 'ri-team-line', title: 'Individual and Team Work', description: 'Function effectively as an individual, and as a member or leader in diverse teams.' },
                { icon: 'ri-chat-3-line', title: 'Communication', description: 'Communicate effectively on complex engineering activities with the engineering community.' },
                { icon: 'ri-briefcase-line', title: 'Project Management', description: 'Apply engineering and management principles to manage projects in multidisciplinary environments.' },
                { icon: 'ri-book-read-line', title: 'Life-long Learning', description: 'Recognize the need for and engage in independent and life-long learning.' }
              ].map((outcome, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-slate-500 to-gray-600 rounded-xl flex items-center justify-center mb-4">
                    <i className={`${outcome.icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{outcome.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{outcome.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Lab Facilities</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-slate-600 to-gray-500 mx-auto mb-6"></div>
            </div>
            <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl mb-12">
              <img src="https://image2url.com/r2/default/images/1775892425529-49f5a06b-e029-4430-930c-940d0456fde4.png" alt="All Academic Labs" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-4xl font-bold text-white mb-2">All Academic Labs</h3>
                <p className="text-slate-200 text-lg">Comprehensive facilities for hands-on learning and innovation</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { name: 'CAD Lab', desc: 'Equipped with high-performance computers and advanced software for computer-aided design, enabling precise engineering drawings and simulations.' },
                { name: 'Dynamics Lab', desc: 'Featuring modern instrumentation and tools to study the motion and forces on mechanical systems.' },
                { name: 'Machine Lab', desc: 'Outfitted with various machines for hands-on experience in manufacturing processes including milling, drilling, and grinding.' },
                { name: 'Lathe Work Lab', desc: 'Equipped with several types of lathes and accessories for practicing turning operations and machining.' },
                { name: 'Mechatronics Lab', desc: 'Combining mechanical, electronic, computer, and control engineering for developing and testing automated systems and smart technologies.' }
              ].map((lab, i) => (
                <div key={i} className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${i === 4 ? 'md:col-span-2' : ''}`}>
                  <div className="p-6 border-l-4 border-slate-500">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{lab.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{lab.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}