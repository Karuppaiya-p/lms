import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import './global.css';

// Mock data for unit content and questions
const unitContentData = {
    1: { // Syllabus ID 1 - Data Structures
        1: {
            title: "Introduction to Data Structures - Unit 1",
            content: `
        <h1>Introduction to Data Structures</h1>
        <p>Data structures are specialized formats for organizing, processing, retrieving and storing data.</p>
        
        <h2>What are Data Structures?</h2>
        <p>Data structures are fundamental concepts of computer science which help in writing efficient programs.</p>
        
        <h2>Types of Data Structures</h2>
        <ul>
          <li>Primitive Data Structures</li>
          <li>Non-primitive Data Structures</li>
        </ul>
      `
        },
        2: {
            title: "Arrays and Linked Lists - Unit 2",
            content: `
        <h1>Arrays and Linked Lists</h1>
        <p>Arrays and linked lists are fundamental linear data structures.</p>
        
        <h2>Arrays</h2>
        <p>Arrays store elements in contiguous memory locations.</p>
        
        <h2>Linked Lists</h2>
        <p>Linked lists consist of nodes where each node contains data and a reference to the next node.</p>
      `
        },
        3: {
            title: "Stacks and Queues - Unit 3",
            content: `
        <h1>Stacks and Queues</h1>
        <p>Stacks and queues are abstract data types that follow specific ordering principles.</p>
      `
        }
    },
    2: { // Syllabus ID 2 - Operating Systems
        1: {
            title: "OS Introduction - Unit 1",
            content: `
        <h1>Operating System Introduction</h1>
        <p>An operating system acts as an intermediary between the user and computer hardware.</p>
      `
        },
        2: {
            title: "Process Management - Unit 2",
            content: `
        <h1>Process Management</h1>
        <p>Process management involves creating, scheduling, and terminating processes.</p>
      `
        }
    }
};

const questionsData = {
    '1-1': [ // Syllabus 1, Unit 1
        {
            id: 1,
            question: "Which of the following is a linear data structure?",
            options: ["Array", "Tree", "Graph", "Heap"],
            correctAnswer: "Array",
            description: "Arrays are linear data structures where elements are stored in contiguous memory locations."
        },
        {
            id: 2,
            question: "What is the time complexity of accessing an element in an array?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correctAnswer: "O(1)",
            description: "Array elements can be accessed directly using their index, making it constant time O(1)."
        }
    ],
    '1-2': [ // Syllabus 1, Unit 2
        {
            id: 1,
            question: "What is the main advantage of linked lists over arrays?",
            options: ["Dynamic size", "Fixed size", "Random access", "Cache locality"],
            correctAnswer: "Dynamic size",
            description: "Linked lists can grow and shrink dynamically during runtime."
        }
    ],
    '1-3': [ // Syllabus 1, Unit 3
        {
            id: 1,
            question: "Which principle does Stack follow?",
            options: ["FIFO", "LIFO", "Round Robin", "Priority"],
            correctAnswer: "LIFO",
            description: "Stack follows Last-In-First-Out (LIFO) principle."
        }
    ]
};

function UnitScreen() {
    const { syllabusId, unitId } = useParams();
    const navigate = useNavigate();
    const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [newQuestion, setNewQuestion] = useState({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: [],
        description: ""
    });

    // Get unit content
    const unitContent = unitContentData[syllabusId]?.[unitId];
    const questionsKey = `${syllabusId}-${unitId}`;
    const questions = questionsData[questionsKey] || [];

    // Get all units for current syllabus
    const currentSyllabusUnits = unitContentData[syllabusId] || {};
    const unitNumbers = Object.keys(currentSyllabusUnits).map(Number).sort((a, b) => a - b);
    const currentUnitIndex = unitNumbers.indexOf(parseInt(unitId));
    const hasPreviousUnit = currentUnitIndex > 0;
    const hasNextUnit = currentUnitIndex < unitNumbers.length - 1;
    const previousUnitId = hasPreviousUnit ? unitNumbers[currentUnitIndex - 1] : null;
    const nextUnitId = hasNextUnit ? unitNumbers[currentUnitIndex + 1] : null;

    const handleAddQuestion = () => {
        if (!newQuestion.question ||
            !Array.isArray(newQuestion.correctAnswer) ||
            newQuestion.correctAnswer.length === 0 ||
            newQuestion.options.some(opt => !opt)) {
            alert("Please fill all fields and select at least one correct answer");
            return;
        }

        // In a real app, you would save to backend here
        console.log("Adding question:", newQuestion);

        // Reset form
        setNewQuestion({
            question: "",
            options: ["", "", "", ""],
            correctAnswer: [],
            description: ""
        });
        setShowAddQuestionModal(false);
    };

    const handleOptionChange = (index, value) => {
        const updatedOptions = [...newQuestion.options];
        updatedOptions[index] = value;
        setNewQuestion({ ...newQuestion, options: updatedOptions });
    };

    const handleNavigation = (targetUnitId) => {
        navigate(`/units/${syllabusId}/${targetUnitId}`);
    };

    if (!unitContent) {
        return (
            <div className="bg-gray-100 min-h-screen p-6">
                <div className="bg-white p-8 rounded-lg shadow text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Unit Not Found</h2>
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

    return (
        <div className="bg-gray-100 min-h-screen ">
            {/* Header */}
            <div className="bg-gray-800 text-white p-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">{unitContent.title}</h1>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => navigate(-1)}
                            className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
                        >
                            ← Back
                        </button>
                        <Link
                            to="/"
                            className="px-4 py-2 bg-[#04AA6D] rounded hover:bg-green-600"
                        >
                            Dashboard
                        </Link>
                    </div>
                </div>
            </div>

            <div className="flex">
                {/* Sidebar - All Units */}
                <aside className="w-64 bg-gray-200 border-r min-h-screen">
                    <div className="p-4 bg-gray-700 text-white">
                        <h3 className="font-semibold">All Units</h3>
                        <p className="text-sm text-gray-300 mt-1">
                            {unitNumbers.length} units total
                        </p>
                    </div>
                    <ul>
                        {unitNumbers.map((unitNum) => (
                            <li key={unitNum}>
                                <button
                                    onClick={() => navigate(`/units/${syllabusId}/${unitNum}`)}
                                    className={`w-full text-left p-3 border-b border-gray-300 ${parseInt(unitId) === unitNum
                                            ? "bg-[#04AA6D] text-white"
                                            : "bg-white text-black hover:bg-gray-100"
                                        }`}
                                >
                                    <div className="font-medium">Unit {unitNum}</div>
                                    <div className="text-sm opacity-75 truncate">
                                        {currentSyllabusUnits[unitNum].title}
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    <div className="flex justify-between gap-6">
                        {/* Unit Content */}
                        <div className="bg-white rounded-lg shadow flex flex-col w-3/4">
                            <div className="p-4 border-b">
                                <h2 className="text-xl font-bold text-gray-800">Unit Content</h2>
                            </div>
                            <div className="p-6 flex-1 ">
                                <div
                                    className="content-area"
                                    dangerouslySetInnerHTML={{ __html: unitContent.content }}
                                />
                            </div>

                            {/* Navigation Buttons */}
                            <div className="p-4 border-t bg-gray-50 flex justify-between">
                                <button
                                    onClick={() => hasPreviousUnit && handleNavigation(previousUnitId)}
                                    disabled={!hasPreviousUnit}
                                    className={`px-6 py-2 rounded flex items-center gap-2 ${hasPreviousUnit
                                            ? "bg-[#04AA6D] text-white hover:bg-green-600"
                                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        }`}
                                >
                                    ← Previous
                                </button>

                                <div className="flex items-center text-sm text-gray-600">
                                    Unit {currentUnitIndex + 1} of {unitNumbers.length}
                                </div>

                                <button
                                    onClick={() => hasNextUnit && handleNavigation(nextUnitId)}
                                    disabled={!hasNextUnit}
                                    className={`px-6 py-2 rounded flex items-center gap-2 ${hasNextUnit
                                            ? "bg-[#04AA6D] text-white hover:bg-green-600"
                                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        }`}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>

                        {/* Practice Questions */}
                        <div className="bg-white rounded-lg shadow w-1/4">
                            <div className="p-4 border-b flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-800">Practice Questions</h2>
                                <span className="bg-[#04AA6D] text-white px-2 py-1 rounded text-sm">
                                    {questions.length} questions
                                </span>
                            </div>

                            <div className="p-4">
                                {questions.length > 0 ? (
                                    <div className="space-y-4">
                                        {questions.map((q, index) => (
                                            <div
                                                key={q.id}
                                                className="border rounded-lg p-4 hover:border-[#04AA6D] cursor-pointer transition-colors duration-200"
                                                onClick={() => setSelectedQuestion(q)}
                                            >
                                                <h3 className="font-semibold text-gray-800 mb-2">
                                                    Q{index + 1}: {q.question}
                                                </h3>
                                                <div className="space-y-1 ml-4">
                                                    {q.options.map((option, optIndex) => (
                                                        <div
                                                            key={optIndex}
                                                            className={`text-sm ${option === q.correctAnswer
                                                                    ? 'text-green-600 font-semibold'
                                                                    : 'text-gray-600'
                                                                }`}
                                                        >
                                                            {String.fromCharCode(65 + optIndex)}. {option}
                                                            {option === q.correctAnswer && ' ✓'}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        <p>No practice questions available for this unit.</p>
                                        <p className="text-sm">Click the + button to add questions.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Add Question Button */}
            <button
                onClick={() => setShowAddQuestionModal(true)}
                className=" fixed bottom-6 right-6 bg-[#04AA6D] text-white rounded-full w-12 h-12 shadow-lg hover:bg-green-600 flex items-center justify-center text-2xl font-bold transition-transform duration-200 hover:scale-110"
            >
                +
            </button>

            {/* Add Question Modal */}
            {showAddQuestionModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h3 className="text-lg font-semibold mb-4 text-black">Add New Question</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Question
                                </label>
                                <textarea
                                    value={newQuestion.question}
                                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                                    className="w-full p-2 border rounded text-black focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                                    rows="3"
                                    placeholder="Enter your question here..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Options (Check multiple for correct answers)
                                </label>
                                {newQuestion.options.map((option, index) => (
                                    <div key={index} className="flex items-center mb-2 gap-2">
                                        <input
                                            type="checkbox"
                                            checked={Array.isArray(newQuestion.correctAnswer) && newQuestion.correctAnswer.includes(option)}
                                            onChange={(e) => {
                                                const isChecked = e.target.checked;
                                                let updatedCorrectAnswers;

                                                if (Array.isArray(newQuestion.correctAnswer)) {
                                                    if (isChecked) {
                                                        updatedCorrectAnswers = [...newQuestion.correctAnswer, option];
                                                    } else {
                                                        updatedCorrectAnswers = newQuestion.correctAnswer.filter(ans => ans !== option);
                                                    }
                                                } else {
                                                    updatedCorrectAnswers = isChecked ? [option] : [];
                                                }

                                                setNewQuestion({ ...newQuestion, correctAnswer: updatedCorrectAnswers });
                                            }}
                                            className="w-4 h-4 text-[#04AA6D] bg-gray-100 border-gray-300 rounded focus:ring-[#04AA6D] focus:ring-2"
                                            disabled={!option.trim()} // Disable checkbox if option is empty
                                        />
                                        <span className="w-6 text-sm font-medium text-gray-600">
                                            {String.fromCharCode(65 + index)}.
                                        </span>
                                        <input
                                            type="text"
                                            value={option}
                                            onChange={(e) => handleOptionChange(index, e.target.value)}
                                            className="flex-1 p-2 border rounded text-black focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                                            placeholder={`Option ${String.fromCharCode(65 + index)}`}
                                        />
                                    </div>
                                ))}
                                <p className="text-sm text-gray-500 mt-1">
                                    {Array.isArray(newQuestion.correctAnswer) && newQuestion.correctAnswer.length > 0
                                        ? `${newQuestion.correctAnswer.length} correct answer(s) selected`
                                        : 'Select correct answers by checking the boxes'
                                    }
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description/Explanation
                                </label>
                                <textarea
                                    value={newQuestion.description}
                                    onChange={(e) => setNewQuestion({ ...newQuestion, description: e.target.value })}
                                    className="w-full p-2 border rounded text-black focus:ring-2 focus:ring-[#04AA6D] focus:border-transparent"
                                    rows="3"
                                    placeholder="Explain the correct answers..."
                                />
                            </div>
                        </div>

                        <div className="flex gap-2 justify-end mt-6">
                            <button
                                onClick={() => setShowAddQuestionModal(false)}
                                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400 transition-colors duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddQuestion}
                                className="px-4 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600 transition-colors duration-200"
                            >
                                Add Question
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Question Detail Modal */}
            {selectedQuestion && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-2xl">
                        <h3 className="text-lg font-semibold mb-4 text-black">Question Details</h3>

                        <div className="space-y-4">
                            <div>
                                <h4 className="font-medium text-gray-700 mb-2">Question:</h4>
                                <p className="text-black">{selectedQuestion.question}</p>
                            </div>

                            <div>
                                <h4 className="font-medium text-gray-700 mb-2">Options:</h4>
                                <div className="space-y-1 ml-4">
                                    {selectedQuestion.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`${option === selectedQuestion.correctAnswer
                                                    ? 'text-green-600 font-semibold'
                                                    : 'text-gray-600'
                                                }`}
                                        >
                                            {String.fromCharCode(65 + index)}. {option}
                                            {option === selectedQuestion.correctAnswer && ' (Correct Answer)'}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="font-medium text-gray-700 mb-2">Explanation:</h4>
                                <p className="text-black">{selectedQuestion.description}</p>
                            </div>
                        </div>

                        <div className="flex justify-end mt-6">
                            <button
                                onClick={() => setSelectedQuestion(null)}
                                className="px-4 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600 transition-colors duration-200"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UnitScreen;