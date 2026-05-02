from flask import Flask, request, jsonify
from flask_cors import CORS
from zxcvbn import zxcvbn
import random
import string

app = Flask(__name__)
CORS(app)

COMMON_PASSWORDS = ["123456", "password", "admin", "qwerty", "12345678"]

def generate_password(length=12, use_numbers=True, use_symbols=True):
    chars = string.ascii_letters
    if use_numbers:
        chars += string.digits
    if use_symbols:
        chars += "!@#$%^&*()"
    return ''.join(random.choice(chars) for _ in range(length))

@app.route("/analyze", methods=["POST"])
def analyze_password():
    data = request.json
    password = data.get("password", "")

    if not password:
        return jsonify({"error": "Empty password"}), 400

    result = zxcvbn(password)

    score = result["score"]
    crack_time = result["crack_times_display"]["offline_slow_hashing_1e4_per_second"]

    percent = (score / 4) * 100

    if score <= 1:
        strength = "Weak"
        color = "red"
    elif score == 2:
        strength = "Medium"
        color = "yellow"
    else:
        strength = "Strong"
        color = "green"

    warning = ""
    if password.lower() in COMMON_PASSWORDS:
        warning = "This password is commonly used and easily hackable"

    return jsonify({
        "score": percent,
        "strength": strength,
        "color": color,
        "crack_time": crack_time,
        "warning": warning
    })

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json

    length = int(data.get("length", 12))
    numbers = data.get("numbers", True)
    symbols = data.get("symbols", True)

    passwords = [generate_password(length, numbers, symbols) for _ in range(3)]

    return jsonify({"passwords": passwords})

if __name__ == "__main__":
    app.run(debug=True)