from flask import Blueprint, request, jsonify
from models.syllabus import Syllabus
from models.subject import Subject
from datetime import datetime

syllabus_bp = Blueprint("syllabus", __name__)

@syllabus_bp.route("/syllabus", methods=["POST"])
def add_syllabus():
    data = request.json
    subject = Subject.objects(id=data.get("subjectId")).first()
    if not subject:
        return jsonify({"error": "Subject not found"}), 404

    syllabus = Syllabus(
        subject=subject,
        name=data.get("name"),
        description=data.get("description", ""),
        created_at=datetime.utcnow()
    )
    syllabus.save()
    return jsonify({"message": "Syllabus added", "id": str(syllabus.id)}), 201

@syllabus_bp.route("/syllabus", methods=["GET"])
def get_syllabus():
    items = Syllabus.objects()
    result = [{"id": str(s.id), "name": s.name, "subject": s.subject.name} for s in items]
    return jsonify(result), 200
