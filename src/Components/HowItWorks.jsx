import { FaUserPlus, FaUserEdit, FaSearch, FaHandshake } from 'react-icons/fa';

const steps = [
  {
    title: "Register / Sign Up",
    description: "Create your free account to access the platform.",
    icon: <FaUserPlus className="text-indigo-500 text-4xl" />,
  },
  {
    title: "Build Profile",
    description: "Add your details, preferences, and strengths to personalize your journey.",
    icon: <FaUserEdit className="text-blue-500 text-4xl" />,
  },
  {
    title: "Discover Campaigns",
    description: "Browse and explore a variety of campaigns or projects that match your goals.",
    icon: <FaSearch className="text-green-500 text-4xl" />,
  },
  {
    title: "Collaborate & Earn",
    description: "Connect, contribute, and receive secure payments through the platform.",
    icon: <FaHandshake className="text-yellow-500 text-4xl" />,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-14 px-4 sm:px-8 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">🚀 How the Application Works</h2>
        <p className="text-gray-600 mb-10">Follow four simple steps to get the most out of our platform</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gray-50 hover:bg-gray-100 rounded-xl shadow-md p-6 transition-all duration-300 text-center"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
