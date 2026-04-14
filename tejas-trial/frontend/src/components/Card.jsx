import React, { useState, useEffect } from "react";
import {
    ChevronDown,
    Menu,
    X,
    User,
    Phone,
    Mail,
    ArrowRight,
    Clock,
    Banknote,
    Users,
    Facebook,
    Linkedin,
    Twitter,
    MapPin,
    ChevronsRight,
    GraduationCap,
    Camera,
    MonitorPlay,
    BookOpenCheck,
} from "lucide-react";

// Ensure this path matches your file structure
import img from "../assets/remvoedbg.png";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import studyImg from "../assets/studyImg.jpeg";
import { useNavigate } from "react-router-dom";

// --- 1. Contact Form Component ---
const ContactForm = () => {
    return (
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-8 w-full max-w-md border border-white/20 relative z-20">
            <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-800">Book a Free Demo</h3>
                <p className="text-slate-500 text-sm mt-1">
                    Get matched with a top tutor today.
                </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Full Name
                    </label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Student Name"
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Mobile Number
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                            type="tel"
                            placeholder="+91 98765 43210"
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Email (Optional)
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all text-sm"
                        />
                    </div>
                </div>

                <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 cursor-pointer hover:from-amber-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 mt-4">
                    Schedule Now <ArrowRight className="h-4 w-4" />
                </button>
            </form>

            <p className="text-xs text-center text-slate-400 mt-4">
                By continuing, you agree to our Terms & Privacy Policy.
            </p>
        </div>
    );
};

// --- 2. Header Component ---

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate(); // For the "Get Started" navigation

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-white py-3 shadow-md border-b border-slate-100"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <div className="flex items-center group cursor-pointer">
                        <div className="bg-gradient-to-tr from-sky-600 to-sky-400 p-2 rounded-xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                            <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <span onClick={() => navigate("/")} className={`ml-3 font-bold text-2xl tracking-tight transition-colors ${scrolled ? "text-slate-800" : "text-white"
                            }`}>
                            Tejas
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm ">
                        {[
                            { name: "Home", path: "/" },
                            { name: "About", path: "/about-us" },
                            { name: "Services", path: "/#services" }, // kept same behavior
                            { name: "Contact", path: "/contact-us" },
                        ].map((item) => (
                            <button
                                key={item.name}
                                onClick={() => navigate(item.path)}
                                className="px-6 py-2 text-sm font-semibold text-slate-600 hover:text-sky-600 rounded-full hover:bg-white transition-all duration-200 cursor-pointer"
                            >
                                {item.name}
                            </button>
                        ))}
                    </nav>

                    {/* Desktop Action Button */}
                    <div className="hidden md:block">
                        <button className="bg-slate-900 hover:bg-sky-600 text-white cursor-pointer px-6 py-2.5 rounded-full text-sm font-bold transition-all">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Toggle Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`p-2 rounded-lg transition-colors cursor-pointer ${scrolled ? "text-slate-800" : "text-white"}`}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* --- THIS PART WAS MISSING IN YOUR SECOND CODE --- */}
            {/* Mobile Menu Overlay */}
            <div className={`absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? "max-h-96 border-b border-slate-100" : "max-h-0"
                }`}>
                <div className="p-6 space-y-4">
                    {[
                        { name: "Home", path: "/" },
                        { name: "About", path: "/about-us" },
                        { name: "Services", path: "/#services" }, // kept same behavior
                        { name: "Contact", path: "/contact-us" },
                    ].map((item) => (
                        <button
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className="block text-lg font-semibold text-slate-800 hover:text-sky-600 cursor-pointer"
                        >
                            {item.name}
                        </button>
                    ))}
                    <button className="w-full bg-sky-600 text-white py-4 rounded-xl font-bold cursor-pointer">
                        Book a Free Demo
                    </button>

                </div>
            </div>
        </header>
    );
};


// --- 3. Hero Component ---
const Hero = () => {
    return (
        <div className="relative bg-gradient-to-br from-sky-500 to-blue-700 min-h-[85vh] flex items-end overflow-hidden pt-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg
                    className="h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 100 L20 80 L40 90 L100 0"
                        stroke="white"
                        strokeWidth="0.5"
                        fill="none"
                    />
                    <path
                        d="M10 0 L30 40 L60 20 L100 100"
                        stroke="white"
                        strokeWidth="0.5"
                        fill="none"
                    />
                    <circle cx="20" cy="80" r="1" fill="white" />
                    <circle cx="40" cy="90" r="1" fill="white" />
                    <circle cx="30" cy="40" r="1" fill="white" />
                    <circle cx="60" cy="20" r="1" fill="white" />
                </svg>
            </div>

            {/* Replaced inline clip-path with Tailwind arbitrary value */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-sky-50 opacity-10 [clip-path:polygon(0_100%,100%_100%,100%_0,0_100%)]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                    {/* Left Content */}
                    <div className="lg:col-span-3 text-white space-y-6 z-10 text-center lg:text-left self-center pb-12 lg:pb-32">
                        <div className="inline-block bg-sky-800/40 backdrop-blur-sm border border-sky-400/30 px-3 py-1.5 rounded-md">
                            <span className="text-sky-100 font-medium text-xs tracking-wide">
                                Tutors, Not Algorithms
                            </span>
                        </div>

                        <h1 className="font-space text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-white">
                            Instant Answers. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400">
                                Smarter Learning
                            </span>
                        </h1>

                        <p className="text-base text-sky-100/90 leading-relaxed">
                            Tejas connects students with expert tutors in seconds.
                        </p>

                        <button className="bg-white text-slate-900 hover:bg-sky-50 cursor-pointer font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-sm">
                            Explore Features
                        </button>
                    </div>

                    {/* Center Image */}
                    <div className="lg:col-span-5 hidden lg:flex justify-center items-end relative">
                        <div className="relative w-full z-[1] flex justify-center items-end">
                            <img
                                src={img}
                                alt="Student holding notebooks"
                                className="w-auto h-[500px] lg:h-[650px] object-contain object-bottom"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="lg:col-span-4 flex justify-center lg:justify-end self-center pb-12 lg:pb-32">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- 4. Stats Component ---
const Stats = () => {
    const stats = [
        { value: "100+", label: "Active Students" },
        { value: "10+", label: "Cities" },
        { value: "367", label: "Solved Yesterday" },
        { value: "50+", label: "Expert Tutors" },
        { value: "4.9/5", label: "User Rating" }, // Changed one to a rating for social proof
    ];

    return (
        <div className="relative -mt-6 z-30 max-w-6xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl grid grid-cols-2 md:grid-cols-5 gap-4 p-8 border border-slate-100">
                {stats.map((stat, index) => (
                    <div key={index} className="text-center group">
                        <div className="text-3xl font-extrabold text-sky-600 group-hover:text-amber-500 transition-colors">
                            {stat.value}
                        </div>
                        <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-1">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- 5. Features Component ---
const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:border-sky-100 transition-all duration-300 flex flex-col items-start text-left">
        <div className="bg-sky-50 p-4 rounded-2xl mb-6 group-hover:bg-sky-600 transition-colors duration-300">
            <Icon className="w-8 h-8 text-sky-600 group-hover:text-white" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
    </div>
);

const TejasDifferent = () => {
    const features = [
        {
            icon: Clock,
            title: "24x7 Tutor Availability",
            description:
                "No matter the hour, our expert tutors are always ready to help—late-night revisions, early morning doubts, or last-minute prep, we've got you covered round the clock.",
        },
        {
            icon: Banknote,
            title: "Affordable, Flexible Plans",
            description:
                "Quality education shouldn't be expensive. Choose from pocket-friendly plans tailored to your schedule—no long-term commitments, just learning at your pace.",
        },
        {
            icon: Users,
            title: "Trusted by Students & Parents",
            description:
                "Thousands of students rely on Tejas every day, and parents appreciate the personal attention, progress updates, and real academic support we deliver.",
        },
    ];

    return (
        <section className="bg-[#F8FAFC] py-16 px-4 font-sans">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#1E3A5F]">
                    What makes Tejas <span className="text-[#F59E0B]">Different?</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const HowItWorks = () => {
    const steps = [
        {
            number: "01",
            title: "Ask a Doubt",
            desc: "Snap a picture of your textbook or type a complex question. Our AI pre-sorts it for the right expert.",
            color: "bg-blue-500",
        },
        {
            number: "02",
            title: "Instant Matching",
            desc: "Our routing algorithm connects you with a verified tutor in under 60 seconds.",
            color: "bg-amber-500",
        },
        {
            number: "03",
            title: "Live Resolution",
            desc: "Join a 1:1 workspace with video, audio, and a digital whiteboard to solve the problem together.",
            color: "bg-green-500",
        },
        {
            number: "04",
            title: "Master the Concept",
            desc: "The session is saved to your library with AI-generated notes for future revision.",
            color: "bg-indigo-500",
        },
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                        Four Steps to <span className="text-sky-600">Clarity</span>
                    </h2>
                    <p className="text-slate-500 text-lg">We’ve engineered the fastest path from confusion to confidence.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Interactive Stepper */}
                    <div className="space-y-12 relative">
                        {/* The vertical line connecting steps */}
                        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100 hidden md:block" />

                        {steps.map((step, idx) => (
                            <div key={idx} className="relative flex gap-8 group">
                                {/* Step Number Circle */}
                                <div className={`flex-shrink-0 w-12 h-12 rounded-full ${step.color} text-white flex items-center justify-center font-bold z-10 shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
                                    {step.number}
                                </div>

                                <div className="pt-1">
                                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-sky-600 transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed max-w-md">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: The Product Showcase */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-100 to-transparent rounded-[3rem] -rotate-3 transform" />
                        <div className="relative bg-slate-900 rounded-[2.5rem] p-4 shadow-2xl border-8 border-slate-800">
                            {/* This represents your actual app UI */}
                            <img
                                src={img2}
                                alt="Tejas App Interface"
                                className="rounded-[1.5rem] w-full shadow-inner"
                            />

                            {/* Floating Stat Badge for Investors */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                                <div className="text-3xl font-black text-sky-600">{"< 60s"}</div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg. Match Time</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const WhyTejas = () => {
    return (
        <section className="bg-[#FCFDFF] py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                {/* Left: Content with Visual Structure */}
                <div className="flex-1 space-y-8">
                    <div className="space-y-4">
                        <span className="text-sky-600 font-bold tracking-[0.2em] text-sm uppercase">
                            The Tejas Edge
                        </span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                            Why students <span className="text-amber-500">choose us</span> over traditional apps.
                        </h2>
                        <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                            We've replaced robotic automated responses with real human expertise, ensuring every student feels heard and understood.
                        </p>
                    </div>

                    {/* Custom Feature Grid - Looks way more "Premium" than bullets */}
                    <div className="grid gap-6">
                        <div className="flex gap-5 p-5 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:shadow-sky-100/50 group border border-transparent hover:border-sky-50">
                            <div className="flex-shrink-0 w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Users className="text-amber-600 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">Human-to-Human 1:1</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">Instant doubt-solving from vetted educators who adapt to your specific learning style.</p>
                            </div>
                        </div>

                        <div className="flex gap-5 p-5 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:shadow-sky-100/50 group border border-transparent hover:border-sky-50">
                            <div className="flex-shrink-0 w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <MonitorPlay className="text-sky-600 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">Built for Aspirants</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">Whether it's K-12 or competitive exams like JEE/NEET, we have the right expert for the job.</p>
                            </div>
                        </div>

                        <div className="flex gap-5 p-5 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:shadow-sky-100/50 group border border-transparent hover:border-sky-50">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <BookOpenCheck className="text-green-600 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">Zero Pressure Environment</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">No subscriptions that trap you. Use Tejas at your own pace, whenever the doubt strikes.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: The "Floating" Visual */}
                <div className="flex-1 relative">
                    {/* Abstract background shapes make it look custom, not template-y */}
                    <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-100/50 rounded-full blur-3xl" />
                    <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-sky-100/50 rounded-full blur-3xl" />

                    <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
                        <img
                            src={studyImg}
                            alt="Interactive learning session"
                            className="rounded-[2rem] w-full object-cover"
                        />

                        {/* Overlay "Live Badge" to show real-time nature */}
                        <div className="absolute top-8 right-8 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                            <span className="text-xs font-bold text-slate-800 uppercase tracking-tighter">Live Session Active</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

const AppDownloadBanner = () => {
    return (
        <div className="max-w-7xl mx-auto my-24 px-6">
            <div className="relative rounded-[2.5rem] p-8 md:p-16 overflow-hidden bg-slate-900 group">

                {/* Animated Background Mesh - High-end Tech Aesthetic */}
                <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
                    <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[150%] bg-sky-500 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[120%] bg-indigo-600 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">

                    {/* Left: Persuasive Copy */}
                    <div className="w-full lg:w-3/5 text-left space-y-8">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                            <span className="flex h-2 w-2 rounded-full bg-green-400"></span>
                            <span className="text-white text-xs font-bold uppercase tracking-widest">Available for Early Access</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1]">
                            The classroom in your <span className="text-sky-400 text-shadow-glow">pocket.</span>
                        </h2>

                        <p className="text-slate-300 text-xl max-w-lg leading-relaxed">
                            Experience the future of personalized learning. Connect with vetted mentors in under 60 seconds.
                        </p>

                        <div className="flex flex-wrap gap-6 items-center">
                            {/* Refined Store Buttons */}
                            <button className="transition-transform hover:scale-105 active:scale-95 duration-200">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                    alt="Google Play"
                                    className="h-14 w-auto"
                                />
                            </button>
                            <button className="transition-transform hover:scale-105 active:scale-95 duration-200">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                                    alt="App Store"
                                    className="h-14 w-auto"
                                />
                            </button>

                            {/* Rating Proof */}
                            <div className="flex flex-col border-l border-white/20 pl-6 ml-2 hidden sm:block">
                                <div className="flex text-amber-400 gap-1">
                                    {[...Array(5)].map((_, i) => <span key={i} className="text-lg">★</span>)}
                                </div>
                                <p className="text-white font-bold text-sm">4.9/5 Student Rating</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Premium Mockup Image */}
                    <div className="w-full lg:w-2/5 flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Outer Glow for the Image */}
                            <div className="absolute inset-0 bg-sky-400/20 blur-[60px] rounded-full" />

                            <img
                                src={img3}
                                alt="Tejas App Interface"
                                className="relative z-10 w-full max-w-[320px] h-auto rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-slate-800 transition-transform group-hover:-translate-y-4 duration-500"
                            />

                            {/* Floating "Success" notification - Investor bait */}
                            {/* <div className="absolute -right-8 bottom-20 bg-white p-4 rounded-2xl shadow-2xl hidden md:flex items-center gap-3 animate-bounce">
                <div className="bg-green-100 p-2 rounded-full">
                  <BookOpenCheck className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Doubt Resolved</p>
                  <p className="text-sm font-bold text-slate-800">Chemistry • Organic</p>
                </div>
              </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FooterLink = ({ text }) => (
    <li className="flex items-center group cursor-pointer mb-3">
        <ChevronsRight className="w-4 h-4 mr-2 text-white transition-transform group-hover:translate-x-1" />
        <span className="hover:underline text-sm md:text-base">{text}</span>
    </li>
);

const SocialIcon = ({ Icon }) => (
    <div className="bg-[#4fb6db] p-2 rounded cursor-pointer hover:bg-white hover:text-[#1DA1D2] transition-colors">
        <Icon size={20} />
    </div>
);


const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="relative bg-[#0F172A] text-slate-300 py-16 px-6 overflow-hidden">
            {/* Subtle Background Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent"></div>

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">

                    {/* Brand & Mission (4 columns) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div
                            onClick={() => navigate("/")}
                            className="flex items-center gap-3 cursor-pointer"
                        >
                            <div className="bg-sky-500 p-2 rounded-lg">
                                <GraduationCap size={24} className="text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">
                                Tejas
                            </h2>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                            Democratizing expert education through real-time human connection.
                            Join thousands of students mastering complex concepts with Tejas.
                        </p>

                        <div className="flex gap-3">
                            <SocialIcon Icon={Facebook} />
                            <SocialIcon Icon={Linkedin} />
                            <SocialIcon Icon={Twitter} />
                            <div className="bg-slate-800 p-2 rounded-lg cursor-pointer hover:bg-sky-500 transition-all">
                                <span className="text-xs font-bold text-white">IG</span>
                            </div>
                        </div>
                    </div>

                    {/* Product Links (2 columns) */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold mb-6">Product</h3>
                        <ul className="space-y-4">
                            <li
                                onClick={() => navigate("/login")}
                                className="text-sm hover:text-sky-400 cursor-pointer transition-colors"
                            >
                                Get Started
                            </li>

                            <li className="text-sm hover:text-sky-400 cursor-pointer transition-colors">
                                Pricing
                            </li>

                            <li className="text-sm hover:text-sky-400 cursor-pointer transition-colors">
                                Study Groups
                            </li>

                            <li className="text-sm hover:text-sky-400 cursor-pointer transition-colors">
                                Success Stories
                            </li>
                        </ul>
                    </div>

                    {/* Company (2 columns) */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li
                                onClick={() => navigate("/about-us")}
                                className="text-sm hover:text-sky-400 cursor-pointer transition-colors"
                            >
                                About Us
                            </li>

                            <li className="text-sm hover:text-sky-400 cursor-pointer transition-colors">
                                Careers
                            </li>

                            <li
                                onClick={() => navigate("/contact-us")}
                                className="text-sm hover:text-sky-400 cursor-pointer transition-colors"
                            >
                                Contact Support
                            </li>

                            <li
                                onClick={() => navigate("/privacy")}
                                className="text-sm hover:text-sky-400 cursor-pointer transition-colors"
                            >
                                Privacy
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-4 space-y-6">
                        <h3 className="text-white font-bold">
                            Join our Learning Community
                        </h3>
                        <p className="text-sm text-slate-400">
                            Get the latest educational resources and study tips.
                        </p>

                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-sky-500 transition-colors"
                            />
                            <button className="bg-sky-500 hover:bg-sky-600 text-white cursor-pointer px-4 py-2 rounded-lg text-sm font-bold transition-all">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-500">
                        © 2026 Tejas Learning Technologies Pvt. Ltd. All rights reserved.
                    </p>

                    <div className="flex gap-6 text-xs text-slate-500">
                        <span
                            onClick={() => navigate("/terms")}
                            className="hover:text-white cursor-pointer transition-colors"
                        >
                            Terms of Service
                        </span>

                        <span className="hover:text-white cursor-pointer transition-colors">
                            Cookie Policy
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};



// --- 6. Main Landing Page Export ---
export default function Card() {
    return (
        <div className="font-jakarta antialiased text-slate-800 bg-white min-h-screen">
            <Header />
            <main>
                <Hero />
                <Stats />
                <WhyTejas />
                <TejasDifferent />
                <HowItWorks />
                <AppDownloadBanner />
                <Footer />
            </main>
        </div>
    );
}