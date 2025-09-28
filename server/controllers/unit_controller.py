from flask import Blueprint, request, jsonify
from models.unit import Unit
from models.syllabus import Syllabus
from datetime import datetime

unit_bp = Blueprint("unit", __name__)

@unit_bp.route("/units", methods=["POST"])
def add_unit():
    data = request.json
    syllabus = Syllabus.objects(id=data.get("syllabusId")).first()
    if not syllabus:
        return jsonify({"error": "Syllabus not found"}), 404

    unit = Unit(
        syllabus=syllabus,
        name=data.get("name"),
        content=data.get("content", []),
        order=data.get("order", 0),
        created_at=datetime.utcnow()
    )
    unit.save()
    return jsonify({"message": "Unit added", "id": str(unit.id)}), 201

@unit_bp.route("/units", methods=["GET"])
def get_units():
    units = Unit.objects()
    result = [{"id": str(u.id), "name": u.name, "syllabus": u.syllabus.name, "order": u.order} for u in units]
    return jsonify(result), 200
