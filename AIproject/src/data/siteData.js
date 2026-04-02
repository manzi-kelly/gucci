import {
  CircuitBoard,
  Cpu,
  BadgeCheck,
  Shield,
  Bot,
  MessageSquare,
  Radio,
  Users,
  Trophy,
} from "lucide-react";

// FIXED & IMPROVED Direct Image URLs (Better robot images + reliable links)
export const assets = {
  // Main Hero Robot - Large white futuristic humanoid robot (recommended for hero)
  heroRobot: "/images/ai.jpg",

  // Alternative strong white robot for hero (glowing eyes style)
  heroRobotAlt: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",

  // Second hero style (robot profile or hand near head)
  heroRobot2: "https://images.pexels.com/photos/18093468/pexels-photo-18093468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",

  factoryTeam: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  laptopAi: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",

  serviceRobotics: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop",
  serviceMl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop",
  serviceConversation: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2070&auto=format&fit=crop",
  serviceIot: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",

  // Projects
  projectAgriculture: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop",   // Vertical farming
  projectRobotic: "https://images.unsplash.com/photo-1624723993771-0f9c5f8b8f4c?q=80&w=2070&auto=format&fit=crop",     // Robotic hand

  testimonial1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop",
  testimonial2: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
  testimonial3: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2070&auto=format&fit=crop",

  blog1: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  blog2: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=2070&auto=format&fit=crop",
  blog3: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",

  ctaRobot: "https://images.pexels.com/photos/18093468/pexels-photo-18093468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
};

export const navItems = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  {
    label: "Pages",
    href: "#pages",
    dropdown: [
      { label: "Projects", href: "#projects" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const whyChooseCards = [
  {
    icon: CircuitBoard,
    title: "Seamless Integration",
    description: "Our AI and robotics solutions integrate effortlessly with your existing systems, minimizing disruption and maximizing efficiency.",
  },
  {
    icon: Cpu,
    title: "Cutting-Edge Technology",
    description: "We leverage the latest advancements in artificial intelligence and robotics to keep your business ahead of the competition.",
  },
  {
    icon: BadgeCheck,
    title: "Proven Reliability",
    description: "Built with industrial-grade standards, our systems deliver consistent, high-performance results you can trust 24/7.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "Advanced cybersecurity measures ensure your data and robotic systems remain fully protected and compliant.",
  },
];

export const partnerLogos = ["Automation", "Blocknet", "RobotX", "Ziiblock"];

export const services = [
  {
    title: "Robotic Automation",
    description: "Intelligent robotic systems that automate complex tasks, increase productivity, and reduce operational costs across industries.",
    image: assets.serviceRobotics,
    icon: Bot,
  },
  {
    title: "Machine Learning",
    description: "Custom AI models and predictive analytics that turn your data into powerful business intelligence and competitive advantage.",
    image: assets.serviceMl,
    icon: Cpu,
  },
  {
    title: "AI Conversational Systems",
    description: "Advanced chatbots, voice assistants, and natural language solutions that deliver exceptional customer experiences.",
    image: assets.serviceConversation,
    icon: MessageSquare,
  },
  {
    title: "Internet of Things (IoT)",
    description: "Smart connected devices and sensor networks that enable real-time monitoring and intelligent automation.",
    image: assets.serviceIot,
    icon: Radio,
  },
];

export const projects = [
  {
    title: "Agriculture Technology",
    description: "Autonomous robotic systems for precision vertical farming, crop monitoring, and sustainable food production.",
    image: assets.projectAgriculture,
  },
  {
    title: "Robotic Technology",
    description: "Advanced assistive and industrial robotic solutions designed to enhance human capabilities and streamline operations.",
    image: assets.projectRobotic,
  },
];

export const testimonials = [
  {
    name: "Alexander Engel",
    role: "Project Manager",
    image: assets.testimonial1,
    text: "Artifice delivered exceptional robotics solutions that transformed our manufacturing efficiency. Their team is highly professional and innovative.",
  },
  {
    name: "Sebastian Horn",
    role: "Marketing Manager",
    image: assets.testimonial2,
    text: "The AI conversational systems from Artifice significantly improved our customer engagement and satisfaction levels.",
  },
  {
    name: "Judy Coleman",
    role: "Social Media Manager",
    image: assets.testimonial3,
    text: "Implementing their machine learning tools gave us deep insights that drove measurable growth in our business.",
  },
];

export const counters = [
  { label: "Trusted Partners", value: 200, suffix: "+", icon: Users },
  { label: "Worldwide Users", value: 100, suffix: "K+", icon: Users },
  { label: "Years of Experience", value: 10, suffix: "+", icon: Trophy },
  { label: "AI & Robotics Awards", value: 24, suffix: "+", icon: BadgeCheck },
];

export const blogs = [
  {
    title: "Transforming Industries And Changing Lives With AI",
    description: "Discover how artificial intelligence and robotics are revolutionizing manufacturing, healthcare, agriculture, and many other sectors.",
    image: assets.blog1,
  },
  {
    title: "Exploring The Ethics Of AI And Robotics In Society",
    description: "An in-depth analysis of the moral, social, and regulatory challenges as AI and robotics become part of our daily lives.",
    image: assets.blog2,
  },
  {
    title: "How AI Is Changing The Face Of Digital Marketing",
    description: "From personalized campaigns to predictive analytics — explore how AI is reshaping modern marketing strategies.",
    image: assets.blog3,
  },
];

export const heroContent = {
  main: {
    title: "Empowering The Future With",
    highlight: "AI & Robotics",
    description: "Our AI and robotics company specializes in developing cutting-edge technology for a wide range of industries.",
    buttonText: "Explore Now",
    trustedText: "200+ Trusted Companies",
    watchIntro: "Watch Intro",
  },
  secondary: {
    title: "Unlock The Potential Of AI And Robotics",
    highlight: "With Artifice",
    description: "We deliver intelligent automation solutions that drive efficiency, innovation, and sustainable growth.",
    buttonText: "Contact Us",
  },
};