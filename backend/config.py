import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'pawsitive-ai-secret-key-2026')
    
    # MySQL Database Config
    # If DATABASE_URL is provided, use it directly (e.g. mysql+pymysql://user:pass@host:3306/pawsitive_db)
    # Otherwise, build from individual variables or fallback to sqlite for local dev without mysql
    MYSQL_USER = os.environ.get('MYSQL_USER', 'pawsitive_user')
    MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD', 'pawsitive_password')
    MYSQL_HOST = os.environ.get('MYSQL_HOST', 'localhost')
    MYSQL_PORT = os.environ.get('MYSQL_PORT', '3306')
    MYSQL_DATABASE = os.environ.get('MYSQL_DATABASE', 'pawsitive_db')

    # Default to MySQL connection string
    DEFAULT_DB_URI = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}?charset=utf8mb4"
    
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', DEFAULT_DB_URI)
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_recycle": 280,
        "pool_pre_ping": True,
    }

    # Gemini API
    GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', '')

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

config_by_name = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}
