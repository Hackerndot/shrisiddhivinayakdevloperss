import React, { useState, useEffect, useRef } from 'react';
import { Users, Building2, Award, Calendar } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';

const StatCard = ({ icon: Icon, value, label, suffix = '', start }) => {
    const count = useCountUp(value, 2000, start);

    return (
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
                {count}{suffix}
            </div>
            <div className="text-sm text-slate-600 font-medium uppercase tracking-wider">
                {label}
            </div>
        </div>
    );
};

const Stats = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.3, // Trigger when 30% of the section is visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [isVisible]);

    const stats = [
        { icon: Users, value: 500, label: 'Happy Customers', suffix: '+' },
        { icon: Building2, value: 150, label: 'Projects Completed', suffix: '+' },
        { icon: Calendar, value: 19, label: 'Years of Experience', suffix: '' },
        { icon: Award, value: 25, label: 'Awards Won', suffix: '+' },
    ];

    return (
        <section
            ref={sectionRef}
            className="py-20 bg-gradient-to-b from-slate-50 to-white"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                        Our Impact
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Building dreams and creating lasting relationships since 2005
                    </p>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatCard
                            key={index}
                            icon={stat.icon}
                            value={stat.value}
                            label={stat.label}
                            suffix={stat.suffix}
                            start={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
