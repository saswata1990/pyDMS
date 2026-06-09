import datetime
from functools import wraps
import jwt
from flask import Flask, jsonify, request
from flask_cors import CORS, cross_origin

app = Flask(__name__)

# Add CORS
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

# In production, use a strong, environment-secured secret key
app.config["SECRET_KEY"] = "your_super_secret_key_here"

# Mock database for demonstration purposes
USERS = {"admin@localhost.com": "password123"}


def token_required(f):
    """Decorator to protect API endpoints."""

    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        # Check if Authorization header exists
        if "Authorization" in request.headers:
            auth_header = request.headers["Authorization"]
            # Expected format: "Bearer <token>"
            if auth_header.startswith("Bearer "):
                token = auth_header.split(" ")[1]

        if not token:
            return jsonify({"message": "Token is missing!"}), 401

        try:
            # Decode the token using the application secret key
            data = jwt.decode(
                token, app.config["SECRET_KEY"], algorithms=["HS256"]
            )
            current_user = data["user"]
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Token has expired!"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"message": "Token is invalid!"}), 401

        return f(current_user, *args, **kwargs)

    return decorated


@app.route("/api/login", methods=["POST"])
@cross_origin(origins="http://localhost:5173")
def login():
    """Authenticates credentials and returns a JWT."""
    auth_data = request.get_json()

    if not auth_data or "username" not in auth_data or "password" not in auth_data:
        return jsonify({"message": "Missing username or password!"}), 400

    username = auth_data["username"]
    password = auth_data["password"]

    # Validate against our mock database
    if username in USERS and USERS[username] == password:
        # Create token payload with expiration window
        payload = {
            "user": username,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1),
        }
        token = jwt.encode(
            payload, app.config["SECRET_KEY"], algorithm="HS256"
        )
        return jsonify({"token": token})

    return jsonify({"message": "Invalid credentials!"}), 401


@app.route("/api/protected", methods=["GET"])
@token_required
def protected_route(current_user):
    """A sample endpoint restricted to valid token holders."""
    return jsonify(
        {
            "message": f"Welcome {current_user}! You accessed a secured endpoint.",
            "data": "Sensitive API details here.",
        }
    )










if __name__ == "__main__":
    app.run(debug=True)
