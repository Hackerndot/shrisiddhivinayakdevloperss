import React, { useState } from 'react'
import { Check, Star, Award } from 'lucide-react'
import LeadForm from '../../components/client/LeadForm'

export default function SpotlightProperty() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      name: 'Base Package',
      price: 15000,
      displayPrice: '₹15,000',
      highlight: false,
      features: [
        '1 Shoot-Based Reels',
        '2 Home-Edited / Trend Reels',
        '4 Static Posts',
        '4 Stories',
        'Ad Boost for maximum reach',
        'Featured Listing on Website',
        '100+ Genuine Property Leads',
      ],
    },
    {
      name: 'Premium Package',
      price: 150000,
      displayPrice: '₹1,50,000',
      highlight: true,
      features: [
        '12 Shoot-Based Reels (4/month)',
        '18 Home-Edited / Trend Reels (6/month)',
        '30 Static Posts (10/month)',
        '60 Stories (20/month)',
        '12 Ad Campaigns (4/month)',
        'AI Engagement Automation Included',
        'Strategy & Account Management Included',
      ],
    },
    {
      name: 'Pro Package',
      price: 100000,
      displayPrice: '₹1,00,000',
      highlight: false,
      features: [
        '7 Shoot-Based Reels',
        '7 Home-Edited / Trend Reels',
        '25 Static Posts',
        '28 Stories',
        '7 Ad Campaigns',
        'AI Engagement Automation: Excluded',
        'Strategy & Account Management Included',
      ],
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-yellow-500/10 -skew-x-12 transform -translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 bg-yellow-500 text-slate-900 font-bold rounded-full text-sm mb-6 uppercase tracking-wider">
            Premium Service
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl mx-auto">
            Choose the Right <span className="text-yellow-500">Marketing Plan</span> for Your Brand
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Flexible subscription-style packages designed to grow your real estate presence and generate consistent leads.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 border transition-all duration-300 bg-white shadow-lg hover:-translate-y-2 hover:shadow-2xl ${
                  plan.highlight
                    ? 'border-yellow-500 scale-105'
                    : 'border-slate-200'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-slate-900 px-4 py-1 text-sm font-bold rounded-full shadow-md flex items-center gap-1">
                    <Star className="w-4 h-4" /> Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-slate-900 text-center">
                  {plan.name}
                </h3>

                <div className="text-center my-6">
                  <p className="text-4xl font-bold text-slate-900">
                    {plan.displayPrice}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    One-time Package Price
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.highlight
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-slate-900'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  Enquire Now
                </button>
              </div>
            ))}
          </div>

          {/* Recommendation Banner */}
          <div className="mt-16 p-8 bg-yellow-500 rounded-2xl shadow-xl shadow-yellow-500/20 text-slate-900 text-center">
            <div className="flex items-center justify-center mb-4">
              <Award className="w-8 h-8 mr-3" />
              <h4 className="text-2xl font-bold">Recommended for Maximum Growth</h4>
            </div>
            <p className="text-slate-900/80 font-medium text-lg leading-relaxed">
              Premium Package is ideal for brands looking for aggressive growth and consistent lead generation.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-slate-900/70 flex items-center justify-center z-50 px-4">
          <div className="bg-transparent rounded-2xl max-w-lg w-full p-1 relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-3 right-3 text-white hover:text-yellow-400 z-10"
            >
              ✕
            </button>

            <LeadForm
              title={`Enquire for ${selectedPlan.name}`}
              subtitle="Fill your details and our team will contact you."
              type="listing"
              showMessage={false}
              hiddenMessage={`I want to subscribe to the ${selectedPlan.name} priced at ${selectedPlan.displayPrice}. Please contact me to proceed.`}
            />
          </div>
        </div>
      )}
    </div>
  )
}
