# E-Learning Platform

This is a **local e-learning platform** built with **Flask** and **MongoDB (PyMongo)**.  
It supports courses for **School, College, Competitive Exams, and Skills**.

---

## Features

- Add **Categories**: School, College, Exam, Skills
- Add **Branches**: e.g., Class 12, CSE, GATE CS
- Add **Subjects** for each branch
- Add **Syllabus** for each subject
- Add **Units** under each syllabus with content (videos, PDFs)
- Add **Questions** for each unit (MCQs)
- Fetch all data using simple **GET API routes**

---

## Tech Stack

- Python 3.x
- Flask
- PyMongo (MongoDB)
- Local development (no authentication or payment)

---

## Database Schema (Hierarchical)

Category  
│ name  
│ description  
│  
├─ Branch  
│ │ name  
│ │ description  
│ │ category_id (ref Category)  
│  
│ ├─ Subject  
│ │ │ name  
│ │ │ description  
│ │ │ branch_id (ref Branch)  
│  
│ │ ├─ Syllabus  
│ │ │ │ name  
│ │ │ │ description  
│ │ │ │ subject_id (ref Subject)  
│  
│ │ │ ├─ Unit  
│ │ │ │ │ name  
│ │ │ │ │ content (list of links)  
│ │ │ │ │ order  
│ │ │ │ │ syllabus_id (ref Syllabus)  
│  
│ │ │ │ ├─ Question  
│ │ │ │ │ text  
│ │ │ │ │ options (list)  
│ │ │ │ │ answer  
│ │ │ │ │ difficulty  
│ │ │ │ │ unit_id (ref Unit)  

---