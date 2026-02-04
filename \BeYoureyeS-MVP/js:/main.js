document.addEventListener('DOMContentLoaded', () => {
    // default to English if no preference saved
    const savedLang = localStorage.getItem('site-lang') || 'en';
    document.documentElement.setAttribute('lang', savedLang);
});

function toggleLanguage() {
    const currentLang = document.documentElement.getAttribute('lang');
    const newLang = currentLang === 'en' ? 'zh' : 'en';
    
    document.documentElement.setAttribute('lang', newLang);
    localStorage.setItem('site-lang', newLang);
}