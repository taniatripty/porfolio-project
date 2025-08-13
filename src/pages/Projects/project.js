// ProjectsData.js
import project11 from '../../assets/projects12.PNG'
import project12 from '../../assets/p11.PNG'
import project13 from '../../assets/p13.PNG'
import project14 from '../../assets/p15.PNG'
import project21 from '../../assets/p21.PNG'
import project22 from '../../assets/p22.PNG'
import project23 from '../../assets/p23.PNG'
import project24 from '../../assets/p24.PNG'
import project31 from '../../assets/p31.PNG'
import project32 from '../../assets/p32.PNG'



const projectsData = [
  {
    id: 1,
    title: "Newstream fullstack project",
    shortDescription: "A full-stack newspaper app with role-based access, users can read and filter articles.",
    detailsDescription:
      "A full-stack newspaper app with role-based access (Admin, Publisher, User). Users can read, search, and filter articles. Publishers can submit and edit posts with tags and images. Admins manage article approval, make articles premium, and control users. Premium system restricts access based on membership. Features include authentication, social login, responsive UI, and smart button control for premium articles.",
    features: [
      "News Categories",
      "Premium Subscription",
      "Advanced Search & Filter",
      "Article Details",
      "Admin Panel",
      "Payment Integration",
      "Responsive Design"
    ],
    technologies: ["Express", "Node Js", "MongoDB", "Stripe", "React", "JavaScript", "Tailwind CSS", "Jwt Authentication"],
    screenshots: [project11,project12,project13,project14],
    liveDemo: "https://newspaper-auth-22b11.web.app/",
    github: "https://github.com/taniatripty/newstream-fullstack-project",
  },
  {
    id: 2,
    title: " Library Management System",
    shortDescription: "The Library Management System is a full-stack web app built with React, Node.js, Express, and MongoDB that helps manage books, categories, and users, track borrowing/returns, and visualize data with charts, offering an efficient and interactive library experience.",
    detailsDescription:
      "The Library Management System (LMS) is a full-stack web application for automating library operations, built with React.js, Node.js, Express.js, and MongoDB. It allows librarians to manage books, categories, and users, while members can search, browse, and borrow books. Key features include issuing and returning books, tracking overdue items, and analytics dashboards using react-google-charts. The responsive UI is built with Tailwind CSS, and optional enhancements include role-based access, borrowing trends, popular books",
    features: ["Book management", "User/member management","Borrowing and returning books with automatic due date calculation","Dashboard with statistics","User authentication"],
    technologies: ["React", "Node.js", "Express", "MongoDB","React","JavaScript","TailWind Css"],
    screenshots: [project21,project22,project23,project24],
    liveDemo: "https://libary-management-auth.web.app/",
    github: "https://github.com/taniatripty/library-management-system-client",
  },
   {
    id: 3,
    title: "Freelancer Task Marketplace",
    shortDescription: "Freelancer Task Marketplace is a web app where clients post freelance tasks and freelancers browse, apply, and manage them, featuring category filters, dashboards, and deadline-based listings, built with React, Vite, Express, and MongoDB.",
    detailsDescription:
      "Freelancer Task Marketplace is a web application that connects freelancers and clients by allowing users to post, browse, and manage freelance tasks. Built with React, Vite, Express, and MongoDB, it features category-based browsing, deadline-prioritized task listings, and protected routes for authenticated users to create and manage their own tasks",
    features: ["Browse services by category", "Add Task","Browse Tasks","My Posted Tasks","Responsive Design"],
    technologies: ["React", "Node.js", "Express", "MongoDB","React","JavaScript","TailWind Css"],
    screenshots: [project31,project32],
    liveDemo: "https://freelance-task-auth.web.app/",
    github: "https://github.com/taniatripty/freelancer-task",
  },
];

export default projectsData;
