import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.avif';
import profileImg2 from '../assets/profileImg2.avif';
import projectImg1 from '../assets/project1.avif';
import projectImg2 from '../assets/project2.avif';
import projectImg3 from '../assets/project3.avif';
import projectImg4 from '../assets/project4.avif';
import projectImg5 from '../assets/project5.avif';
import projectImg6 from '../assets/project6.avif';
import projectImg7 from '../assets/project7.avif';
import projectImg8 from '../assets/project8.avif';
import projectImg9 from '../assets/project9.avif';
import projectImg10 from '../assets/project10.avif';
import projectImg11 from '../assets/project11.avif';
import projectImg12 from '../assets/project12.avif';
import projectImg13 from '../assets/project13.avif';
import projectImg14 from '../assets/project14.avif';










export const assets = {
  profileImg, profileImg2,
}


export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: 'Innovative',
    description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
    color: 'text-purple'
  },
  {
    icon: FaPaintBrush,
    title: 'Design Oriented',
    description: 'Beautiful design and user experience are at the heart of everything I create.',
    color: 'text-pink'
  },
  {
    icon: FaCode,
    title: 'Clean Code',
    description: 'I write maintainable, efficient code following best practices and modern patterns.',
    color: 'text-blue'
  }
];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['HTMl', 'CSS', 'Java Script', 'React JS']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express JS']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'Postman']
  },

  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'Framer',]
  },
  {
    title: 'Web Hosting',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my developyment .',
    tags: ['Netlify', 'Versal']
  },
  {
    title: 'UI/UX ',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my developyment .',
    tags: ['Tailwind CSS', 'BootStrap']
  }
];



export const projects = [
  {
    title: "Password Generator",
    description: "A Simple Random Password Generator App With AlphaNumeric and Symbols..",
    image: projectImg1,
    tech: ["React"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "https://reactjs-passwordgeneratorapp.netlify.app/",
    code: "https://github.com/salmanameer2/React-Js-Password-Generator",
  },
  {
    title: "Weather App",
    description: "A Simple Weather App That Show Real-Time Weather.",
    image: projectImg2,
    tech: ["React JS", "CSS", "OpenWeatherMap API"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    demo: "https://react-myweatherapp.netlify.app/",
    code: "https://github.com/salmanameer2/React-JS-Weather-App",
  },
  {
    title: "Add to Car",
    description: "Add to Cart Using Redux ToolKit.",
    image: projectImg3,
    tech: ["React", "CSS", "Redux ToolKit"],
    icons: [FaReact, FaDatabase],
    demo: "https://addtocart-reduxto.netlify.app/",
    code: "https://github.com/salmanameer2/React-Add-to-Cart-Redux-Toolkit-",
  },
  {
    title: "Add to Cart",
    description: " Add to Cart Functionality Using Context API.",
    image: projectImg4,
    tech: ["React", "Tailwind CSS", "Context-API"],
    icons: [FaReact, FaCloud],
    demo: "https://react-add-to-cart-context-api.netlify.app/",
    code: "https://github.com/salmanameer2/React-Add-to-Cart-Context-API-",
  },
  {
    title: "Todo List App",
    description: "A real-time chat application with group messaging, emojis, and file sharing.",
    image: projectImg5,
    tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "https://react-todoapp-reduxtk.netlify.app/",
    code: "https://github.com/salmanameer2/React-Todo-App-Redux-Toolkit-",
  },
  {
    title: "React Router DOM",
    description: "Showing dynamic Route using React Router DOM.",
    image: projectImg6,
    tech: ["React", "React Router DOM", "CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://reactjs-routerdom.netlify.app/",
    code: "https://github.com/salmanameer2/React-Router-DOM",
  },
  {
    title: "Chat App",
    description: "Real Time Chat App wether its About Texting or Sharing Media this ChatApp is just for you.",
    image: projectImg7,
    tech: ["React", "Node.js", "Socket.IO", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://react-chat-app-socket-io-psi.vercel.app/",
    code: "https://github.com/salmanameer2/React-Chat-App-socket.io-",
  },
  {
    title: "Mern Authentication",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg8,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Expanse Management System",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg9,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://react-expanse-mangement-app.vercel.app/login",
    code: "https://github.com/salmanameer2/React-Expanse-Mangement-App",
  },
  {
    title: "Real Estate Management System",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg10,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://react-real-estate-management-system.vercel.app/",
    code: "https://github.com/salmanameer2/React-Real-Estate-Management-System",
  },
  {
    title: "Game Storm Studio",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg11,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://gamestormstudios-clone.netlify.app/",
    code: "https://github.com/salmanameer2/Game-Storm-Studios-Clone-HomePage-HTML",
  },
  {
    title: "WunderLust Travels",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg12,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://wunderlust-travels.netlify.app/",
    code: "https://github.com/salmanameer2/Wunderlust-Travel-Website-HTML",
  },
  {
    title: "Parallax Scrolling Animation",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg13,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://parallax-scroll-sample-html.netlify.app/",
    code: "https://github.com/salmanameer2/Parallax-Scroll-Sample-HTML",
  },
  {
    title: "Zomato Clone",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg14,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://zomato-myclone.netlify.app/",
    code: "https://github.com/salmanameer2/Zomato-clone",
  },
];



