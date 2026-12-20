import React from "react";
import LeadForm from "../../components/client/LeadForm";
import { Building2, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

const ListProperty = () => {
  const benefits = [
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Quick Listing",
      description:
        "Get your property listed and visible to thousands of potential buyers in minutes.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-yellow-500" />,
      title: "Verified Leads",
      description:
        "We filter and verify every enquiry to ensure you only deal with genuine buyers.",
    },
    {
      icon: <Building2 className="w-6 h-6 text-yellow-500" />,
      title: "Expert Guidance",
      description:
        "Our real estate experts assist you throughout the selling process for a smooth experience.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-500/10 skew-x-12 transform translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 bg-yellow-500/20 text-yellow-500 font-semibold rounded-full text-sm mb-6 uppercase tracking-wider">
              Sell With Us
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              List Your Property with{" "}
              <span className="text-yellow-500">Confidence</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Reach the right premium audience and sell your property faster
              with Shri Siddhivinayak Developers' trusted platform.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Side: Info & Benefits */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">
                Why sell with Shri Siddhivinayak Developers?
              </h2>
              <div className="space-y-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">
                        {benefit.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
                <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-2" />
                  Simple Process
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center mr-3">
                      1
                    </div>
                    Fill in your property details
                  </li>
                  <li className="flex items-center text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center mr-3">
                      2
                    </div>
                    Get a callback from our expert
                  </li>
                  <li className="flex items-center text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center mr-3">
                      3
                    </div>
                    Your property goes live!
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:sticky lg:top-28">
              <LeadForm
                title="Property Listing Request"
                subtitle="Send us your property details and we'll get back to you shortly."
                type="site"
                messagePlaceholder="I want to list my property. Please contact me with details."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ListProperty;
