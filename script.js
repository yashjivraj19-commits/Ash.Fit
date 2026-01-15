// Form submission handling
const feedbackForm = document.getElementById('feedbackForm');

feedbackForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const formFeedback = document.getElementById('form-feedback');
    formFeedback.textContent = ''; // clear previous

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation
    if (name && email && message) {
        // Hide the form and show thank you message
        feedbackForm.style.display = 'none';
        const thankYouMessage = document.createElement('p');
        thankYouMessage.textContent = `Thank you, ${name}! Your feedback has been submitted.`;
        thankYouMessage.setAttribute('aria-live', 'polite');
        thankYouMessage.id = 'thankYouMessage';
        feedbackForm.parentNode.insertBefore(thankYouMessage, feedbackForm.nextSibling);
    } else {
        formFeedback.textContent = 'Please fill in all fields.';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();

            const targetElement = document.querySelector(href);

            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
        // If not starting with #, let it navigate normally
    });
});

// Quiz functionality
let score = 0;
let answeredQuestions = 0;
const totalQuestions = 3;

document.querySelectorAll('.option').forEach(button => {
    button.addEventListener('click', function() {
        const questionDiv = this.parentElement;
        const feedbackDiv = questionDiv.querySelector('.feedback');
        const isCorrect = this.getAttribute('data-correct') === 'true';

        // Disable all options in this question
        questionDiv.querySelectorAll('.option').forEach(btn => btn.disabled = true);

        if (isCorrect) {
            feedbackDiv.textContent = 'Correct!';
            feedbackDiv.style.color = 'green';
            score++;
        } else {
            feedbackDiv.textContent = 'Incorrect. Try again next time!';
            feedbackDiv.style.color = 'red';
        }

        answeredQuestions++;
        if (answeredQuestions === totalQuestions) {
            const resultDiv = document.getElementById('quiz-result');
            resultDiv.textContent = `Quiz completed! Your score: ${score}/${totalQuestions}`;
        }
    });
});

// Myths toggle functionality
document.querySelectorAll('#myths h3').forEach(h3 => {
    h3.style.cursor = 'pointer';
    h3.addEventListener('click', function() {
        const fact = this.nextElementSibling;
        if (fact.style.display === 'none' || fact.style.display === '') {
            fact.style.display = 'block';
        } else {
            fact.style.display = 'none';
        }
    });
});




// Calorie calculator
const calorieForm = document.getElementById('calorieForm');
if (calorieForm) {
    calorieForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const activity = parseFloat(document.getElementById('activity').value);

        let bmr;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        const tdee = bmr * activity;
        const resultDiv = document.getElementById('calorie-result');
        resultDiv.textContent = `Your estimated daily calorie needs: ${Math.round(tdee)} calories.`;
    });
}

// BMI calculator
const bmiForm = document.getElementById('bmiForm');
if (bmiForm) {
    bmiForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const weight = parseFloat(document.getElementById('bmi-weight').value);
        const height = parseFloat(document.getElementById('bmi-height').value);
        const bmi = weight / ((height / 100) ** 2);
        let category;
        if (bmi < 18.5) {
            category = 'Underweight';
        } else if (bmi < 25) {
            category = 'Normal weight';
        } else if (bmi < 30) {
            category = 'Overweight';
        } else {
            category = 'Obese';
        }
        const resultDiv = document.getElementById('bmi-result');
        resultDiv.textContent = `Your BMI is ${bmi.toFixed(1)}. Category: ${category}.`;
    });
}