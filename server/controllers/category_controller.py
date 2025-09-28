from flask import Blueprint, request, jsonify
from models.category import Category
from datetime import datetime

category_bp = Blueprint("category", __name__)

@category_bp.route("/categories", methods=["POST"])
def add_category():
    data = request.json
    category = Category(
        name=data.get("name"),
        description=data.get("description", ""),
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )
    category.save()
    return jsonify({"message": "Category added", "id": str(category.id)}), 201

@category_bp.route("/categories", methods=["GET"])
def get_categories():
    categories = Category.objects()
    result = [{"id": str(c.id), "name": c.name, "description": c.description} for c in categories]
    return jsonify(result), 200
