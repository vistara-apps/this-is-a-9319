import React from 'react'
import { Check, Crown } from 'lucide-react'

const PricingTier = ({ tier, name, price, features, isCurrentPlan, isPopular }) => {
  return (
    <div className={`card relative ${isPopular ? 'ring-2 ring-accent' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
            <Crown className="w-4 h-4" />
            <span>Most Popular</span>
          </div>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">{name}</h3>
        <div className="text-3xl font-bold text-primary">
          {price}
          <span className="text-base font-normal text-text-secondary">/month</span>
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`w-full py-3 px-4 rounded-md font-semibold transition-colors ${
          isCurrentPlan 
            ? 'bg-gray-100 text-text-secondary cursor-not-allowed' 
            : isPopular
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
        disabled={isCurrentPlan}
      >
        {isCurrentPlan ? 'Current Plan' : 'Upgrade'}
      </button>
    </div>
  )
}

export default PricingTier