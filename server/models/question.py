from connect_db import mongo as db
from models.unit import Unit
from datetime import datetime

class Question(db.Document):
    unit = db.ReferenceField(Unit, required=True)
    text = db.StringField(required=True)
    options = db.ListField(db.StringField())  # optional for MCQs
    answer = db.StringField()
    difficulty = db.StringField(choices=["easy", "medium", "hard"], default="medium")
    created_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, unit, text, options=None, answer=None, difficulty="medium", *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.unit = unit
        self.text = text
        self.options = options if options else []
        self.answer = answer
        self.difficulty = difficulty
