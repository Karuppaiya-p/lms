from connect_db import mongo, init_db
from flask import Flask
from datetime import datetime

app = Flask(__name__)
init_db(app)

with app.app_context():
    db = mongo.db

    # 1. Categories
    school_id = db.categories.insert_one({
        "name": "School",
        "description": "School courses",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }).inserted_id

    college_id = db.categories.insert_one({
        "name": "College",
        "description": "College courses",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }).inserted_id

    # 2. Branches
    class12_id = db.branches.insert_one({
        "category_id": school_id,
        "name": "Class 12",
        "description": "Grade 12 courses",
        "created_at": datetime.utcnow()
    }).inserted_id

    cse_id = db.branches.insert_one({
        "category_id": college_id,
        "name": "CSE",
        "description": "Computer Science",
        "created_at": datetime.utcnow()
    }).inserted_id

    # 3. Subjects
    physics_id = db.subjects.insert_one({
        "branch_id": class12_id,
        "name": "Physics",
        "description": "Physics for Class 12",
        "created_at": datetime.utcnow()
    }).inserted_id

    java_id = db.subjects.insert_one({
        "branch_id": cse_id,
        "name": "Java Programming",
        "description": "Core Java",
        "created_at": datetime.utcnow()
    }).inserted_id

    # 4. Syllabus
    syllabus_physics_id = db.syllabus.insert_one({
        "subject_id": physics_id,
        "name": "Full Year",
        "description": "All chapters",
        "created_at": datetime.utcnow()
    }).inserted_id

    syllabus_java_id = db.syllabus.insert_one({
        "subject_id": java_id,
        "name": "Module 1",
        "description": "Java Basics",
        "created_at": datetime.utcnow()
    }).inserted_id

    # 5. Units
    unit1_physics_id = db.units.insert_one({
        "syllabus_id": syllabus_physics_id,
        "name": "Newton's Laws",
        "content": ["video1.mp4", "notes.pdf"],
        "order": 1,
        "created_at": datetime.utcnow()
    }).inserted_id

    unit1_java_id = db.units.insert_one({
        "syllabus_id": syllabus_java_id,
        "name": "Java Basics",
        "content": ["lecture1.mp4"],
        "order": 1,
        "created_at": datetime.utcnow()
    }).inserted_id

    # 6. Questions
    db.questions.insert_one({
        "unit_id": unit1_physics_id,
        "text": "What is Newton's First Law?",
        "options": ["Option A", "Option B", "Option C"],
        "answer": "Option A",
        "difficulty": "easy",
        "created_at": datetime.utcnow()
    })

    db.questions.insert_one({
        "unit_id": unit1_java_id,
        "text": "What is a class in Java?",
        "options": ["Option A", "Option B"],
        "answer": "Option A",
        "difficulty": "medium",
        "created_at": datetime.utcnow()
    })

    print("Seed data inserted successfully!")
