import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Sarah M.',
      role: 'Mother of 2',
      rating: 5,
      comment: 'The Blockworks Racer is hands down the best wooden toy we own. Super sturdy and my 3-year-old takes it everywhere!',
      verified: true
    },
    {
      id: 2,
      name: 'David K.',
      role: 'Grandparent',
      rating: 5,
      comment: 'The quality is incredible. Feels like heirloom toys from 50 years ago. Non-toxic wood gives us total peace of mind.',
      verified: true
    },
    {
      id: 3,
      name: 'Elena R.',
      role: 'Montessori Educator',
      rating: 5,
      comment: 'Beautiful design, open-ended functionality, and rich tactile feel. Highly recommended for tactile learning!',
      verified: true
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12" id="reviews">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs font-black text-[#0A84FF] uppercase tracking-widest block mb-2 font-display">
          HAPPY FAMILIES
        </span>
        <h2 className="text-4xl sm:text-5xl font-black text-black tracking-tight font-display">
          Loved by parents &amp; kids
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="neo-card bg-white p-7 border-[2.5px] border-black shadow-[5px_5px_0px_#000000] rounded-3xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex text-[#FFCC00]">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current text-[#FFCC00]" />
                ))}
              </div>
              <p className="text-gray-800 font-bold text-sm leading-relaxed">
                "{r.comment}"
              </p>
            </div>

            <div className="pt-6 border-t border-gray-200 flex items-center justify-between mt-4">
              <div>
                <h4 className="font-black text-black text-base font-display">{r.name}</h4>
                <span className="text-xs font-medium text-gray-500">{r.role}</span>
              </div>
              {r.verified && (
                <div className="flex items-center gap-1 text-xs font-black text-[#30D158] bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
