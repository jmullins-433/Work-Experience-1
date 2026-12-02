const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

let formLoadTime = Date.now();

form.addEventListener('submit', async (event) => {
  event.preventDefault(); 

  const formSubmitTime = Date.now();
  const timeTaken = (formSubmitTime - formLoadTime) / 1000; 
  
  const dupe = document.getElementById('dupe').value;




  if (timeTaken < 3 || dupe) {
    form.reset();
    showThankYouMessage();
    statusEl.classList.add('form-status--success');
    return;
  } 

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = ''; 
  statusEl.className = 'form-status';

  const data = Object.fromEntries(new FormData(form));
  data.formLoadTime = formLoadTime;
  

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    showThankYouMessage();
    statusEl.classList.add('form-status--success');
    } catch (error) {
    console.error('Error submitting form:', error);
    statusEl.textContent = error.message || 'Something went wrong. Please try again.';
    statusEl.className = 'form-status form-status--error';
   } finally {

    button.disabled = false;
  }
});

function showThankYouMessage() {
  statusEl.textContent = "Thanks, we'll be in touch within one business day.";
  statusEl.className = 'form-status';
}
