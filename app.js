


const form = document.getElementById("profileForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const imageInput = document.getElementById("image");
const courseInput = document.getElementById("course");

const cardContainer = document.getElementById("cardContainer");


form.addEventListener("submit", function(event) {

    event.preventDefault();

  
    const name = nameInput.value;
    const email = emailInput.value;
    const phone = phoneInput.value;
    const image = imageInput.value;
    const course = courseInput.value;


    const card = document.createElement("div");
    card.className = "card";



    const profileImage = document.createElement("img");
    profileImage.src = image;
    profileImage.alt = name;


  
    const nameElement = document.createElement("h2");
    nameElement.textContent = name;


    const emailElement = document.createElement("p");
    emailElement.textContent = "Email: " + email;



    const phoneElement = document.createElement("p");
    phoneElement.textContent = "Phone: " + phone;



    const courseElement = document.createElement("p");
    courseElement.textContent = "Course: " + course;


  
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "deleteBtn";


    deleteButton.addEventListener("click", function() {
        card.remove();
    });


    card.appendChild(profileImage);
    card.appendChild(nameElement);
    card.appendChild(emailElement);
    card.appendChild(phoneElement);  
    card.appendChild(courseElement);
    card.appendChild(deleteButton);


    cardContainer.appendChild(card);


    form.reset();

});












