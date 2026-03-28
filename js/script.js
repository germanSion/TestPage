const button = document.getElementById('helloButton');

if (button) {
  button.addEventListener('click', () => {
    alert('вызов функции из JS!');
  });
}
