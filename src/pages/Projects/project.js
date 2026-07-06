// ProjectsData.js
import project11 from '../../assets/projects12.PNG'
import project12 from '../../assets/p11.PNG'
import project13 from '../../assets/p13.PNG'
import project14 from '../../assets/p15.PNG'
import project21 from '../../assets/p21.PNG'
import project22 from '../../assets/p22.PNG'
import project23 from '../../assets/p23.PNG'
import project24 from '../../assets/p24.PNG'

import project41 from '../../assets/p45.PNG'
import project42 from '../../assets/p44.PNG'
import project43 from '../../assets/p43.PNG'
import project44 from '../../assets/p42.PNG'
import project45 from '../../assets/p41.PNG'


const projectsData = [
   {
    id: 1,
    title: "Full-Stack Freelancer Marketplace",
    shortDescription: "A full-stack freelance marketplace where clients can hire skilled freelancers, purchase services, manage projects, communicate in real time, make secure payments, and leave reviews through a modern, role-based platform.",
    detailsDescription:" FreelanceHub is a scalable  freelance marketplace that provides dedicated dashboards for Clients, Freelancers, and Administrators. Clients can search freelancers, purchase services, track projects, chat securely, receive notifications, and complete payments using Stripe. Freelancers can manage their profiles, publish gigs, showcase portfolios, receive orders, and monitor their business performance. The Admin panel offers comprehensive control over users, services, categories, transactions, reviews, and platform analytics to ensure a secure and efficient marketplace experience.",
    features: ["Secure Authentication & Authorization", "Profile Management"," Top Freelancer Ranking System","Three Dedicated Dashboards","Latest services","Order Management System","Messaging System","Instant Notification System","Review & Rating System","Statistics & Analytics Dashboard"],
    technologies: ["React", "Node.js", "Express", "MongoDB","React","TypeScript","TailWind Css"],
    screenshots: [project41,project42,project43,project44,project45],
    liveDemo: "https://freelance-auth-cd39a.web.app/",
    github: "https://github.com/taniatripty/freelance-marketplace",
  },
  {
    id: 2,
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
    id: 3,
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
 
 
];

export default projectsData;
