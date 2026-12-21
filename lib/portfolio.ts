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

export type SkillWorkSource = "featured" | "earlier" | "experience"

export type SkillWork = {
  title: string
  source: SkillWorkSource
  href?: string
}

export type Skill = {
  id: string
  name: string
  primary?: boolean
  summary: string
  related?: string[]
  work?: SkillWork[]
}

export type SkillCategory = {
  id: string
  name: string
  skillIds: string[]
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

const toolkitOnly = (name: string) =>
  `Listed in my professional toolkit. This site does not currently document project work with ${name}.`

export const skills: Skill[] = [
  {
    id: "php",
    name: "PHP",
    primary: true,
    summary:
      "Primary language across 11+ years of production work, including Facilities Scheduler, the VTiger CRM, WordPress themes, and Drupal applications.",
    related: ["wordpress", "mysql", "javascript", "html", "css", "symfony", "drupal-10", "vtiger", "codeigniter"],
    work: [
      { title: "Facilities Scheduler", source: "featured", href: featuredProjects[0].href },
      { title: "Customer Relationship Management (CRM)", source: "featured" },
      { title: "4Bite Budget", source: "featured", href: featuredProjects[2].href },
      { title: "Activity Registration", source: "featured", href: featuredProjects[3].href },
    ],
  },
  {
    id: "wordpress",
    name: "WordPress",
    primary: true,
    summary:
      "Primary CMS for contract sites, the rSchoolToday WordPress site, plugin work, and 4Bite Budget.",
    related: ["php", "divi", "gutenberg", "tailwind-css", "mysql", "javascript", "html", "css"],
    work: [
      { title: "4Bite Budget", source: "featured", href: featuredProjects[2].href },
      { title: "Ocean Ridge Property", source: "earlier", href: earlierWork[1].href },
      { title: "Motsai Website", source: "earlier", href: earlierWork[0].href },
      { title: "rSchoolToday Website", source: "earlier", href: earlierWork[2].href },
    ],
  },
  {
    id: "mysql",
    name: "MySQL",
    summary:
      "Used with PHP on Facilities Scheduler, the VTiger CRM, 4Bite Budget, and Activity Registration.",
    related: ["php", "wordpress", "javascript", "symfony", "drupal-10", "vtiger"],
    work: [
      { title: "Facilities Scheduler", source: "featured", href: featuredProjects[0].href },
      { title: "Customer Relationship Management (CRM)", source: "featured" },
      { title: "4Bite Budget", source: "featured", href: featuredProjects[2].href },
      { title: "Activity Registration", source: "featured", href: featuredProjects[3].href },
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    summary:
      "Used on Facilities Scheduler, the VTiger CRM, 4Bite Budget, and Activity Registration.",
    related: ["php", "mysql", "html", "css", "wordpress", "tailwind-css"],
    work: [
      { title: "Facilities Scheduler", source: "featured", href: featuredProjects[0].href },
      { title: "Customer Relationship Management (CRM)", source: "featured" },
      { title: "4Bite Budget", source: "featured", href: featuredProjects[2].href },
      { title: "Activity Registration", source: "featured", href: featuredProjects[3].href },
    ],
  },
  {
    id: "html",
    name: "HTML",
    summary: "Used with CSS and JavaScript on 4Bite Budget, a WordPress web application.",
    related: ["css", "javascript", "php", "wordpress", "tailwind-css"],
    work: [{ title: "4Bite Budget", source: "featured", href: featuredProjects[2].href }],
  },
  {
    id: "css",
    name: "CSS",
    summary: "Used with HTML on 4Bite Budget, including Tailwind CSS.",
    related: ["html", "javascript", "tailwind-css", "wordpress"],
    work: [{ title: "4Bite Budget", source: "featured", href: featuredProjects[2].href }],
  },
  {
    id: "cakephp",
    name: "CakePHP",
    summary: toolkitOnly("CakePHP"),
  },
  {
    id: "codeigniter",
    name: "CodeIgniter",
    summary: "Used on Davao City Brgy Directory, a portal of barangay websites built with PHP and CodeIgniter.",
    related: ["php"],
    work: [
      {
        title: "Davao City Brgy Directory",
        source: "earlier",
        href: earlierWork[6].href,
      },
    ],
  },
  {
    id: "symfony",
    name: "Symfony",
    summary: "Used on Facilities Scheduler v5 from October 2024 to January 2025.",
    related: ["php", "mysql", "javascript"],
    work: [{ title: "Facilities Scheduler", source: "featured", href: featuredProjects[0].href }],
  },
  {
    id: "laravel",
    name: "Laravel",
    summary: toolkitOnly("Laravel"),
  },
  {
    id: "vue",
    name: "Vue.js",
    summary:
      "Used with Nuxt on the Activity Scheduler frontend from February 2020 to December 2020.",
    related: ["nuxt", "javascript"],
    work: [{ title: "Activity Scheduler", source: "experience" }],
  },
  {
    id: "nuxt",
    name: "Nuxt.js",
    summary:
      "Used on the Activity Scheduler frontend from February 2020 to December 2020.",
    related: ["vue", "javascript"],
    work: [{ title: "Activity Scheduler", source: "experience" }],
  },
  {
    id: "react",
    name: "React",
    summary: toolkitOnly("React"),
  },
  {
    id: "nextjs",
    name: "Next.js",
    summary: "Used on Simple Link in Bio, an application inspired by Linktree.",
    work: [{ title: "Simple Link in Bio", source: "earlier", href: earlierWork[3].href }],
  },
  {
    id: "nodejs",
    name: "Node.js",
    summary: toolkitOnly("Node.js"),
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    summary: "Used with CSS on 4Bite Budget.",
    related: ["css", "html", "wordpress", "php"],
    work: [{ title: "4Bite Budget", source: "featured", href: featuredProjects[2].href }],
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    summary: toolkitOnly("Bootstrap"),
  },
  {
    id: "jquery",
    name: "jQuery",
    summary: toolkitOnly("jQuery"),
  },
  {
    id: "sage",
    name: "Sage",
    summary: toolkitOnly("Sage"),
  },
  {
    id: "drupal-10",
    name: "Drupal 10",
    summary: "Used on Activity Registration from June 2024 to October 2024.",
    related: ["php", "mysql", "javascript"],
    work: [{ title: "Activity Registration", source: "featured", href: featuredProjects[3].href }],
  },
  {
    id: "vtiger",
    name: "VTiger",
    summary: "Used on the company CRM from December 2016 to February 2025.",
    related: ["php", "mysql", "javascript"],
    work: [{ title: "Customer Relationship Management (CRM)", source: "featured" }],
  },
  {
    id: "divi",
    name: "Divi",
    summary: "Used on WordPress contract sites with the Divi 4 theme builder.",
    related: ["wordpress", "php"],
    work: [
      { title: "Motsai Website", source: "earlier", href: earlierWork[0].href },
      { title: "Annette Pearce, LLC", source: "experience" },
      { title: "Level Up Recruitment", source: "experience" },
    ],
  },
  {
    id: "gutenberg",
    name: "Gutenberg",
    summary: "Used on Ocean Ridge Property, a WordPress site for a property management company.",
    related: ["wordpress"],
    work: [{ title: "Ocean Ridge Property", source: "earlier", href: earlierWork[1].href }],
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    summary: toolkitOnly("WooCommerce"),
  },
  {
    id: "git",
    name: "Git",
    summary: "Git on production work, with Docker and basic Linux administration.",
    related: ["docker", "linux"],
  },
  {
    id: "docker",
    name: "Docker",
    summary: "Git on production work, with Docker and basic Linux administration.",
    related: ["git", "linux"],
  },
  {
    id: "linux",
    name: "Linux",
    summary: "Basic Linux administration, alongside Git and Docker on production work.",
    related: ["git", "docker"],
  },
  {
    id: "aws",
    name: "AWS",
    summary: toolkitOnly("AWS"),
  },
  {
    id: "adaptability",
    name: "Adaptability",
    summary:
      "Same products through an acquisition, across PHP, Drupal, Symfony, and WordPress.",
    related: ["php", "wordpress", "drupal-10", "symfony"],
  },
  {
    id: "problem-solving",
    name: "Problem-solving",
    summary:
      "I enjoy understanding how things work, solving complex problems, and turning ideas into practical solutions.",
  },
  {
    id: "communication",
    name: "Communication",
    summary: "Listed among my professional soft skills.",
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: "core",
    name: "Core Technologies",
    skillIds: ["php", "wordpress", "mysql", "javascript", "html", "css"],
  },
  {
    id: "cms",
    name: "CMS & CRM",
    skillIds: ["wordpress", "drupal-10", "vtiger", "divi", "gutenberg", "woocommerce"],
  },
  {
    id: "frameworks",
    name: "Frameworks & Libraries",
    skillIds: [
      "cakephp",
      "codeigniter",
      "symfony",
      "laravel",
      "vue",
      "nuxt",
      "react",
      "nextjs",
      "nodejs",
      "tailwind-css",
      "bootstrap",
      "jquery",
      "sage",
    ],
  },
  {
    id: "devops",
    name: "DevOps & Tools",
    skillIds: ["git", "docker", "linux", "aws"],
  },
  {
    id: "soft",
    name: "Soft Skills",
    skillIds: ["adaptability", "problem-solving", "communication"],
  },
]

export const primarySkillIds = ["php", "wordpress"] as const

export const skillTickerItems = [
  "PHP",
  "WordPress",
  "MySQL",
  "JavaScript",
  "Symfony",
  "Drupal 10",
  "VTiger",
  "Nuxt.js",
  "Tailwind CSS",
  "Divi",
  "Gutenberg",
]
