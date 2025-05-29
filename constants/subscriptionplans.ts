export const plans = [
  {
    name: "Free",
    price: "$0",
    features: [
      { label: "Upload up to 3 documents", hint: "Try out the basic version with limited uploads." },
      { label: "Basic document chat", hint: "Ask questions about your uploaded docs." },
      { label: "Limited history", hint: "Only stores last 3 conversations." },
    ],
    buttonText: "Current Plan",
    disabled: true,
  },
  {
    name: "Pro",
    price: "$10/month",
    mostPopular: true,
    features: [
      { label: "Unlimited documents", hint: "No cap on how many files you upload." },
      { label: "Priority support", hint: "Faster responses to your issues or questions." },
      { label: "Document history", hint: "Access full chat history anytime." },
      { label: "Faster responses", hint: "Optimized processing time." },
    ],
    buttonText: "Upgrade to Pro",
    disabled: false,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    features: [
      { label: "Custom AI model", hint: "Train your own models on private data." },
      { label: "Dedicated support", hint: "Enterprise-level response & onboarding." },
      { label: "Advanced access controls", hint: "Control who can view/edit chats." },
      { label: "On-premise option", hint: "Run everything on your own infrastructure." },
    ],
    buttonText: "Contact Sales",
    disabled: false,
  },
];
