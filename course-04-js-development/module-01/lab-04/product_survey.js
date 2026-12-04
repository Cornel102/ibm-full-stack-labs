// Get the submit button element from the DOM
const submitButton = document.getElementById('submitBtn');

function submitFeedback() {
    // Read input values from the feedback form fields
    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const designation = document.getElementById('designation').value;
    const productType = document.getElementById('productType').value;
    const feedback = document.getElementById('feedbackText').value;
    const experience = document.getElementById('userExperince').value;

    // Stop submission if any field is empty
    if (
        !username ||
        !age ||
        !email ||
        !job ||
        !designation ||
        !productType ||
        !feedback ||
        !experience
    ) {
        alert('Please fill in all fields before submitting.');
        return;
    }

    // Show confirmation popup after collecting feedback values
    alert('Thank you for your valuable feedback');

    // Populate the summary display elements with the submitted values
    document.getElementById('userName').innerHTML = username;
    document.getElementById('userAge').innerHTML = age;
    document.getElementById('userEmail').innerHTML = email;
    document.getElementById('userJob').innerHTML = job;
    document.getElementById('userDesignation').innerHTML = designation;
    document.getElementById('userProductChoice').innerHTML = productType;
    document.getElementById('userFeedback').innerHTML = feedback;
    document.getElementById('userExperienceDisplay').innerHTML = experience;

    // Reveal the user information summary container
    document.getElementById('userInfo').style.display = 'block';
}

// Attach click handler to submit the feedback form
submitButton.onclick = submitFeedback;

// Allow submitting feedback when pressing the Enter key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        submitFeedback();
    }
});