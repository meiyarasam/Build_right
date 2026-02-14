import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Enquiry = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
    });

    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [responseMsg, setResponseMsg] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value;

        if (name === 'name') {
            // Only allow alphabets and spaces
            newValue = value.replace(/[^a-zA-Z\s]/g, '');
        } else if (name === 'phone') {
            // Only allow numbers, max 10 digits
            newValue = value.replace(/\D/g, '').slice(0, 10);
        }

        setFormData({ ...formData, [name]: newValue });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            // Using a relative URL or configured base URL is better, but hardcoding for simplicity in first pass
            // Assuming backend runs on port 5000
            const res = await axios.post('http://localhost:5000/api/enquiry', formData);
            setStatus('success');
            setResponseMsg('Enquiry submitted successfully! We will contact you soon.');
            setFormData({ name: '', email: '', phone: '', projectType: '', message: '' });
        } catch (error) {
            console.error(error);
            setStatus('error');
            setResponseMsg(error.response?.data?.message || 'Something went wrong. Please try again.');
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Start Your Project</h1>
                    <p className="text-slate-600">
                        Fill out the form below and our team will get back to you within 24 hours.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg shadow-xl p-8 md:p-12 border-t-8 border-primary"
                >
                    {status === 'success' ? (
                        <div className="text-center py-12">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h3>
                            <p className="text-slate-600 mb-6">{responseMsg}</p>
                            <button
                                onClick={() => setStatus('idle')}
                                className="bg-primary text-dark font-bold px-6 py-3 rounded hover:bg-yellow-400 transition-colors"
                            >
                                Send Another Enquiry
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {status === 'error' && (
                                <div className="bg-red-50 text-red-600 p-4 rounded flex items-center">
                                    <AlertCircle className="w-5 h-5 mr-2" />
                                    {responseMsg}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="projectType" className="block text-sm font-bold text-slate-700 mb-2">Project Type</label>
                                <select
                                    id="projectType"
                                    name="projectType"
                                    value={formData.projectType}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                >
                                    <option value="" disabled>Select a project type</option>
                                    <option value="Residential">Residential Construction</option>
                                    <option value="Commercial">Commercial Construction</option>
                                    <option value="Infrastructure">Infrastructure Development</option>
                                    <option value="Renovation">Renovation & Remodeling</option>
                                    <option value="Interior">Interior Design</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Project Details</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="Tell us about your project requirements..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full bg-slate-900 text-white font-bold text-lg py-4 rounded hover:bg-primary hover:text-dark transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <Loader2 className="animate-spin mr-2" /> Sending...
                                    </>
                                ) : (
                                    'SUBMIT ENQUIRY'
                                )}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Enquiry;
