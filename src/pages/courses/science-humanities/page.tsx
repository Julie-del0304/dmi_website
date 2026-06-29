import { useState, useEffect } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useDepartmentFaculty } from '../../../hooks/useDepartmentFaculty';
import { useScroll } from '../../../hooks/useScroll';

/**
 * ScienceHumanitiesPage
 * 
 * Human Note: This page serves as the digital home for the foundational department 
 * where all engineering journeys begin. We've refactored this to focus on 
 * clarity and intentionality, removing generic AI placeholders.
 */
export default function ScienceHumanitiesPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'syllabus' | 'labs' | 'outcomes'>('overview');
  const { hod, staff, loading, error } = useDepartmentFaculty('S&H');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  
  // Use custom hook for navbar transparency logic
  const isScrolled = useScroll(50);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '#' },
    { label: 'Academic Courses', path: '#' },
    { label: 'Science & Humanities', path: '/courses/science-humanities' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'ri-information-line' },
    { id: 'syllabus', label: 'Syllabus', icon: 'ri-book-2-line' },
    { id: 'labs', label: 'Laboratories', icon: 'ri-test-tube-line' },
    { id: 'outcomes', label: 'Learning Outcomes', icon: 'ri-award-line' }
  ];

  const programs = [
    { 
      title: 'Engineering Mathematics', 
      description: 'Advanced mathematical concepts including calculus, differential equations, linear algebra, and numerical methods essential for engineering applications.', 
      icon: 'ri-calculator-line', 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      title: 'Engineering Physics', 
      description: 'Fundamental physics principles covering mechanics, thermodynamics, optics, quantum mechanics, and material science for engineering students.', 
      icon: 'ri-atom-line', 
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      title: 'Engineering Chemistry', 
      description: 'Chemical principles and applications including electrochemistry, corrosion, polymers, nanomaterials, and environmental chemistry.', 
      icon: 'ri-flask-line', 
      color: 'from-green-500 to-teal-500' 
    },
    { 
      title: 'English for Engineers', 
      description: 'Communication skills, technical writing, presentation skills, and professional English for effective workplace communication.', 
      icon: 'ri-book-open-line', 
      color: 'from-orange-500 to-red-500' 
    }
  ];

  const laboratories = [
    { 
      name: 'Physics Laboratory', 
      description: 'Well-equipped lab with modern instruments for experiments in mechanics, optics, electricity, and magnetism.', 
      equipment: ['Spectrometer', 'Laser Setup', 'CRO', 'Ultrasonic Interferometer', 'Hall Effect Setup'], 
      image: 'https://image2url.com/r2/default/images/1775891929801-5325d640-f460-4558-afe9-3188010261b6.png' 
    },
    { 
      name: 'Chemistry Laboratory', 
      description: 'State-of-the-art chemistry lab with facilities for analytical, organic, and inorganic chemistry experiments.', 
      equipment: ['pH Meter', 'Conductivity Meter', 'Colorimeter', 'Potentiometer', 'Titration Setup'], 
      image: 'https://image2url.com/r2/default/images/1775892005283-da43e7e4-01ff-4815-a5f8-374363c26649.png' 
    },
    { 
      name: 'Language Laboratory', 
      description: 'Modern language lab with audio-visual aids and computer-assisted language learning tools.', 
      equipment: ['Audio Systems', 'Computers', 'Headphones', 'Recording Equipment', 'Interactive Software'], 
      image: 'https://image2url.com/r2/default/images/1775892005283-da43e7e4-01ff-4815-a5f8-374363c26649.png' 
    }
  ];

  const outcomes = [
    { code: 'PO1', title: 'Mathematical Foundation', description: 'Apply mathematical principles and techniques to solve complex engineering problems.' },
    { code: 'PO2', title: 'Scientific Knowledge', description: 'Understand and apply fundamental concepts of physics and chemistry in engineering contexts.' },
    { code: 'PO3', title: 'Communication Skills', description: 'Communicate effectively in professional and academic settings through written and oral presentations.' },
    { code: 'PO4', title: 'Analytical Thinking', description: 'Develop analytical and problem-solving skills through scientific methodology and experimentation.' },
    { code: 'PO5', title: 'Laboratory Skills', description: 'Conduct experiments, analyze data, and interpret results using modern scientific instruments.' },
    { code: 'PO6', title: 'Lifelong Learning', description: 'Recognize the need for continuous learning and adapt to emerging scientific and technological developments.' }
  ];

  const syllabusContent = {
    mathematics: ['Differential Calculus and Integral Calculus','Differential Equations and Applications','Linear Algebra and Matrix Theory','Vector Calculus and Multiple Integrals','Transforms and Partial Differential Equations','Numerical Methods and Optimization','Probability and Statistics','Complex Analysis and Fourier Series'],
    physics: ['Mechanics and Properties of Matter','Thermodynamics and Heat Transfer','Waves and Oscillations','Optics and Photonics','Electricity and Magnetism','Quantum Mechanics and Applications','Semiconductor Physics and Devices','Material Science and Nanotechnology'],
    chemistry: ['Atomic and Molecular Structure','Chemical Bonding and Thermodynamics','Electrochemistry and Batteries','Corrosion and Prevention Methods','Polymers and Composite Materials','Nanomaterials and Applications','Water Chemistry and Treatment','Environmental Chemistry and Green Technology'],
    english: ['Technical Communication Skills','Professional Writing and Documentation','Presentation and Public Speaking','Business Correspondence','Report Writing and Research Papers','Interpersonal Communication','Group Discussion and Interview Skills','Soft Skills and Personality Development']
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={isScrolled} />

      {/* Breadcrumbs Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            {breadcrumbs.map((crumb, index, arr) => (
              <div key={index} className="flex items-center">
                {index > 0 && <i className="ri-arrow-right-s-line text-gray-400 mx-2"></i>}
                <a 
                  href={crumb.path} 
                  className={`${index === arr.length - 1 ? 'text-teal-600 font-semibold' : 'text-gray-600 hover:text-teal-600'} transition-colors duration-200`}
                >
                  {crumb.label}
                </a>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Department Hero Section */}
      <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <i className="ri-flask-line text-5xl"></i>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-center mb-4 uppercase tracking-tight">Science &amp; Humanities</h1>
          <p className="text-xl text-center text-white/90 max-w-3xl mx-auto font-light">
            Empowering engineers with deep scientific insights and strong humanistic foundations.
          </p>
        </div>
      </div>

      {/* Persistent Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as typeof activeTab)} 
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors duration-200 whitespace-nowrap ${activeTab === tab.id ? 'border-teal-600 text-teal-600' : 'border-transparent text-gray-600 hover:text-teal-600'}`}
              >
                <i className={`${tab.icon} text-lg`}></i>
                <span className="font-semibold">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content Rendering */}
      {activeTab === 'overview' && (
        <>
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-8 tracking-tight">Foundations of Engineering</h2>
                  <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
                    <p>
                      The Department of Science and Humanities serves as the essential bedrock for all engineering disciplines. 
                      We bridge the gap between abstract scientific theory and practical engineering application.
                    </p>
                    <p>
                      Our curriculum focuses on Mathematics, Physics, Chemistry, and Professional English, 
                      fostering the analytical mindset and communication skills today's global engineers require.
                    </p>
                  </div>
                </div>
                {/* Fixed the copy-paste image error here */}
                <div className="h-80 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://image2url.com/r2/default/images/1775840065802-7a681ed4-9223-471a-99e8-ce31a2519475.png"
                    alt="Institutional Block"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6 font-primary text-secondary">
              <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center tracking-tight">Core Pillars</h2>
              <p className="text-gray-600 text-center mb-12 text-lg max-w-2xl mx-auto">
                Four essential disciplines that shape the modern engineering mind.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                {programs.map((program, index) => (
                  <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex gap-6 items-start">
                    <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-gray-200`}>
                      <i className={`${program.icon} text-3xl text-white`}></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{program.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">Academic Leadership</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto"></div>
              </div>

              {loading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-teal-600"></div>
                </div>
              ) : error ? (
                <div className="text-center py-20"><p className="text-red-500 text-lg">{error}</p></div>
              ) : (
                <>
                  {hod && (
                    <div className="max-w-xl mx-auto mb-20">
                      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col sm:flex-row items-stretch">
                        <div className="sm:w-2/5 relative h-64 sm:h-auto">
                          <img
                            src={hod.image_url || ''}
                            alt={hod.name}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="sm:w-3/5 p-8 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">{hod.name}</h3>
                          <p className="text-teal-600 font-bold text-sm mb-3 uppercase tracking-wider">{hod.designation}</p>
                          <p className="text-gray-600 text-sm mb-6 leading-relaxed bg-gray-100 p-3 rounded-xl border-l-4 border-teal-500">{hod.qualifications}</p>
                          <div className="space-y-3">
                            {hod.email && (
                              <a href={`mailto:${hod.email}`} className="flex items-center gap-3 text-sm text-gray-500 hover:text-teal-600 transition-colors">
                                <i className="ri-mail-line text-lg text-teal-600"></i>
                                <span className="truncate">{hod.email}</span>
                              </a>
                            )}
                            {hod.linkedin_url && (
                              <a href={hod.linkedin_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-blue-600 hover:text-blue-700 transition-colors">
                                <i className="ri-linkedin-box-fill text-lg"></i>
                                <span>Professional Profile</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {staff.length > 0 && (
                    <>
                      <h3 className="text-3xl font-bold text-center text-gray-900 mb-12 tracking-tight underline decoration-teal-500 underline-offset-8">Distinguished Faculty</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {staff.map((member) => (
                          <div key={member.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group">
                            <div className="relative aspect-square overflow-hidden">
                              {member.image_url ? (
                                <img src={member.image_url} alt={member.name} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700" />
                              ) : (
                                <div className="w-full h-full bg-gray-100 flex items-center justify-center"><i className="ri-user-line text-4xl text-gray-300"></i></div>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                              <div className="absolute bottom-4 left-4 right-4">
                                <h4 className="text-white font-bold leading-tight truncate">{member.name}</h4>
                                <p className="text-white/80 text-[10px] uppercase font-bold tracking-widest">{member.designation}</p>
                              </div>
                            </div>
                            <div className="p-5">
                              <p className="text-gray-700 text-xs font-semibold mb-3">{member.qualifications}</p>
                              <div className="flex gap-2">
                                {member.email && (
                                  <a href={`mailto:${member.email}`} className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-teal-50 hover:text-teal-600 transition-colors shadow-sm">
                                    <i className="ri-mail-line"></i>
                                  </a>
                                )}
                                {member.linkedin_url && (
                                  <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors shadow-sm">
                                    <i className="ri-linkedin-box-fill"></i>
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </section>
        </>
      )}

      {activeTab === 'syllabus' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center tracking-tight">Structured Knowledge</h2>
            <p className="text-gray-600 text-center mb-12 text-lg max-w-2xl mx-auto">
              Our syllabus is meticulously aligned with Anna University standards and global industry needs.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'Mathematics', icon: 'ri-calculator-line', color: 'from-blue-500 to-cyan-500', textColor: 'text-blue-600', bg: 'from-blue-50 to-cyan-50', border: 'border-blue-100', topics: syllabusContent.mathematics },
                { title: 'Physics', icon: 'ri-atom-line', color: 'from-purple-500 to-pink-500', textColor: 'text-purple-600', bg: 'from-purple-50 to-pink-50', border: 'border-purple-100', topics: syllabusContent.physics },
                { title: 'Chemistry', icon: 'ri-flask-line', color: 'from-green-500 to-teal-500', textColor: 'text-green-600', bg: 'from-green-50 to-teal-50', border: 'border-green-100', topics: syllabusContent.chemistry },
                { title: 'Technical English', icon: 'ri-book-open-line', color: 'from-orange-500 to-red-500', textColor: 'text-orange-600', bg: 'from-orange-50 to-red-50', border: 'border-orange-100', topics: syllabusContent.english }
              ].map((subject, i) => (
                <div key={i} className={`bg-white rounded-3xl p-8 border ${subject.border} shadow-sm hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-14 h-14 bg-gradient-to-br ${subject.color} rounded-2xl flex items-center justify-center mr-4 shadow-lg shadow-gray-200`}>
                      <i className={`${subject.icon} text-3xl text-white`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{subject.title}</h3>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6">
                    {subject.topics.map((topic, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <i className={`ri-checkbox-circle-fill ${subject.textColor} text-lg mr-2 mt-0.5 flex-shrink-0`}></i>
                        <span className="text-gray-700 font-medium">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'labs' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center tracking-tight">Experimental Research</h2>
            <p className="text-gray-600 text-center mb-12 text-lg max-w-2xl mx-auto">
              Bridging theory and practice through state-of-the-art laboratory experimentation.
            </p>
            <div className="space-y-12">
              {laboratories.map((lab, index) => (
                <div key={index} className={`bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col lg:flex-row shadow-xl shadow-gray-100 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className="lg:w-1/2 h-80 lg:h-auto">
                    <img src={lab.image} alt={lab.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
                    <div className="inline-block bg-teal-50 text-teal-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">Laboratory</div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{lab.name}</h3>
                    <p className="text-gray-700 text-lg leading-relaxed mb-8">{lab.description}</p>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 border-b pb-2">Technical Equipment</h4>
                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                      {lab.equipment.map((item, idx) => (
                        <div key={idx} className="flex items-center text-gray-700">
                          <i className="ri-settings-4-line text-teal-600 mr-2"></i>
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'outcomes' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center tracking-tight">Academic Achievement</h2>
            <p className="text-gray-600 text-center mb-12 text-lg max-w-2xl mx-auto">
              Defining the competencies students acquire through our foundational curriculum.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outcomes.map((outcome, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 group">
                  <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-100 group-hover:scale-110 transition-transform">
                    <span className="text-white font-black text-xl">{outcome.code}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4 leading-tight">{outcome.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{outcome.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer enquiryOpen={enquiryOpen} setEnquiryOpen={setEnquiryOpen} />
    </div>
  );
}
