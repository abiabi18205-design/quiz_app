let questions = [];
let currentIndex = 0;
let selectedAnswers = [];


// Load questions from JSON
fetch("questions.json")
.then(res => res.json())
.then(data => {
questions = data;
selectedAnswers = Array(questions.length).fill(null);
})
.catch(() => alert("Failed to load questions"));


// LOGIN VALIDATION
function login() {
const user = username.value.trim();
const pass = password.value.trim();
const error = document.getElementById("loginError");
error.textContent = "";


if (user.length < 3) {
error.textContent = "Email must be at least 3 characters";
return;
}


if (!user.includes("@") || !user.includes(".")) {
error.textContent = "Enter a valid email address";
return;
}


if (pass.length < 8) {
error.textContent = "Password must be at least 8 characters";
return;
}


if (!/[A-Z]/.test(pass)) {
error.textContent = "Password must contain an uppercase letter";
return;
}


if (!/[a-z]/.test(pass)) {
error.textContent = "Password must contain a lowercase letter";
return;
}


if (!/[0-9]/.test(pass)) {
error.textContent = "Password must contain a number";
return;
}


if (!/[@$!%*?&]/.test(pass)) {
error.textContent = "Password must contain a special character";
return;
}


if (questions.length === 0) {
error.textContent = "Questions still loading...";
return;
}


loginPage.classList.add("hide");
quizPage.classList.remove("hide");
loadQuestion();
}


function loadQuestion() {
const q = questions[currentIndex];
questionText.textContent = q.q;
optionsBox.innerHTML = q.options.map((opt, i) =>
`<label><input type="radio" name="opt" value="${i}" ${selectedAnswers[currentIndex]===i?'checked':''}> ${opt}</label>`
).join("");
}


function saveAnswer() {
const sel = document.querySelector('input[name="opt"]:checked');
if (sel) selectedAnswers[currentIndex] = +sel.value;
}


function nextQuestion() {
saveAnswer();
if (currentIndex < questions.length - 1) {
currentIndex++;
loadQuestion();
} else showReview();
}


function prevQuestion() {
saveAnswer();
if (currentIndex > 0) {
currentIndex--;
loadQuestion();
}
}


function showReview() {
quizPage.classList.add("hide");
reviewPage.classList.remove("hide");
reviewList.innerHTML = questions.map((q,i)=>
`<div class="review-item">Q${i+1}: ${selectedAnswers[i]!=null?q.options[selectedAnswers[i]]:'Not Answered'}</div>`
).join("");
}


function submitQuiz() {
let score = 0;
finalResult.innerHTML = questions.map((q,i)=>{
const correct = selectedAnswers[i] === q.answer;
if (correct) score++;
return `<div class="review-item">
<b>Q${i+1}</b><br>
Your Answer: <span class="${correct?'correct':'wrong'}">${q.options[selectedAnswers[i]]||'NA'}</span><br>
Correct Answer: <span class="correct">${q.options[q.answer]}</span>
</div>`;
}).join("") + `<h3>Score: ${score}/${questions.length}</h3>`;


reviewPage.classList.add("hide");
resultPage.classList.remove("hide");
}