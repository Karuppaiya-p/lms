from flask import Blueprint, request, jsonify
from models.question import Question
from models.unit import Unit
from datetime import datetime

question_bp = Blueprint("question", __name__)

@question_bp.route("/questions", methods=["POST"])
def add_question():
    data = request.json
    unit = Unit.objects(id=data.get("unitId")).first()
    if not unit:
        return jsonify({"error": "Unit not found"}), 404

    question = Question(
        unit=unit,
        text=data.get("text"),
        options=data.get("options", []),
        answer=data.get("answer"),
        difficulty=data.get("difficulty", "medium"),
        created_at=datetime.utcnow()
    )
    question.save()
    return jsonify({"message": "Question added", "id": str(question.id)}), 201

@question_bp.route("/questions", methods=["GET"])
def get_questions():
    questions = Question.objects()
    result = [{"id": str(q.id), "text": q.text, "unit": q.unit.name, "difficulty": q.difficulty} for q in questions]
    return jsonify(result), 200
