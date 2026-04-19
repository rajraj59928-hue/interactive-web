from flask import Flask, render_template, request, redirect
from repository.feedback_repository import save_feedback

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def feedback():
    if request.method == 'POST':
        data = (
            request.form['name'],
            request.form['email'],
            request.form['message']
        )
        save_feedback(data)
        return redirect('/success')
    return render_template('feedback.html')

@app.route('/success')
def success():
    return render_template('success.html')

if __name__ == '__main__':
    app.run(debug=True)
