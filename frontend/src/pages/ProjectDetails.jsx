import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

const ProjectDetails = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (!state) {
            navigate('/projects');
        }
    }, [state, navigate]);

    if (!state) return null;

    const { title, category, description, image } = state;

    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-slate-600 hover:text-primary mb-8 font-bold transition-colors"
                >
                    <ArrowLeft className="mr-2" /> Back to Projects
                </button>

                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                    <div className="h-96 w-full relative">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-8 left-8">
                            <span className="bg-primary text-dark font-bold px-4 py-2 rounded uppercase tracking-wider text-sm">
                                {category}
                            </span>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 md:mb-0">{title}</h1>
                            <Link to="/enquiry" className="bg-slate-900 text-white px-8 py-3 rounded font-bold hover:bg-primary hover:text-dark transition-colors">
                                Enquire About This Project
                            </Link>
                        </div>

                        <div className="prose max-w-none text-slate-600 leading-relaxed">
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Project Overview</h3>
                            <p className="mb-6 text-lg">{description}</p>
                            <p className="mb-6">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            <h3 className="text-xl font-bold text-slate-800 mb-4">Key Features</h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                {['Premium Materials', 'Sustainable Design', 'Modern Amenities', 'Prime Location', '24/7 Security', 'Smart Home Ready'].map((feature, i) => (
                                    <li key={i} className="flex items-center">
                                        <CheckCircle className="text-primary mr-3 h-5 w-5" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
