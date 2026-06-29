export interface ResearchColumn {
  key: string;
  label: string;
}

export type ResearchRow = Record<string, string>;

export interface ResearchSection {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: string;
  accent: string;
  columns: ResearchColumn[];
  rows: ResearchRow[];
}

export interface RemunerationSection {
  id: string;
  title: string;
  total: string;
  columns: ResearchColumn[];
  rows: ResearchRow[];
}

export const researchSourceNotes = {
  "academicYear": "June 2025 - March 2026",
  "source": "Google Sheet: 1uRI6G2EReaQWU3YWGsrt5tYAEySNnbWdhC7rKWSXzcA",
  "fundedProjectsTitle": "3.1.1 Grants received from Government and non-governmental agencies for research projects / endowments in the institution during the Academic year June2025- Mar2026 (INR in Lakhs)",
  "journalTitle": "3.3.1 Number of papers published in national/ international conference proceedings per teacher during the Academic year June2025-March 2026",
  "conferenceTitle": "3.3.2 Number of books and chapters in edited volumes/books published and papers published in national/ international conference proceedings per teacher during the Academic year June2025-March 2026"
};

export const fundedProjects = [
  {
    "project": "Novel applications from Palmyra Palm tree fiber\nusing fiber reinforced polymer matrix material and developing entrepreneurship and\nemployability",
    "investigator": "Dr.S.Regupathy",
    "department": "S&H",
    "year": "August 2025-2026",
    "amount": "1",
    "duration": "6 Months",
    "agency": "UBA 2.0",
    "type": "Government"
  },
  {
    "project": "ATAL offline FDP on AI for Edge computing in IOT devices",
    "investigator": "Dr Abhisha Mano, Dr C Pratheeba",
    "department": "ECE",
    "year": "2025-2026(7/7/25 to 12/7/25)",
    "amount": "3.5",
    "duration": "6 days",
    "agency": "AICTE- Training and Learning Academy",
    "type": "Government"
  },
  {
    "project": "Carbon Capture Technology- An equipment and process involved in capture of greenhouse gases into a valuable building material",
    "investigator": "Dr.S.Regupathy; Dr.A.Albert Raj \nMr.Sachin",
    "department": "S&H; ECE & CSE",
    "year": "2025-2026",
    "amount": "0.8",
    "duration": "1 year",
    "agency": "TNSCST",
    "type": "Government"
  },
  {
    "project": "Investigating the attractiveness of piknet device to salt water",
    "investigator": "Dr.K.Hari Ram",
    "department": "Mech",
    "year": "2025-2026",
    "amount": "0.075",
    "duration": "6 months",
    "agency": "TNSCST",
    "type": "Government"
  }
];

export const patents = [
  {
    "no": "1",
    "faculty": "Dr.M.Antony Freeda Rani , Mr.Binu Packia Ananth, Mrs.P.S Meenambikai, Mrs.N.Anita Femilin, Mrs.Jenibha Joshi ",
    "status": "Published ",
    "monthYear": "13/03/2026",
    "patentNumber": "202641024393 A",
    "title": "AI - DRIVEN ENERGY STORAGE OPTIMIZATION SYSTEM FOR MICROGRID APPLICATIONS ",
    "department": "EEE "
  },
  {
    "no": "2",
    "faculty": "Dr. Sybi Cynthia J",
    "status": "Published ",
    "monthYear": "13/03/2026",
    "patentNumber": "",
    "title": "Modular Head Mounted  Headset with Adaptive Ergonomic Fit",
    "department": "IT"
  },
  {
    "no": "3",
    "faculty": "MONISHA RAJU Y V, Nishanthi R, P Raja Kala, T Raju, D R Sindu, J Stephy Christina, A Dhanya Raj, Sheeba D",
    "status": "published ",
    "monthYear": "13/02/2026",
    "patentNumber": "",
    "title": "DEEP LEARNING SYSTEM FOR PREDICTIVE THREAT DETECTION IN CLOUD ENVIRONMENTS",
    "department": "CSE"
  },
  {
    "no": "4",
    "faculty": "Mrs. Annabel Shimi S P",
    "status": "published ",
    "monthYear": "30/01/2026",
    "patentNumber": "202614003308A",
    "title": "Advanced AI Model for Workforce Performance Improvement  Using Behavioral Analytics",
    "department": "IT"
  },
  {
    "no": "5",
    "faculty": "Dr. Sybi Cynthia J",
    "status": "Published ",
    "monthYear": "9/1/2026",
    "patentNumber": "202521119093A ",
    "title": "Multispectral brain imaging-based AI framework for early neurological disorder",
    "department": "IT"
  },
  {
    "no": "6",
    "faculty": "Dr.S.Muthulakshmi, S. Afrin Banu",
    "status": "Published ",
    "monthYear": "02/01/2026",
    "patentNumber": "202541129497A",
    "title": "ENERGY-EFFICIENT COMMUNICATION ARCHITECTURE FOR BATTERY-POWERED DEVICES",
    "department": "AI&DS , IT"
  },
  {
    "no": "7",
    "faculty": "Dr Abhisha Mano",
    "status": "Published",
    "monthYear": "1/1/2026",
    "patentNumber": "476988-001",
    "title": "AI Powered virtual reality headset for immersive education and training",
    "department": "ECE"
  },
  {
    "no": "8",
    "faculty": "Mrs. Annabel Shimi S P",
    "status": "Published",
    "monthYear": "1/2/2026",
    "patentNumber": "202541124913",
    "title": "Neural Network-based sensor data fusion in Distributed Wireless Networks",
    "department": "IT"
  },
  {
    "no": "9",
    "faculty": "Dr.S.Muthulakshmi",
    "status": "Filed",
    "monthYear": "06/11/2025",
    "patentNumber": "479361-001",
    "title": "Wearable Deep Learning Health Assistant with Voice-Controlled Interface for Elderly Users\n",
    "department": "AI&DS"
  },
  {
    "no": "10",
    "faculty": "S.Afrin Banu",
    "status": "Published ",
    "monthYear": "03/09/25",
    "patentNumber": "472159-001",
    "title": "Device for Monitoring Maintenance Activities in Manufacturing Systems",
    "department": "IT"
  },
  {
    "no": "11",
    "faculty": "Mrs.T.Thanka Geetha",
    "status": "Published ",
    "monthYear": "30/06/2025",
    "patentNumber": "453118-001",
    "title": "IOT- integrated solar agricultural robot for multi-task farming operations",
    "department": "ECE "
  },
  {
    "no": "12",
    "faculty": "Mr.J,Jesumanen",
    "status": "Published ",
    "monthYear": "30/06/2025",
    "patentNumber": "451901-001",
    "title": " Casing for Vehicle Engine",
    "department": "MECH"
  }
];

export const journals = [
  {
    "no": "1",
    "title": "Simple effective and green Synthesis of AgTio2 nanoparticles using citrus Limon extract under milder conditions",
    "authors": "Dr.Jeba Straling, Dr.Johnsy Rose",
    "department": "S &H",
    "journal": "High Energy Chemistry",
    "year": "March 2026",
    "issn": "1608-3148",
    "website": "https://link.springer.com/journal/10733",
    "article": "",
    "indexed": "SCI",
    "impact": "0.6(Q4) 2nd author",
    "recognition": "https://wos-journal.info/?jsearch=HIGH+ENERGY+CHEMISTRY"
  },
  {
    "no": "2",
    "title": "RF MEMS Reconfigurable Antennas for Smart Vehicle Communications at Millimeter-Wave ",
    "authors": "Dr.J.Merin Joshiba",
    "department": "ECE",
    "journal": "KSII",
    "year": "April 2026",
    "issn": "1976-7277",
    "website": "https://itiis.org/",
    "article": "https://itiis.org/digital-library/106284",
    "indexed": "SCI",
    "impact": "1",
    "recognition": ""
  },
  {
    "no": "3",
    "title": "Synergistic antifungal and antibacterial activity of Eu doped copper oxide nanostructures synthesized by wet chemical approach",
    "authors": "Dr.J.Samuel",
    "department": "S & H ",
    "journal": "Physica scripta (IOP)",
    "year": "February 2026",
    "issn": "1402-4896",
    "website": "https://iopscience.iop.org/journal/1402-4896",
    "article": "https://iopscience.iop.org/article/10.1088/1402-4896/ae478e?utm_source=researchgate.net&utm_medium=article",
    "indexed": "SCI",
    "impact": "2.6 (Q2)(3rd author)",
    "recognition": "https://wos-journal.info/journalid/16174"
  },
  {
    "no": "4",
    "title": "Deep Learning-Driven IOT-Integrated Nanosensors for Environmental and Biomedical Monitoring",
    "authors": "Dr.Jude Brillin, Dr.P.Jebha Starling",
    "department": "S & H",
    "journal": "Musik in Bayern",
    "year": "Dec 2025",
    "issn": "0937-583x",
    "website": "https://musikinbayern.com",
    "article": "https://musikinbayern.com/admin/uploads/DEEP%20LEARNING-DRIVEN%20IOT-INTEGRATED%20NANOSENSORS%20FOR%20ENVIRONMENTAL%20AND%20BIOMEDICAL%20MONITORING.pdf",
    "indexed": "SCI",
    "impact": "1.2",
    "recognition": ""
  },
  {
    "no": "5",
    "title": "Enabling next Gen IOI wearables through deep learning enhance nanofabrication",
    "authors": "Dr.Johnsy Rose",
    "department": "S&H",
    "journal": "Musik in Bayern",
    "year": "Nov 2025",
    "issn": "0937-583x",
    "website": "https://musikinbayern.com",
    "article": "https://musikinbayern.com/admin/uploads/ENABLING%20NEXT-GEN%20IOT%20WEARABLES%20THROUGH%20DEEP%20LEARNING-ENHANCED%20NANOFABRICATION.pdf",
    "indexed": "SCI",
    "impact": "1.2",
    "recognition": ""
  },
  {
    "no": "6",
    "title": "Green Synthesis of copper Nanoparticles, Characterization, Recent Progress and Applications: An Overview",
    "authors": "Dr.Jeba Straling, Dr.Johnsy Rose",
    "department": "S&H",
    "journal": "Asian Jouirnal of Chemistry",
    "year": "Nov 2025",
    "issn": " 0970-7077 ",
    "website": "https://asianpubs.org/index.php/ajchem/index",
    "article": "https://asianpubs.org/index.php/ajchem/article/view/37_12_1",
    "indexed": "Scopus",
    "impact": "3 (Q4)",
    "recognition": ""
  },
  {
    "no": "7",
    "title": "DeepPQDs-DWT-STNet: A novel DWT-ST and hybrid deep learning framework for power quality disturbance classification.",
    "authors": "Mrs.R.Binisha, AP/CSE",
    "department": "CSE",
    "journal": "Ain Shams Engineering Journal",
    "year": "Nov 2025",
    "issn": "2090-4495",
    "website": "https://www.sciencedirect.com/journal/ain-shams-engineering-journal",
    "article": "https://www.sciencedirect.com/science/article/pii/S2090447925004186",
    "indexed": "SCI",
    "impact": "5.9 (Q1)",
    "recognition": "https://wos-journal.info/journalid/13469"
  },
  {
    "no": "8",
    "title": "Influence of rice husk ash extracted heat treated si3n4 ceramic on mechanical, wear and low cycle fatigue behavior of hybrid pineapple and bassalt fibre reinforced polyester composites",
    "authors": "J. Jesumanen",
    "department": "Mech",
    "journal": "Journal of the australian ceramic society",
    "year": "Nov 2025",
    "issn": "2510-1579",
    "website": "https://link.springer.com/journal/41779",
    "article": "https://link.springer.com/article/10.1007/s41779-025-01304-x",
    "indexed": "SCI",
    "impact": "2.1 (Q2)",
    "recognition": "https://wos-journal.info/journalid/20058"
  },
  {
    "no": "9",
    "title": "Enhanced Image Restoration Via MmiRNet with context-aware deep learing with painting",
    "authors": "Dr.B.Baron Sam",
    "department": "AI&DS",
    "journal": "Signal,image and video processing",
    "year": "Sep 2025",
    "issn": "1863-1711",
    "website": "",
    "article": "Enhanced image restoration via MmiRNet with context-aware deep learning inpainting | Signal, Image and Video Processing",
    "indexed": "SCI",
    "impact": "2.1 (Q2)",
    "recognition": "https://link.springer.com/journal/11760"
  },
  {
    "no": "10",
    "title": "Hybrid Deep Learning Network -based approach for Air Combat Maneuver Decision -Making",
    "authors": "SHEEBA D ",
    "department": "CSE ",
    "journal": "i Manager s Journal on Computer science ",
    "year": "Sep 2025",
    "issn": "2347-2227",
    "website": "https://link.springer.com/journal/11760",
    "article": "https://doi.org/10.26634/jcom.13.2.22102",
    "indexed": "UGC Care",
    "impact": "",
    "recognition": "https://wos-journal.info/journalid/5676"
  },
  {
    "no": "11",
    "title": "Revolutionizing healthcare monitoring: An adaptive wearable framework for realtime decision support",
    "authors": "Mrs. Annabel Shimi S P",
    "department": "IT",
    "journal": "i Manager s Journal on Computer science ",
    "year": "Sep 2025",
    "issn": " 2347-6141",
    "website": "https://www.researchgate.net/publication/393079423_Revolutionizing_healthcare_monitoring_An_adaptive_wearable_framework_for_realtime_decision_support",
    "article": "https://doi.org/10.26634/jcom.13.1.21994",
    "indexed": "UGC Care",
    "impact": "1.267",
    "recognition": "imanagerpublications.com/article/21994"
  },
  {
    "no": "12",
    "title": "LeNet-TSA: A Robust Framework for Automated Detection of Hard Exudates in Retinal Images",
    "authors": "C.PRATHEEBA",
    "department": "ECE",
    "journal": "International Journal of Image and Graphics",
    "year": "August 2025",
    "issn": "1793-6756",
    "website": "https://www.worldscientific.com/doi/abs/10.1142/S0219467827500598",
    "article": "https://doi.org/10.1142/S0219467827500598",
    "indexed": "scopus",
    "impact": "1.6 (Q3)",
    "recognition": "https://www.scimagojr.com/journalsearch.php?q=21100869464&tip=sid&clean=0"
  },
  {
    "no": "13",
    "title": "Novel eco - friendly  MG- Zn-Ca- MN nanocomposite for water treatment  and environmentally remediation  of textile and pharmaceutical Industries effluents",
    "authors": "K.Hari Ram ",
    "department": "Mech",
    "journal": "Global NEST",
    "year": "August 2025",
    "issn": "1790-7632",
    "website": "https://journal.gnest.org/journal/gnest",
    "article": "https://journal.gnest.org/publication/gnest_07120",
    "indexed": "SCI",
    "impact": "1.2 (Q4)",
    "recognition": "https://wos-journal.info/journalid/652"
  },
  {
    "no": "14",
    "title": "Total Outer Connected Geodetic Number of Some Graphs",
    "authors": "S.Rekha",
    "department": "S & H",
    "journal": "Imternational Journal of Applied Mathematics",
    "year": "August 2025",
    "issn": "1311-1728 (Q3)",
    "website": "https://ijamjournal.org/ijam/?gad_source=1&gad_campaignid=22745845171&gbraid=0AAAAA-hAn7zbuIsKqyLCjQQ6NicSskPbg&gclid=CjwKCAjwpcTNBhA5EiwAdO1S9r2sUZfNdMse8-f8fZ6EtlSiCb3P98cLS3kkQiJ3pJO8Xts6AZbseRoCV3MQAvD_BwE",
    "article": "https://ijamjournal.org/ijam/publication/index.php/ijam/article/view/1838",
    "indexed": "scopus",
    "impact": "Q3",
    "recognition": ""
  },
  {
    "no": "15",
    "title": "Occupational stress: Analyzing the factors affecting the well-being and mindfulness of information technology employees at the workplace",
    "authors": "Dhaneesh Rajappan,  Iswarya V,                                   Rajeesh Kumar N.V\n",
    "department": "CSE",
    "journal": "WORK: A Journal of Prevention, Assessment &amp; Rehabilitation",
    "year": "July2025",
    "issn": "1875-9270",
    "website": "https://journals.sagepub.com/doi/10.1177/10519815251353461",
    "article": "https://journals.sagepub.com/doi/10.1177/10519815251353461",
    "indexed": "SCI",
    "impact": "",
    "recognition": ""
  },
  {
    "no": "16",
    "title": "Influence of process parameters and nanoparticles additives on the performance of IN625 - AISI316 unlike joint formed through friction stir welding",
    "authors": "Sanu Kailordson K, Felix Xavier Muthu M, Merina Queentin R and Tamilvanan B",
    "department": "Mech",
    "journal": "Physica scripta (IOP)",
    "year": "July 2025",
    "issn": "0031-8949",
    "website": "https://iopscience.iop.org/journal/1402-4896",
    "article": "https://iopscience.iop.org/article/10.1088/1402-4896/adec1e/meta#sidr-main",
    "indexed": "SCI",
    "impact": "2.6 (Q2)(1st  author)",
    "recognition": ""
  },
  {
    "no": "17",
    "title": "Enhancing Surgical Precision with Convolutional NeuralNetworks and Iot in Robotic Surgery",
    "authors": "Dr. Anbu Megelin Star A",
    "department": "S&H",
    "journal": "Journal of Neonatal Surgery",
    "year": "June 2025",
    "issn": "2226-0439",
    "website": "https://www.jneonatalsurg.com/index.php/jns",
    "article": "https://jneonatalsurg.com/index.php/jns/article/view/3643/3577",
    "indexed": "scopus",
    "impact": "",
    "recognition": ""
  },
  {
    "no": "18",
    "title": "Fuzzy Based Image Processing for Malaria Screening Using Deep Learning Approach",
    "authors": "Mrs.Stephy Christina J",
    "department": "CSE",
    "journal": "International Journal of Innovative Research in Information Security",
    "year": "June 2025",
    "issn": "2349-7017",
    "website": "https://www.ijiris.com/volumes/Vol11/iss-04/01.JNIS10080.pdf",
    "article": "https://doi.org/10.26562/ijiris.2025.v1104.0",
    "indexed": "UGC Care",
    "impact": "",
    "recognition": ""
  },
  {
    "no": "19",
    "title": "IMPROVING THE MECHANICAL PROPERTIES OF HIGH STRENGTH CONCRETE USING INDUSTRIAL WASTE ALCCOFINE",
    "authors": "Mr.Jeba Jenkin",
    "department": "Civil",
    "journal": "Romanian Journal of Materials",
    "year": "September 2025",
    "issn": "1583-3186",
    "website": "https://solacolu.chim.upb.ro/indexeng.htm",
    "article": "https://www.revista-romana-de-materiale.upb.ro/administrare/content/doc/2025/3/09/server/files/articol.pdf",
    "indexed": "SCI",
    "impact": "",
    "recognition": ""
  },
  {
    "no": "20",
    "title": "Symmetrical Y-Resonator Plasmonic Metasurface with Machine-Learning-Assisted THz Sensing for Ultra-sensitive and Label-Free Terahertz Detection of Bacterial Contamination in Water",
    "authors": "Dr. Anbu Megelin Star A",
    "department": "S&H",
    "journal": "Sensing and Imaging journal",
    "year": "March 2026",
    "issn": "1557-2064",
    "website": "https://link.springer.com/journal/11220",
    "article": "https://link.springer.com/article/10.1007/s11220-026-00738-2",
    "indexed": "Scopus",
    "impact": "",
    "recognition": ""
  }
];

export const conferences = [
  {
    "no": "1",
    "teacher": "R.D.S.Terese Sheeba,AP/ECE",
    "book": "",
    "paper": "Polyimide-Based Microstrip Antenna for Real-time \nArterial Pulsation Detection and Blood Pressure \nMonitoring",
    "proceedings": "2025 International Conference on Signal Processing,Computation,Electronics,Power and Telecommunication(iConSCEPT)",
    "conference": "International Conference on Science Technology Engineering and Management (ICONSTEM)",
    "level": "International",
    "year": "23/03/2026",
    "isbn": "979-8-3315-7120-7",
    "institute": "DMI Engineering College ",
    "publisher": "IEEE",
    "link": "https://doi.org/10.1109/IConSCEPT66142.2025.11436317"
  },
  {
    "no": "2",
    "teacher": "Dr.J.Merin Joshiba,AP/ECE",
    "book": "",
    "paper": "Smart Urban Water-Energy System Optimization Using ACO with Physics- Informed Neural Networks",
    "proceedings": "",
    "conference": "IEEE Conference ",
    "level": "International",
    "year": "18/02/2026",
    "isbn": "979-8-3315-6187-1",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "https://doi.org/10.1109/ICONSTEM65670.2025.11374865"
  },
  {
    "no": "3",
    "teacher": "Dr.M.Antony Freeda Rani ,Asso.Prof/EEE",
    "book": "Firefly- optimized Energy Management with  Boost Converter for Hybrid Charging of Electric Vehicles",
    "paper": "",
    "proceedings": "Proceedings of International Conference on Power Electronics and Renewable Energy systems(ICPERES) ",
    "conference": "Book chapter ",
    "level": "International",
    "year": "Feb 2026",
    "isbn": "",
    "institute": "DMI Engineering College ",
    "publisher": "Lecture Notes in Electrical Engineering ",
    "link": "https://link.springer.com/chapter/10.1007/978-981-95-0207-3_28"
  },
  {
    "no": "4",
    "teacher": "Ms.A.Abira,AP/ECE",
    "book": "",
    "paper": "Graph Neural Network with Physics-Informed Attention for Robust Fault Localization in Power Grids",
    "proceedings": "",
    "conference": "International Conference on Science Technology Engineering and Management (ICONSTEM)",
    "level": "International",
    "year": "Feb 2026",
    "isbn": "979-8-3315-6187-1",
    "institute": "DMI Engineering College ",
    "publisher": "IEEE",
    "link": "https://ieeexplore.ieee.org/document/11374756"
  },
  {
    "no": "5",
    "teacher": "Mrs.N.S.Benila,AP/ECE",
    "book": "",
    "paper": "3. Neuro-Symbolic Reinforcement Learning with Digital Twin Integration for Adaptive Load Frequency Control",
    "proceedings": "",
    "conference": "International Conference on Science Technology Engineering and Management (ICONSTEM)",
    "level": "International",
    "year": "February 2026",
    "isbn": "979-8-3315-6187-1",
    "institute": "DMI Engineering College ",
    "publisher": "IEEE",
    "link": "https://ieeexplore.ieee.org/document/11374888/authors"
  },
  {
    "no": "6",
    "teacher": "Dr. Anbu Megelin Star A,Prof/EEE",
    "book": "",
    "paper": "Microgrid Enabled EV Charging Station: A Comprehensive Review of Technologies, Challenges, and Solutions",
    "proceedings": "International Conference on Evolutionary Computing and Mobile Sustainable Networks (ICECMSN-2025)",
    "conference": "ICECMSN-2025",
    "level": "International",
    "year": "17 February 2026",
    "isbn": " 979-8-3315-8241-8",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "https://ieeexplore.ieee.org/document/11383065"
  },
  {
    "no": "7",
    "teacher": "Dr.C.Mahil Loo Christopher,Asso.Prof/Mech",
    "book": "",
    "paper": "Studies on Mechanical, and Thermal Properties of Melamine Polyethylene Foam Reinforced Hybrid Sandwich Composites with FEA Simulation",
    "proceedings": "ADVANCES IN ADDITIVE MANUFACTURING TECHNOLOGIES",
    "conference": "Book Chapter ICAAMT 2024",
    "level": "International",
    "year": "22 January 2026",
    "isbn": "9781003685906",
    "institute": "DMI Engineering College",
    "publisher": "Taylor & Francis Group",
    "link": "https://www.taylorfrancis.com/chapters/edit/10.1201/9781003685906-9/studies-mechanical-thermal-properties-melamine-polyethylene-foam-reinforced-hybrid-sandwich-composites-fea-simulation-jai-aultrin-mahil-loo-christopher-jenaris-livingston-ramanan-gurusamy-vivekananthan"
  },
  {
    "no": "8",
    "teacher": "Dr.C..Mahil Loo Christopher,Asso.Prof/mech",
    "book": "CREO FOR DESIGN ENGINEERS",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "",
    "year": "14/01/2026",
    "isbn": "978-93-5655-273-9",
    "institute": "DMI Engineering College",
    "publisher": "AKSHAYHA PUBLISHERS",
    "link": "https://isbn.gov.in/Home/IsbnSearch"
  },
  {
    "no": "9",
    "teacher": "Annabel Shimi S P,AP/IT",
    "book": "",
    "paper": "Enhancing the predicition Capability of Parkinson's Disease Using XGBoost, Deep Belief Network and Random Forest",
    "proceedings": "International Conference of Future Technologies (ICFT 2025)",
    "conference": "IEEE Conference",
    "level": "International",
    "year": "January 2026",
    "isbn": "979-8-3315-6815-3",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "https://ieeexplore.ieee.org/abstract/document/11336664"
  },
  {
    "no": "10",
    "teacher": "Dr.Sybi Cynthia J,AP/IT",
    "book": "Advances in Deep Learning: Models, Applications",
    "paper": "Convolutional Neural Networks for Image Processing and Computer Vision",
    "proceedings": "",
    "conference": "Book Chapter",
    "level": "",
    "year": "16/12/2025",
    "isbn": "978-93-49129-95-5",
    "institute": "DMI Engineering College",
    "publisher": "Book Bytes International Publications",
    "link": "https://www.bookbytesinternational.com/Advances-in-Deep-Learning-Models-Applications-and-Future-Directions-edited-book.php"
  },
  {
    "no": "11",
    "teacher": "Dr. Rajeesh Kumar,AP/CSE",
    "book": "",
    "paper": "IoT Network Intrusion Detection Using an Improved Convolutional Neural Network Approach",
    "proceedings": "International Conference on Information, Implementation, and Innovation in Technology (I2ITCON)",
    "conference": "IEEE CONFERENCE",
    "level": "International",
    "year": "Nov 2025",
    "isbn": "979-8-3315-3480-6",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "10.1109/I2ITCON65200.2025.11208862"
  },
  {
    "no": "12",
    "teacher": "Mrs.Sindha Devi.S.L,AP/AI&DS",
    "book": "Next-Gen Blockchain: Innovations, Impacts & Insights",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "National ",
    "year": "2025-26",
    "isbn": "978-81-990244-1-0",
    "institute": "DMI Engineering College",
    "publisher": "Aasan Publication ",
    "link": ""
  },
  {
    "no": "13",
    "teacher": "Dr.K.Hari Ram,Prof/Mech",
    "book": "",
    "paper": "Tough PLA Fabrication Specimens used in 3D Fusion Deposition Modeling by Multi- Performance Process Variable Optimization",
    "proceedings": "International Conference  on Advance in Additive Manufacturing Technologies",
    "conference": "Book chapter ICAAMT 2024",
    "level": "International",
    "year": "2025-2026",
    "isbn": "978-1-041-16687-0",
    "institute": "DMI Engineering College",
    "publisher": "Taylor & Francis Group",
    "link": "https://www.taylorfrancis.com/chapters/edit/10.1201/9781003685906-10/tough-pla-fabrication-specimens-used-3d-fusion-deposition-modeling-multi-performance-process-variable-optimization-hariram-livingston-jenaris-manoj-abraham-ramanan-gurusamy-vivekananthan?utm_source=researchgate.net&utm_medium=article"
  },
  {
    "no": "14",
    "teacher": "Mr.Christal Anto,AP/IT",
    "book": "Natural Language processing",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "International",
    "year": "2025",
    "isbn": "978-93-6786-839-3",
    "institute": "DMI Engineering  College",
    "publisher": "Quill Tech",
    "link": "https://play.google.com/store/books/details?id=S1h_EQAAQBAJ"
  },
  {
    "no": "15",
    "teacher": "Mrs.Annabel Shimi.S.P, Dr.Muthulakshmi.S, Mrs.Afrin Banu.S,AP/IT",
    "book": "Advance Database Technologies",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "National",
    "year": "2025",
    "isbn": "978-93-7130-320-0",
    "institute": "DMI Engineering  College",
    "publisher": "Charulatha",
    "link": ""
  },
  {
    "no": "16",
    "teacher": "Mrs.Reny, Mrs.Aloysius Jelcy,AP/AI&DS",
    "book": "6G Intelligence : The Fusion of Artificial Imtelligence and Next- Gen Networks",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "National",
    "year": "2025",
    "isbn": "978-0-99-702549-1",
    "institute": "DMI Engineering  College",
    "publisher": "Proteck publication",
    "link": ""
  },
  {
    "no": "17",
    "teacher": "Mrs.P.S.Meenambikai,AP/EEE",
    "book": "",
    "paper": "High Efficiency Design and Analysis of Bidirectional Isolated Dual Active Bridge DC - DC Converter ",
    "proceedings": "Proceedings of global conference on Sustainable Energy systems smart Electronics and Intelligent Computing",
    "conference": "",
    "level": "International",
    "year": "2025",
    "isbn": "978-93-5602-2041",
    "institute": "DMI Engineering College ",
    "publisher": "",
    "link": ""
  },
  {
    "no": "18",
    "teacher": "Mrs.T.Thanka Geetha,AP/ECE",
    "book": "ADVANCES IN ADDITIVE MANUFACTURING TECHNOLOGIES",
    "paper": "Parametric Optimization of Pulsed TIG Welding for Dissimilar Aluminium Alloys AA5052 and AA6009",
    "proceedings": "",
    "conference": "Book Chapter ICAAMT 2024",
    "level": "International",
    "year": "2026",
    "isbn": "978-1-041-16687-0",
    "institute": "DMI Engineering College",
    "publisher": "Taylor & Francis Group",
    "link": ""
  },
  {
    "no": "19",
    "teacher": "Mrs.SahayaReema.F,AP/CSE",
    "book": "",
    "paper": "Optimizing Deep Learning Models for Knee Structure Detection: A Comparative Study of U-Net and Its Variants",
    "proceedings": "",
    "conference": "Book Chapter",
    "level": "International",
    "year": "21 August 2025",
    "isbn": "978-981-96-5784-1",
    "institute": "DMI Engineering College",
    "publisher": "Lecture Notes in Networks and Systems ",
    "link": "https://link.springer.com/chapter/10.1007/978-981-96-5784-1_14"
  },
  {
    "no": "20",
    "teacher": "Mrs.Stephy Christina,AP/CSE",
    "book": "Mastering in AI: Guide to Modern Technologies",
    "paper": "",
    "proceedings": "",
    "conference": "Book",
    "level": "",
    "year": "22 July 2025",
    "isbn": "978-93-48556-96-7",
    "institute": "DMI Engineering College",
    "publisher": "Pencil bitz",
    "link": ""
  },
  {
    "no": "21",
    "teacher": "Dr. Rajeesh Kumar,AP/CSE",
    "book": "",
    "paper": "An Efficient IoT Based Wireless Sensor Network with Pigeon Inspired Routing",
    "proceedings": "International Conference on Next Generation Information System Engineering (NGISE)",
    "conference": "IEEE CONFERENCE",
    "level": "International",
    "year": "July 2025",
    "isbn": "979-8-3315-2059-5",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "10.1109/NGISE64126.2025.11085265"
  },
  {
    "no": "22",
    "teacher": "S.Rekha,AP/S&H",
    "book": "",
    "paper": "Automated Vision-Based System for Real-Time Detection and Classification of Rice Diseases using YOLO-NAS",
    "proceedings": "",
    "conference": "IEEE Conference ",
    "level": "International",
    "year": "June 2025",
    "isbn": "979-8-3315-0537-0",
    "institute": "DMI Engineering College",
    "publisher": "IEEE",
    "link": "https://ieeexplore.ieee.org/document/11042353"
  },
  {
    "no": "23",
    "teacher": "Mrs. Annabel Shimi S. P, Mrs. Y. V. Monisha Raju,AP/IT&CSE",
    "book": "",
    "paper": "Deep Learning Cipher Key Generator for Encryption and Decryption of Medical Image",
    "proceedings": "",
    "conference": "Book chapter ",
    "level": "International",
    "year": "May 2025",
    "isbn": "2367-3370",
    "institute": "DMI Engineering College",
    "publisher": "Lecture Notes in Networks and Systems ",
    "link": "https://link.springer.com/chapter/10.1007/978-981-96-3247-3_17"
  }
];

export const remunerationSections: RemunerationSection[] = [
  {
    "id": "funded-remuneration",
    "title": "Funded Projects",
    "total": "Rs.4,550",
    "columns": [
      {
        "key": "no",
        "label": "Sl:No"
      },
      {
        "key": "name",
        "label": "Name of the Principal Investigator"
      },
      {
        "key": "position",
        "label": "Name of the Co-investigator"
      },
      {
        "key": "category",
        "label": "Amount Sanctioned"
      },
      {
        "key": "amount",
        "label": "Name of the Funding Agency"
      },
      {
        "key": "extra",
        "label": "Amount as per DFT Research Policy"
      }
    ],
    "rows": [
      {
        "no": "1",
        "name": "Dr.S.Regupathy,Prof/S&H",
        "position": "",
        "category": "Rs.1,00,000",
        "amount": "UBA 2.0",
        "extra": "Rs.2000"
      },
      {
        "no": "2",
        "name": "Dr.S.Regupathy,Prof/S&H",
        "position": "",
        "category": "Rs.80000",
        "amount": "TNSCST",
        "extra": "Rs.1600"
      },
      {
        "no": "3",
        "name": "",
        "position": "Dr.A.Albert Raj , Principal",
        "category": "",
        "amount": "",
        "extra": "Rs.800"
      },
      {
        "no": "4",
        "name": "Dr.K.Hari Ram,Prof/Mech",
        "position": "",
        "category": "Rs.7500",
        "amount": "TNSCST",
        "extra": "Rs.150"
      }
    ]
  },
  {
    "id": "sci-remuneration",
    "title": "SCI Indexed Journals / Book Chapters",
    "total": "Rs.49,000",
    "columns": [
      {
        "key": "no",
        "label": "Sl:NO"
      },
      {
        "key": "name",
        "label": "Name of the authors"
      },
      {
        "key": "position",
        "label": "Author Position"
      },
      {
        "key": "category",
        "label": "Impact Factor"
      },
      {
        "key": "amount",
        "label": "Amount as per DFT Research Policy"
      }
    ],
    "rows": [
      {
        "no": "1",
        "name": "Dr.J.Samuel,AP/S&H",
        "position": "3rd Position",
        "category": "2.6",
        "amount": "Rs.5000"
      },
      {
        "no": "2",
        "name": "Mrs.R.Binisha, AP/CSE",
        "position": "2nd position",
        "category": "5.9",
        "amount": "Rs.8000"
      },
      {
        "no": "3",
        "name": "Mr.J. Jesumanen,AP/Mech",
        "position": "1st Position",
        "category": "2.1",
        "amount": "Rs.8000"
      },
      {
        "no": "4",
        "name": "Dr.B.Baron Sam,HOD/AI&DS",
        "position": "1st Position",
        "category": "2.1",
        "amount": "Rs.8000"
      },
      {
        "no": "5",
        "name": "Dr.C.PRATHEEBA,AP/ECE",
        "position": "1st Position",
        "category": "1.6",
        "amount": "Rs.5000"
      },
      {
        "no": "6",
        "name": "Dr.K.Hari Ram ,Prof/Mech",
        "position": "4th Position",
        "category": "1.2",
        "amount": "Rs.2000"
      },
      {
        "no": "7",
        "name": "Dr.J.Merin Joshiba, AP/ECE",
        "position": "1st Position",
        "category": "1",
        "amount": "Rs.5000"
      },
      {
        "no": "8",
        "name": "Mr.Sanu Kailordson K,AP/Mech",
        "position": "1st Position",
        "category": "2.6",
        "amount": "Rs.8000"
      },
      {
        "no": "9",
        "name": "Dr.Anbu Megelin Star,First year Coordinator/S&H",
        "position": "3rd Position",
        "category": "2",
        "amount": "Rs 3000"
      }
    ]
  },
  {
    "id": "scopus-remuneration",
    "title": "Scopus Indexed Journals / Book Chapters",
    "total": "Rs.19,500",
    "columns": [
      {
        "key": "no",
        "label": "Sl:NO"
      },
      {
        "key": "name",
        "label": "Name of the authors"
      },
      {
        "key": "position",
        "label": "Author Position"
      },
      {
        "key": "category",
        "label": "Journal/Book Chapter"
      },
      {
        "key": "amount",
        "label": "Amount as per DFT Research Policy"
      }
    ],
    "rows": [
      {
        "no": "1",
        "name": "Dr.Jeba Starling,AP/S&H",
        "position": "3rd Position",
        "category": "Journal",
        "amount": "Rs.1500"
      },
      {
        "no": "2",
        "name": "Dr.S.Rekha, HOD/S&H",
        "position": "2nd position",
        "category": "Journal",
        "amount": "Rs.2000"
      },
      {
        "no": "3",
        "name": "Dr.Anbu Megelin Star,First year Coordinator/S&H",
        "position": "1st Position",
        "category": "Journal",
        "amount": "Rs.2500"
      },
      {
        "no": "4",
        "name": "Dr.B.Baron Sam,HOD/AI&DS",
        "position": "3rd Position",
        "category": "Book Chapter",
        "amount": "Rs.1500"
      },
      {
        "no": "5",
        "name": "Mrs.Annabel Shimi, AP/IT",
        "position": "3rd Position",
        "category": "Book Chapter",
        "amount": "Rs.1500"
      },
      {
        "no": "6",
        "name": "Dr.K.Hari Ram ,Prof/Mech",
        "position": "1st Position",
        "category": "Book Chapter",
        "amount": "Rs.2500"
      },
      {
        "no": "7",
        "name": "Dr,Mahil Loo Christopher, HOD/Mech",
        "position": "2nd position",
        "category": "Book Chapter",
        "amount": "Rs.2000"
      },
      {
        "no": "8",
        "name": "Mrs.T.Thanka Geetha,AP/ECE",
        "position": "3rd Position",
        "category": "Book Chapter",
        "amount": "Rs.1500"
      },
      {
        "no": "9",
        "name": "Dr.Sybi Cynthia,HOD/IT",
        "position": "1st Position",
        "category": "Book Chapter",
        "amount": "Rs.2500"
      },
      {
        "no": "10",
        "name": "Dr.S.Rekha, HOD/S&H",
        "position": "2nd position",
        "category": "Journal",
        "amount": "Rs.2000"
      },
      {
        "no": "11",
        "name": "Mrs.R.D.S.Terese Sheeba",
        "position": "1st Position",
        "category": "Journal",
        "amount": "Rs.2500"
      }
    ]
  },
  {
    "id": "books-remuneration",
    "title": "Books Published",
    "total": "Rs.25,000",
    "columns": [
      {
        "key": "no",
        "label": "Sl:NO"
      },
      {
        "key": "name",
        "label": "Name of the authors"
      },
      {
        "key": "position",
        "label": "Author Position"
      },
      {
        "key": "category",
        "label": "Amount as per DFT Research Policy"
      }
    ],
    "rows": [
      {
        "no": "1",
        "name": "Mr.Christal Anto,AP/IT",
        "position": "2nd position",
        "category": "Rs.5000"
      },
      {
        "no": "2",
        "name": "Mrs.Annabel Shimi, AP/IT",
        "position": "2nd position",
        "category": "Rs.5000"
      },
      {
        "no": "3",
        "name": "Mrs.Reny, AP/AI&DS",
        "position": "2nd position",
        "category": "Rs.5000"
      },
      {
        "no": "4",
        "name": "Mrs.Sindha Devi,AP/AI&DS",
        "position": "2nd position",
        "category": "Rs.5000"
      },
      {
        "no": "5",
        "name": "Dr,Mahil Loo Christopher, HOD/Mech",
        "position": "2nd position",
        "category": "Rs.5000"
      }
    ]
  }
];

export const grandRemunerationTotal = "Rs.98,050";

export const researchSections: ResearchSection[] = [
  {
    "id": "funded-projects",
    "title": "Funded Projects",
    "eyebrow": "3.1.1 Grants",
    "description": "3.1.1 Grants received from Government and non-governmental agencies for research projects / endowments in the institution during the Academic year June2025- Mar2026 (INR in Lakhs)",
    "icon": "ri-funds-line",
    "accent": "emerald",
    "columns": [
      {
        "key": "project",
        "label": "Research Project / Endowment"
      },
      {
        "key": "investigator",
        "label": "Principal Investigator / Co-investigator"
      },
      {
        "key": "department",
        "label": "Department"
      },
      {
        "key": "year",
        "label": "Year of Award"
      },
      {
        "key": "amount",
        "label": "Amount Sanctioned (Lakhs)"
      },
      {
        "key": "duration",
        "label": "Duration"
      },
      {
        "key": "agency",
        "label": "Funding Agency"
      },
      {
        "key": "type",
        "label": "Type"
      }
    ],
    "rows": [
      {
        "project": "Novel applications from Palmyra Palm tree fiber\nusing fiber reinforced polymer matrix material and developing entrepreneurship and\nemployability",
        "investigator": "Dr.S.Regupathy",
        "department": "S&H",
        "year": "August 2025-2026",
        "amount": "1",
        "duration": "6 Months",
        "agency": "UBA 2.0",
        "type": "Government"
      },
      {
        "project": "ATAL offline FDP on AI for Edge computing in IOT devices",
        "investigator": "Dr Abhisha Mano, Dr C Pratheeba",
        "department": "ECE",
        "year": "2025-2026(7/7/25 to 12/7/25)",
        "amount": "3.5",
        "duration": "6 days",
        "agency": "AICTE- Training and Learning Academy",
        "type": "Government"
      },
      {
        "project": "Carbon Capture Technology- An equipment and process involved in capture of greenhouse gases into a valuable building material",
        "investigator": "Dr.S.Regupathy; Dr.A.Albert Raj \nMr.Sachin",
        "department": "S&H; ECE & CSE",
        "year": "2025-2026",
        "amount": "0.8",
        "duration": "1 year",
        "agency": "TNSCST",
        "type": "Government"
      },
      {
        "project": "Investigating the attractiveness of piknet device to salt water",
        "investigator": "Dr.K.Hari Ram",
        "department": "Mech",
        "year": "2025-2026",
        "amount": "0.075",
        "duration": "6 months",
        "agency": "TNSCST",
        "type": "Government"
      }
    ]
  },
  {
    "id": "patents",
    "title": "Patents",
    "eyebrow": "Patent Records",
    "description": "Patent records for June 2025 - March 2026, including filed, published, and granted entries.",
    "icon": "ri-lightbulb-flash-line",
    "accent": "rose",
    "columns": [
      {
        "key": "no",
        "label": "Sl. No."
      },
      {
        "key": "faculty",
        "label": "Name of the Faculty"
      },
      {
        "key": "status",
        "label": "Filed / Published / Grant"
      },
      {
        "key": "monthYear",
        "label": "Month & Year"
      },
      {
        "key": "patentNumber",
        "label": "Patent Number"
      },
      {
        "key": "title",
        "label": "Title of the Invention"
      },
      {
        "key": "department",
        "label": "Department"
      }
    ],
    "rows": patents
  },
  {
    "id": "journals",
    "title": "Journal Publications",
    "eyebrow": "3.3.1 Journals",
    "description": "3.3.1 Number of papers published in national/ international conference proceedings per teacher during the Academic year June2025-March 2026",
    "icon": "ri-article-line",
    "accent": "violet",
    "columns": [
      {
        "key": "no",
        "label": "Sl. No."
      },
      {
        "key": "title",
        "label": "Title of Paper"
      },
      {
        "key": "authors",
        "label": "Author(s)"
      },
      {
        "key": "department",
        "label": "Department"
      },
      {
        "key": "journal",
        "label": "Journal"
      },
      {
        "key": "year",
        "label": "Publication Date"
      },
      {
        "key": "issn",
        "label": "ISSN"
      },
      {
        "key": "website",
        "label": "Journal Website"
      },
      {
        "key": "article",
        "label": "Article / DOI"
      },
      {
        "key": "indexed",
        "label": "Indexing"
      },
      {
        "key": "impact",
        "label": "Impact Factor"
      },
      {
        "key": "recognition",
        "label": "Recognition Link"
      }
    ],
    "rows": journals
  },
  {
    "id": "conferences-books",
    "title": "Conference Papers, Books and Book Chapters",
    "eyebrow": "3.3.2 Conference / Books",
    "description": "3.3.2 Number of books and chapters in edited volumes/books published and papers published in national/ international conference proceedings per teacher during the Academic year June2025-March 2026",
    "icon": "ri-book-open-line",
    "accent": "sky",
    "columns": [
      {
        "key": "no",
        "label": "Sl. No."
      },
      {
        "key": "teacher",
        "label": "Name of the Teacher"
      },
      {
        "key": "book",
        "label": "Book / Chapter Published"
      },
      {
        "key": "paper",
        "label": "Title of the Paper"
      },
      {
        "key": "proceedings",
        "label": "Proceedings"
      },
      {
        "key": "conference",
        "label": "Conference / Category"
      },
      {
        "key": "level",
        "label": "National / International"
      },
      {
        "key": "year",
        "label": "Publication Date"
      },
      {
        "key": "isbn",
        "label": "ISBN"
      },
      {
        "key": "institute",
        "label": "Affiliating Institute"
      },
      {
        "key": "publisher",
        "label": "Publisher"
      },
      {
        "key": "link",
        "label": "Link"
      }
    ],
    "rows": conferences
  }
];

export const researchSummary = [
  {
    "label": "Funded Projects",
    "value": "4",
    "icon": "ri-funds-line",
    "color": "from-emerald-500 to-teal-600"
  },
  {
    "label": "Patents",
    "value": "12",
    "icon": "ri-lightbulb-flash-line",
    "color": "from-rose-500 to-pink-600"
  },
  {
    "label": "Journal Publications",
    "value": "20",
    "icon": "ri-article-line",
    "color": "from-violet-500 to-purple-600"
  },
  {
    "label": "Conference / Book Records",
    "value": "23",
    "icon": "ri-book-open-line",
    "color": "from-sky-500 to-blue-600"
  },
  {
    "label": "Remuneration Total",
    "value": "Rs.98,050",
    "icon": "ri-award-line",
    "color": "from-amber-500 to-orange-600"
  }
];
