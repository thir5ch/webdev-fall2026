const publicKey = "HNKGLyDt3SnwEd5bA";
const serviceID = "service_cabx4qj";
const templateID = "template_45ujc0q";

emailjs.init(publicKey);

const name = document.getElementById("user_name");
const email = document.getElementById("user_email");  
const message = document.getElementById("user_message");
const submit = document.getElementById("submit-btn");

function sendEmail() {
    if(email.value == "" || name.value == "" || message.value == "")
    {
        alert("please fill in all the fields.");
        return;
    }

    submit.innerText = "Just a moment..."

    const inputs = {
        to_name: "theo",
        from_name: name.value,
        email: email.value,
        message: message.value,

    };

    emailjs.send(serviceID, templateID, inputs)
    .then(() => { // what do to when the email sends successffuly
    submit.innerText = "Message sent successfully!"

    name.value = "";
    email.value = "";
    message.value = "";

    })
    .catch((error) => { // what do to if the email is not successful
        console.log(error);
        submit.innerText = "Something went wrong."
    });

}