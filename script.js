const buttons = document.querySelectorAll('.numkey');
const screen = document.querySelector('.screen');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    console.log(button.textContent);
    screen.textContent += button.textContent;
  });
});
