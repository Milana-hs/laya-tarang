// app/ticket/page.jsx
'use client';
import { useState, useRef } from 'react';
import { QrCode, Download, Search, Mail, Phone, Calendar, User, MapPin, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { QRCodeSVG } from 'qrcode.react';

export default function TicketPage() {
  const [searchInput, setSearchInput] = useState('');
  const [participant, setParticipant] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const qrRef = useRef();

  const searchParticipant = async () => {
    if (!searchInput.trim()) return;
    
    setIsLoading(true);
    setMessage('');
    
    const { data, error } = await supabase
      .from('participants')
      .select('*')
      .or(`mobile_number.ilike.%${searchInput}%,college_email.ilike.%${searchInput}%`)
      .eq('payment_verified', true)
      .single();

    if (error || !data) {
      setMessage('Participant not found or payment not verified');
      setParticipant(null);
    } else {
      setParticipant(data);
      setMessage('');
    }
    setIsLoading(false);
  };

  const downloadQRCode = () => {
    if (!qrRef.current || !participant) return;
    
    const svg = qrRef.current.querySelector('svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `ticket-${participant.full_name}-${participant.college_id_number}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  const calculateEventFees = () => {
    if (!participant?.selected_events) return [];
    
    const competitionCategories = {
      'indian_vocals': { name: 'Indian Vocals (Classical / Folk)', fee: 250 },
      'western_vocals': { name: 'Vocals - Western', fee: 250 },
      'indian_instrumental': { name: 'Solo Instrumental - Indian', fee: 250 },
      'western_instrumental': { name: 'Solo Instrumental - Western', fee: 250 },
      'rap': { name: 'Rap', fee: 250 },
      'beatbox': { name: 'Beatbox', fee: 250 },
      'battle_of_bands': { name: 'Battle of Bands (Fusion)', fee: 250 }
    };

    const events = participant.selected_events.map(eventId => ({
      id: eventId,
      name: competitionCategories[eventId]?.name || eventId,
      fee: competitionCategories[eventId]?.fee || 0
    }));

    // Apply pricing logic: first event 250, additional events 0
    return events.map((event, index) => ({
      ...event,
      finalFee: index === 0 ? 250 : 0
    }));
  };

  const calculateTotalFee = () => {
    const eventFees = calculateEventFees();
    return eventFees.reduce((total, event) => total + event.finalFee, 0);
  };

  const eventFees = calculateEventFees();
  const totalFee = calculateTotalFee();

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Generate Your <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Event Ticket</span>
          </h1>
          <p className="text-gray-400">
            Enter your mobile number or email to generate your QR ticket
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8">
          {/* Search Section */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Mobile Number or Email
            </label>
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchParticipant()}
                  placeholder="Enter your mobile number or college email"
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                />
              </div>
              <button
                onClick={searchParticipant}
                disabled={isLoading || !searchInput.trim()}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center space-x-2"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </div>

          {message && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/30 rounded-lg text-red-300">
              {message}
            </div>
          )}

          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
              <p className="text-gray-400 mt-2">Searching...</p>
            </div>
          )}

          {/* Ticket Display */}
          {participant && (
            <div className="space-y-6">
              {/* Ticket Header */}
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-xl border border-purple-500/30 p-6 text-center">
                <h2 className="text-3xl font-bold text-white mb-2">Laya Tarang '26</h2>
                <p className="text-purple-300 text-lg">Official Event Ticket</p>
                <div className="mt-4 flex justify-center space-x-4 text-sm text-purple-200">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>20.01.2026</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>SRMIST</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Participant Details */}
                <div className="space-y-6">
                  <div className="bg-gray-800 rounded-lg p-6 border border-gray-600">
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2 text-purple-400" />
                      Participant Details
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-400">Full Name</p>
                        <p className="text-white font-semibold text-lg">{participant.full_name}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-400">College</p>
                          <p className="text-white">{participant.college_name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Department</p>
                          <p className="text-white">{participant.department}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {/* <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Mail className="h-4 w-4" />
                          <span className="text-white">{participant.college_email}</span>
                        </div> */}
                        {/* <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Phone className="h-4 w-4" />
                          <span className="text-white">{participant.mobile_number}</span>
                        </div> */}
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="bg-gray-800 rounded-lg p-6 border border-gray-600">
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-purple-400" />
                      Event Details
                    </h3>
                    <div className="space-y-3">
                      {eventFees.map((event, index) => (
                        <div key={event.id} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0">
                          <div>
                            <p className="text-white font-medium">{event.name}</p>
                            {/* <p className="text-xs text-gray-400">
                              {event.finalFee === 0 ? 'Additional event' : 'Primary event'}
                            </p> */}
                          </div>
                          {/* <p className={`font-semibold ${
                            event.finalFee === 0 ? 'text-green-400' : 'text-white'
                          }`}>
                            ₹{event.finalFee}
                          </p> */}
                        </div>
                      ))}
                      {/* <div className="flex justify-between items-center pt-3 border-t border-gray-600">
                        <p className="text-white font-bold">Total Paid</p>
                        <p className="text-white font-bold text-lg">₹{totalFee}</p>
                      </div> */}
                    </div>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-600">
                  <h3 className="text-xl font-semibold text-white mb-4 text-center">
                    QR Code Ticket
                  </h3>
                  <div ref={qrRef} className="text-center">
                    <div className="bg-white p-4 rounded-lg inline-block">
                      <QRCodeSVG 
                        value={participant.id}
                        size={200}
                        level="H"
                        includeMargin={true}
                        className="mx-auto"
                      />
                    </div>
                    <div className="mt-4 space-y-2">
                      <p className="text-sm text-gray-400 font-mono">
                        ID: {participant.id.substring(0, 8).toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-500">
                        Show this QR code at the registration desk
                      </p>
                    </div>
                    <button
                      onClick={downloadQRCode}
                      className="mt-6 w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Ticket</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-600">
                <h4 className="text-lg font-semibold text-white mb-3">Important Instructions:</h4>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-400 mt-1">•</span>
                    <span>Keep this ticket handy for event entry and attendance marking</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-400 mt-1">•</span>
                    <span>Show QR code at registration desk and for event participation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-400 mt-1">•</span>
                    <span>QR code will be scanned for attendance at each event</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-400 mt-1">•</span>
                    <span>Do not share your ticket with others</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-400 mt-1">•</span>
                    <span>Bring your college ID card for verification</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}