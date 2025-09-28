from connect_db import mongo as db
from models.branch import Branch
from datetime import datetime

class Subject(db.Document):
    branch = db.ReferenceField(Branch, required=True)
    name = db.StringField(required=True)  # Physics, Math, Java, etc.
    description = db.StringField()
    created_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, branch, name, description=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.branch = branch
        self.name = name 
        self.description = description
