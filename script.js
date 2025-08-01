// Global variables
let captchaText = '';
let isFormValid = false;

// DOM elements
const form = document.getElementById('signupForm');
const submitBtn = document.querySelector('.submit-btn');

// Initialize the form
document.addEventListener('DOMContentLoaded', function() {
    generateCaptcha();
    setupFormValidation();
    setupRealTimeValidation();
    
    // Add mobile number formatting
    const mobileInput = document.getElementById('mobile');
    if (mobileInput) {
        mobileInput.addEventListener('input', function() {
            formatMobileNumber(this);
        });
    }
    

});

// Generate captcha
function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    captchaText = '';
    
    for (let i = 0; i < 6; i++) {
        captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    const captchaDisplay = document.getElementById('captchaDisplay');
    captchaDisplay.textContent = captchaText;
    
    // Add some visual noise to make it harder to read
    captchaDisplay.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
    captchaDisplay.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
}





// Validation functions
function validateFullName(name) {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(name.trim());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateDOB(dob) {
    if (!dob) return false;
    
    const selectedDate = new Date(dob);
    const today = new Date();
    const minAge = 13;
    const maxAge = 100;
    
    const age = today.getFullYear() - selectedDate.getFullYear();
    const monthDiff = today.getMonth() - selectedDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < selectedDate.getDate())) {
        age--;
    }
    
    return age >= minAge && age <= maxAge;
}

function validateGender() {
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    return Array.from(genderInputs).some(input => input.checked);
}

function validateMobile(mobile) {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile.replace(/\s/g, ''));
}





function validateCaptcha(userInput) {
    return userInput.toUpperCase() === captchaText;
}

function validateTerms() {
    return document.getElementById('terms').checked;
}

// Show/hide error messages
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputElement = document.getElementById(elementId.replace('Error', ''));
    
    errorElement.textContent = message;
    inputElement.classList.add('error');
    inputElement.classList.remove('success');
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    const inputElement = document.getElementById(elementId.replace('Error', ''));
    
    errorElement.textContent = '';
    inputElement.classList.remove('error');
    inputElement.classList.add('success');
}

// Real-time validation
function setupRealTimeValidation() {
    if (!form) return;
    
    const inputs = form.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrorOnInput);
    });
    
    // Special handling for radio buttons
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    genderInputs.forEach(input => {
        input.addEventListener('change', () => validateField({ target: { name: 'gender' } }));
    });
    
    // Special handling for checkbox
    const termsCheckbox = document.getElementById('terms');
    if (termsCheckbox) {
        termsCheckbox.addEventListener('change', () => validateField({ target: { name: 'terms' } }));
    }
}

function validateField(event) {
    const fieldName = event.target.name;
    const value = event.target.value;
    
    switch (fieldName) {
        case 'fullName':
            if (!validateFullName(value)) {
                showError('fullNameError', 'Please enter a valid full name (2-50 characters, letters only)');
            } else {
                hideError('fullNameError');
            }
            break;
            
        case 'email':
            if (!validateEmail(value)) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                hideError('emailError');
            }
            break;
            
        case 'dob':
            if (!validateDOB(value)) {
                showError('dobError', 'Please enter a valid date of birth (age 13-100)');
            } else {
                hideError('dobError');
            }
            break;
            
        case 'gender':
            if (!validateGender()) {
                showError('genderError', 'Please select your gender');
            } else {
                hideError('genderError');
            }
            break;
            
        case 'mobile':
            if (!validateMobile(value)) {
                showError('mobileError', 'Please enter a valid 10-digit mobile number');
            } else {
                hideError('mobileError');
            }
            break;
            

            

            
        case 'captcha':
            if (!validateCaptcha(value)) {
                showError('captchaError', 'Incorrect captcha code');
            } else {
                hideError('captchaError');
            }
            break;
            
        case 'terms':
            if (!validateTerms()) {
                showError('termsError', 'Please accept the terms and conditions');
            } else {
                hideError('termsError');
            }
            break;
    }
}

function clearErrorOnInput(event) {
    const fieldName = event.target.name;
    const errorElementId = fieldName + 'Error';
    const errorElement = document.getElementById(errorElementId);
    
    if (errorElement && errorElement.textContent) {
        errorElement.textContent = '';
        event.target.classList.remove('error');
    }
}

// Form validation setup
function setupFormValidation() {
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Validate all fields
    const formData = new FormData(form);
    let isValid = true;
    
    // Validate each field
    const validations = [
        { field: 'fullName', value: formData.get('fullName'), validator: validateFullName, errorId: 'fullNameError', message: 'Please enter a valid full name' },
        { field: 'email', value: formData.get('email'), validator: validateEmail, errorId: 'emailError', message: 'Please enter a valid email address' },
        { field: 'dob', value: formData.get('dob'), validator: validateDOB, errorId: 'dobError', message: 'Please enter a valid date of birth' },
        { field: 'gender', value: null, validator: validateGender, errorId: 'genderError', message: 'Please select your gender' },
        { field: 'mobile', value: formData.get('mobile'), validator: validateMobile, errorId: 'mobileError', message: 'Please enter a valid mobile number' },


        { field: 'captcha', value: formData.get('captcha'), validator: validateCaptcha, errorId: 'captchaError', message: 'Incorrect captcha code' },
        { field: 'terms', value: null, validator: validateTerms, errorId: 'termsError', message: 'Please accept the terms and conditions' }
    ];
    
    validations.forEach(validation => {
        if (!validation.validator(validation.value)) {
            showError(validation.errorId, validation.message);
            isValid = false;
        } else {
            hideError(validation.errorId);
        }
    });
    
    if (isValid) {
        submitForm(formData);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// Submit form
function submitForm(formData) {
    if (!submitBtn) return;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    
    // Simulate API call
    setTimeout(() => {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <strong>Account created successfully!</strong><br>
            Welcome ${formData.get('fullName')}! Your account has been created.
        `;
        
        // Insert success message at the top of the form
        if (form) {
            form.insertBefore(successMessage, form.firstChild);
            successMessage.style.display = 'block';
            
            // Reset form
            form.reset();
            generateCaptcha();
        }
        
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Create Account';
        
        // Clear all error states
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
        document.querySelectorAll('input').forEach(input => {
            input.classList.remove('error', 'success');
        });
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.remove();
            }
        }, 5000);
        
    }, 2000);
}

// Additional utility functions
function formatMobileNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    input.value = value;
}

 