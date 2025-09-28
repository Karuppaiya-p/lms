from connect_db import mongo as db
from datetime import datetime

class Category(db.Document):
    name = db.StringField(required=True)  # School / College / Exam / Skill
    created_at = db.DateTimeField(default=datetime.utcnow)
    updated_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, name, description=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.name = name
        self.description = description
