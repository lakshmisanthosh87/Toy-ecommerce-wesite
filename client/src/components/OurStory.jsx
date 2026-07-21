import React from 'react';
import { Heart, ShieldCheck, TreePine, Sparkles } from 'lucide-react';

export default function OurStory() {
  const values = [
    {
      icon: TreePine,
      color: 'bg-[#30D158]',
      title: 'Sustainably Sourced',
      desc: '100% FSC-certified maple and beechwood harvested from responsibly managed forests.'
    },
    {
      icon: ShieldCheck,
      color: 'bg-[#FFCC00]',
      title: 'Non-Toxic & Safe',
      desc: 'Finished exclusively with child-safe, organic water-based stains and natural beeswax.'
    },
    {
      icon: Heart,
      color: 'bg-[#FF3B30]',
      textColor: 'text-white',
      title: 'Screen-Free Magic',
      desc: 'Designed to unlock open-ended play, creativity, and sensory exploration without screens.'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16" id="story">
      
      <div className="neo-card bg-[#FAF7F2] p-8 sm:p-14 border-[2.5px] border-black shadow-[8px_8px_0px_#000000] rounded-[36px]">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <span className="inline-block bg-[#FFCC00] text-black px-4 py-1 rounded-full border-2 border-black font-black text-xs uppercase tracking-wider">
            OUR PHILOSOPHY
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-black tracking-tight font-display">
            Built for play. <br />
            <span className="text-[#FF3B30]">Crafted for generations.</span>
          </h2>
          <p className="text-gray-700 text-lg font-medium leading-relaxed">
            We started Bloom&amp;Blocks with a simple mission: create beautiful, durable toys that encourage children to imagine, build, and explore freely.
          </p>
        </div>

        {/* 3 Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div 
                key={idx}
                className="neo-card bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#000000] rounded-2xl space-y-3"
              >
                <div className={`w-12 h-12 ${v.color} ${v.textColor || 'text-black'} rounded-xl border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000000]`}>
                  <Icon className="w-6 h-6 stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-black text-black font-display">
                  {v.title}
                </h3>
                <p className="text-sm font-medium text-gray-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
