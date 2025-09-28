from flask import Blueprint, request, jsonify
from connect_db import mongo

suggestion_bp = Blueprint("suggestion", __name__)

@suggestion_bp.route("/suggestions", methods=["GET"])
def fetch_suggestions():
    category_id = request.args.get("categoryId")
    branch_id = request.args.get("branchId")
    subject_id = request.args.get("subjectId")

    if not category_id and not branch_id and not subject_id:
        # Return all categories
        categories = list(mongo.db.categories.find({}, {"name": 1}))
        return jsonify([{"id": str(c["_id"]), "name": c["name"]} for c in categories]), 200

    if category_id and not branch_id:
        # Return branches of a category
        branches = list(mongo.db.branches.find({"categoryId": category_id}, {"name": 1}))
        return jsonify([{"id": str(b["_id"]), "name": b["name"]} for b in branches]), 200

    if branch_id and not subject_id:
        # Return subjects of a branch
        subjects = list(mongo.db.subjects.find({"branchId": branch_id}, {"name": 1}))
        return jsonify([{"id": str(s["_id"]), "name": s["name"]} for s in subjects]), 200

    if subject_id:
        # Return syllabus of a subject
        syllabus = list(mongo.db.syllabus.find({"subjectId": subject_id}, {"name": 1}))
        return jsonify([{"id": str(s["_id"]), "name": s["name"]} for s in syllabus]), 200

    return jsonify({"error": "Invalid query"}), 400

