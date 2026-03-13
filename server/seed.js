const mongoose = require('mongoose');
require('dotenv').config();
const Profile = require('./models/Profile');
const Project = require('./models/Project');

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding');

        // Clear existing data
        await Profile.deleteMany({});
        await Project.deleteMany({});

        // Seed Profile
        const profile = new Profile({
            name: "Maheshwar",
            title: "Full Stack MERN Developer",
            bio: "Passionate developer building modern web applications with MERN stack. I specialize in creating scalable, performance-oriented architectures and premium user experiences.",
            skills: ["MongoDB", "Express.js", "React", "Node.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Git"],
            socialLinks: {
                github: "https://github.com",
                linkedin: "https://linkedin.com",
                twitter: "https://twitter.com"
            },
            contactEmail: "hello@example.com"
        });
        await profile.save();

        // Seed Projects
        const projects = [
            {
                title: "E-Commerce Platform",
                description: "A full-featured e-commerce platform with a custom dashboard, secure authentication, and payment integration.",
                imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
                technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
                githubLink: "https://github.com",
                liveDemoLink: "https://example.com"
            },
            {
                title: "Task Management App",
                description: "A productivity app to manage daily tasks with features like drag-and-drop, real-time updates, and team collaboration.",
                imageUrl: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80",
                technologies: ["React", "Redux", "Firebase", "Material-UI"],
                githubLink: "https://github.com",
                liveDemoLink: "https://example.com"
            },
            {
                title: "Real-time Chat Application",
                description: "A fast, real-time messaging application supporting private and group chats, media sharing, and read receipts.",
                imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
                technologies: ["MERN", "Socket.io", "TailwindCSS"],
                githubLink: "https://github.com",
                liveDemoLink: "https://example.com"
            }
        ];
        await Project.insertMany(projects);

        console.log('Database seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDB();
