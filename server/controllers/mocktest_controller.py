from flask import Blueprint, request, jsonify
from connect_db import mongo
import random

mocktest_bp = Blueprint("mocktest", __name__)

@mocktest_bp.route("/mocktest", methods=["POST"])
def generate_mock_test():
    try:
        data = request.json
        category_id = data.get("categoryId")
        branch_id = data.get("branchId")
        subject_id = data.get("subjectId")
        syllabus_id = data.get("syllabusId")
        unit_id = data.get("unitId")
        question_count = data.get("count", 10)

        query = {}

        # Build query depending on depth 
        if unit_id:
            query["unitId"] = unit_id
        elif syllabus_id:
            query["syllabusId"] = syllabus_id
        elif subject_id:
            query["subjectId"] = subject_id
        elif branch_id:
            query["branchId"] = branch_id
        elif category_id:
            query["categoryId"] = category_id

        # Fetch all matching questions
        all_questions = list(mongo.db.questions.find(query))

        if not all_questions:
            return jsonify({"error": "No questions found"}), 404

        # Random sample
        selected = random.sample(all_questions, min(question_count, len(all_questions)))

        # Format response
        response = []
        for q in selected:
            response.append({
                "text": q.get("text"),
                "options": q.get("options", []),
                "answer": q.get("answer"),
                "difficulty": q.get("difficulty", "medium")
            })

        return jsonify({
            "category": category_id,
            "branch": branch_id,
            "subject": subject_id,
            "syllabus": syllabus_id,
            "unit": unit_id,
            "questions": response
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
