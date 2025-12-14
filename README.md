Quiz App 


quiz-app/
│── index.html        
│── style.css        
│── script.js          
│── questions.json
│── README.md         


 Features

* Login page with strong validation
* Email validation
* Password validation (uppercase, lowercase, number, special character)
* Quiz questions loaded from JSON file
* Next & ⏮ Back navigation
* Review answers before submit
* Final result with correct answers
* Score calculation



 Technologies Used

* **HTML5** – Structure
* **CSS3** – Styling
* **JavaScript (ES6)** – Logic
* **JSON** – Question data storage



##  Login Validation Rules

### Email

* Minimum 3 characters
* Must contain `@` and `.`

### Password

* Minimum 8 characters
* At least 1 uppercase letter
* At least 1 lowercase letter
* At least 1 number
* At least 1 special character (`@ $ ! % * ? &`)



##  questions.json Format

```json
{
  "q": "Question text",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "answer": 0
}
```

* `answer` is the **index of the correct option** (0-based)

---

## Learning Outcomes

* Working with `fetch()` and JSON
* Separating files (HTML, CSS, JS)
* Form validation using JavaScript
* DOM manipulation
* State management in quiz apps

---

##  Future Improvements

*  Quiz timer
*  Random questions
*  Save score using localStorage
*  Show / hide password
*  Mobile responsive design

---
