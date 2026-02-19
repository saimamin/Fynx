import React from 'react';

const Tools: React.FC = () => {
  const tools = [
    'Adobe Illustrator', 'Photoshop', 'InDesign', 
    'Figma', 'After Effects', 'Blender', 
    'Webflow', 'Framer', 'Gemini AI'
  ];

  return (
    <section className="py-20 bg-fynx-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-8 md:mb-0 md:w-1/3">
          <h3 className="text-2xl font-bold mb-2">Our Arsenal</h3>
          <p className="text-zinc-400 text-sm">Industry standard tools for professional results.</p>
        </div>
        
        <div className="md:w-2/3 flex flex-wrap gap-4 justify-start md:justify-end">
          {tools.map(tool => (
            <span 
              key={tool} 
              className="px-6 py-3 bg-zinc-900 rounded-full text-zinc-300 text-sm font-medium border border-zinc-800 hover:border-fynx-orange hover:text-white transition-colors cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;