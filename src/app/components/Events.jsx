// components/Events.jsx
import { Mic, Guitar, Users } from "lucide-react";

const events = [
  {
    icon: Mic,
    title: "Vocals",
    categories: ["Indian Classical & Folk", "Western"],
    timeLimit: "2-4 minutes",
    maxMembers: 2,
    criteria: ["Vocal quality", "Pitch accuracy", "Expression", "Originality"],
    image: "/vocals.jpg",
  },
  {
    icon: Guitar,
    title: "Instrumental",
    categories: ["Indian Classical & Folk", "Western"],
    timeLimit: "3-5 minutes",
    requirements: "Bring your own instruments",
    criteria: ["Technique", "Expression", "Stage presence", "Creativity"],
    image: "/instruments.jpg",
  },
  {
    icon: Mic,
    title: "Rap & Beatbox",
    categories: [],
    timeLimit: "2-4 minutes",
    criteria: [
      "Vocal quality",
      "Originality",
      "Musicality",
      "Technicality",
      "Showmanship",
    ],
    image: "/rapbattle.jpg",
  },
  {
    icon: Users,
    title: "Battle of Bands",
    categories: ["Fusion"],
    timeLimit: "10-12 minutes",
    maxMembers: "6-10",
    requirements: "Live instruments only, no backing tracks",
    criteria: [
      "Musical arrangement",
      "Coordination",
      "Creativity",
      "Stage presence",
    ],
    image: "/musicband.jpg",
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Event Categories</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Showcase your talent across various musical disciplines.
          </p>
        </div>

        <div className="grid gap-12">
          {events.map((event, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              } bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-transparent hover:shadow-2xl transition-all duration-300 lg:h-[385px]`}
            >
              {/* IMAGE SIDE */}
              <div className="w-full lg:w-1/2 h-64 lg:h-full">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT SIDE */}
              <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center overflow-y-auto">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-purple-900/50 rounded-xl border border-purple-500/30">
                    <event.icon className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-white ml-4">
                    {event.title}
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  {event.categories.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-2">
                        Categories:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {event.categories.map((category, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-800 rounded-full text-sm font-medium text-purple-400 border border-purple-500/30"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <span className="font-semibold text-gray-400">Time Limit:</span>
                      <p className="text-white">{event.timeLimit}</p>
                    </div>

                    {event.maxMembers && (
                      <div>
                        <span className="font-semibold text-gray-400">Max Members:</span>
                        <p className="text-white">{event.maxMembers}</p>
                      </div>
                    )}
                  </div>

                  {event.requirements && (
                    <div>
                      <span className="font-semibold text-gray-400">Requirements:</span>
                      <p className="text-white">{event.requirements}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold text-gray-300 mb-2">Judging Criteria:</h4>
                    <div className="flex flex-wrap gap-2">
                      {event.criteria.map((criterion, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-800 rounded-full text-sm font-medium text-blue-400 border border-blue-500/30"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
