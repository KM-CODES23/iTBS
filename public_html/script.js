/**const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', ()=>
{
    container.classList.add("active");
});
loginBtn.addEventListener('click', ()=>
{
    container.classList.remove("active");
});

// // #### student portal*/


document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signup-form');
    const signinForm = document.getElementById('signin-form');

signupForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const surname = document.getElementById('surname').value;
        const studentNumber = document.getElementById('student-number').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
});

signinForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const signinStudentNumber = document.getElementById('signin-student-number').value;
        const signinPassword = document.getElementById('signin-password').value;

