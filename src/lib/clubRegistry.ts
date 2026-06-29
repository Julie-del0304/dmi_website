/**
 * Club Registry
 * 
 * This module acts as the central source of truth for all student club data.
 * Maintaining this as a structured registry ensures that new clubs can be added
 * or edited in one place rather than hunting through components.
 */

/**
 * Represents a concise objective for a club.
 */
export interface ClubObjective {
  /** A short, catchy title for the goal */
  title: string;
  /** A brief explanation of what the objective entails */
  desc: string;
}

/**
 * Detailed information required to render a club's landing page.
 */
export interface ClubDetail {
  /** The full display name of the club */
  name: string;
  /** A narrative description of the club's mission */
  about: string;
  /** A list of key goals the club aims to achieve */
  objectives: ClubObjective[];
}

/**
 * The core data store for all clubs.
 * Key: The URL-friendly "slug" identifier.
 * Value: The human-readable details.
 */
export const CLUB_REGISTRY: Record<string, ClubDetail> = {
  'renewable-energy-eee': {
    name: 'Renewable Energy Club – EEE',
    about: 'Dedicated to exploring and promoting renewable energy solutions in electrical engineering.',
    objectives: [
      { title: 'Renewable Technologies', desc: 'Explore and study renewable energy technologies' },
      { title: 'Sustainability', desc: 'Promote sustainable energy practices' },
      { title: 'Workshops', desc: 'Conduct workshops and seminars' },
    ],
  },
  'coding-aids': {
    name: 'Coding Club – AI&DS',
    about: 'A community for developers passionate about artificial intelligence and data science.',
    objectives: [
      { title: 'AI/ML Skills', desc: 'Build coding skills in AI and Machine Learning' },
      { title: 'Real Projects', desc: 'Work on real-world AI projects' },
      { title: 'Knowledge Sharing', desc: 'Share knowledge and best practices' },
    ],
  },
  'design-scripting-cse': {
    name: 'Design & Scripting Club – CSE',
    about: 'Bringing creative design and scripting together for Computer Science students.',
    objectives: [
      { title: 'Design Tools', desc: 'Master design and scripting tools' },
      { title: 'Innovation', desc: 'Create innovative solutions' },
      { title: 'Collaboration', desc: 'Collaborate on projects' },
    ],
  },
  'iot-ece': {
    name: 'IoT Club – ECE',
    about: 'Exploring Internet of Things and embedded systems for Electronics and Communication Engineering.',
    objectives: [
      { title: 'IoT Apps', desc: 'Build IoT applications' },
      { title: 'Embedded Systems', desc: 'Learn embedded systems development' },
      { title: 'Hardware', desc: 'Work with microcontrollers and sensors' },
    ],
  },
  'drone-mech': {
    name: 'Drone Club – MECH',
    about: 'Mechanical engineering enthusiasts exploring drone design and autonomous systems.',
    objectives: [
      { title: 'Drone Design', desc: 'Design and build drones' },
      { title: 'Autonomous Flight', desc: 'Explore autonomous flight systems' },
      { title: 'Competition', desc: 'Participate in drone competitions' },
    ],
  },
  'shakespeare-sh': {
    name: 'Shakespeare Club – S&H',
    about: 'Celebrating the works of Shakespeare and classic literature through discussions and performances.',
    objectives: [
      { title: 'Literary Study', desc: 'Study Shakespearean works in depth' },
      { title: 'Discussions', desc: 'Organize literary discussions' },
      { title: 'Performances', desc: 'Perform dramatic readings and plays' },
    ],
  },
  'bacon-sh': {
    name: 'Bacon Club – S&H',
    about: 'A club dedicated to exploring philosophy, literature, and intellectual discourse.',
    objectives: [
      { title: 'Philosophy', desc: 'Discuss philosophical concepts' },
      { title: 'Ideas', desc: 'Explore intellectual ideas' },
      { title: 'Seminars', desc: 'Organize seminars and talks' },
    ],
  },
  'innovative-x-sh': {
    name: 'Innovative X Club – S&H',
    about: 'Fostering innovation and creative thinking in humanities and social sciences.',
    objectives: [
      { title: 'Innovation', desc: 'Generate innovative ideas' },
      { title: 'Projects', desc: 'Work on creative projects' },
      { title: 'Community', desc: 'Share innovations with the community' },
    ],
  },
  'quantum-dot-sh': {
    name: 'Quantum Dot Club – S&H',
    about: 'Exploring quantum concepts and their applications in modern science.',
    objectives: [
      { title: 'Quantum Mechanics', desc: 'Learn quantum mechanics concepts' },
      { title: 'Applications', desc: 'Discuss quantum applications in science' },
      { title: 'Research', desc: 'Conduct research projects' },
    ],
  },
  'ramanujan-sh': {
    name: 'Ramanujan Club – S&H',
    about: 'Dedicated to mathematics and celebrating the legacy of Srinivasa Ramanujan.',
    objectives: [
      { title: 'Mathematics', desc: 'Explore advanced mathematics topics' },
      { title: 'Problem Solving', desc: 'Solve mathematical problems' },
      { title: 'Competition', desc: 'Organize math competitions' },
    ],
  },
  'innovators-it': {
    name: 'Innovators Club – IT',
    about: 'Information Technology students pooling their skills to drive innovation.',
    objectives: [
      { title: 'IT Solutions', desc: 'Create innovative IT solutions' },
      { title: 'Tech Projects', desc: 'Collaborate on tech projects' },
      { title: 'Knowledge', desc: 'Share technical knowledge' },
    ],
  },
  'eco-sh': {
    name: 'Eco Club – S&H',
    about: 'Environmental consciousness and sustainability advocacy for a better future.',
    objectives: [
      { title: 'Awareness', desc: 'Promote environmental awareness' },
      { title: 'Sustainability', desc: 'Work on sustainability projects' },
      { title: 'Campaigns', desc: 'Organize environmental campaigns' },
    ],
  },
};

/**
 * CLUB_SLUGS
 * A convenience map of slug -> Name. 
 * Instead of manually typing this out (prone to AI-ish redundancy), we derive it
 * programmatically from the registry to ensure consistency.
 */
export const CLUB_SLUGS: Record<string, string> = Object.entries(CLUB_REGISTRY).reduce(
  (acc, [slug, details]) => {
    acc[slug] = details.name;
    return acc;
  },
  {} as Record<string, string>
);
