// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [branches, setBranches] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState('category');
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const navigate = useNavigate();

  // Fetch Categories
  useEffect(() => {
    const mockCategories = [
      { _id: 1, name: 'Engineering' },
      { _id: 2, name: 'Medical' },
      { _id: 3, name: 'Arts' }
    ];  
    setCategories(mockCategories);
    // Set first category as selected by default
    if (mockCategories.length > 0) {
      setSelectedCategory(mockCategories[0]._id);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const mockBranches = {
        1: [ 
          { _id: 1, name: 'Computer Science' },
          { _id: 2, name: 'Mechanical Engineering' },
          { _id: 3, name: 'Electrical Engineering' }
        ],
        2: [ 
          { _id: 4, name: 'MBBS' },
          { _id: 5, name: 'Dental' }
        ],
        3: [ 
          { _id: 6, name: 'History' },
          { _id: 7, name: 'Literature' }
        ]
      };
      const branchesForCategory = mockBranches[selectedCategory] || [];
      setBranches(branchesForCategory);
      
      // Set first branch as selected by default if branches exist
      if (branchesForCategory.length > 0) {
        setSelectedBranch(branchesForCategory[0]._id);
      } else {
        setSelectedBranch(null);
      }
      setSubjects([]);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedBranch) {
      const mockSubjects = {
        1: [ // Computer Science subjects
          { 
            _id: 1, 
            name: 'Data Structures', 
            description: 'Algorithms and data structures',
            branchId: 1
          },
          { 
            _id: 2, 
            name: 'Database Systems', 
            description: 'SQL and NoSQL databases',
            branchId: 1
          },
          { 
            _id: 3, 
            name: 'Operating Systems', 
            description: 'Process management and scheduling',
            branchId: 1
          }
        ],
        2: [ // Mechanical Engineering subjects
          { 
            _id: 4, 
            name: 'Thermodynamics', 
            description: 'Heat and energy transfer',
            branchId: 2
          },
          { 
            _id: 5, 
            name: 'Fluid Mechanics', 
            description: 'Fluid dynamics and properties',
            branchId: 2
          }
        ],
        3: [ // Electrical Engineering subjects
          { 
            _id: 6, 
            name: 'Circuit Analysis', 
            description: 'Electrical circuits and laws',
            branchId: 3
          }
        ],
        4: [ // MBBS subjects
          { 
            _id: 7, 
            name: 'Anatomy', 
            description: 'Human body structure',
            branchId: 4
          },
          { 
            _id: 8, 
            name: 'Physiology', 
            description: 'Body functions and systems',
            branchId: 4
          }
        ],
        5: [ // Dental subjects
          { 
            _id: 9, 
            name: 'Oral Anatomy', 
            description: 'Structure of oral cavity',
            branchId: 5
          }
        ],
        6: [ // History subjects
          { 
            _id: 10, 
            name: 'Ancient History', 
            description: 'Early civilizations and empires',
            branchId: 6
          }
        ],
        7: [ // Literature subjects
          { 
            _id: 11, 
            name: 'English Literature', 
            description: 'British and American literature',
            branchId: 7
          }
        ]
      };
      const subjectsForBranch = mockSubjects[selectedBranch] || [];
      setSubjects(subjectsForBranch);
    }
  }, [selectedBranch]);

  const handleSubjectClick = (subject) => {
    navigate(`/subjects/${subject.branchId}/${subject._id}`);
  };

  const handleAddItem = (type, data) => {
    console.log(`Adding ${type}:`, data);
    setShowAddModal(false);
    setShowPlusMenu(false);
  };

  const handlePlusClick = () => {
    setShowPlusMenu(!showPlusMenu);
  };

  const handleAddOptionClick = (type) => {
    setModalType(type);
    setShowAddModal(true);
    setShowPlusMenu(false);
  };

  const getCategoryName = (id) => {
    return categories.find(c => c._id === id)?.name || '';
  };

  const getBranchName = (id) => {
    return branches.find(b => b._id === id)?.name || '';
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-white">Learning Management System</h1>
            <div className="text-gray-300">
              {selectedCategory && (
                <span className="mr-4">Category: {getCategoryName(selectedCategory)}</span>
              )}
              {selectedBranch && (
                <span>Branch: {getBranchName(selectedBranch)}</span>
              )}
            </div>
          </div>
          
          {/* Category Tabs */}
          <div className="flex justify-between items-center border-b border-gray-200 w-full">


            <div  className="flex space-x-1 "> 
            {categories.map((c) => (
              <button
                key={c._id}
                onClick={() => setSelectedCategory(c._id)}
                className={`px-6 py-3 rounded-t-lg font-medium transition-all duration-200 ${
                  selectedCategory === c._id
                    ? "bg-[#04AA6D] text-white shadow-lg transform scale-105"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                }`}
              >
                {c.name}
              </button>
            ))}
            </div>

            <div className="text-white p-3 bg-green-600 rounded-xl mb-1" >
             < button onClick={()=>(navigate('/MockTestScreen'))}>Test Your Skills</button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar - Branches */}
        <aside className="w-80 bg-white shadow-xl border-r border-gray-200">
          <div className="p-6 bg-gradient-to-r from-[#04AA6D] to-green-600">
            <h2 className="text-xl font-bold text-white">Branches</h2>
            <p className="text-green-100 text-sm mt-1">
              {branches.length} branch{branches.length !== 1 ? 'es' : ''} available
            </p>
          </div>
          <ul className="divide-y divide-gray-100">
            {branches.map((b) => (
              <li
                key={b._id}
                onClick={() => setSelectedBranch(b._id)}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedBranch === b._id 
                    ? "bg-green-50 border-l-4 border-[#04AA6D]" 
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="p-4">
                  <div className={`font-semibold ${
                    selectedBranch === b._id ? "text-[#04AA6D]" : "text-gray-800"
                  }`}>
                    {b.name}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Subjects Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Subjects</h2>
                <p className="text-gray-600 mt-2">
                  {subjects.length} subject{subjects.length !== 1 ? 's' : ''} available in {getBranchName(selectedBranch)}
                </p>
              </div>
            </div>
          </div>

          {/* Subjects Grid */}
          {subjects.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Subjects Found</h3>
              <p className="text-gray-500 mb-6">
                {selectedBranch 
                  ? `No subjects available for ${getBranchName(selectedBranch)}`
                  : 'Please select a branch to view subjects'
                }
              </p>
              <button 
                onClick={() => handleAddOptionClick('subject')}
                className="px-6 py-3 bg-[#04AA6D] text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                + Add First Subject
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((s) => (
                <div
                  key={s._id}
                  onClick={() => handleSubjectClick(s)}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#04AA6D] to-green-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        {s.name.charAt(0)}
                      </div>
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                        {getBranchName(s.branchId)}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#04AA6D] transition-colors">
                      {s.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {s.description}
                    </p>
                    
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Click to explore →</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Syllabus topics</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {Math.floor(Math.random() * 8) + 3}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Floating Add Button with Hover Menu */}
      <div 
        className="fixed bottom-8 right-8 z-50"
        onMouseEnter={() => setShowPlusMenu(true)}
        onMouseLeave={() => setShowPlusMenu(false)}
      >
        {/* Hover Menu */}
        {showPlusMenu && (
          <div className="absolute bottom-16 right-0 bg-white shadow-2xl rounded-xl p-3 min-w-52 border border-gray-200">
            <div className="px-3 py-2 border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-700">Add New</span>
            </div>
            <button
              onClick={() => handleAddOptionClick('category')}
              className="w-full text-left px-4 py-3 hover:bg-green-50 rounded-lg text-gray-700 flex items-center transition-colors"
            >
              <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mr-3">
                📁
              </span>
              <div>
                <div className="font-medium">Add Category</div>
                <div className="text-xs text-gray-500">Create new category</div>
              </div>
            </button>
            <button
              onClick={() => handleAddOptionClick('branch')}
              className="w-full text-left px-4 py-3 hover:bg-green-50 rounded-lg text-gray-700 flex items-center transition-colors"
            >
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3">
                🏢
              </span>
              <div>
                <div className="font-medium">Add Branch</div>
                <div className="text-xs text-gray-500">Add branch to category</div>
              </div>
            </button>
            <button
              onClick={() => handleAddOptionClick('subject')}
              className="w-full text-left px-4 py-3 hover:bg-green-50 rounded-lg text-gray-700 flex items-center transition-colors"
            >
              <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mr-3">
                📚
              </span>
              <div>
                <div className="font-medium">Add Subject</div>
                <div className="text-xs text-gray-500">Create new subject</div>
              </div>
            </button>
          </div>
        )}
        
        {/* Plus Button */}
        <button
          className="bg-[#04AA6D] text-white rounded-full w-14 h-14 shadow-2xl hover:bg-green-600 flex items-center justify-center text-2xl font-bold transition-all duration-300 transform hover:scale-110"
          onClick={handlePlusClick}
        >
          +
        </button>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <AddModal 
          onClose={() => {
            setShowAddModal(false);
            setShowPlusMenu(false);
          }}
          onAdd={handleAddItem}
          type={modalType}
          categories={categories}
          selectedCategory={selectedCategory}
          selectedBranch={selectedBranch}
          branches={branches}
        />
      )}
    </div>
  );
}

// Add Modal Component
function AddModal({ onClose, onAdd, type, categories, selectedCategory, selectedBranch, branches }) {
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '',
    category: selectedCategory || '',
    branch: selectedBranch || ''
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      category: selectedCategory || '',
      branch: selectedBranch || ''
    }));
  }, [selectedCategory, selectedBranch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(type, formData);
  };

  const getModalTitle = () => {
    switch (type) {
      case 'category': return 'Add New Category';
      case 'branch': return 'Add New Branch';
      case 'subject': return 'Add New Subject';
      default: return 'Add New';
    }
  };

  const getPlaceholder = () => {
    switch (type) {
      case 'category': return 'Category Name (e.g., Engineering, Medical...)';
      case 'branch': return 'Branch Name (e.g., Computer Science, MBBS...)';
      case 'subject': return 'Subject Name (e.g., Data Structures, Anatomy...)';
      default: return 'Name';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'category': return '📁';
      case 'branch': return '🏢';
      case 'subject': return '📚';
      default: return '➕';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#04AA6D] to-green-600 p-6 rounded-t-2xl">
          <div className="flex items-center">
            <span className="text-2xl mr-3">{getIcon()}</span>
            <h3 className="text-xl font-bold text-white">{getModalTitle()}</h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {/* Category dropdown for branch and subject */}
            {(type === 'branch' || type === 'subject') && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Category
                </label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                  required
                >
                  <option value="">Choose a category...</option>
                  {categories.map(category => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div> 
            )}

            {/* Branch dropdown for subject */}
            {type === 'subject' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Branch
                </label>
                <select 
                  value={formData.branch}
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                  required
                >
                  <option value="">Choose a branch...</option>
                  {branches.filter(b => b._id == formData.category).map(branch => (
                    <option key={branch._id} value={branch._id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder={getPlaceholder()}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                placeholder="Enter a brief description..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                rows="3"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button 
                type="button" 
                onClick={onClose}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-3 bg-[#04AA6D] text-white rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center"
              >
                <span className="mr-2">+</span>
                Add {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}