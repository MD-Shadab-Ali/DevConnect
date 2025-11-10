// Adding a slight delay to display the GO text
const loginButton = document.querySelector('.login-button');

loginButton.addEventListener('mouseover', () => {
    setTimeout(() => {
        loginButton.textContent = 'GO';
    }, 100); // Adjust the delay as needed
});

loginButton.addEventListener('mouseout', () => {
    loginButton.textContent = ''; // Clear the text when the mouse leaves
});
