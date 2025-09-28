from flask import Blueprint, request, jsonify
from models.branch import Branch
from models.category import Category
from datetime import datetime

branch_bp = Blueprint("branch", __name__)

@branch_bp.route("/branches", methods=["POST"])
def add_branch():
    data = request.json
    category = Category.objects(id=data.get("categoryId")).first()
    if not category:
        return jsonify({"error": "Category not found"}), 404

    branch = Branch(
        category=category,
        name=data.get("name"),
        description=data.get("description", ""),
        created_at=datetime.utcnow()
    )
    branch.save()
    return jsonify({"message": "Branch added", "id": str(branch.id)}), 201

@branch_bp.route("/branches", methods=["GET"])
def get_branches():
    branches = Branch.objects()
    result = [{"id": str(b.id), "name": b.name, "category": b.category.name} for b in branches]
    return jsonify(result), 200
