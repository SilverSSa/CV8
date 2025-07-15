export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: number;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Technical' | 'Game Dev' | 'Soft Skills' | 'Tools';
  level: number;
}

export interface ProjectImage {
  url: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  technologies: string[];
  features: string[];
  imageUrl: string;
  images: ProjectImage[];
  links?: {
    demo?: string;
    github?: string;
    itch?: string;
  };
}

export interface Language {
  id: string;
  name: string;
  level: string;
  proficiency: number;
}

export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  location: string;
  website: string;
  itch: string;
  summary: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  certifications: Certification[];
  skills: Skill[];
  projects: Project[];
  languages: Language[];
}

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: "Mohammed Hasan Alsfeany",
    title: "Unity Gameplay Developer & DigiPen Trainee",
    phone: "+966544549011",
    email: "mohalsfeany@gmail.com",
    linkedin: "mohammed-alsfeany",
    location: "Taif / Makkah Region",
    website: "Alsfeany.online",
    itch: "alsfeany.itch.io",
    summary: "Passionate Unity Gameplay Developer currently training at DigiPen Institute. Specialized in C# programming, game mechanics, and rapid prototyping. Experienced in leading small teams and delivering polished games under tight deadlines."
  },
  certifications: [
    {
      id: "1",
      title: "Concepts and Applications of Artificial Intelligence in Healthcare",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "AI/ML",
      description: "Advanced certification covering AI applications in healthcare systems",
      imageUrl: "https://i.ibb.co/520tmCD/image.jpg"
    },
    {
      id: "2",
      title: "Fundamentals of Blockchain",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Blockchain",
      description: "Comprehensive understanding of blockchain technology and its applications",
      imageUrl: "https://i.ibb.co/x6VNQRN/2.jpg"
    },
    {
      id: "3",
      title: "Blockchain in the Logistics and Transportation Sector",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Blockchain",
      description: "Specialized knowledge in blockchain applications for logistics",
      imageUrl: "https://i.ibb.co/QNLbLxd/3.jpg"
    },
    {
      id: "4",
      title: "Ethical Hacking and System Testing",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Security",
      description: "Cybersecurity fundamentals and ethical hacking methodologies",
      imageUrl: "https://i.ibb.co/tC9Rhph/4.jpg"
    },
    {
      id: "5",
      title: "Data Science Tools",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Data Science",
      description: "Proficiency in modern data science tools and methodologies",
      imageUrl: "https://i.ibb.co/By6xPXF/6.jpg"
    },
    {
      id: "6",
      title: "Google MeetUp Hackathon 4",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Competition",
      description: "Participated in Google's prestigious hackathon event",
      imageUrl: "https://i.ibb.co/vdh3KTp/7.jpg"
    },
    {
      id: "7",
      title: "Information Representation and Data Organization Course",
      issuer: "Training Provider",
      date: "24/7/7",
      year: 2024,
      category: "Data Management",
      description: "Advanced data organization and representation techniques",
      imageUrl: "https://i.ibb.co/MpxKRDt/Information-Representation-and-Data-Organization-Course-Arabic-1-compressed.jpg"
    },
    {
      id: "8",
      title: "The Basics of NoSQL and NewSQL Big Data Management Mechanism",
      issuer: "Training Provider",
      date: "24/8/14",
      year: 2024,
      category: "Database",
      description: "Modern database technologies and big data management",
      imageUrl: "https://i.ibb.co/N1Gs2zk/The-Basics-of-No-SQL-and-New-SQL-Big-Data-Management-Mechanism-1-compressed.jpg"
    },
    {
      id: "9",
      title: "Neom Trainee Internship with DigiPen",
      issuer: "DigiPen Institute",
      date: "24/11/14-2025/7/1",
      year: 2024,
      category: "Internship",
      description: "Comprehensive Unity game development internship program focusing on gameplay programming and team collaboration",
      imageUrl: "https://blogs.uoregon.edu/newmediaculture/files/2017/02/dplogo-pmrk1e-768x192.png"
    },
    {
      id: "10",
      title: "Applications of Data Science in E-commerce",
      issuer: "Google",
      date: "2024 Feb",
      year: 2024,
      category: "Data Science",
      description: "Specialized applications of data science in e-commerce platforms",
      imageUrl: "https://i.ibb.co/fDbmXST/5.jpg"
    }
  ],
  skills: [
    { id: "1", name: "Unity Engine", category: "Game Dev", level: 75 },
    { id: "2", name: "C# Programming", category: "Technical", level: 80 },
    { id: "3", name: "Gameplay Programming", category: "Game Dev", level: 80 },
    { id: "4", name: "Game Physics", category: "Game Dev", level: 60 },
    { id: "5", name: "Scene Management", category: "Game Dev", level: 75 },
    { id: "6", name: "VFX & Particle Systems", category: "Game Dev", level: 37 },
    { id: "7", name: "Rapid Prototyping", category: "Game Dev", level: 70 },
    { id: "8", name: "Team Leadership", category: "Soft Skills", level: 85 },
    { id: "9", name: "Project Management", category: "Soft Skills", level: 35 },
    { id: "10", name: "JavaScript", category: "Technical", level: 46 },
    { id: "11", name: "Python", category: "Technical", level: 26 },
    { id: "12", name: "Java", category: "Technical", level: 78 },
    { id: "13", name: "Object Oriented Programming", category: "Technical", level: 90 },
    { id: "14", name: "Unreal Engine", category: "Game Dev", level: 60 },
    { id: "15", name: "Microsoft Office Professional", category: "Tools", level: 72 },
    { id: "16", name: "Excel Manipulation", category: "Tools", level: 22 },
    { id: "17", name: "Character animation", category: "Game Dev", level: 56 }
  ],
  projects: [
    {
      id: "1",
      title: "Descent (Asteroid Style)",
      category: "Game Development",
      description: "A fast-paced retro arcade shooter with fluid movement and dynamic enemy spawning.",
      role: "Lead Programmer & Producer",
      technologies: ["Unity", "C#", "Game Design"],
      features: [
        "Developed player controls, shooting mechanics, and wave progression using C#",
        "Managed project timeline and scope to meet a 3-day delivery deadline with a 3-person team",
        "Rescoped game to focus on the core mechanic for efficient completion",
        "Rescoped visual style by using an initial outline sketch as the final look to save time—since no artist was on the team"
      ],
      imageUrl: "https://img.itch.zone/aW1nLzE5NzY2MDM0LnBuZw==/original/38RGbe.png",
      images: [
        { url: "https://img.itch.zone/aW1nLzE5NzY2MDM0LnBuZw==/original/38RGbe.png", caption: "Main gameplay showing asteroid field navigation" },
        { url: "https://images.pexels.com/photos/586089/pexels-photo-586089.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Player ship with shooting mechanics" }
      ],
      links: { itch: "alsfeany.itch.io" }
    },
    {
      id: "2",
      title: "Our Majlis (Match Three)",
      category: "Game Development",
      description: "A culturally-inspired match-three puzzle game based on traditional Saudi coffee cups.",
      role: "Gameplay Programmer & Project Director",
      technologies: ["Unity", "Scene Switching", "VFX"],
      features: [
        "Implemented spawning system for coffee cups, swap-matching logic, and auto-match detection",
        "Added sound effects, visual feedback, and finishing condition logic",
        "Directed the game's concept and theme integration based on Saudi cultural elements"
      ],
      imageUrl: "https://img.itch.zone/aW1nLzIwMjc4MDc0LnBuZw==/original/2a%2BQQE.png",
      images: [
        { url: "https://img.itch.zone/aW1nLzIwMjc4MDc0LnBuZw==/original/2a%2BQQE.png", caption: "Match-three gameplay with Saudi coffee cup theme" },
        { url: "https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Cultural elements and visual feedback system" }
      ],
      links: { itch: "alsfeany.itch.io" }
    },
    {
      id: "3",
      title: "Boo PinBall",
      category: "Game Development",
      description: "A horror-themed pinball game with interactive physics and supernatural elements.",
      role: "Gameplay & Physics Programmer",
      technologies: ["Unity", "Physics Simulation", "Game Design"],
      features: [
        "Built custom pinball physics, bumpers, and interactive scoring systems",
        "Designed scene transitions and dynamic feedback mechanisms"
      ],
      imageUrl: "https://i.imgur.com/lanbg1K.png",
      images: [
        { url: "https://i.imgur.com/lanbg1K.png", caption: "Horror-themed pinball table with supernatural elements" },
        { url: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Physics simulation and scoring system" }
      ],
      links: { itch: "alsfeany.itch.io" }
    },
    {
      id: "4",
      title: "BrickStorm: Order & Chaos",
      category: "Game Development",
      description: "A fast-paced brick breaker featuring dimensional shifts between Order and Chaos realms.",
      role: "Lead Gameplay Programmer",
      technologies: ["Unity", "Scene Switching", "VFX"],
      features: [
        "Programmed dual-scene transitions and black hole mechanics",
        "Designed reactive tentacle hazards and escalating difficulty",
        "Built 3-life system with immersive visual feedback and control feel",
        "Managed project scaling to balance gameplay, art, sound, and theme integration under the Chaos vs. Order concept"
      ],
      imageUrl: "https://i.ibb.co/wFZTdsSS/brickstorm.png",
      images: [
        { url: "https://i.ibb.co/wFZTdsSS/brickstorm.png", caption: "Order realm with structured brick patterns" },
        { url: "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "Chaos realm with dynamic tentacle hazards" }
      ],
      links: { itch: "alsfeany.itch.io" }
    },
    {
      id: "5",
      title: "AI Assistant through PDF React",
      category: "AI/Web Development",
      description: "An intelligent PDF processing application with voice input capabilities, built using React and AI technologies.",
      role: "Full-Stack Developer",
      technologies: ["React", "AI/ML", "Voice Recognition", "PDF Processing"],
      features: ["Voice-to-text input", "PDF analysis", "Interactive AI responses", "Real-time processing"],
      imageUrl: "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=800",
      images: [
        { url: "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=800", caption: "AI interface with PDF processing capabilities" }
      ]
    }
  ],
  languages: [
    { id: "1", name: "Arabic", level: "Native", proficiency: 100 },
    { id: "2", name: "English", level: "Intermediate", proficiency: 73 },
    { id: "3", name: "Japanese", level: "Beginner", proficiency: 25 },
    { id: "4", name: "Turkish", level: "Beginner", proficiency: 15 },
    { id: "5", name: "Spanish", level: "Beginner", proficiency: 11 }
  ]
};