// components/Contact.jsx
import { Phone, Mail, MapPin, Users, User, CheckCircle  } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300">
            Have questions? We'd love to hear from you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                  <div className="p-2 bg-purple-900/50 rounded-lg border border-purple-500/30">
                    <MapPin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Venue</p>
                    <p className="text-gray-300">T.P Ganesan Auditorium</p>
                    <p className="text-gray-300">SRM University, KTR</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                  <div className="p-2 bg-purple-900/50 rounded-lg border border-purple-500/30">
                    <Mail className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-gray-300">aathiraa2@srmist.edu.in</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Student Coordinators */}
            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <div className="p-2 bg-purple-900/50 rounded-lg border border-purple-500/30 mr-3">
                  <Users className="h-4 w-4 text-purple-400" />
                </div>
                Student Coordinators
              </h4>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-1 bg-purple-900/50 rounded border border-purple-500/30">
                      <User className="h-4 w-4 text-purple-400" />
                    </div>
                    <span className="font-semibold text-white">KESHAV</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-1">Maestro, SBL Music Club</p>
                  <p className="text-purple-400 font-medium">9629544741</p>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-1 bg-purple-900/50 rounded border border-purple-500/30">
                      <User className="h-4 w-4 text-purple-400" />
                    </div>
                    <span className="font-semibold text-white">KEERTHY S</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-1">Vice President, SBL Music Club</p>
                  <p className="text-purple-400 font-medium">9567555438</p>
                </div>
              </div>
            </div>

            {/* Faculty Coordinator */}
            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <div className="p-2 bg-purple-900/50 rounded-lg border border-purple-500/30 mr-3">
                  <User className="h-4 w-4 text-purple-400" />
                </div>
                Faculty Coordinator
              </h4>
              
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-1 bg-purple-900/50 rounded border border-purple-500/30">
                    <User className="h-4 w-4 text-purple-400" />
                  </div>
                  <span className="font-semibold text-white">DR. AATHIRA AS</span>
                </div>
                <p className="text-purple-400 font-medium">9497427726</p>
                <p className="text-gray-400 text-sm mt-1">aathiraa2@srmist.edu.in</p>
              </div>
            </div>
          </div>

          {/* Map and Additional Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4">
                About SBL Music Club
              </h3>
              <p className="text-gray-300 mb-4">
                The SBL Music Club serves as a creative space where students come together 
                to express, collaborate, and organize events that bring life to the campus.
              </p>
              <p className="text-gray-300">
                Our club has organized multiple small-scale performances, open mics, and 
                collaborations across campus, all managed and executed entirely by students.
              </p>
            </div>

            {/* <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-2xl border border-purple-500/30 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-xl font-bold mb-4">Why Sponsor Laya Tarang?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="p-1 bg-white/20 rounded mr-3">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span>Direct engagement with 18-25 year old audience</span>
                </li>
                <li className="flex items-center">
                  <div className="p-1 bg-white/20 rounded mr-3">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span>3,000-4,000 expected attendees</span>
                </li>
                <li className="flex items-center">
                  <div className="p-1 bg-white/20 rounded mr-3">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span>Social media reach: 50K-70K impressions</span>
                </li>
                <li className="flex items-center">
                  <div className="p-1 bg-white/20 rounded mr-3">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <span>Celebrity collaborations for enhanced visibility</span>
                </li>
              </ul>
            </div> */}

            {/* Quick Contact Info */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4">
                Quick Contact
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">Emergency Contact:</span>
                  <span className="text-purple-400 font-semibold">9629544741</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-300">Email Response:</span>
                  <span className="text-blue-400 font-semibold">Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}