from flask import Blueprint, request, jsonify
from models.subject import Subject
from models.branch import Branch
from connect_db import db
from datetime import datetime

subject_bp = Blueprint("subject", __name__)

# Route to add a new subject
@subject_bp.route("/subjects", methods=["POST"])
def add_subject():
    try:
        data = request.json
        branch_id = data.get("branchId")
        name = data.get("name")
        description = data.get("description", "")

        # Check if branch exists
        branch = Branch.objects(id=branch_id).first()
        if not branch:
            return jsonify({"error": "Branch not found"}), 404

        # Create new subject
        subject = Subject(branch=branch, name=name, description=description, created_at=datetime.utcnow())
        subject.save()

        return jsonify({
            "message": "Subject added successfully",
            "subject": {
                "id": str(subject.id),
                "name": subject.name,
                "branch": branch.name
            }
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
