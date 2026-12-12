// app/about/page.jsx
import { Music, Users, Trophy, Calendar, Star, MapPin, Award, Mic2 } from 'lucide-react'

export default function About() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Laya Tarang '26</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A National Stage for India's Young Musical Talents
          </p>
        </div>

        {/* Event Overview */}
        <div className="flex flex-col lg:flex-row bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:shadow-2xl transition-all duration-300 lg:h-[400px] mb-12">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 h-64 lg:h-full">
            <img
              src="/aboutherobg.png"
              alt="Music Festival Performance"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-6">The Festival</h2>
            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed">
                Laya Tarang'26 is a premier music festival presented by the SBL Music Club of 
                SRM Institute of Science & Technology. It celebrates rhythm, performance, and 
                youth energy through solo and group performances, live bands, and artistic showcases.
              </p>
              <p className="leading-relaxed">
                Bringing together participants from different colleges across the nation, 
                Laya Tarang provides a platform for young musicians to showcase their talent 
                and connect with like-minded individuals.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
            <Mic2 className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">50+</div>
            <div className="text-gray-400">Performances</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
            <Trophy className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">₹50K</div>
            <div className="text-gray-400">Prize Pool</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl text-center border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
            <Calendar className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">1</div>
            <div className="text-gray-400">Day Festival</div>
          </div>
        </div>

        {/* SBL Music Club */}
        <div className="flex flex-col lg:flex-row-reverse bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:shadow-2xl transition-all duration-300 lg:h-[400px] mb-12">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 h-64 lg:h-full">
            <img
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              // src="/sbl.png"

              alt="SBL Music Club Band Performance"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-6">About SBL Music Club</h2>
            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed">
                The SBL Music Club is a creative space where students come together to express, 
                collaborate, and organize events that bring life to the campus.
              </p>
              <p className="leading-relaxed">
                Our club has organized multiple small-scale performances, open mics, and collaborations 
                across campus. Every event has been managed and executed entirely by students, 
                reflecting professionalism, creativity, and commitment.
              </p>
              
              {/* <div className="pt-4">
                <h4 className="font-semibold text-white mb-3 flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-400" />
                  Club Achievements
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span className="text-gray-300">50+ Events</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span className="text-gray-300">1000+ Students</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span className="text-gray-300">5+ Collaborations</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span className="text-gray-300">Expert Workshops</span>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* SRM Institute */}
        <div className="flex flex-col lg:flex-row bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:shadow-2xl transition-all duration-300 lg:h-[400px] mb-12">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 h-64 lg:h-full">
            <img
              src="https://www.mycampusreview.com/images/postgallery/1689139960srm.jpg"
              alt="SRM University Campus"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-6">SRM Institute of Science & Technology</h2>
            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed">
                SRM Institute of Science and Technology (SRMIST) traces its origin to 1985 when it was 
                founded with the vision of advancing quality education and fostering innovation in science, 
                technology, and beyond.
              </p>
              <p className="leading-relaxed">
                SRM's steadfast dedication to academic brilliance and cutting-edge research has earned it 
                a distinguished place among the premier institutions in the nation. Its reputation is 
                reinforced by global collaborations, a forward-looking curriculum, and a strong emphasis 
                on experiential learning.
              </p>
            </div>
          </div>
        </div>

        {/* Venue Information */}
        <div className="flex flex-col lg:flex-row-reverse bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:shadow-2xl transition-all duration-300 lg:h-[400px]">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 h-64 lg:h-full">
            <img
              src="https://i.pinimg.com/736x/28/39/a0/2839a0536cc9c8be9d07ac6a0cc5b3ac.jpg"
              alt="TP Ganesan Auditorium"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <MapPin className="h-8 w-8 mr-3 text-red-400" />
              Venue Details
            </h2>
            <div className="space-y-4 text-gray-300">
              <div>
                <h3 className="font-semibold text-white mb-2">T.P Ganesan Auditorium</h3>
                <p>SRM Institute of Science and Technology</p>
                <p>Kattankulathur, Chennai - 603203</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}