import React from 'react';
import { useNavigate } from 'react-router-dom';

const TrainingSection = () => {
  const navigate = useNavigate();
  const programs = [
    {
      title: "Strength Training 💪",
      type: "Strength",
      description: "Build raw power and define your physique with our elite strength programs designed to push your limits.",
      features: [
        "Weight Lifting",
        "Muscle Building Programs",
        "Personal Trainer Support",
        "Progressive Overload"
      ],
      icon: "💪"
    },
    {
      title: "Cardio Training 🏃",
      type: "Cardio",
      description: "Boost your endurance and ignite fat loss with high-intensity cardio sessions tailored for results.",
      features: [
        "Treadmill & Cycling",
        "HIIT Workouts",
        "Fat Loss Programs",
        "Endurance Training"
      ],
      icon: "🏃"
    }

  ];

  return (
    <section className="bg-neutral-950 py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 uppercase tracking-wider">
            Shakthi <span className="text-gymyellow">Gym</span>
          </h2>

          <div className="h-1.5 w-24 bg-gymyellow mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {programs.map((program, index) => (
            <div 
              key={index} 
              className="group relative bg-neutral-900 border border-neutral-800 rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(234,179,8,0.15)] overflow-hidden cursor-default flex flex-col h-full"
            >
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gymyellow/5 rounded-full blur-3xl group-hover:bg-gymyellow/10 transition-colors duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-3xl font-extrabold text-gymyellow mb-6">
                  {program.title}
                </h3>
                
                <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-4 mb-10 text-neutral-300 flex-grow">
                  {program.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-gymyellow/10 border border-gymyellow/20 rounded-full flex items-center justify-center text-gymyellow text-xs">
                        ✓
                      </span>
                      <span className="text-base font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => navigate(`/members?type=${program.type}`)}
                  className="w-full py-4 bg-gymyellow hover:bg-white text-black font-black text-lg rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg active:scale-95 uppercase tracking-widest"
                >
                  Click Here
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
