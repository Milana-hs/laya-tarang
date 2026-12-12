// app/volunteer/page.jsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { Search, QrCode, LogOut, User, CheckCircle, XCircle, Users, Camera, CameraOff, AlertCircle, Scan } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function VolunteerLogin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [volunteer, setVolunteer] = useState(null);
  const [loginData, setLoginData] = useState({ name: '', password: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [allVerifiedParticipants, setAllVerifiedParticipants] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const [activeView, setActiveView] = useState('all');
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  // QR Scanner states
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [scannedParticipant, setScannedParticipant] = useState(null);
  const [scanStatus, setScanStatus] = useState('Ready to scan');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // Show toast message
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    
    console.log('🟡 Attempting login for volunteer:', loginData.name);
    
    const { data: volunteers, error } = await supabase
      .from('volunteers')
      .select('*')
      .eq('name', loginData.name)
      .eq('password', loginData.password)
      .eq('is_active', true)
      .single();

    if (error || !volunteers) {
      console.log('🔴 Login failed:', error);
      setMessage('Invalid credentials or volunteer not found');
    } else {
      console.log('🟢 Login successful:', volunteers);
      setVolunteer(volunteers);
      setIsLoggedIn(true);
      setMessage('');
      localStorage.setItem('volunteer', JSON.stringify(volunteers));
      fetchAllVerifiedParticipants();
    }
    setIsLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setVolunteer(null);
    localStorage.removeItem('volunteer');
    setMessage('');
    setAllVerifiedParticipants([]);
    setSearchResults([]);
    stopScanner();
  };

  // Fetch ALL verified participants
  const fetchAllVerifiedParticipants = async () => {
    setIsLoading(true);
    console.log('🟡 Fetching all verified participants...');
    
    const { data, error } = await supabase
      .from('participants')
      .select('*')
      .eq('payment_verified', true)
      .order('full_name', { ascending: true });

    console.log('🟡 Verified participants data:', data);
    console.log('🟡 Fetch error:', error);

    if (!error) {
      setAllVerifiedParticipants(data || []);
      console.log('🟢 Loaded verified participants:', data?.length);
    } else {
      console.log('🔴 Fetch error:', error);
      setMessage('Error loading participants');
    }
    setIsLoading(false);
  };

  // Search participants
  const searchParticipants = async () => {
    if (!searchTerm.trim()) {
      setActiveView('all');
      return;
    }
    
    setIsLoading(true);
    setMessage('');
    console.log('🟡 Searching for participants with term:', searchTerm);
    
    const { data, error } = await supabase
      .from('participants')
      .select('*')
      .or(`full_name.ilike.%${searchTerm}%,college_email.ilike.%${searchTerm}%,mobile_number.ilike.%${searchTerm}%,college_id_number.ilike.%${searchTerm}%`)
      .eq('payment_verified', true)
      .limit(10);

    console.log('🟡 Search results:', data);
    console.log('🟡 Search error:', error);

    if (!error) {
      setSearchResults(data || []);
      setActiveView('search');
      console.log('🟢 Found participants:', data?.length);
    } else {
      console.log('🔴 Search error:', error);
      setMessage('Error searching participants');
    }
    setIsLoading(false);
  };

  const markAttendance = async (participantId, via = 'manual') => {
    if (!volunteer) {
      setMessage('Volunteer not authenticated');
      return;
    }

    setIsLoading(true);
    setMessage('');
    console.log('🟡 Marking attendance for participant:', participantId);
    console.log('🟡 Volunteer ID:', volunteer.id);
    console.log('🟡 Method:', via);

    try {
      // First, check if participant exists and is verified
      const { data: participant, error: participantError } = await supabase
        .from('participants')
        .select('id, full_name, payment_verified')
        .eq('id', participantId)
        .eq('payment_verified', true)
        .single();

      if (participantError || !participant) {
        console.log('🔴 Participant not found or not verified:', participantError);
        const errorMsg = 'Participant not found or payment not verified';
        setMessage(errorMsg);
        showToast(errorMsg, 'error');
        setIsLoading(false);
        return;
      }

      console.log('🟡 Found participant:', participant);

      // Check if already marked by THIS volunteer (not globally)
      const { data: existing, error: checkError } = await supabase
        .from('attendance')
        .select('id, marked_at')
        .eq('participant_id', participantId)
        .eq('volunteer_id', volunteer.id)
        .single();

      if (checkError && checkError.code !== 'PGRST116') { // PGRST116 means no rows found
        console.log('🔴 Error checking existing attendance:', checkError);
        setMessage('Error checking attendance status');
        setIsLoading(false);
        return;
      }

      if (existing) {
        console.log('🔴 Attendance already marked by this volunteer:', existing);
        const time = new Date(existing.marked_at).toLocaleTimeString();
        const errorMsg = `Attendance already marked for ${participant.full_name} at ${time}`;
        setMessage(errorMsg);
        showToast(errorMsg, 'warning');
        setIsLoading(false);
        return;
      }

      console.log('🟡 No existing attendance found, inserting new record...');

      // Use allowed values for marked_via
      let markedVia = 'manual';
      if (via === 'qr_scan') {
        markedVia = 'qr_scan';
      } else if (via === 'search' || via === 'manual') {
        markedVia = 'search';
      }

      console.log('🟡 Using marked_via value:', markedVia);

      // Insert attendance record
      const { data, error } = await supabase
        .from('attendance')
        .insert({
          participant_id: participantId,
          volunteer_id: volunteer.id,
          marked_via: markedVia
        })
        .select()
        .single();

      if (error) {
        console.log('🔴 Attendance insertion error:', error);
        
        if (error.code === '23505') { // Unique violation
          const errorMsg = 'Attendance already marked for this participant';
          setMessage(errorMsg);
          showToast(errorMsg, 'error');
        } else if (error.code === '23503') { // Foreign key violation
          const errorMsg = 'Invalid participant or volunteer';
          setMessage(errorMsg);
          showToast(errorMsg, 'error');
        } else {
          const errorMsg = `Error marking attendance: ${error.message}`;
          setMessage(errorMsg);
          showToast(errorMsg, 'error');
        }
      } else {
        console.log('🟢 Attendance marked successfully:', data);
        const successMsg = `Attendance marked successfully for ${participant.full_name}!`;
        setMessage(successMsg);
        showToast(successMsg, 'success');
        
        // Remove from both lists
        setAllVerifiedParticipants(prev => prev.filter(p => p.id !== participantId));
        setSearchResults(prev => prev.filter(p => p.id !== participantId));
        setSearchTerm('');
        
        // Clear scanned data and close scanner
        setScannedData(null);
        setScannedParticipant(null);
        stopScanner();
      }
    } catch (err) {
      console.log('🔴 Unexpected error:', err);
      const errorMsg = 'Unexpected error occurred';
      setMessage(errorMsg);
      showToast(errorMsg, 'error');
    }
    
    setIsLoading(false);
  };

  // QR SCANNER - Manual verification
  const startScanner = async () => {
    try {
      setShowScanner(true);
      setIsScanning(true);
      setMessage('');
      setScannedData(null);
      setScannedParticipant(null);
      setScanStatus('Ready to scan');
      
      console.log('🟡 Starting camera for QR scanning...');

      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          console.log('🟢 Camera metadata loaded');
          setScanStatus('Camera ready - Click "Scan QR Code"');
        };
        
        await videoRef.current.play();
        console.log('🟢 Camera started successfully');
      }
      
    } catch (error) {
      console.error('🔴 Error starting camera:', error);
      let errorMessage = 'Camera access denied. ';
      
      if (error.name === 'NotAllowedError') {
        errorMessage += 'Please allow camera permissions in your browser settings.';
      } else if (error.name === 'NotFoundError') {
        errorMessage += 'No camera found on this device.';
      } else if (error.name === 'NotSupportedError') {
        errorMessage += 'Camera not supported on this device.';
      } else {
        errorMessage += `Error: ${error.message}`;
      }
      
      setMessage(errorMessage);
      showToast(errorMessage, 'error');
      setIsScanning(false);
      setShowScanner(false);
    }
  };

  const stopScanner = () => {
    setIsScanning(false);
    
    // Stop camera stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    // Clear video element
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setShowScanner(false);
    setScannedData(null);
    setScannedParticipant(null);
    setScanStatus('Ready to scan');
    console.log('🟡 QR Scanner stopped');
  };

  // Manual QR scan function
  const handleManualScan = async () => {
    if (!videoRef.current || !canvasRef.current) {
      setScanStatus('Error: Camera not ready');
      return;
    }

    setIsLoading(true);
    setScanStatus('Scanning QR code...');

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (video.readyState !== video.HAVE_ENOUGH_DATA) {
        setScanStatus('Error: Camera not ready');
        setIsLoading(false);
        return;
      }

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Draw video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      console.log('🟡 Capturing frame for QR detection...');
      
      // Convert canvas to blob and send to QR API
      const blob = await new Promise(resolve => {
        canvas.toBlob(resolve, 'image/jpeg', 0.8);
      });

      if (!blob) {
        setScanStatus('Error: Could not capture image');
        setIsLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append('file', blob);
      
      console.log('🟡 Sending image to goqr.me API...');
      
      const response = await fetch('https://api.qrserver.com/v1/read-qr-code/', {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`API response: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('🟡 QR API response:', result);
      
      if (result && result[0] && result[0].symbol && result[0].symbol[0]) {
        const qrData = result[0].symbol[0].data;
        
        if (qrData) {
          console.log('🟢 QR Code detected:', qrData);
          setScanStatus('QR Code detected!');
          processScannedQR(qrData);
        } else {
          setScanStatus('No QR code found - Try again');
        }
      } else {
        setScanStatus('No QR code found - Try again');
      }
    } catch (error) {
      console.log('🔴 QR scan error:', error);
      setScanStatus('Scan failed - Try again');
    }
    
    setIsLoading(false);
  };

  const processScannedQR = async (qrData) => {
    console.log('🟡 QR Scan data received:', qrData);
    
    if (!qrData) {
      const errorMsg = 'Invalid QR code: No data found';
      setScanStatus(errorMsg);
      setMessage(errorMsg);
      showToast(errorMsg, 'error');
      return;
    }

    // Try to parse as UUID (participant ID)
    const participantId = qrData.trim();
    
    // Basic UUID validation
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(participantId)) {
      const errorMsg = 'Invalid QR code format. Please scan a valid participant QR code.';
      setScanStatus(errorMsg);
      setMessage(errorMsg);
      showToast(errorMsg, 'error');
      return;
    }

    console.log('🟡 Valid UUID detected:', participantId);
    
    setScannedData(participantId);
    setScanStatus('Verifying participant...');
    
    // Fetch participant details for verification
    try {
      const { data: participant, error } = await supabase
        .from('participants')
        .select('*')
        .eq('id', participantId)
        .eq('payment_verified', true)
        .single();

      if (error || !participant) {
        const errorMsg = 'Participant not found or not verified';
        setScanStatus(errorMsg);
        setMessage(errorMsg);
        showToast(errorMsg, 'error');
        return;
      }

      setScannedParticipant(participant);
      setScanStatus('Participant verified - Click "Verify & Mark Attendance"');
      console.log('🟡 Scanned participant:', participant);
      
    } catch (error) {
      console.log('🔴 Error fetching participant:', error);
      const errorMsg = 'Error verifying participant';
      setScanStatus(errorMsg);
      setMessage(errorMsg);
      showToast(errorMsg, 'error');
    }
  };

  const handleVerifyScan = async () => {
    if (!scannedData) return;
    
    await markAttendance(scannedData, 'qr_scan');
  };

  const resumeScanning = () => {
    setScannedData(null);
    setScannedParticipant(null);
    setScanStatus('Ready to scan - Click "Scan QR Code"');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  // Check for existing session on component mount
  useEffect(() => {
    const savedVolunteer = localStorage.getItem('volunteer');
    if (savedVolunteer) {
      const volunteerData = JSON.parse(savedVolunteer);
      console.log('🟡 Restoring session for volunteer:', volunteerData.name);
      setVolunteer(volunteerData);
      setIsLoggedIn(true);
      fetchAllVerifiedParticipants();
    }
  }, []);

  // Get the current list to display
  const getDisplayList = () => {
    return activeView === 'search' ? searchResults : allVerifiedParticipants;
  };

  if (!isLoggedIn) {
    return (
      <div className="pt-20 min-h-screen bg-black">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Volunteer <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Login</span>
            </h1>
            <p className="text-gray-400">Access the attendance marking system</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8">
            {message && (
              <div className="mb-4 p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-300 text-sm flex items-center space-x-2">
                <AlertCircle className="h-4 w-4" />
                <span>{message}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Volunteer Name
                </label>
                <input
                  type="text"
                  value={loginData.name}
                  onChange={(e) => setLoginData(prev => ({ ...prev, name: e.target.value }))}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Enter your volunteer name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Logging in...
                  </div>
                ) : (
                  <>
                    <User className="h-5 w-5 mr-2" />
                    Login as Volunteer
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const displayList = getDisplayList();

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg border shadow-lg transform transition-all duration-300 ${
          toast.type === 'success' 
            ? 'bg-green-900/90 border-green-500 text-green-100'
            : toast.type === 'error'
            ? 'bg-red-900/90 border-red-500 text-red-100'
            : toast.type === 'warning'
            ? 'bg-yellow-900/90 border-yellow-500 text-yellow-100'
            : 'bg-blue-900/90 border-blue-500 text-blue-100'
        }`}>
          <div className="flex items-center space-x-2">
            {toast.type === 'success' && <CheckCircle className="h-5 w-5" />}
            {toast.type === 'error' && <AlertCircle className="h-5 w-5" />}
            {toast.type === 'warning' && <AlertCircle className="h-5 w-5" />}
            <span className="font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header - Responsive */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Welcome, <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">{volunteer.name}</span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base">Mark attendance for participants</p>
          </div>
          <div className="flex items-center justify-center sm:justify-end space-x-2 sm:space-x-4">
            <button
              onClick={fetchAllVerifiedParticipants}
              className="flex items-center space-x-2 text-gray-400 hover:text-white px-3 py-2 rounded-lg border border-gray-600 hover:border-gray-400 text-sm"
              title="Refresh List"
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-400 hover:text-white px-3 sm:px-4 py-2 rounded-lg border border-gray-600 hover:border-gray-400 text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg border flex items-center space-x-2 ${
            message.includes('successfully') 
              ? 'bg-green-900/30 border-green-500/30 text-green-300'
              : message.includes('already marked')
              ? 'bg-yellow-900/30 border-yellow-500/30 text-yellow-300'
              : 'bg-red-900/30 border-red-500/30 text-red-300'
          }`}>
            {message.includes('Error') && <AlertCircle className="h-4 w-4" />}
            {message.includes('successfully') && <CheckCircle className="h-4 w-4" />}
            <span className="text-sm sm:text-base">{message}</span>
          </div>
        )}

        {/* Search Section - Responsive */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 sm:h-5 sm:w-5" />
              <input
                type="text"
                placeholder="Search by name, email, mobile, or college ID..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  if (!e.target.value.trim()) {
                    setActiveView('all');
                  }
                }}
                onKeyPress={(e) => e.key === 'Enter' && searchParticipants()}
                className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 text-sm sm:text-base"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <button
                onClick={searchParticipants}
                disabled={isLoading || !searchTerm.trim()}
                className="bg-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center space-x-2 text-sm sm:text-base flex-1"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
              <button
                onClick={startScanner}
                disabled={isLoading}
                className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2 text-sm sm:text-base flex-1"
              >
                <QrCode className="h-4 w-4" />
                <span>Scan QR</span>
              </button>
            </div>
          </div>

          {/* Participants List - Responsive */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white">
                {activeView === 'search' ? 'Search Results' : 'All Verified Participants'} 
                <span className="text-sm text-gray-400 ml-2">
                  ({displayList.length} {displayList.length === 1 ? 'participant' : 'participants'})
                </span>
              </h3>
              {activeView === 'search' && (
                <button
                  onClick={() => {
                    setActiveView('all');
                    setSearchTerm('');
                  }}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Show All
                </button>
              )}
            </div>

            {displayList.length > 0 ? (
              displayList.map(participant => (
                <div key={participant.id} className="bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-600 hover:border-green-500/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-semibold text-white text-sm sm:text-base">{participant.full_name}</h4>
                        <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded-full border border-green-700">
                          ✓ Verified
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 text-xs sm:text-sm">
                        <div className="truncate">
                          <span className="text-gray-400">College:</span>
                          <span className="text-white ml-1 sm:ml-2">{participant.college_name}</span>
                        </div>
                        <div className="truncate">
                          <span className="text-gray-400">Mobile:</span>
                          <span className="text-white ml-1 sm:ml-2">{participant.mobile_number}</span>
                        </div>
                        <div className="truncate">
                          <span className="text-gray-400">Email:</span>
                          <span className="text-white ml-1 sm:ml-2">{participant.college_email}</span>
                        </div>
                        <div className="truncate">
                          <span className="text-gray-400">Events:</span>
                          <span className="text-white ml-1 sm:ml-2">{participant.selected_events?.join(', ') || 'None'}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => markAttendance(participant.id, 'search')}
                      disabled={isLoading}
                      className="bg-green-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center space-x-2 text-sm sm:text-base w-full sm:w-auto"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Mark Present</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              !isLoading && (
                <div className="text-center py-8 bg-gray-800 rounded-lg border border-gray-600">
                  <Users className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-sm sm:text-base">
                    {activeView === 'search' 
                      ? 'No verified participants found matching your search' 
                      : 'No verified participants found'}
                  </p>
                  {activeView === 'all' && (
                    <p className="text-sm text-gray-500 mt-2">
                      Participants will appear here after their payment is verified by admin
                    </p>
                  )}
                </div>
              )
            )}
          </div>

          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto"></div>
              <p className="text-gray-400 mt-2 text-sm sm:text-base">
                {activeView === 'search' ? 'Searching...' : 'Loading participants...'}
              </p>
            </div>
          )}
        </div>

        {/* QR SCANNER MODAL - Responsive */}
        {showScanner && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-2 sm:p-4">
            <div className="bg-gray-900 rounded-lg w-full max-w-md border border-gray-700">
              <div className="flex justify-between items-center p-3 sm:p-4 border-b border-gray-700">
                <h3 className="text-lg font-semibold text-white">Scan QR Code</h3>
                <button
                  onClick={stopScanner}
                  className="text-gray-400 hover:text-white"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>
              <div className="p-3 sm:p-4">
                <div className="relative bg-black rounded-lg overflow-hidden mb-4">
                  <video
                    ref={videoRef}
                    className="w-full h-48 sm:h-64 object-cover"
                    playsInline
                    muted
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  
                  {/* Scanner frame overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="border-2 border-green-400 rounded-lg w-40 h-40 sm:w-48 sm:h-48 relative">
                      <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-green-400"></div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-green-400"></div>
                      <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-green-400"></div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-green-400"></div>
                    </div>
                  </div>
                </div>
                
                {/* Scan Status */}
                <div className="text-center mb-4">
                  <p className="text-gray-400 text-sm mb-3">
                    {scanStatus}
                  </p>
                  
                  {/* Manual Scan Button - Always visible when camera is ready */}
                  {!scannedData && (
                    <button
                      onClick={handleManualScan}
                      disabled={isLoading}
                      className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2 w-full mb-3"
                    >
                      <Scan className="h-5 w-5" />
                      <span className="font-medium">Scan QR Code</span>
                    </button>
                  )}
                </div>

                {/* Scanned Participant Info */}
                {scannedData && scannedParticipant && (
                  <div className="bg-gray-800 rounded-lg p-4 mb-4 border border-green-500/30">
                    <div className="flex items-center justify-center space-x-2 mb-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <h4 className="font-semibold text-white text-lg">QR Code Scanned!</h4>
                    </div>
                    <div className="text-left space-y-2 text-sm">
                      <div>
                        <span className="text-gray-400">Name:</span>
                        <span className="text-white ml-2 font-medium">{scannedParticipant.full_name}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">College:</span>
                        <span className="text-white ml-2">{scannedParticipant.college_name}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Email:</span>
                        <span className="text-white ml-2">{scannedParticipant.college_email}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  {/* Verify Button - Only shows when QR is scanned */}
                  {scannedData && scannedParticipant && (
                    <button
                      onClick={handleVerifyScan}
                      disabled={isLoading}
                      className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center space-x-2 w-full"
                    >
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-medium">Verify & Mark Attendance</span>
                    </button>
                  )}

                  {/* Scan Another Button - Only shows when QR is scanned */}
                  {scannedData && (
                    <button
                      onClick={resumeScanning}
                      disabled={isLoading}
                      className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2 w-full"
                    >
                      <Scan className="h-5 w-5" />
                      <span>Scan Another QR Code</span>
                    </button>
                  )}

                  {/* Close Scanner Button - Always shows */}
                  <button
                    onClick={stopScanner}
                    className="bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 flex items-center justify-center space-x-2 w-full"
                  >
                    <CameraOff className="h-5 w-5" />
                    <span>Close Scanner</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
