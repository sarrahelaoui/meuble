// === CHANGEMENT COULEUR (exercice prof) ===
function mouseDown(elem) {
    elem.style.color = "green";
}
function mouseUp(elem) {
    elem.style.color = "red";
}


// === GLOBALS ===
let currentQtyId = "";
let basePrice = 0;


// === QUANTITY ===
function changeQuantity(id, action) {
    let input = document.getElementById(id);
    let val = parseInt(input.value);

    if (action === "plus") val++;
    if (action === "minus" && val > 1) val--;

    input.value = val;

    // sync modal quantity + update price
    if (id === currentQtyId) {
        document.getElementById("modalQty").value = val;
        document.getElementById("modalPrice").innerText = basePrice * val;
    }
}


// === MODAL ===
function openModal(name, description, price, qtyId) {
    currentQtyId = qtyId;
    basePrice = price;

    let qty = parseInt(document.getElementById(qtyId).value);

    document.getElementById("modalTitle").innerText = name;
    document.getElementById("modalDescription").innerText = description;
    document.getElementById("modalQty").value = qty;

    // total price
    document.getElementById("modalPrice").innerText = basePrice * qty;

    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("modal");
    if (event.target === modal) modal.style.display = "none";
};


// === UPDATE PRICE WHEN TYPING QUANTITY IN MODAL ===
document.addEventListener("DOMContentLoaded", () => {
    const modalQty = document.getElementById("modalQty");

    modalQty.addEventListener("input", function() {
        let qty = parseInt(this.value);
        if (qty < 1) qty = 1;

        this.value = qty;

        // update main quantity
        document.getElementById(currentQtyId).value = qty;

        // update modal price
        document.getElementById("modalPrice").innerText = basePrice * qty;
    });
});


// === CONTACT FORM ===
function controle(f){
    if (f.nom.value==''){
        alert('Remplir le champ nom !');
        f.nom.focus();
        return false;
    }
    if (f.prenom.value==''){
        alert('Remplir le champ prénom !');
        f.prenom.focus();
        return false;
    }
    if (f.email.value.indexOf('@') < 0){
        alert('Merci de vérifier votre email !');
        f.email.focus();
        return false;
    }
    return true;
}



// === AUTO SCROLL IMAGES ===
function autoScroll() {
    let container = document.querySelector('.scroll-images');
    if (!container) return;

    let scrollWidth = container.scrollWidth - container.clientWidth;
    let currentScroll = 0;

    setInterval(() => {
        currentScroll += 350;
        if (currentScroll > scrollWidth) currentScroll = 0;

        container.scrollTo({ left: currentScroll, behavior: "smooth" });
    }, 3000);
}

window.onload = autoScroll;



// script.js

// Initialisation EmailJS avec ta clé publique
emailjs.init("4McxpZAYaVHQdJiUa"); // Public Key

// Récupération du formulaire
const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    // Préparer les valeurs à envoyer
    const templateParams = {
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        email: document.getElementById("email").value,
        message: document.getElementById("commentaire").value,
        subject: "Nouveau message depuis le site web"
    };

    // Envoyer l'email via EmailJS
    emailjs.send("service_w6632wu", "template_j30d735", templateParams)
        .then(function(response) {
            alert("Message envoyé avec succès !");
            form.reset(); // Réinitialise le formulaire
        }, function(error) {
            alert("Erreur lors de l'envoi : " + JSON.stringify(error));
        });
});
