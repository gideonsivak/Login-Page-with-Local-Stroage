// ==========================================
// படி 3.1: HTML உறுப்புகளை DOM மூலம் தேர்ந்தெடுத்தல் (DOM Selectors)
// ==========================================

// 1. Theme Toggle (Dark/Light Mode) உறுப்புகள்
const themeToggleBtn = document.getElementById('themeToggleBtn'); // Theme மாற்றும் பொத்தான்
const themeIcon = document.getElementById('themeIcon');             // நிலா/சூரியன் ஐகான்

// 2. Form மற்றும் Global Error உறுப்புகள்
const loginForm = document.getElementById('loginForm');           // லாகின் படிவம் (Form)
const globalError = document.getElementById('globalError');       // பொதுவான பிழைச் செய்தி பெட்டி

// 3. Email சார்ந்த உறுப்புகள்
const emailInput = document.getElementById('emailInput');         // மின்னஞ்சல் டைப் செய்யும் பெட்டி
const emailError = document.getElementById('emailError');         // மின்னஞ்சல் பிழைச் செய்தி காட்டும் இடம்

// 4. Password சார்ந்த உறுப்புகள்
const passwordInput = document.getElementById('passwordInput');   // கடவுச்சொல் டைப் செய்யும் பெட்டி
const togglePasswordBtn = document.getElementById('togglePasswordBtn'); // கண் ஐகான் பொத்தான்
const toggleIcon = document.getElementById('toggleIcon');         // கண் (Eye) ஐகான்
const passwordError = document.getElementById('passwordError');   // கடவுச்சொல் பிழைச் செய்தி காட்டும் இடம்

// 5. Password Strength Bar உறுப்புகள்
const strengthBar = document.getElementById('strengthBar');       // பலத்தைக் காட்டும் Progress Bar கோடு
const strengthText = document.getElementById('strengthText');     // Weak/Medium/Strong உரை காட்டும் இடம்

// 6. Checkbox & Button உறுப்புகள்
const rememberMeCheckbox = document.getElementById('rememberMeCheckbox'); // Remember me Box
const loginBtn = document.getElementById('loginBtn');             // லாகின் பொத்தான்
const btnText = document.getElementById('btnText');               // பொத்தானில் உள்ள "Login" உரை
const btnSpinner = document.getElementById('btnSpinner');         // சுழலும் Loading Spinner



// ==========================================
// படி 6.1: போலி பயனர் தரவு (Fake User Database)
// ==========================================

// சோதனைகாக நமது போலி தரவுத்தளத்தில் (Fake Database) ஒரு பயனரின் தகவலைச் சேமித்து வைக்கிறோம்
const mockUser = {
    email: 'gide@gmail.com',
    password: 'Gide@1234'
};




// ==========================================
// உதவிச் செயல்பாடுகள் (Helper Functions for Errors) MAIL AND PASSWORD
// ==========================================

// பிழைச் செய்தியைக் காட்டும் செயல்பாடு (showError)
// இந்த ஃபங்ஷனுக்கு 2 விஷயங்கள் அனுப்பப்பட வேண்டும்:
// 1. errorElement -> பிழை காட்ட வேண்டிய HTML பெட்டி (எ.கா: emailError)
// 2. message      -> காட்ட வேண்டிய உரை (எ.கா: 'மின்னஞ்சல் முகவரியை உள்ளிடவும்!')
function showError(errorElement, message) {

    // 1. errorElement உண்மையிலேயே HTML-ல் இருக்கிறதா எனச் சோதிக்கிறது.
    // (ஒருவேளை HTML-ல் அந்த ID இல்லையென்றால் Code Crash ஆவதைத் தடுக்கிறது)
    if (errorElement) {

        // 2. HTML பெட்டிக்குள் நாம் அனுப்பிய பிழைச் செய்தியை எழுதுகிறது.
        // எ.கா: <small id="emailError">மின்னஞ்சல் முகவரியை உள்ளிடவும்!</small>

        errorElement.textContent = message;      // பிழை உரையை அமைப்பது

        // 3. 'd-none' (display: none) என்ற CSS வகுப்பை (Class) நீக்குகிறது.
        // Bootstrap-ல் 'd-none' இருந்தால் மறைந்துவிடும். அதை நீக்கினால் திரையில் தோன்றும்!
        errorElement.classList.remove('d-none'); // மறைப்பை நீக்கிப் பிழையைக் காட்டுவது
    }
}

// பிழைச் செய்தியை மறைக்கும் செயல்பாடு
function clearError(errorElement) {
    if (errorElement) {
        errorElement.textContent = '';          // பிழை உரையை நீக்குவது
        errorElement.classList.add('d-none');   // பிழையை மீண்டும் மறைப்பது
    }
}



// ==========================================
// படி 4.1: மின்னஞ்சல் சரிபார்ப்பு (Email Validation Functions)
// ==========================================

// Email சரியான அமைப்பில் உள்ளதா என Regex மூலம் சோதிக்கும் உதவிச் செயல்பாடு (Helper Function)
function isValidEmail(email) {

    // 1. Email வடிவத்தை வரையறுக்கும் Regex (Regular Expression) விதி
    // (அதாவது: எழுத்துக்கள் + @ + எழுத்துக்கள் + . + எழுத்துக்கள் என்ற வரிசையில் இருக்க வேண்டும்)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 2. பயனர் அடித்த Email-ல் உள்ள தேவையில்லாத வெளி இடைவெளிகளைத் நீக்குகிறது (trim)
    const trimmedEmail = email.trim();

    // 3. Email-ல் உள்ள அனைத்து எழுத்துக்களையும் சிறிய எழுத்துக்களாக (Lowercase) மாற்றுகிறது
    const cleanEmail = trimmedEmail.toLowerCase();

    // 4. சுத்தம் செய்யப்பட்ட Email, Regex விதிகளுக்கு உட்பட்டு சரியாக இருக்கிறதா எனச் சோதித்து true அல்லது false எனத் தரும்
    return emailRegex.test(cleanEmail);
}


// மின்னஞ்சல் பெட்டியை முழுமையாகச் சரிபார்க்கும் முதன்மைச் செயல்பாடு
function validateEmailInput() {

    // 1. மின்னஞ்சல் பெட்டியில் பயனர் அடித்துள்ள உரையை எடுத்து இடைவெளிகளை நீக்கிச் சிறிய எழுத்துக்களாக மாற்றுகிறது
    const emailValue = emailInput.value.trim().toLowerCase();

    // 2. பயனர் மாற்றிய அதே சுத்தமான Email-ஐ மீண்டும் அந்த உள்ளீட்டுப் பெட்டியிலேயே (Input Box) மாற்றியமைக்கிறது
    emailInput.value = emailValue;

    // 3. மின்னஞ்சல் பெட்டி காலியாக உள்ளதா எனச் சோதிக்கிறது
    if (emailValue === '') {

        // காலியாக இருந்தால் பிழைச் செய்தியைக் காட்டுகிறது
        showError(emailError, 'மின்னஞ்சல் முகவரியை உள்ளிடவும்!');

        // சரிபார்ப்பு தோல்வி அடைந்தது என்பதால் false எனத் திருப்பியனுப்புகிறது
        return false;
    }
    // 4. மின்னஞ்சல் சரியான வடிவத்தில் இல்லையா எனச் சோதிக்கிறது (isValidEmail செயல்பாட்டை அழைத்து)
    else if (!isValidEmail(emailValue)) {

        // தவறான வடிவமாக இருந்தால் பிழைச் செய்தியைக் காட்டுகிறது
        showError(emailError, 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் (எ.கா: user@example.com)!');

        // சரிபார்ப்பு தோல்வி அடைந்தது என்பதால் false எனத் திருப்பியனுப்புகிறது
        return false;
    }
    // 5. மின்னஞ்சல் அனைத்தும் சரியாக இருந்தால்
    else {

        // பழைய பிழைச் செய்தி ஏதேனும் இருந்தால் அதை மறைக்கிறது
        clearError(emailError);

        // சரிபார்ப்பு வெற்றி பெற்றதால் true எனத் திருப்பியனுப்புகிறது
        return true;
    }
}





// ==========================================
// படி 4.2: Real-time Password Strength Indicator
// ==========================================

// பாஸ்வேர்ட் பெட்டியில் பயனர் தட்டச்சு செய்யும் ஒவ்வொரு முறையும் இந்த Event இயங்கும்
passwordInput.addEventListener('input', function () {

    // பயனர் பாஸ்வேர்ட் பெட்டியில் அடித்துள்ள தற்போதைய உரையை 'value' என்ற வேரியபிளில் எடுக்கிறது
    const value = passwordInput.value;

    // பாஸ்வேர்ட்டின் பலத்தைக் கணக்கிட 'score' என்ற மாறியில் ஆரம்ப மதிப்பாக 0 வைக்கிறது
    let score = 0;

    // 1. பாஸ்வேர்ட்டின் நீளம் 8 அல்லது அதற்கு மேல் இருந்தால் score-ஐ 1 உயர்த்துகிறது
    if (value.length >= 8) score++;

    // 2. பாஸ்வேர்ட்டில் குறைந்தபட்சம் ஒரு பேரெழுத்து (Uppercase A-Z) இருந்தால் score-ஐ 1 உயர்த்துகிறது
    if (/[A-Z]/.test(value)) score++;

    // 3. பாஸ்வேர்ட்டில் குறைந்தபட்சம் ஒரு சிற்றெழுத்து (Lowercase a-z) இருந்தால் score-ஐ 1 உயர்த்துகிறது
    if (/[a-z]/.test(value)) score++;

    // 4. பாஸ்வேர்ட்டில் குறைந்தபட்சம் ஒரு எண் (Number 0-9) இருந்தால் score-ஐ 1 உயர்த்துகிறது
    if (/[0-9]/.test(value)) score++;

    // 5. பாஸ்வேர்ட்டில் குறைந்தபட்சம் ஒரு சிறப்பு குறியீடு (@, #, $ போன்றவை) இருந்தால் score-ஐ 1 உயர்த்துகிறது
    if (/[^A-Za-z0-9]/.test(value)) score++;

    // பாஸ்வேர்ட் பெட்டி காலியாக உள்ளதா (எழுத்துக்களின் எண்ணிக்கை 0-வா) எனச் சோதிக்கிறது
    if (value.length === 0) {

        // Progress Bar கோட்டின் அகலத்தை 0 சதவீதமாக மாற்றி கோட்டை மறைக்கிறது
        strengthBar.style.width = '0%';

        // Progress bar-ல் உள்ள வண்ண வகுப்புகளை நீக்கி சாதாரண வகுப்பாக மாற்றுகிறது
        strengthBar.className = 'progress-bar';

        // Weak / Strong என்று எழுதியிருந்த உரையை நீக்கி காலியாக்குகிறது
        strengthText.textContent = '';
    }
    // பெறப்பட்ட மதிப்பெண் 1 அல்லது 2 ஆக இருந்தால் (பலவீனமான பாஸ்வேர்ட்)
    else if (score <= 2) {

        // Progress bar-ன் அகலத்தை 33 சதவீதமாக உயர்த்துகிறது
        strengthBar.style.width = '33%';

        // Progress bar-க்கு சிவப்பு நிற வகுப்பைச் (bg-danger) சேர்க்கிறது
        strengthBar.className = 'progress-bar bg-danger';

        // 'Weak Password (பலவீனமானது)' என்ற உரையை அடியில் எழுதுகிறது
        strengthText.textContent = 'Weak Password (பலவீனமானது)';

        // அந்த உரைக்குச் சிவப்பு நிறத்தையும் சிறிய எழுத்து வடிவத்தையும் வகுப்பாகத் தருகிறது
        strengthText.className = 'text-danger small mt-1 d-block';
    }
    // பெறப்பட்ட மதிப்பெண் 3 அல்லது 4 ஆக இருந்தால் (நடுத்தரமான பாஸ்வேர்ட்)
    else if (score <= 4) {

        // Progress bar-ன் அகலத்தை 66 சதவீதமாக உயர்த்துகிறது
        strengthBar.style.width = '66%';

        // Progress bar-க்கு மஞ்சள் நிற வகுப்பைச் (bg-warning) சேர்க்கிறது
        strengthBar.className = 'progress-bar bg-warning';

        // 'Medium Password (நடுத்தரமானது)' என்ற உரையை அடியில் எழுதுகிறது
        strengthText.textContent = 'Medium Password (நடுத்தரமானது)';

        // அந்த உரைக்கு மஞ்சள் நிறத்தையும் சிறிய எழுத்து வடிவத்தையும் வகுப்பாகத் தருகிறது
        strengthText.className = 'text-warning small mt-1 d-block';
    }
    // 5 விதிகளும் சரியாக பூர்த்தியாகி மதிப்பெண் 5 பெற்றிருந்தால் (மிகப் பலமான பாஸ்வேர்ட்)
    else {

        // Progress bar-ன் அகலத்தை 100 சதவீதமாக உயர்த்துகிறது
        strengthBar.style.width = '100%';

        // Progress bar-க்கு பச்சை நிற வகுப்பைச் (bg-success) சேர்க்கிறது
        strengthBar.className = 'progress-bar bg-success';

        // 'Strong Password (மிகப் பலமானது)' என்ற உரையை அடியில் எழுதுகிறது
        strengthText.textContent = 'Strong Password (மிகப் பலமானது)';

        // அந்த உரைக்குப் பச்சை நிறத்தையும் சிறிய எழுத்து வடிவத்தையும் வகுப்பாகத் தருகிறது
        strengthText.className = 'text-success small mt-1 d-block';
    }
});



// ==========================================
// கடவுச்சொல் சரிபார்ப்பு (Password Validation Function)
// ==========================================

// Submit செய்யும்போது கடவுச்சொல் பெட்டி காலியாக உள்ளதா எனச் சோதிக்கும் செயல்பாடு
function validatePasswordInput() {

    // 1. பாஸ்வேர்ட் பெட்டியில் பயனர் அடித்துள்ள உரையை எடுத்து ஒரு மாறியில் சேமிக்கிறது
    const passwordValue = passwordInput.value;

    // 2. பாஸ்வேர்ட் பெட்டி காலியாக உள்ளதா எனச் சோதிக்கிறது
    if (passwordValue === '') {

        // காலியாக இருந்தால் சிவப்பு நிறப் பிழைச் செய்தியைக் காட்டுகிறது
        showError(passwordError, 'கடவுச்சொல்லை உள்ளிடவும்!');

        // சரிபார்ப்பு தோல்வி அடைந்ததால் false எனத் திருப்பியனுப்புகிறது
        return false;
    }
    // 3. பாஸ்வேர்ட் சரியாக உள்ளிடப்பட்டிருந்தால்
    else {

        // பழைய பிழைச் செய்தி ஏதேனும் இருந்தால் அதை நீக்குகிறது
        clearError(passwordError);

        // சரிபார்ப்பு வெற்றி பெற்றதால் true எனத் திருப்பியனுப்புகிறது
        return true;
    }
}




// ==========================================
// படிவம் Submit ஆகும்போது இயங்கும் முதன்மைப் பகுதி
// ==========================================

loginForm.addEventListener('submit', function (e) {
    // 1. பக்கம் Refresh ஆவதைத் தடுக்கிறது
    e.preventDefault();

    // 2. மின்னஞ்சலைச் சரிபார்க்கிறது
    const isEmailValid = validateEmailInput();

    // 3. கடவுச்சொல்லைச் சரிபார்க்கிறது
    const isPasswordValid = validatePasswordInput();




// ==========================================
// படி 6: போலி சேவையகம் மற்றும் வாக்குறுதிகள் (Simulated Auth & Promise)
// ==========================================

    // 2. இரண்டும் சரியாக இருந்தால் மட்டுமே Server-க்கு அனுப்புவது போல் தொடங்கும்
    if (isEmailValid && isPasswordValid) {

        // --- படி 6.2: Loading நிலையை இயக்குவது ---
        // லாகின் பொத்தானை முடக்குகிறது (பயனர் மீண்டும் மீண்டும் அழுத்தாமல் இருக்க)
        loginBtn.disabled = true;

        // "Login" உரையை "செயலாக்கப்படுகிறது..." என மாற்றுகிறது
        btnText.textContent = 'செயலாக்கப்படுகிறது...';

        // சுழலும் Spinner-ஐக் காட்டுகிறது
        btnSpinner.classList.remove('d-none');

        // பழைய பொதுவான பிழைச் செய்திகள் இருந்தால் அதை மறைக்கிறது
        clearError(globalError);

        // பயனர் உள்ளீடு செய்த மின்னஞ்சல் மற்றும் கடவுச்சொல்
        const enteredEmail = emailInput.value;
        const enteredPassword = passwordInput.value;

        // --- Fake Server Request (Promise) ---
        const fakeApiCall = new Promise((resolve, reject) => {

            // setTimeout மூலம் 2 வினாடி (2000 milliseconds) தாமதம் செய்யப்படுகிறது
            setTimeout(() => {

                // படி 6.3: பயனர் அடித்த தகவலும் நமது Fake Data-வும் சரியானதா எனச் சோதிக்கிறது
                if (enteredEmail === mockUser.email && enteredPassword === mockUser.password) {
                    resolve("வெற்றிகரமாக உள்நுழைந்துவிட்டீர்கள்!"); // வெற்றி
                } else {
                    reject("தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்!"); // தோல்வி
                }

            }, 2000); // 2 வினாடிகள் தாமதம்
        });

        // --- Promise முடிவைக் கையாளுவது ---
        fakeApiCall
            .then((successMessage) => {
                // லாகின் வெற்றி அடைந்தால்
                console.log("SUCCESS:", successMessage);
                alert(successMessage);

                // (விரும்பினால் படிவம் முழுவதையும் காலியாக்கலாம்)
                loginForm.reset();
            })
            .catch((errorMessage) => {
                // லாகின் தோல்வி அடைந்தால்
                console.error("ERROR:", errorMessage);

                // பொதுவான பிழைப் பெட்டியில் (globalError) பிழைச் செய்தியைக் காட்டுகிறது
                showError(globalError, errorMessage);
            })
            .finally(() => {
                // வெற்றி அல்லது தோல்வி எதுவாக இருந்தாலும் Loading-ஐ நிறுத்திப் பொத்தானைப் பழையநிலைக்குக் கொண்டுவருவது
                loginBtn.disabled = false;
                btnText.textContent = 'Login';
                btnSpinner.classList.add('d-none');
            });
    }
});





// ==========================================
// படி 5.1: பாஸ்வேர்ட் பார்வைத் தன்மை மாற்றி (Password Visibility Toggle)
// ==========================================

// 1. கண் ஐகான் பொத்தானைக் (togglePasswordBtn) கிளிக் செய்யும் போது இந்த Event இயங்கும்
togglePasswordBtn.addEventListener('click', function () {

    // 2. பாஸ்வேர்ட் பெட்டியின் தற்போதைய 'type' பண்பைப் பெறுகிறது ('password' அல்லது 'text')
    const currentType = passwordInput.getAttribute('type');

    // 3. தற்போதைய type 'password'-ஆக இருந்தால் (பாஸ்வேர்ட் புள்ளிகளாக மறைந்திருந்தால்)
    if (currentType === 'password') {

        // type-ஐ 'text'-ஆக மாற்றுகிறது (இதனால் பாஸ்வேர்ட் எழுத்துக்களாகத் தெரியும்)
        passwordInput.setAttribute('type', 'text');

        // கண் ஐகானை "கோடிட்ட கண்" (Eye Slash) ஐகானாக மாற்றுகிறது
        toggleIcon.className = 'bi bi-eye-slash';
    }
    // 4. ஒருவேளை type 'text'-ஆக இருந்தால் (பாஸ்வேர்ட் ஏற்கெனவே தெரிந்திருந்தால்)
    else {

        // type-ஐ மீண்டும் 'password'-ஆக மாற்றுகிறது (மீண்டும் புள்ளிகளாக மறைந்துவிடும்)
        passwordInput.setAttribute('type', 'password');

        // ஐகானை மீண்டும் சாதாரண "திறந்த கண்" (Eye) ஐகானாக மாற்றுகிறது
        toggleIcon.className = 'bi bi-eye';
    }
});


// ==========================================
// படி 5.2: இருள்/வெளிச்ச பயன்முறை மாற்றி (Dark / Light Mode Toggle)
// ==========================================

// 1. தீம் பொத்தானை (themeToggleBtn) கிளிக் செய்யும் போது இந்த Event இயங்கும்
themeToggleBtn.addEventListener('click', function () {

    // 2. <body> டேக்கில் 'dark-mode' என்ற Class இருந்தால் நீக்கும், இல்லையென்றால் சேர்க்கும் (toggle)
    document.body.classList.toggle('dark-mode');

    // 3. தற்போது Body-யில் 'dark-mode' Class உள்ளதா எனச் சோதிக்கிறது (true/false)
    const isDarkMode = document.body.classList.contains('dark-mode');

    // 4. Dark Mode ஆன் ஆகியிருந்தால் (isDarkMode === true)
    if (isDarkMode) {
        // நிலா ஐகானைச் சூரியன் (Sun) ஐகானாக மாற்றுகிறது (மீண்டும் Light Mode-க்கு மாற வசதியாக)
        themeIcon.className = 'bi bi-sun-fill';
    }
    // 5. Light Mode-ல் இருந்தால் (isDarkMode === false)
    else {
        // ஐகானை மீண்டும் நிலா (Moon) ஐகானாக மாற்றுகிறது
        themeIcon.className = 'bi bi-moon-fill';
    }
});