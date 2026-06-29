import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useDepartmentFaculty } from '../../../hooks/useDepartmentFaculty';

export default function EEEPage() {
  const [scrolled, setScrolled] = useState(false);
  const { hod, staff, loading } = useDepartmentFaculty('EEE');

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
        <img src="https://image2url.com/r2/default/images/1775892173771-93fbd1ff-b8e6-4265-803a-3826dd054e63.png" alt="EEE" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-orange-700/80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="ri-flashlight-line text-5xl text-white"></i>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4"><strong>Electrical &amp; Electronics Engineering</strong></h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">Powering innovation through electrical systems, renewable energy, and advanced power electronics</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-white to-slate-50">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>About the Department</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-500 mx-auto"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-gray-700 leading-relaxed text-base">The Department of Electrical and Electronics Engineering was established in the year 2010 with the intake of 60 students, as one of the core Engineering branches which is vibrant and dynamic. The department aims to contribute significantly to technological progress and address contemporary challenges in the electrical and electronic engineering domains. The department provides students with a robust foundation in both theoretical principles and functional applications, preparing them for successful careers in industry, academia, and research institutions.</p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-amber-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-amber-600">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-eye-line text-3xl text-white"></i>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Vision</h2>
                <p className="text-gray-600 text-base leading-relaxed">To stand as a foremost and values-driven department dedicated to achieving excellence in the preparation of students, equipping them to emerge as adept and responsible engineers possessing both employability and entrepreneurial skills.</p>
              </div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-orange-600">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-rocket-line text-3xl text-white"></i>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission</h2>
                <div className="space-y-4">
                  {['To establish quality education in electrical Engineering by imparting in depth knowledge to students with ample hands on experience.','To train students with state of art technologies to meet the global emerging challenges by adopting outcome based education & industry institute interaction.','To create conducive academic and social environment to groom students as worthy citizens.'].map((m, i) => (
                    <div key={i} className="flex items-start">
                      <i className="ri-checkbox-circle-fill text-amber-600 text-xl mr-3 mt-1 flex-shrink-0"></i>
                      <p className="text-gray-600 text-base">{m}</p>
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
        ) : hod ? (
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
                        src={hod.image_url || ''}
                        alt={hod.name}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="w-3/5 p-4 flex flex-col justify-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                        <i className="ri-user-star-line text-2xl text-white"></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{hod.name}</h3>
                      <p className="text-teal-600 font-semibold text-sm mb-2">{hod.designation}</p>
                      <p className="text-gray-600 text-sm mb-3">{hod.qualifications}</p>
                      {hod.email && (
                        <a href={`mailto:${hod.email}`} className="flex items-start gap-2 text-sm text-gray-500 hover:text-teal-600 transition-colors mb-2">
                          <i className="ri-mail-line flex-shrink-0 mt-0.5"></i>
                          <span className="break-all leading-snug">{hod.email}</span>
                        </a>
                      )}
                      {hod.linkedin_url && (
                        <a href={hod.linkedin_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors">
                          <i className="ri-linkedin-box-fill"></i><span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}


        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Our Faculty</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-500 mx-auto mb-6"></div>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{[1,2,3,4].map(i=><div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"><div className="aspect-square bg-gray-200"></div><div className="p-4"><div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div></div></div>)}</div>
            ) : staff.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {staff.map(faculty => (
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
                      {(faculty.email  || faculty.linkedin_url || faculty.cv_url) && (
                        <div className="border-t border-gray-100 mt-3 pt-3 space-y-1.5">
                          {faculty.email && <a href={`mailto:${faculty.email}`} className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-amber-600 transition-colors"><i className="ri-mail-line text-amber-600 flex-shrink-0"></i><span className="truncate">{faculty.email}</span></a>}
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

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Program Outcomes</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-500 mx-auto mb-6"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: 'ri-book-open-line', title: 'Engineering Knowledge', description: 'Apply the knowledge of mathematics, science, engineering fundamentals to solve complex problems.' },
                { icon: 'ri-search-line', title: 'Problem Analysis', description: 'Identify, formulate, review research literature, and analyze complex engineering problems.' },
                { icon: 'ri-lightbulb-line', title: 'Development of Solutions', description: 'Design solutions for complex engineering problems considering public health and safety.' },
                { icon: 'ri-flask-line', title: 'Conduct Investigations', description: 'Use research-based knowledge and methods including design of experiments and data analysis.' },
                { icon: 'ri-tools-line', title: 'Modern Tool Usage', description: 'Create, select, and apply appropriate techniques, resources, and modern engineering tools.' },
                { icon: 'ri-group-line', title: 'The Engineer and Society', description: 'Apply reasoning to assess societal, health, safety, legal and cultural issues.' },
                { icon: 'ri-leaf-line', title: 'Environment and Sustainability', description: 'Understand the impact of engineering solutions in societal and environmental contexts.' },
                { icon: 'ri-shield-check-line', title: 'Ethics', description: 'Apply ethical principles and commit to professional ethics and responsibilities.' },
                { icon: 'ri-team-line', title: 'Individual and Team Work', description: 'Function effectively as an individual, and as a member or leader in diverse teams.' },
                { icon: 'ri-chat-3-line', title: 'Communication', description: 'Communicate effectively on complex engineering activities with the engineering community.' },
                { icon: 'ri-briefcase-line', title: 'Project Management', description: 'Apply engineering and management principles to manage projects in multidisciplinary environments.' },
                { icon: 'ri-graduation-cap-line', title: 'Life-long Learning', description: 'Recognize the need for and engage in independent and life-long learning.' }
              ].map((outcome, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                    <i className={`${outcome.icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{outcome.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{outcome.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-amber-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>EEE Lab Facilities</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-500 mx-auto mb-6"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { name: 'Control Systems Lab', desc: 'Equipped with modern control kits and simulation software for designing and implementing control systems.' },
                { name: 'Power Systems Lab', desc: 'Featuring advanced power system simulators and testing equipment for analysis and operation of electrical power systems.' },
                { name: 'Power Electronics Lab', desc: 'Outfitted with cutting-edge power electronic devices for exploring conversion and control of electrical power.' },
                { name: 'Electrical Machines Lab', desc: 'Equipped with various electrical machines and diagnostic tools for testing motors, generators, and transformers.' }
              ].map((lab, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="p-6 border-l-4 border-amber-500">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{lab.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{lab.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3"><strong>Achievements</strong></h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-500 mx-auto"></div>
            </div>
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex items-start">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-500 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                  <i className="ri-trophy-line text-3xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">TNSCST Funding Achievement</h3>
                  <p className="text-gray-700 text-base leading-relaxed">A standout project by the 2018-2019 final year EEE students received prestigious funding from <strong>Tamil Nadu State Council for Science &amp; Technology (TNSCST)</strong>. Their groundbreaking work showcased innovation and excellence, highlighting students' dedication and the impactful support from TNSCST.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}