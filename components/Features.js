function Features() {
  const features = [
    {
      icon: 'database',
      title: 'Built-in Database',
      description: 'Powerful, lightweight database out of the box. Store and manage your app data without setting up external services.'
    },
    {
      icon: 'wand-sparkles',
      title: 'Seamless AI Integration',
      description: 'Easily connect top AI models to your apps. Generate content, analyze data, or build conversational interfaces in minutes.'
    },
    {
      icon: 'layout',
      title: 'Design Templates',
      description: 'Start fast with beautiful, responsive templates for landing pages, dashboards, blogs, and SaaS products.'
    },
    {
      icon: 'globe',
      title: 'Custom Domains & Hosting',
      description: 'Deploy instantly with reliable hosting. Connect your own custom domains with automatic SSL certificates.'
    },
    {
      icon: 'code',
      title: 'React & Tailwind Native',
      description: 'Build with the tools you love. Write standard React components styled with the utility-first power of Tailwind CSS.'
    },
    {
      icon: 'users',
      title: 'Ready for Production',
      description: 'Enterprise-grade reliability and performance out of the box, so you can scale from day one.'
    }
  ];

  try {
    return (
      <section id="features" className="py-32 relative z-10" data-name="features" data-file="components/Features.js">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 uppercase tracking-tighter">Core <span className="text-gradient-red">Modules</span></h2>
            <p className="text-xl text-[#a1a1aa] font-light">
              Bypass the standard protocols. Deploy full-stack infrastructure instantly with our unified cyber-tooling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card3D key={index} className="p-10 glass-card group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF0033]/0 to-[#FF0033]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-16 h-16 rounded-2xl bg-[#030308] border border-[#8B0000] flex items-center justify-center mb-8 group-hover:border-[#FF0033] group-hover:shadow-[0_0_20px_rgba(255,0,51,0.5)] transition-all duration-300">
                  <span className={`icon-${feature.icon} text-3xl text-[#FF4500] group-hover:text-white group-hover:animate-pulse transition-colors duration-300`}></span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-gradient-red">{feature.title}</h3>
                <p className="text-[#a1a1aa] leading-relaxed font-light relative z-10">
                  {feature.description}
                </p>
              </Card3D>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}