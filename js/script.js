const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const displayName = document.getElementById("displayName");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop page refresh

    const userName = nameInput.value.trim();

    if (userName !== "") {
        displayName.textContent = userName;
        nameInput.value = "";
    }
});
