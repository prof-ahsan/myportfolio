import project1 from '../../assets/project1.jpeg';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/glassware.webp';
import project4 from '../../assets/vosshome.webp';
import project5 from '../../assets/realestate.webp';
import project6 from '../../assets/realclientproject.webp';
import project7 from '../../assets/elite.webp';

export const categories = ["All Projects", "Frontend", "WordPress"];

export const projects = [
  {
    id: 10,
    title: "Rio Rubber Track Client Website",
    category: "WordPress",
    image: project6,
    skills: ["WordPress", "Elementor Pro", "HTML", "CSS"],
    desc: "Responsive business website built for a rubber and heavy-equipment parts company, developed according to client requirements in collaboration with a developer.",
    liveLink: "https://www.riotrack.com/",
  },
  {
    id: 1,
    title: "Real Estate Property Website",
    category: "WordPress",
    image: project5,
    skills: ["WordPress", "Elementor Pro", "ACF", "Custom Post Types", "Loop Grid"],
    desc: "Responsive property website with property listings and detailed property pages.",
    liveLink: "https://realestatewebsite.freedev.app/",
  },
  {
    id: 2,
    title: "E-Commerce Website",
    category: "WordPress",
    image: project3,
    skills: ["WordPress", "WooCommerce", "Elementor Pro"],
    desc: "Complete online store with product listings, shopping cart and checkout experience.",
    liveLink: "https://mywoostore.great-site.net/",
    videoLink: "https://drive.google.com/file/d/1VfH1w4-1hunZ0IitmyYhKiA3bJc85bLM/view?usp=drive_link",
  },
  {
    id: 3,
    title: "VOSS Security Solutions",
    category: "WordPress",
    image: project4,
    skills: ["WordPress", "Elementor Pro", "Website Redesign", "UI Improvement"],
    desc: "Modern website redesign with improved UX, responsive layout, and professional interface.",
    liveLink: "https://voss.fast-page.org/",
    videoLink: "https://drive.google.com/file/d/1lw84iSJG6gL5J8As4jkFIe2k_a-ZR3B7/view?usp=drive_link",
  },
  {
    id: 6,
    title: "Modern Web Design & Marketing Agency",
    category: "WordPress",
    image: project2,
    skills: ["WordPress", "Elementor Pro", "Responsive Design"],
    desc: "Designed and developed a modern, professional website for NFP Marketing, featuring a clean layout, engaging visuals, and a user-friendly experience.",
    liveLink: "https://staging.nfpmarketing.nl/",
  },
  {
    id: 7,
    title: "Elite Athlete – Fitness & WooCommerce Website",
    category: "WordPress",
    image: project7,
    skills: ["WordPress", "WooCommerce", "Responsive Design"],
    desc: "Designed a modern, responsive fitness website using WordPress and Elementor, with WooCommerce integration for a seamless shopping experience.",
    liveLink: "https://elite-athlete.es/",
  },
  {
    id: 4,
    title: "Frozen Flakes Website Clone",
    category: "Frontend",
    image: project1,
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    desc: "A fully responsive Frozen Flakes website clone showcasing modern UI design and front-end development skills.",
    liveLink: "https://frozenflake.netlify.app/",
    codeLink: "https://github.com/prof-ahsan/Frozen-Flake-Clone",
  },
  {
    id: 5,
    title: "E-Commerce Platform",
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
    skills: ["React", "Tailwind CSS", "JavaScript", "Node.js"],
    desc: "A full-stack e-commerce solution with cart, checkout, and CMS.",
    liveLink: "https://e-commerceprojectsite.netlify.app/",
    codeLink: "https://github.com/prof-ahsan/E-Commerce-Web",
  },
];
