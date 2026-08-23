import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { HiSparkles } from 'react-icons/hi';
import { SiReact, SiNodedotjs, SiMongodb, SiGit } from 'react-icons/si';

const TimelineItem = ({ title, institution, date, description, isLast }) => (
  <div className="relative flex gap-8 pb-12 last:pb-0">
    <div className="flex flex-col items-center">
      <div className="w-4 h-4 rounded-full border-2 border-teal-400 bg-white dark:bg-surface-100 z-10" />
      {!isLast && <div className="w-[2px] flex-grow bg-teal-400/30 -mt-1" />}
    </div>
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex-grow pt-0"
    >
      <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1">
        {title}
      </h4>
      <div className="text-teal-500 dark:text-teal-400 font-bold uppercase tracking-wider text-sm mb-2">
        {institution}
      </div>
      <div className="text-gray-900 dark:text-gray-300 font-bold text-base mb-4">
        {date}
      </div>
      {description && (
        <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl text-base">
          {description}
        </p>
      )}
    </motion.div>
  </div>
);

const services = [
  {
    Icon: SiReact,
    color: '#61DAFB',
    title: 'Frontend Development',
    description: 'Building fast, responsive UIs with React and Tailwind CSS. Focus on clean component design and accessible markup.',
  },
  {
    Icon: SiNodedotjs,
    color: '#339933',
    title: 'Backend & APIs',
    description: 'Designing RESTful APIs with Node.js and Express. Experience with authentication, middleware, and database integration.',
  },
  {
    Icon: SiMongodb,
    color: '#47A248',
    title: 'Database Design',
    description: 'Schema design for MySQL relational and MongoDB document databases. Query optimization and data modeling.',
  },
  {
    Icon: SiGit,
    color: '#F05032',
    title: 'Version Control & Deployment',
    description: 'Git workflows, Netlify and Vercel deployments. CI/CD pipeline awareness and collaborative development.',
  },
];

const educationData = [
  {
    title: 'B.Tech Leather Technology',
    institution: 'Anna University',
    date: '2020 – 2024',
    description: 'Graduated with a B.Tech degree. Developed programming skills independently during final years, leading to a full transition into software development.',
  },
  {
    title: 'Junior Software Developer',
    institution: 'DGi WORx, Chennai',
    date: 'Sep 2024 – Present',
    description: 'Building and maintaining production web applications using React, Node.js, Express, and MySQL. Responsible for full-stack feature development, API design, and client-facing dashboards.',
  },
];

const About = () => {
  return (
    <section id="about" className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Me"
          subtitle="Unveiling the journey behind the code"
        />

        {/* Top Cards Section */}
        <div className="grid md:grid-cols-3 gap-6 auto-rows-[auto] md:auto-rows-[300px] mb-24">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white dark:bg-surface-100 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -mr-32 -mt-32 transition-all duration-500 group-hover:bg-teal-500/10" />
            <div className="relative z-10 h-full flex flex-col justify-center">
              <span className="inline-block p-2 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-lg w-fit mb-6">
                <HiSparkles className="text-2xl" />
              </span>
              <h3 className="text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white mb-6">
                Full Stack Developer at DGi WORx
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
                I build and maintain full-stack web applications at DGi WORx in Chennai with 2+ years of experience.
                My day-to-day work involves React frontends, Node/Express APIs, and MySQL/MongoDB databases.
                I'm most interested in system design and building products that solve real problems.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-5 py-2.5 rounded-full bg-gray-50 dark:bg-surface-300 text-sm font-semibold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800">
                  MERN Stack
                </span>
                <span className="px-5 py-2.5 rounded-full bg-gray-50 dark:bg-surface-300 text-sm font-semibold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800">
                  REST APIs
                </span>
                <span className="px-5 py-2.5 rounded-full bg-gray-50 dark:bg-surface-300 text-sm font-semibold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800">
                  SQL & NoSQL
                </span>
              </div>
            </div>
          </motion.div>

          {/* Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 group"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=800&fit=crop"
              alt="Developer workspace"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-300/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-medium text-lg italic">
                "Code is poetry in motion."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="relative flex justify-center mb-20 md:mb-28">
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl md:text-4xl font-bold text-gray-900 px-4 sm:px-10 py-3 text-center whitespace-normal sm:whitespace-nowrap">
                Education & Experience
              </h3>
              <div
                className="absolute inset-0 -z-10 bg-teal-400/80 transform skew-x-12 rounded-sm"
                style={{
                  clipPath: 'polygon(2% 10%, 98% 2%, 95% 95%, 5% 98%)',
                  borderRadius: '50% 20% 50% 20% / 20% 50% 20% 50%',
                }}
              />
            </div>
          </div>

          <div className="relative pl-6 md:pl-10">
            {educationData.map((item, index) => (
              <TimelineItem
                key={index}
                {...item}
                isLast={index === educationData.length - 1}
              />
            ))}
          </div>
        </div>

        {/* What I Do Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            What I Do
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card flex gap-4 items-start"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <service.Icon size={24} style={{ color: service.color }} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">{service.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
