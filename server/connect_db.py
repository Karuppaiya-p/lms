from flask_pymongo import PyMongo

mongo = PyMongo()

def init_db(app):
    app.config["MONGO_URI"] = "mongodb://localhost:27017/collegeDB"
    try:
        mongo.init_app(app)
        mongo.cx.server_info()
        print("Database is connected.")
    except Exception as e:
        print(f"Database connection failed: {e}")
