import { motion } from 'framer-motion';
import { Home, Building2, HardHat, Hammer, PaintBucket, Wrench } from 'lucide-react';

const Services = () => {
    const serviceList = [
        {
            id: 1,
            title: 'Residential Construction',
            icon: <Home size={32} />,
            desc: 'We build beautiful, durable homes tailored to your lifestyle. From custom homes to multi-unit developments, we handle it all.',
            features: ['Custom Home Building', 'Villa Projects', 'Apartment Complexes', 'Sustainable Living']
        },
        {
            id: 2,
            title: 'Commercial Construction',
            icon: <Building2 size={32} />,
            desc: 'State-of-the-art office spaces, retail centers, and industrial facilities designed to drive business success.',
            features: ['Office Buildings', 'Retail Spaces', 'Warehouses', 'Hotels & Hospitality']
        },
        {
            id: 3,
            title: 'Infrastructure Development',
            icon: <HardHat size={32} />,
            desc: 'Robust infrastructure projects including roads, bridges, and public utilities that connect communities.',
            features: ['Road Construction', 'Bridges & Flyovers', 'Drainage Systems', 'Public Parks']
        },
        {
            id: 4,
            title: 'Renovation & Remodeling',
            icon: <Hammer size={32} />,
            desc: 'Breathe new life into existing structures with our expert renovation services for homes and offices.',
            features: ['Kitchen & Bath', 'Office Refurbishment', 'Structural Repairs', 'Facade Updates']
        },
        {
            id: 5,
            title: 'Interior Design & Fitout',
            icon: <PaintBucket size={32} />,
            desc: 'Complete interior design solutions that combine functionality with aesthetics for a perfect finish.',
            features: ['Space Planning', 'Furniture Selection', 'Lighting Design', 'Color Consultation']
        },
        {
            id: 6,
            title: 'Project Management',
            icon: <Wrench size={32} />,
            desc: 'End-to-end project management ensuring your project is delivered on time, within budget, and to the highest standards.',
            features: ['Site Supervision', 'Cost Estimation', 'Quality Control', 'Safety Management']
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Services</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Comprehensive construction solutions tailored to meet your unique needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceList.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-lg shadow-lg overflow-hidden border border-slate-100 hover:shadow-2xl transition-shadow"
                        >
                            <div className="bg-slate-900 p-6 flex justify-between items-start">
                                <div className="bg-primary p-3 rounded-lg text-dark inline-block">
                                    {service.icon}
                                </div>
                                <span className="text-slate-500 font-bold text-5xl opacity-20">0{service.id}</span>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-slate-800 mb-3">{service.title}</h3>
                                <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.desc}</p>

                                <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wide mb-3">Key Features:</h4>
                                <ul className="space-y-2">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-slate-600">
                                            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Services;
