from connect_db import mongo as db
from models.syllabus import Syllabus
from datetime import datetime

class Unit(db.Document):
    syllabus = db.ReferenceField(Syllabus, required=True)
    name = db.StringField(required=True) 
    content = db.ListField(db.StringField())  
    order = db.IntField() 
    created_at = db.DateTimeField(default=datetime.utcnow)

    def __init__(self, syllabus, name, content=None, order=0, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.syllabus = syllabus
        self.name = name
        self.content = content if content else []
        self.order = order
        self.created_at = datetime.utcnow()