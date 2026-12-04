// Toggle Language Functionality between English and Khmer
let currentLang = 'en';

function toggleLanguage() {
    const enElements = document.querySelectorAll('.en-text');
    const khElements = document.querySelectorAll('.kh-text');
    const langBtn = document.getElementById('lang-btn');

    if (currentLang === 'en') {
        enElements.forEach(el => el.style.display = 'none');
        khElements.forEach(el => el.style.display = 'block');
        langBtn.innerHTML = '🇬🇧 English';
        document.documentElement.lang = 'km';
        currentLang = 'kh';
    } else {
        enElements.forEach(el => el.style.display = 'block');
        khElements.forEach(el => el.style.display = 'none');
        langBtn.innerHTML = '🇰🇭 ខ្មែរ';
        document.documentElement.lang = 'en';
        currentLang = 'en';
    }
}

// Handle Squad Contact Form Submission
function handleSquadContactSubmit(event) {
    event.preventDefault();

    const playerName = document.getElementById('player-name').value.trim();
    const playerContact = document.getElementById('player-contact').value.trim();
    const playerGroup = document.getElementById('player-group').value;
    const preferredPosition = document.getElementById('preferred-position').value;
    const squadMessage = document.getElementById('squad-message').value.trim();

    console.log('=== HUOKAING THARA FC SQUAD INQUIRY ===', {
        language: currentLang,
        playerName,
        playerContact,
        playerGroup,
        preferredPosition,
        squadMessage
    });

    const form = document.getElementById('squad-contact-form');
    const confirmation = document.getElementById('squad-confirmation');
    if (form) form.style.display = 'none';
    if (confirmation) confirmation.style.display = 'block';
}

// Reset Squad Contact Form
function resetSquadContactForm() {
    const form = document.getElementById('squad-contact-form');
    const confirmation = document.getElementById('squad-confirmation');
    if (form) {
        form.reset();
        form.style.display = 'block';
    }
    if (confirmation) {
        confirmation.style.display = 'none';
    }
}
