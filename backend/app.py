from flask import Flask, request, jsonify

app = Flask(__name__)

users = []

@app.route('/submit', methods=['POST'])
def submit():
    data = request.json

    user = {
        "name": data.get("name"),
        "email": data.get("email")
    }

    users.append(user)

    return jsonify({
        "message": "User added successfully",
        "user": user
    })

@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)