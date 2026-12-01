const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

let formLoadTime = Date.now();

console.log('script loaded');
console.log(form);


form.addEventListener('submit', async (event) => {
    console.log('submit handler ran');
    event.preventDefault(); 

    const honeypotField = document.getElementById('dupe'); 
    if (honeypotField.value) {
        
        event.preventDefault(); 
        form.reset();
        showThankYouMessage();
        statusEl.classList.add('form-status--success');
        return; 
    }

    let formSubmitTime = Date.now();
    let timeTaken = (formSubmitTime - formLoadTime) / 1000; 
    
    let dupe = document.getElementById('dupe').value;

    if (timeTaken < 3 || dupe) {
        event.preventDefault(); 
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
   showThankYouMessage();
  } 
  finally {
        button.disabled = false;
    }
});

function showThankYouMessage() {
    
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.className = 'form-status';
    
}
