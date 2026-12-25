import homeHeader from "../assets/images/homeHeader.jpg";
import aboutHeader from "../assets/images/aboutHeader.jpg";
import projectsHeader from "../assets/images/projectsHeader.jpeg";
import experienceHeader from "../assets/images/experienceHeader.jpg";
import contactHeader from "../assets/images/contactHeader.jpg";
import linkedinIcon from "../assets/images/linkedinIcon.svg";
import githubIcon from "../assets/images/githubIcon.svg";
import youtubeIcon from "../assets/images/youtubeIcon.svg";
import mailIcon from "../assets/images/mailIcon.svg";
import tesseraThumbnail from "../assets/images/tesseraThumbnail.jpg";
import artPortfolioThumbnail from "../assets/images/artPortfolioThumbnail.jpeg";
import spotifyComputerVisionThumbnail from "../assets/images/spotifyComputerVisionThumbnail.jpeg";
import digiFitThumbnail from "../assets/images/DigiFit.png";
import myRotationsThumbnail from "../assets/images/myRotationsThumbnail.jpg";
import georgiaTechLogo from "../assets/images/gt.png";
import njitLogo from "../assets/images/njit.jpg";
import optumLogo from "../assets/images/optum.png";
import colgateLogo from "../assets/images/colgate.jpeg";
import bdLogo from "../assets/images/bd.jpg";
import aboutMe from "../assets/images/me.jpg";
import njitAbout from "../assets/images/njit.jpeg";
import skateboarding from "../assets/images/skateboarding.JPG";
import hiking from "../assets/images/hiking.jpg";
import yoyoing from "../assets/images/yoyoing.jpg";
import blonde from "../assets/images/blonde.jpeg";
import rodeo from "../assets/images/rodeo.jpg";
import whatCouldPossiblyGoWrong from "../assets/images/whatcouldpossiblygowrong.webp";
import letsStartHere from "../assets/images/letsstarthere.jpeg";

export const navigation = [
  { label: "Home", href: "#home", image: homeHeader },
  { label: "About", href: "#about", image: aboutHeader },
  { label: "Projects", href: "#projects", image: projectsHeader },
  {
    label: "Experience",
    href: "#experience",
    image: experienceHeader,
  },
  { label: "Contact", href: "#contact", image: contactHeader },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/benmcca/",
    image: linkedinIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/benmcca",
    image: githubIcon,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@benmcca?si=Kcmm_MvctYVRqAcA",
    image: youtubeIcon,
  },
  {
    label: "Email",
    href: "mailto:benmccabe19@gmail.com",
    image: mailIcon,
  },
];

export const projects = [
  {
    title: "tessera",
    date: "Dec. '26",
    href: "https://benmakes.vercel.app/26",
    image: tesseraThumbnail,
    description:
      "A collection of photographs from Japan, captured on a digicam and brought together in my first published photo book.",
  },
  {
    title: "Art Portfolio",
    date: "Sept. '26",
    href: "https://benmakes.vercel.app/",
    image: artPortfolioThumbnail,
    description:
      "A personal portfolio showcasing my paintings, woodworking projects, videos, and other creative work.",
  },
  {
    title: "Spotify Gesture Control",
    date: "Feb. '25",
    href: "https://github.com/benmcca/spotifyComputerVision",
    image: spotifyComputerVisionThumbnail,
    description:
      "A computer vision project that uses hand gestures to control Spotify on macOS, with real-time hand tracking and gesture-based media and volume controls.",
  },
  {
    title: "DigiFit",
    date: "Dec. '24",
    href: "https://www.youtube.com/watch?v=bpV8qwx5OAY",
    image: digiFitThumbnail,
    description:
      "A Kotlin mobile app that lets users build a digital closet from photos of their clothing and create and share outfit combinations.",
  },
  {
    title: "myRotations",
    date: "July '24",
    href: "https://myrotations.vercel.app/",
    image: myRotationsThumbnail,
    description:
      "A music discovery platform built with the MERN stack and iTunes API, featuring my most-listened-to albums and a UI I'm especially proud of.",
  },
];

export const education = [
  {
    school: "Georgia Institute of Technology",
    logo: georgiaTechLogo,
    degree: "M.S. in Computer Science",
    credential: "OMSCS",
    date: "2025 -",
    current: true,
    details: ["Artificial Intelligence, Machine Learning for Trading, Game AI, AI Ethics"],
  },
  {
    school: "New Jersey Institute of Technology",
    logo: njitLogo,
    degree: "B.S. in Computer Science",
    credential: "Albert Dorman Honors College",
    date: "2021 - 2025",
    details: [
      "Data Structures & Algorithms, Web Development, Mobile Programming, UI Design, Machine Learning, Data Science",
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Optum",
    logo: optumLogo,
    date: "July '25 -",
    current: true,
    details: [
      "Internal forum and knowledge base platform for developers",
      "Azure infrastructure",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Colgate-Palmolive",
    logo: colgateLogo,
    date: "Sept. '24 - May '25",
    details: [
      "Web tool to display up to date nutrition information for products on online retailers",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Optum",
    logo: optumLogo,
    date: "June '24 - Aug. '24",
    details: [
      "CI/CD migration from Jenkins to GitHub Actions",
      "Intern team scrum master",
    ],
  },
  {
    role: "IT Developer Intern",
    company: "Colgate-Palmolive",
    logo: colgateLogo,
    date: "Sept. '23 - May '24",
    details: [
      "Splunk dashboards for reporting and system monitoring",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Optum",
    logo: optumLogo,
    date: "June '23 - Aug. '23",
    details: [
      "Developing internal job board",
    ],
  },
  {
    role: "IT Developer Intern",
    company: "Colgate-Palmolive",
    logo: colgateLogo,
    date: "June '22 - May '23",
    details: [
      "Creating scheduled jobs to automate reporting and manual IT work",
    ],
  },
  {
    role: "Material Science Research Intern",
    company: "Becton Dickinson",
    logo: bdLogo,
    date: "Sept. '20 - May '21",
    details: [
      "Computer vision tool for syringe development",
    ],
  },
];

const MONTHS = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

const parseMonthYear = (value) => {
  const match = value.trim().match(/^([A-Za-z]+)\.?\s+'(\d{2})$/);
  if (!match) {
    throw new Error(`Unable to parse experience date: ${value}`);
  }

  const month = MONTHS[match[1].toLowerCase()];
  if (month === undefined) {
    throw new Error(`Unable to parse experience month: ${value}`);
  }

  return { year: 2000 + Number(match[2]), month };
};

const monthIndex = ({ year, month }) => year * 12 + month;

const currentMonthYear = () => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
};

const parseRoleRange = (role) => {
  const [startRaw, endRaw = ""] = role.date.split("-").map((part) => part.trim());
  return {
    start: parseMonthYear(startRaw),
    end: role.current || !endRaw ? currentMonthYear() : parseMonthYear(endRaw),
  };
};

const formatDuration = (months) => {
  const total = Math.max(1, months);
  const years = Math.floor(total / 12);
  const remainingMonths = total % 12;
  const parts = [];

  if (years) {
    parts.push(`${years} yr${years === 1 ? "" : "s"}`);
  }

  if (remainingMonths) {
    parts.push(`${remainingMonths} mo`);
  }

  return parts.join(" ");
};

const getRoleDurationMonths = (role) => {
  const { start, end } = parseRoleRange(role);
  return Math.max(1, monthIndex(end) - monthIndex(start));
};

const getCompanyDuration = (roles) =>
  formatDuration(roles.reduce((total, role) => total + getRoleDurationMonths(role), 0));

export const groupExperienceByCompany = (entries) => {
  const groups = [];
  const indexByCompany = new Map();

  for (const entry of entries) {
    if (!indexByCompany.has(entry.company)) {
      indexByCompany.set(entry.company, groups.length);
      groups.push({
        company: entry.company,
        logo: entry.logo,
        roles: [],
      });
    }

    groups[indexByCompany.get(entry.company)].roles.push(entry);
  }

  return groups.map((group) => ({
    ...group,
    duration: getCompanyDuration(group.roles),
  }));
};

export const aboutImages = {
  default: { src: aboutMe, rotation: "-2deg" },
  njit: { src: njitAbout, rotation: "1deg" },
  skateboarding: { src: skateboarding, rotation: "3deg" },
  hiking: { src: hiking, rotation: "1deg" },
  yoyo: { src: yoyoing, rotation: "4deg" },
  blonde: { src: blonde, rotation: "2deg" },
  rodeo: { src: rodeo, rotation: "3deg" },
  what: { src: whatCouldPossiblyGoWrong, rotation: "4deg" },
  lets: { src: letsStartHere, rotation: "1deg" },
};
