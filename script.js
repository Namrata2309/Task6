document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitButton = form.querySelector('button[type="submit"]');

    // Error display functions
    function showError(input, message) {
        const errorDiv = document.getElementById(input.id + 'Error');
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
        input.style.borderColor = '#e74c3c';
    }

    function clearError(input) {
        const errorDiv = document.getElementById(input.id + 'Error');
        errorDiv.textContent = '';
        errorDiv.classList.remove('show');
        input.style.borderColor = '#e0e0e0';
    }

    // Validation functions
    function validateName(name) {
        const nameRegex = /^[a-zA-Z\s]{2,30}$/;
        return nameRegex.test(name.trim());
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    function validateMessage(message) {
        return message.trim().length >= 10;
    }

    // Real-time validation
    nameInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
            clearError(this);
        } else if (!validateName(this.value)) {
            showError(this, 'Please enter a valid name (2-30 characters, letters only)');
        } else {
            clearError(this);
        }
    });

    emailInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
            clearError(this);
        } else if (!validateEmail(this.value)) {
            showError(this, 'Please enter a valid email address');
        } else {
            clearError(this);
        }
    });

    messageInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
            clearError(this);
        } else if (!validateMessage(this.value)) {
            showError(this, 'Message must be at least 10 characters long');
        } else {
            clearError(this);
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Clear previous success message
        document.getElementById('successMessage').style.display = 'none';

        // Validate all fields
        if (!validateName(nameInput.value)) {
            showError(nameInput, 'Please enter a valid name (2-30 characters, letters only)');
            isValid = false;
        }

        if (!validateEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        if (!validateMessage(messageInput.value)) {
            showError(messageInput, 'Message must be at least 10 characters long');
            isValid = false;
        }

        if (isValid) {
            // Show loading state
            submitButton.classList.add('loading');
            submitButton.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Hide loading state
                submitButton.classList.remove('loading');
                submitButton.disabled = false;

                // Show success message
                const successMessage = document.getElementById('successMessage');
                successMessage.textContent = 'Thank you! Your message has been sent successfully.';
                successMessage.style.display = 'block';

                // Clear form
                form.reset();

                // Clear success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        }
    });
});
