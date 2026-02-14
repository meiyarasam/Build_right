import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ title, category, description, image }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white shadow-lg overflow-hidden group h-full flex flex-col"
        >
            <div className="relative h-64 overflow-hidden shrink-0">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
                        No Image
                    </div>
                )}
                <div className="absolute top-4 left-4">
                    <span className="bg-primary text-dark text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        {category}
                    </span>
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Link
                        to={`/projects/${title.toLowerCase().replace(/\s+/g, '-')}`}
                        state={{ title, category, description, image }}
                        className="border-2 border-primary text-white px-6 py-2 uppercase text-sm font-bold hover:bg-primary hover:text-dark transition-colors"
                    >
                        View Details
                    </Link>
                </div>
            </div>

            <div className="p-6 border-b-4 border-transparent group-hover:border-primary transition-colors flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>
                </div>
                <Link
                    to={`/projects/${title.toLowerCase().replace(/\s+/g, '-')}`}
                    state={{ title, category, description, image }}
                    className="flex items-center text-primary font-bold text-sm cursor-pointer hover:underline w-fit"
                >
                    READ MORE <ArrowRight size={16} className="ml-1" />
                </Link>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
