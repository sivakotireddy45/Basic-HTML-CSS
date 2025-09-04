// Assuming you have included questions.json as a script or have access to its data
let questionsData = []; // This will store the questions from the JSON file

// Fetch the JSON file and load it into the variable
fetch('./questions.json')
    .then(response => response.json())
    .then(data => {
        questionsData = data; // Load questions into the global variable
    })
    .catch(error => console.error('Error loading JSON:', error));

function fetchQuestions() {
    const difficulty = document.getElementById('difficulty').value.trim();
    const tags = document.getElementById('tags').value.trim().toLowerCase();

    if (!difficulty || !tags) {
        alert('Please select both difficulty and tags.');
        return;
    }

    // Filter questions based on difficulty and tags
    const filteredQuestions = questionsData.filter(question => 
        question.difficulty_level.toLowerCase() === difficulty.toLowerCase() &&
        question.tags.some(tag => tag.toLowerCase().includes(tags))
    );

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = ''; 

    if (filteredQuestions.length === 0) {
        resultsDiv.innerHTML = '<p>No questions found for the given criteria.</p>';
    } else {
        filteredQuestions.forEach(question => {
            const p = document.createElement('p');
            p.textContent = Q: ${question.question} - A: ${question.answer};
            resultsDiv.appendChild(p);
        });
    }
}