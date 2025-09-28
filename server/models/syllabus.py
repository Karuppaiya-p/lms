from connect_db import mongo as db
from models.subject import Subject
from datetime import datetime

class Syllabus(db.Document):
    subject = db.ReferenceField(Subject, required=True)
    name = db.StringField(required=True)  # Term 1, Full Year, Topic-wise
    description = db.StringField()
    created_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, subject, name, description=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.subject = subject
        self.name = name
        self.description = description
