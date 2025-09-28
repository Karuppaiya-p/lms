from flask import Flask
from connect_db import init_db
from controllers.category_controller import category_bp
from controllers.branch_controller import branch_bp
from controllers.subject_controller import subject_bp
from controllers.syllabus_controller import syllabus_bp
from controllers.unit_controller import unit_bp
from controllers.question_controller import question_bp

app = Flask(__name__)

# Initialize DB
init_db(app)

# Register Blueprints
app.register_blueprint(category_bp, url_prefix="/api")
app.register_blueprint(branch_bp, url_prefix="/api")
app.register_blueprint(subject_bp, url_prefix="/api")
app.register_blueprint(syllabus_bp, url_prefix="/api")
app.register_blueprint(unit_bp, url_prefix="/api")
app.register_blueprint(question_bp, url_prefix="/api")

@app.route('/')
def hello_world():
    return 'Hello, World!'

if __name__ == '__main__':
    app.run(debug=True)