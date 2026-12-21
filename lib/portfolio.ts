export type ExperienceEntry = {
  company: string
  title: string
  dates: string
  years: string
  bullets: string[]
  technologies?: string[]
  thread?: "dwc-playon"
}

export type Project = {
  title: string
  years: string
  problem?: string
  role?: string
  built?: string
  stack?: string[]
  result?: string
  href?: string
  footnote?: string
  image?: string
  archived?: boolean
}

export type SkillGroup = {
  name: string
  tools: string[]
  proof: string
}

export const profile = {
  name: "Ozy Hale Manipis",
  wordmark: "🚀",
  role: "Senior PHP / WordPress Developer",
  // headline: ["Building and ", "Maintaining", "Systems", "that last"],
  headline: ["Ozy Hale", "", "Manipis"],
  summary:
    "Building and maintaining PHP, WordPress, and CRM applications that last",
  email: "ozyhale@gmail.com",
  github: "https://github.com/ozyhale",
  linkedin: "https://linkedin.com/in/ozyhale",
  location: "",
  availability: "Open to work",
  resumeUrl: "https://drive.google.com/file/d/1P1wvIheMHU_Pqn7fow9tmwQI-u3u55F_/view?usp=sharing",
  portrait: "/portrait.jpg",
  about: [
    "Hi! I'm Ozy Hale Manipis, a web developer with over 11+ years of experience working across web applications, backend systems, and WordPress development.",
    "Throughout my career, I've worked with different teams, technologies, and established products. I enjoy understanding how things work, solving complex problems, and turning ideas into practical solutions.",
    "Beyond development, I'm also passionate about music and creative work, interests that keep me curious and constantly learning."
  ],
  aboutBadges: ["11+ Years Experience", "Philippines", "Remote Ready"],
  codeCard: {
    skills: ["PHP", "WordPress", "MySQL"],
    focus: "Long-running production apps",
  },
}

export const contactLinks = [
  { name: "Email", href: `mailto:${profile.email}`, label: profile.email },
  { name: "GitHub", href: profile.github, label: "github.com/ozyhale" },
  { name: "LinkedIn", href: profile.linkedin, label: "linkedin.com/in/ozyhale" },
]

export const experience: ExperienceEntry[] = [
  {
    company: "Annette Pearce, LLC",
    title: "WordPress / Web Developer, Contract",
    dates: "Feb 2025 – Dec 2026",
    years: "2025-2026",
    technologies: ["PHP", "WordPress", "Divi 4"],
    bullets: [
      "Built the WordPress site’s theme with PHP as a child of Divi 4 theme builder.",
    ],
  },
  {
    company: "Level Up Recruitment",
    title: "Website Manager / WordPress Developer, Contract",
    dates: "Apr 2025 – May 2025",
    years: "2025",
    technologies: ["WordPress", "Divi 4"],
    bullets: ["Worked on the site using Divi 4 theme builder"],
  },
  {
    company: "Ocean Ridge Property",
    title: "WordPress Developer, Contract",
    dates: "Mar 2025 – Apr 2025",
    years: "2025",
    technologies: ["WordPress", "Gutenberg", "Google Cloud"],
    bullets: [
      "Moved the previous Guesty Advanced Web site onto WordPress on Google Cloud.",
    ],
  },
  {
    company: "PlayON! Sports",
    title: "Web Developer",
    dates: "Apr 2023 – Feb 2025",
    years: "2023-2025",
    technologies: ["PHP", "Symfony", "WordPress", "Bedrock", "Fluent Forms", "VTiger", "Drupal 10"],
    thread: "dwc-playon",
    bullets: [
      "Kept the Distributed Website Corporation CRM running after PlayON! Sports acquired the company in 2023.",
      "Maintained RST-WEB, the rSchoolToday site, on WordPress with Bedrock.",
      "Built a WordPress plugin that migrated old contact entries into Fluent Forms.",
      "Worked on Activity Registration in Drupal 10 (Jun 2024 – Oct 2024).",
      "Worked on Facilities Scheduler v5 in Symfony (Oct 2024 – Jan 2025).",
    ],
  },
  {
    company: "Distributed Website Corporation",
    title: "Web Developer",
    dates: "Aug 2014 – Apr 2023",
    years: "2014-2023",
    technologies: ["PHP", "VTiger", "Nuxt"],
    thread: "dwc-playon",
    bullets: [
      "Built Facilities Scheduler in PHP on the company’s custom MVC framework (Aug 2014 – Jan 2020).",
      "Maintained the company CRM on VTiger (Dec 2016 – Feb 2025).",
      "Built the Activity Scheduler frontend in Nuxt (Feb 2020 – Dec 2020).",
      "Migrated VNN Sports’ Salesforce CRM data into VTiger (2021).",
      "Integrated Outreach into VTiger (2021).",
    ],
  },
]

export const featuredProjects: Project[] = [
  {
    title: "Facilities Scheduler",
    years: "2014 – 2025",
    built:
      "A PHP web application for scheduling and managing facilities, including booking and availability tracking.",
    stack: ["PHP", "Symfony", "JavaScript", "MySQL"],
    href: "https://fs-cherrycreek.rschooltoday.com/calendar/new/index/viewtype/1",
    image: "/fs.png",
  },
  {
    title: "Customer Relationship Management (CRM)",
    years: "2016 – 2025",
    built:
      "A custom CRM system built with PHP and VTiger, a popular CRM software.",
    stack: ["PHP", "VTiger", "JavaScript", "MySQL"],
    footnote: "* Link not available; cannot be shared publicly.",
    image: "/crm.png",
  },
  {
    title: "4Bite Budget",
    years: "2025-2026",
    built:
      "A web application inside WordPress using PHP, HTML, CSS with Tailwind, and JavaScript. It lets people create and manage budgets.",
    stack: ["PHP", "WordPress", "Tailwind", "JavaScript", "MySQL"],
    href: "https://4bitebudget.com/",
    image: "/4bitebudget.png",
  },
  {
    title: "Activity Registration",
    years: "2024",
    built:
      "A Custom Drupal web application for managing activity registrations, including user authentication, registration forms, and data management.",
    stack: ["PHP", "Drupal", "JavaScript", "MySQL"],
    href: "https://web.archive.org/web/20250401090518/https://cherrycreek-ar.rschooltoday.com/",
    image: "/ar.png",
  },
]

export const earlierWork: Project[] = [
  {
    title: "Motsai Website",
    years: "2025",
    built:
      "A WordPress site for a company's services, products, and contact details, built with the Divi theme builder.",
    href: "https://web.archive.org/web/20241218014055/https://motsai.com/",
    archived: true,
  },
  {
    title: "Ocean Ridge Property",
    years: "2025",
    built:
      "A WordPress site for a property management company, built with Gutenberg.",
    href: "https://oceanridgeproperty.com.au/",
  },
  {
    title: "rSchoolToday Website",
    years: "2025",
    built:
      "The company site, built with WordPress and Elementor, for services and products.",
    href: "https://web.archive.org/web/20240415025647/https://rschooltoday.com/",
    archived: true,
  },
  {
    title: "Simple Link in Bio",
    years: "2023",
    built:
      "An application inspired by Linktree that puts a person's social links on one URL.",
    href: "https://linkinbio-app-ni-ozy.vercel.app/",
  },
  {
    title: "Work Log System",
    years: "2019",
    built:
      "A personal one-line diary that logs daily work for later reference.",
    href: "https://github.com/ozyhale/ozylogs",
  },
  {
    title: "Mobile Teacher",
    years: "2014",
    built:
      "Web and Android apps for enrolling students and publishing lecture materials, slides, and quizzes.",
    href: "https://github.com/ozyhale/mobile-teacher",
    // image: "/mobile-teacher.png",
  },
  {
    title: "Davao City Brgy Directory",
    years: "2013",
    built:
      "A portal of barangay websites for Davao City, Philippines, built with PHP and CodeIgniter.",
    href: "https://web.archive.org/web/20130904003620/http://dvobrgy.usep.edu.ph/",
    archived: true,
  },
  {
    title: "MVC Project",
    years: "2012",
    built: "A simple MVC framework written in PHP.",
    href: "https://github.com/ozyhale/mvc-project",
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: "Programming Languages",
    tools: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
    proof: "PHP and MySQL on Facilities Scheduler, the VTiger CRM, and WordPress work.",
  },
  {
    name: "Frameworks and Libraries",
    tools: [
      "CakePHP",
      "CodeIgniter",
      "Symfony",
      "Laravel",
      "Node.js",
      "React",
      "Vue",
      "Next.js",
      "Nuxt",
      "Tailwind",
      "Bootstrap",
      "jQuery",
      "Sage",
    ],
    proof: "Symfony on Facilities Scheduler v5. Nuxt on Activity Scheduler.",
  },
  {
    name: "CMS and CRM",
    tools: ["WordPress", "Drupal 10", "VTiger", "Divi", "Gutenberg", "WooCommerce"],
    proof: "WordPress and Divi on contract sites. VTiger from 2016 to 2025. Drupal 10 on Activity Registration.",
  },
  {
    name: "DevOps and Tools",
    tools: ["Git", "Docker", "Linux", "AWS"],
    proof: "Git on production work, with Docker and basic Linux administration.",
  },
  {
    name: "Soft Skills",
    tools: ["Adaptability", "Problem-solving", "Communication"],
    proof: "Same products through an acquisition, across PHP, Drupal, Symfony, and WordPress.",
  },
]
