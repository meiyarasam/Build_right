import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="bg-slate-50 min-h-screen pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Contact Us</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        We'd love to hear from you. Get in touch with us for any queries or project discussions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b pb-4">Contact Information</h3>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-primary/10 p-3 rounded-full mr-4">
                                    <MapPin className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Our Office</h4>
                                    <p className="text-slate-600">123 Construction Ave, Industrial Zone<br />Big City, 560001</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-primary/10 p-3 rounded-full mr-4">
                                    <Phone className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Phone Number</h4>
                                    <p className="text-slate-600">+91 98765 43210</p>
                                    <p className="text-slate-500 text-sm">Mon-Sat 9am-6pm</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-primary/10 p-3 rounded-full mr-4">
                                    <Mail className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Email Address</h4>
                                    <p className="text-slate-600">info@buildright.com</p>
                                    <p className="text-slate-600">support@buildright.com</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-primary/10 p-3 rounded-full mr-4">
                                    <Clock className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Working Hours</h4>
                                    <p className="text-slate-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                                    <p className="text-slate-600">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Map */}
                    <div className="bg-slate-200 rounded-lg overflow-hidden shadow-lg h-96 md:h-auto min-h-[400px] relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0036720786033!2d77.59377931482203!3d12.971598690855732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        ></iframe>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Contact;
