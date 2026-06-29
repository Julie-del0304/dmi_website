
import { useEffect, useState } from 'react';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function DistinguishedAlumniPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const alumni = [
    { name: 'Rajesh Kumar', batch: '2010', dept: 'CSE', role: 'Senior Software Engineer', company: 'Google, USA', achievement: 'Led the development of core search infrastructure serving billions of users globally.', img: 'https://image2url.com/r2/default/images/1775893888715-2ca5ec7e-c8b9-4d4d-af3b-e580a5241e36.jpg' },
    { name: 'Priya Suresh', batch: '2012', dept: 'ECE', role: 'VLSI Design Engineer', company: 'Qualcomm, Bangalore', achievement: 'Holds 3 patents in semiconductor design and received the Young Innovator Award 2022.', img: 'https://image2url.com/r2/default/images/1775894103108-c9f5a6ad-31dc-4c4e-86b4-cfb9037e7ebd.jpg' },
    { name: 'Arun Selvam', batch: '2008', dept: 'Mechanical', role: 'Project Manager', company: 'L&T Construction, Chennai', achievement: 'Managed infrastructure projects worth over ₹500 crore across Tamil Nadu.', img: 'https://image2url.com/r2/default/images/1775894029582-c7629064-a76c-4310-ac2e-7a6c4c5570b4.jpg' },
    { name: 'Deepa Nair', batch: '2014', dept: 'IT', role: 'Data Scientist', company: 'Amazon, Hyderabad', achievement: 'Published 5 research papers in AI/ML and mentors 200+ students through online platforms.', img: 'https://image2url.com/r2/default/images/1775893990340-16599fb0-7f07-4e86-a808-d5ed112be6e2.jpg' },
    { name: 'Karthik Rajan', batch: '2011', dept: 'EEE', role: 'Electrical Systems Lead', company: 'BHEL, Trichy', achievement: 'Contributed to the design of power distribution systems for 3 major power plants in India.', img: 'https://imgs.search.brave.com/XYe8l4qmIuQ2_Ena9OsRsR7VrNdfSboIxoFjBhRof2s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyNC8w/My8zMS8wNS8wMC9h/aS1nZW5lcmF0ZWQt/ODY2NTk5Nl8xMjgw/LmpwZw' },
    { name: 'Meena Chandran', batch: '2016', dept: 'AI & DS', role: 'AI Research Scientist', company: 'Microsoft Research, Bangalore', achievement: 'Developed NLP models used in Microsoft Office suite, impacting millions of users worldwide.', img: 'https://image2url.com/r2/default/images/1775893816931-489a688c-6e16-4de6-a932-b02ff960eb12.jpg' },
  ];

  const departments = ['All', 'CSE', 'IT', 'AI & DS', 'ECE', 'EEE', 'Mechanical'];
  const filtered = activeFilter === 'All' ? alumni : alumni.filter(a => a.dept === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      <div className="pt-24">
        <div className="bg-gradient-to-r from-amber-600 to-orange-500 py-14 px-8">
          <div className="max-w-7xl mx-auto">
            <nav className="text-sm text-amber-200 mb-2">
              <span>Home</span> <span className="mx-2">/</span>
              <span>Alumni</span> <span className="mx-2">/</span>
              <span className="text-white font-medium">Distinguished Alumni</span>
            </nav>
            <h1 className="text-4xl font-bold text-white">Distinguished Alumni</h1>
            <p className="text-amber-100 mt-2">Celebrating the achievements of our proud graduates who are making a difference worldwide</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {departments.map(dept => (
              <button key={dept} onClick={() => setActiveFilter(dept)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${activeFilter === dept ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-600'}`}>
                {dept}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((person, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md mb-4">
                    <img src={person.img} alt={person.name} className="w-full h-full object-cover object-top" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{person.name}</h3>
                  <p className="text-sm text-amber-600 font-medium">{person.role}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{person.company}</p>
                  <div className="flex gap-2 mt-3">
                    <span className="bg-sky-100 text-sky-700 text-xs px-2 py-0.5 rounded-full">{person.dept}</span>
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">Batch {person.batch}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-2">
                    <i className="ri-award-line text-amber-500 text-lg flex-shrink-0 mt-0.5"></i>
                    <p className="text-sm text-slate-600 leading-relaxed">{person.achievement}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
