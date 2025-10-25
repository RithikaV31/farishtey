// import React, { useEffect, useState, useRef } from "react";
// import Header from "../components/Header";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";

// const API_BASE_URL = "http://62.72.59.3:5056";

// // Updated status styles based on your color preferences
// const STATUS_STYLES = {
//   pending: { bg: "bg-amber-400", text: "text-gray-900" },
//   approved: { bg: "bg-emerald-500", text: "text-white" },
//   rejected: { bg: "bg-rose-500", text: "text-white" },
// };

// const rowVariants = {
//   closed: { opacity: 1, scale: 1, height: "auto", transition: { duration: 0.3 } },
//   open: {
//     opacity: 1,
//     scale: 1.01,
//     height: "auto",
//     transition: { duration: 0.35 },
//     boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//   },
// };

// const AdminApprovalDashboard = () => {
//   const [requests, setRequests] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [selectedValues, setSelectedValues] = useState({});
//   const [trainersList, setTrainersList] = useState([]);
//   const [institutesList, setInstitutesList] = useState([]);
//   const [showAddTrainerModal, setShowAddTrainerModal] = useState(false);
//   const [showAddInstituteModal, setShowAddInstituteModal] = useState(false);
//   const [expandedRow, setExpandedRow] = useState(null);

//   const [newTrainerData, setNewTrainerData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     training_institute: "",
//     designation: "",
//   });

//   const [newInstituteData, setNewInstituteData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//   });

//   const tableRef = useRef(null);

//   const fetchSessions = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/sessions`);
//       setRequests((response.data || []).reverse());
//       setError("");
//     } catch (err) {
//       setError("Failed to fetch sessions.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchTrainers = async () => {
//     try {
//       const res = await axios.get(`${API_BASE_URL}/trainers`);
//       setTrainersList(
//         (res.data || [])
//           .filter((t) => ["approved", "active"].includes(t.status))
//           .map((t) => t.name)
//       );
//     } catch (e) {
//       console.error("Fetching trainers error:", e);
//     }
//   };

//   const fetchInstitutes = async () => {
//     try {
//       const res = await axios.get(`${API_BASE_URL}/institutes`);
//       setInstitutesList(
//         (res.data || [])
//           .filter((i) => ["approved", "active"].includes(i.status))
//           .map((i) => i.name)
//       );
//     } catch (e) {
//       console.error("Fetching institutes error:", e);
//     }
//   };

//   useEffect(() => {
//     fetchTrainers();
//     fetchInstitutes();
//     fetchSessions();
//   }, []);

//   const updateSession = async (session_id, field, value) => {
//     if (!session_id) return;
//     try {
//       await axios.put(`${API_BASE_URL}/session/${session_id}`, { [field]: value });
//       setRequests((prev) =>
//         prev.map((r) => (r.session_id === session_id ? { ...r, [field]: value } : r))
//       );
//     } catch (err) {
//       console.error("Error updating session:", err);
//     }
//   };

//   const approveSession = async (session_id, training_institute, trainer) => {
//     if (!session_id || !training_institute || !trainer) {
//       alert("Please select both a training institute and a trainer.");
//       return;
//     }
//     try {
//       await axios.post(`${API_BASE_URL}/approve-session`, {
//         session_id,
//         training_institute,
//         trainer,
//         allotment_status: "approved",
//       });
//       alert("Session approved successfully!");
//       await fetchSessions();
//     } catch (err) {
//       console.error("Error approving session:", err);
//     }
//   };

//   const rejectSession = async (session_id) => {
//     if (!session_id) return;
//     try {
//       await updateSession(session_id, "allotment_status", "rejected");
//       await fetchSessions();
//     } catch (err) {
//       console.error("Error rejecting session:", err);
//     }
//   };

//   const handleTrainerInputChange = (e) =>
//     setNewTrainerData((p) => ({ ...p, [e.target.name]: e.target.value }));

//   const handleInstituteInputChange = (e) =>
//     setNewInstituteData((p) => ({ ...p, [e.target.name]: e.target.value }));

//   const handleAddTrainer = async () => {
//     if (!newTrainerData.name.trim() || !newTrainerData.email.trim()) {
//       alert("Please fill in at least name and email");
//       return;
//     }
//     try {
//       await axios.post(`${API_BASE_URL}/add-trainer`, newTrainerData);
//       alert("Trainer added and sent for approval.");
//       setShowAddTrainerModal(false);
//       setNewTrainerData({
//         name: "",
//         email: "",
//         phone: "",
//         training_institute: "",
//         designation: "",
//       });
//       await fetchTrainers();
//     } catch (err) {
//       console.error("Error adding trainer:", err);
//     }
//   };

//   const handleAddInstitute = async () => {
//     if (!newInstituteData.name.trim() || !newInstituteData.email.trim()) {
//       alert("Please fill in at least name and email");
//       return;
//     }
//     try {
//       await axios.post(`${API_BASE_URL}/add-institute`, newInstituteData);
//       alert("Institute added and sent for approval.");
//       setShowAddInstituteModal(false);
//       setNewInstituteData({
//         name: "",
//         email: "",
//         phone: "",
//         address: "",
//         city: "",
//         state: "",
//       });
//       await fetchInstitutes();
//     } catch (err) {
//       console.error("Error adding institute:", err);
//     }
//   };

//   const toggleRow = (session_id) => {
//     setExpandedRow(expandedRow === session_id ? null : session_id);
//     setTimeout(() => {
//       const element = document.getElementById(`row-detail-${session_id}`);
//       if (element) element.scrollIntoView({ behavior: "smooth", block: "center" });
//     }, 360);
//   };

//   const SkeletonRow = () => (
//     <tr className="animate-pulse bg-blue-50">
//       {Array(5)
//         .fill(0)
//         .map((_, i) => (
//           <td key={i} className="p-4">
//             <div className="bg-blue-100 rounded h-6 w-full"></div>
//           </td>
//         ))}
//     </tr>
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
//       <Header />
//       <motion.div
//         className="max-w-7xl mx-auto px-6 py-10"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         ref={tableRef}
//       >
//         <motion.h1
//           className="text-4xl font-extrabold mb-12 text-center tracking-tight"
//           style={{ color: "#153e75" }}
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           Admin Approval Dashboard
//         </motion.h1>

//         <div className="rounded-lg shadow-lg overflow-hidden border border-blue-200">
//           <table className="min-w-full divide-y divide-blue-200">
//             <thead className="bg-blue-100">
//               <tr>
//                 {["Venue", "Institute", "Trainer", "Status", "Actions"].map((hdr, idx) => (
//                   <th
//                     key={hdr}
//                     className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide ${
//                       idx === 4 ? "text-center" : "text-gray-700"
//                     }`}
//                   >
//                     {hdr}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <>
//                   <SkeletonRow />
//                   <SkeletonRow />
//                   <SkeletonRow />
//                   <SkeletonRow />
//                 </>
//               ) : error ? (
//                 <tr>
//                   <td colSpan={5} className="text-center p-8 text-rose-600 font-semibold">
//                     {error}
//                   </td>
//                 </tr>
//               ) : requests.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="text-center p-10 text-gray-600 font-semibold">
//                     No training requests yet.
//                   </td>
//                 </tr>
//               ) : (
//                 requests.map((req, i) => {
//                   const isExpanded = expandedRow === req.session_id;
//                   const statusStyle = req.allotment_status
//                     ? STATUS_STYLES[req.allotment_status.toLowerCase()] || STATUS_STYLES.pending
//                     : STATUS_STYLES.pending;

//                   return (
//                     <React.Fragment key={req.session_id}>
//                       <motion.tr
//                         layout
//                         variants={rowVariants}
//                         initial="closed"
//                         animate={isExpanded ? "open" : "closed"}
//                         whileHover={{ scale: 1.01, boxShadow: "0 6px 20px rgba(0,0,0,0.05)" }}
//                         className="cursor-pointer select-none bg-blue-50 border-b border-gray-100"
//                       >
//                         <td className="px-6 py-4 font-medium">{req.venue || "-"}</td>
//                         <td className="px-6 py-4">
//                           <select
//                             value={
//                               selectedValues[req.session_id]?.training_institute ||
//                               req.training_institute ||
//                               ""
//                             }
//                             onChange={(e) => {
//                               if (e.target.value === "__add_institute__") {
//                                 setShowAddInstituteModal(true);
//                                 return;
//                               }
//                               setSelectedValues((prev) => ({
//                                 ...prev,
//                                 [req.session_id]: {
//                                   ...prev[req.session_id],
//                                   training_institute: e.target.value,
//                                 },
//                               }));
//                             }}
//                             className="w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-[#153e75] outline-none"
//                             onClick={(e) => e.stopPropagation()}
//                           >
//                             <option value="">Select</option>
//                             {institutesList.map((inst, idx) => (
//                               <option key={idx} value={inst}>
//                                 {inst}
//                               </option>
//                             ))}
//                             <option value="__add_institute__">➕ Add New Institute...</option>
//                           </select>
//                         </td>
//                         <td className="px-6 py-4">
//                           <select
//                             value={
//                               selectedValues[req.session_id]?.trainer || req.trainer || ""
//                             }
//                             onChange={(e) => {
//                               if (e.target.value === "__add_trainer__") {
//                                 setShowAddTrainerModal(true);
//                                 return;
//                               }
//                               setSelectedValues((prev) => ({
//                                 ...prev,
//                                 [req.session_id]: {
//                                   ...prev[req.session_id],
//                                   trainer: e.target.value,
//                                 },
//                               }));
//                             }}
//                             className="w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-[#153e75] outline-none"
//                             onClick={(e) => e.stopPropagation()}
//                           >
//                             <option value="">Select</option>
//                             {trainersList.map((trainer, idx) => (
//                               <option key={idx} value={trainer}>
//                                 {trainer}
//                               </option>
//                             ))}
//                             <option value="__add_trainer__">➕ Add New Trainer...</option>
//                           </select>
//                         </td>
//                         <td className="px-6 py-4">
//                           <motion.span
//                             animate={{
//                               scale: [1, 1.05, 1],
//                             }}
//                             transition={{ repeat: Infinity, duration: 3 }}
//                             className={`inline-block px-4 py-1 rounded-full font-semibold text-sm ${statusStyle.bg} ${statusStyle.text}`}
//                           >
//                             {req.allotment_status
//                               ? req.allotment_status.charAt(0).toUpperCase() +
//                                 req.allotment_status.slice(1)
//                               : "Pending"}
//                           </motion.span>
//                         </td>
//                         <td
//                           className="px-6 py-4 text-center"
//                           onClick={(e) => e.stopPropagation()}
//                         >
//                           <motion.button
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             onClick={() => toggleRow(req.session_id)}
//                             className="px-5 py-2 rounded-md font-semibold text-white bg-gray-500 hover:bg-gray-600 transition-colors"
//                           >
//                             View Details
//                           </motion.button>
//                         </td>
//                       </motion.tr>

//                       <AnimatePresence>
//                         {isExpanded && (
//                           <motion.tr
//                             id={`row-detail-${req.session_id}`}
//                             initial={{ opacity: 0, height: 0 }}
//                             animate={{ opacity: 1, height: "auto" }}
//                             exit={{ opacity: 0, height: 0 }}
//                             transition={{ duration: 0.35 }}
//                             className="bg-blue-100 border-b border-gray-200"
//                           >
//                             <td colSpan={5} className="px-8 py-6 text-gray-700 text-sm select-text">
//                               <div className="flex justify-between items-center mb-4">
//                                 <h4 className="text-lg font-bold text-gray-900">Session Details</h4>
//                                 <button
//                                   onClick={() => toggleRow(req.session_id)}
//                                   className="text-gray-500 hover:text-gray-700 font-semibold"
//                                 >
//                                   Hide Details
//                                 </button>
//                               </div>
//                               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
//                                 <div className="p-4 bg-white rounded-md shadow-sm">
//                                   <strong>Requested Date:</strong> {req.requested_date ?? "Not specified"}
//                                 </div>
//                                 <div className="p-4 bg-white rounded-md shadow-sm">
//                                   <strong>Number of Participants:</strong> {req.no_of_participants ?? "N/A"}
//                                 </div>
//                                 <div className="p-4 bg-white rounded-md shadow-sm">
//                                   <strong>Time:</strong> {req.time ?? "N/A"}
//                                 </div>
//                                 <div className="p-4 bg-white rounded-md shadow-sm">
//                                   <strong>Additional Info:</strong> {req.venue_additional_info ?? "N/A"}
//                                 </div>
//                               </div>

//                               <motion.div
//                                 initial={{ opacity: 0, y: 10 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: 0.2, duration: 0.4 }}
//                                 className="mt-6 pt-4 border-t border-gray-200 flex justify-end gap-3"
//                               >
//                                 <motion.button
//                                   whileHover={{ scale: 1.05 }}
//                                   whileTap={{ scale: 0.95 }}
//                                   disabled={
//                                     (!selectedValues[req.session_id]?.training_institute &&
//                                       !req.training_institute) ||
//                                     (!selectedValues[req.session_id]?.trainer && !req.trainer) ||
//                                     req.allotment_status === "approved"
//                                   }
//                                   onClick={() =>
//                                     approveSession(
//                                       req.session_id,
//                                       selectedValues[req.session_id]?.training_institute || req.training_institute,
//                                       selectedValues[req.session_id]?.trainer || req.trainer
//                                     )
//                                   }
//                                   className={`px-5 py-2 rounded-md font-semibold text-white transition-colors disabled:opacity-50 disabled:pointer-events-none ${
//                                     req.allotment_status === "approved"
//                                       ? "bg-gray-400 cursor-default"
//                                       : "bg-[#153e75] hover:bg-[#1e4a99]"
//                                   }`}
//                                 >
//                                   Allot
//                                 </motion.button>
//                                 <motion.button
//                                   whileHover={{ scale: 1.05 }}
//                                   whileTap={{ scale: 0.95 }}
//                                   disabled={req.allotment_status === "rejected"}
//                                   onClick={() => rejectSession(req.session_id)}
//                                   className={`px-5 py-2 rounded-md font-semibold text-white transition-colors disabled:opacity-50 disabled:pointer-events-none ${
//                                     req.allotment_status === "rejected"
//                                       ? "bg-gray-400 cursor-default"
//                                       : "bg-[#d35400] hover:bg-[#e56800]"
//                                   }`}
//                                 >
//                                   Reject
//                                 </motion.button>
//                               </motion.div>
//                             </td>
//                           </motion.tr>
//                         )}
//                       </AnimatePresence>
//                     </React.Fragment>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </motion.div>

//       {/* Modals */}
//       <AnimatePresence>
//         {showAddTrainerModal && (
//           <Modal
//             title="Add New Trainer"
//             onClose={() => setShowAddTrainerModal(false)}
//             data={newTrainerData}
//             onChange={handleTrainerInputChange}
//             onSave={handleAddTrainer}
//             fields={["name", "email", "phone", "training_institute", "designation"]}
//           />
//         )}
//         {showAddInstituteModal && (
//           <Modal
//             title="Add New Institute"
//             onClose={() => setShowAddInstituteModal(false)}
//             data={newInstituteData}
//             onChange={handleInstituteInputChange}
//             onSave={handleAddInstitute}
//             fields={["name", "email", "phone", "address", "city", "state"]}
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// const Modal = ({ title, onClose, data, onChange, onSave, fields }) => (
//   <motion.div
//     initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     exit={{ opacity: 0 }}
//     transition={{ duration: 0.3 }}
//     className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30 backdrop-blur-sm"
//     onClick={onClose}
//   >
//     <motion.div
//       initial={{ y: 50, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       exit={{ y: 40, opacity: 0 }}
//       transition={{ duration: 0.4 }}
//       className="bg-white rounded-lg shadow-xl p-8 w-96 max-w-full"
//       onClick={(e) => e.stopPropagation()}
//     >
//       <h2 className="text-2xl font-bold mb-6 text-gray-900 select-none">{title}</h2>
//       {fields.map((field) => (
//         <input
//           key={field}
//           name={field}
//           value={data[field]}
//           onChange={onChange}
//           placeholder={field.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
//           className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-[#153e75] transition"
//         />
//       ))}
//       <div className="flex justify-end gap-4">
//         <button
//           onClick={onClose}
//           className="px-5 py-2 rounded-md bg-gray-200 font-semibold hover:bg-gray-300 transition"
//           type="button"
//         >
//           Cancel
//         </button>
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={onSave}
//           className="px-5 py-2 rounded-md bg-[#153e75] text-white font-semibold hover:bg-[#1e4a99] transition"
//           type="button"
//         >
//           Save
//         </motion.button>
//       </div>
//     </motion.div>
//   </motion.div>
// );

// export default AdminApprovalDashboard;



import React, { useEffect, useState, useRef } from "react";
import Header from "../components/Header";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
// Import icons for the new modal design
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaMapMarkerAlt } from "react-icons/fa";

const API_BASE_URL = "http://62.72.59.3:5056";

// Updated status styles based on your color preferences
const STATUS_STYLES = {
  pending: { bg: "bg-amber-400", text: "text-gray-900" },
  approved: { bg: "bg-emerald-500", text: "text-white" },
  rejected: { bg: "bg-rose-500", text: "text-white" },
};

const rowVariants = {
  closed: { opacity: 1, scale: 1, height: "auto", transition: { duration: 0.3 } },
  open: {
    opacity: 1,
    scale: 1,
    height: "auto",
    transition: { duration: 0.35 },
  },
};

const AdminApprovalDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedValues, setSelectedValues] = useState({});
  const [trainersList, setTrainersList] = useState([]);
  const [institutesList, setInstitutesList] = useState([]);
  const [showAddTrainerModal, setShowAddTrainerModal] = useState(false);
  const [showAddInstituteModal, setShowAddInstituteModal] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);

  const [newTrainerData, setNewTrainerData] = useState({
    name: "",
    email: "",
    phone: "",
    training_institute: "",
    designation: "",
  });

  const [newInstituteData, setNewInstituteData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  const tableRef = useRef(null);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/sessions`);
      setRequests((response.data || []).reverse());
      setError("");
    } catch (err) {
      setError("Failed to fetch sessions.");
    } finally {
      setLoading(false);
    }
  };

  const fetchTrainers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/trainers`);
      setTrainersList(
        (res.data || [])
          .filter((t) => ["approved", "active"].includes(t.status))
          .map((t) => t.name)
      );
    } catch (e) {
      console.error("Fetching trainers error:", e);
    }
  };

  const fetchInstitutes = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/institutes`);
      setInstitutesList(
        (res.data || [])
          .filter((i) => ["approved", "active"].includes(i.status))
          .map((i) => i.name)
      );
    } catch (e) {
      console.error("Fetching institutes error:", e);
    }
  };

  useEffect(() => {
    fetchTrainers();
    fetchInstitutes();
    fetchSessions();
  }, []);

  const updateSession = async (session_id, field, value) => {
    if (!session_id) return;
    try {
      await axios.put(`${API_BASE_URL}/session/${session_id}`, { [field]: value });
      setRequests((prev) =>
        prev.map((r) => (r.session_id === session_id ? { ...r, [field]: value } : r))
      );
    } catch (err) {
      console.error("Error updating session:", err);
    }
  };

  const approveSession = async (session_id, training_institute, trainer) => {
    if (!session_id || !training_institute || !trainer) {
      alert("Please select both a training institute and a trainer.");
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/approve-session`, {
        session_id,
        training_institute,
        trainer,
        allotment_status: "approved",
      });
      alert("Session approved successfully!");
      await fetchSessions();
    } catch (err) {
      console.error("Error approving session:", err);
    }
  };

  const rejectSession = async (session_id) => {
    if (!session_id) return;
    try {
      await updateSession(session_id, "allotment_status", "rejected");
      await fetchSessions();
    } catch (err) {
      console.error("Error rejecting session:", err);
    }
  };

  const handleTrainerInputChange = (e) =>
    setNewTrainerData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleInstituteInputChange = (e) =>
    setNewInstituteData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleAddTrainer = async () => {
    if (!newTrainerData.name.trim() || !newTrainerData.email.trim()) {
      alert("Please fill in at least name and email");
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/add-trainer`, newTrainerData);
      alert("Trainer added and sent for approval.");
      setShowAddTrainerModal(false);
      setNewTrainerData({
        name: "",
        email: "",
        phone: "",
        training_institute: "",
        designation: "",
      });
      await fetchTrainers();
    } catch (err) {
      console.error("Error adding trainer:", err);
    }
  };

  const handleAddInstitute = async () => {
    if (!newInstituteData.name.trim() || !newInstituteData.email.trim()) {
      alert("Please fill in at least name and email");
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/add-institute`, newInstituteData);
      alert("Institute added and sent for approval.");
      setShowAddInstituteModal(false);
      setNewInstituteData({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
      });
      await fetchInstitutes();
    } catch (err) {
      console.error("Error adding institute:", err);
    }
  };

  const toggleRow = (session_id) => {
    setExpandedRow(expandedRow === session_id ? null : session_id);
    setTimeout(() => {
      const element = document.getElementById(`row-detail-${session_id}`);
      if (element) element.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 360);
  };

  const SkeletonRow = () => (
    <tr className="animate-pulse bg-gray-50">
      {Array(5)
        .fill(0)
        .map((_, i) => (
          <td key={i} className="p-4">
            <div className="bg-gray-200 rounded h-6 w-full"></div>
          </td>
        ))}
    </tr>
  );

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <Header />
      <motion.div
        className="max-w-7xl mx-auto px-6 py-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        ref={tableRef}
      >
        <motion.h1
          className="text-4xl font-extrabold mb-12 text-center tracking-tight"
          style={{ color: "#153e75" }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          Admin Approval Dashboard
        </motion.h1>

        <div className="rounded-lg shadow-lg overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["Venue", "Institute", "Trainer", "Status", "Actions"].map((hdr, idx) => (
                  <th
                    key={hdr}
                    className={`px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide ${
                      idx === 4 ? "text-center" : "text-gray-700"
                    }`}
                  >
                    {hdr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <>
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </>
              ) : error ? (
                <tr>
                  <td colSpan={5} className="text-center p-8 text-rose-600 font-semibold">
                    {error}
                  </td>
                </tr>
              ) : requests.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center p-10 text-gray-600 font-semibold">
                    No training requests yet.
                  </td>
                </tr>
              ) : (
                requests.map((req, i) => {
                  const isExpanded = expandedRow === req.session_id;
                  const statusStyle = req.allotment_status
                    ? STATUS_STYLES[req.allotment_status.toLowerCase()] || STATUS_STYLES.pending
                    : STATUS_STYLES.pending;

                  return (
                    <React.Fragment key={req.session_id}>
                      <motion.tr
                        layout
                        variants={rowVariants}
                        initial="closed"
                        animate={isExpanded ? "open" : "closed"}
                        whileHover={{ backgroundColor: "rgb(243 244 246)" }}
                        className={`cursor-pointer select-none transition-colors border-b border-gray-200 ${
                          i % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="px-6 py-4 font-medium">{req.venue || "-"}</td>
                        <td className="px-6 py-4">
                          <select
                            value={
                              selectedValues[req.session_id]?.training_institute ||
                              req.training_institute ||
                              ""
                            }
                            onChange={(e) => {
                              if (e.target.value === "__add_institute__") {
                                setShowAddInstituteModal(true);
                                return;
                              }
                              setSelectedValues((prev) => ({
                                ...prev,
                                [req.session_id]: {
                                  ...prev[req.session_id],
                                  training_institute: e.target.value,
                                },
                              }));
                            }}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-[#153e75] outline-none"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <option value="">Select</option>
                            {institutesList.map((inst, idx) => (
                              <option key={idx} value={inst}>
                                {inst}
                              </option>
                            ))}
                            <option value="__add_institute__">➕ Add New Institute...</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={
                              selectedValues[req.session_id]?.trainer || req.trainer || ""
                            }
                            onChange={(e) => {
                              if (e.target.value === "__add_trainer__") {
                                setShowAddTrainerModal(true);
                                return;
                              }
                              setSelectedValues((prev) => ({
                                ...prev,
                                [req.session_id]: {
                                  ...prev[req.session_id],
                                  trainer: e.target.value,
                                },
                              }));
                            }}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-gray-900 focus:ring-2 focus:ring-[#153e75] outline-none"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <option value="">Select</option>
                            {trainersList.map((trainer, idx) => (
                              <option key={idx} value={trainer}>
                                {trainer}
                              </option>
                            ))}
                            <option value="__add_trainer__">➕ Add New Trainer...</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <motion.span
                            animate={{
                              scale: [1, 1.05, 1],
                            }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className={`inline-block px-4 py-1 rounded-full font-semibold text-sm ${statusStyle.bg} ${statusStyle.text}`}
                          >
                            {req.allotment_status
                              ? req.allotment_status.charAt(0).toUpperCase() +
                                req.allotment_status.slice(1)
                              : "Pending"}
                          </motion.span>
                        </td>
                        <td
                          className="px-6 py-4 text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleRow(req.session_id)}
                            className="px-5 py-2 rounded-md font-semibold text-white bg-gray-500 hover:bg-gray-600 transition-colors"
                          >
                            View Details
                          </motion.button>
                        </td>
                      </motion.tr>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.tr
                            id={`row-detail-${req.session_id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35 }}
                            className="bg-gray-50 border-b border-gray-200"
                          >
                            <td colSpan={5} className="px-8 py-6 text-gray-700 text-sm select-text">
                              <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-gray-900">Session Details</h4>
                                <button
                                  onClick={() => toggleRow(req.session_id)}
                                  className="text-gray-500 hover:text-gray-700 font-semibold"
                                >
                                  Hide Details
                                </button>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
                                <div className="p-4 bg-white rounded-md shadow-sm">
                                  <strong>Requested Date:</strong> {req.requested_date ?? "Not specified"}
                                </div>
                                <div className="p-4 bg-white rounded-md shadow-sm">
                                  <strong>Number of Participants:</strong> {req.no_of_participants ?? "N/A"}
                                </div>
                                <div className="p-4 bg-white rounded-md shadow-sm">
                                  <strong>Time:</strong> {req.time ?? "N/A"}
                                </div>
                                <div className="p-4 bg-white rounded-md shadow-sm">
                                  <strong>Additional Info:</strong> {req.venue_additional_info ?? "N/A"}
                                </div>
                              </div>

                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.4 }}
                                className="mt-6 pt-4 border-t border-gray-200 flex justify-end gap-3"
                              >
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  disabled={
                                    (!selectedValues[req.session_id]?.training_institute &&
                                      !req.training_institute) ||
                                    (!selectedValues[req.session_id]?.trainer && !req.trainer) ||
                                    req.allotment_status === "approved"
                                  }
                                  onClick={() =>
                                    approveSession(
                                      req.session_id,
                                      selectedValues[req.session_id]?.training_institute || req.training_institute,
                                      selectedValues[req.session_id]?.trainer || req.trainer
                                    )
                                  }
                                  className={`px-5 py-2 rounded-md font-semibold text-white transition-colors disabled:opacity-50 disabled:pointer-events-none ${
                                    req.allotment_status === "approved"
                                      ? "bg-gray-400 cursor-default"
                                      : "bg-[#153e75] hover:bg-[#1e4a99]"
                                  }`}
                                >
                                  Allot
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  disabled={req.allotment_status === "rejected"}
                                  onClick={() => rejectSession(req.session_id)}
                                  className={`px-5 py-2 rounded-md font-semibold text-white transition-colors disabled:opacity-50 disabled:pointer-events-none ${
                                    req.allotment_status === "rejected"
                                      ? "bg-gray-400 cursor-default"
                                      : "bg-[#d35400] hover:bg-[#e56800]"
                                  }`}
                                >
                                  Reject
                                </motion.button>
                              </motion.div>
                            </td>
                          </motion.tr>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showAddTrainerModal && (
          <Modal
            title="Add New Trainer"
            onClose={() => setShowAddTrainerModal(false)}
            data={newTrainerData}
            onChange={handleTrainerInputChange}
            type="trainer"
            onSave={handleAddTrainer}
            fields={["name", "email", "phone", "training_institute", "designation"]}
          />
        )}
        {showAddInstituteModal && (
          <Modal
            title="Add New Institute"
            onClose={() => setShowAddInstituteModal(false)}
            data={newInstituteData}
            onChange={handleInstituteInputChange}
            type="institute"
            onSave={handleAddInstitute}
            fields={["name", "email", "phone", "address", "city", "state"]}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Map fields to their corresponding icons
const getIconForField = (field) => {
  switch (field) {
    case "name":
    case "designation":
      return FaUser;
    case "email":
      return FaEnvelope;
    case "phone":
      return FaPhone;
    case "training_institute":
      return FaBuilding;
    case "address":
    case "city":
    case "state":
      return FaMapMarkerAlt;
    default:
      return null;
  }
};

const Modal = ({ title, onClose, data, onChange, onSave, fields }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-lg shadow-xl p-8 w-96 max-w-full"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-900 select-none">{title}</h2>
      {fields.map((field) => {
        const Icon = getIconForField(field);
        return (
          <div key={field} className="relative mb-4">
            {Icon && (
              <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            )}
            <input
              name={field}
              value={data[field]}
              onChange={onChange}
              placeholder={field.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              className={`w-full border border-gray-300 rounded-md px-4 py-3 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#153e75] transition-all duration-300 ${
                Icon ? "pl-10" : "pl-4"
              }`}
            />
          </div>
        );
      })}
      <div className="flex justify-end gap-4 mt-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="px-5 py-2 rounded-md font-semibold text-gray-700 bg-transparent border border-gray-300 hover:bg-gray-100 transition-colors"
          type="button"
        >
          Cancel
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onSave}
          className="px-5 py-2 rounded-md bg-[#153e75] text-white font-semibold hover:bg-[#1e4a99] transition-colors"
          type="button"
        >
          Save
        </motion.button>
      </div>
    </motion.div>
  </motion.div>
);

export default AdminApprovalDashboard;