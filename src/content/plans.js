// Plan names and prices. The pricing section and the feature pages both read these.
export const PLANS = [
  {
    id: 'starter', name: 'Starter', icon: '🌱', color: '#059669', colorSoft: 'rgba(5,150,105,0.10)', colorBorder: 'rgba(5,150,105,0.25)',
    monthlyBase: 799, annualBase: 649, popular: false, students: 'Up to 100 students', extra: '₹10/extra student',
    sms: '500 SMS/month', smsBadge: '+ 5,000 FREE intro SMS 🎁', biometric: '1 device', whatsapp: false, multiBranch: false,
    features: ['Student & fee management', 'Biometric attendance (1 device)', '500 SMS/month', '5,000 intro SMS (one-time gift)', 'Parent SMS alerts', 'Late and upcoming fees list', 'Test score notifications', 'Basic reports & dashboard'],
  },
  {
    id: 'growth', name: 'Growth', icon: '🚀', color: '#1a56db', colorSoft: 'rgba(26,86,219,0.12)', colorBorder: 'rgba(26,86,219,0.35)',
    monthlyBase: 2499, annualBase: 1999, popular: true, students: 'Up to 500 students', extra: '₹12/extra student',
    sms: '2,000 SMS/month', smsBadge: null, biometric: '2 devices', whatsapp: true, multiBranch: false,
    features: ['Everything in Starter', 'Up to 500 students', 'Biometric attendance (2 devices)', '2,000 SMS/month', 'WhatsApp notifications', 'Staff attendance & payroll', 'Batch & schedule management', 'Advanced analytics'],
  },
  {
    id: 'enterprise', name: 'Enterprise', icon: '🏆', color: '#7c3aed', colorSoft: 'rgba(124,58,237,0.10)', colorBorder: 'rgba(124,58,237,0.28)',
    monthlyBase: 6999, annualBase: 5599, popular: false, students: '2,000+ students', extra: '₹10/extra student',
    sms: 'Unlimited SMS', smsBadge: null, biometric: '4 devices', whatsapp: true, multiBranch: true,
    features: ['Everything in Growth', '2,000+ students', 'Biometric attendance (4 devices)', 'Unlimited SMS', 'Multi-branch management', 'WhatsApp + SMS automation', 'Custom reports & exports', 'Priority onboarding & support'],
  },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
