// app/events/page.jsx
import { Mic, Guitar, Users, Drum, Clock, UserCheck, BookOpen, AlertCircle, CheckCircle } from 'lucide-react'

const events = [
  {
    icon: Mic,
    title: "Vocals",
    categories: ["Indian Classical & Folk", "Western"],
    timeLimit: "2-4 minutes",
    maxMembers: 2,
    image: "/vocals.jpg",
    description: "Showcase your vocal prowess in classical, folk, or western genres. Perfect for soloists and duets.",
    prize: "₹15,000",
    difficulty: "Intermediate",
    specificRules: [
      "Time limit: 3-4 minutes (including setup)",
      "Maximum 2 members per performance",
      "Backing tracks or live accompaniment allowed",
      "Backing tracks must be emailed to sbllayatarang@gmail.com by 10th January 2026"
    ]
  },
  {
    icon: Guitar,
    title: "Instrumental",
    categories: ["Indian Classical & Folk", "Western"],
    timeLimit: "3-5 minutes",
    requirements: "Bring your own instruments",
    image: "/instruments.jpg",
    description: "Display your instrumental mastery across various genres. All instruments welcome.",
    prize: "₹15,000",
    difficulty: "Advanced",
    specificRules: [
      "Time limit: 3-5 minutes per participant",
      "Participants must bring their own instruments",
      "Drum kits will be provided"
    ]
  },
  {
    icon: Drum,
    title: "Rap & Beatbox",
    categories: [],
    timeLimit: "2-4 minutes",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Bring your rhymes and rhythms. Show us your flow, wordplay, and beatboxing skills.",
    prize: "₹12,000",
    difficulty: "Beginner",
    specificRules: [
      "Time limit: 3-4 minutes",
      "Original compositions encouraged",
      "No explicit or offensive content"
    ]
  },
  {
    icon: Users,
    title: "Battle of Bands",
    categories: ["Fusion"],
    timeLimit: "10-12 minutes",
    maxMembers: "6-10",
    requirements: "Live instruments only, no backing tracks",
    image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "The ultimate band competition. Show us your musical synergy and stage domination.",
    prize: "₹25,000",
    difficulty: "Advanced",
    specificRules: [
      "Duration: 10-12 minutes (including setup and soundcheck)",
      "Team size: 6-10 members",
      "Only live instruments permitted",
      "Backing tracks strictly prohibited",
      "Fusion performances preferred"
    ]
  }
]

const generalRules = [
  "Registration for the fest shall only be carried out through the official website.",
  "Registration is mandatory to participate in all events.",
  "Registration and payment should be done online on or before 10.01.2026.",
  "Priority will be given based on the order of registrations.",
  "Registration fee: ₹250 (₹300 for multiple events).",
  "All participants must have their original college ID card.",
  "Participants must stick to the time limit for each event.",
  "Exceeding time limit will lead to deduction of points.",
  "Prize amounts are subject to variability based on number of participants.",
  "Vulgarity/obscenity will not be entertained."
]

export default function EventsPage() {
  return (
    <div className="pt-10 min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl font-bold text-white mb-6">
            Event <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Categories</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Discover your stage. Four thrilling categories, one musical extravaganza.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-purple-900/50 px-4 py-2 rounded-full border border-purple-500/30">
              <span className="text-purple-400">₹50,000</span> Total Prize Pool
            </div>
            <div className="bg-blue-900/50 px-4 py-2 rounded-full border border-blue-500/30">
              <span className="text-blue-400">4</span> Competitive Categories
            </div>
            <div className="bg-green-900/50 px-4 py-2 rounded-full border border-green-500/30">
              <span className="text-green-400">100+</span> Expected Participants
            </div>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl group"
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                    <event.icon className="h-4 w-4 text-purple-400" />
                    <span className="text-white text-sm font-medium">{event.title}</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  {/* <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-bold">{event.prize}</span>
                  </div> */}
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                  {/* <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    event.difficulty === 'Beginner' ? 'bg-green-900/50 text-green-400 border border-green-500/30' :
                    event.difficulty === 'Intermediate' ? 'bg-yellow-900/50 text-yellow-400 border border-yellow-500/30' :
                    'bg-red-900/50 text-red-400 border border-red-500/30'
                  }`}>
                    {event.difficulty}
                  </span> */}
                </div>

                <p className="text-gray-300 mb-4">{event.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <div>
                      <div className="text-gray-400">Duration</div>
                      <div className="text-white">{event.timeLimit}</div>
                    </div>
                  </div>
                  {event.maxMembers && (
                    <div className="flex items-center space-x-2">
                      <UserCheck className="h-4 w-4 text-green-400" />
                      <div>
                        <div className="text-gray-400">Team Size</div>
                        <div className="text-white">{event.maxMembers}</div>
                      </div>
                    </div>
                  )}
                </div>

                {event.categories.length > 0 && (
                  <div className="mb-4">
                    <div className="text-gray-400 text-sm mb-2">Categories:</div>
                    <div className="flex flex-wrap gap-2">
                      {event.categories.map((category, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-800 rounded-full text-xs text-purple-400 border border-purple-500/30"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Event Specific Rules */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="text-gray-400 text-sm mb-3 font-semibold">Event Rules:</div>
                  <div className="space-y-2">
                    {event.specificRules.map((rule, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300 text-sm leading-relaxed">{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {event.requirements && (
                  <div className="mt-4 p-3 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
                    <div className="text-yellow-400 text-sm font-semibold mb-1">Requirements:</div>
                    <p className="text-yellow-300 text-sm">{event.requirements}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Rules & Guidelines Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-purple-400" />
              <h2 className="text-4xl font-bold text-white">
                General Rules & Guidelines
              </h2>
            </div>
            <p className="text-xl text-gray-300">
              Please read all rules carefully before registering
            </p>
          </div>

          {/* General Rules */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 mb-8 border border-gray-700">
            <h3 className="text-3xl font-bold text-white mb-6 flex items-center">
              <CheckCircle className="h-8 w-8 text-green-400 mr-3" />
              General Rules
            </h3>
            <div className="space-y-3">
              {generalRules.map((rule, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300">{rule}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-2xl p-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-red-400 mb-2">Important Notice</h3>
                <p className="text-red-300">
                  Any violation of the rules may lead to disqualification. The decision of the 
                  judges and organizing committee will be final and binding. Participants must 
                  maintain decorum throughout the event.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Info */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
            <CheckCircle className="h-6 w-6 text-green-400 mr-3" />
            Registration Details
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-300">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <div className="text-2xl font-bold text-green-400 mb-2">₹250</div>
              <div className="text-sm">Single Event</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <div className="text-2xl font-bold text-green-400 mb-2">₹300</div>
              <div className="text-sm">Multiple Events</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400 mb-2">10 Jan</div>
              <div className="text-sm">Registration Deadline</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-400 mb-2">20 Jan</div>
              <div className="text-sm">Event Date</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-2xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Perform?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Don't miss your chance to showcase your talent on a national stage. Register now and be part of Laya Tarang '26!
            </p>
            <a
              href="#register"
              className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-1"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}