import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">About BuildRight</h1>
                    <div className="w-20 h-1 bg-primary mx-auto"></div>
                </div>

                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop"
                            alt="Team Meeting"
                            className="rounded-lg shadow-xl w-full"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold text-slate-800 mb-6">Our History & Legacy</h2>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                            Founded in 1998, BuildRight Constructions started with a small team of dedicated engineers and a shared vision: to build structures that stand the test of time. Over the last two decades, we have grown into one of the most trusted names in the construction industry.
                        </p>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                            We pride ourselves on our commitment to quality, integrity, and innovation. From small residential renovations to massive commercial high-rises, we bring the same level of expertise and passion to every project.
                        </p>
                        <div className="flex gap-8 mt-8">
                            <div>
                                <h3 className="text-4xl font-bold text-primary">25+</h3>
                                <p className="text-sm font-bold text-slate-700 uppercase">Years</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-primary">500+</h3>
                                <p className="text-sm font-bold text-slate-700 uppercase">Projects</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-primary">100%</h3>
                                <p className="text-sm font-bold text-slate-700 uppercase">Satisfaction</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-primary">
                        <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h3>
                        <p className="text-slate-600">
                            To provide superior construction services by consistently improving the quality of our product; to add value for clients through innovation, foresight, integrity, and aggressive performance; and to serve with character and purpose.
                        </p>
                    </div>
                    <div className="bg-slate-800 p-8 rounded-lg shadow-md border-l-4 border-primary text-white">
                        <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                        <p className="text-gray-300">
                            To be the leading construction company in the region, recognized for our collaborative approach, quality delivery, and sustainable practices that build a better future for our communities.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
