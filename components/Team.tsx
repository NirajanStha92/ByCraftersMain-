import { Globe, LineChart, Users, BadgeCheck, Cpu } from 'lucide-react'
import React from 'react'

const team = [
  {
    icon: <Globe className="h-7 w-7 text-blue-500 mb-2" />, 
    title: 'Website & App Development Expert',
    desc: 'Brings ideas to life through clean code and user-first design. Specializes in creating seamless, scalable digital experiences across web and mobile platforms.'
  },
  {
    icon: <Cpu className="h-7 w-7 text-blue-500 mb-2" />, 
    title: 'AI and Data Specialist',
    desc: 'Transforms complex challenges into smart solutions. Expert in leveraging AI and data to optimize workflows, enhance decision-making, and drive innovation.'
  },
  {
    icon: <LineChart className="h-7 w-7 text-blue-500 mb-2" />, 
    title: 'Digital Marketing Strategist',
    desc: 'Crafts data-driven campaigns that convert. Blends creativity and analytics to grow brand presence, boost engagement, and maximize ROI.'
  },
  {
    icon: <Users className="h-7 w-7 text-blue-500 mb-2" />, 
    title: 'Operations & Client Relations Manager',
    desc: 'Keeps projects running smoothly from start to finish. Focused on clear communication, efficient delivery, and building strong, long-term client relationships.'
  },
]

const Team = () => {
  return (
    <section className="bg-[#f7f9fb] py-16 md:py-24 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-14 text-left text-gray-900">
          Meet the <span className="text-blue-600 font-extrabold">Team.</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {team.map((member) => (
            <div key={member.title} className="bg-white rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow p-7 flex flex-col h-full min-h-[210px]">
              {member.icon}
              <h3 className="text-base md:text-lg font-bold mb-2 text-gray-900">{member.title}</h3>
              <p className="text-gray-600 text-sm md:text-base font-medium mb-0">
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team