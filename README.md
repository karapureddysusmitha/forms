# Modern Signup Form

A beautiful, responsive signup form built with HTML, CSS, and JavaScript featuring comprehensive validation and modern UI design.

## Features

### 📝 Form Fields
- **Full Name**: Text input with validation (2-50 characters, letters only)
- **Email Address**: Email format validation
- **Date of Birth**: Age validation (13-100 years)
- **Gender**: Radio button selection (Male/Female/Other)
- **Mobile Number**: 10-digit number validation
- **Password**: Strong password requirements with strength indicator
- **Confirm Password**: Password matching validation
- **Captcha**: 6-character alphanumeric code with visual noise
- **Terms & Conditions**: Checkbox agreement

### ✨ UI/UX Features
- **Modern Design**: Glassmorphism effect with gradient background
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Real-time Validation**: Instant feedback as users type
- **Password Visibility Toggle**: Show/hide password functionality
- **Password Strength Indicator**: Visual feedback on password strength
- **Custom Form Controls**: Styled radio buttons and checkboxes
- **Smooth Animations**: CSS transitions and hover effects
- **Loading States**: Visual feedback during form submission
- **Success Messages**: Confirmation after successful submission

### 🔒 Validation Rules

#### Full Name
- Must be 2-50 characters long
- Only letters and spaces allowed
- Cannot be empty

#### Email Address
- Must be a valid email format
- Example: user@example.com

#### Date of Birth
- Must be a valid date
- Age must be between 13-100 years
- Cannot be in the future

#### Gender
- Must select one option (Male/Female/Other)

#### Mobile Number
- Must be exactly 10 digits
- Only numbers allowed
- No spaces or special characters

#### Password
- Minimum 8 characters
- Must contain at least:
  - 1 uppercase letter
  - 1 lowercase letter
  - 1 number
  - 1 special character (@$!%*?&)

#### Confirm Password
- Must match the password exactly

#### Captcha
- Must enter the exact 6-character code shown
- Case-insensitive
- Can refresh for new code

#### Terms & Conditions
- Must be checked to proceed

## 🚀 How to Use

1. **Open the form**: Open `index.html` in your web browser
2. **Fill in the details**: Complete all required fields
3. **Real-time validation**: See validation feedback as you type
4. **Submit the form**: Click "Create Account" when all fields are valid
5. **Success**: View the success message after submission

## 📁 File Structure

```
signup-form/
├── index.html          # Main HTML file
├── style.css           # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🛠️ Customization

### Colors
The form uses a purple gradient theme. To change colors, modify these CSS variables in `style.css`:

```css
/* Primary colors */
--primary-color: #667eea;
--secondary-color: #764ba2;
--error-color: #e74c3c;
--success-color: #27ae60;
```

### Validation Rules
To modify validation rules, edit the validation functions in `script.js`:

```javascript
// Example: Change minimum password length
function validatePassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/; // Changed to 10 characters
    return passwordRegex.test(password);
}
```

### Form Submission
The current implementation simulates form submission. To connect to a real backend:

1. Replace the `submitForm()` function in `script.js`
2. Add your API endpoint
3. Handle server responses appropriately

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Responsive Design

The form is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Technical Details

### Dependencies
- **Font Awesome**: Icons (loaded via CDN)
- **Google Fonts**: Poppins font family (loaded via CDN)

### JavaScript Features
- ES6+ syntax
- Event-driven validation
- DOM manipulation
- Form data handling
- Captcha generation
- Password strength calculation

### CSS Features
- CSS Grid and Flexbox
- CSS Custom Properties
- CSS Animations and Transitions
- Media Queries for responsiveness
- Glassmorphism effects

## 🎨 Design Features

- **Glassmorphism**: Semi-transparent background with blur effect
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Hover effects and transitions
- **Custom Form Controls**: Styled radio buttons and checkboxes
- **Visual Feedback**: Success/error states for all inputs
- **Loading States**: Animated loading spinner during submission

## 📞 Support

If you have any questions or need help customizing the form, feel free to ask!

## 📄 License

This project is open source and available under the MIT License. 