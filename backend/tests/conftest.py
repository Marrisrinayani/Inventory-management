import pytest
from backend.app import create_app
from backend.models import db as _db
import os

@pytest.fixture(scope='session')
def app():
    os.environ['DATABASE_URL'] = 'sqlite:///:memory:'
    app = create_app()
    with app.app_context():
        _db.create_all()
        yield app

@pytest.fixture
def client(app):
    return app.test_client()
