// app/register/page.jsx
'use client';
import { useState } from 'react'
import { Send, CheckCircle, XCircle, Upload, FileText, Plus, Trash2 } from 'lucide-react'

export default function Registration() {
  const [formData, setFormData] = useState({
    // Participant Information
    full_name: '',
    age: '',
    college_name: '',
    college_id_number: '',
    department: '',
    year_of_study: '',
    college_email: '',
    personal_email: '',
    mobile_number: '',
    whatsapp_number: '',
    state: '',
    city: '',
    
    // Event Participation
    selected_events: [],
    instrument_type: '',
    band_name: '',
    band_members_count: '',
    
    // Payment & Confirmation
    transaction_id: '',
    payment_screenshot: null,
    id_card: null,
    
    // Declaration
    agree_terms: false,
    confirm_details: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const competitionCategories = [
    { id: 'indian_vocals', name: 'Indian Vocals (Classical / Folk)', fee: 250 },
    { id: 'western_vocals', name: 'Vocals - Western', fee: 250 },
    { id: 'indian_instrumental', name: 'Solo Instrumental - Indian (Classical / Folk)', fee: 250 },
    { id: 'western_instrumental', name: 'Solo Instrumental - Western', fee: 250 },
    { id: 'rap', name: 'Rap', fee: 250 },
    { id: 'beatbox', name: 'Beatbox', fee: 250 },
    { id: 'battle_of_bands', name: 'Battle of Bands (Fusion)', fee: 250 }
  ]

  const yearsOfStudy = ['I Year', 'II Year', 'III Year', 'IV Year', 'PG / Other']

  const calculateTotalFee = () => {
    if (formData.selected_events.length === 0) {
      return 0
    } else if (formData.selected_events.length === 1) {
      return 250
    } else {
      return 300 // Fixed ₹300 for 2 or more events
    }
  }

  const calculateEventFee = (eventId) => {
    const eventIndex = formData.selected_events.indexOf(eventId);
    if (eventIndex === -1) return 250; // Default fee if not selected
    return eventIndex === 0 ? 250 : 0; // First event 250, additional events 0
  }

  const handleEventSelection = (eventId) => {
    setFormData(prev => {
      const isSelected = prev.selected_events.includes(eventId)
      if (isSelected) {
        return {
          ...prev,
          selected_events: prev.selected_events.filter(id => id !== eventId)
        }
      } else {
        return {
          ...prev,
          selected_events: [...prev.selected_events, eventId]
        }
      }
    })
  }

  const handleChange = (e) => {
  const { name, value, type, checked, files } = e.target;

  if (type === "file") {
    setFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  } else if (type === "checkbox") {
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  } else {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }
};


  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setSubmitStatus(null);

  try {
    const fd = new FormData();

    // Append all non-file fields
    Object.keys(formData).forEach(key => {
  if (key === "payment_screenshot" || key === "id_card") return;

  if (key === "selected_events") {
    fd.append("selected_events", JSON.stringify(formData.selected_events));
  } else {
    fd.append(key, formData[key]);
  }
});


    // Append files
    if (formData.payment_screenshot) {
      fd.append("payment_screenshot", formData.payment_screenshot);
    }

    if (formData.id_card) {
      fd.append("id_card", formData.id_card);
    }

    // Send FormData to backend
    const response = await fetch("/api/register", {
      method: "POST",
      body: fd
    });

    const result = await response.json();

    if (result.success) {
      setSubmitStatus("success");
      setFormData({
        full_name: "",
        age: "",
        college_name: "",
        college_id_number: "",
        department: "",
        year_of_study: "",
        college_email: "",
        personal_email: "",
        mobile_number: "",
        whatsapp_number: "",
        state: "",
        city: "",
        selected_events: [],
        instrument_type: "",
        band_name: "",
        band_members_count: "",
        transaction_id: "",
        payment_screenshot: null,
        id_card: null,
        agree_terms: false,
        confirm_details: false,
      });
    } else {
      setSubmitStatus("error");
    }

  } catch (error) {
    console.error("Frontend error:", error);
    setSubmitStatus("error");
  } finally {
    setIsSubmitting(false);
  }
};


  // Helper function to convert file to base64
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        // Extract base64 data from data URL
        const base64 = reader.result.split(',')[1]
        resolve({
          data: base64,
          type: file.type,
          name: file.name
        })
      }
      reader.onerror = error => reject(error)
    })
  }

  const FileUploadField = ({ name, label, accept = "image/*,.pdf" }) => (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      <div className="flex items-center space-x-4">
        <label className="flex-1 cursor-pointer">
          <input
            type="file"
            name={name}
            onChange={handleChange}
            accept={accept}
            className="hidden"
          />
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-purple-500 transition-colors bg-gray-800/50">
            <Upload className="h-6 w-6 text-gray-400 mx-auto mb-2" />
            <span className="text-sm text-gray-400">
              {formData[name] ? formData[name].name : `Click to upload ${label.toLowerCase()} (PDF or Image)`}
            </span>
          </div>
        </label>
        {formData[name] && (
          <FileText className="h-6 w-6 text-green-400" />
        )}
      </div>
    </div>
  )

  const totalFee = calculateTotalFee()

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Register for <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Laya Tarang '26</span>
          </h1>
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg p-4 mb-6">
            <p className="text-purple-300 font-semibold">
              Registration Fee: ₹250 (₹300 for multiple events) • Closes on 10.01.2026
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8">
          {submitStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-900/30 border border-green-500/30 rounded-lg flex items-center">
              <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
              <span className="text-green-300">
                Registration successful! We'll contact you soon with confirmation details.
              </span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/30 rounded-lg flex items-center">
              <XCircle className="h-5 w-5 text-red-400 mr-2" />
              <span className="text-red-300">
                Registration failed. Please try again or contact us at sbllayatarang@gmail.com
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Participant Information */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                Participant Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Age *
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min="16"
                    max="30"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your age"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    College Name *
                  </label>
                  <input
                    type="text"
                    name="college_name"
                    value={formData.college_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your college name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    College ID Number *
                  </label>
                  <input
                    type="text"
                    name="college_id_number"
                    value={formData.college_id_number}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your college ID number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Department / Course *
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="e.g., Computer Science Engineering"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Year of Study *
                  </label>
                  <select
                    name="year_of_study"
                    value={formData.year_of_study}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white"
                  >
                    <option value="">Select Year</option>
                    {yearsOfStudy.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    College Email *
                  </label>
                  <input
                    type="email"
                    name="college_email"
                    value={formData.college_email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="college@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Personal Email
                  </label>
                  <input
                    type="email"
                    name="personal_email"
                    value={formData.personal_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="personal@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile_number"
                    value={formData.mobile_number}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    name="whatsapp_number"
                    value={formData.whatsapp_number}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your state"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter your city"
                  />
                </div>
              </div>
            </section>

            {/* Event Participation */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                Event Participation
              </h2>
              
              {/* Selected Events Summary */}
              {formData.selected_events.length > 0 && (
                <div className="mb-6 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30">
                  <h3 className="font-semibold text-purple-400 mb-2">Selected Events:</h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.selected_events.map((eventId, index) => {
                      const event = competitionCategories.find(cat => cat.id === eventId)
                      const eventFee = calculateEventFee(eventId);
                      return (
                        <span key={eventId} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-purple-300 border border-purple-500/30 flex items-center">
                          {event.name} (₹{eventFee})
                          <button
                            type="button"
                            onClick={() => handleEventSelection(eventId)}
                            className="ml-2 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </span>
                      )
                    })}
                  </div>
                  <div className="mt-3 text-lg font-bold text-white">
                    Total Fee: ₹{totalFee}
                  </div>
                </div>
              )}

              <div className="grid gap-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Select Events (Choose one or more) *
                </label>
                <div className="grid md:grid-cols-2 gap-4">
                  {competitionCategories.map((category, index) => (
                    <div
                      key={category.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.selected_events.includes(category.id)
                          ? 'border-purple-500 bg-purple-900/20'
                          : 'border-gray-600 bg-gray-800/50 hover:border-purple-400'
                      }`}
                      onClick={() => handleEventSelection(category.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{category.name}</h3>
                          {/* <p className="text-sm text-gray-400">
                            {formData.selected_events.includes(category.id) 
                              ? `Fee: ₹${calculateEventFee(category.id)}`
                              : formData.selected_events.length === 0
                                ? 'Fee: ₹250'
                                : 'Additional event: ₹0'
                            }
                          </p> */}
                        </div>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                          formData.selected_events.includes(category.id)
                            ? 'bg-purple-500 border-purple-500'
                            : 'border-gray-400'
                        }`}>
                          {formData.selected_events.includes(category.id) && (
                            <CheckCircle className="h-3 w-3 text-white" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Instrument Type (if applicable)
                  </label>
                  <input
                    type="text"
                    name="instrument_type"
                    value={formData.instrument_type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="e.g., Guitar, Piano, Violin"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Band Name (for Battle of Bands)
                  </label>
                  <input
                    type="text"
                    name="band_name"
                    value={formData.band_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Your band name"
                  />
                </div>
              </div>
            </section>

            {/* Payment & Confirmation Section */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                Payment & Confirmation
              </h2>
              
              <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 p-6 rounded-lg mb-6 border border-purple-500/30">
                <h3 className="font-semibold text-purple-300 mb-3">Payment Details:</h3>
                <div className="text-sm text-purple-200 space-y-2">
                  <p><strong>Beneficiary Name:</strong> SRMIST FSHKTR EVENTS</p>
                  <p><strong>A/C No.:</strong> 500101013732378</p>
                  <p><strong>IFSC:</strong> CIUB0000117</p>
                  <p><strong>Bank:</strong> City Union Bank, Tambaram Branch</p>
                  <div className="mt-3 p-3 bg-gray-800/50 rounded">
                    <p className="font-bold text-white text-lg">Total Amount to Pay: ₹{totalFee}</p>
                    <p><strong>Payment throught GPAY is preferred</strong></p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Transaction ID *
                  </label>
                  <input
                    type="text"
                    name="transaction_id"
                    value={formData.transaction_id}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                    placeholder="Enter UTR/Transaction ID"
                  />
                </div>
              </div>

              <div className="space-y-6 mt-6">
                <FileUploadField 
                  name="payment_screenshot"
                  label="Upload Payment Screenshot *"
                  required
                />
                
                <FileUploadField 
                  name="id_card"
                  label="Upload College ID Card *"
                  required
                />
              </div>
            </section>

            {/* Declaration Section */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                Declaration
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="agree_terms"
                    checked={formData.agree_terms}
                    onChange={handleChange}
                    required
                    className="mt-1 w-4 h-4 text-purple-500 bg-gray-800 border-gray-600 rounded focus:ring-purple-500"
                  />
                  <label className="text-sm text-gray-300">
                    I agree to the following terms and conditions:
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-400">
                      <li>I will follow the event time limits set by the organizers</li>
                      <li>I will submit only original or permitted performance tracks</li>
                      <li>I understand that registration is confirmed only after payment verification</li>
                      <li>I consent to event photography & video recording</li>
                      <li>I will maintain decorum throughout the event</li>
                    </ul>
                  </label>
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="confirm_details"
                    checked={formData.confirm_details}
                    onChange={handleChange}
                    required
                    className="mt-1 w-4 h-4 text-purple-500 bg-gray-800 border-gray-600 rounded focus:ring-purple-500"
                  />
                  <label className="text-sm text-gray-300">
                    I confirm that all details provided are accurate and I have selected the correct events.
                  </label>
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={isSubmitting || !formData.agree_terms || !formData.confirm_details || formData.selected_events.length === 0}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-4 px-6 rounded-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-1"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Processing...
                </div>
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Submit Registration (₹{totalFee})
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}