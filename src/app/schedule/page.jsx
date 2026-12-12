// app/schedule/page.jsx
import { Clock, Calendar, MapPin, Music, Users, Trophy, Star } from 'lucide-react'

export default function Schedule() {
  const schedule = [
    {
      time: '08:00 AM - 09:00 AM',
      event: 'Registration & Inauguration',
      venue: 'Main Stage',
      icon: Users,
      color: 'from-purple-500 to-pink-500'
    },
    {
      time: '09:00 AM - 12:00 PM',
      event: 'Indian Vocals Competition',
      venue: 'Auditorium Hall A',
      icon: Music,
      color: 'from-green-500 to-teal-500'
    },
    {
      time: '10:00 AM - 01:00 PM',
      event: 'Western Vocals Competition',
      venue: 'Auditorium Hall B',
      icon: Music,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      time: '12:00 PM - 02:00 PM',
      event: 'Lunch Break',
      venue: 'Food Court',
      icon: Users,
      color: 'from-orange-500 to-red-500'
    },
    {
      time: '02:00 PM - 04:00 PM',
      event: 'Solo Instrumental Competition',
      venue: 'Main Stage',
      icon: Music,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      time: '04:00 PM - 05:00 PM',
      event: 'Rap & Beatbox Battle',
      venue: 'Open Air Theater',
      icon: Star,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      time: '05:00 PM - 07:00 PM',
      event: 'Battle of Bands Finals',
      venue: 'Main Stage',
      icon: Trophy,
      color: 'from-red-500 to-pink-500'
    },
    {
      time: '07:00 PM - 08:00 PM',
      event: 'Prize Distribution & Closing Ceremony',
      venue: 'Main Stage',
      icon: Trophy,
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const highlights = [
    { time: '09:00 AM', event: 'Competitions Begin', type: 'start' },
    { time: '04:00 PM', event: 'Rap Battle Finals', type: 'featured' },
    { time: '05:00 PM', event: 'Battle of Bands', type: 'main' },
    { time: '07:00 PM', event: 'Awards Ceremony', type: 'closing' }
  ]

  return (
    <div className="pt-18 min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-6">
            Event <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Schedule</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            January 20, 2026 • TP Ganesan Auditorium, SRM University
          </p>
          
          {/* Event Highlights */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className={`px-4 py-2 rounded-full border text-sm font-medium ${
                  highlight.type === 'start' ? 'bg-green-900/30 text-green-400 border-green-500/30' :
                  highlight.type === 'featured' ? 'bg-purple-900/30 text-purple-400 border-purple-500/30' :
                  highlight.type === 'main' ? 'bg-blue-900/30 text-blue-400 border-blue-500/30' :
                  'bg-yellow-900/30 text-yellow-400 border-yellow-500/30'
                }`}
              >
                <span className="font-bold">{highlight.time}</span> • {highlight.event}
              </div>
            ))}
          </div>
        </div>

        {/* Schedule Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Main Schedule */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-purple-400" />
                Full Day Schedule
              </h2>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">TP Ganesan Auditorium</span>
              </div>
            </div>

            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 group"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${item.color} flex-shrink-0`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-white text-lg group-hover:text-purple-400 transition-colors">
                        {item.event}
                      </h3>
                      <div className="flex items-center space-x-1 text-blue-400 text-sm bg-blue-900/30 px-2 py-1 rounded-full border border-blue-500/30">
                        <Clock className="h-3 w-3" />
                        <span>{item.time.split(' - ')[0]}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400 text-sm">
                      <MapPin className="h-3 w-3" />
                      <span>{item.venue}</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      Duration: {item.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-6">
            {/* Venue Map */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-red-400" />
                Venue Layout
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                  <span>Main Stage</span>
                  <span className="text-purple-400 font-medium">Primary Venue</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                  <span>Auditorium Hall A</span>
                  <span className="text-blue-400 font-medium">Indian Vocals</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                  <span>Auditorium Hall B</span>
                  <span className="text-green-400 font-medium">Western Vocals</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                  <span>Open Air Theater</span>
                  <span className="text-yellow-400 font-medium">Rap & Beatbox</span>
                </div>
              </div>
            </div>

            {/* Important Notes */}
            <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-2xl border border-yellow-500/30 p-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Important Notes
              </h3>
              <div className="space-y-3 text-yellow-300 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Report 30 minutes before your scheduled event</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Carry your college ID card and registration receipt</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Sound check timings will be communicated separately</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Schedule subject to change based on participant count</span>
                </div>
              </div>
            </div>

            {/* Quick Contacts */}
            <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-2xl border border-blue-500/30 p-6">
              <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Event Coordination
              </h3>
              <div className="space-y-2 text-blue-300 text-sm">
                <div className="flex justify-between">
                  <span>Registration Desk:</span>
                  <span className="font-medium">9629544741</span>
                </div>
                <div className="flex justify-between">
                  <span>Technical Support:</span>
                  <span className="font-medium">9567555438</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency Contact:</span>
                  <span className="font-medium">9497427726</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-2xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">Plan Your Day</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Make the most of Laya Tarang '26! Arrive early, explore all venues, and don't miss the spectacular Battle of Bands finale.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                <span className="text-green-400">🎵</span> Free Entry for Audience
              </div>
              <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                <span className="text-blue-400">🍽️</span> Food Court Available
              </div>
              <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                <span className="text-purple-400">🅿️</span> Ample Parking Space
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}