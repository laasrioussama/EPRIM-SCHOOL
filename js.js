

// EmailJS Inscription Form Handler
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("inscriptionForm");
  const submitBtn = document.getElementById("confirm-btn");
  const successModal = document.getElementById("success-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  // Close modal functionality
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", function () {
      successModal.classList.add("hidden");
      successModal.classList.remove("flex");
    });
  }

  if (form && submitBtn) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Loading state
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = "Envoi en cours...";
      submitBtn.disabled = true;

      // Collect form data - CORRECT IDs from HTML
      const formData = {
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        date_naissance: document.getElementById("date_naissance").value,
        niveau_etudes: document.getElementById("niveau_etudes").value,
        filiere: document.getElementById("filiere").value,
        email: document.getElementById("email").value,
        ville: document.getElementById("ville").value,
        telephone: document.getElementById("telephone").value,
      };

      // Send with EmailJS - REPLACE WITH YOUR ACTUAL IDs!
      emailjs
        .send("service_6bra4rx", "template_3j9tmq8", formData)
        .then(
          function (response) {
            console.log("EmailJS Success:", response.status, response.text);
            // Show success modal
            if (successModal) {
              successModal.classList.remove("hidden");
              successModal.classList.add("flex");
            }
            form.reset();
          },
          function (error) {
            console.log("EmailJS Failed:", error);
            alert("Erreur lors de l'envoi. Vérifiez vos IDs EmailJS.");
          },
        )
        .finally(function () {
          // Reset button
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        });
    });
  }
});
