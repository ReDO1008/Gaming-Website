document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const password = document.getElementById('password');
    const confirm_password = document.getElementById('confirm_password');
    const dob = document.getElementById('dob');

    function validatePassword() {
        if (password.value !== confirm_password.value) {
            confirm_password.setCustomValidity("Passwords don't match");
        } else {
            confirm_password.setCustomValidity('');
        }
    }

    function validateDOB() {
        const dobValue = dob.value.split('/');
        const day = parseInt(dobValue[0]);
        const month = parseInt(dobValue[1]) - 1; // Month is zero-based in JavaScript Date
        const year = parseInt(dobValue[2]);
        const birthDate = new Date(year, month, day);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (age < 18) {
            dob.setCustomValidity("You must be at least 18 years old.");
        } else {
            dob.setCustomValidity('');
        }
    }

    password.onchange = validatePassword;
    confirm_password.onkeyup = validatePassword;
    dob.onchange = validateDOB;

    contactForm.addEventListener('submit', function(event) {
        validateDOB();
        validatePassword();

        if (!contactForm.checkValidity()) {
            event.preventDefault();
            alert("Please fill out all required fields and ensure all fields are valid.");
        }
    });
});
