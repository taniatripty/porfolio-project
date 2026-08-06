// ProjectsData.js
import project11 from '../../assets/projects12.PNG'
import project12 from '../../assets/p11.PNG'
import project13 from '../../assets/p13.PNG'
import project14 from '../../assets/p15.PNG'
import project21 from '../../assets/cap51.PNG'
import project22 from '../../assets/cap52.PNG'
import project23 from '../../assets/cap53.PNG'
import project24 from '../../assets/cap54.PNG'
import project25 from '../../assets/cap55.PNG'
import project26 from '../../assets/cap56.PNG'

import project41 from '../../assets/p45.PNG'
import project42 from '../../assets/p44.PNG'
import project43 from '../../assets/p43.PNG'
import project44 from '../../assets/p42.PNG'
import project45 from '../../assets/p41.PNG'


const projectsData = [
  {
    id: 1,
    title: "MultiMart – Multi-Vendor E-Commerce Platform",
    shortDescription: "MultiMart is a full-stack multi-vendor e-commerce platform where customers can discover products, place secure orders, and leave reviews, while sellers manage products, inventory, and orders through a dedicated dashboard.",
    detailsDescription:"MultiMart is a modern multi-vendor e-commerce application built with Next.js, TypeScript, MongoDB, NextAuth, Tailwind CSS, and Stripe. The platform provides a seamless shopping experience where customers can browse products, search by category or brand, add items to their cart or wishlist, complete secure online payments, and track their orders. Sellers can manage products, inventory, customer orders, and monitor sales performance through an analytics dashboard. Administrators oversee the entire marketplace by managing users, sellers, products, categories, brands, coupons, and orders, ensuring smooth marketplace operations. The application is fully responsive, secure, and optimized for a fast and user-friendly experience",
    features: ["Role-Based Authentication","Product Management","Shopping Cart & Wishlist","Secure Stripe Payment","Order Management & Tracking","Ratings & Reviews","Analytics Dashboard","Advanced Search & Filtering","Admin Control Panel"],
    technologies: ["Nextjs", "MongoDB","TypeScript","TailWind Css"],
    screenshots: [project21,project22,project23,project24,project25,project26],
    liveDemo: "https://multimart-orcin.vercel.app/",
    github: "https://github.com/taniatripty/multimart.git",
  },


   {
    id: 2,
    title: "Full-Stack Freelancer Marketplace",
    shortDescription: "A full-stack freelance marketplace where clients can hire skilled freelancers, purchase services, manage projects, communicate in real time, make secure payments, and leave reviews through a modern, role-based platform.",
    detailsDescription:" FreelanceHub is a scalable  freelance marketplace that provides dedicated dashboards for Clients, Freelancers, and Administrators. Clients can search freelancers, purchase services, track projects, chat securely, receive notifications, and complete payments using Stripe. Freelancers can manage their profiles, publish gigs, showcase portfolios, receive orders, and monitor their business performance. The Admin panel offers comprehensive control over users, services, categories, transactions, reviews, and platform analytics to ensure a secure and efficient marketplace experience.",
    features: ["Secure Authentication & Authorization", "Profile Management"," Top Freelancer Ranking System","Three Dedicated Dashboards","Latest services","Order Management System","Messaging System","Instant Notification System","Review & Rating System","Statistics & Analytics Dashboard"],
    technologies: ["React", "Node.js", "Express", "MongoDB","TypeScript","TailWind Css"],
    screenshots: [project41,project42,project43,project44,project45],
    liveDemo: "https://freelance-auth-cd39a.web.app/",
    github: "https://github.com/taniatripty/freelance-marketplace",
  },
  {
    id: 3,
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
  
 
];

export default projectsData;
