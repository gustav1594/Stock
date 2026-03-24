const form = document.querySelector('#code-form');
const codeInput = document.querySelector('#stock-code');
const tabs = Array.from(document.querySelectorAll('.tab'));
const viewer = document.querySelector('#viewer');
const currentUrl = document.querySelector('#current-url');
const externalLink = document.querySelector('#external-link');
const error = document.querySelector('#error');

const routes = {
  yahoo: (code) => `https://finance.yahoo.co.jp/quote/${code}.T/bbs`,
  kabutan: (code) => `https://kabutan.jp/stock/?code=${code}`,
  minkabu: (code) => `https://minkabu.jp/stock/${code}`,
};

let selectedSite = 'yahoo';
let lastCode = '7203';

const validateCode = (value) => /^\d{4}$/.test(value);

const getUrl = () => routes[selectedSite](lastCode);

const updateView = () => {
  const url = getUrl();
  currentUrl.textContent = url;
  externalLink.href = url;
  viewer.src = url;
};

const setError = (message = '') => {
  error.textContent = message;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = codeInput.value.trim();

  if (!validateCode(value)) {
    setError('証券コードは4桁の数字で入力してください。');
    return;
  }

  setError();
  lastCode = value;
  updateView();
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    selectedSite = tab.dataset.site;
    tabs.forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');

    if (validateCode(lastCode)) {
      setError();
      updateView();
    }
  });
});

codeInput.value = lastCode;
updateView();
