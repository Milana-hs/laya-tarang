// components/AdminDashboard.jsx
"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import AdminApproval from "@/components/admin/AdminApproval";
import VolunteersManagement from "./VolunteersManagement";
import {
  Users,
  Building,
  Download,
  Eye,
  Trash2,
  LogOut,
  Mail,
  Phone,
  Calendar,
  FileText,
  Image,
  User,
  MapPin,
  BookOpen,
  CreditCard,
  CheckCircle,
  XCircle,
  Search,
  CheckSquare,
  RefreshCw,
  Filter,
  ExternalLink,
  BarChart3,
} from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("participants");
  const [participants, setParticipants] = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [viewingFile, setViewingFile] = useState(null);
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    paymentStatus: "all",
    eventType: "all",
  });

  // New state for attendance data
  const [attendanceData, setAttendanceData] = useState([]);
  const [attendanceStats, setAttendanceStats] = useState({
    totalMarked: 0,
    byVolunteer: {},
    byMethod: { search: 0, qr_scan: 0 }
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword("");
    } else {
      alert("Invalid password");
    }
  };

  const fetchParticipants = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("participants")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setParticipants(data || []);
    }
    setIsLoading(false);
  };

  const fetchSponsors = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("sponsors")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setSponsors(data || []);
    setIsLoading(false);
  };

  // Fetch attendance data from the attendance table
  const fetchAttendance = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        participants (full_name, college_name, department, mobile_number, college_email, selected_events, transaction_id),
        volunteers (name)
      `)
      .order('marked_at', { ascending: false });
    
    if (!error) {
      setAttendanceData(data || []);
      calculateAttendanceStats(data || []);
    } else {
      console.error('Error fetching attendance:', error);
    }
    setIsLoading(false);
  };

  // Calculate attendance statistics
  const calculateAttendanceStats = (data) => {
    const stats = {
      totalMarked: data.length,
      byVolunteer: {},
      byMethod: { search: 0, qr_scan: 0 }
    };

    data.forEach(record => {
      // Count by volunteer
      const volunteerName = record.volunteers?.name || 'Unknown';
      stats.byVolunteer[volunteerName] = (stats.byVolunteer[volunteerName] || 0) + 1;
      
      // Count by method
      stats.byMethod[record.marked_via] = (stats.byMethod[record.marked_via] || 0) + 1;
    });

    setAttendanceStats(stats);
  };

  const refreshData = () => {
    if (activeTab === "participants") {
      fetchParticipants();
    } else if (activeTab === "attendance") {
      fetchAttendance();
    } else if (activeTab === "sponsors") {
      fetchSponsors();
    } else if (activeTab === "gallery") {
      // Gallery data is handled by AdminApproval component
    } else if (activeTab === "volunteers") {
      // Volunteers data will be handled by VolunteersManagement component
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchParticipants();
      fetchSponsors();
    }
  }, [isAuthenticated]);

  // Fetch attendance data when attendance tab becomes active
  useEffect(() => {
    if (isAuthenticated && activeTab === "attendance") {
      fetchAttendance();
    }
  }, [isAuthenticated, activeTab]);

  // Filter data based on search term and filters
  const filteredParticipants = participants.filter((participant) => {
    const matchesSearch =
      participant.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.college_email
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      participant.college_name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      participant.mobile_number?.includes(searchTerm) ||
      participant.transaction_id
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesPaymentStatus =
      filters.paymentStatus === "all" ||
      (filters.paymentStatus === "verified" && participant.payment_verified) ||
      (filters.paymentStatus === "pending" && !participant.payment_verified);

    const matchesEventType =
      filters.eventType === "all" ||
      (participant.selected_events &&
        participant.selected_events.includes(filters.eventType));

    return matchesSearch && matchesPaymentStatus && matchesEventType;
  });

  const filteredSponsors = sponsors.filter(
    (sponsor) =>
      sponsor.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sponsor.contact_person
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      sponsor.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const verifiedParticipants = filteredParticipants.filter(
    (p) => p.payment_verified
  );

  const exportToCSV = (data, filename) => {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]).join(",");
    const rows = data
      .map((row) =>
        Object.values(row)
          .map((value) =>
            typeof value === "string"
              ? `"${value.replace(/"/g, '""')}"`
              : Array.isArray(value)
              ? `"${value.join(", ")}"`
              : value
          )
          .join(",")
      )
      .join("\n");

    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Export attendance data to CSV
  const exportAttendanceCSV = () => {
    if (attendanceData.length === 0) {
      alert('No attendance data to export');
      return;
    }
    
    const data = attendanceData.map(record => ({
      participant_name: record.participants?.full_name || 'N/A',
      college: record.participants?.college_name || 'N/A',
      department: record.participants?.department || 'N/A',
      mobile: record.participants?.mobile_number || 'N/A',
      email: record.participants?.college_email || 'N/A',
      events: record.participants?.selected_events?.join(', ') || 'N/A',
      transaction_id: record.participants?.transaction_id || 'N/A',
      marked_by: record.volunteers?.name || 'Unknown',
      marked_via: record.marked_via,
      marked_at: new Date(record.marked_at).toLocaleString()
    }));
    
    exportToCSV(data, 'attendance_records');
  };

  const deleteParticipant = async (id) => {
    if (!confirm("Are you sure you want to delete this participant?")) return;

    const { error } = await supabase.from("participants").delete().eq("id", id);

    if (!error) {
      fetchParticipants();
    }
  };

  const deleteSponsor = async (id) => {
    if (!confirm("Are you sure you want to delete this sponsor?")) return;

    const { error } = await supabase.from("sponsors").delete().eq("id", id);

    if (!error) {
      fetchSponsors();
    }
  };

  // Delete attendance record
  const deleteAttendanceRecord = async (attendanceId) => {
    if (!confirm('Are you sure you want to delete this attendance record?')) return;
    
    const { error } = await supabase
      .from('attendance')
      .delete()
      .eq('id', attendanceId);
    
    if (!error) {
      fetchAttendance();
    } else {
      alert('Error deleting attendance record');
    }
  };

  const viewFileInNewTab = (url) => {
    if (!url) {
      alert("No file available");
      return;
    }

    // For Supabase storage URLs, they should work directly
    if (url.startsWith("http")) {
      window.open(url, "_blank");
    } else {
      alert("File URL is not accessible");
    }
  };

  const viewParticipantDetails = (participant) => {
    setSelectedParticipant(participant);
  };

  const updatePaymentStatus = async (participantId, verified) => {
    const { error } = await supabase
      .from("participants")
      .update({ payment_verified: verified })
      .eq("id", participantId);

    if (!error) {
      fetchParticipants();
      if (selectedParticipant && selectedParticipant.id === participantId) {
        setSelectedParticipant((prev) => ({
          ...prev,
          payment_verified: verified,
        }));
      }
    }
  };

  const competitionCategories = {
    indian_vocals: "Indian Vocals (Classical / Folk)",
    western_vocals: "Vocals - Western",
    indian_instrumental: "Solo Instrumental - Indian",
    western_instrumental: "Solo Instrumental - Western",
    rap: "Rap",
    beatbox: "Beatbox",
    battle_of_bands: "Battle of Bands (Fusion)",
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Admin Login</h1>
            <p className="text-gray-400">
              Enter admin password to access dashboard
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-300 hover:from-purple-700 hover:to-blue-700"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      {/* File Viewer Modal */}
      {viewingFile && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-4xl max-h-full w-full overflow-auto border border-gray-700">
            <div className="flex justify-between items-center p-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">
                Document Viewer
              </h3>
              <button
                onClick={() => setViewingFile(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              {viewingFile.includes(".pdf") ? (
                <iframe
                  src={viewingFile}
                  className="w-full h-96 bg-white"
                  title="PDF Viewer"
                />
              ) : (
                <div className="flex justify-center">
                  <img
                    src={viewingFile}
                    alt="Document"
                    className="max-w-full h-auto max-h-96 rounded"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Participant Details Modal */}
      {selectedParticipant && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto border border-gray-700">
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">
                Participant Details
              </h3>
              <button
                onClick={() => setSelectedParticipant(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Personal Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                  <User className="h-5 w-5 mr-2 text-purple-400" />
                  Personal Information
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Full Name
                    </label>
                    <p className="text-white">
                      {selectedParticipant.full_name}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Age
                    </label>
                    <p className="text-white">{selectedParticipant.age}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      College
                    </label>
                    <p className="text-white">
                      {selectedParticipant.college_name}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      College ID
                    </label>
                    <p className="text-white font-mono">
                      {selectedParticipant.college_id_number}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Department
                    </label>
                    <p className="text-white">
                      {selectedParticipant.department}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Year of Study
                    </label>
                    <p className="text-white">
                      {selectedParticipant.year_of_study}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                  <Mail className="h-5 w-5 mr-2 text-purple-400" />
                  Contact Information
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      College Email
                    </label>
                    <p className="text-white">
                      {selectedParticipant.college_email}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Personal Email
                    </label>
                    <p className="text-white">
                      {selectedParticipant.personal_email || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Mobile Number
                    </label>
                    <p className="text-white">
                      {selectedParticipant.mobile_number}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      WhatsApp Number
                    </label>
                    <p className="text-white">
                      {selectedParticipant.whatsapp_number || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                  <MapPin className="h-5 w-5 mr-2 text-purple-400" />
                  Location
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      State
                    </label>
                    <p className="text-white">{selectedParticipant.state}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      City
                    </label>
                    <p className="text-white">{selectedParticipant.city}</p>
                  </div>
                </div>
              </div>

              {/* Event Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                  <BookOpen className="h-5 w-5 mr-2 text-purple-400" />
                  Event Information
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Selected Events
                    </label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedParticipant.selected_events?.map(
                        (eventId, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-purple-900 text-purple-300 rounded-full text-sm border border-purple-700"
                          >
                            {competitionCategories[eventId] || eventId}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  {selectedParticipant.instrument_type && (
                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Instrument Type
                      </label>
                      <p className="text-white">
                        {selectedParticipant.instrument_type}
                      </p>
                    </div>
                  )}
                  {selectedParticipant.band_name && (
                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Band Name
                      </label>
                      <p className="text-white">
                        {selectedParticipant.band_name}
                      </p>
                    </div>
                  )}
                  {selectedParticipant.band_members_count && (
                    <div>
                      <label className="text-sm font-medium text-gray-400">
                        Band Members Count
                      </label>
                      <p className="text-white">
                        {selectedParticipant.band_members_count}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                  <CreditCard className="h-5 w-5 mr-2 text-purple-400" />
                  Payment Information
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400">
                      Transaction ID
                    </label>
                    <p className="text-white font-mono">
                      {selectedParticipant.transaction_id}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-400">
                      Payment Status:
                    </label>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        selectedParticipant.payment_verified
                          ? "bg-green-900 text-green-300 border border-green-700"
                          : "bg-yellow-900 text-yellow-300 border border-yellow-700"
                      }`}
                    >
                      {selectedParticipant.payment_verified
                        ? "Verified"
                        : "Pending Verification"}
                    </span>
                    <button
                      onClick={() =>
                        updatePaymentStatus(
                          selectedParticipant.id,
                          !selectedParticipant.payment_verified
                        )
                      }
                      className={`px-3 py-1 rounded text-sm ${
                        selectedParticipant.payment_verified
                          ? "bg-yellow-600 text-white hover:bg-yellow-700"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {selectedParticipant.payment_verified
                        ? "Mark as Pending"
                        : "Verify Payment"}
                    </button>
                  </div>
                  <div className="flex space-x-4">
                    {selectedParticipant.payment_screenshot_url && (
                      <button
                        onClick={() =>
                          viewFileInNewTab(
                            selectedParticipant.payment_screenshot_url
                          )
                        }
                        className="flex items-center space-x-2 text-blue-400 hover:text-blue-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>View Payment Screenshot</span>
                      </button>
                    )}
                    {selectedParticipant.id_card_url && (
                      <button
                        onClick={() =>
                          viewFileInNewTab(selectedParticipant.id_card_url)
                        }
                        className="flex items-center space-x-2 text-green-400 hover:text-green-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>View ID Card</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Declaration */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">
                  Declaration
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {selectedParticipant.agree_terms ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="text-white">
                      Agreed to Terms & Conditions
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedParticipant.confirm_details ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="text-white">
                      Confirmed Details Accuracy
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header - Fixed at top */}
      <div className="fixed top-0 -left-30 right-0 bg-gray-900 border-b border-gray-700 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center space-x-2 text-gray-400 hover:text-white"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search by name, email, college, mobile, or transaction ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-gray-800 text-white px-4 py-3 rounded-lg hover:bg-gray-700 border border-gray-600"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
            <button
              onClick={refreshData}
              className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700"
              title="Refresh Data"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && activeTab === "participants" && (
          <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-600">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Payment Status
                </label>
                <select
                  value={filters.paymentStatus}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      paymentStatus: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="verified">Verified Only</option>
                  <option value="pending">Pending Only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Event Type
                </label>
                <select
                  value={filters.eventType}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      eventType: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">All Events</option>
                  {Object.entries(competitionCategories).map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-700">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("participants")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "participants"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <Users className="h-5 w-5 inline mr-2" />
              Participants ({filteredParticipants.length})
            </button>
            <button
              onClick={() => setActiveTab("attendance")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "attendance"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <CheckSquare className="h-5 w-5 inline mr-2" />
              Attendance ({attendanceData.length})
            </button>
            <button
              onClick={() => setActiveTab("sponsors")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "sponsors"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <Building className="h-5 w-5 inline mr-2" />
              Sponsors ({filteredSponsors.length})
            </button>
            <button
              onClick={() => setActiveTab("gallery")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "gallery"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <Image className="h-5 w-5 inline mr-2" />
              Gallery
            </button>
            
            <button
              onClick={() => setActiveTab("volunteers")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "volunteers"
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <User className="h-5 w-5 inline mr-2" />
              Volunteers
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="py-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
              <p className="mt-4 text-gray-400">Loading data...</p>
            </div>
          ) : (
            <>
              {/* Participants Tab */}
              {activeTab === "participants" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-white">
                      Registered Participants
                    </h2>
                    <div className="flex space-x-2">
                      <button
                        onClick={refreshData}
                        className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                        title="Refresh Data"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          exportToCSV(filteredParticipants, "participants")
                        }
                        className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        <Download className="h-4 w-4" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {filteredParticipants.length === 0 ? (
                    <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-700">
                      <Users className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">No participants found</p>
                    </div>
                  ) : (
                    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                          <thead className="bg-gray-800">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Participant
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                College & Contact
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Events
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Transaction ID
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                View Payment
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                View ID Card
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Payment Status
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Date
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-gray-900 divide-y divide-gray-700">
                            {filteredParticipants.map((participant) => (
                              <tr
                                key={participant.id}
                                className="hover:bg-gray-800"
                              >
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-white">
                                    {participant.full_name}
                                  </div>
                                  <div className="text-sm text-gray-400">
                                    Age: {participant.age} •{" "}
                                    {participant.department}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    {participant.year_of_study}
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-sm text-white">
                                    <div className="font-medium">
                                      {participant.college_name}
                                    </div>
                                    <div className="flex items-center space-x-1 mt-1">
                                      <Mail className="h-3 w-3 text-gray-400" />
                                      <span className="text-xs text-gray-400">
                                        {participant.college_email}
                                      </span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Phone className="h-3 w-3 text-gray-400" />
                                      <span className="text-xs text-gray-400">
                                        {participant.mobile_number}
                                      </span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-sm text-white">
                                    <div className="flex flex-wrap gap-1">
                                      {participant.selected_events
                                        ?.slice(0, 2)
                                        .map((eventId, index) => (
                                          <span
                                            key={index}
                                            className="px-2 py-1 bg-purple-900 text-purple-300 rounded text-xs border border-purple-700"
                                          >
                                            {competitionCategories[
                                              eventId
                                            ]?.split(" ")[0] || eventId}
                                          </span>
                                        ))}
                                      {participant.selected_events?.length >
                                        2 && (
                                        <span className="px-2 py-1 bg-gray-800 text-gray-400 rounded text-xs border border-gray-600">
                                          +
                                          {participant.selected_events.length -
                                            2}{" "}
                                          more
                                        </span>
                                      )}
                                    </div>
                                    {participant.instrument_type &&
                                      participant.instrument_type !== "NO" && (
                                        <div className="text-xs text-gray-400 mt-1">
                                          Instrument:{" "}
                                          {participant.instrument_type}
                                        </div>
                                      )}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-mono text-white">
                                    {participant.transaction_id}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {participant.payment_screenshot_url ? (
                                    <button
                                      onClick={() =>
                                        viewFileInNewTab(
                                          participant.payment_screenshot_url
                                        )
                                      }
                                      className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 text-xs"
                                      title="View Payment Screenshot"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                      <span>View</span>
                                    </button>
                                  ) : (
                                    <span className="text-gray-500 text-xs">
                                      No file
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {participant.id_card_url ? (
                                    <button
                                      onClick={() =>
                                        viewFileInNewTab(
                                          participant.id_card_url
                                        )
                                      }
                                      className="flex items-center space-x-1 text-green-400 hover:text-green-300 text-xs"
                                      title="View ID Card"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                      <span>View</span>
                                    </button>
                                  ) : (
                                    <span className="text-gray-500 text-xs">
                                      No file
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span
                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                                      participant.payment_verified
                                        ? "bg-green-900 text-green-300 border-green-700"
                                        : "bg-yellow-900 text-yellow-300 border-yellow-700"
                                    }`}
                                  >
                                    {participant.payment_verified
                                      ? "Verified"
                                      : "Pending"}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>
                                      {new Date(
                                        participant.created_at
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                  <button
                                    onClick={() =>
                                      viewParticipantDetails(participant)
                                    }
                                    className="text-blue-400 hover:text-blue-300"
                                    title="View Details"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      deleteParticipant(participant.id)
                                    }
                                    className="text-red-400 hover:text-red-300"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Attendance Tab */}
              {activeTab === "attendance" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        Attendance Records
                      </h2>
                      <p className="text-gray-400">
                        Total marked: {attendanceStats.totalMarked} • 
                        Search: {attendanceStats.byMethod.search} • 
                        QR Scan: {attendanceStats.byMethod.qr_scan}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={fetchAttendance}
                        className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                        title="Refresh Attendance"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                      <button
                        onClick={exportAttendanceCSV}
                        className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        <Download className="h-4 w-4" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Attendance Statistics */}
                  {Object.keys(attendanceStats.byVolunteer).length > 0 && (
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                        <h3 className="font-semibold text-white mb-3 flex items-center">
                          <BarChart3 className="h-4 w-4 mr-2 text-purple-400" />
                          By Volunteer
                        </h3>
                        <div className="space-y-2">
                          {Object.entries(attendanceStats.byVolunteer).map(([name, count]) => (
                            <div key={name} className="flex justify-between items-center">
                              <span className="text-gray-300">{name}</span>
                              <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">
                                {count}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                        <h3 className="font-semibold text-white mb-3 flex items-center">
                          <BarChart3 className="h-4 w-4 mr-2 text-blue-400" />
                          By Method
                        </h3>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">Search</span>
                            <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">
                              {attendanceStats.byMethod.search}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300">QR Scan</span>
                            <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">
                              {attendanceStats.byMethod.qr_scan}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {attendanceData.length === 0 ? (
                    <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-700">
                      <CheckSquare className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">No attendance records found</p>
                      <button
                        onClick={fetchAttendance}
                        className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                      >
                        Refresh Data
                      </button>
                    </div>
                  ) : (
                    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                          <thead className="bg-gray-800">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Participant
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                College & Contact
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Events
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Marked By
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Method
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Time
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-gray-900 divide-y divide-gray-700">
                            {attendanceData.map((record) => (
                              <tr key={record.id} className="hover:bg-gray-800">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-white">
                                    {record.participants?.full_name || 'N/A'}
                                  </div>
                                  <div className="text-sm text-gray-400">
                                    Transaction: {record.participants?.transaction_id || 'N/A'}
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-sm text-white">
                                    <div className="font-medium">{record.participants?.college_name || 'N/A'}</div>
                                    <div className="text-xs text-gray-400">
                                      {record.participants?.department || 'N/A'}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                      {record.participants?.mobile_number || 'N/A'}
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-wrap gap-1">
                                    {record.participants?.selected_events?.map((eventId, index) => (
                                      <span key={index} className="px-2 py-1 bg-purple-900 text-purple-300 rounded text-xs border border-purple-700">
                                        {competitionCategories[eventId]?.split(' ')[0] || eventId}
                                      </span>
                                    )) || 'N/A'}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-white">
                                    {record.volunteers?.name || 'Unknown'}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                                    record.marked_via === 'qr_scan'
                                      ? 'bg-green-900 text-green-300 border-green-700'
                                      : 'bg-blue-900 text-blue-300 border-blue-700'
                                  }`}>
                                    {record.marked_via === 'qr_scan' ? 'QR Scan' : 'Search'}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>
                                      {new Date(record.marked_at).toLocaleString()}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <button
                                    onClick={() => deleteAttendanceRecord(record.id)}
                                    className="text-red-400 hover:text-red-300"
                                    title="Delete Record"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sponsors Tab */}
              {activeTab === "sponsors" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-white">
                      Sponsorship Inquiries
                    </h2>
                    <div className="flex space-x-2">
                      <button
                        onClick={refreshData}
                        className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                        title="Refresh Data"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          exportToCSV(filteredSponsors, "sponsors")
                        }
                        className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        <Download className="h-4 w-4" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {filteredSponsors.length === 0 ? (
                    <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-700">
                      <Building className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">
                        No sponsorship inquiries found
                      </p>
                    </div>
                  ) : (
                    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                          <thead className="bg-gray-800">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Company
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Contact
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Sponsorship Type
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Message
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Date
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-gray-900 divide-y divide-gray-700">
                            {filteredSponsors.map((sponsor) => (
                              <tr
                                key={sponsor.id}
                                className="hover:bg-gray-800"
                              >
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-white">
                                    {sponsor.company_name}
                                  </div>
                                  <div className="text-sm text-gray-400">
                                    {sponsor.contact_person}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-white">
                                    <div className="flex items-center space-x-1">
                                      <Mail className="h-4 w-4 text-gray-400" />
                                      <span>{sponsor.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Phone className="h-4 w-4 text-gray-400" />
                                      <span>{sponsor.phone}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span
                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                                      sponsor.sponsorship_type ===
                                      "Title Sponsor"
                                        ? "bg-purple-900 text-purple-300 border-purple-700"
                                        : sponsor.sponsorship_type ===
                                          "Co-Sponsor"
                                        ? "bg-blue-900 text-blue-300 border-blue-700"
                                        : "bg-green-900 text-green-300 border-green-700"
                                    }`}
                                  >
                                    {sponsor.sponsorship_type}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-sm text-white max-w-xs truncate">
                                    {sponsor.message || "No message"}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>
                                      {new Date(
                                        sponsor.created_at
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <button
                                    onClick={() => deleteSponsor(sponsor.id)}
                                    className="text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Gallery Tab */}
              {activeTab === "gallery" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-white">
                      Image Gallery Submissions
                    </h2>
                    <button
                      onClick={refreshData}
                      className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                      title="Refresh Data"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span>Refresh</span>
                    </button>
                  </div>
                  <div className="bg-gray-900 rounded-lg border border-gray-700 p-6">
                    <AdminApproval />
                  </div>
                </div>
              )}

              {activeTab === "volunteers" && (
                <VolunteersManagement
                  refreshData={refreshData}
                  exportToCSV={exportToCSV}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}