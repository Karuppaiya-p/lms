import React, { useState, useEffect } from 'react';

const MockTestEditor = () => {
  // State for filters
  const [filters, setFilters] = useState({
    categoryId: '',
    branchId: '',
    subjectId: '',
    syllabusId: '',
    unitId: '',
    count: 10
  });

  // State for questions and test
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [isTestSubmitted, setIsTestSubmitted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);

  // Dummy data for dropdowns
  const categories = [
    { id: 'cat1', name: 'Engineering' },
    { id: 'cat2', name: 'Medical' },
    { id: 'cat3', name: 'Science' }
  ];

  const branches = [
    { id: 'branch1', name: 'Computer Science', categoryId: 'cat1' },
    { id: 'branch2', name: 'Mechanical', categoryId: 'cat1' },
    { id: 'branch3', name: 'Electrical', categoryId: 'cat1' },
    { id: 'branch4', name: 'MBBS', categoryId: 'cat2' }
  ];

  const subjects = [
    { id: 'sub1', name: 'Data Structures', branchId: 'branch1' },
    { id: 'sub2', name: 'Algorithms', branchId: 'branch1' },
    { id: 'sub3', name: 'Thermodynamics', branchId: 'branch2' }
  ];

  const syllabi = [
    { id: 'syl1', name: 'DSA Syllabus', subjectId: 'sub1' },
    { id: 'syl2', name: 'Algorithm Design', subjectId: 'sub2' }
  ];

  const units = [
    { id: 'unit1', name: 'Arrays and Strings', syllabusId: 'syl1' },
    { id: 'unit2', name: 'Linked Lists', syllabusId: 'syl1' },
    { id: 'unit3', name: 'Sorting Algorithms', syllabusId: 'syl2' }
  ];

  // Filtered options based on selections
  const filteredBranches = branches.filter(branch => 
    !filters.categoryId || branch.categoryId === filters.categoryId
  );

  const filteredSubjects = subjects.filter(subject =>
    !filters.branchId || subject.branchId === filters.branchId
  );

  const filteredSyllabi = syllabi.filter(syllabus =>
    !filters.subjectId || syllabus.subjectId === filters.subjectId
  );

  const filteredUnits = units.filter(unit =>
    !filters.syllabusId || unit.syllabusId === filters.syllabusId
  );

  // Dummy questions data
  const dummyQuestions = [
    {
      id: 1,
      text: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      answer: 1,
      difficulty: "medium"
    },
    {
      id: 2,
      text: "Which data structure uses LIFO principle?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      answer: 1,
      difficulty: "easy"
    },
    {
      id: 3,
      text: "What is the full form of HTML?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
      ],
      answer: 0,
      difficulty: "easy"
    },
    {
      id: 4,
      text: "Which algorithm is used for shortest path finding?",
      options: ["Dijkstra", "Bubble Sort", "Quick Sort", "Binary Search"],
      answer: 0,
      difficulty: "hard"
    },
    {
      id: 5,
      text: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Processor Unit",
        "Central Program Unit"
      ],
      answer: 0,
      difficulty: "easy"
    }
  ];

  // Handle filter changes
  const handleFilterChange = (field, value) => {
    setFilters(prev => {
      const newFilters = { ...prev, [field]: value };
      
      // Reset dependent fields when parent field changes
      if (field === 'categoryId') {
        newFilters.branchId = '';
        newFilters.subjectId = '';
        newFilters.syllabusId = '';
        newFilters.unitId = '';
      } else if (field === 'branchId') {
        newFilters.subjectId = '';
        newFilters.syllabusId = '';
        newFilters.unitId = '';
      } else if (field === 'subjectId') {
        newFilters.syllabusId = '';
        newFilters.unitId = '';
      } else if (field === 'syllabusId') {
        newFilters.unitId = '';
      }
      
      return newFilters;
    });
  };

  // Start mock test
  const startMockTest = () => {
    // In real implementation, this would call the API
    // For now, using dummy questions
    const selectedQuestions = dummyQuestions.slice(0, filters.count);
    setQuestions(selectedQuestions);
    setIsTestStarted(true);
    setIsTestSubmitted(false);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setResults(null);
    setTimeRemaining(filters.count * 60); // 1 minute per question
  };

  // Handle answer selection
  const handleAnswerSelect = (questionId, optionIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Navigate to next question
  const goToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  // Navigate to previous question
  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // Submit test
  const submitTest = () => {
    let correct = 0;
    let total = questions.length;
    
    questions.forEach(question => {
      if (userAnswers[question.id] === question.answer) {
        correct++;
      }
    });

    setResults({
      correct,
      total,
      percentage: ((correct / total) * 100).toFixed(2)
    });
    
    setIsTestSubmitted(true);
    setIsTestStarted(false);
  };

  // Timer effect
  useEffect(() => {
    if (isTestStarted && timeRemaining > 0 && !isTestSubmitted) {
      const timer = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && isTestStarted && !isTestSubmitted) {
      submitTest();
    }
  }, [isTestStarted, timeRemaining, isTestSubmitted]);

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Reset to take another test
  const resetTest = () => {
    setIsTestStarted(false);
    setIsTestSubmitted(false);
    setResults(null);
    setUserAnswers({});
    setQuestions([]);
    setCurrentQuestionIndex(0);
  };

  // Get current question
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gray-800 text-white p-6 rounded-t-lg mb-6">
          <h1 className="text-3xl font-bold">Mock Test Editor</h1>
          <p className="text-gray-300 mt-2">Create and take practice tests for your subjects</p>
        </div>

        {!isTestStarted && !results ? (
          /* Test Configuration Panel */
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Configure Your Test</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={filters.categoryId}
                  onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Branch */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Branch
                </label>
                <select
                  value={filters.branchId}
                  onChange={(e) => handleFilterChange('branchId', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!filters.categoryId}
                >
                  <option value="">Select Branch</option>
                  {filteredBranches.map(branch => (
                    <option key={branch.id} value={branch.id}>{branch.name}</option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <select
                  value={filters.subjectId}
                  onChange={(e) => handleFilterChange('subjectId', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!filters.branchId}
                >
                  <option value="">Select Subject</option>
                  {filteredSubjects.map(subject => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              </div>

              {/* Syllabus */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Syllabus
                </label>
                <select
                  value={filters.syllabusId}
                  onChange={(e) => handleFilterChange('syllabusId', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!filters.subjectId}
                >
                  <option value="">Select Syllabus</option>
                  {filteredSyllabi.map(syllabus => (
                    <option key={syllabus.id} value={syllabus.id}>{syllabus.name}</option>
                  ))}
                </select>
              </div>

              {/* Unit */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit
                </label>
                <select
                  value={filters.unitId}
                  onChange={(e) => handleFilterChange('unitId', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!filters.syllabusId}
                >
                  <option value="">Select Unit</option>
                  {filteredUnits.map(unit => (
                    <option key={unit.id} value={unit.id}>{unit.name}</option>
                  ))}
                </select>
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Questions
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={filters.count}
                  onChange={(e) => handleFilterChange('count', parseInt(e.target.value))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={startMockTest}
                className="px-8 py-3 bg-[#04AA6D] text-white rounded-lg hover:bg-green-600 transition-colors font-semibold text-lg"
              >
                Start Mock Test
              </button>
            </div>
          </div>
        ) : isTestStarted && !isTestSubmitted ? (
          /* Test Interface - Single Question View */
          <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Test Header */}
            <div className="flex justify-between items-center mb-6 p-4 bg-gray-50 rounded-lg">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Mock Test in Progress</h2>
                <p className="text-gray-600">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-red-600">
                  {formatTime(timeRemaining)}
                </div>
                <div className="text-sm text-gray-600">Time Remaining</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{currentQuestionIndex + 1}/{questions.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#04AA6D] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Current Question */}
            {currentQuestion && (
              <div className="border border-gray-200 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Question {currentQuestionIndex + 1}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {currentQuestion.difficulty}
                  </span>
                </div>
                
                <p className="text-gray-700 mb-6 text-lg">{currentQuestion.text}</p>
                
                <div className="space-y-3">
                  {currentQuestion.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name={`question-${currentQuestion.id}`}
                        checked={userAnswers[currentQuestion.id] === optionIndex}
                        onChange={() => handleAnswerSelect(currentQuestion.id, optionIndex)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 flex-1">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center">
              <button
                onClick={goToPreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className={`px-6 py-2 rounded-lg font-medium ${
                  currentQuestionIndex === 0 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-gray-600 text-white hover:bg-gray-700 transition-colors'
                }`}
              >
                Previous
              </button>

              <div className="text-sm text-gray-600">
                {Object.keys(userAnswers).length} of {questions.length} answered
              </div>

              {currentQuestionIndex === questions.length - 1 ? (
                <button
                  onClick={submitTest}
                  className="px-6 py-2 bg-[#04AA6D] text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                >
                  Submit Test
                </button>
              ) : (
                <button
                  onClick={goToNextQuestion}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Next
                </button>
              )}
            </div>

            {/* Question Navigation Dots */}
            <div className="flex justify-center mt-6 flex-wrap gap-2">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentQuestionIndex 
                      ? 'bg-blue-600' 
                      : userAnswers[questions[index].id] !== undefined 
                        ? 'bg-green-500' 
                        : 'bg-gray-300'
                  }`}
                  title={`Question ${index + 1}${userAnswers[questions[index].id] !== undefined ? ' (Answered)' : ''}`}
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* Results - Shown after submission */}
        {results && (
          <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Test Results</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{results.correct}</div>
                <div className="text-gray-600">Correct Answers</div>
              </div>
              
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-600">{results.total - results.correct}</div>
                <div className="text-gray-600">Wrong Answers</div>
              </div>
              
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{results.percentage}%</div>
                <div className="text-gray-600">Score</div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-bold mb-4">Question-wise Analysis</h3>
              <div className="space-y-4">
                {questions.map((question, index) => {
                  const userAnswer = userAnswers[question.id];
                  const isCorrect = userAnswer === question.answer;
                  
                  return (
                    <div key={question.id} className={`p-4 rounded-lg border ${
                      isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold">Q{index + 1}: {question.text}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div>Your answer: {userAnswer !== undefined ? question.options[userAnswer] : 'Not answered'}</div>
                        <div className="text-green-600">Correct answer: {question.options[question.answer]}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <button
                onClick={resetTest}
                className="px-6 py-2 bg-[#04AA6D] text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Take Another Test
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MockTestEditor;