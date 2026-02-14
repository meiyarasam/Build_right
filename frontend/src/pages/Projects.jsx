import { motion } from 'framer-motion';
import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import cityConnectBridgeImg from '../assets/city_connect_bridge.png';

const Projects = () => {
    const projects = [
        {
            title: 'Skyline Heights',
            category: 'Residential',
            description: 'A 20-story luxury apartment complex offering panoramic city views and world-class amenities.',
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2670&auto=format&fit=crop'
        },
        {
            title: 'TechPark Two',
            category: 'Commercial',
            description: 'Modern office campus designed for sustainability and employee well-being, featuring smart building technology.',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop'
        },
        {
            title: 'City Connect Bridge',
            category: 'Infrastructure',
            description: 'A vital suspension bridge connecting the industrial district with the city center, reducing commute times by 40%.',
            image: cityConnectBridgeImg
        },
        {
            title: 'Green Valley Villas',
            category: 'Residential',
            description: 'An eco-friendly gated community with 50 premium villas surrounded by lush landscapes.',
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop'
        },
        {
            title: 'Grand Hotel Renewal',
            category: 'Renovation',
            description: 'Complete refurbishment of a historic hotel, preserving its heritage while upgrading to 5-star standards.',
            image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2670&auto=format&fit=crop'
        },
        {
            title: 'Central Logistics Hub',
            category: 'Commercial',
            description: 'A massive 1 million sq ft warehousing and logistics facility with automated sorting systems.',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2670&auto=format&fit=crop'
        }
    ];

    const [filter, setFilter] = useState('All');

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Projects</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Showcasing our expertise across residential, commercial, and infrastructure developments.
                    </p>
                </div>

                {/* Filter Buttons (Visual only for now) */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {['All', 'Residential', 'Commercial', 'Infrastructure'].map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-colors ${filter === category
                                ? 'bg-primary text-dark'
                                : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProjectCard {...project} />
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Projects;
