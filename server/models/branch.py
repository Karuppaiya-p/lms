from connect_db import mongo as db
from models.category import Category
from datetime import datetime

class Branch(db.Document):
    category = db.ReferenceField(Category, required=True)
    name = db.StringField(required=True)  # Class 1-12, CSE, GATE CS, etc.
    description = db.StringField()
    created_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, category, name , description=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.category = category
        self.name = name
        self.description = description
