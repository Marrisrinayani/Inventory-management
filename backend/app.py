from flask import Flask
from config import Config
from models import db
from routes import bp
from flask_migrate import Migrate
import os

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    migrate = Migrate(app, db)
    app.register_blueprint(bp)

    @app.route('/')
    def index():
        return {'message':'Inventory API'}

    return app

if __name__=='__main__':
    app = create_app()
    # create DB file and tables if not exist
    with app.app_context():
        db.create_all()
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
