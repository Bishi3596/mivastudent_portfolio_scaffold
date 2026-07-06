/* ==========================================
   CONTACT.JS
   Contact Form Validation
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    const formMessage = document.getElementById("formMessage");

    /* ==========================
       EMAIL VALIDATION
    ========================== */

    function validEmail(emailAddress){

        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return regex.test(emailAddress);

    }

    /* ==========================
       SHOW ERROR
    ========================== */

    function showError(input){

        input.classList.add("error");
        input.classList.remove("success");

    }

    /* ==========================
       SHOW SUCCESS
    ========================== */

    function showSuccess(input){

        input.classList.remove("error");
        input.classList.add("success");

    }

    /* ==========================
       RESET FORM STYLES
    ========================== */

    function clearStyles(){

        [name,email,subject,message].forEach(field=>{

            field.classList.remove("error");
            field.classList.remove("success");

        });

    }

    /* ==========================
       FORM SUBMIT
    ========================== */

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        clearStyles();

        let valid = true;

        // Name

        if(name.value.trim().length < 3){

            showError(name);

            valid = false;

        }else{

            showSuccess(name);

        }

        // Email

        if(!validEmail(email.value.trim())){

            showError(email);

            valid = false;

        }else{

            showSuccess(email);

        }

        // Subject

        if(subject.value.trim().length < 3){

            showError(subject);

            valid = false;

        }else{

            showSuccess(subject);

        }

        // Message

        if(message.value.trim().length < 10){

            showError(message);

            valid = false;

        }else{

            showSuccess(message);

        }

        if(!valid){

            formMessage.style.color = "#dc2626";

            formMessage.textContent =
            "Please correct the highlighted fields.";

            return;

        }

        // Success

        formMessage.style.color = "#16a34a";

        formMessage.textContent =
        "✅ Thank you! Your message has been received.";

        form.reset();

        clearStyles();

    });

});