const user = {
  userName: 'victor',
  password: '1234'
};


const JsonString = JSON.stringify(user);

localStorage.setItem('JsonString', JsonString);


const toggleReveal = document.querySelector('.icon');
const userNameField = document.querySelector('#userName');
const passwordField = document.querySelector('#password');
const submitButton = document.querySelector('#submitBtn');
const heading = document.querySelector('h1');


toggleReveal.addEventListener('click', ()=>{
  if(passwordField.type === 'password'){
    passwordField.type = 'text';
    toggleReveal.innerText = 'visibility_off';
    console.log(passwordField.textContent)
  }
  else{
    passwordField.type = 'password';
    toggleReveal.innerText = 'visibility'
    console.log(passwordField.textContent)
  }
});




submitButton.addEventListener('click', ()=>{
  const userName = userNameField.value.toLowerCase();
  const password = passwordField.value;

  const storedData = localStorage.getItem('JsonString');

  const user = JSON.parse(storedData);

  if(userName === user.userName && password === user.password){
    const successMessage = `Welcome ${userName}`;
    heading.append(successMessage);
    heading.classList.add('success')
  }
  else{
    const failureMessage = `Sorry Incorrect ${userName} or ${password}`;
    heading.append(failureMessage);
    heading.classList.add('failure');
  }
  
});

