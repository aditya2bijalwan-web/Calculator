const buttons = document.querySelectorAll('.numkey');
const screen = document.querySelector('.screen');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'AC') {
      screen.textContent = '';
    } 
    else if (value === 'DEL') {
      screen.textContent = screen.textContent.slice(0, -1);
    } 
    else if (value === '=') {
      try {
        screen.textContent = eval(screen.textContent);
      } catch {
        screen.textContent = 'Error';
      }
    } 
    else {
      screen.textContent += value;
    }
  });
});
