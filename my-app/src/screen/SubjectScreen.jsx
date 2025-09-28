import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import './global.css';
const subjectsData = {
  1: { // Computer Science
    name: "Computer Science",
    subjects: [
      { 
        id: 1, 
        name: "Data Structures", 
        description: "Algorithms and data structures",
        syllabus: [
          { id: 1, name: "Introduction to Data Structures", units: 4 },
          { id: 2, name: "Arrays and Linked Lists", units: 5 },
          { id: 3, name: "Stacks and Queues", units: 4 },
          { id: 4, name: "Trees and Graphs", units: 6 },
          { id: 5, name: "Sorting Algorithms", units: 5 }
        ]
      },
      { 
        id: 2, 
        name: "Operating Systems", 
        description: "OS concepts and management",
        syllabus: [
          { id: 1, name: "OS Introduction", units: 3 },
          { id: 2, name: "Process Management", units: 5 },
          { id: 3, name: "Memory Management", units: 4 },
          { id: 4, name: "File Systems", units: 4 }
        ]
      }
    ]
  },
  2: { // Mechanical Engineering
    name: "Mechanical Engineering",
    subjects: [
      { 
        id: 3, 
        name: "Thermodynamics", 
        description: "Heat and energy transfer",
        syllabus: [
          { id: 1, name: "Basic Concepts", units: 3 },
          { id: 2, name: "First Law of Thermodynamics", units: 4 },
          { id: 3, name: "Second Law of Thermodynamics", units: 5 }
        ]
      }
    ]
  }
};

function SubjectScreen() {
  const { branchId, subjectId } = useParams();
  const navigate = useNavigate();
  const [selectedSyllabus, setSelectedSyllabus] = useState(null);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [showAddSyllabusModal, setShowAddSyllabusModal] = useState(false);
  
  const branchData = subjectsData[branchId];
  const subjects = branchData?.subjects || [];
  const subject = subjects.find(sub => sub.id === parseInt(subjectId));

  // Auto-select first syllabus when subject loads or changes
  useEffect(() => {
    if (subject && subject.syllabus.length > 0) {
      setSelectedSyllabus(subject.syllabus[0]);
    }
  }, [subject]);

  if (!branchData || !subject) {
    return (
      <div className="bg-gray-100 min-h-screen p-6">
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Subject Not Found</h2>
          <Link 
            to="/" 
            className="inline-block px-6 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleAddSyllabus = (syllabusData) => {
    console.log("Adding syllabus:", syllabusData);
    setShowAddSyllabusModal(false);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">{subject.name}</h1>
            <p className="text-gray-300">{branchData.name} • {subject.description}</p>
          </div>
          <Link 
            to="/" 
            className="px-4 py-2 bg-[#04AA6D] rounded hover:bg-green-600"
          >
            ← Dashboard
          </Link>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Sidebar - Syllabus */}
        <aside className="w-64 bg-gray-200 border-r">
          <div className="p-4 bg-gray-700 text-white flex justify-between items-center">
            <h3 className="font-semibold">Syllabus</h3>
            <span className="text-sm bg-[#04AA6D] px-2 py-1 rounded">
              {subject.syllabus.length} topics
            </span>
          </div>
          <ul>
            {subject.syllabus.map((syllabusItem) => (
              <li
                key={syllabusItem.id}
                onClick={() => setSelectedSyllabus(syllabusItem)}
                className={`cursor-pointer p-3 border-b border-gray-300 ${
                  selectedSyllabus?.id === syllabusItem.id 
                    ? "bg-[#04AA6D] text-white" 
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                <div className="font-medium">{syllabusItem.name}</div>
                <div className="text-sm opacity-75">{syllabusItem.units} Units</div>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content - Units Table */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow">
            <div className="p-4 border-b flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedSyllabus ? selectedSyllabus.name : "Select a Syllabus Topic"}
                </h2>
                {selectedSyllabus && (
                  <p className="text-gray-600">{selectedSyllabus.units} Units • {
                    selectedSyllabus.units * 2} hours estimated</p>
                )}
              </div>
            </div>

            {selectedSyllabus ? (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Unit No.
                      </th>
                      <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Topic Name
                      </th>
                      <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Hours
                      </th>
                      {/* <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Status
                      </th> */}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {Array.from({ length: selectedSyllabus.units }, (_, index) => (
                      <tr key={index + 1} className="hover:bg-gray-50" onClick={() => navigate('/units/'+selectedSyllabus.id+'/'+(index+1))}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Unit {index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          Topic {index + 1} of {selectedSyllabus.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          Detailed description of unit {index + 1} covering important concepts.
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {Math.floor(Math.random() * 5) + 2} hrs
                        </td>
                        {/* <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            Math.random() > 0.5 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {Math.random() > 0.5 ? 'Completed' : 'Pending'}
                          </span>
                        </td> */}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>Please select a syllabus topic from the sidebar to view its units.</p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <h4 className="font-semibold text-gray-800">Total Units</h4>
              <p className="text-2xl font-bold text-[#04AA6D]">
                {subject.syllabus.reduce((total, item) => total + item.units, 0)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <h4 className="font-semibold text-gray-800">Topics</h4>
              <p className="text-2xl font-bold text-[#04AA6D]">{subject.syllabus.length}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <h4 className="font-semibold text-gray-800">Test Quiz </h4>
              <p className="text-2xl font-bold text-[#04AA6D]">25%</p>
            </div>
          </div>
        </main>
      </div>

      <div 
        className="fixed bottom-6 right-6"
        onMouseEnter={() => setShowPlusMenu(true)}
        onMouseLeave={() => setShowPlusMenu(false)}
      >
        {/* Hover Menu */}
        {showPlusMenu && (
          <div className="absolute bottom-12 right-0 bg-white shadow-lg rounded-lg p-2 min-w-48 border border-gray-200">
            <button
              onClick={() => setShowAddSyllabusModal(true)}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md text-black flex items-center"
            >
              Add Syllabus Topic
            </button>
            <button
              onClick={() => selectedSyllabus ? navigate(`/RichTextEditor/${selectedSyllabus.id}`) : alert("Please select a syllabus first")}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md text-black flex items-center"
            >
             Add Unit
            </button>
          </div>
        )}
        
        {/* Plus Button */}
        <button
          className="bg-[#04AA6D] text-white rounded-full w-12 h-12 shadow-lg hover:bg-green-600 flex items-center justify-center text-2xl font-bold"
        >
          +
        </button>
      </div>

      {/* Add Syllabus Modal */}
      {showAddSyllabusModal && (
        <AddSyllabusModal 
          onClose={() => setShowAddSyllabusModal(false)}
          onAdd={handleAddSyllabus}
        />
      )}
    </div>
  );
}

// Add Syllabus Modal Component
function AddSyllabusModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({ 
    name: '', 
    units: 1,
    description: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h3 className="text-lg font-semibold mb-4 text-black">Add New Syllabus Topic</h3>
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Syllabus Topic Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-2 border rounded mb-4 text-black"
            required
          />
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Units
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={formData.units}
              onChange={(e) => setFormData({...formData, units: parseInt(e.target.value)})}
              className="w-full p-2 border rounded text-black"
              required
            />
          </div>

          <textarea
            placeholder="Description (Optional)"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-2 border rounded mb-4 text-black"
            rows="3"
          />

          <div className="flex gap-2 justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600"
            >
              Add Syllabus
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SubjectScreen;