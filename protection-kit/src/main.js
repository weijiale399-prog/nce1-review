import './style.css';

const button = document.querySelector('#demo');
const result = document.querySelector('#result');

function runDemo() {
  result.textContent = 'JavaScript 正常运行。生产构建时会自动压缩并混淆。';
}

button?.addEventListener('click', runDemo);
