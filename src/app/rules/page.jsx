// app/rules/page.jsx
import { BookOpen, Clock, Users, AlertCircle, CheckCircle } from 'lucide-react'

export default function Rules() {
  const generalRules = [
    "Registration for the fest shall only be carried out through the official google form.",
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

  const eventRules = [
    {
      category: "VOCALS - INDIAN (CLASSICAL & FOLK) & WESTERN",
      rules: [
        "Time limit: 3-4 minutes (including setup)",
        "Maximum 2 members per performance",
        "Backing tracks or live accompaniment allowed",
        "Backing tracks must be emailed to sbllayatarang@gmail.com by 10th January 2026",
        "Judging criteria: Vocal quality, pitch accuracy, expression, originality"
      ]
    },
    {
      category: "SOLO INSTRUMENTAL - INDIAN & WESTERN",
      rules: [
        "Time limit: 3-5 minutes per participant",
        "Participants must bring their own instruments",
        "Drum kits will be provided",
        "Judging criteria: Technique, expression, stage presence, creativity"
      ]
    },
    {
      category: "VOCALS (RAP & BEATBOX)",
      rules: [
        "Time limit: 3-4 minutes",
        "Judging criteria: Vocal quality, originality, musicality, technicality, showmanship"
      ]
    },
    {
      category: "BATTLE OF BANDS (FUSION)",
      rules: [
        "Duration: 10-12 minutes (including setup and soundcheck)",
        "Team size: 6-10 members",
        "Only live instruments permitted",
        "Backing tracks strictly prohibited",
        "Performance should preferably be fusion blending Indian classical, folk, and Western music",
        "Judging criteria: Musical arrangement, coordination, creativity, stage presence"
      ]
    }
  ]

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <BookOpen className="h-8 w-8 text-purple-600" />
            <h1 className="text-5xl font-bold text-gray-900">
              Rules & Guidelines
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            Please read all rules carefully before registering
          </p>
        </div>

        {/* General Rules */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
            General Rules
          </h2>
          <div className="space-y-3">
            {generalRules.map((rule, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Event Specific Rules */}
        <div className="space-y-6">
          {eventRules.map((event, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                {event.category}
              </h3>
              <div className="space-y-2">
                {event.rules.map((rule, ruleIndex) => (
                  <div key={ruleIndex} className="flex items-start space-x-3">
                    <Clock className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">Important Notice</h3>
              <p className="text-red-700">
                Any violation of the rules may lead to disqualification. The decision of the 
                judges and organizing committee will be final and binding. Participants must 
                maintain decorum throughout the event.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}