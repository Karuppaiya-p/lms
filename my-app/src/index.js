import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import SubjectScreen from './screen/SubjectScreen';
import RichTextEditor from './screen/RichTextEditor';
import UnitScreen from './screen/unitScreen';
import MockTestScreen from './screen/MockTestScreen';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/RichTextEditor/:syllabusId" element={<RichTextEditor />} />
         <Route path="/subjects/:branchId/:subjectId" element={<SubjectScreen />} />
         <Route path="/units/:syllabusId/:unitId" element={<UnitScreen />} />
         <Route path="/MockTestScreen" element={<MockTestScreen />} />
      </Routes>
    </Router>
  </React.StrictMode>
);

reportWebVitals();