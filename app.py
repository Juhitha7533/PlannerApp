from flask import Flask, render_template, request, redirect
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'

db = SQLAlchemy(app)


class User(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(100), nullable=False)

    email = db.Column(db.String(100), nullable=False)

    password = db.Column(db.String(100), nullable=False)


@app.route("/")
def firstpage():
    return redirect("/login")


@app.route("/dashboard")
def dashboard():
    return render_template("index.html")


@app.route("/tasks")
def tasks():
    return render_template("tasks.html")


@app.route("/analytics")
def analytics():
    return render_template("analytics.html")


@app.route("/study-timer")
def study_timer():
    return render_template("study_timer.html")


@app.route("/mood-planner")
def mood_planner():
    return render_template("mood_planner.html")


@app.route("/profile")
def profile():
    return render_template("profile.html")


@app.route("/settings")
def settings():
    return render_template("settings.html")


@app.route("/logout")
def logout():
    return redirect("/login")


@app.route("/signup", methods=["GET", "POST"])
def signup():

    if request.method == "POST":

        username = request.form["username"]

        email = request.form["email"]

        password = request.form["password"]

        new_user = User(
            username=username,
            email=email,
            password=password
        )

        db.session.add(new_user)

        db.session.commit()

        return redirect("/login")

    return render_template("signup.html")


@app.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        email = request.form["email"]

        password = request.form["password"]

        user = User.query.filter_by(
            email=email,
            password=password
        ).first()

        if user:
            return redirect("/dashboard")

        else:
            return "Invalid Email or Password"

    return render_template("login.html")


if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(debug=True)