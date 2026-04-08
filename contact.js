
    // Initialize Animations on Scroll
    AOS.init({
        once: true,
        offset: 100
    });

    // Typing Effect Logic
    new Typed('#typed-text', {
        strings: [
            'Votre avenir commence ici',
            'Devenez Développeur Pro',
            'Expertise ET Excellence',
            'Votre réussite C est la notre'
        ],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });







    /**
 * EPRIM Contact Controller - High-End UI/UX
 * Developed by: Admin Oussama | ScaleUp.ma
 */

(function() {
    // 1. Initialisation - Beddel had l-key b l-Public Key dialk mn EmailJS
    emailjs.init("od5kyK1k-lEegurUT"); 
})();

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Bach l-page ma-t-Refresh-ach

    // Feedback visual f l-bouton
    const btn = this.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = "Traitement en cours...";
    btn.disabled = true;

    // Preparation dial l-data bach n-khdmou biha f l-alert
    const userName = document.getElementById('from_name').value;

    // 2. L-Envoi via EmailJS
    // 'service_xxxx' = Service ID dialk
    // '1ud37gn' = Template ID dialk
    emailjs.sendForm('service_6bra4rx', 'template_wbyzm5a', this)
        .then(function() {
            
            Swal.fire({
                title: 'Message Envoyé !',
                text: 'Merci ' + userName + ', vérifiez votre boîte Gmail pour la confirmation.',
                icon: 'success',
                background: '#ffffff',
                color: '#003366', // Bleu EPRIM
                confirmButtonColor: '#E31E24', // Rouge EPRIM
                confirmButtonText: 'D’ACCORD',
                buttonsStyling: true,
                customClass: {
                    popup: 'rounded-[2rem] shadow-2xl border-2 border-slate-50',
                    confirmButton: 'rounded-xl px-10 py-3 font-bold uppercase tracking-widest'
                },
                showClass: {
                    popup: 'animate__animated animate__zoomIn'
                }
            });

            document.getElementById('contactForm').reset(); // Khwi l-formulaire
        }, function(error) {
            // ERROR: Alert dial l-khata
            Swal.fire({
                title: 'Erreur !',
                text: 'Impossible d’envoyer le message. Vérifiez votre connexion.',
                icon: 'error',
                confirmButtonColor: '#003366'
            });
            console.log('FAILED...', error);
        })
        .finally(() => {
            // Rjja3 l-bouton kima kan
            btn.innerText = originalText;
            btn.disabled = false;
        });
});