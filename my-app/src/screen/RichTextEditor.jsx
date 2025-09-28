import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useParams } from 'react-router-dom';

const toolbarOptions = [
  [{ 'font': [] }, { 'size': [] }],
  ['bold', 'italic', 'underline', 'strike'],
  [{ 'color': [] }, { 'background': [] }],
  [{ 'script': 'super' }, { 'script': 'sub' }],
  [{ 'header': '1' }, { 'header': '2' }, { 'header': '3' }, 'blockquote'],
  [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'indent': '-1'}, { 'indent': '+1' }],
  [{ 'align': [] }],
  ['link', 'image', 'video', 'table'],
  ['code-block', 'clean']
];

function MyEditor(props) {
  const { syllabusId } = useParams();
  const [value, setValue] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [unitName, setUnitName] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');
  const [unitDescription, setUnitDescription] = useState('');

  const handleChange = (content) => {
    setValue(content);
    const text = content.replace(/<[^>]*>/g, '');
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(text.length);
  };

  const handleSave = () => {
    console.log({
      syllabusId,
      unitName,
      unitDescription,
      content: value
    });
    alert('Content saved successfully!');
    setShowModal(false);
  };

  const handleClear = () => {
    setValue('');
    setWordCount(0);
    setCharCount(0);
  };

  const modules = { toolbar: { container: toolbarOptions, handlers: {} } };
  const formats = [
    'font', 'size', 'bold', 'italic', 'underline', 'strike',
    'color', 'background', 'script', 'header', 'blockquote',
    'list', 'bullet', 'indent', 'align', 'link', 'image', 'video', 'table', 'code-block'
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="bg-gray-800 text-white p-4 rounded-t-lg mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Rich Text Editor</h1>
            <p className="text-gray-300 mt-1">Create and format your content with ease</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleClear}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              Clear
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="px-4 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600 transition-colors"
            >
              Save Content
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
          <div className="flex gap-6 text-sm text-gray-600">
            <div>
              <span className="font-semibold">Words:</span> {wordCount}
            </div>
            <div>
              <span className="font-semibold">Characters:</span> {charCount}
            </div>
            <div>
              <span className="font-semibold">Syllabus ID:</span> {syllabusId || props.syllabusId || 'N/A'}
            </div>
          </div>
        </div>
        <div className="min-h-[400px]">
          <ReactQuill 
            value={value} 
            onChange={handleChange}
            modules={modules}
            formats={formats}
            theme="snow"
            style={{ border: 'none', minHeight: '400px' }}
          />
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-xl font-bold mb-4">Unit Details</h2>
            <label className="block mb-2">
              Unit Name:
              <input
                type="text"
                value={unitName}
                onChange={(e) => setUnitName(e.target.value)}
                className="w-full border px-2 py-1 mt-1 rounded"
              />
            </label>
            <label className="block mb-2">
              Estimated Time (e.g., 30 min):
              <input
                type="number"
                min={0}
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                className="w-full border px-2 py-1 mt-1 rounded"
              />
            </label>
            <label className="block mb-2">
              Unit Description:
              <textarea
                value={unitDescription}
                onChange={(e) => setUnitDescription(e.target.value)}
                className="w-full border px-2 py-1 mt-1 rounded"
              />
            </label>
            <div className="flex justify-end gap-2 mt-4">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-4 py-2 bg-[#04AA6D] text-white rounded hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyEditor;
